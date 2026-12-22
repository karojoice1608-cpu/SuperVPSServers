import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, CalendarCheck2, Check, Gift, Lock } from 'lucide-react';
import { VPS_PLANS } from '../data/vpsData';
import { useCurrency } from '../context/CurrencyContext';
import './PricingSection.css';

export const PricingSection: React.FC = () => {
  const { currency, formatAmount } = useCurrency();
  const [billing, setBilling] = useState<'monthly' | 'yearly'>('monthly');

  const topPlan = VPS_PLANS[VPS_PLANS.length - 1];
  const topPlanYearlySaveInr = (topPlan.monthlyInr - topPlan.yearlyMonthlyInr) * 12;
  const topPlanYearlySaveUsd = (topPlan.monthlyUsd - topPlan.yearlyMonthlyUsd) * 12;

  return (
    <section id="vps-plans" className="section-blush">
      <div className="sls-container">
        <div className="section-header">
          <span className="eyebrow-pill">VPS SERVER LINEUP</span>
          <h2 className="section-title">
            Pre-Configured Enterprise KVM VPS Servers
          </h2>
          <p className="section-subtitle">
            Transparent pricing with true KVM virtualization, Gen4 NVMe RAID-10 storage, and zero
            hidden egress surprises.
          </p>
        </div>

        {/* Billing Toggle */}
        <div className="sls-billing-wrap">
          <div className="sls-billing-toggle" role="group" aria-label="Billing Cycle">
            <button
              type="button"
              className={`sls-billing-btn ${billing === 'monthly' ? 'active' : ''}`}
              onClick={() => setBilling('monthly')}
            >
              Monthly
            </button>
            <button
              type="button"
              className={`sls-billing-btn ${billing === 'yearly' ? 'active' : ''}`}
              onClick={() => setBilling('yearly')}
            >
              Yearly
              <span className="sls-save-pill">Save 17% (2 Months Free)</span>
            </button>
          </div>
        </div>

        {/* 3-Item Benefit Strip */}
        <div className="sls-benefit-strip">
          <div className="sls-benefit-card">
            <Gift size={18} />
            <span>Pay for 10 months, use for 12 (2 Months Free)</span>
          </div>
          <div className="sls-benefit-card">
            <CalendarCheck2 size={18} />
            <span>
              Save up to {formatAmount(topPlanYearlySaveInr, topPlanYearlySaveUsd)} on {topPlan.name}
            </span>
          </div>
          <div className="sls-benefit-card">
            <Lock size={18} />
            <span>Lock in your price for a full year</span>
          </div>
        </div>

        {/* 3-Column Pricing Cards */}
        <div className="sls-pricing-grid">
          {VPS_PLANS.map((plan) => {
            const monthlyEquivInr =
              billing === 'yearly' ? plan.yearlyMonthlyInr : plan.monthlyInr;
            const monthlyEquivUsd =
              billing === 'yearly' ? plan.yearlyMonthlyUsd : plan.monthlyUsd;
            const activePrice = currency === 'INR' ? monthlyEquivInr : monthlyEquivUsd;
            const formattedQueryPrice = Number.isInteger(activePrice)
              ? String(activePrice)
              : activePrice.toFixed(2);

            const yearlyTotalInr = plan.yearlyMonthlyInr * 12;
            const fullYearlyInr = plan.monthlyInr * 12;
            const savingsInr = fullYearlyInr - yearlyTotalInr;

            const yearlyTotalUsd = plan.yearlyMonthlyUsd * 12;
            const fullYearlyUsd = plan.monthlyUsd * 12;
            const savingsUsd = fullYearlyUsd - yearlyTotalUsd;

            const specsString = `${plan.name} (${plan.specs.cpu}, ${plan.specs.ram}, ${plan.specs.storage}, ${plan.specs.bandwidth}, ${plan.specs.ips}, ${billing === 'yearly' ? 'Yearly' : 'Monthly'})`;
            const contactHref = `/Contact?service=VPS&specs=${encodeURIComponent(
              specsString
            )}&price=${formattedQueryPrice}&currency=${currency}`;

            return (
              <div
                key={plan.id}
                className={`sls-pricing-card ${plan.featured ? 'featured' : ''}`}
              >
                {plan.featured && <div className="sls-featured-badge">MOST POPULAR</div>}

                <h3 className="sls-plan-name">{plan.name}</h3>
                <p className="sls-plan-tagline">{plan.tagline}</p>

                <div className="sls-plan-price-block">
                  <div className="sls-plan-price-main">
                    <span className="sls-plan-amount">
                      {formatAmount(monthlyEquivInr, monthlyEquivUsd)}
                    </span>
                    <span className="sls-plan-period">/ month</span>
                  </div>

                  {billing === 'yearly' ? (
                    <>
                      <div className="sls-plan-yearly-note">
                        Billed {formatAmount(yearlyTotalInr, yearlyTotalUsd)} / year
                        <span className="sls-strike">
                          ({formatAmount(fullYearlyInr, fullYearlyUsd)})
                        </span>
                      </div>
                      <span className="sls-plan-savings-pill">
                        Save {formatAmount(savingsInr, savingsUsd)} — 2 months free (17% off)
                      </span>
                    </>
                  ) : (
                    <div className="sls-plan-yearly-note">
                      Billed monthly &bull; Switch to Yearly for 17% off
                    </div>
                  )}
                </div>

                {/* 2x2 Hardware Spec Grid */}
                <div className="sls-spec-grid">
                  <div className="sls-spec-box">
                    <span className="sls-spec-label">PROCESSOR</span>
                    <span className="sls-spec-value">{plan.specs.cpu}</span>
                  </div>
                  <div className="sls-spec-box">
                    <span className="sls-spec-label">RAM</span>
                    <span className="sls-spec-value">{plan.specs.ram}</span>
                  </div>
                  <div className="sls-spec-box">
                    <span className="sls-spec-label">STORAGE</span>
                    <span className="sls-spec-value">{plan.specs.storage}</span>
                  </div>
                  <div className="sls-spec-box">
                    <span className="sls-spec-label">BANDWIDTH</span>
                    <span className="sls-spec-value">{plan.specs.bandwidth}</span>
                  </div>
                </div>

                {/* 11-item Checklist */}
                <ul className="sls-plan-checklist">
                  {plan.checklist.map((item) => (
                    <li key={item}>
                      <Check size={16} />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                <Link
                  to={contactHref}
                  className={plan.featured ? 'btn-sls-red' : 'btn-sls-outline'}
                  style={{ width: '100%' }}
                >
                  Buy Now <ArrowRight size={16} />
                </Link>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
