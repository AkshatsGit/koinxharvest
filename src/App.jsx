import React from 'react';
import { Navbar } from './components/Navbar';
import { Dashboard } from './components/Dashboard';
import { ShieldCheck, Info } from 'lucide-react';

const App = () => {
  return (
    <div className="app-container">
      {/* Premium Sticky Navigation */}
      <Navbar />

      {/* Main Interactive Tax Simulator */}
      <main className="main-content">
        <Dashboard />
      </main>

      {/* Cohesive Professional Footer */}
      <footer className="footer">
        <div className="footer-container">
          <div className="footer-top">
            <div className="footer-brand">
              <img src="/logo.png" alt="KoinX Logo" className="koinx-logo-img m-b-2" />
              <p className="footer-tagline">
                Making cryptocurrency taxation and portfolio intelligence simple, automatic, and secure.
              </p>
            </div>
            
            <div className="footer-links-grid">
              <div className="footer-link-group">
                <span className="link-group-title">Platform</span>
                <a href="https://koinx.com" target="_blank" rel="noopener noreferrer">Tax Calculator</a>
                <a href="https://koinx.com" target="_blank" rel="noopener noreferrer">Integration Hub</a>
                <a href="https://koinx.com" target="_blank" rel="noopener noreferrer">Pricing Plan</a>
              </div>
              <div className="footer-link-group">
                <span className="link-group-title">Company</span>
                <a href="https://koinx.com" target="_blank" rel="noopener noreferrer">About Us</a>
                <a href="https://koinx.com" target="_blank" rel="noopener noreferrer">Careers</a>
                <a href="https://koinx.com" target="_blank" rel="noopener noreferrer">Contact support</a>
              </div>
            </div>
          </div>

          <div className="footer-disclaimer-box">
            <Info size={16} className="disclaimer-icon text-blue-400" />
            <span className="disclaimer-text">
              <strong>Disclaimer:</strong> This Tax Loss Harvesting Simulator is for educational and illustrative purposes only. Cryptocurrency taxation is subject to local jurisdictions, netting limitations, and frequent changes. The calculations presented here do not constitute professional tax, financial, or legal advice. Please consult with a qualified Chartered Accountant (CA) or Certified Public Accountant (CPA) regarding your specific crypto tax filings.
            </span>
          </div>

          <div className="footer-bottom">
            <p className="copyright-text">
              &copy; {new Date().getFullYear()} KoinX Technologies Private Limited. All rights reserved.
            </p>
            <div className="security-verified">
              <ShieldCheck size={14} className="text-emerald-400 m-r-1" />
              <span>AES-256 Encrypted & Secure</span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default App;
