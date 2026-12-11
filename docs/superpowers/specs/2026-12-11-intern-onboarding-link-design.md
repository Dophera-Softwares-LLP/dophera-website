# Intern Onboarding Link Design

## Intent

Give Dophera a short, branded link to its intern onboarding Google Form, using the same preview-and-immediate-redirect pattern as `/whatsapp`.

## Goals

- Publish `https://dophera.tech/intern-onboarding`.
- Show a Dophera title, description, and the existing static social image in Open Graph and Twitter metadata.
- Redirect immediately to the exact supplied Google Forms URL, preserving `usp=dialog`.

## Non-goals

- Change the Google Form itself.
- Add a Cloudflare Worker, mapping store, admin interface, or intermediate page.

## Approaches

- **Static GitHub Pages route (chosen):** one Jekyll-permalink HTML file with metadata and a fixed redirect, matching `/whatsapp`.
- **Cloudflare redirect/Worker:** supports dynamic destinations, but adds configuration for this single fixed target.
- **Link directly to Google Forms:** simplest, but does not provide the requested Dophera URL or preview.

## Constraints and calls

- GitHub Pages/Jekyll remains the host.
- Use `assets/social/og-image.png` as the static preview image.
- Use the title “Dophera Intern Onboarding Form” and a concise description.
- Keep the redirect body empty and use both `window.location.replace` and zero-second meta refresh.
