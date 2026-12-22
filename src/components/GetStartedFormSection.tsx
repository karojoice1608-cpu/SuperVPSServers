import React, { useState } from 'react';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import './GetStartedFormSection.css';

export const GetStartedFormSection: React.FC = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [company, setCompany] = useState('');
  const [message, setMessage] = useState('');
  const [consent, setConsent] = useState(true);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !phone.trim()) return;
    setSubmitted(true);
  };

  return (
    <section id="get-started" className="section-blush">
      <div className="sls-container">
        <div className="sls-form-card">
          <div className="sls-form-head">
            <span className="eyebrow-pill">DIRECT SETUP</span>
            <h2>Get started</h2>
            <p>Fields marked with * are required. Our VPS engineering team responds within minutes.</p>
          </div>

          {submitted ? (
            <div className="sls-form-success">
              <CheckCircle2 size={28} style={{ marginBottom: '0.5rem' }} />
              <div>
                Thank you, {name}! Your KVM VPS request has been received. A provisioning engineer
                will reach out to {email} shortly.
              </div>
              <button
                type="button"
                className="btn-sls-outline"
                style={{ marginTop: '1rem' }}
                onClick={() => {
                  setSubmitted(false);
                  setName('');
                  setEmail('');
                  setPhone('');
                  setCompany('');
                  setMessage('');
                }}
              >
                Send Another Inquiry
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit}>
              <div className="sls-form-grid-2">
                <div className="sls-field">
                  <label htmlFor="gs-name">Full Name *</label>
                  <input
                    id="gs-name"
                    type="text"
                    required
                    className="sls-input"
                    placeholder="John Doe"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                  />
                </div>
                <div className="sls-field">
                  <label htmlFor="gs-email">Email *</label>
                  <input
                    id="gs-email"
                    type="email"
                    required
                    className="sls-input"
                    placeholder="john@company.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                  />
                </div>
                <div className="sls-field">
                  <label htmlFor="gs-phone">Phone Number *</label>
                  <input
                    id="gs-phone"
                    type="tel"
                    required
                    className="sls-input"
                    placeholder="+91 98765 43210"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                  />
                </div>
                <div className="sls-field">
                  <label htmlFor="gs-company">Company Name</label>
                  <input
                    id="gs-company"
                    type="text"
                    className="sls-input"
                    placeholder="Acme Cloud Pvt Ltd"
                    value={company}
                    onChange={(e) => setCompany(e.target.value)}
                  />
                </div>
              </div>

              <div className="sls-field">
                <label htmlFor="gs-message">Message</label>
                <textarea
                  id="gs-message"
                  className="sls-textarea"
                  placeholder="Tell us your preferred OS image, vCPU/RAM/NVMe specs, or migration requirements..."
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                />
              </div>

              <label className="sls-consent-row">
                <input
                  type="checkbox"
                  checked={consent}
                  onChange={(e) => setConsent(e.target.checked)}
                />
                <span>
                  I would like to be contacted about my enquiry and receive VPS provisioning
                  guidance from SuperVPSServers.com.
                </span>
              </label>

              <div className="sls-form-submit-wrap">
                <button type="submit" className="btn-sls-red" style={{ padding: '0.95rem 2.5rem' }}>
                  Get started <ArrowRight size={17} />
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </section>
  );
};
