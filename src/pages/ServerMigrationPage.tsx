import React, { useState } from 'react';
import {
  ArrowRight,
  Calculator,
  Check,
  CheckCircle2,
  Eye,
  Gift,
  KeyRound,
  Layers,
  LogIn,
  MailCheck,
  ShieldCheck,
} from 'lucide-react';
import { FeatureIcon } from '../components/FeatureIcon';
import { FaqSection } from '../components/FaqSection';
import { CtaBannerSection } from '../components/CtaBannerSection';
import { useCurrency } from '../context/CurrencyContext';
import { FaqItem } from '../data/vpsData';

const MIGRATION_FAQS: FaqItem[] = [
  {
    id: 'mig-1',
    category: 'Downtime & Timelines',
    question: 'Will my website or store experience any downtime during migration?',
    answer:
      'No. Your current server remains 100% active and serves visitors normally while we copy data in the background. After staging tests pass, we run a rapid final database catchup sync and point DNS. Visitors transition seamlessly with zero downtime.',
  },
  {
    id: 'mig-2',
    category: 'Downtime & Timelines',
    question: 'How long does a typical VPS server migration take?',
    answer:
      'Most single VPS nodes or control panel accounts are completely migrated, verified, and cut over within 4 to 8 hours. Large databases (100+ GB) or multi-node clusters are scheduled over a planned 24 to 48 hour window with zero disruption.',
  },
  {
    id: 'mig-3',
    category: 'Email & Stack Upgrades',
    question: 'What happens to incoming emails while the migration is happening?',
    answer:
      'We lower DNS MX record TTLs beforehand and perform a secondary incremental mail sync right after DNS changes propagate. Any message received on the old server during propagation is synced over automatically so no emails are dropped.',
  },
  {
    id: 'mig-4',
    category: 'Email & Stack Upgrades',
    question: 'Can you migrate legacy servers onto modern KVM VPS infrastructure?',
    answer:
      'Yes, this is one of our most common requests. Instead of risky in-place upgrades, we provision a fresh NVMe KVM VPS node, migrate your data cleanly, update PHP/database runtimes safely, and verify everything thoroughly before cutover.',
  },
  {
    id: 'mig-5',
    category: 'Safety & Rollback',
    question: "What if something doesn't work after going live?",
    answer:
      'Your old server is kept completely intact and online for at least 7 days. In the unlikely event of an unforeseen issue, we can roll back DNS to the source server within 60 seconds with zero data disruption.',
  },
  {
    id: 'mig-6',
    category: 'Safety & Rollback',
    question: 'Can I test my websites on the new VPS before updating DNS?',
    answer:
      'Yes. After syncing your data, we provide private staging preview instructions (local hosts mapping) so you can log into your admin panels, test checkout flows, and verify database integrity before we switch live DNS.',
  },
];

const FEAR_CARDS = [
  {
    id: 'f1',
    title: 'Data Loss & Desync',
    description:
      'We use transactional database freezing and final delta rsync so not a single byte is lost.',
    icon: 'database',
  },
  {
    id: 'f2',
    title: 'Extended DNS Downtime',
    description:
      'We reduce TTLs to 300s in advance, ensuring instant worldwide cutover with zero traffic blackout.',
    icon: 'globe',
  },
  {
    id: 'f3',
    title: 'Dropped Client Emails',
    description:
      'Dual-delivery mail routing and final incremental IMAP synchronization preserve every inbox message.',
    icon: 'headphones',
  },
  {
    id: 'f4',
    title: 'Hidden Bugs & Errors',
    description:
      'You preview and test your dynamic pages on the new VPS via local hosts mapping before DNS flips.',
    icon: 'shield',
  },
];

