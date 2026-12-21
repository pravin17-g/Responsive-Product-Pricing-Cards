# Arcledge — Responsive Product Pricing Cards

A responsive, accessible SaaS pricing page built with **HTML5**, **CSS3**, and **vanilla JavaScript** for the **InternCircle Project 03: Responsive Product Pricing Cards** brief.

> **Disclaimer:** *Arcledge* is a fictional SaaS brand. All plan names, features, and INR (₹) subscription prices shown on this page are fictional demonstration data. Selecting a plan displays a frontend-only confirmation message — no real payments are processed and no backend or database is used.

---

## Project Objectives

- Present a polished, commercial-grade SaaS pricing section with **three subscription plans** (`Starter`, `Pro`, `Team`).
- Support interactive **Monthly / Yearly** billing switching powered by HTML `data-*` attributes as the single source of truth.
- Highlight the **Pro** plan as **Most Popular** (and display it first below `800px`) alongside a **Best Value** badge on **Team**.
- Deliver smooth CSS hover movement (`transform: translateY(-6px)`) with full `prefers-reduced-motion: reduce` support.
- Meet **WCAG 2.1 AA** accessibility standards across keyboard navigation, visible focus states, color contrast, semantic markup, and screen reader live regions.
- Run directly with **VS Code Live Server** or static hosting (such as GitHub Pages) with zero build tools or external dependencies.

---

## Features & Functionality

- **Three Subscription Plans:** `Starter`, `Pro` (*Most Popular*), and `Team` (*Best Value*), each with **5 clear features** and inline SVG check icons.
- **Interactive Billing Toggle:** Native `<button>` controls switching between **Monthly** (default) and **Yearly** billing with synchronized `aria-pressed` state and non-color active styling.
- **Dynamic INR Pricing & Savings:** Uses `Intl.NumberFormat("en-IN")` to format Indian Rupee values read directly from `data-monthly` / `data-yearly` attributes and calculates annual savings via `(monthly × 12) - yearly`.
- **Demo CTA Feedback:** All three CTA buttons update an accessible `#demo-feedback` live region (`role="status"`) with the selected plan, formatted price, and an explicit non-payment demo notice. Switching billing periods keeps visible feedback synchronized.
- **Hover Motion & Reduced Motion:** Cards lift cleanly by `6px` (`transform: translateY(-6px)`) with `transition: transform 0.25s ease, box-shadow 0.25s ease`. Users with `prefers-reduced-motion: reduce` get `transition: none`, `transform: none`, and `scroll-behavior: auto`.
- **Zero External Dependencies:** No frameworks, icon CDNs, font CDNs, build steps, or backend services.

---

## Technologies Used

- **HTML5** — Semantic landmarks (`header`, `nav`, `main`, `section`, `article`, `footer`), sequential heading hierarchy (`h1 → h2 → h3 → h4`), ARIA attributes, `data-*` attributes, and inline geometric SVG icons.
- **CSS3** — Custom properties (`:root`), CSS Grid, CSS Flexbox, gradients, soft layered shadows, transitions, transforms, media queries, `:focus-visible`, `prefers-reduced-motion`, and `forced-colors`.
- **Vanilla JavaScript (ES6+)** — IIFE-scoped `"use strict"` module using `Intl.NumberFormat`, safe DOM guards, idempotent initialization, and accessible live-region updates.

---

## Project Folder Structure

```text
Responsive Product Pricing Cards/
├── index.html                    # Semantic HTML5 markup and pricing data attributes
├── css/
│   ├── styles.css                # Design tokens, base styles, hover, reduced-motion & forced-colors
│   └── responsive.css            # Responsive breakpoints (1024px, <800px, 560px, 340px)
├── js/
│   └── pricing.js                # Billing toggle, INR formatting, savings calculation & CTA feedback
├── assets/
│   ├── images/                   # Reserved directory for local imagery
│   └── favicon.svg               # Local geometric SVG favicon
├── screenshots/
│   ├── desktop-monthly.png       # 1280px Desktop — Monthly view
│   ├── desktop-yearly.png        # 1280px Desktop — Yearly view
│   ├── mobile-monthly.png        # 360px Mobile — Monthly view
│   └── mobile-yearly.png         # 360px Mobile — Yearly view
├── README.md                     # Project documentation
└── PROJECT_CHECKLIST.md          # Verified implementation & QA checklist
```

---

## Pricing Plans & Billing Behavior

| Plan | Badge | Monthly (`data-monthly`) | Yearly (`data-yearly`) | 12× Monthly | Annual Savings | Features |
| :--- | :--- | :---: | :---: | :---: | :---: | :---: |
| **Starter** | — | ₹499 `/ month` | ₹4,790 `/ year` | ₹5,988 | ₹1,198 (20% off) | Basic dashboard access, Essential features, Limited projects, Standard support, Basic analytics |
| **Pro** | **Most Popular** | ₹999 `/ month` | ₹9,590 `/ year` | ₹11,988 | ₹2,398 (20% off) | Everything in Starter, Advanced analytics, Unlimited projects, Priority support, Advanced customization |
| **Team** | **Best Value** | ₹1,999 `/ month` | ₹19,190 `/ year` | ₹23,988 | ₹4,798 (20% off) | Everything in Pro, Team collaboration, Shared workspace, Team management, Dedicated support |

