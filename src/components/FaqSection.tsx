import React, { useMemo, useState } from 'react';
import { ChevronDown, Search } from 'lucide-react';
import { FaqItem, VPS_FAQS } from '../data/vpsData';
import './FaqSection.css';

interface FaqSectionProps {
  eyebrow?: string;
  title?: string;
  subtitle?: string;
  items?: FaqItem[];
}

export const FaqSection: React.FC<FaqSectionProps> = ({
  eyebrow = 'GOT QUESTIONS?',
  title = 'KVM VPS Server Questions',
  subtitle = 'Answers on instant KVM provisioning, HTML5 VNC console access, snapshots, and 99.99% uptime SLA.',
  items = VPS_FAQS,
}) => {
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState<string>('All FAQs');
  const [openId, setOpenId] = useState<string>(items[0]?.id ?? '');

  const categories = useMemo(() => {
    const unique = Array.from(new Set(items.map((item) => item.category)));
    return ['All FAQs', ...unique];
  }, [items]);

  const filteredFaqs = useMemo(() => {
    const q = query.trim().toLowerCase();
    return items.filter((item) => {
      const catMatch = category === 'All FAQs' || item.category === category;
      const textMatch =
        !q ||
        item.question.toLowerCase().includes(q) ||
        item.answer.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q);
      return catMatch && textMatch;
    });
  }, [items, category, query]);

  return (
    <section className="section-white">
      <div className="sls-container">
        <div className="section-header">
          <span className="eyebrow-pill">{eyebrow}</span>
          <h2 className="section-title">{title}</h2>
          <p className="section-subtitle">{subtitle}</p>
        </div>

        <div className="sls-faq-controls">
          <div className="sls-faq-search-wrap">
            <Search size={18} className="sls-faq-search-icon" />
            <input
              type="text"
              className="sls-faq-search"
              placeholder="Search VPS FAQs (e.g., KVM, VNC, snapshots, NVMe, DDoS, scaling)..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
          </div>

          <div className="sls-pill-tabs" style={{ marginBottom: 0 }}>
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                className={`sls-pill-tab ${category === cat ? 'active' : ''}`}
                style={{ padding: '0.52rem 1.15rem', fontSize: '0.85rem' }}
                onClick={() => setCategory(cat)}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        <div className="sls-faq-accordion">
          {filteredFaqs.length === 0 ? (
            <div
              style={{
                textAlign: 'center',
                padding: '2rem',
                background: 'var(--sls-soft-grey)',
                borderRadius: 12,
              }}
            >
              No matching FAQs found. Try another keyword or contact our 24×7 team below.
            </div>
          ) : (
            filteredFaqs.map((faq) => {
              const isOpen = openId === faq.id;
              return (
                <div key={faq.id} className={`sls-faq-item ${isOpen ? 'open' : ''}`}>
                  <button
                    type="button"
                    className="sls-faq-btn"
                    aria-expanded={isOpen}
                    onClick={() => setOpenId(isOpen ? '' : faq.id)}
                  >
                    <span>{faq.question}</span>
                    <ChevronDown size={19} className="sls-faq-chevron" />
                  </button>
                  {isOpen && <div className="sls-faq-body">{faq.answer}</div>}
                </div>
              );
            })
          )}
        </div>
      </div>
    </section>
  );
};
