(function () {
    'use strict';

    var STORAGE_KEY = 'supervps-currency';
    var state = {
        currency: 'INR',
        pricingBilling: 'monthly',
        calcBilling: 'monthly',
        calcTierIndex: 0
    };

    try {
        var saved = localStorage.getItem(STORAGE_KEY);
        if (saved === 'INR' || saved === 'USD') {
            state.currency = saved;
        }
    } catch (e) {
        // Ignore storage errors
    }

    function formatMoneyHtml(inrAmount, usdAmount, currencyOverride) {
        var cur = currencyOverride || state.currency;
        var amount = Number(cur === 'INR' ? inrAmount : usdAmount);
        var rounded = Math.round(amount * 100) / 100;
        var locale = cur === 'INR' ? 'en-IN' : 'en-US';
        var symbol = cur === 'INR' ? '\u20B9' : '$';
        return '<span class="sls-currency-sym">' + symbol + '</span>' + rounded.toLocaleString(locale, {
            minimumFractionDigits: 0,
            maximumFractionDigits: 2
        });
    }

    function formatQueryNumber(val) {
        var num = Number(val);
        return Number.isInteger(num) ? String(num) : num.toFixed(2);
    }

    function updateCurrencyButtons() {
        var btns = document.querySelectorAll('[data-currency-btn]');
        btns.forEach(function (btn) {
            var isActive = btn.getAttribute('data-currency-btn') === state.currency;
            btn.classList.toggle('active', isActive);
            btn.setAttribute('aria-pressed', isActive ? 'true' : 'false');
        });
    }

    function updateAllMoneyElements() {
        var els = document.querySelectorAll('[data-money]');
        els.forEach(function (el) {
            var inr = el.getAttribute('data-inr');
            var usd = el.getAttribute('data-usd');
            if (inr !== null && usd !== null) {
                el.innerHTML = formatMoneyHtml(inr, usd);
            }
        });
    }

    function updatePricingSection() {
        var section = document.querySelector('[data-pricing-section]');
        if (!section) return;

        var billingBtns = section.querySelectorAll('[data-pricing-billing]');
        billingBtns.forEach(function (btn) {
            var isActive = btn.getAttribute('data-pricing-billing') === state.pricingBilling;
            btn.classList.toggle('active', isActive);
        });

        var isYearlyBilling = state.pricingBilling === 'yearly';
        var bText1 = section.querySelector('[data-benefit-text-1]');
        var bText3 = section.querySelector('[data-benefit-text-3]');
        var bSave = section.querySelector('[data-benefit-save]');
        var bPeriod = section.querySelector('[data-benefit-period]');
        if (bText1) {
            bText1.textContent = bText1.getAttribute(isYearlyBilling ? 'data-yearly' : 'data-monthly');
        }
        if (bText3) {
            bText3.textContent = bText3.getAttribute(isYearlyBilling ? 'data-yearly' : 'data-monthly');
        }
        if (bSave) {
            var sInr = bSave.getAttribute(isYearlyBilling ? 'data-yearly-inr' : 'data-monthly-inr');
            var sUsd = bSave.getAttribute(isYearlyBilling ? 'data-yearly-usd' : 'data-monthly-usd');
            if (sInr !== null && sUsd !== null) {
                bSave.setAttribute('data-inr', sInr);
                bSave.setAttribute('data-usd', sUsd);
                bSave.innerHTML = formatMoneyHtml(sInr, sUsd);
            }
        }
        if (bPeriod) {
            bPeriod.textContent = isYearlyBilling ? '/yr' : '/mo';
        }

        var cards = section.querySelectorAll('[data-plan-card]');
        cards.forEach(function (card) {
            var isYearly = state.pricingBilling === 'yearly';
            var inr = card.getAttribute(isYearly ? 'data-annual-inr' : 'data-monthly-inr');
            var usd = card.getAttribute(isYearly ? 'data-annual-usd' : 'data-monthly-usd');
            var strikeInr = card.getAttribute(isYearly ? 'data-orig-annual-inr' : 'data-orig-monthly-inr');
            var strikeUsd = card.getAttribute(isYearly ? 'data-orig-annual-usd' : 'data-orig-monthly-usd');
            var specsBase = card.getAttribute('data-specs-base');

            var periodEl = card.querySelector('[data-plan-period]');
            if (periodEl) {
                periodEl.textContent = isYearly ? '/ year' : '/ month';
            }

            var strikeEl = card.querySelector('[data-plan-strike]');
            if (strikeEl && strikeInr !== null && strikeUsd !== null) {
                strikeEl.setAttribute('data-inr', strikeInr);
                strikeEl.setAttribute('data-usd', strikeUsd);
                strikeEl.innerHTML = formatMoneyHtml(strikeInr, strikeUsd);
            }

            var offBadge = card.querySelector('[data-plan-off-badge]');
            if (offBadge) {
                var activeNum = Number(state.currency === 'INR' ? inr : usd);
                var strikeNum = Number(state.currency === 'INR' ? strikeInr : strikeUsd);
                if (strikeNum > activeNum && strikeNum > 0) {
                    var pct = Math.round(((strikeNum - activeNum) / strikeNum) * 100);
                    offBadge.textContent = 'SAVE ' + pct + '%';
                    offBadge.style.display = 'inline-block';
                } else {
                    offBadge.style.display = 'none';
                }
            }

            var amountEl = card.querySelector('[data-plan-amount]');
            if (amountEl) {
                amountEl.setAttribute('data-inr', inr);
                amountEl.setAttribute('data-usd', usd);
                amountEl.innerHTML = formatMoneyHtml(inr, usd);
            }

            var monthlyNote = card.querySelector('[data-plan-note-monthly]');
            var yearlyNote = card.querySelector('[data-plan-note-yearly]');
            if (monthlyNote) monthlyNote.style.display = isYearly ? 'none' : '';
            if (yearlyNote) yearlyNote.style.display = isYearly ? '' : 'none';

            var cta = card.querySelector('[data-plan-cta]');
            if (cta && specsBase) {
                var annualInrAttr = card.getAttribute('data-annual-inr');
                var annualUsdAttr = card.getAttribute('data-annual-usd');
                var queryPrice = isYearly
                    ? Number(state.currency === 'INR' ? annualInrAttr : annualUsdAttr)
                    : Number(state.currency === 'INR' ? inr : usd);
                var billingKey = isYearly ? 'yearly' : 'monthly';
                var fullSpecs = specsBase + ', ' + (isYearly ? 'Yearly' : 'Monthly') + ')';
                cta.setAttribute(
                    'href',
                    '/Contact?service=VPS&specs=' + encodeURIComponent(fullSpecs) +
                    '&price=' + encodeURIComponent(formatQueryNumber(queryPrice)) +
                    '&currency=' + encodeURIComponent(state.currency) +
                    '&billing=' + encodeURIComponent(billingKey) +
                    '#contact-form'
                );
            }
        });
    }

    var calcPlans = null;
    function getCalcPlans() {
        if (calcPlans !== null) return calcPlans;
        var el = document.getElementById('calculatorPlansData');
        if (!el) {
            calcPlans = [];
            return calcPlans;
        }
        try {
            calcPlans = JSON.parse(el.textContent || '[]');
        } catch (e) {
            calcPlans = [];
        }
        return calcPlans;
    }

    function updateCalculator() {
        var section = document.querySelector('[data-calculator-section]');
        if (!section) return;
        var plans = getCalcPlans();
        if (!plans.length) return;

        var idx = Math.max(0, Math.min(plans.length - 1, state.calcTierIndex));
        var plan = plans[idx];
        var isYearly = state.calcBilling === 'yearly';

        section.querySelectorAll('[data-calc-billing]').forEach(function (btn) {
            btn.classList.toggle('active', btn.getAttribute('data-calc-billing') === state.calcBilling);
        });

        section.querySelectorAll('[data-calc-tier-btn]').forEach(function (btn) {
            btn.classList.toggle('active', Number(btn.getAttribute('data-calc-tier-btn')) === idx);
        });

        var slider = document.getElementById('calc-tier');
        if (slider && Number(slider.value) !== idx) {
            slider.value = String(idx);
        }

        var badgeName = document.getElementById('calcBadgeName');
        var specName = document.getElementById('calcSpecName');
        var specCpu = document.getElementById('calcSpecCpu');
        var specRam = document.getElementById('calcSpecRam');
        var specStorage = document.getElementById('calcSpecStorage');
        var specBandwidth = document.getElementById('calcSpecBandwidth');
        var specIps = document.getElementById('calcSpecIps');
        var summaryTag = document.getElementById('calcSummaryTag');
        var priceEl = document.getElementById('calcPrice');
        var unitEl = document.getElementById('calcUnit');
        var yearlyPill = document.getElementById('calcYearlyPill');
        var summaryDesc = document.getElementById('calcSummaryDesc');
        var ctaEl = document.getElementById('calcCta');

        if (badgeName) badgeName.textContent = plan.name;
        if (specName) specName.textContent = plan.name;
        if (specCpu) specCpu.textContent = plan.cpu;
        if (specRam) specRam.textContent = plan.ram;
        if (specStorage) specStorage.textContent = plan.storage;
        if (specBandwidth) specBandwidth.textContent = plan.bandwidth;
        if (specIps) specIps.textContent = plan.ips + ' Dedicated IP';
        if (summaryTag) summaryTag.textContent = plan.name + ' \u2022 KVM NVMe VPS';

        var activeMonthlyInr = isYearly ? plan.yearlyMonthlyInr : plan.monthlyInr;
        var activeMonthlyUsd = isYearly ? plan.yearlyMonthlyUsd : plan.monthlyUsd;
        var yearlyTotalInr = typeof plan.annualInr === 'number' ? plan.annualInr : plan.monthlyInr * 10;
        var yearlyTotalUsd = typeof plan.annualUsd === 'number' ? plan.annualUsd : plan.monthlyUsd * 10;
        var displayInr = isYearly ? yearlyTotalInr : activeMonthlyInr;
        var displayUsd = isYearly ? yearlyTotalUsd : activeMonthlyUsd;
        var queryPrice = state.currency === 'INR' ? displayInr : displayUsd;

        if (priceEl) {
            priceEl.innerHTML = formatMoneyHtml(displayInr, displayUsd);
        }

        if (unitEl) {
            unitEl.textContent = isYearly ? '/ year' : '/ month';
        }

        if (yearlyPill) {
            if (isYearly) {
                var origAnnualInr = yearlyTotalInr * 1.25;
                var origAnnualUsd = yearlyTotalUsd * 1.25;
                var yearlySaveInr = origAnnualInr - yearlyTotalInr;
                var yearlySaveUsd = origAnnualUsd - yearlyTotalUsd;
                yearlyPill.style.display = 'inline-block';
                yearlyPill.innerHTML =
                    formatMoneyHtml(activeMonthlyInr, activeMonthlyUsd) +
                    ' / month \u2022 Save ' + formatMoneyHtml(yearlySaveInr, yearlySaveUsd) + ' / year';
            } else {
                yearlyPill.style.display = 'none';
            }
        }

        if (summaryDesc) {
            summaryDesc.textContent =
                plan.cpu + ', ' + plan.ram + ' RAM, ' + plan.storage + ' NVMe storage, ' +
                plan.bandwidth + ' transfer, and ' + plan.ips +
                ' dedicated IP with full root SSH & HTML5 VNC rescue console.';
        }

        if (ctaEl) {
            var billingKey = isYearly ? 'yearly' : 'monthly';
            var specsText =
                plan.name + ' (' + plan.cpu + ', ' + plan.ram + ' RAM, ' + plan.storage +
                ' NVMe, ' + plan.bandwidth + ' Bandwidth, ' + plan.ips + ' IP, ' +
                (isYearly ? 'Yearly' : 'Monthly') + ')';
            ctaEl.setAttribute(
                'href',
                '/Contact?service=VPS&specs=' + encodeURIComponent(specsText) +
                '&price=' + encodeURIComponent(formatQueryNumber(queryPrice)) +
                '&currency=' + encodeURIComponent(state.currency) +
                '&billing=' + encodeURIComponent(billingKey) +
                '#contact-form'
            );
        }
    }

    function setCurrency(next) {
        if (next !== 'INR' && next !== 'USD') return;
        state.currency = next;
        try {
            localStorage.setItem(STORAGE_KEY, next);
        } catch (e) {
            // Ignore storage errors
        }
        updateCurrencyButtons();
        updateAllMoneyElements();
        updatePricingSection();
        updateCalculator();
    }

    function initMobileNav() {
        var toggle = document.getElementById('mobileNavToggle');
        var drawer = document.getElementById('mobileNavDrawer');
        var iconMenu = document.getElementById('mobileNavIconMenu');
        var iconClose = document.getElementById('mobileNavIconClose');
        if (!toggle || !drawer) return;

        function setOpen(open) {
            drawer.classList.toggle('open', open);
            toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
            if (iconMenu) iconMenu.style.display = open ? 'none' : '';
            if (iconClose) iconClose.style.display = open ? '' : 'none';
        }

        toggle.addEventListener('click', function () {
            setOpen(!drawer.classList.contains('open'));
        });

        drawer.querySelectorAll('a').forEach(function (link) {
            link.addEventListener('click', function () {
                setOpen(false);
            });
        });

        document.querySelectorAll('.sls-mobile-close-link').forEach(function (link) {
            link.addEventListener('click', function () {
                setOpen(false);
            });
        });
    }

    function initTabGroups() {
        document.querySelectorAll('[data-tabs-group]').forEach(function (group) {
            var buttons = group.querySelectorAll('[data-tab-btn]');
            var panels = group.querySelectorAll('[data-tab-panel]');
            buttons.forEach(function (btn) {
                btn.addEventListener('click', function () {
                    var targetKey = btn.getAttribute('data-tab-btn');
                    buttons.forEach(function (b) {
                        var active = b.getAttribute('data-tab-btn') === targetKey;
                        b.classList.toggle('active', active);
                        if (b.getAttribute('role') === 'tab') {
                            b.setAttribute('aria-selected', active ? 'true' : 'false');
                        }
                    });
                    panels.forEach(function (p) {
                        p.style.display = p.getAttribute('data-tab-panel') === targetKey ? '' : 'none';
                    });
                });
            });
        });
    }

    function initFaqSections() {
        document.querySelectorAll('[data-faq-section]').forEach(function (section) {
            var searchInput = section.querySelector('[data-faq-search]');
            var catBtns = section.querySelectorAll('[data-faq-category]');
            var items = section.querySelectorAll('[data-faq-item]');
            var emptyEl = section.querySelector('[data-faq-empty]');
            var activeCat = 'All FAQs';

            function applyFilter() {
                var q = (searchInput ? searchInput.value : '').trim().toLowerCase();
                var visibleCount = 0;

                items.forEach(function (item) {
                    var itemCat = item.getAttribute('data-category') || '';
                    var text = item.getAttribute('data-search-text') || '';
                    var matchCat = activeCat === 'All FAQs' || itemCat === activeCat;
                    var matchText = !q || text.indexOf(q) !== -1;
                    var show = matchCat && matchText;
                    item.style.display = show ? '' : 'none';
                    if (show) visibleCount++;
                });

                if (emptyEl) {
                    emptyEl.style.display = visibleCount === 0 ? '' : 'none';
                }
            }

            if (searchInput) {
                searchInput.addEventListener('input', applyFilter);
            }

            catBtns.forEach(function (btn) {
                btn.addEventListener('click', function () {
                    activeCat = btn.getAttribute('data-faq-category') || 'All FAQs';
                    catBtns.forEach(function (b) {
                        b.classList.toggle('active', b === btn);
                    });
                    applyFilter();
                });
            });

            items.forEach(function (item) {
                var toggle = item.querySelector('[data-faq-toggle]');
                var body = item.querySelector('.sls-faq-body');
                if (!toggle || !body) return;

                toggle.addEventListener('click', function () {
                    var wasOpen = item.classList.contains('open');
                    items.forEach(function (other) {
                        other.classList.remove('open');
                        var oToggle = other.querySelector('[data-faq-toggle]');
                        var oBody = other.querySelector('.sls-faq-body');
                        if (oToggle) oToggle.setAttribute('aria-expanded', 'false');
                        if (oBody) oBody.style.display = 'none';
                    });
                    if (!wasOpen) {
                        item.classList.add('open');
                        toggle.setAttribute('aria-expanded', 'true');
                        body.style.display = '';
                    }
                });
            });
        });
    }

    function initSupportLevelLinks() {
        var select = document.getElementById('m-level');
        if (!select) return;
        document.querySelectorAll('[data-select-support-level]').forEach(function (link) {
            link.addEventListener('click', function () {
                var level = link.getAttribute('data-select-support-level');
                if (level) {
                    select.value = level;
                }
            });
        });
    }

    document.addEventListener('DOMContentLoaded', function () {
        document.querySelectorAll('[data-currency-btn]').forEach(function (btn) {
            btn.addEventListener('click', function () {
                setCurrency(btn.getAttribute('data-currency-btn'));
            });
        });

        document.querySelectorAll('[data-pricing-billing]').forEach(function (btn) {
            btn.addEventListener('click', function () {
                state.pricingBilling = btn.getAttribute('data-pricing-billing') || 'monthly';
                updatePricingSection();
            });
        });

        document.querySelectorAll('[data-calc-billing]').forEach(function (btn) {
            btn.addEventListener('click', function () {
                state.calcBilling = btn.getAttribute('data-calc-billing') || 'monthly';
                updateCalculator();
            });
        });

        document.querySelectorAll('[data-calc-tier-btn]').forEach(function (btn) {
            btn.addEventListener('click', function () {
                state.calcTierIndex = Number(btn.getAttribute('data-calc-tier-btn')) || 0;
                updateCalculator();
            });
        });

        var slider = document.getElementById('calc-tier');
        if (slider) {
            slider.addEventListener('input', function () {
                state.calcTierIndex = Number(slider.value) || 0;
                updateCalculator();
            });
        }

        initMobileNav();
        initTabGroups();
        initFaqSections();
        initSupportLevelLinks();

        updateCurrencyButtons();
        updateAllMoneyElements();
        updatePricingSection();
        updateCalculator();
    });
})();
