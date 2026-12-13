export default {
  async fetch(request) {
    const url = new URL(request.url);

    if (url.pathname === "/api/status") {
      return Response.json({
        status: "ok",
        version: "1.0.0",
        time: new Date().toISOString(),
      });
    }

    return new Response("Not Found", { status: 404 });
  },
};
