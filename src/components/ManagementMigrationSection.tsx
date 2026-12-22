import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2, Headphones, Phone } from 'lucide-react';
import './ManagementMigrationSection.css';

export const ManagementMigrationSection: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'management' | 'migration'>('management');

  return (
    <section className="section-blush">
      <div className="sls-container">
        <div className="sls-pill-tabs" role="tablist" aria-label="Management and Migration">
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'management'}
            className={`sls-pill-tab ${activeTab === 'management' ? 'active' : ''}`}
            onClick={() => setActiveTab('management')}
          >
            Server Management
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'migration'}
            className={`sls-pill-tab ${activeTab === 'migration' ? 'active' : ''}`}
            onClick={() => setActiveTab('migration')}
          >
            Server Migration
          </button>
        </div>

        {activeTab === 'management' ? (
          <div>
            <div className="section-header">
              <span className="eyebrow-pill">MANAGEMENT LEVEL</span>
              <h2 className="section-title">Choose Your Level of Management</h2>
              <p className="section-subtitle">
                Keep complete root control yourself or let our 24×7 VPS systems engineers handle
                patching, security hardening, monitoring, and performance tuning.
              </p>
            </div>

            <div className="sls-mgmt-grid">
              <div className="sls-mgmt-card">
                <span className="sls-mgmt-badge">Self Managed</span>
                <h3>You Hold the Keys</h3>
                <p className="sls-mgmt-sub">
                  Built for developers, DevOps teams, and sysadmins who prefer total command over
                  their OS, kernel, and software stack.
                </p>
                <ul className="sls-mgmt-list">
                  <li>
                    <CheckCircle2 size={18} />
                    <span>Full SSH root access &amp; browser HTML5 VNC rescue console</span>
                  </li>
                  <li>
                    <CheckCircle2 size={18} />
                    <span>Instant OS reinstalls, custom ISO mounting &amp; live snapshots</span>
                  </li>
                  <li>
                    <CheckCircle2 size={18} />
                    <span>24×7 hardware node, hypervisor &amp; network uptime guarantee</span>
                  </li>
                  <li>
                    <CheckCircle2 size={18} />
                    <span>Unrestricted Docker, Kubernetes, NGINX &amp; custom firewall setup</span>
                  </li>
                </ul>
                <a href="#vps-plans" className="btn-sls-dark" style={{ width: '100%' }}>
                  Choose a Plan
                </a>
              </div>

              <div className="sls-mgmt-card highlighted">
                <span className="sls-mgmt-badge">Fully Managed</span>
                <h3>Hands-Off Server Care</h3>
                <p className="sls-mgmt-sub">
                  Our certified VPS administrators proactively monitor, patch, secure, and
                  optimize your VPS around the clock.
                </p>
                <ul className="sls-mgmt-list">
                  <li>
                    <CheckCircle2 size={18} />
                    <span>24×7×365 proactive service monitoring &amp; instant incident response</span>
                  </li>
                  <li>
                    <CheckCircle2 size={18} />
                    <span>Kernel patching, CSF/firewall hardening &amp; malware scanning</span>
                  </li>
                  <li>
                    <CheckCircle2 size={18} />
                    <span>cPanel, Plesk, DirectAdmin, NGINX, PHP-FPM &amp; MySQL tuning</span>
                  </li>
                  <li>
                    <CheckCircle2 size={18} />
                    <span>Automated off-node backup verification &amp; disaster recovery drills</span>
                  </li>
                </ul>
                <Link to="/ServerManagement" className="btn-sls-red" style={{ width: '100%' }}>
                  Explore Server Management Services <ArrowRight size={16} />
                </Link>
              </div>
            </div>
          </div>
        ) : (
          <div className="sls-mig-split">
            <div>
              <span className="eyebrow-pill">24×7×365 HELP</span>
              <h2 className="section-title" style={{ textAlign: 'left' }}>
                Support Server Migration
              </h2>
              <p className="section-subtitle" style={{ textAlign: 'left', margin: 0 }}>
                Moving from shared hosting, another VPS provider, or a legacy cloud instance? Our
                migration engineers transfer your sites, databases, Docker containers, and mail
                boxes with zero downtime.
              </p>

              <div className="sls-contact-tiles">
                <a href="tel:+917401666633" className="sls-contact-tile">
                  <span className="sls-tile-icon">
                    <Phone size={18} />
                  </span>
                  <div>
                    <span className="sls-tile-label">Direct Phone Support</span>
                    <span className="sls-tile-value">+91 74016 66633</span>
                  </div>
                </a>

                <a
                  href="https://support.celexsa.com/"
                  target="_blank"
                  rel="noreferrer"
                  className="sls-contact-tile"
                >
                  <span className="sls-tile-icon">
                    <Headphones size={18} />
                  </span>
                  <div>
                    <span className="sls-tile-label">24×7 Ticket Help</span>
                    <span className="sls-tile-value">Please Raise a Ticket</span>
                  </div>
                </a>
              </div>

              <div className="sls-mig-callout">
                <h4>Zero-Downtime Assisted Transfer Included</h4>
                <p>
                  We verify DNS TTLs, sync live databases, and test every application URL on your
                  new KVM VPS before cutting over production traffic.
                </p>
                <Link to="/ServerMigration" className="btn-sls-red">
                  View Migration Services &amp; Request Move <ArrowRight size={16} />
                </Link>
              </div>
            </div>

            <div className="sls-process-card">
              <div
                style={{
                  borderRadius: 12,
                  overflow: 'hidden',
                  height: 155,
                  marginBottom: '1.25rem',
                  border: '1px solid var(--sls-border-crimson-soft)',
                }}
              >
                <img
                  src="/images/vps-migration-hero.jpg"
                  alt="Zero-Downtime VPS Cluster Migration"
                  style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
                />
              </div>
              <h3>How Our Migration Process Works</h3>
              <div className="sls-process-steps">
                <div className="sls-process-step">
                  <span className="sls-process-num">1</span>
                  <div>
                    <h4>Discovery &amp; Plan</h4>
                    <p>
                      We audit your current control panel, databases, SSL certs, cron jobs, and
                      stack dependencies.
                    </p>
                  </div>
                </div>
                <div className="sls-process-step">
                  <span className="sls-process-num">2</span>
                  <div>
                    <h4>Copy Data Across</h4>
                    <p>
                      Encrypted rsync &amp; incremental database snapshots transfer files without
                      interrupting live users.
                    </p>
                  </div>
                </div>
                <div className="sls-process-step">
                  <span className="sls-process-num">3</span>
                  <div>
                    <h4>Test Pages &amp; Services</h4>
                    <p>
                      We validate web apps, PHP/Node versions, ports, and SSL bindings using hosts
                      preview before DNS switch.
                    </p>
                  </div>
                </div>
                <div className="sls-process-step">
                  <span className="sls-process-num">4</span>
                  <div>
                    <h4>Switch &amp; Support</h4>
                    <p>
                      Final delta sync + seamless DNS cutover backed by 24×7 post-migration
                      engineering checks.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};
