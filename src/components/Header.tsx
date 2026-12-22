import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Phone, ShieldCheck, Zap, CheckCircle2, Menu, X } from 'lucide-react';
import { useCurrency } from '../context/CurrencyContext';
import { Logo } from './Logo';
import './Header.css';

export const Header: React.FC = () => {
  const { currency, setCurrency } = useCurrency();
  const { pathname } = useLocation();
  const [mobileOpen, setMobileOpen] = useState(false);

  const isVpsActive = pathname === '/' || pathname.toLowerCase() === '/vpsservers';

  const navItems = [
    { label: 'VPS Servers', to: '/VpsServers', active: isVpsActive },
    {
      label: 'Server Management',
      to: '/ServerManagement',
      active: pathname.toLowerCase() === '/servermanagement',
    },
    {
      label: 'Server Migration',
      to: '/ServerMigration',
      active: pathname.toLowerCase() === '/servermigration',
    },
    {
      label: 'Contact',
      to: '/Contact',
      active: pathname.toLowerCase() === '/contact',
    },
  ];

  return (
    <header className="sls-header-sticky">
      {/* Top Utility Bar */}
      <div className="sls-top-bar">
        <div className="sls-container sls-top-bar-inner">
          <div className="sls-top-bullets">
            <span className="sls-top-bullet">
              <ShieldCheck size={13} />
              Dedicated KVM VPS Isolation &amp; Full Root Access
            </span>
            <span className="sls-top-sep">|</span>
            <span className="sls-top-bullet">
              <Zap size={13} />
              Instant VPS Deployment in 60s
            </span>
            <span className="sls-top-sep">|</span>
            <span className="sls-top-bullet">
              <CheckCircle2 size={13} />
              99.99% Guaranteed VPS Uptime SLA
            </span>
          </div>

          <div className="sls-top-right">
            <a href="tel:+917401666633" className="sls-top-phone">
              <Phone size={12} />
              24×7 Sales: +91 74016 66633
            </a>
            <span className="sls-top-sep">|</span>
            <div className="sls-currency-group" role="group" aria-label="Currency Switcher">
              <button
                type="button"
                className={`sls-currency-btn ${currency === 'INR' ? 'active' : ''}`}
                aria-pressed={currency === 'INR'}
                onClick={() => setCurrency('INR')}
              >
                ₹ INR
              </button>
              <button
                type="button"
                className={`sls-currency-btn ${currency === 'USD' ? 'active' : ''}`}
                aria-pressed={currency === 'USD'}
                onClick={() => setCurrency('USD')}
              >
                $ USD
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Main Navigation Bar */}
      <nav className="sls-navbar" aria-label="Main Navigation">
        <div className="sls-container">
          <div className="sls-navbar-inner">
            <Link to="/" onClick={() => setMobileOpen(false)}>
              <Logo />
            </Link>

            <ul className="sls-nav-links">
              {navItems.map((item) => (
                <li key={item.to}>
                  <Link
                    to={item.to}
                    className={`sls-nav-link ${item.active ? 'active' : ''}`}
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>

            <div className="sls-navbar-actions">
              <Link to="/Contact" className="btn-sls-red sls-header-cta">
                Get Started
              </Link>
            </div>

            <button
              type="button"
              className="sls-mobile-toggle"
              aria-label="Toggle navigation menu"
              aria-expanded={mobileOpen}
              onClick={() => setMobileOpen((prev) => !prev)}
            >
              {mobileOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>

          <div className={`sls-mobile-drawer ${mobileOpen ? 'open' : ''}`}>
            {navItems.map((item) => (
              <Link
                key={item.to}
                to={item.to}
                className={`sls-nav-link ${item.active ? 'active' : ''}`}
                onClick={() => setMobileOpen(false)}
              >
                {item.label}
              </Link>
            ))}
            <Link
              to="/Contact"
              className="btn-sls-red"
              style={{ marginTop: '0.5rem', width: '100%' }}
              onClick={() => setMobileOpen(false)}
            >
              Get Started
            </Link>
          </div>
        </div>
      </nav>
    </header>
  );
};
