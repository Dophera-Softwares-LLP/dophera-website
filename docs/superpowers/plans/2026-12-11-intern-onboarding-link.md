# Intern Onboarding Link Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:executing-plans to implement this plan task-by-task.

**Goal:** Publish a Dophera-branded `/intern-onboarding` link that previews Dophera metadata and immediately redirects to the supplied form.

**Architecture:** Add one static Jekyll page with a `/intern-onboarding` permalink, Open Graph/Twitter metadata, and the fixed Google Forms target. Keep the body empty so the browser does not show an interstitial.

**Tech Stack:** GitHub Pages, Jekyll front matter, HTML metadata, browser redirect.

**Spec:** `docs/superpowers/specs/2026-12-11-intern-onboarding-link-design.md`

## Global Constraints

- Keep the existing GitHub Pages deployment.
- Preserve the exact Google Forms target, including `usp=dialog`.
- Use the existing `assets/social/og-image.png` preview image.
- Do not add tests or dependencies for this static redirect.

## Review Focus

- `/intern-onboarding` must resolve at the permalink without a trailing slash.
- The social image URL must point to the existing public asset.
- The redirect must preserve the full supplied form URL.
- The page body must remain empty to avoid an interstitial.

---

### Task 1: Add the static onboarding redirect

**Files:**
- Create: `intern-onboarding.html`

**Interfaces:**
- Produces: `/intern-onboarding` URL and social preview metadata.

- [x] Add Jekyll front matter with `permalink: /intern-onboarding`.
- [x] Add title, description, Open Graph and Twitter metadata using `https://dophera.tech/assets/social/og-image.png`.
- [x] Add the exact Google Forms URL to `window.location.replace` and a zero-second meta refresh; keep `<body>` empty.
- [x] Publish to `main`; verify the live route returns the expected redirect and the image returns HTTP 200.

