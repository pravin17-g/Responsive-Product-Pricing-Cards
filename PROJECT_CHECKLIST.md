# Project Checklist — Arcledge Responsive Product Pricing Cards

This checklist records only genuinely verified items from Phases 1–8. Unverified or manual tasks remain unchecked (`[ ]`) with brief notes.

---

## 1. Project Structure & Stack

- [x] Pure HTML5, CSS3, and vanilla JavaScript only (no React, Next.js, Angular, Vue, TypeScript, Bootstrap, Tailwind, backend, or database)
- [x] Clean multi-file structure (`index.html`, `css/styles.css`, `css/responsive.css`, `js/pricing.js`, `assets/favicon.svg`, `assets/images/`, `screenshots/`, `README.md`, `PROJECT_CHECKLIST.md`)
- [x] Local assets only — no external CDN, font, or image URL dependencies
- [x] Zero broken relative file references or internal `#anchor` links
- [x] Ready to run via VS Code Live Server or static hosting (GitHub Pages)

---

## 2. Semantic HTML Structure

- [x] Valid `<!DOCTYPE html>`, `lang="en"`, UTF-8 charset, and responsive viewport meta tag
- [x] Semantic landmarks: `<header>`, `<nav>`, `<main>`, `<section>`, `<article>`, `<footer>`
- [x] Pricing section contains an `<h2>` (`Choose the Right Plan for You`) linked via `aria-labelledby="plans-heading"`, the billing toggle, and exactly three `<article>` cards
- [x] Sequential heading hierarchy (`h1 → h2 → h3 → h4`) with a single `<h1>` and zero skipped levels
- [x] Exactly three pricing plans: **Starter**, **Pro** (*Most Popular*), and **Team** (*Best Value*)
- [x] Exactly **5 features** per plan matching the specification
- [x] Prices stored in HTML `data-monthly` and `data-yearly` attributes (no duplicated values in JS)
- [x] Valid tag nesting, zero unclosed tags, zero duplicate IDs, zero inline `style` or `on*` handlers
- [x] Clear fictional brand identity (*Arcledge*) with demo pricing disclaimer

---

## 3. CSS Styling & Hover Effects

- [x] Professional navy, royal blue, slate, and white palette using CSS custom properties (`:root`)
- [x] Three-column equal-height CSS Grid on desktop with rounded cards, soft shadows, and subtle gradients
- [x] Pro card visually emphasized (highlighted border, subtle tint, stronger shadow, expanded vertical padding, **Most Popular** ribbon)
- [x] Team card includes **Best Value** badge and dark navy visual treatment
- [x] Exact card hover lift implemented: `transform: translateY(-6px)` (verified `matrix(1, 0, 0, 1, 0, -6)` in Chrome & Edge)
- [x] Exact transition implemented: `transition: transform 0.25s ease, box-shadow 0.25s ease`
- [x] Balanced CSS braces (`styles.css`: 92/92, `responsive.css`: 51/51) and zero undefined CSS variables

---

## 4. JavaScript Functionality & Billing Logic

- [x] Clean IIFE-scoped `"use strict"` code in `js/pricing.js` loaded with `defer`
- [x] Monthly selected by default (`aria-pressed="true"`, `.is-active`, `/ month`, savings hidden)
- [x] Clicking Yearly updates all three prices simultaneously (`₹4,790`, `₹9,590`, `₹19,190`), sets `/ year`, toggles active styling, and updates `aria-pressed`
- [x] Clicking Monthly again reverts all three prices (`₹499`, `₹999`, `₹1,999`), sets `/ month`, hides savings, and updates `aria-pressed`
- [x] Indian Rupee formatting via `Intl.NumberFormat("en-IN")`
- [x] Yearly savings calculated accurately from HTML data attributes via `(monthly × 12) - yearly`:
  - Starter: `Save ₹1,198 / year (20% off)` (`499 × 12 = 5,988 − 4,790`)
  - Pro: `Save ₹2,398 / year (20% off)` (`999 × 12 = 11,988 − 9,590`)
  - Team: `Save ₹4,798 / year (20% off)` (`1,999 × 12 = 23,988 − 19,190`)
