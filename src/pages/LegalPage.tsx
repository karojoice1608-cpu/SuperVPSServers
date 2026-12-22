import React from 'react';

interface LegalPageProps {
  type: 'privacy' | 'terms';
}

export const LegalPage: React.FC<LegalPageProps> = ({ type }) => {
  const isPrivacy = type === 'privacy';

  return (
    <section className="section-white">
      <div className="sls-container" style={{ maxWidth: 960 }}>
        <div style={{ marginBottom: '2rem' }}>
          <span className="eyebrow-pill" style={{ marginBottom: '0.85rem' }}>
            LEGAL
          </span>
          <h1
            style={{
              fontSize: 'clamp(2rem, 3.6vw, 2.75rem)',
              fontWeight: 700,
              color: 'var(--sls-heading)',
              marginBottom: '0.85rem',
            }}
          >
            {isPrivacy ? 'Privacy Policy' : 'Terms & Conditions'}
          </h1>
          <p
            style={{
              fontSize: '1.08rem',
              lineHeight: 1.65,
              color: 'var(--sls-body)',
              marginBottom: '0.6rem',
            }}
          >
            {isPrivacy ? (
              <>
                This Privacy Policy explains how <strong>SuperVPSServers.com</strong> (operated by{' '}
                <strong>CELEXSA Technologies</strong>) collects, uses, protects, and handles
                personal and technical information when you visit our website, configure custom KVM
                VPS plans, or use our VPS Hosting, Server Management, and Server Migration services.
              </>
            ) : (
              <>
                These Terms &amp; Conditions govern your access to and use of{' '}
                <strong>SuperVPSServers.com</strong> and all KVM VPS Servers, Server Management, and
                Server Migration services provided by <strong>CELEXSA Technologies</strong>.
              </>
            )}
          </p>
          <p style={{ fontSize: '0.875rem', color: 'var(--sls-muted)', margin: 0 }}>
            <strong>Last updated:</strong> December 14, 2026
          </p>
        </div>

        {isPrivacy ? (
          <div className="sls-legal-card">
            <div>
              <h2>1. Who We Are</h2>
              <p>
                SuperVPSServers.com is a KVM VPS infrastructure and cloud hosting platform operated by{' '}
                <strong>CELEXSA Technologies</strong>, located at 2/609, Rajiv Gandhi Salai,
                Seevaram, Thoraipakkam, Chennai, Tamil Nadu 600097, India. References to
                &ldquo;we&rdquo;, &ldquo;our&rdquo;, or &ldquo;us&rdquo; refer to CELEXSA
                Technologies and its dedicated VPS operations team.
              </p>
            </div>

            <div>
              <h2>2. Information We Collect</h2>
              <p>
                When you submit an enquiry, request a callback, configure a VPS quote, or open a
                support request, we may collect:
              </p>
              <ul>
                <li>
                  Contact details including your full name, business email address, phone/WhatsApp
                  number, and company or organization name.
                </li>
                <li>
                  Infrastructure preferences such as requested vCPU cores, ECC DDR5 RAM, NVMe
                  storage, OS image choice, and server migration scope.
                </li>
                <li>
                  Support and communication records submitted through our website forms, WhatsApp,
                  email, or the CELEXSA support portal.
                </li>
                <li>
                  Technical connection metadata such as browser type, device viewport, IP address,
                  and currency preference stored locally in your browser.
                </li>
              </ul>
            </div>

            <div>
              <h2>3. How We Use Your Information</h2>
              <p>
                We use collected information strictly to respond to your enquiries, prepare custom
                KVM VPS quotes, provision and manage virtual private servers, execute zero-downtime
                server migrations, deliver 24&times;7 support, send invoices or service notices,
                and—where you have opted in—share relevant offers or promotions via email and
                WhatsApp.
              </p>
            </div>

            <div>
              <h2>4. Support Requests &amp; Server Credentials</h2>
              <p>
                Do not submit root passwords, private SSH keys, or sensitive authentication secrets
                inside public website enquiry forms. Temporary administrative access required for
                Server Management or Server Migration is exchanged only through verified support
                channels at{' '}
                <a href="https://support.celexsa.com/" target="_blank" rel="noreferrer">
                  support.celexsa.com
                </a>{' '}
                and rotated upon completion.
              </p>
            </div>

            <div>
              <h2>5. Cookies &amp; Local Preferences</h2>
              <p>
                Our website uses lightweight browser storage solely to remember UI preferences such
                as your selected currency (INR or USD). We do not sell behavioral browsing profiles
                to third-party advertising brokers.
              </p>
            </div>

            <div>
              <h2>6. Data Sharing &amp; Third-Party Services</h2>
              <p>
                We do not sell or rent customer personal data. Information is shared only with
                trusted infrastructure, datacenter, payment processing, or communications partners
                strictly necessary to provision KVM VPS instances, issue GST-compliant invoices,
                verify IPv4/IPv6 allocations, or comply with applicable legal obligations.
              </p>
            </div>

            <div>
              <h2>7. Data Security &amp; Infrastructure Safeguards</h2>
              <p>
                All KVM VPS hypervisors are hosted in ISO-certified Tier-III/IV facilities with
                physical biometric access controls, redundant 10 Gbps uplinks, isolated virtual
                instances, and always-on 2.5 Tbps inline DDoS mitigation. Client enquiry logs and
                support records are restricted to authorized personnel only.
              </p>
            </div>

            <div>
              <h2>8. Data Retention</h2>
              <p>
                We retain enquiry and billing records for as long as needed to deliver active
                services, resolve support requests, and satisfy statutory tax, accounting, and
                compliance obligations under Indian law.
              </p>
            </div>

            <div>
              <h2>9. Your Rights &amp; Preferences</h2>
              <p>
                You may request access to, correction of, or deletion of your personal contact
                details, or opt out of promotional email/WhatsApp communications at any time by
                opening a ticket at{' '}
                <a href="https://support.celexsa.com/" target="_blank" rel="noreferrer">
                  support.celexsa.com
                </a>{' '}
                or calling <a href="tel:+917401666633">+91 7401 6666 33</a>.
              </p>
            </div>

            <div>
              <h2>10. Contact Us About Privacy</h2>
              <p>
                For questions regarding this Privacy Policy, contact CELEXSA Technologies by
                calling <a href="tel:+917401666633">+91 7401 6666 33</a> or visiting{' '}
                <a href="https://support.celexsa.com/" target="_blank" rel="noreferrer">
                  support.celexsa.com
                </a>
                .
              </p>
            </div>
          </div>
        ) : (
          <div className="sls-legal-card">
            <div>
              <h2>1. Acceptance of Terms</h2>
              <p>
                By submitting an order, requesting provisioning, accessing our VPS instances, or
                using our website, you agree to be bound by these Terms &amp; Conditions on behalf
                of yourself or the organization you represent.
              </p>
            </div>

            <div>
              <h2>2. Scope of Infrastructure Services</h2>
              <p>
                SuperVPSServers.com provides hardware-virtualized KVM VPS Servers with dedicated
                AMD EPYC compute, ECC DDR5 RAM, and Gen4 NVMe RAID-10 storage, alongside ongoing
                proactive Server Management plans (Essential, Business, and Complete) and managed
                Server Migration services. Pre-configured KVM VPS instances provision automatically
                within 60 seconds, while custom multi-node configurations may require brief
                engineering verification.
              </p>
            </div>

            <div>
              <h2>3. Account Accuracy &amp; Eligibility</h2>
              <p>
                You agree to provide accurate and complete contact, billing, and business
                registration information. Services may only be used by individuals or legal entities
                capable of entering into binding agreements.
              </p>
            </div>

            <div>
              <h2>4. Root Access &amp; Customer Responsibilities</h2>
              <p>
                For self-managed KVM VPS instances, you receive full root SSH and out-of-band HTML5
                VNC rescue console access and remain solely responsible for OS configuration,
                software updates, firewall policies, credentials, and hosted content unless covered
                by an active Managed Server plan.
              </p>
            </div>

            <div>
              <h2>5. Acceptable Use Policy</h2>
              <p>
                You may not use SuperVPSServers.com infrastructure for unsolicited bulk email
                (spam), malware distribution, phishing, botnet control, unauthorized network
                scanning, denial-of-service attacks, copyright infringement, or any activity
                prohibited by Indian law or datacenter compliance regulations.
              </p>
            </div>

            <div>
              <h2>6. Billing, Currency &amp; Renewals</h2>
              <p>
                Plans are billed monthly or annually in INR or USD equivalent based on your selected
                plan and agreement. Annual billing includes a 17% discount (equivalent to 2 months
                free). Invoices must be settled prior to due dates to avoid service suspension or
                termination.
              </p>
            </div>

            <div>
              <h2>7. Cancellations &amp; Refunds</h2>
              <p>
                Standard pre-configured KVM VPS plans are covered by our 30-day money-back
                guarantee unless otherwise specified for custom high-capacity orders, third-party
                software licenses (such as cPanel or Plesk), or completed one-time migration
                engagements.
              </p>
            </div>

            <div>
              <h2>8. Uptime SLA &amp; Hypervisor Availability</h2>
              <p>
                We back our KVM VPS infrastructure with a 99.99% network and hypervisor availability
                SLA alongside proactive hardware node monitoring. Scheduled maintenance or outages
                caused by customer-side OS misconfigurations, external DNS issues, or upstream
                attacks exceeding mitigation thresholds are excluded from SLA credit calculations.
              </p>
            </div>

            <div>
              <h2>9. Snapshots, Backups &amp; Data Integrity</h2>
              <p>
                While our VPS storage utilizes hardware RAID-10 NVMe arrays and plans include
                automated snapshot or off-node backup capabilities, maintaining independent verified
                backups of critical production databases and application data remains the
                customer&rsquo;s ultimate safeguard.
              </p>
            </div>

            <div>
              <h2>10. Server Migration Terms</h2>
              <p>
                Our engineers perform non-destructive read-only transfers from your source server
                and verify functionality on staging before DNS switchover. Free migration is
                included with qualifying 12-month VPS commitments as defined in your quote.
              </p>
            </div>

            <div>
              <h2>11. Limitation of Liability</h2>
              <p>
                To the maximum extent permitted by law, CELEXSA Technologies shall not be liable for
                indirect, incidental, consequential, or lost-profit damages arising out of service
                interruptions, and total aggregate liability shall not exceed the fees paid by you
                for the affected service during the preceding three (3) billing months.
              </p>
            </div>

            <div>
              <h2>12. Governing Law &amp; Support Contact</h2>
              <p>
                These Terms &amp; Conditions are governed by the laws of India with jurisdiction in
                Chennai, Tamil Nadu. For billing, legal notices, or technical assistance, call{' '}
                <a href="tel:+917401666633">+91 7401 6666 33</a> or visit{' '}
                <a href="https://support.celexsa.com/" target="_blank" rel="noreferrer">
                  support.celexsa.com
                </a>
                .
              </p>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};
