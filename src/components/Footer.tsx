import React from 'react';
import { Link } from 'react-router-dom';
import { Logo } from './Logo';
import './Footer.css';

export const Footer: React.FC = () => {
  return (
    <footer className="sls-footer">
      <div className="sls-container">
        <div className="sls-footer-grid">
          <div>
            <Link to="/">
              <Logo />
            </Link>
          </div>

          <div>
            <h4 className="sls-footer-heading">Super Suite</h4>
            <ul className="sls-footer-list">
              <li>
                <Link to="/">VPS Servers</Link>
              </li>
              <li>
                <a href="https://superftpservers.com" target="_blank" rel="noreferrer">
                  FTP Storage Servers
                </a>
              </li>
              <li>
                <a href="https://superlinuxservers.com" target="_blank" rel="noreferrer">
                  Linux Dedicated Servers
                </a>
              </li>
              <li>
                <a href="https://superwindowsservers.com" target="_blank" rel="noreferrer">
                  Windows Servers
                </a>
              </li>
              <li>
                <a href="https://supercloudservers.com" target="_blank" rel="noreferrer">
                  Cloud Servers
                </a>
              </li>
              <li>
                <a href="https://superemailservers.com" target="_blank" rel="noreferrer">
                  Email Servers
                </a>
              </li>
              <li>
                <a href="https://supermailservers.com" target="_blank" rel="noreferrer">
                  SMTP Servers
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="sls-footer-heading">Services</h4>
            <ul className="sls-footer-list">
              <li>
                <Link to="/ServerManagement">Server Management</Link>
              </li>
              <li>
                <Link to="/ServerMigration">Server Migration</Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="sls-footer-heading">Resources</h4>
            <ul className="sls-footer-list">
              <li>
                <a href="https://support.celexsa.com/" target="_blank" rel="noreferrer">
                  Support Portal
                </a>
              </li>
              <li>
                <Link to="/Contact">Contact</Link>
              </li>
              <li>
                <a href="/#vps-plans">Plans &amp; Pricing</a>
              </li>
              <li>
                <Link to="/Privacy">Privacy Policy</Link>
              </li>
              <li>
                <Link to="/Terms">Terms &amp; Conditions</Link>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </footer>
  );
};
