import React from 'react';
import { ArrowUpRight, ArrowDownRight, Sparkles, TrendingDown, Info } from 'lucide-react';

export const CapitalGainsSummary = ({
  stcgProfits,
  stcgLosses,
  ltcgProfits,
  ltcgLosses,
  initialSTCGProfits,
  initialSTCGLosses,
  initialLTCGProfits,
  initialLTCGLosses,
  taxRate,
}) => {
  // Helpers
  const formatCurrency = (val) => {
    // Round to whole numbers for neat dashboard totals
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0,
    }).format(val);
  };

  // Calculations (Initial / Pre)
  const initialNetSTCG = initialSTCGProfits - initialSTCGLosses;
  const initialNetLTCG = initialLTCGProfits - initialLTCGLosses;
  const initialRealisedGains = initialNetSTCG + initialNetLTCG;
  const initialTax = Math.max(0, initialRealisedGains * (taxRate / 100));

  // Calculations (Simulated / After)
  const netSTCG = stcgProfits - stcgLosses;
  const netLTCG = ltcgProfits - ltcgLosses;
  const realisedGains = netSTCG + netLTCG;
  const simulatedTax = Math.max(0, realisedGains * (taxRate / 100));

  // Total savings
  const taxSaved = Math.max(0, initialTax - simulatedTax);

  return (
    <div className="gains-summary-grid">
      {/* 1. Pre-Harvesting Card (Baseline) */}
      <div className="pre-harvest-card">
        <h3 className="harvest-card-title">
          <Info size={18} className="text-gray-400" />
          <span>Pre Harvesting</span>
        </h3>

        <table className="harvest-table">
          <thead>
            <tr>
              <th>Type</th>
              <th style={{ textAlign: 'right' }}>Short-Term</th>
              <th style={{ textAlign: 'right' }}>Long-Term</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td className="harvest-row-label">Profits</td>
              <td className="harvest-cell-number text-profit">+{formatCurrency(initialSTCGProfits)}</td>
              <td className="harvest-cell-number text-profit">+{formatCurrency(initialLTCGProfits)}</td>
            </tr>
            <tr>
              <td className="harvest-row-label">Losses</td>
              <td className="harvest-cell-number text-loss">-{formatCurrency(initialSTCGLosses)}</td>
              <td className="harvest-cell-number text-loss">-{formatCurrency(initialLTCGLosses)}</td>
            </tr>
            <tr>
              <td className="harvest-row-label" style={{ fontWeight: '600' }}>Net Capital Gains</td>
              <td className={`harvest-cell-number ${initialNetSTCG >= 0 ? 'text-profit' : 'text-loss'}`} style={{ fontWeight: '600' }}>
                {initialNetSTCG >= 0 ? '+' : ''}{formatCurrency(initialNetSTCG)}
              </td>
              <td className={`harvest-cell-number ${initialNetLTCG >= 0 ? 'text-profit' : 'text-loss'}`} style={{ fontWeight: '600' }}>
                {initialNetLTCG >= 0 ? '+' : ''}{formatCurrency(initialNetLTCG)}
              </td>
            </tr>
          </tbody>
        </table>

        <div className="harvest-total-box">
          <span className="harvest-total-label">Realised Capital Gains</span>
          <h2 className="harvest-total-value">
            {formatCurrency(initialRealisedGains)}
          </h2>
        </div>
      </div>

      {/* 2. After-Harvesting Card (Optimized Simulator) */}
      <div className="after-harvest-card">
        <h3 className="harvest-card-title">
          <Sparkles size={18} className="text-blue-400" />
          <span>After Harvesting</span>
        </h3>

        <table className="harvest-table">
          <thead>
            <tr>
              <th>Type</th>
              <th style={{ textAlign: 'right' }}>Short-Term</th>
              <th style={{ textAlign: 'right' }}>Long-Term</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td className="harvest-row-label">Profits</td>
              <td className="harvest-cell-number text-profit">+{formatCurrency(stcgProfits)}</td>
              <td className="harvest-cell-number text-profit">+{formatCurrency(ltcgProfits)}</td>
            </tr>
            <tr>
              <td className="harvest-row-label">Losses</td>
              <td className="harvest-cell-number text-loss">-{formatCurrency(stcgLosses)}</td>
              <td className="harvest-cell-number text-loss">-{formatCurrency(ltcgLosses)}</td>
            </tr>
            <tr>
              <td className="harvest-row-label" style={{ fontWeight: '600' }}>Net Capital Gains</td>
              <td className={`harvest-cell-number ${netSTCG >= 0 ? 'text-profit' : 'text-loss'}`} style={{ fontWeight: '600' }}>
                {netSTCG >= 0 ? '+' : ''}{formatCurrency(netSTCG)}
              </td>
              <td className={`harvest-cell-number ${netLTCG >= 0 ? 'text-profit' : 'text-loss'}`} style={{ fontWeight: '600' }}>
                {netLTCG >= 0 ? '+' : ''}{formatCurrency(netLTCG)}
              </td>
            </tr>
          </tbody>
        </table>

        <div className="harvest-total-box">
          <span className="harvest-total-label" style={{ color: '#93c5fd' }}>Effective Capital Gains</span>
          <h2 className="after-harvest-total-value">
            {formatCurrency(realisedGains)}
          </h2>
        </div>

        {taxSaved > 0 && (
          <div className="harvest-savings-badge animate-pulse-subtle">
            <TrendingDown size={14} className="m-r-2" />
            <span>🎉 You are going to save up to {formatCurrency(taxSaved)}</span>
          </div>
        )}
      </div>
    </div>
  );
};
