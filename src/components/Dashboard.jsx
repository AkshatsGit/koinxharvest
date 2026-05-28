import React, { useState, useEffect } from 'react';
import { CapitalGainsSummary } from './CapitalGainsSummary';
import { HoldingsTable } from './HoldingsTable';
import { TaxSavingsWidget } from './TaxSavingsWidget';
import { PromoCard } from './PromoCard';
import { dbAPI } from '../services/api';
import { Sparkles, RefreshCw, Loader2, ChevronDown, Info } from 'lucide-react';

export const Dashboard = () => {
  const [notesOpen, setNotesOpen] = useState(true);
  // Configurable initial values loaded from DB
  const [initialSTCGProfits, setInitialSTCGProfits] = useState(100);
  const [initialSTCGLosses, setInitialSTCGLosses] = useState(500);
  const [initialLTCGProfits, setInitialLTCGProfits] = useState(1200);
  const [initialLTCGLosses, setInitialLTCGLosses] = useState(100);
  const [taxRate, setTaxRate] = useState(30);

  // Holdings, Harvests, and Loading states
  const [holdings, setHoldings] = useState([]);
  const [harvestedIds, setHarvestedIds] = useState([]);
  const [priceLoading, setPriceLoading] = useState(false);
  const [dbLoading, setDbLoading] = useState(true);
  const [isRefreshing, setIsRefreshing] = useState(false);

  // 1. Initial Database Loading
  const loadDatabaseData = async () => {
    setDbLoading(true);
    try {
      // Async database queries
      const gains = await dbAPI.getCapitalGains();
      const assets = await dbAPI.getHoldings();
      const harvested = await dbAPI.getHarvested();

      setInitialSTCGProfits(gains.initialSTCGProfits);
      setInitialSTCGLosses(gains.initialSTCGLosses);
      setInitialLTCGProfits(gains.initialLTCGProfits);
      setInitialLTCGLosses(gains.initialLTCGLosses);
      setTaxRate(gains.taxRate);
      
      setHoldings(assets);
      setHarvestedIds(harvested);
    } catch (err) {
      console.error('Error loading custom simulated API database:', err);
    } finally {
      setDbLoading(false);
    }
  };

  useEffect(() => {
    loadDatabaseData();
  }, []);

  // 2. Proactive Persisting - save configurations when changed
  useEffect(() => {
    if (dbLoading) return; // avoid overwriting during load
    dbAPI.saveCapitalGains({
      initialSTCGProfits,
      initialSTCGLosses,
      initialLTCGProfits,
      initialLTCGLosses,
      taxRate
    });
  }, [initialSTCGProfits, initialSTCGLosses, initialLTCGProfits, initialLTCGLosses, taxRate, dbLoading]);

  // 3. Persist harvested asset selections
  const persistHarvestedIds = async (updatedIds) => {
    setHarvestedIds(updatedIds);
    await dbAPI.saveHarvested(updatedIds);
  };

  // 4. Fetch Live Market Ticker from CoinGecko
  const fetchLivePrices = async () => {
    setPriceLoading(true);
    try {
      const response = await fetch(
        'https://api.coingecko.com/api/v3/simple/price?ids=bitcoin,ethereum,solana,matic-network,tether,usd-coin,chainlink,fantom&vs_currencies=inr'
      );
      if (!response.ok) throw new Error('CoinGecko API Limit reached');
      const data = await response.json();
      
      const symbolToIdMap = {
        'ETH': 'ethereum',
        'WETH': 'ethereum',
        'SOL': 'solana',
        'MATIC': 'matic-network',
        'USDT': 'tether',
        'USDC': 'usd-coin',
        'LINK': 'chainlink',
        'FTM': 'fantom'
      };

      const updatedHoldings = holdings.map((coin) => {
        const symbol = coin.coin;
        const apiId = symbolToIdMap[symbol];
        if (apiId && data[apiId] && data[apiId].inr) {
          return {
            ...coin,
            currentPrice: data[apiId].inr,
          };
        }
        return coin;
      });

      setHoldings(updatedHoldings);
      await dbAPI.saveHoldings(updatedHoldings);
    } catch (err) {
      console.warn('Using database price fallbacks:', err);
    } finally {
      setPriceLoading(false);
      setIsRefreshing(false);
    }
  };

  const handleRefresh = () => {
    setIsRefreshing(true);
    fetchLivePrices();
  };

  const handleReset = async () => {
    setDbLoading(true);
    try {
      const defaults = await dbAPI.resetDatabase();
      
      setInitialSTCGProfits(defaults.capitalGains.initialSTCGProfits);
      setInitialSTCGLosses(defaults.capitalGains.initialSTCGLosses);
      setInitialLTCGProfits(defaults.capitalGains.initialLTCGProfits);
      setInitialLTCGLosses(defaults.capitalGains.initialLTCGLosses);
      setTaxRate(defaults.capitalGains.taxRate);
      
      setHoldings(defaults.holdings);
      setHarvestedIds(defaults.harvested);
    } catch (err) {
      console.error('Reset error:', err);
    } finally {
      setDbLoading(false);
    }
  };

  const handleToggleHarvest = (id) => {
    const updated = harvestedIds.includes(id)
      ? harvestedIds.filter((item) => item !== id)
      : [...harvestedIds, id];
    persistHarvestedIds(updated);
  };

  // --- CALCULATION LOGIC ---
  let simulatedSTCGProfits = initialSTCGProfits;
  let simulatedSTCGLosses = initialSTCGLosses;
  let simulatedLTCGProfits = initialLTCGProfits;
  let simulatedLTCGLosses = initialLTCGLosses;

  holdings.forEach((coin) => {
    const coinId = `${coin.coin}::${coin.coinName}`;
    if (harvestedIds.includes(coinId)) {
      // Short-Term Gain/Loss
      if (coin.stcg.gain >= 0) {
        simulatedSTCGProfits += coin.stcg.gain;
      } else {
        simulatedSTCGLosses += Math.abs(coin.stcg.gain);
      }

      // Long-Term Gain/Loss
      if (coin.ltcg.gain >= 0) {
        simulatedLTCGProfits += coin.ltcg.gain;
      } else {
        simulatedLTCGLosses += Math.abs(coin.ltcg.gain);
      }
    }
  });

  // Net baseline gains before simulation
  const initialNetSTCG = initialSTCGProfits - initialSTCGLosses;
  const initialNetLTCG = initialLTCGProfits - initialLTCGLosses;
  const realisedGainsBefore = initialNetSTCG + initialNetLTCG;
  const taxBefore = Math.max(0, realisedGainsBefore * (taxRate / 100));

  // Net baseline gains after simulation
  const netSTCG = simulatedSTCGProfits - simulatedSTCGLosses;
  const netLTCG = simulatedLTCGProfits - simulatedLTCGLosses;
  const realisedGainsAfter = netSTCG + netLTCG;
  const taxAfter = Math.max(0, realisedGainsAfter * (taxRate / 100));

  // Dynamic recommendations
  const recommendations = holdings
    .filter((coin) => !harvestedIds.includes(`${coin.coin}::${coin.coinName}`))
    .map((coin) => {
      let stOffset = coin.stcg.gain < 0 ? Math.abs(coin.stcg.gain) : 0;
      let ltOffset = coin.ltcg.gain < 0 ? Math.abs(coin.ltcg.gain) : 0;
      
      const potentialGainsReduction = stOffset + ltOffset;
      const potentialSavings = potentialGainsReduction * (taxRate / 100);
      
      return {
        symbol: coin.coin,
        potentialSavings,
        hasLoss: potentialGainsReduction > 0,
      };
    })
    .filter((rec) => rec.hasLoss && rec.potentialSavings > 0);

  const harvestedNames = holdings
    .filter((coin) => harvestedIds.includes(`${coin.coin}::${coin.coinName}`))
    .map((coin) => coin.coin);

  // loading spinner overlay
  if (dbLoading) {
    return (
      <div className="db-loader-wrapper" id="dashboard-section">
        <Loader2 className="db-loader-spinner animate-spin text-blue-500" size={48} />
        <h3 className="loader-heading">Connecting to local database API...</h3>
        <p className="loader-subtext">Fetching capital gains and simulated crypto ledgers</p>
      </div>
    );
  }

  return (
    <div className="dashboard-wrapper" id="dashboard-section">
      {/* Dashboard Top Banner */}
      <header className="dashboard-header">
        <div className="header-text-group">
          <div className="header-badge">
            <Sparkles size={12} className="text-blue-400" />
            <span>KoinX Smart Tax Simulation (FY 2026)</span>
          </div>
          <h1 className="header-title">Tax Loss Harvesting Simulator</h1>
          <p className="header-subtitle">
            Offset capital gains and minimize tax liabilities by simulating the sale of underperforming crypto assets. 
          </p>
        </div>
        <button 
          onClick={handleRefresh} 
          disabled={isRefreshing || priceLoading}
          className={`btn-secondary btn-icon-only ${isRefreshing ? 'refreshing' : ''}`}
          aria-label="Refresh Market Prices"
        >
          <RefreshCw size={16} className={isRefreshing ? 'animate-spin' : ''} />
          <span>Refresh Prices</span>
        </button>
      </header>

      {/* Important Notes & Disclaimers Accordion */}
      <div className={`disclaimer-accordion ${notesOpen ? 'open' : ''}`}>
        <div className="disclaimer-accordion-header" onClick={() => setNotesOpen(!notesOpen)}>
          <div className="disclaimer-accordion-title-group">
            <Info size={16} className="text-blue-400" />
            <span className="disclaimer-accordion-title">Important Notes & Disclaimers</span>
          </div>
          <ChevronDown size={16} className="disclaimer-accordion-icon animate-accordion" />
        </div>
        <div className="disclaimer-accordion-content">
          <div className="disclaimer-accordion-body">
            <ul className="disclaimer-list">
              <li>Tax-loss harvesting is currently not allowed under Indian tax regulations. Please consult your tax advisor before making any decisions.</li>
              <li>Tax harvesting does not apply to derivatives or futures. These are handled separately as business income under tax rules.</li>
              <li>Price and market value data is fetched from Coingecko, not from individual exchanges. As a result, values may slightly differ from the ones on your exchange.</li>
              <li>Some countries do not have a short-term / long-term bifurcation. For now, we are calculating everything as long-term.</li>
              <li>Only realized losses are considered for harvesting. Unrealized losses in held assets are not counted.</li>
            </ul>
          </div>
        </div>
      </div>

      {/* Main Grid Content */}
      <div className="dashboard-grid">
        {/* Left Side: Simulation Widgets & Table */}
        <div className="dashboard-main-section">
          {/* STCG/LTCG/Realised Gains Cards */}
          <CapitalGainsSummary
            stcgProfits={simulatedSTCGProfits}
            stcgLosses={simulatedSTCGLosses}
            ltcgProfits={simulatedLTCGProfits}
            ltcgLosses={simulatedLTCGLosses}
            initialSTCGProfits={initialSTCGProfits}
            initialSTCGLosses={initialSTCGLosses}
            initialLTCGProfits={initialLTCGProfits}
            initialLTCGLosses={initialLTCGLosses}
            taxRate={taxRate}
          />

          {/* Asset Holdings Table */}
          <HoldingsTable
            holdings={holdings}
            harvestedIds={harvestedIds}
            onToggleHarvest={handleToggleHarvest}
            priceLoading={priceLoading}
          />


        </div>

        {/* Right Side: Tax Widget and Promotion */}
        <div className="dashboard-sidebar-section">
          {/* Dynamic Tax Savings Gauge */}
          <TaxSavingsWidget
            realisedGainsBefore={realisedGainsBefore}
            realisedGainsAfter={realisedGainsAfter}
            taxBefore={taxBefore}
            taxAfter={taxAfter}
            taxRate={taxRate}
            harvestedAssets={harvestedNames}
            recommendations={recommendations}
          />

          {/* Promotional Card to sign up for KoinX */}
          <PromoCard />
        </div>
      </div>
    </div>
  );
};
