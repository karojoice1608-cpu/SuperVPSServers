import React from 'react';
import { CheckCircle2, Cpu, Layers, Server, ShieldCheck } from 'lucide-react';
import './HeroSection.css';

export const HeroSection: React.FC = () => {
  return (
    <section className="sls-hero">
      <div className="sls-container">
        <div className="sls-hero-grid">
          {/* Left Column */}
          <div>
            <div className="sls-hero-tag">
              <Layers size={13} />
              HIGH-PERFORMANCE KVM VPS HOSTING
            </div>
            <h1>
              Power Your Business with Enterprise-Grade{' '}
              <span className="sls-hero-accent-word">NVMe KVM VPS</span> Servers.
            </h1>
            <p className="sls-hero-sub">
              Experience uncompromising speed, isolated AMD EPYC hardware, and complete server
              control. Built for demanding web apps, SaaS platforms, Docker workloads, and
              businesses that need maximum reliability.
            </p>

            <div className="sls-hero-ctas">
              <a href="#vps-plans" className="btn-sls-red">
                <Server size={17} />
                View VPS Plans
              </a>
            </div>

            <div className="sls-hero-trust-grid">
              <div className="sls-hero-trust-item">
                <CheckCircle2 size={16} />
                <span>100% True KVM Virtualization</span>
              </div>
              <div className="sls-hero-trust-item">
                <Cpu size={16} />
                <span>Zero RAM Overselling</span>
              </div>
              <div className="sls-hero-trust-item">
                <Server size={16} />
                <span>HTML5 VNC &amp; Rescue Console</span>
              </div>
              <div className="sls-hero-trust-item">
                <ShieldCheck size={16} />
                <span>99.99% Network &amp; Node SLA</span>
              </div>
            </div>
          </div>

          {/* Right Composite Visual + 3-Step Card */}
          <div className="sls-hero-frame">
            <div className="sls-hero-visual">
              <img
                src="/images/vps-datacenter-server.jpg"
                alt="SuperVPSServers Enterprise KVM NVMe Data Center Cluster"
              />
              <div className="sls-hero-visual-overlay" />
              <div className="sls-hero-status-bar">
                <span className="sls-status-left">
                  <span className="sls-pulse-dot" />
                  <span>AMD EPYC NVMe KVM Cluster</span>
                </span>
                <span className="sls-status-sla">
                  <ShieldCheck size={14} />
                  <span>99.99% SLA</span>
                </span>
              </div>
            </div>

            <div className="sls-stepper-panel">
              <div className="sls-stepper-header">
                <div className="sls-stepper-header-left">
                  <span className="sls-stepper-pill">HOW IT WORKS</span>
                  <span className="sls-stepper-title">Deploy Your VPS Server in Three Steps</span>
                </div>
                <span className="sls-stepper-tag">
                  <Cpu size={13} />
                  Zero RAM Overselling
                </span>
              </div>

              <div className="sls-stepper-grid">
                <a href="#vps-plans" className="sls-stepper-item">
                  <span className="sls-stepper-num">1</span>
                  <div>
                    <h3>Pick VPS</h3>
                    <p>Choose from KVM VPS plans or custom specs.</p>
                  </div>
                </a>
                <a href="#calculator" className="sls-stepper-item">
                  <span className="sls-stepper-num">2</span>
                  <div>
                    <h3>VPS Setup</h3>
                    <p>NVMe RAID and KVM VPS deploy in 60s.</p>
                  </div>
                </a>
                <a href="#get-started" className="sls-stepper-item">
                  <span className="sls-stepper-num">3</span>
                  <div>
                    <h3>Move In</h3>
                    <p>Full root &amp; VNC access with team help.</p>
                  </div>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
