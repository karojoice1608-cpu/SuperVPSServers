import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { CALCULATOR_PLANS } from '../data/vpsData';
import { useCurrency } from '../context/CurrencyContext';
import './CalculatorSection.css';

export const CalculatorSection: React.FC = () => {
  const { currency, formatAmount } = useCurrency();
  const [billing, setBilling] = useState<'monthly' | 'yearly'>('monthly');
  const [tierIndex, setTierIndex] = useState<number>(0);

  const selectedPlan = CALCULATOR_PLANS[tierIndex] ?? CALCULATOR_PLANS[0];

  const activeInr =
    billing === 'yearly' ? selectedPlan.yearlyMonthlyInr : selectedPlan.monthlyInr;
  const activeUsd =
    billing === 'yearly' ? selectedPlan.yearlyMonthlyUsd : selectedPlan.monthlyUsd;
  const activePrice = currency === 'INR' ? activeInr : activeUsd;
  const formattedQueryPrice = Number.isInteger(activePrice)
    ? String(activePrice)
    : activePrice.toFixed(2);

  const yearlyTotalInr = selectedPlan.yearlyMonthlyInr * 12;
  const yearlySaveInr = selectedPlan.monthlyInr * 12 - yearlyTotalInr;
  const yearlyTotalUsd = selectedPlan.yearlyMonthlyUsd * 12;
  const yearlySaveUsd = selectedPlan.monthlyUsd * 12 - yearlyTotalUsd;

  const specsText = `${selectedPlan.name} (${selectedPlan.cpu}, ${selectedPlan.ram} RAM, ${selectedPlan.storage} NVMe, ${selectedPlan.bandwidth} Bandwidth, ${selectedPlan.ips} IP, ${
    billing === 'yearly' ? 'Yearly' : 'Monthly'
  })`;

  const contactHref = `/Contact?service=VPS&specs=${encodeURIComponent(
    specsText
  )}&price=${formattedQueryPrice}&currency=${currency}`;

  return (
    <section id="calculator" className="section-white">
      <div className="sls-container">
        <div className="section-header">
          <span className="eyebrow-pill">CUSTOM VPS CONFIGURATOR</span>
          <h2 className="section-title">Interactive NVMe VPS Plan Calculator</h2>
          <p className="section-subtitle">
            Scale smoothly from NVMe 2 to NVMe 32 with dedicated CPU cores, memory, Gen4 NVMe
            storage, high-volume bandwidth, and dedicated IPv4 access.
          </p>
        </div>

        {/* Independent Calculator Billing Toggle (Monthly default) */}
        <div className="sls-billing-wrap">
          <div className="sls-billing-toggle" role="group" aria-label="Calculator Billing Cycle">
            <button
              type="button"
              className={`sls-billing-btn ${billing === 'monthly' ? 'active' : ''}`}
              onClick={() => setBilling('monthly')}
            >
              Monthly Billing
            </button>
            <button
              type="button"
              className={`sls-billing-btn ${billing === 'yearly' ? 'active' : ''}`}
              onClick={() => setBilling('yearly')}
            >
              Yearly Billing
              <span className="sls-save-pill">Save 17% (2 Months Free)</span>
            </button>
          </div>
        </div>

        <div className="sls-calc-card">
          <div className="sls-calc-grid">
            {/* Left: Plan Selector + Slider + All 6 Feature Specs */}
            <div className="sls-sliders-col">
              <div>
                <div className="sls-slider-top">
                  <label htmlFor="calc-tier" className="sls-slider-label">
                    Select NVMe VPS Tier
                  </label>
                  <span className="sls-slider-badge sls-badge-red">{selectedPlan.name}</span>
                </div>

                <div className="sls-calc-tier-pills" style={{ marginBottom: '1rem' }}>
                  {CALCULATOR_PLANS.map((plan, idx) => (
                    <button
                      key={plan.id}
                      type="button"
                      className={`sls-calc-tier-pill ${tierIndex === idx ? 'active' : ''}`}
                      onClick={() => setTierIndex(idx)}
                    >
                      {plan.name}
                    </button>
                  ))}
                </div>

                <input
                  id="calc-tier"
                  type="range"
                  min={0}
                  max={CALCULATOR_PLANS.length - 1}
                  step={1}
                  value={tierIndex}
                  onChange={(e) => setTierIndex(Number(e.target.value))}
                  className="sls-range"
                />
                <div className="sls-slider-ticks">
                  {CALCULATOR_PLANS.map((plan) => (
                    <span key={plan.id}>{plan.name}</span>
                  ))}
                </div>
              </div>

              {/* Image 2 Features: Plan Name, CPU, RAM, Storage (NVMe), Bandwidth, IP(s) */}
              <div className="sls-calc-specs-matrix">
                <div className="sls-calc-spec-tile">
                  <span className="sls-calc-spec-label">Plan Name</span>
                  <span className="sls-calc-spec-val">{selectedPlan.name}</span>
                </div>
                <div className="sls-calc-spec-tile">
                  <span className="sls-calc-spec-label">CPU</span>
                  <span className="sls-calc-spec-val">{selectedPlan.cpu}</span>
                </div>
                <div className="sls-calc-spec-tile">
                  <span className="sls-calc-spec-label">RAM</span>
                  <span className="sls-calc-spec-val">{selectedPlan.ram}</span>
                </div>
                <div className="sls-calc-spec-tile">
                  <span className="sls-calc-spec-label">Storage</span>
                  <span className="sls-calc-spec-val">
                    {selectedPlan.storage}
                    <span className="sls-nvme-badge">NVMe</span>
                  </span>
                </div>
                <div className="sls-calc-spec-tile">
                  <span className="sls-calc-spec-label">Bandwidth</span>
                  <span className="sls-calc-spec-val">{selectedPlan.bandwidth}</span>
                </div>
                <div className="sls-calc-spec-tile">
                  <span className="sls-calc-spec-label">IP(s)</span>
                  <span className="sls-calc-spec-val">{selectedPlan.ips} Dedicated IP</span>
                </div>
              </div>
            </div>

            {/* Right: Investment Panel */}
            <div className="sls-calc-summary">
              <span className="sls-calc-tag">{selectedPlan.name} &bull; KVM NVMe VPS</span>
              <span className="sls-calc-eyebrow">ESTIMATED INVESTMENT</span>
              <div className="sls-calc-price-row">
                <span className="sls-calc-price">{formatAmount(activeInr, activeUsd)}</span>
                <span className="sls-calc-unit">/ month</span>
              </div>

              {billing === 'yearly' && (
                <div className="sls-calc-yearly-pill">
                  Billed {formatAmount(yearlyTotalInr, yearlyTotalUsd)} / year (Save{' '}
                  {formatAmount(yearlySaveInr, yearlySaveUsd)})
                </div>
              )}

              <p className="sls-calc-desc">
                {selectedPlan.cpu}, {selectedPlan.ram} RAM, {selectedPlan.storage} NVMe storage,{' '}
                {selectedPlan.bandwidth} transfer, and {selectedPlan.ips} dedicated IP with full root
                SSH &amp; HTML5 VNC rescue console.
              </p>

              <Link to={contactHref} className="btn-sls-red" style={{ width: '100%' }}>
                Start with This Plan <ArrowRight size={16} />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
