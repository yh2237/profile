const immutable = "public, max-age=31536000, immutable";

const pages = "https://utautts.pages.dev";

export async function onRequest({ request, env }) {
  if (request.method !== "GET" && request.method !== "HEAD") {
    return new Response(null, { status: 405, headers: { Allow: "GET, HEAD" } });
  }
  const url = new URL(request.url);
  const response = env.R2 && (await serve(env.R2, url, request.method === "HEAD"));
  return response || fetch(new Request(pages + url.pathname + url.search, request), { redirect: "manual" });
}

async function serve(bucket, url, head) {
  if (/^\/editor(\/previews\/[a-z0-9][a-z0-9-]{0,39})?$/.test(url.pathname)) {
    return Response.redirect(new URL(url.pathname + "/" + url.search, url), 308);
  }
  const editor = url.pathname.match(/^\/editor\/(?:previews\/([a-z0-9][a-z0-9-]{0,39})\/)?$/);
  if (editor) {
    const channel = editor[1] ? "previews" : "releases";
    const pointer = await bucket.get(`utautts/${channel}/${editor[1] || "current"}.json`);
    if (!pointer) {
      return null;
    }
    const { deployment_id: id } = await pointer.json();
    return object(bucket, `utautts/${channel}/${id}/editor.html`, head, "no-cache");
  }
  const app = url.pathname.match(/^\/app\/(releases|previews)\/(\w[\w.-]*)\/(\w[\w.-]*)$/);
  if (app) {
    return object(bucket, `utautts/${app[1]}/${app[2]}/app/${app[3]}`, head, immutable);
  }
  return null;
}

async function object(bucket, key, head, cache) {
  const value = head ? await bucket.head(key) : await bucket.get(key);
  if (!value) {
    return null;
  }
  return new Response(head ? null : value.body, {
    headers: {
      "Content-Type": value.httpMetadata?.contentType || "application/octet-stream",
      "Cache-Control": cache,
      "Cross-Origin-Opener-Policy": "same-origin",
      "Cross-Origin-Embedder-Policy": "credentialless",
      "X-Content-Type-Options": "nosniff",
    },
  });
}
