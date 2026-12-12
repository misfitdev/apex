const MAX_BODY_BYTES = 48 * 1024;
const EMAIL_ADDRESS = /^[^\s@<>(),:;\\[\]"]+@[^\s@<>(),:;\\[\]"]+\.[^\s@<>(),:;\\[\]"]+$/;

async function readForm(body) {
  const reader = body.getReader();
  const chunks = [];
  let bytes = 0;

  for (;;) {
    const { done, value } = await reader.read();
    if (done) break;
    bytes += value.byteLength;
    if (bytes > MAX_BODY_BYTES) {
      await reader.cancel();
      return null;
    }
    chunks.push(value);
  }

  return new URLSearchParams(await new Blob(chunks).text());
}

export default {
  async fetch(request, env) {
    const origin = request.headers.get("Origin");
    const headers = { "Cache-Control": "no-store", Vary: "Origin" };
    const respond = (status) => new Response(null, { status, headers });

    if (new URL(request.url).pathname !== "/submit") return respond(404);
    if (origin !== env.SUPPORT_ORIGIN) return respond(403);
    headers["Access-Control-Allow-Origin"] = origin;
    if (request.method !== "POST") {
      headers.Allow = "POST";
      return respond(405);
    }

    const contentType = request.headers.get("Content-Type")?.split(";", 1)[0].trim();
    if (!request.body || contentType !== "application/x-www-form-urlencoded") {
      return respond(400);
    }

    const key = request.headers.get("CF-Connecting-IP") || "unknown";
    const { success } = await env.SUPPORT_RATE_LIMIT.limit({ key });
    if (!success) {
      headers["Retry-After"] = "60";
      return respond(429);
    }

    const form = await readForm(request.body);
    if (!form) return respond(413);
    if (form.get("website")) return respond(204);

    const app = form.get("app")?.trim();
    const email = form.get("email")?.trim();
    const message = form.get("message")?.trim();
    if (!app || app.length > 120 || !email || email.length > 254 ||
        !EMAIL_ADDRESS.test(email) || !message || message.length > 4000) {
      return respond(400);
    }

    if (!env.SUPPORT_RECIPIENT) return respond(503);

    try {
      await env.EMAIL.send({
        from: { email: env.SUPPORT_SENDER, name: "Misfit Development App Support" },
        to: env.SUPPORT_RECIPIENT,
        replyTo: email,
        subject: "App support request",
        text: `App or game: ${app}\n\n${message}`,
      });
    } catch {
      return respond(502);
    }

    return respond(204);
  },
};
