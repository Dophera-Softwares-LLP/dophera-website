# `/whatsapp` static preview design

## Intent

Give Dophera a short `/whatsapp` URL that opens the supplied WhatsApp message link and shows the same current profile preview, including its profile photo.

## Goals

- Redirect the exact `/whatsapp` route to `https://wa.me/message/6J2GHM6K2GKXN1`.
- Mirror the WhatsApp link's title (`Dophera Softwares`), description (`Business Account`), site name (`WhatsApp.com`), and current profile photo in the route's share metadata.
- Store the current profile photo as a static local asset so the preview image is not tied to WhatsApp's expiring media URL.

## Non-goals

- Automatically sync future WhatsApp profile changes.
- Change the homepage preview or website content.
- Add a serverless service or scheduled workflow.

## Constraints

- The website is a GitHub Pages site built with Jekyll.
- The WhatsApp link's current Open Graph image URL is temporary.
- The same preview image is used by the `/whatsapp` page and remains a snapshot until manually replaced.

## Approaches

1. **Jekyll redirect page with a local snapshot (selected):** create `whatsapp.html` with `permalink: /whatsapp`, matching Open Graph metadata, and the reference repo's immediate `window.location.replace` plus a zero-second meta refresh fallback. The browser leaves before the body renders, while preview crawlers can read the static metadata. A future profile photo change requires replacing the local image.
2. **Scheduled refresh:** fetch and copy the profile metadata on a schedule. This reduces manual updates but is unnecessary for the requested static preview.
3. **Live Worker redirect:** route `/whatsapp` through Cloudflare to the WhatsApp URL on each request. This keeps the destination live but adds a serverless deployment that the user no longer wants.

## Design

Create `whatsapp.html` with Jekyll front matter `permalink: /whatsapp`, the WhatsApp Open Graph fields, and an absolute `og:image` URL pointing to the local JPEG in `assets/social/`. In the head, use `window.location.replace` and a zero-second meta refresh fallback to send visitors to the exact supplied URL before body content renders.

## Builder choices

- Preserve the upstream title, description, and site name exactly.
- Set the canonical and `og:url` to `https://dophera.tech/whatsapp`.
- Use a local copy of the current profile image; future profile changes are manual.
- Leave the sitemap and homepage metadata unchanged.