const SUPPORTED_WORKLOADS = [
  {
    id: 'w1',
    title: 'Control Panel Accounts',
    description:
      'Complete migration of cPanel/WHM, Plesk, DirectAdmin, CyberPanel, and Webmin accounts including files, DNS zones, mailboxes, and crons.',
    icon: 'monitor',
  },
  {
    id: 'w2',
    title: 'Databases & Replication',
    description:
      'MySQL, MariaDB, PostgreSQL, Redis, and MongoDB transfers with zero data loss, character set preservation, and query engine optimization.',
    icon: 'database',
  },
  {
    id: 'w3',
    title: 'Custom VPS Web Stacks',
    description:
      'Laravel, Node.js, Python/Django, WordPress, Magento, Ruby on Rails, and Docker containerized workloads on clean LEMP/LAMP architectures.',
    icon: 'code',
  },
  {
    id: 'w4',
    title: 'Corporate Mail & IMAP Inboxes',
    description:
      'Complete transfer of mail accounts, folder hierarchies, sent items, mail filters, and DNS authentication records (SPF, DKIM, DMARC).',
    icon: 'globe',
  },
  {
    id: 'w5',
    title: 'Bare Metal to KVM VPS',
    description:
      'Physical or legacy server transfer, raw volume synchronization, service adaptation, and hypervisor driver configuration.',
    icon: 'hard-drive',
  },
  {
    id: 'w6',
    title: 'Cross-Cloud Provider Transfers',
    description:
      'Migration from AWS EC2/RDS, DigitalOcean, Hetzner, Linode, Google Cloud Platform, Microsoft Azure, OVH, or GoDaddy.',
    icon: 'server',
  },
];

const MIGRATION_RUNBOOKS = [
  {
    badge: 'Fast & Automated',
    darkBadge: false,
    title: 'Same-Panel Migration',
    description:
      'cPanel to cPanel, Plesk to Plesk, or DirectAdmin to DirectAdmin. Complete 1:1 replica of all settings, configurations, and emails.',
  },
  {
    badge: 'Cost Optimization',
    darkBadge: true,
    title: 'Panel to Pure LEMP',
    description:
      'Move away from expensive panel license fees to lightning-fast native Nginx, CyberPanel, or HestiaCP with substantial performance gains.',
  },
  {
    badge: 'Security Critical',
    darkBadge: false,
    title: 'Legacy OS to Modern LTS',
    description:
      'Replace end-of-life server builds with modern, hardened LTS VPS environments while keeping your applications and data clean.',
  },
  {
    badge: 'High-Scale',
    darkBadge: true,
    title: 'Multi-Tier Architecture',
    description:
      'Deconstruct monolithic single servers into dedicated web frontends, MariaDB database backends, and Redis cache clusters.',
  },
];

const SIX_STEPS = [
  {
    num: 1,
    title: 'Server Assessment',
    description:
      'The engineer checks the existing server, website, databases, storage, and email configuration.',
  },
  {
    num: 2,
    title: 'Migration Preparation',
    description:
      'The engineer prepares the new KVM VPS and configures the required settings for migration.',
  },
  {
    num: 3,
    title: 'Data Migration',
    description:
      'The engineer transfers website files, databases, emails, and other data to the new VPS.',
  },
  {
    num: 4,
    title: 'Server Testing & Verification',
    description:
      'The engineer tests the new VPS to ensure it is working properly and verifies website access, databases, emails, security, and configurations.',
  },
  {
    num: 5,
    title: 'Server Activation',
    description:
      'The engineer points the domain to the new VPS and verifies that the website and services are running correctly.',
  },
  {
    num: 6,
    title: 'Post-Migration Monitoring',
    description:
      'The engineer monitors VPS performance, checks for issues, and provides technical support after migration.',
  },
];

type QuoteTab = 'calc' | 'scopes' | 'included';

