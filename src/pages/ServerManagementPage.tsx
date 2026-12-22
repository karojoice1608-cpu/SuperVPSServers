import React, { useState } from 'react';
import {
  ArrowRight,
  Award,
  CheckCircle2,
  Clock,
  Lock,
  Shield,
  ShieldCheck,
  Zap,
} from 'lucide-react';
import { FeatureIcon } from '../components/FeatureIcon';
import { FaqSection } from '../components/FaqSection';
import { CtaBannerSection } from '../components/CtaBannerSection';
import { useCurrency } from '../context/CurrencyContext';
import { FaqItem } from '../data/vpsData';

const MGMT_CARE_CARDS = [
  {
    id: 'patching',
    title: 'OS & Kernel Patching',
    description: 'Scheduled security updates, CVE vulnerability remediation, and kernel live-patching with zero surprise reboots.',
    icon: 'refresh-cw',
  },
  {
    id: 'hardening',
    title: 'Firewall & SSH Hardening',
    description: 'CSF/UFW firewall policy management, Fail2Ban intrusion blocking, key-only SSH enforcement, and malware scans.',
    icon: 'shield',
  },
  {
    id: 'monitoring',
    title: '24×7 Service Monitoring',
    description: '1-minute health checks across HTTP, NGINX, MySQL/PostgreSQL, Redis, and disk I/O with rapid engineer intervention.',
    icon: 'activity',
  },
  {
    id: 'tuning',
    title: 'Stack Performance Tuning',
    description: 'Custom PHP-FPM, NGINX/Apache, MariaDB/PostgreSQL, and sysctl tuning tailored to your exact VPS traffic profile.',
    icon: 'zap',
  },
  {
    id: 'backups',
    title: 'Backup & Snapshot Audits',
    description: 'Automated daily off-node backup schedules verified with periodic test restores so your data is always recoverable.',
    icon: 'hard-drive',
  },
  {
    id: 'panels',
    title: 'Control Panel Administration',
    description: 'Expert administration for cPanel/WHM, Plesk, DirectAdmin, CyberPanel, and containerized Docker Compose stacks.',
    icon: 'layers',
  },
];

const MGMT_FAQS: FaqItem[] = [
  {
    id: 'mfaq-1',
    category: 'Provisioning & KVM',
    question: 'Can I add Server Management to an existing VPS or another provider?',
    answer:
      'Yes. Our managed sysadmin plans cover both SuperVPSServers.com KVM VPS instances and external VPS or cloud servers.',
  },
  {
    id: 'mfaq-2',
    category: 'Root & Snapshots',
    question: 'Do I still keep root SSH access if I choose Fully Managed?',
    answer:
      'Yes, you never lose ownership or root access. Our engineers collaborate alongside your team, document configuration changes, and maintain proactive monitoring and hardening.',
  },
  {
    id: 'mfaq-3',
    category: 'Network & SLA',
    question: 'What is the response time SLA for Critical outages?',
    answer:
      'Business and Complete management tiers include 24×7×365 priority monitoring with under 15-minute incident response for service-down alerts.',
  },
];

