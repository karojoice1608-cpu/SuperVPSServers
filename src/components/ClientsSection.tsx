import React from 'react';
import {
  ClientLogoGraphic,
  INDIAN_CLIENTS,
  INTERNATIONAL_CLIENTS,
} from './ClientLogoMarks';
import './ClientsSection.css';

export const ClientsSection: React.FC = () => {
  const intlLoop = [...INTERNATIONAL_CLIENTS, ...INTERNATIONAL_CLIENTS];
  const indiaLoop = [...INDIAN_CLIENTS, ...INDIAN_CLIENTS];

  return (
    <section className="sls-clients-section" aria-label="Our Clients">
      <div className="sls-container">
        <div className="section-header" style={{ marginBottom: '2.5rem' }}>
          <span className="eyebrow-pill">TRUSTED WORLDWIDE</span>
          <h2 className="section-title">International &amp; Indian Clients</h2>
          <p className="section-subtitle">
            Powering enterprise infrastructure, manufacturing leaders, public institutions, and
            fast-growing organizations globally and across India.
          </p>
        </div>

        {/* International Clients Strip */}
        <div className="sls-clients-group">
          <div className="sls-clients-band">
            <div className="sls-clients-label-row">
              <h3 className="sls-clients-label">International Clients</h3>
            </div>

            <div className="sls-marquee-viewport">
              <div className="sls-marquee-track">
                {intlLoop.map((client, idx) => (
                  <div
                    key={`${client.id}-${idx}`}
                    className={`sls-client-card ${client.darkCard ? 'sls-client-card--dark' : ''}`}
                    title={client.name}
                    aria-hidden={idx >= INTERNATIONAL_CLIENTS.length}
                  >
                    <ClientLogoGraphic id={client.id} />
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Indian Clients Strip */}
        <div className="sls-clients-group">
          <div className="sls-clients-band sls-clients-band--dark">
            <div className="sls-clients-label-row">
              <h3 className="sls-clients-label">Indian Clients</h3>
            </div>

            <div className="sls-marquee-viewport">
              <div className="sls-marquee-track sls-marquee-track--reverse">
                {indiaLoop.map((client, idx) => (
                  <div
                    key={`${client.id}-${idx}`}
                    className={`sls-client-card ${client.darkCard ? 'sls-client-card--dark' : ''}`}
                    title={client.name}
                    aria-hidden={idx >= INDIAN_CLIENTS.length}
                  >
                    <ClientLogoGraphic id={client.id} />
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
