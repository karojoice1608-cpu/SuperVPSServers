import React, { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import {
  ArrowRight,
  Building2,
  CheckCircle2,
  Clock,
  Headphones,
  MapPin,
  Phone,
  ShieldCheck,
} from 'lucide-react';
import { useCurrency } from '../context/CurrencyContext';

export const ContactPage: React.FC = () => {
  const [searchParams] = useSearchParams();
  const { currency: activeCurrency } = useCurrency();

  const serviceParam = searchParams.get('service');
  const specsParam = searchParams.get('specs');
  const priceParam = searchParams.get('price');
  const currencyParam = searchParams.get('currency') || activeCurrency;

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [company, setCompany] = useState('');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (specsParam || priceParam || serviceParam) {
      const symbol = currencyParam === 'USD' ? '$' : '₹';
      const lines = [
        serviceParam ? `Service: ${serviceParam}` : 'Service: KVM VPS Hosting',
        specsParam ? `Selected Configuration: ${specsParam}` : '',
        priceParam ? `Estimated Rate: ${symbol}${priceParam}/month (${currencyParam})` : '',
        '',
        'Please share provisioning availability and next steps.',
      ].filter((line, idx, arr) => line !== '' || (idx > 0 && arr[idx - 1] !== ''));
      setMessage(lines.join('\n'));
    }
  }, [serviceParam, specsParam, priceParam, currencyParam]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !phone.trim()) return;
    setSubmitted(true);
  };

  return (
    <>
      <section className="sls-hero" style={{ padding: '4.25rem 0' }}>
        <div className="sls-container">
          <div className="sls-hero-grid" style={{ gap: '3.25rem' }}>
            <div>
              <h1>
                Expert Support, Whenever{' '}
                <span className="sls-hero-accent-word">You Need It</span>
              </h1>
              <p className="sls-hero-sub" style={{ marginBottom: '1rem' }}>
                Get reliable assistance for your VPS server questions and technical issues. Submit
                a support request and our engineering team will review your request and help you
                resolve it.
              </p>
              <p className="sls-hero-sub" style={{ marginBottom: '0.85rem' }}>
                Available 24/7 for support requests. Whether you need help with KVM server
                configuration, troubleshooting, performance, or technical guidance, we are here to
                help.
              </p>
              <p
                style={{
                  fontSize: '0.86rem',
                  color: '#93c5fd',
                  opacity: 0.85,
                  marginBottom: '1.35rem',
                }}
              >
                Please do not send server passwords.
              </p>

              <div
                style={{
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '0.72rem',
                  marginBottom: '1.75rem',
                }}
              >
                <div className="sls-hero-trust-item">
                  <Clock size={17} />
                  <span>24/7 Ticket Submission</span>
                </div>
                <div className="sls-hero-trust-item">
                  <Headphones size={17} />
                  <span>Server &amp; Technical Assistance</span>
                </div>
                <div className="sls-hero-trust-item">
                  <ShieldCheck size={17} />
                  <span>Secure Support Communication</span>
                </div>
              </div>

              <div className="sls-hero-ctas" style={{ marginBottom: 0 }}>
                <a
                  href="https://support.celexsa.com/"
                  target="_blank"
                  rel="noreferrer"
                  className="btn-sls-red"
                >
                  <Headphones size={17} />
                  Create a 24/7 Ticket
                  <ArrowRight size={16} />
                </a>
              </div>
            </div>

            <div
              style={{
                borderRadius: 18,
                overflow: 'hidden',
                border: '1px solid rgba(147, 197, 253, 0.35)',
                boxShadow: '0 24px 60px rgba(0, 0, 0, 0.5)',
                background: '#080d1a',
              }}
            >
              <img
                src="/images/vps-support-hero.jpg"
                alt="24/7 SuperVPSServers Technical Support Engineer at Dual-Monitor Workstation"
                style={{
                  width: '100%',
                  height: 390,
                  objectFit: 'cover',
                  display: 'block',
                }}
              />
            </div>
          </div>
        </div>
      </section>

      <section id="contact-form" className="section-blush">
        <div className="sls-container">
          <div className="sls-mig-split" style={{ alignItems: 'center' }}>
            {/* Contact Form */}
            <div className="sls-form-card" style={{ margin: 0, maxWidth: '100%' }}>
              <div className="sls-form-head" style={{ textAlign: 'left' }}>
                <span className="eyebrow-pill">ORDER &amp; INQUIRY</span>
                <h2>Send Us Your Requirements</h2>
                <p>
                  {specsParam
                    ? 'Your selected VPS configuration has been pre-filled below.'
                    : 'Fields marked with * are required.'}
                </p>
              </div>

              {submitted ? (
                <div className="sls-form-success">
                  <CheckCircle2 size={28} style={{ marginBottom: '0.5rem' }} />
                  <div>
                    Thank you, {name}! Your inquiry has been sent to our 24×7 provisioning desk.
                    We will reply to {email} shortly.
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit}>
                  <div className="sls-form-grid-2">
                    <div className="sls-field">
                      <label htmlFor="c-name">Full Name *</label>
                      <input
                        id="c-name"
                        required
                        className="sls-input"
                        placeholder="John Doe"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                      />
                    </div>
                    <div className="sls-field">
                      <label htmlFor="c-email">Email *</label>
                      <input
                        id="c-email"
                        type="email"
                        required
                        className="sls-input"
                        placeholder="john@company.com"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                      />
                    </div>
                    <div className="sls-field">
                      <label htmlFor="c-phone">Phone Number *</label>
                      <input
                        id="c-phone"
                        type="tel"
                        required
                        className="sls-input"
                        placeholder="+91 98765 43210"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                      />
                    </div>
                    <div className="sls-field">
                      <label htmlFor="c-company">Company Name</label>
                      <input
                        id="c-company"
                        className="sls-input"
                        placeholder="Acme Tech"
                        value={company}
                        onChange={(e) => setCompany(e.target.value)}
                      />
                    </div>
                  </div>

                  <div className="sls-field" style={{ marginBottom: '1.5rem' }}>
                    <label htmlFor="c-msg">Message</label>
                    <textarea
                      id="c-msg"
                      className="sls-textarea"
                      style={{ minHeight: 150 }}
                      placeholder="Describe your VPS specs, OS preference, or support request..."
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                    />
                  </div>

                  <button type="submit" className="btn-sls-red" style={{ width: '100%' }}>
                    Submit Request <ArrowRight size={16} />
                  </button>
                </form>
              )}
            </div>

            {/* Visit Us Card */}
            <div className="sls-visit-card">
              <h3 className="sls-visit-title">Visit us</h3>

              <div className="sls-visit-rows">
                <div className="sls-visit-row">
                  <span className="sls-visit-icon">
                    <Building2 size={18} />
                  </span>
                  <div>
                    <span className="sls-visit-label">MANAGED BY</span>
                    <p className="sls-visit-value">CELEXSA Technologies</p>
                  </div>
                </div>

                <div className="sls-visit-row">
                  <span className="sls-visit-icon">
                    <MapPin size={18} />
                  </span>
                  <div>
                    <span className="sls-visit-label">ADDRESS</span>
                    <p className="sls-visit-value">
                      2/609, Rajiv Gandhi Salai, Seevaram, Thoraipakkam, Tamil Nadu 600097
                    </p>
                  </div>
                </div>

                <div className="sls-visit-row">
                  <span className="sls-visit-icon">
                    <Phone size={18} />
                  </span>
                  <div>
                    <span className="sls-visit-label">CALL US</span>
                    <p className="sls-visit-value">
                      <a href="tel:+917401666633">+91 7401 6666 33</a>
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};
