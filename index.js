export default {
  async fetch(request, env) {
    // Optional: protect with API key
    const secret = env.RELAY_SECRET;
    if (secret) {
      const reqKey = request.headers.get("x-api-key");
      if (reqKey !== secret) {
        return new Response("Unauthorized", { status: 401 });
      }
    }

    // Build Binance API target
    const url = new URL(request.url);
    const targetPath = url.pathname.replace(/^\/relay/, ""); 
    const target = "https://api.binance.com" + targetPath + url.search;

    try {
      const res = await fetch(target, {
        method: request.method,
        headers: { "Content-Type": "application/json" },
      });

      const body = await res.text();
      return new Response(body, {
        status: res.status,
        headers: { "Content-Type": "application/json" },
      });
    } catch (err) {
      return new Response(
        JSON.stringify({ error: err.message }),
        { status: 500 }
      );
    }
  },
};
