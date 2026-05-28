import React from 'react';
import { ShieldCheck, Lightbulb, PiggyBank } from 'lucide-react';

export const TaxSavingsWidget = ({
  realisedGainsBefore,
  realisedGainsAfter,
  taxBefore,
  taxAfter,
  taxRate,
  harvestedAssets,
  recommendations,
}) => {
  const taxSaved = Math.max(0, taxBefore - taxAfter);
  const percentageSavings = taxBefore > 0 ? Math.round((taxSaved / taxBefore) * 100) : 0;

  return (
    <div className="card savings-card">
      <div className="card-header border-none">
        <div className="card-title-group">
          <PiggyBank className="card-icon text-emerald-400" size={22} />
          <h2 className="card-title text-emerald-400">Simulation Summary</h2>
        </div>
        <div className="percentage-pill">
          <span>{percentageSavings}% Tax Cut</span>
        </div>
      </div>

      <div className="savings-hero-badge">
        <span className="savings-label">ESTIMATED TAX SAVED</span>
        <h2 className="savings-amount-value">
          <span className="currency-prefix">₹</span>
          {taxSaved.toLocaleString('en-IN')}
        </h2>
        <p className="tax-rate-hint">Based on a flat {taxRate}% crypto tax rate</p>
      </div>

      <div className="savings-comparisons">
        <div className="comparison-col">
          <span className="comp-label">Before Simulation</span>
          <div className="comp-metrics">
            <div className="comp-metric-row">
              <span className="m-label">Net Gains:</span>
              <span className="m-value font-medium text-gray-200">₹{realisedGainsBefore.toLocaleString('en-IN')}</span>
            </div>
            <div className="comp-metric-row">
              <span className="m-label">Est. Tax:</span>
              <span className="m-value font-semibold text-red-400">₹{taxBefore.toLocaleString('en-IN')}</span>
            </div>
          </div>
        </div>

        <div className="comparison-divider-line"></div>

        <div className="comparison-col">
          <span className="comp-label text-emerald-400">After Simulation</span>
          <div className="comp-metrics">
            <div className="comp-metric-row">
              <span className="m-label">Net Gains:</span>
              <span className="m-value font-medium text-emerald-300">
                ₹{realisedGainsAfter.toLocaleString('en-IN')}
              </span>
            </div>
            <div className="comp-metric-row">
              <span className="m-label">Est. Tax:</span>
              <span className="m-value font-bold text-emerald-400">
                ₹{taxAfter.toLocaleString('en-IN')}
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Dynamic Savings Line */}
      <div className="savings-statement-box">
        <div className="statement-icon-wrapper">
          <ShieldCheck size={18} className="text-emerald-400" />
        </div>
        <div className="statement-text">
          {harvestedAssets.length === 0 ? (
            <p>
              Select assets at a loss in the portfolio table below to simulate **Tax Loss Harvesting** and watch your tax liability shrink.
            </p>
          ) : (
            <p>
              By harvesting **{harvestedAssets.join(', ')}**, you dropped net realized gains from{' '}
              <strong className="text-gray-200">₹{realisedGainsBefore.toLocaleString('en-IN')}</strong> to{' '}
              <strong className="text-emerald-400">₹{realisedGainsAfter.toLocaleString('en-IN')}</strong>, reducing your tax liability by{' '}
              <strong className="text-emerald-400 text-glow-emerald">₹{taxSaved.toLocaleString('en-IN')}</strong>!
            </p>
          )}
        </div>
      </div>

      {/* Recommendations */}
      {recommendations.length > 0 && (
        <div className="recommendations-box">
          <div className="recommendation-header">
            <Lightbulb size={16} className="text-yellow-400" />
            <span>Smart Recommendations</span>
          </div>
          <div className="recommendations-list">
            {recommendations.map((rec) => (
              <div key={rec.symbol} className="rec-item">
                <span className="rec-text">
                  Harvest <strong>{rec.symbol}</strong> to save an additional{' '}
                  <span className="rec-savings">₹{rec.potentialSavings.toLocaleString('en-IN')}</span> in taxes!
                </span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
