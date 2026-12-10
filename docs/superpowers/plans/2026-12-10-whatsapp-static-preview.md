# WhatsApp Static Preview Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Add `/whatsapp` as a static share-preview page with the current WhatsApp profile image that immediately opens the supplied WhatsApp link.

**Architecture:** Store the current profile image in the site's existing social asset directory. Add a Jekyll page at the exact `/whatsapp` permalink with matching Open Graph metadata and the reference repo's immediate `window.location.replace` plus a meta refresh fallback.

**Tech Stack:** Static HTML, JPEG image, GitHub Pages.

**Spec:** [2026-12-10-whatsapp-preview-design.md](../specs/2026-12-10-whatsapp-preview-design.md)

## Global Constraints

- Destination: `https://wa.me/message/6J2GHM6K2GKXN1`.
- Preview title, description, and site name: `Dophera Softwares`, `Business Account`, and `WhatsApp.com`.
- Use a local static copy of the current WhatsApp profile image.
- Do not add automatic sync, a serverless service, or homepage/sitemap changes.

## Review Focus

- `/whatsapp` serves the redirect page without requiring a trailing slash.
- The Open Graph image is an absolute URL to the local image asset.
- Social metadata matches the supplied WhatsApp profile preview.
- The head script and meta refresh fallback use the exact destination URL.
- The preview image is a snapshot and will not change automatically.

---

### Task 1: Add the static WhatsApp preview route

**Files:**
- Create: `assets/social/whatsapp-profile.jpg`
- Create: `whatsapp.html`

**Interfaces:**
- The HTML page uses the local profile image as `og:image` and redirects to the supplied WhatsApp URL.

- [x] Save the current image from the WhatsApp link's `og:image` URL as `assets/social/whatsapp-profile.jpg`.
- [x] Add `whatsapp.html` with `permalink: /whatsapp`, the exact Open Graph title, description, site name, local image URL, route canonical URL, and immediate redirect.
- [x] Review the final HTML and image path for matching values and route correctness. No automated test suite is added for this static content change.

### Task 2: Match the reference redirect behavior

**Files:**
- Delete: `whatsapp/index.html`
- Create: `whatsapp.html`

- [x] Use `window.location.replace()` in the head so normal browsers leave before body content renders.
- [x] Keep a zero-second meta refresh as the fallback and retain the static preview metadata.
- [x] Set the Jekyll permalink to `/whatsapp` so the exact slashless URL resolves.
