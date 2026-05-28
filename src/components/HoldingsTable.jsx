import React from 'react';
import { Coins, CheckSquare, Square, Info } from 'lucide-react';

export const HoldingsTable = ({
  holdings,
  harvestedIds,
  onToggleHarvest,
  priceLoading,
}) => {
  const formatCurrency = (val) => {
    if (Math.abs(val) < 0.01 && val !== 0) {
      return new Intl.NumberFormat('en-IN', {
        style: 'currency',
        currency: 'INR',
        minimumFractionDigits: 4,
        maximumFractionDigits: 6,
      }).format(val);
    }
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 2,
    }).format(val);
  };

  const formatQuantity = (val) => {
    if (val < 0.0001 && val > 0) {
      return val.toExponential(4);
    }
    return val.toLocaleString(undefined, { maximumFractionDigits: 6 });
  };

  return (
    <div className="card holdings-card">
      <div className="card-header">
        <div className="card-title-group">
          <Coins className="card-icon text-blue-500" size={20} />
          <h2 className="card-title">Portfolio Assets Simulator</h2>
        </div>
        {priceLoading && (
          <span className="live-price-indicator animate-pulse">
            <span className="live-dot"></span>
            Syncing Live prices...
          </span>
        )}
      </div>
      
      <p className="card-subtitle">
        Select underperforming assets below to simulate harvesting. The simulator will immediately offset realized losses against capital gains.
      </p>

      <div className="table-responsive">
        <table className="holdings-table">
          <thead>
            <tr>
              <th className="th-action" style={{ width: '50px' }}>Select</th>
              <th className="th-asset">Asset</th>
              <th className="th-number" style={{ textAlign: 'left' }}>
                Holdings <span className="desktop-only">(Market Rate)</span>
              </th>
              <th className="th-number">Total Current Value</th>
              <th className="th-gain" style={{ textAlign: 'right' }}>Short-Term</th>
              <th className="th-gain" style={{ textAlign: 'right' }}>Long-Term</th>
              <th className="th-action" style={{ textAlign: 'center' }}>Amount to Sell</th>
            </tr>
          </thead>
          <tbody>
            {holdings.map((coin) => {
              const coinId = `${coin.coin}::${coin.coinName}`;
              const isHarvested = harvestedIds.includes(coinId);
              
              // Total holding value
              const totalValue = coin.totalHolding * coin.currentPrice;

              return (
                <tr 
                  key={coinId} 
                  className={isHarvested ? 'row-harvested' : ''}
                  onClick={() => onToggleHarvest(coinId)}
                  style={{ cursor: 'pointer' }}
                >
                  {/* Action Checkbox on the Left (Figma aligned) */}
                  <td className="td-action" onClick={(e) => e.stopPropagation()}>
                    <button 
                      onClick={() => onToggleHarvest(coinId)}
                      style={{ 
                        background: 'none', 
                        border: 'none', 
                        color: isHarvested ? '#3b82f6' : 'var(--text-muted)',
                        cursor: 'pointer',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        padding: 0
                      }}
                      aria-label={`Toggle harvest for ${coin.coinName}`}
                    >
                      {isHarvested ? <CheckSquare size={19} /> : <Square size={19} />}
                    </button>
                  </td>

                  {/* Asset Info */}
                  <td className="td-asset" onClick={(e) => e.stopPropagation()}>
                    <div className="coin-info-wrapper">
                      {coin.logo ? (
                        <img 
                          src={coin.logo} 
                          alt={coin.coin} 
                          className="coin-logo-image"
                          onError={(e) => {
                            e.currentTarget.style.display = 'none';
                            const fallback = e.currentTarget.nextSibling;
                            if (fallback) fallback.style.display = 'flex';
                          }}
                        />
                      ) : null}
                      <div className="coin-avatar-fallback" style={{ display: coin.logo ? 'none' : 'flex' }}>
                        {coin.coin.substring(0, 2)}
                      </div>
                      <div className="coin-meta">
                        <span className="coin-name" title={coin.coinName}>{coin.coinName}</span>
                        <span className="coin-symbol">{coin.coin}</span>
                      </div>
                    </div>
                  </td>

                  {/* Holdings & Market Rate (Stacked) */}
                  <td className="td-number" style={{ textAlign: 'left' }}>
                    <div className="td-holdings-stacked">
                      <span className="stacked-main-val">
                        {formatQuantity(coin.totalHolding)} {coin.coin}
                      </span>
                      <span className="stacked-sub-val rate-desktop">
                        {formatCurrency(coin.currentPrice)}/{coin.coin}
                      </span>
                      <span className="stacked-sub-val total-val-mobile">
                        {formatCurrency(totalValue)}
                      </span>
                    </div>
                  </td>

                  {/* Total Current Value */}
                  <td className="td-number font-medium">
                    {formatCurrency(totalValue)}
                  </td>

                  {/* Short-Term Gain & Balance (Stacked) */}
                  <td className="td-gain" style={{ textAlign: 'right' }}>
                    <div className="td-gain-stacked">
                      <span className={`stacked-main-val ${coin.stcg.gain >= 0 ? 'text-profit' : 'text-loss'}`}>
                        {coin.stcg.gain >= 0 ? '+' : ''}
                        {formatCurrency(coin.stcg.gain)}
                      </span>
                      <span className="stacked-sub-val">
                        {formatQuantity(coin.stcg.balance)} {coin.coin}
                      </span>
                    </div>
                  </td>

                  {/* Long-Term Gain & Balance (Stacked) */}
                  <td className="td-gain" style={{ textAlign: 'right' }}>
                    <div className="td-gain-stacked">
                      <span className={`stacked-main-val ${coin.ltcg.gain >= 0 ? 'text-profit' : 'text-loss'}`}>
                        {coin.ltcg.gain >= 0 ? '+' : ''}
                        {formatCurrency(coin.ltcg.gain)}
                      </span>
                      <span className="stacked-sub-val">
                        {formatQuantity(coin.ltcg.balance)} {coin.coin}
                      </span>
                    </div>
                  </td>

                  {/* Amount to Sell (Dynamic) */}
                  <td className="td-amount-to-sell">
                    {isHarvested ? (
                      <span className="text-glow-accent font-semibold">
                        {formatQuantity(coin.totalHolding)} {coin.coin}
                      </span>
                    ) : (
                      <span style={{ color: 'var(--text-muted)' }}>-</span>
                    )}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
};
