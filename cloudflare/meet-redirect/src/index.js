export default {
  async fetch(request) {
    const url = new URL(request.url);
    const match = url.pathname.match(/^\/meet\/([A-Za-z0-9_-]+)\/?$/);

    if (!match) {
      return new Response("Not found", {
        status: 404,
        headers: { "Cache-Control": "no-store" },
      });
    }

    if (request.method !== "GET" && request.method !== "HEAD") {
      return new Response("Method not allowed", {
        status: 405,
        headers: {
          "Allow": "GET, HEAD",
          "Cache-Control": "no-store",
        },
      });
    }

    const destination = new URL(`https://teams.live.com/meet/${match[1]}`);
    destination.search = url.search;

    return new Response(null, {
      status: 302,
      headers: {
        "Location": destination.toString(),
        "Cache-Control": "no-store",
        "Referrer-Policy": "no-referrer",
      },
    });
  },
};
