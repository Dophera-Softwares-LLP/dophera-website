# WhatsApp Static Preview Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Add `/whatsapp` as a static share-preview page with the current WhatsApp profile image that immediately opens the supplied WhatsApp link.

**Architecture:** Store the current profile image in the site's existing social asset directory. Add a static directory page with matching Open Graph metadata and an immediate meta refresh to the exact WhatsApp URL.

**Tech Stack:** Static HTML, JPEG image, GitHub Pages.

**Spec:** [2026-12-10-whatsapp-preview-design.md](../specs/2026-12-10-whatsapp-preview-design.md)

## Global Constraints

- Destination: `https://wa.me/message/6J2GHM6K2GKXN1`.
- Preview title, description, and site name: `Dophera Softwares`, `Business Account`, and `WhatsApp.com`.
- Use a local static copy of the current WhatsApp profile image.
- Do not add automatic sync, a serverless service, or homepage/sitemap changes.

## Review Focus

- `/whatsapp` and `/whatsapp/` serve the redirect page.
- The Open Graph image is an absolute URL to the local image asset.
- Social metadata matches the supplied WhatsApp profile preview.
- The meta refresh and fallback link use the exact destination URL.
- The preview image is a snapshot and will not change automatically.

---

### Task 1: Add the static WhatsApp preview route

**Files:**
- Create: `assets/social/whatsapp-profile.jpg`
- Create: `whatsapp/index.html`

**Interfaces:**
- The HTML page uses the local profile image as `og:image` and redirects to the supplied WhatsApp URL.

- [x] Save the current image from the WhatsApp link's `og:image` URL as `assets/social/whatsapp-profile.jpg`.
- [x] Add `whatsapp/index.html` with the exact Open Graph title, description, site name, local image URL, route canonical URL, immediate meta refresh, and fallback link.
- [x] Review the final HTML and image path for matching values and route correctness. No automated test suite is added for this static content change.
