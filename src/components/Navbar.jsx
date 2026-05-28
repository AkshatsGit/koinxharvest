import React, { useState } from 'react';
import { Menu, X, ArrowUpRight, Shield, Activity } from 'lucide-react';

export const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  const handleScrollToCalculator = (e) => {
    e.preventDefault();
    setIsOpen(false);
    const element = document.getElementById('dashboard-section');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <nav className="navbar">
      <div className="navbar-container">
        <div className="navbar-left">
          <div className="navbar-logo" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
            <img src="/logo.png" alt="KoinX Logo" className="koinx-logo-img" />
          </div>
          <span className="logo-badge">Tax Harvest</span>
        </div>

        <div className="navbar-center">
          <div className="nav-dropdown-trigger">
            <a href="#products" className="nav-link">Products</a>
          </div>
          <div className="nav-dropdown-trigger">
            <a href="#resources" className="nav-link">Resource Centre</a>
          </div>
          <div className="nav-dropdown-trigger">
            <a href="#tools" className="nav-link active">Free Crypto Tools</a>
          </div>
          <a href="#pricing" className="nav-link">Pricing</a>
        </div>

        <div className="navbar-right">
          <div className="security-badge">
            <Shield size={14} className="security-icon" />
            <span>Bank-grade security</span>
          </div>
          <a href="https://www.koinx.com/" target="_blank" rel="noopener noreferrer" className="btn btn-primary btn-navbar">
            <span>Get Started for FREE</span>
            <ArrowUpRight size={16} />
          </a>
          <button className="mobile-toggle" onClick={() => setIsOpen(!isOpen)} aria-label="Toggle Navigation">
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      <div className={`mobile-drawer ${isOpen ? 'open' : ''}`}>
        <div className="mobile-drawer-links">
          <a href="#products" className="mobile-nav-link" onClick={() => setIsOpen(false)}>Products</a>
          <a href="#resources" className="mobile-nav-link" onClick={() => setIsOpen(false)}>Resource Centre</a>
          <a href="#tools" className="mobile-nav-link active" onClick={handleScrollToCalculator}>Free Crypto Tools</a>
          <a href="#pricing" className="mobile-nav-link" onClick={() => setIsOpen(false)}>Pricing</a>
          
          <div className="mobile-drawer-footer">
            <div className="security-badge m-b-2">
              <Shield size={14} className="security-icon" />
              <span>Bank-grade security</span>
            </div>
            <a href="https://www.koinx.com/" target="_blank" rel="noopener noreferrer" className="btn btn-primary w-full justify-center">
              <span>Get Started for FREE</span>
              <ArrowUpRight size={16} />
            </a>
          </div>
        </div>
      </div>
    </nav>
  );
};
