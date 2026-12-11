# Dophera Teams meeting redirects

The Worker handles `https://dophera.tech/meet/<meeting-id>` and redirects to
`https://teams.live.com/meet/<meeting-id>`, preserving the original query
string (including the Teams `p` code). It returns a 302 response at Cloudflare's
edge; no meeting-specific file or mapping is needed.

Deploy from this directory with:

```powershell
wrangler deploy
```

The route is limited to `dophera.tech/meet/*`; other website paths continue to
be served by GitHub Pages.
