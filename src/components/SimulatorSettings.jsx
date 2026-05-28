import React from 'react';
import { Settings, Percent } from 'lucide-react';

export const SimulatorSettings = ({
  initialSTCGProfits,
  setInitialSTCGProfits,
  initialSTCGLosses,
  setInitialSTCGLosses,
  initialLTCGProfits,
  setInitialLTCGProfits,
  initialLTCGLosses,
  setInitialLTCGLosses,
  taxRate,
  setTaxRate,
  onReset,
}) => {
  return (
    <div className="card settings-card">
      <div className="card-header">
        <div className="card-title-group">
          <Settings className="card-icon text-blue-500" size={20} />
          <h2 className="card-title">Initial Gains Configuration</h2>
        </div>
        <button className="btn-text-action" onClick={onReset}>
          Reset Default
        </button>
      </div>
      
      <p className="card-subtitle">
        Customize the starting values of your tax portfolio before simulation.
      </p>

      <div className="settings-grid">
        <div className="settings-section">
          <h4 className="section-subtitle text-yellow-500">Short-Term (STCG)</h4>
          <div className="input-group">
            <label className="input-label">STCG Profits (₹)</label>
            <div className="input-wrapper">
              <span className="input-prefix">₹</span>
              <input
                type="number"
                value={initialSTCGProfits}
                onChange={(e) => setInitialSTCGProfits(Math.max(0, Number(e.target.value)))}
                className="form-input"
                placeholder="e.g. 100"
              />
            </div>
          </div>

          <div className="input-group">
            <label className="input-label">STCG Losses (₹)</label>
            <div className="input-wrapper">
              <span className="input-prefix">₹</span>
              <input
                type="number"
                value={initialSTCGLosses}
                onChange={(e) => setInitialSTCGLosses(Math.max(0, Number(e.target.value)))}
                className="form-input"
                placeholder="e.g. 500"
              />
            </div>
          </div>
        </div>

        <div className="settings-section">
          <h4 className="section-subtitle text-indigo-500">Long-Term (LTCG)</h4>
          <div className="input-group">
            <label className="input-label">LTCG Profits (₹)</label>
            <div className="input-wrapper">
              <span className="input-prefix">₹</span>
              <input
                type="number"
                value={initialLTCGProfits}
                onChange={(e) => setInitialLTCGProfits(Math.max(0, Number(e.target.value)))}
                className="form-input"
                placeholder="e.g. 1200"
              />
            </div>
          </div>

          <div className="input-group">
            <label className="input-label">LTCG Losses (₹)</label>
            <div className="input-wrapper">
              <span className="input-prefix">₹</span>
              <input
                type="number"
                value={initialLTCGLosses}
                onChange={(e) => setInitialLTCGLosses(Math.max(0, Number(e.target.value)))}
                className="form-input"
                placeholder="e.g. 100"
              />
            </div>
          </div>
        </div>
      </div>

      <div className="settings-footer">
        <div className="tax-rate-setting">
          <label className="input-label justify-between">
            <span>Simulated Tax Rate</span>
            <span className="tax-rate-display">{taxRate}%</span>
          </label>
          <div className="tax-slider-wrapper">
            <Percent size={14} className="text-gray-400 m-r-2" />
            <input
              type="range"
              min="0"
              max="50"
              step="1"
              value={taxRate}
              onChange={(e) => setTaxRate(Number(e.target.value))}
              className="tax-slider"
            />
            <span className="slider-max">50%</span>
          </div>
        </div>
      </div>
    </div>
  );
};
