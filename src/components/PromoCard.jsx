import React from 'react';
import { ArrowRight, Sparkles, CheckCircle2 } from 'lucide-react';

export const PromoCard = () => {
  return (
    <div className="promo-card">
      <div className="promo-badge">
        <Sparkles size={12} className="m-r-1 text-yellow-400" />
        <span>REVOLUTIONIZING CRYPTO TAXES</span>
      </div>
      
      <h3 className="promo-title">Get Started with KoinX for FREE</h3>
      
      <p className="promo-description">
        Sync all your wallets and exchanges, track your crypto capital gains, and automate tax reports in under 5 minutes.
      </p>

      {/* Modern SVG Illustration */}
      <div className="promo-illustration">
        <svg viewBox="0 0 200 150" fill="none" xmlns="http://www.w3.org/2000/svg" className="promo-svg">
          {/* Background grid or shapes */}
          <circle cx="100" cy="75" r="60" fill="url(#circleGrad)" opacity="0.15" />
          <path d="M40,110 L80,60 L120,80 L160,30" stroke="url(#lineGrad)" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
          
          {/* Card Shape representing Tax Report */}
          <rect x="70" y="45" width="60" height="70" rx="8" fill="#1e293b" stroke="#3b82f6" strokeWidth="2" />
          <line x1="80" y1="60" x2="120" y2="60" stroke="#94a3b8" strokeWidth="2" strokeLinecap="round" />
          <line x1="80" y1="72" x2="110" y2="72" stroke="#94a3b8" strokeWidth="2" strokeLinecap="round" />
          <line x1="80" y1="84" x2="100" y2="84" stroke="#10b981" strokeWidth="2" strokeLinecap="round" />
          
          {/* Check badge */}
          <circle cx="120" cy="100" r="12" fill="#10b981" />
          <path d="M116,100 L119,103 L125,97" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          
          {/* Gradients */}
          <defs>
            <linearGradient id="circleGrad" x1="40" y1="15" x2="160" y2="135" gradientUnits="userSpaceOnUse">
              <stop stopColor="#3b82f6" />
              <stop offset="1" stopColor="#8b5cf6" />
            </linearGradient>
            <linearGradient id="lineGrad" x1="40" y1="110" x2="160" y2="30" gradientUnits="userSpaceOnUse">
              <stop stopColor="#10b981" />
              <stop offset="1" stopColor="#3b82f6" />
            </linearGradient>
          </defs>
        </svg>
      </div>

      <ul className="promo-features">
        <li>
          <CheckCircle2 size={16} className="feature-icon" />
          <span>Support for 100+ exchanges</span>
        </li>
        <li>
          <CheckCircle2 size={16} className="feature-icon" />
          <span>Up-to-date tax rules (2026)</span>
        </li>
      </ul>

      <a href="https://koinx.com" target="_blank" rel="noopener noreferrer" className="btn btn-secondary promo-btn">
        <span>Get Started for FREE</span>
        <ArrowRight size={16} />
      </a>
    </div>
  );
};
