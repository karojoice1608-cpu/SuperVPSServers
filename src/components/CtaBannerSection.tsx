import React from 'react';
import { MessageCircle } from 'lucide-react';
import './CtaBannerSection.css';

interface CtaBannerSectionProps {
  title?: string;
  subtitle?: string;
  ctaHref?: string;
}

export const CtaBannerSection: React.FC<CtaBannerSectionProps> = ({
  title = 'Ready for Blazing-Fast NVMe KVM VPS Power?',
  subtitle = 'Launch your isolated KVM VPS in 60 seconds or talk with our engineers for a tailored multi-node cluster.',
  ctaHref = '#get-started',
}) => {
  return (
    <section id="final-cta" className="sls-cta-banner-wrap">
      <div className="sls-container">
        <div className="sls-cta-banner">
          <h2>{title}</h2>
          <p>{subtitle}</p>
          <div className="sls-cta-actions">
            <a href={ctaHref} className="btn-sls-white">
              Get in touch
            </a>
            <a
              href="https://wa.me/917401666633?text=Hello%20SuperVPSServers%20team%2C%20I%20would%20like%20to%20discuss%20a%20KVM%20VPS%20deployment."
              target="_blank"
              rel="noreferrer"
              className="btn-sls-dark"
            >
              <MessageCircle size={18} />
              WhatsApp us
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};
