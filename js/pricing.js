/* ==========================================================================
   Arcledge — Responsive Product Pricing Cards
   Billing Toggle & Demo CTA Interactions (Phase 5)
   ========================================================================== */

(() => {
  "use strict";

  const NUMBER_FORMATTER = new Intl.NumberFormat("en-IN", {
    maximumFractionDigits: 0,
  });

  const INR_FORMATTER = new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  });

  const BILLING_LABELS = Object.freeze({
    monthly: "/ month",
    yearly: "/ year",
  });

  const BILLING_NOTES = Object.freeze({
    monthly: "Billed monthly (demo pricing)",
    yearly: "Billed yearly (demo pricing)",
  });

  /**
   * Formats a numeric value using Indian number grouping (e.g., 19,190).
   * @param {number} value
   * @returns {string}
   */
  function formatNumber(value) {
    return NUMBER_FORMATTER.format(value);
  }

  /**
   * Formats a numeric value as Indian Rupees (e.g., ₹19,190).
   * @param {number} value
   * @returns {string}
   */
  function formatInr(value) {
    return INR_FORMATTER.format(value);
  }

  /**
   * Safely parses a non-negative numeric price from an HTML data attribute.
   * @param {string | undefined} rawValue
   * @returns {number | null}
   */
  function parsePriceValue(rawValue) {
    if (typeof rawValue !== "string" || rawValue.trim() === "") {
      return null;
    }
    const parsed = Number(rawValue);
    return Number.isFinite(parsed) && parsed >= 0 ? parsed : null;
  }

  /**
   * Computes exact annual savings from HTML monthly and yearly prices.
   * @param {number} monthlyPrice
   * @param {number} yearlyPrice
   * @returns {{ amount: number, percent: number }}
   */
  function calculateYearlySavings(monthlyPrice, yearlyPrice) {
    const annualAtMonthlyRate = monthlyPrice * 12;
    const amount = Math.max(0, annualAtMonthlyRate - yearlyPrice);
    const percent =
      annualAtMonthlyRate > 0
        ? Math.round((amount / annualAtMonthlyRate) * 100)
        : 0;
    return { amount, percent };
  }

  /**
   * Updates active styling and aria-pressed state on billing toggle buttons.
   * @param {HTMLButtonElement[]} buttons
   * @param {"monthly" | "yearly"} activeBilling
   */
  function updateToggleButtons(buttons, activeBilling) {
    buttons.forEach((button) => {
      const isActive = button.dataset.billing === activeBilling;
      button.classList.toggle("is-active", isActive);
      button.setAttribute("aria-pressed", String(isActive));
    });
  }

  /**
   * Updates price, billing period, billing note, and savings text for one card.
   * @param {HTMLElement} card
   * @param {"monthly" | "yearly"} billing
   */
  function updateCardPricing(card, billing) {
    const priceEl = card.querySelector(".price");
    const periodEl = card.querySelector(".billing-period");
    const noteEl = card.querySelector(".billing-note");
    const savingsEl = card.querySelector(".plan-savings");

    if (!priceEl) {
      return;
    }

    const monthlyPrice = parsePriceValue(priceEl.dataset.monthly);
    const yearlyPrice = parsePriceValue(priceEl.dataset.yearly);
    const selectedPrice = billing === "yearly" ? yearlyPrice : monthlyPrice;

    if (selectedPrice !== null) {
      priceEl.textContent = formatNumber(selectedPrice);
    }

    if (periodEl) {
      periodEl.textContent = BILLING_LABELS[billing];
    }

    if (noteEl) {
      noteEl.textContent = BILLING_NOTES[billing];
    }

    if (savingsEl) {
      if (
        billing === "yearly" &&
        monthlyPrice !== null &&
        yearlyPrice !== null
      ) {
        const { amount, percent } = calculateYearlySavings(
          monthlyPrice,
          yearlyPrice
        );
        if (amount > 0) {
          savingsEl.textContent = `Save ${formatInr(amount)} / year (${percent}% off)`;
          savingsEl.hidden = false;
        } else {
          savingsEl.textContent = "";
          savingsEl.hidden = true;
        }
      } else {
        savingsEl.textContent = "";
        savingsEl.hidden = true;
      }
    }
  }

  /**
   * Updates the polite live region below the billing toggle.
   * @param {HTMLElement | null} statusEl
   * @param {"monthly" | "yearly"} billing
   */
  function updateBillingStatus(statusEl, billing) {
    if (!statusEl) {
      return;
    }
    statusEl.textContent =
      billing === "yearly"
        ? "Showing yearly billing with annual savings applied. Fictional demonstration prices in INR (₹)."
        : "Showing monthly billing. Fictional demonstration prices in INR (₹).";
  }

  /**
   * Displays an accessible demo confirmation for the chosen plan without
   * claiming a real payment or subscription was processed.
   * @param {HTMLElement | null} feedbackEl
   * @param {HTMLElement} card
   * @param {"monthly" | "yearly"} billing
   * @param {boolean} shouldScroll
   */
  function showDemoFeedback(feedbackEl, card, billing, shouldScroll) {
    if (!feedbackEl) {
      return;
    }

    const ctaBtn = card.querySelector(".cta-btn");
    const planTitleEl = card.querySelector(".plan-name");
    const priceEl = card.querySelector(".price");

    const planName =
      ctaBtn?.dataset.plan?.trim() ||
      planTitleEl?.textContent?.trim() ||
      "Selected";

    const rawPrice =
      billing === "yearly" ? priceEl?.dataset.yearly : priceEl?.dataset.monthly;
    const priceValue = parsePriceValue(rawPrice);
    const priceSummary =
      priceValue !== null
        ? `${formatInr(priceValue)} ${BILLING_LABELS[billing]}`
        : `${billing} billing`;

    feedbackEl.textContent = `Demo selection: ${planName} plan (${priceSummary}). This is a frontend demonstration only — no payment has been processed and no subscription was created.`;
    feedbackEl.hidden = false;

    if (shouldScroll) {
      const prefersReducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches;
      feedbackEl.scrollIntoView({
        behavior: prefersReducedMotion ? "auto" : "smooth",
        block: "nearest",
      });
    }
  }

  /**
   * Initializes billing state, toggle listeners, and CTA demo listeners.
   */
  function initPricing() {
    if (document.documentElement.dataset.pricingInitialized === "true") {
      return;
    }

    const billingButtons = Array.from(
      document.querySelectorAll(".billing-btn[data-billing]")
    );
    const pricingCards = Array.from(document.querySelectorAll(".pricing-card"));
    const statusEl = document.getElementById("billing-status");
    const feedbackEl = document.getElementById("demo-feedback");

    if (billingButtons.length === 0 || pricingCards.length === 0) {
      return;
    }

    document.documentElement.dataset.pricingInitialized = "true";

    /** @type {"monthly" | "yearly"} */
    let currentBilling = "monthly";
    /** @type {HTMLElement | null} */
    let selectedCard = null;
    let isInitialized = false;

    /**
     * Switches the active billing mode and updates all pricing cards.
     * @param {string | undefined} nextBilling
     */
    function setBillingPeriod(nextBilling) {
      if (nextBilling !== "monthly" && nextBilling !== "yearly") {
        return;
      }
      if (isInitialized && nextBilling === currentBilling) {
        return;
      }

      currentBilling = nextBilling;
      updateToggleButtons(billingButtons, currentBilling);
      pricingCards.forEach((card) => updateCardPricing(card, currentBilling));
      updateBillingStatus(statusEl, currentBilling);

      if (selectedCard && feedbackEl && !feedbackEl.hidden) {
        showDemoFeedback(feedbackEl, selectedCard, currentBilling, false);
      }

      isInitialized = true;
    }

    billingButtons.forEach((button) => {
      button.addEventListener("click", () => {
        setBillingPeriod(button.dataset.billing);
      });
    });

    pricingCards.forEach((card) => {
      const ctaBtn = card.querySelector(".cta-btn");
      if (!ctaBtn) {
        return;
      }
      ctaBtn.addEventListener("click", () => {
        selectedCard = card;
        showDemoFeedback(feedbackEl, card, currentBilling, true);
      });
    });

    // Enforce Monthly as default state on load
    setBillingPeriod("monthly");
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initPricing, { once: true });
  } else {
    initPricing();
  }
})();
