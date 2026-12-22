import React from 'react';
import { COMPARISON_ROWS } from '../data/vpsData';
import './ComparisonSection.css';

export const ComparisonSection: React.FC = () => {
  return (
    <section className="section-blush">
      <div className="sls-container">
        <div className="section-header">
          <span className="eyebrow-pill">ARCHITECTURE COMPARISON</span>
          <h2 className="section-title">
            KVM VPS vs. Dedicated Server vs. Cloud Server
          </h2>
          <p className="section-subtitle">
            Compare virtualization isolation, storage architecture, scalability, and cost efficiency
            across our Super Suite server tiers.
          </p>
        </div>

        <div className="sls-table-wrap">
          <table className="sls-comp-table">
            <thead>
              <tr>
                <th style={{ width: '22%' }}>Feature</th>
                <th className="col-vps">KVM VPS (Recommended)</th>
                <th>Dedicated Server</th>
                <th>Cloud Server</th>
              </tr>
            </thead>
            <tbody>
              {COMPARISON_ROWS.map((row) => (
                <tr key={row.feature}>
                  <td className="col-feature">{row.feature}</td>
                  <td className="col-vps">{row.vps}</td>
                  <td>{row.dedicated}</td>
                  <td>{row.cloud}</td>
                </tr>
              ))}
              <tr className="sls-comp-action-row">
                <td className="col-feature">Action</td>
                <td className="col-vps">
                  <a href="#vps-plans" className="btn-sls-red" style={{ padding: '0.6rem 1.2rem', fontSize: '0.85rem' }}>
                    Choose VPS Plan
                  </a>
                </td>
                <td>
                  <a href="#get-started" className="btn-sls-outline" style={{ padding: '0.55rem 1.15rem', fontSize: '0.85rem' }}>
                    Inquire for Dedicated
                  </a>
                </td>
                <td>
                  <a href="#get-started" className="btn-sls-outline" style={{ padding: '0.55rem 1.15rem', fontSize: '0.85rem' }}>
                    Inquire for Cloud
                  </a>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
};
