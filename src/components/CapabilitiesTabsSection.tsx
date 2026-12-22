import React, { useState } from 'react';
import { Box, Check, ShieldCheck, Users } from 'lucide-react';
import {
  SECURITY_RELIABILITY,
  WHATS_INCLUDED,
  WHO_IS_IT_FOR,
} from '../data/vpsData';
import { FeatureIcon } from './FeatureIcon';
import './CapabilitiesTabsSection.css';

type CapTab = 'security' | 'included' | 'who';

const GLANCE_SPECS = [
  { label: 'KVM Hypervisor', value: 'AMD EPYC & Intel Xeon' },
  { label: 'Out-of-Band Access', value: 'Full Root SSH & HTML5 VNC' },
  { label: 'NVMe RAID Storage', value: 'Enterprise Gen4 RAID-10' },
  { label: 'Network & Uplinks', value: '1 Gbps – 10 Gbps Unmetered' },
  { label: 'DDoS & Firewall', value: '2.5 Tbps Inline Shield' },
  { label: 'Uptime & Support SLA', value: '99.99% SLA & 24×7 NOC' },
];

export const CapabilitiesTabsSection: React.FC = () => {
  const [activeTab, setActiveTab] = useState<CapTab>('security');

  return (
    <section className="section-white">
      <div className="sls-container">
        <div className="sls-cap-tabs-wrap">
          <div className="sls-cap-tabs" role="tablist" aria-label="Security, Inclusions and Use Cases">
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'security'}
              className={`sls-cap-tab ${activeTab === 'security' ? 'active' : ''}`}
              onClick={() => setActiveTab('security')}
            >
              <ShieldCheck size={16} />
              Security &amp; Reliability
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'included'}
              className={`sls-cap-tab ${activeTab === 'included' ? 'active' : ''}`}
              onClick={() => setActiveTab('included')}
            >
              <Box size={16} />
              What Is Included
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'who'}
              className={`sls-cap-tab ${activeTab === 'who' ? 'active' : ''}`}
              onClick={() => setActiveTab('who')}
            >
              <Users size={16} />
              Who It Is For
            </button>
          </div>
        </div>

        {activeTab === 'security' && (
          <div className="sls-sec-split">
            <div>
              <span className="eyebrow-pill" style={{ marginBottom: '0.85rem' }}>
                SECURITY &amp; RELIABILITY
              </span>
              <h2 className="sls-sec-title">Security &amp; Reliability</h2>
              <p className="sls-sec-desc">
                Enterprise infrastructure safeguards engineered to protect your KVM VPS instances
                and keep mission-critical workloads online around the clock.
              </p>

              <div className="sls-sec-points">
                {SECURITY_RELIABILITY.map((item) => (
                  <div key={item.id} className="sls-sec-point">
                    <div className="sls-sec-point-icon">
                      <FeatureIcon name={item.icon} size={19} />
                    </div>
                    <div>
                      <h4>{item.title}</h4>
                      <p>{item.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="sls-glance-card">
              <div className="sls-glance-head">
                <div>
                  <span className="sls-glance-eyebrow">PLATFORM ARCHITECTURE</span>
                  <h3 className="sls-glance-title">KVM VPS at a Glance</h3>
                </div>
                <span className="sls-glance-badge" aria-hidden="true">
                  <ShieldCheck size={20} />
                </span>
              </div>

              <div className="sls-glance-grid">
                {GLANCE_SPECS.map((spec) => (
                  <div key={spec.label} className="sls-glance-tile">
                    <strong>{spec.label}</strong>
                    <span>{spec.value}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {activeTab === 'included' && (
          <div className="sls-inc-grid">
            {WHATS_INCLUDED.map((item) => (
              <div key={item.id} className="sls-inc-pill">
                <span className="sls-inc-check" aria-hidden="true">
                  <Check size={14} strokeWidth={2.75} />
                </span>
                <span>{item.title}</span>
              </div>
            ))}
          </div>
        )}

        {activeTab === 'who' && (
          <div className="sls-card-grid-3">
            {WHO_IS_IT_FOR.map((item) => (
              <div key={item.id} className="sls-feature-card">
                <div className="sls-icon-box">
                  <FeatureIcon name={item.icon} />
                </div>
                <h4>{item.title}</h4>
                <p>{item.description}</p>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
};
