import React from 'react';
import { KEY_FEATURES } from '../data/vpsData';
import { FeatureIcon } from './FeatureIcon';

export const ArchitectureSection: React.FC = () => {
  return (
    <section id="vps-capabilities" className="section-white">
      <div className="sls-container">
        <div className="section-header">
          <span className="eyebrow-pill">KVM VPS ARCHITECTURE</span>
          <h2 className="section-title">
            Everything You Need in a Powerful KVM VPS Server
          </h2>
          <p className="section-subtitle">
            Engineered on enterprise AMD EPYC hypervisors, Gen4 NVMe RAID-10 storage, and
            redundant 10 Gbps uplinks for consistent, predictable production performance.
          </p>
        </div>

        <div className="sls-pill-tabs" role="tablist" aria-label="VPS Architecture Details">
          <button
            type="button"
            role="tab"
            aria-selected={true}
            className="sls-pill-tab active"
          >
            Key Features &amp; Benefits
          </button>
        </div>

        <div className="sls-card-grid-4">
          {KEY_FEATURES.map((item) => (
            <div key={item.id} className="sls-feature-card">
              <div className="sls-icon-box">
                <FeatureIcon name={item.icon} />
              </div>
              <h4>{item.title}</h4>
              <p>{item.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