export const ServerManagementPage: React.FC = () => {
  const { formatAmount } = useCurrency();
  const [audienceTab, setAudienceTab] = useState<'who' | 'why'>('who');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [provider, setProvider] = useState('SuperVPSServers.com');
  const [supportLevel, setSupportLevel] = useState('Business');
  const [notes, setNotes] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !phone.trim()) return;
    setSubmitted(true);
  };

  return (
    <>
      {/* Hero */}
      <section className="sls-hero" style={{ padding: '4rem 0' }}>
        <div className="sls-container">
          <div className="sls-hero-grid">
            <div>
              <div className="sls-hero-tag">24×7 PROACTIVE SYSADMIN SUPPORT</div>
              <h1>
                24×7 KVM VPS Server{' '}
                <span className="sls-hero-accent-word">Management</span> &amp; Proactive Care
              </h1>
              <p className="sls-hero-sub">
                Focus on shipping your product while our senior VPS administrators handle OS
                patching, firewall hardening, stack tuning, backups, and 24×7 incident response.
              </p>
              <div className="sls-hero-ctas">
                <a href="#management-plans" className="btn-sls-red">
                  <Shield size={17} />
                  View Support Plans
                </a>
              </div>

              <div className="sls-hero-trust-grid">
                <div className="sls-hero-trust-item">
                  <Clock size={16} />
                  <span>24/7/365 Proactive Monitoring</span>
                </div>
                <div className="sls-hero-trust-item">
                  <Award size={16} />
                  <span>Certified RHCE / LPIC Engineers</span>
                </div>
                <div className="sls-hero-trust-item">
                  <Zap size={16} />
                  <span>15-Minute Emergency Response SLA</span>
                </div>
                <div className="sls-hero-trust-item">
                  <Lock size={16} />
                  <span>Zero Shared Root SaaS Access</span>
                </div>
              </div>
            </div>

            <div className="sls-subhero-visual">
              <div className="sls-subhero-img-wrap">
                <img
                  src="/images/vps-management-hero.jpg"
                  alt="24x7 Enterprise VPS Monitoring and Server Management"
                />
                <div className="sls-hero-visual-overlay" />
                <div className="sls-hero-status-bar">
                  <span className="sls-status-left">
                    <span className="sls-pulse-dot" />
                    <span>24×7 Proactive VPS Sysadmin NOC</span>
                  </span>
                  <span className="sls-status-sla">
                    <ShieldCheck size={14} />
                    <span>&lt;15 Min SLA</span>
                  </span>
                </div>
              </div>
              <div className="sls-subhero-caption">
                <span>Kernel Patching, CSF Hardening &amp; Stack Tuning</span>
                <span className="font-mono" style={{ color: '#93c5fd', fontWeight: 600 }}>
                  RHCSA / LPIC Certified
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* What Is VPS Server Management */}
      <section className="section-white">
        <div className="sls-container">
          <div className="sls-mig-split" style={{ alignItems: 'center' }}>
            <div>
              <span className="eyebrow-pill">WHAT IS VPS SERVER MANAGEMENT?</span>
              <h2 className="section-title" style={{ textAlign: 'left' }}>
                Why Unmanaged VPS Operations Slow Teams Down, and How We Help
              </h2>
              <p className="section-subtitle" style={{ textAlign: 'left', margin: '0 0 1rem' }}>
                A production VPS requires constant vigilance: security advisories, database
                slowdowns, log growth, backup verification, and sudden traffic spikes can pull your
                developers away from shipping product.
              </p>
              <p style={{ color: 'var(--sls-body)', margin: 0 }}>
                At SuperVPSServers.com, our certified sysadmins take over day-to-day server
                operations. We harden, patch, tune, monitor, and recover your VPS nodes 24×7—whether
                hosted on our KVM infrastructure or external cloud providers—while you keep full
                root ownership.
              </p>
            </div>

            <div className="sls-card-grid-2">
              <div className="sls-feature-card">
                <div className="sls-icon-box">
                  <FeatureIcon name="activity" />
                </div>
                <h4>24×7 Proactive Monitoring</h4>
                <p>
                  1-minute synthetic checks, CPU/RAM alerts, and immediate human triage before end
                  users ever notice an issue.
                </p>
              </div>
              <div className="sls-feature-card">
                <div className="sls-icon-box">
                  <FeatureIcon name="shield" />
                </div>
                <h4>Kernel &amp; CVE Patching</h4>
                <p>
                  Continuous OS and package vulnerability updates applied safely with pre-patch KVM
                  rollback snapshots.
                </p>
              </div>
              <div className="sls-feature-card">
                <div className="sls-icon-box">
                  <FeatureIcon name="cpu" />
                </div>
                <h4>Web &amp; Database Tuning</h4>
                <p>
                  Custom NGINX, Apache, PHP-FPM, MySQL, PostgreSQL, and Redis optimization for
                  high-concurrency traffic.
                </p>
              </div>
              <div className="sls-feature-card">
                <div className="sls-icon-box">
                  <FeatureIcon name="hard-drive" />
                </div>
                <h4>Verified Backups &amp; Recovery</h4>
                <p>
                  Encrypted off-node backups paired with periodic restore testing so disaster
                  recovery never fails.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 6 Engineering Care Cards */}
      <section className="section-blush">
        <div className="sls-container">
          <div className="section-header">
            <span className="eyebrow-pill">ENGINEERING CARE</span>
            <h2 className="section-title">Six Pillars of Managed VPS Reliability</h2>
          </div>
          <div className="sls-card-grid-3">
            {MGMT_CARE_CARDS.map((card) => (
              <div key={card.id} className="sls-feature-card">
                <div className="sls-icon-box">
                  <FeatureIcon name={card.icon} />
                </div>
                <h4>{card.title}</h4>
                <p>{card.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Tiered Support Options Matrix */}
      <section id="management-plans" className="section-white">
        <div className="sls-container">
          <div className="section-header">
            <span className="eyebrow-pill">TIERED SUPPORT OPTIONS</span>
            <h2 className="section-title">Choose the Level of VPS Support</h2>
            <p className="section-subtitle">
              Transparent monthly plans tailored for single production VPS nodes, busy high-traffic
              e-commerce clusters, or enterprise multi-node KVM environments.
            </p>
          </div>

          <div className="sls-table-wrap">
            <table className="sls-comp-table">
              <thead>
                <tr>
                  <th className="col-plain" style={{ width: '31%' }}>
                    Features
                  </th>
                  <th className="col-plain is-center" style={{ width: '23%' }}>
                    Essential
                  </th>
                  <th className="col-vps is-center" style={{ width: '23%' }}>
                    Business
                  </th>
                  <th className="col-plain is-center" style={{ width: '23%' }}>
                    Complete
                  </th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td className="col-feature">Monitoring Coverage</td>
                  <td className="is-center">8 Hours</td>
                  <td className="col-vps-highlight is-center">
                    <span className="sls-accent-text">12 Hours</span>
                  </td>
                  <td className="is-center">
                    <strong>24/7</strong>
                  </td>
                </tr>
                <tr>
                  <td className="col-feature">Monitoring Type</td>
                  <td className="is-center">Business Hours</td>
                  <td className="col-vps-highlight is-center">
                    <strong>Extended Hours</strong>
                  </td>
                  <td className="is-center">Round-the-Clock</td>
                </tr>
                <tr>
                  <td className="col-feature">Manual Server Monitoring</td>
                  <td className="is-center">During Coverage</td>
                  <td className="col-vps-highlight is-center">
                    <strong>During Coverage</strong>
                  </td>
                  <td className="is-center">24/7</td>
                </tr>
                <tr>
                  <td className="col-feature">Server Health Checks</td>
                  <td className="is-center">During Coverage</td>
                  <td className="col-vps-highlight is-center">
                    <strong>During Coverage</strong>
                  </td>
                  <td className="is-center">Continuous</td>
                </tr>
                <tr>
                  <td className="col-feature">Performance Monitoring</td>
                  <td className="is-center">During Coverage</td>
                  <td className="col-vps-highlight is-center">
                    <strong>During Coverage</strong>
                  </td>
                  <td className="is-center">Continuous</td>
                </tr>
                <tr>
                  <td className="col-feature">Resource Utilization Checks</td>
                  <td className="is-center">During Coverage</td>
                  <td className="col-vps-highlight is-center">
                    <strong>During Coverage</strong>
                  </td>
                  <td className="is-center">Continuous</td>
                </tr>
                <tr>
                  <td className="col-feature">Issue Identification</td>
                  <td className="is-center">During Coverage</td>
                  <td className="col-vps-highlight is-center">
                    <strong>During Coverage</strong>
                  </td>
                  <td className="is-center">24/7</td>
                </tr>
                <tr>
                  <td className="col-feature">Technical Support Availability</td>
                  <td className="is-center">Business Hours</td>
                  <td className="col-vps-highlight is-center">
                    <strong>Extended Hours</strong>
                  </td>
                  <td className="is-center">24/7</td>
                </tr>
                <tr>
                  <td className="col-feature">Weekend Monitoring</td>
                  <td className="is-center" style={{ color: 'var(--sls-muted)' }}>
                    Not Included
                  </td>
                  <td className="col-vps-highlight is-center" style={{ color: 'var(--sls-muted)' }}>
                    Not Included*
                  </td>
                  <td className="is-center">
                    <span className="sls-included-badge">
                      <CheckCircle2 size={15} />
                      Included
                    </span>
                  </td>
                </tr>
                <tr>
                  <td className="col-feature">Holiday Monitoring</td>
                  <td className="is-center" style={{ color: 'var(--sls-muted)' }}>
                    Not Included
                  </td>
                  <td className="col-vps-highlight is-center" style={{ color: 'var(--sls-muted)' }}>
                    Not Included*
                  </td>
                  <td className="is-center">
                    <span className="sls-included-badge">
                      <CheckCircle2 size={15} />
                      Included
                    </span>
                  </td>
                </tr>
                <tr>
                  <td className="col-feature">Pricing</td>
                  <td className="is-center">
                    <strong>Custom Quote</strong>
                  </td>
                  <td className="col-vps-highlight is-center">
                    <span className="sls-accent-text">Custom Quote</span>
                  </td>
                  <td className="is-center">
                    <strong>Custom Quote</strong>
                  </td>
                </tr>
                <tr className="sls-comp-action-row">
                  <td />
                  <td className="is-center">
                    <a
                      href="#management-form"
                      onClick={() => setSupportLevel('Essential')}
                      className="btn-sls-outline"
                      style={{ padding: '0.7rem 1.4rem' }}
                    >
                      Select Essential
                    </a>
                  </td>
                  <td className="col-vps-highlight is-center">
                    <a
                      href="#management-form"
                      onClick={() => setSupportLevel('Business')}
                      className="btn-sls-red"
                      style={{ padding: '0.7rem 1.4rem' }}
                    >
                      Select Business
                    </a>
                  </td>
                  <td className="is-center">
                    <a
                      href="#management-form"
                      onClick={() => setSupportLevel('Complete')}
                      className="btn-sls-outline"
                      style={{ padding: '0.7rem 1.4rem' }}
                    >
                      Select Complete
                    </a>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Self-Managed vs Managed Comparison */}
      <section id="self-vs-managed" className="section-blush">
        <div className="sls-container">
          <div className="section-header">
            <span className="eyebrow-pill">COMPARISON</span>
            <h2 className="section-title">Self-Managed or Managed? Pick What Suits You</h2>
            <p className="section-subtitle">
              Compare managing production VPS servers internally versus partnering with our
              certified 24×7 engineering team.
            </p>
          </div>
          <div className="sls-table-wrap">
            <table className="sls-comp-table">
              <thead>
                <tr>
                  <th style={{ width: '35%' }}>Responsibility Area</th>
                  <th style={{ width: '32%' }}>Self-Managed (Unmanaged)</th>
                  <th className="col-vps" style={{ width: '33%' }}>
                    SuperVPSServers Managed
                  </th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td className="col-feature">OS Setup &amp; LEMP/LAMP Stack</td>
                  <td>You execute all manual shell commands and troubleshooting</td>
                  <td className="col-vps">
                    <span className="sls-check-inline">
                      <CheckCircle2 size={17} />
                      <span>Turnkey setup tuned for your application</span>
                    </span>
                  </td>
                </tr>
                <tr>
                  <td className="col-feature">Kernel Security &amp; CVE Updates</td>
                  <td>You track security advisories and run terminal patches</td>
                  <td className="col-vps">
                    <span className="sls-check-inline">
                      <CheckCircle2 size={17} />
                      <span>Proactive testing and zero-day patching</span>
                    </span>
                  </td>
                </tr>
                <tr>
                  <td className="col-feature">3 AM Outage Alert Triaging</td>
                  <td>Your team wakes up to investigate alarms and downtime</td>
                  <td className="col-vps">
                    <span className="sls-check-inline">
                      <CheckCircle2 size={17} />
                      <span>Our 24×7 NOC handles it before you notice</span>
                    </span>
                  </td>
                </tr>
                <tr>
                  <td className="col-feature">Database Query Tuning</td>
                  <td>Requires hiring expensive external DBAs</td>
                  <td className="col-vps">
                    <span className="sls-check-inline">
                      <CheckCircle2 size={17} />
                      <span>Included slow-query profiling &amp; indexing advice</span>
                    </span>
                  </td>
                </tr>
                <tr>
                  <td className="col-feature">Disaster Recovery Drills</td>
                  <td>Often neglected until data loss occurs</td>
                  <td className="col-vps">
                    <span className="sls-check-inline">
                      <CheckCircle2 size={17} />
                      <span>Automated snapshots + periodic restoration tests</span>
                    </span>
                  </td>
                </tr>
                <tr>
                  <td className="col-feature">Monthly Cost Equivalent</td>
                  <td>{formatAmount(60000, 720)}+ / mo for full-time internal sysadmin</td>
                  <td className="col-vps">
                    <span className="sls-accent-text">
                      From only {formatAmount(1499, 18)} / mo
                    </span>{' '}
                    (Fraction of the cost)
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Who Is It For / Why Choose Us Tabs */}
      <section className="section-white">
        <div className="sls-container">
          <div className="sls-pill-tabs">
            <button
              type="button"
              className={`sls-pill-tab ${audienceTab === 'who' ? 'active' : ''}`}
              onClick={() => setAudienceTab('who')}
            >
              Who Is It For?
            </button>
            <button
              type="button"
              className={`sls-pill-tab ${audienceTab === 'why' ? 'active' : ''}`}
              onClick={() => setAudienceTab('why')}
            >
              Why Choose Us?
            </button>
          </div>
          <div className="sls-card-grid-4">
            {(audienceTab === 'who'
              ? [
                  {
                    id: 'w1',
                    title: 'Founders Without Full-Time Ops',
                    description: 'Ship features faster without hiring an in-house 24×7 infrastructure SRE team.',
                    icon: 'rocket',
                  },
                  {
                    id: 'w2',
                    title: 'Agencies Hosting Client Sites',
                    description: 'Keep dozens of WooCommerce, Laravel, and WordPress client stacks fast and secure.',
                    icon: 'layout',
                  },
                  {
                    id: 'w3',
                    title: 'High-Traffic E-Commerce',
                    description: 'Zero tolerance for checkout slowdowns or unpatched plugins during peak sales.',
                    icon: 'shopping-bag',
                  },
                  {
                    id: 'w4',
                    title: 'Growing SaaS & Enterprise Apps',
                    description: 'Offload database tuning, kernel patching, and compliance hardening for mission-critical VPS clusters.',
                    icon: 'building',
                  },
                ]
              : [
                  {
                    id: 'y1',
                    title: 'Real VPS Engineers 24×7',
                    description: 'Direct escalation to RHCSA/LPIC certified engineers—never scripted Tier-1 bots.',
                    icon: 'headphones',
                  },
                  {
                    id: 'y2',
                    title: 'Snapshot-First Safety',
                    description: 'Every major kernel or stack upgrade is preceded by a verified KVM rollback snapshot.',
                    icon: 'shield',
                  },
                  {
                    id: 'y3',
                    title: 'Transparent Change Logs',
                    description: 'Clear post-action reports documenting every sysctl, firewall, and config improvement.',
                    icon: 'terminal',
                  },
                  {
                    id: 'y4',
                    title: '15-Minute Incident Response SLA',
                    description: 'Automated 1-minute monitoring triggers rapid human triage before downtime affects your users.',
                    icon: 'zap',
                  },
                ]
            ).map((item) => (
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

      <FaqSection
        eyebrow="MANAGEMENT FAQ"
        title="Server Management Questions"
        subtitle="Details on onboarding, response SLAs, and supported VPS setups."
        items={MGMT_FAQS}
      />

      <CtaBannerSection
        title="Let Our VPS Engineers Run Your Server 24×7"
        subtitle="Get proactive monitoring, hardening, and database tuning backed by a formal response SLA."
        ctaHref="#management-form"
      />

      {/* Engineer Callback Form */}
      <section id="management-form" className="section-blush">
        <div className="sls-container">
          <div className="sls-form-card">
            <div className="sls-form-head">
              <span className="eyebrow-pill">ENGINEER CALLBACK</span>
              <h2>Request Managed VPS Onboarding</h2>
              <p>Tell us your current hosting provider and preferred support tier.</p>
            </div>
            {submitted ? (
              <div className="sls-form-success">
                <CheckCircle2 size={26} style={{ marginBottom: '0.4rem' }} />
                <div>
                  Thank you, {name}! Our {supportLevel} Management team will call you at {phone} or
                  email {email} shortly.
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit}>
                <div className="sls-form-grid-2">
                  <div className="sls-field">
                    <label htmlFor="m-name">Full Name *</label>
                    <input
                      id="m-name"
                      required
                      className="sls-input"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                    />
                  </div>
                  <div className="sls-field">
                    <label htmlFor="m-email">Email *</label>
                    <input
                      id="m-email"
                      type="email"
                      required
                      className="sls-input"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                    />
                  </div>
                  <div className="sls-field">
                    <label htmlFor="m-phone">Phone Number *</label>
                    <input
                      id="m-phone"
                      type="tel"
                      required
                      className="sls-input"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                    />
                  </div>
                  <div className="sls-field">
                    <label htmlFor="m-provider">Current Hosting Provider</label>
                    <select
                      id="m-provider"
                      className="sls-select"
                      value={provider}
                      onChange={(e) => setProvider(e.target.value)}
                    >
                      <option>SuperVPSServers.com</option>
                      <option>DigitalOcean / Vultr / Linode</option>
                      <option>AWS EC2 / Lightsail</option>
                      <option>Contabo / Hetzner / OVH</option>
                      <option>Other VPS Provider</option>
                    </select>
                  </div>
                </div>
                <div className="sls-field" style={{ marginBottom: '1.15rem' }}>
                  <label htmlFor="m-level">Support Level</label>
                  <select
                    id="m-level"
                    className="sls-select"
                    value={supportLevel}
                    onChange={(e) => setSupportLevel(e.target.value)}
                  >
                    <option>Essential</option>
                    <option>Business</option>
                    <option>Complete</option>
                  </select>
                </div>
                <div className="sls-field" style={{ marginBottom: '1.5rem' }}>
                  <label htmlFor="m-notes">Server &amp; Workload Notes</label>
                  <textarea
                    id="m-notes"
                    className="sls-textarea"
                    placeholder="OS, control panel (if any), number of VPS nodes, or urgent pain points..."
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                  />
                </div>
                <div className="sls-form-submit-wrap">
                  <button type="submit" className="btn-sls-red">
                    Request Engineer Callback <ArrowRight size={16} />
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </section>
    </>
  );
};