export const ServerMigrationPage: React.FC = () => {
  const { formatAmount } = useCurrency();
  const [quoteTab, setQuoteTab] = useState<QuoteTab>('calc');

  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [company, setCompany] = useState('');
  const [currentHost, setCurrentHost] = useState('');
  const [serverType, setServerType] = useState('Shared hosting');
  const [platform, setPlatform] = useState('cPanel / WHM');
  const [websiteCount, setWebsiteCount] = useState('');
  const [dataSizeGb, setDataSizeGb] = useState('');
  const [needEmail, setNeedEmail] = useState('Yes');
  const [switchDate, setSwitchDate] = useState('');
  const [details, setDetails] = useState('');
  const [consent, setConsent] = useState(true);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!fullName.trim() || !email.trim() || !phone.trim() || !consent) return;
    setSubmitted(true);
  };

  return (
    <>
      {/* Section 1: Hero Banner (1 Primary Button) */}
      <section className="sls-hero" style={{ padding: '4rem 0' }}>
        <div className="sls-container">
          <div className="sls-hero-grid">
            <div>
              <div className="sls-hero-tag">ZERO-DOWNTIME MIGRATION SERVICES</div>
              <h1>
                Zero-Downtime KVM VPS{' '}
                <span className="sls-hero-accent-word">Server Migration</span> Services
              </h1>
              <p className="sls-hero-sub">
                Move your websites, databases, Docker containers, and email workloads to
                SuperVPSServers.com without broken links, lost transactions, or DNS headaches.
              </p>
              <div className="sls-hero-ctas">
                <a href="#migration-form" className="btn-sls-red">
                  <LogIn size={17} />
                  Request Migration
                </a>
              </div>

              <div className="sls-hero-trust-grid">
                <div className="sls-hero-trust-item">
                  <ShieldCheck size={16} />
                  <span>100% Zero-Downtime Guarantee</span>
                </div>
                <div className="sls-hero-trust-item">
                  <Eye size={16} />
                  <span>Live Staging Verification Before DNS Switch</span>
                </div>
                <div className="sls-hero-trust-item">
                  <MailCheck size={16} />
                  <span>Zero Lost Mail &amp; Full IMAP Sync</span>
                </div>
                <div className="sls-hero-trust-item">
                  <Gift size={16} />
                  <span>Free With All 12-Month Server Plans</span>
                </div>
              </div>
            </div>

            <div className="sls-subhero-visual">
              <div className="sls-subhero-img-wrap">
                <img
                  src="/images/vps-migration-hero.jpg"
                  alt="Zero-Downtime Cloud VPS Cluster Fiber Migration"
                />
                <div className="sls-hero-visual-overlay" />
                <div className="sls-hero-status-bar">
                  <span className="sls-status-left">
                    <span className="sls-pulse-dot" />
                    <span>Encrypted Live Delta VPS Sync</span>
                  </span>
                  <span className="sls-status-sla">
                    <ShieldCheck size={14} />
                    <span>100% Data Safe</span>
                  </span>
                </div>
              </div>
              <div className="sls-subhero-caption">
                <span>cPanel, Plesk, Docker, MySQL &amp; PostgreSQL Transfers</span>
                <span className="font-mono" style={{ color: '#93c5fd', fontWeight: 600 }}>
                  100% Checksum Verified
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 2: Risk-Free Transition */}
      <section id="why-risk-free" className="section-white">
        <div className="sls-container">
          <div className="sls-mig-split" style={{ alignItems: 'center' }}>
            <div>
              <span className="eyebrow-pill">RISK-FREE TRANSITION</span>
              <h2 className="section-title" style={{ textAlign: 'left' }}>
                Why Moving a VPS Feels Risky, and How We Make It Safe
              </h2>
              <p className="section-subtitle" style={{ textAlign: 'left', margin: '0 0 1rem' }}>
                Moving a live production server is often feared because a mistake can mean corrupted
                databases, dropped customer transactions, missing emails, or a broken website at the
                worst possible moment.
              </p>
              <p style={{ color: 'var(--sls-body)', marginBottom: '1.75rem' }}>
                At SuperVPSServers.com, we eliminate uncertainty through proven engineering
                runbooks. We make read-only copies without touching your live production traffic,
                thoroughly test your application on our isolated staging nodes, and perform the
                final DNS cutover only after your explicit sign-off.
              </p>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.85rem' }}>
                <a href="#migration-process" className="btn-sls-red">
                  See How Our Process Works <ArrowRight size={16} />
                </a>
                <a href="#migration-form" className="btn-sls-outline">
                  Get Custom Quote
                </a>
              </div>
            </div>

            <div className="sls-card-grid-2">
              {FEAR_CARDS.map((card) => (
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
        </div>
      </section>

      {/* Section 3: What We Can Migrate (6 Cards) */}
      <section id="what-we-migrate" className="section-blush">
        <div className="sls-container">
          <div className="section-header">
            <span className="eyebrow-pill">SUPPORTED WORKLOADS</span>
            <h2 className="section-title">What We Can Migrate to SuperVPSServers</h2>
            <p className="section-subtitle">
              Our VPS engineers handle full-stack migrations across all web technologies,
              databases, control panels, and cloud providers.
            </p>
          </div>
          <div className="sls-card-grid-3">
            {SUPPORTED_WORKLOADS.map((item) => (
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

      {/* Section 4: Migration Types We Handle (4 Cards) */}
      <section id="migration-types" className="section-white">
        <div className="sls-container">
          <div className="section-header">
            <span className="eyebrow-pill">VERSATILE EXPERTISE</span>
            <h2 className="section-title">Proven Migration Runbooks for Every Scenario</h2>
            <p className="section-subtitle">
              Whether you need a quick panel-to-panel sync or a full multi-tier infrastructure
              upgrade, we follow tested engineering runbooks.
            </p>
          </div>
          <div className="sls-card-grid-4">
            {MIGRATION_RUNBOOKS.map((item) => (
              <div key={item.title} className="sls-mgmt-card">
                <span
                  className="sls-mgmt-badge"
                  style={
                    item.darkBadge
                      ? { background: '#0b1221', color: '#ffffff' }
                      : {
                          background: 'var(--sls-red-light)',
                          color: 'var(--sls-red-hover)',
                          border: '1px solid var(--sls-red-border)',
                        }
                  }
                >
                  {item.badge}
                </span>
                <h4 style={{ fontSize: '1.15rem', marginBottom: '0.6rem' }}>{item.title}</h4>
                <p style={{ fontSize: '0.92rem', margin: 0 }}>{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Section 5: 6-Stage Step-by-Step Migration Process */}
      <section id="migration-process" className="section-blush">
        <div className="sls-container">
          <div className="section-header">
            <span className="eyebrow-pill">STEP-BY-STEP EXECUTION</span>
            <h2 className="section-title">How Our Zero-Downtime Migration Process Works</h2>
            <p className="section-subtitle">
              Six disciplined steps to ensure total data fidelity, complete verification, and
              uninterrupted online operations.
            </p>
          </div>
          <div className="sls-card-grid-3">
            {SIX_STEPS.map((step) => (
              <div key={step.num} className="sls-step-card">
                <span className="sls-step-num-lg">{step.num}</span>
                <h4>{step.title}</h4>
                <p>{step.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Section 6: Our Migration Promises & What We Need */}
      <section id="migration-needs-promises" className="section-white">
        <div className="sls-container">
          <div className="section-header">
            <span className="eyebrow-pill">GUARANTEED COMMITMENTS</span>
            <h2 className="section-title">Our Migration Promises to You</h2>
            <p className="section-subtitle">
              Your online business depends on continuous availability. We treat every migration with
              absolute care and explicit guarantees.
            </p>
          </div>

          <div className="sls-mgmt-grid">
            <div className="sls-mgmt-card">
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', marginBottom: '1.35rem' }}>
                <ShieldCheck size={22} color="var(--sls-primary-red)" />
                <h3 style={{ margin: 0 }}>What We Promise</h3>
              </div>
              <div className="sls-process-steps">
                <div className="sls-process-step">
                  <CheckCircle2 size={20} color="#16a34a" style={{ flexShrink: 0, marginTop: 2 }} />
                  <div>
                    <h4>Zero Scheduled Downtime</h4>
                    <p>
                      Your old server serves live traffic continuously until the new VPS is 100%
                      verified and DNS propagates.
                    </p>
                  </div>
                </div>
                <div className="sls-process-step">
                  <CheckCircle2 size={20} color="#16a34a" style={{ flexShrink: 0, marginTop: 2 }} />
                  <div>
                    <h4>Zero Lost Data Guarantee</h4>
                    <p>
                      Every database record, image, mail message, and file is cross-checked with MD5
                      checksums before DNS cutover.
                    </p>
                  </div>
                </div>
                <div className="sls-process-step">
                  <CheckCircle2 size={20} color="#16a34a" style={{ flexShrink: 0, marginTop: 2 }} />
                  <div>
                    <h4>Non-Destructive Read-Only Access</h4>
                    <p>
                      We never modify or delete data on your existing server. Your source system
                      remains untouched as a safe rollback.
                    </p>
                  </div>
                </div>
                <div className="sls-process-step">
                  <CheckCircle2 size={20} color="#16a34a" style={{ flexShrink: 0, marginTop: 2 }} />
                  <div>
                    <h4>Senior VPS Sysadmin Assigned</h4>
                    <p>
                      A dedicated named engineer manages your entire migration end-to-end with direct
                      WhatsApp communication.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="sls-process-card">
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', marginBottom: '1.35rem' }}>
                <KeyRound size={22} color="var(--sls-primary-red)" />
                <h3 style={{ margin: 0 }}>What We Need From You</h3>
              </div>
              <div className="sls-process-steps">
                <div className="sls-process-step">
                  <span className="sls-process-num">1</span>
                  <div>
                    <h4>Current Server Credentials</h4>
                    <p>
                      SSH root access, cPanel/Plesk login, or cloud provider panel access for data
                      extraction.
                    </p>
                  </div>
                </div>
                <div className="sls-process-step">
                  <span className="sls-process-num">2</span>
                  <div>
                    <h4>DNS Management Access</h4>
                    <p>
                      Access to your domain registrar (Cloudflare, GoDaddy, Namecheap) to adjust
                      TTLs and point DNS records.
                    </p>
                  </div>
                </div>
                <div className="sls-process-step">
                  <span className="sls-process-num">3</span>
                  <div>
                    <h4>List of Special Applications / Crons</h4>
                    <p>
                      Details on any custom background daemons, worker queues, external API
                      webhooks, or IP whitelists.
                    </p>
                  </div>
                </div>
                <div className="sls-process-step">
                  <span className="sls-process-num">4</span>
                  <div>
                    <h4>Preferred Cutover Window</h4>
                    <p>
                      Let us know if you prefer evening hours, weekends, or specific low-traffic
                      times for the final DNS switch.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 7: Quote-Based Pricing Tabs */}
      <section id="migration-pricing" className="section-blush">
        <div className="sls-container">
          <div className="section-header">
            <span className="eyebrow-pill">QUOTE-BASED PRICING</span>
            <h2 className="section-title">Your Migration, Quoted to Your Exact Scope</h2>
            <p className="section-subtitle">
              Every server deployment is unique. Fill out our simple scope form and our senior
              engineers will deliver a fixed, transparent quote within 2 hours.
            </p>
          </div>

          <div className="sls-quote-card">
            <div className="sls-pill-tabs" role="tablist" aria-label="Migration Pricing Details">
              <button
                type="button"
                role="tab"
                aria-selected={quoteTab === 'calc'}
                className={`sls-pill-tab ${quoteTab === 'calc' ? 'active' : ''}`}
                onClick={() => setQuoteTab('calc')}
              >
                <Calculator size={16} />
                How It&apos;s Calculated
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={quoteTab === 'scopes'}
                className={`sls-pill-tab ${quoteTab === 'scopes' ? 'active' : ''}`}
                onClick={() => setQuoteTab('scopes')}
              >
                <Layers size={16} />
                Typical Scopes
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={quoteTab === 'included'}
                className={`sls-pill-tab ${quoteTab === 'included' ? 'active' : ''}`}
                onClick={() => setQuoteTab('included')}
              >
                <ShieldCheck size={16} />
                What&apos;s Included Free
              </button>
            </div>

            {quoteTab === 'calc' && (
              <div className="sls-mgmt-grid" style={{ alignItems: 'center' }}>
                <div>
                  <h3 style={{ fontSize: '1.4rem', marginBottom: '0.75rem' }}>
                    Free with Any 12-Month Plan
                  </h3>
                  <p style={{ color: 'var(--sls-body)' }}>
                    When you deploy any SuperVPSServers.com KVM VPS or Cloud Server on an annual
                    billing commitment, our team provides <strong>100% Free Migration</strong> for
                    your primary infrastructure (up to 30 cPanel accounts or 1 large custom
                    application).
                  </p>
                  <div className="sls-quote-callout">
                    <strong>Standalone Migrations:</strong> For monthly plans or third-party server
                    moves, migrations start at a transparent one-time rate of{' '}
                    <strong style={{ color: 'var(--sls-red-hover)' }}>
                      {formatAmount(1999, 24)}
                    </strong>{' '}
                    per VPS.
                  </div>
                </div>

                <div
                  style={{
                    padding: '1.5rem',
                    borderRadius: 14,
                    background: 'var(--sls-soft-grey)',
                    border: '1px solid var(--sls-border-crimson-soft)',
                  }}
                >
                  <h4 style={{ fontSize: '1.05rem', marginBottom: '0.85rem' }}>
                    Quote Determinants:
                  </h4>
                  <ul className="sls-mgmt-list" style={{ marginBottom: 0 }}>
                    <li>
                      <Check size={17} />
                      <span>Total data size (GB / TB to transfer)</span>
                    </li>
                    <li>
                      <Check size={17} />
                      <span>Database size and complexity (MySQL / Postgres / Redis)</span>
                    </li>
                    <li>
                      <Check size={17} />
                      <span>Source control panel (cPanel vs bare LEMP/LAMP terminal)</span>
                    </li>
                    <li>
                      <Check size={17} />
                      <span>Number of active mailboxes and email volume</span>
                    </li>
                  </ul>
                </div>
              </div>
            )}

            {quoteTab === 'scopes' && (
              <div className="sls-card-grid-3">
                <div className="sls-scope-card">
                  <span className="sls-mgmt-badge" style={{ marginBottom: '0.25rem' }}>
                    Scope A
                  </span>
                  <h5>Standard Web Server</h5>
                  <p>
                    Up to 10 WordPress / PHP sites or 1 standard cPanel account (&lt; 50 GB data).
                    Completed in under 4 hours.
                  </p>
                  <strong style={{ color: 'var(--sls-primary-red)' }}>
                    Free on Annual Plans
                  </strong>
                </div>
                <div className="sls-scope-card">
                  <span
                    className="sls-mgmt-badge"
                    style={{
                      marginBottom: '0.25rem',
                      background: 'var(--sls-red-light)',
                      color: 'var(--sls-red-hover)',
                      border: '1px solid var(--sls-red-border)',
                    }}
                  >
                    Scope B
                  </span>
                  <h5>E-Commerce &amp; Large DB</h5>
                  <p>
                    WooCommerce, Magento, or custom app with 50–250 GB data, active transactions,
                    and multi-GB MySQL database.
                  </p>
                  <strong style={{ color: 'var(--sls-primary-red)' }}>
                    Free on Annual VPS Plans
                  </strong>
                </div>
                <div className="sls-scope-card">
                  <span
                    className="sls-mgmt-badge"
                    style={{
                      marginBottom: '0.25rem',
                      background: '#0b1221',
                      color: '#ffffff',
                    }}
                  >
                    Scope C
                  </span>
                  <h5>Enterprise Multi-Node Cluster</h5>
                  <p>
                    Multiple VPS nodes, separate database replicas, Redis caching, 500+ GB data, and
                    custom CI/CD pipelines.
                  </p>
                  <strong style={{ color: 'var(--sls-primary-red)' }}>
                    Custom Cluster Quote
                  </strong>
                </div>
              </div>
            )}

            {quoteTab === 'included' && (
              <div className="sls-card-grid-2">
                <div className="sls-process-step" style={{ borderBottom: 'none', paddingBottom: 0 }}>
                  <CheckCircle2 size={22} color="var(--sls-primary-red)" style={{ flexShrink: 0 }} />
                  <div>
                    <h4>Free SSL Re-issuance</h4>
                    <p>
                      Let&apos;s Encrypt or commercial SSL re-installation with automatic
                      HTTP-to-HTTPS redirect.
                    </p>
                  </div>
                </div>
                <div className="sls-process-step" style={{ borderBottom: 'none', paddingBottom: 0 }}>
                  <CheckCircle2 size={22} color="var(--sls-primary-red)" style={{ flexShrink: 0 }} />
                  <div>
                    <h4>VPS Security Hardening</h4>
                    <p>
                      Fail2ban, UFW/CSF firewall rules, and SSH port hardening applied to your
                      destination VPS.
                    </p>
                  </div>
                </div>
                <div className="sls-process-step" style={{ borderBottom: 'none', paddingBottom: 0 }}>
                  <CheckCircle2 size={22} color="var(--sls-primary-red)" style={{ flexShrink: 0 }} />
                  <div>
                    <h4>PHP &amp; Web Stack Optimization</h4>
                    <p>
                      OPcache enablement, PHP memory limit tuning, and Nginx caching configured free
                      of charge.
                    </p>
                  </div>
                </div>
                <div className="sls-process-step" style={{ borderBottom: 'none', paddingBottom: 0 }}>
                  <CheckCircle2 size={22} color="var(--sls-primary-red)" style={{ flexShrink: 0 }} />
                  <div>
                    <h4>7 Days Post-Cutover Hypercare</h4>
                    <p>
                      Priority support engineer assigned to monitor error logs and answer questions
                      for 7 days post-move.
                    </p>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Section 8: Migration FAQ */}
      <FaqSection
        eyebrow="GOT QUESTIONS?"
        title="Frequently Asked Questions"
        subtitle="Clear answers regarding zero-downtime cutovers, timelines, email preservation, OS upgrades, and rollback safety nets."
        items={MIGRATION_FAQS}
      />

      {/* Section 9: CTA Banner Strip */}
      <CtaBannerSection
        title="Ready for a Seamless KVM VPS Move?"
        subtitle="Fill out our quick migration request and a senior VPS migration specialist will review your setup and prepare your free migration plan."
        ctaHref="#migration-form"
      />

      {/* Section 10: Detailed Migration Request Form */}
      <section id="migration-form" className="section-white">
        <div className="sls-container">
          <div className="sls-form-card">
            <div className="sls-form-head">
              <span className="eyebrow-pill">SEAMLESS TRANSFER</span>
              <h2>Request a Zero-Downtime Migration</h2>
              <p>
                Tell us where your servers live today and what you want to move. A senior migration
                engineer will inspect your scope and provide a free quote.
              </p>
            </div>

            {submitted ? (
              <div className="sls-form-success">
                <CheckCircle2 size={28} style={{ marginBottom: '0.5rem' }} />
                <div>
                  Thank you, {fullName}! Your migration request for{' '}
                  <strong>{currentHost || serverType}</strong> ({platform}
                  {dataSizeGb ? `, ~${dataSizeGb} GB` : ''}) has been logged with our migration
                  desk. A senior migration specialist will reach out to {email} within 2 hours.
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit}>
                <div className="sls-form-grid-2">
                  <div className="sls-field">
                    <label htmlFor="migrFullName">Full name *</label>
                    <input
                      id="migrFullName"
                      required
                      className="sls-input"
                      placeholder="e.g. Ananya Roy"
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                    />
                  </div>
                  <div className="sls-field">
                    <label htmlFor="migrEmail">Email *</label>
                    <input
                      id="migrEmail"
                      type="email"
                      required
                      className="sls-input"
                      placeholder="name@company.com"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                    />
                  </div>
                  <div className="sls-field">
                    <label htmlFor="migrPhone">Phone *</label>
                    <input
                      id="migrPhone"
                      type="tel"
                      required
                      className="sls-input"
                      placeholder="+91 74016 66633"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                    />
                  </div>
                  <div className="sls-field">
                    <label htmlFor="migrCompany">Company</label>
                    <input
                      id="migrCompany"
                      className="sls-input"
                      placeholder="Company or organization"
                      value={company}
                      onChange={(e) => setCompany(e.target.value)}
                    />
                  </div>
                  <div className="sls-field">
                    <label htmlFor="migrCurrentHost">Current host or provider</label>
                    <input
                      id="migrCurrentHost"
                      className="sls-input"
                      placeholder="e.g. GoDaddy, HostGator, AWS, Bluehost"
                      value={currentHost}
                      onChange={(e) => setCurrentHost(e.target.value)}
                    />
                    <span style={{ fontSize: '0.8rem', color: 'var(--sls-muted)' }}>
                      Hint: The company where your site is hosted today
                    </span>
                  </div>
                  <div className="sls-field">
                    <label htmlFor="migrServerType">Current server type *</label>
                    <select
                      id="migrServerType"
                      className="sls-select"
                      value={serverType}
                      onChange={(e) => setServerType(e.target.value)}
                    >
                      <option>Shared hosting</option>
                      <option>VPS</option>
                      <option>Cloud Server</option>
                      <option>Dedicated Server</option>
                      <option>Other</option>
                    </select>
                  </div>
                  <div className="sls-field">
                    <label htmlFor="migrPlatform">Control Panel / Stack *</label>
                    <select
                      id="migrPlatform"
                      className="sls-select"
                      value={platform}
                      onChange={(e) => setPlatform(e.target.value)}
                    >
                      <option>cPanel / WHM</option>
                      <option>Plesk</option>
                      <option>DirectAdmin</option>
                      <option>Docker / Custom Stack</option>
                      <option>Not sure</option>
                    </select>
                  </div>
                  <div className="sls-field">
                    <label htmlFor="migrWebsiteCount">Number of websites</label>
                    <input
                      id="migrWebsiteCount"
                      type="number"
                      min={1}
                      className="sls-input"
                      placeholder="e.g. 1"
                      value={websiteCount}
                      onChange={(e) => setWebsiteCount(e.target.value)}
                    />
                  </div>
                  <div className="sls-field">
                    <label htmlFor="migrDataSize">Approximate data size (GB)</label>
                    <input
                      id="migrDataSize"
                      className="sls-input"
                      placeholder="e.g. 15"
                      value={dataSizeGb}
                      onChange={(e) => setDataSizeGb(e.target.value)}
                    />
                    <span style={{ fontSize: '0.8rem', color: 'var(--sls-muted)' }}>
                      Hint: Files, databases and email together. An estimate is fine
                    </span>
                  </div>
                  <div className="sls-field">
                    <label>Do you also need email moved? *</label>
                    <div className="sls-radio-row">
                      {['Yes', 'No', 'Not sure'].map((opt) => (
                        <label key={opt} className="sls-radio-label">
                          <input
                            type="radio"
                            name="needEmail"
                            value={opt}
                            checked={needEmail === opt}
                            onChange={(e) => setNeedEmail(e.target.value)}
                          />
                          <span>{opt}</span>
                        </label>
                      ))}
                    </div>
                  </div>
                  <div className="sls-field">
                    <label htmlFor="migrSwitchDate">Preferred switch date</label>
                    <input
                      id="migrSwitchDate"
                      type="date"
                      className="sls-input"
                      value={switchDate}
                      onChange={(e) => setSwitchDate(e.target.value)}
                    />
                    <span style={{ fontSize: '0.8rem', color: 'var(--sls-muted)' }}>
                      Hint: We will confirm a convenient time with you
                    </span>
                  </div>
                </div>

                <div className="sls-field" style={{ marginTop: '0.75rem' }}>
                  <label htmlFor="migrDetails">Anything we should know?</label>
                  <textarea
                    id="migrDetails"
                    className="sls-textarea"
                    placeholder="Special software, large databases, tight deadlines..."
                    value={details}
                    onChange={(e) => setDetails(e.target.value)}
                  />
                </div>

                <label className="sls-consent-row">
                  <input
                    type="checkbox"
                    required
                    checked={consent}
                    onChange={(e) => setConsent(e.target.checked)}
                  />
                  <span>
                    I would like to be contacted about my enquiry, and to receive offers and
                    promotions from SuperVPSServers.com by email and WhatsApp.
                  </span>
                </label>

                <div className="sls-form-submit-wrap">
                  <button type="submit" className="btn-sls-red" style={{ padding: '0.95rem 2.4rem' }}>
                    <span>Request a Migration</span> <ArrowRight size={16} />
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