- **Default State:** Monthly billing is active (`aria-pressed="true"` on `#billing-monthly`, `aria-pressed="false"` on `#billing-yearly`).
- **Source of Truth:** Prices live strictly in `data-monthly` and `data-yearly` attributes on each `.price` element in [index.html](index.html) and are never duplicated in JavaScript.

---

## Responsive Design Details

| Breakpoint | Layout Behavior |
| :--- | :--- |
| **Desktop (1280px+)** | Three-column equal-height CSS Grid. Pro card is visually emphasized with a highlighted border, ice-blue tint, elevated shadow, and slightly taller vertical padding. |
| **Compact Desktop (≤ 1024px)** | Three-column layout preserved with tighter gaps, card padding, and scaled price typography. |
| **Below 800px (`max-width: 799px`, incl. 768px)** | Stacks cards into a single full-width column, moves **Pro** first via `order: -1`, and resets desktop-only vertical expansion margins. |
| **Mobile (≤ 560px, incl. 360px)** | Adapts the header/nav into a centered wrapped layout, scales hero/card typography, and expands the billing toggle to fit comfortably with `≥ 44px` tap targets. |
| **Ultra-narrow (≤ 340px, incl. 320px)** | Stacks billing toggle buttons vertically to prevent clipping or overflow. |

Zero horizontal overflow verified across **1280px, 1024px, 800px, 799px, 768px, 560px, 360px, and 320px**.

---

## Accessibility Features

- **Semantic HTML & Landmarks:** Proper `header`, `nav`, `main`, `section` (`aria-labelledby`), `article`, and `footer` landmarks with a strict `h1 → h2 → h3 → h4` heading hierarchy.
- **Skip Link:** Keyboard-accessible `"Skip to pricing plans"` link revealed on focus.
- **Keyboard Navigation & Focus Rings:** Native `<button>` and `<a>` elements only (zero clickable `<div>`s). Every interactive control displays a visible `3px solid #1d4ed8` `:focus-visible` outline (`outline-offset: 3px`).
- **WCAG 2.5.3 Label in Name:** Every button's `aria-label` contains its visible label text for voice-control compatibility.
- **WCAG 1.4.1 Non-color Active State:** Active billing button combines `aria-pressed="true"`, heavier font weight (`700` vs `500`), filled background, and shadow.
- **WCAG AA Contrast:** All 16 audited foreground/background pairs pass ≥ 4.5:1 (ranging from **5.95:1** to **17.85:1**).
- **Decorative Icons:** All 16 inline SVGs carry `aria-hidden="true"` and `focusable="false"`.
- **Live Regions:** `#billing-status` (`aria-live="polite"`) and `#demo-feedback` (`role="status"`, `aria-live="polite"`, `aria-atomic="true"`) announce state changes politely.
- **Reduced Motion & High Contrast:** Full `@media (prefers-reduced-motion: reduce)` and `@media (forced-colors: active)` support.

---

## How to Run Locally (VS Code Live Server)

1. Open the project folder in **Visual Studio Code**.
2. Install the **Live Server** extension (`ritwickdey.LiveServer`) if not already installed.
3. Open `index.html` and click **Go Live** in the bottom-right status bar (or right-click `index.html` → **Open with Live Server**).
4. Your default browser will open the site (typically at `http://127.0.0.1:5500/index.html`).

You can also open `index.html` directly in a browser, or serve the folder with any static server (e.g., `python -m http.server 8000`).

---

## How to Deploy with GitHub Pages

> **Note:** Deployment has **not** been performed automatically. Follow these steps when you are ready to publish:

1. Commit and push all project files to your GitHub repository's `main` branch.
2. On GitHub, open **Settings → Pages**.
3. Under **Build and deployment**, set **Source** to **Deploy from a branch**.
4. Select branch **`main`** and folder **`/ (root)`**, then click **Save**.
5. Wait for GitHub Pages to publish your site and open the generated URL to verify Monthly/Yearly switching, assets, and mobile layout.

---

## Browser Testing Results

Automated functional, responsive (8 viewports), accessibility, hover, reduced-motion, and forced-colors checks were executed against a local HTTP server:

| Browser | Version | Result | Console Errors | Warnings | Failed Requests |
| :--- | :--- | :---: | :---: | :---: | :---: |
| **Google Chrome** | `Chrome/159.0.8154.58` | **34 / 34 PASS** | 0 | 0 | 0 |
| **Microsoft Edge** | `Edg/155.0.4283.45` | **34 / 34 PASS** | 0 | 0 | 0 |
| **Mozilla Firefox** | Not installed | *Not tested* | — | — | — |

---

## Screenshots

Actual browser captures taken from the completed website served locally in Google Chrome:

### Desktop — 1280px

| Monthly View | Yearly View |
| :---: | :---: |
| ![Desktop Monthly View](screenshots/desktop-monthly.png) | ![Desktop Yearly View](screenshots/desktop-yearly.png) |

### Mobile — 360px

| Monthly View | Yearly View |
| :---: | :---: |
| ![Mobile Monthly View](screenshots/mobile-monthly.png) | ![Mobile Yearly View](screenshots/mobile-yearly.png) |

---

## Credits & Project Information

- **Project:** InternCircle Project 03 — Responsive Product Pricing Cards
- **Brand Concept:** Arcledge (original fictional SaaS brand)
- **Implementation:** Pure HTML5, CSS3, and Vanilla JavaScript
- **Status:** Development, QA, documentation, and screenshots complete; ready for manual review and deployment.