- [x] All three CTA buttons display a clear frontend-only demo confirmation inside `#demo-feedback` without claiming a payment or subscription occurred
- [x] Visible `#demo-feedback` stays synchronized when toggling between Monthly and Yearly
- [x] Idempotent repeat clicks on the active billing button and duplicate-initialization guard
- [x] Zero `console.log`/`warn`/`error`, `alert`/`confirm`, `eval`, `innerHTML`, `fetch`, cookies, or hardcoded price values

---

## 5. Responsive Behavior

- [x] **1280px** (Desktop): 3-column grid, equal heights, Pro emphasized, zero overflow
- [x] **1024px** (Laptop): 3-column grid, zero overflow
- [x] **800px** (Upper boundary): 3-column grid, zero overflow
- [x] **799px** (Below-800px breakpoint): 1-column layout, **Pro visually first** (`order: -1`), desktop-only vertical expansion removed, zero overflow
- [x] **768px** (Tablet): 1-column full container-width cards, **Pro first**, zero overflow
- [x] **560px** (Small mobile boundary): header wraps cleanly, billing toggle fits, **Pro first**, zero overflow
- [x] **360px** (Mobile): 1-column layout, **Pro first**, readable pricing, `≥ 44px` tap targets, zero horizontal scrolling
- [x] **320px** (Narrow mobile safeguard): stacked billing toggle, zero horizontal scrolling or clipping

---

## 6. Accessibility & Reduced Motion

- [x] Skip-to-content link (`.skip-link`) visible on focus
- [x] Native `<button type="button">` and `<a>` elements only (0 clickable `<div>`/`<span>` controls)
- [x] Full keyboard `Tab` order verified with visible `3px solid #1d4ed8` `:focus-visible` outlines on every interactive stop
- [x] `Enter` and `Space` verified to activate billing toggle buttons
- [x] `aria-pressed` updates accurately on both billing buttons
- [x] WCAG 2.5.3 (Label in Name): every button's `aria-label` contains its visible text
- [x] WCAG 1.4.1 (Use of Color): active billing button differentiated by weight (`700` vs `500`), shadow, background fill, and `aria-pressed`
- [x] WCAG AA contrast verified across 16 audited foreground/background pairs (5.95:1 – 17.85:1)
- [x] All 16 decorative inline SVGs marked `aria-hidden="true"` and `focusable="false"`
- [x] Live regions configured (`#billing-status` `aria-live="polite"`, `#demo-feedback` `role="status"` `aria-live="polite"`)
- [x] `@media (prefers-reduced-motion: reduce)` verified in Chrome & Edge: `transform: none`, `transition: none`, `scroll-behavior: auto`
- [x] `@media (forced-colors: active)` safeguard added and verified matching
- [ ] Manual screen reader audio check (NVDA / VoiceOver) — recommended manual spot-check

---

## 7. Cross-Browser Testing & Validation

- [x] **Google Chrome** (`Chrome/159.0.8154.58`): 34 / 34 assertions passed, 0 console errors, 0 warnings, 0 failed requests
- [x] **Microsoft Edge** (`Edg/155.0.4283.45`): 34 / 34 assertions passed, 0 console errors, 0 warnings, 0 failed requests
- [ ] **Mozilla Firefox**: Not tested (Firefox is not installed in this environment)

---

## 8. Final Documentation & Submission Deliverables

- [x] Complete `README.md` (overview, features, stack, folder structure, pricing table, responsive details, accessibility, Live Server, GitHub Pages steps, browser results, screenshots)
- [x] Complete `PROJECT_CHECKLIST.md`
- [x] Actual browser screenshots saved and visually verified:
  - [x] `screenshots/desktop-monthly.png` (1280px)
  - [x] `screenshots/desktop-yearly.png` (1280px)
  - [x] `screenshots/mobile-monthly.png` (360px)
  - [x] `screenshots/mobile-yearly.png` (360px)
- [ ] Final manual review against the original InternCircle Project 03 PDF (PDF was not present in the workspace directory)
- [ ] Git commit, push, and GitHub Pages deployment (not executed automatically)
