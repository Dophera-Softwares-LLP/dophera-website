# `/whatsapp` static preview design

## Intent

Give Dophera a short `/whatsapp` URL that opens the supplied WhatsApp message link and shows the same current profile preview, including its profile photo.

## Goals

- Redirect `/whatsapp` to `https://wa.me/message/6J2GHM6K2GKXN1`.
- Mirror the WhatsApp link's title (`Dophera Softwares`), description (`Business Account`), site name (`WhatsApp.com`), and current profile photo in the route's share metadata.
- Store the current profile photo as a static local asset so the preview image is not tied to WhatsApp's expiring media URL.

## Non-goals

- Automatically sync future WhatsApp profile changes.
- Change the homepage preview or website content.
- Add a serverless service or scheduled workflow.

## Constraints

- The website is a static GitHub Pages site.
- The WhatsApp link's current Open Graph image URL is temporary.
- The same preview image is used by the `/whatsapp` page and remains a snapshot until manually replaced.

## Approaches

1. **Static local snapshot (selected):** copy the current WhatsApp profile photo into the site and add matching Open Graph metadata to a static `/whatsapp` page. This is simple and stable, but a future profile photo change requires updating the local image.
2. **Scheduled refresh:** fetch and copy the profile metadata on a schedule. This reduces manual updates but is unnecessary for the requested static preview.
3. **Live Worker redirect:** route `/whatsapp` through Cloudflare to the WhatsApp URL on each request. This keeps the destination live but adds a serverless deployment that the user no longer wants.

## Design

Create `whatsapp/index.html` with the WhatsApp Open Graph fields and an absolute `og:image` URL pointing to a local JPEG in `assets/social/`. Add an immediate meta refresh to the exact supplied WhatsApp URL, plus a visible fallback link. `/whatsapp` and `/whatsapp/` resolve through the static directory route.

## Builder choices

- Preserve the upstream title, description, and site name exactly.
- Set the canonical and `og:url` to `https://dophera.tech/whatsapp`.
- Use a local copy of the current profile image; future profile changes are manual.
- Leave the sitemap and homepage metadata unchanged.
