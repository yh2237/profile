const editor = "https://utautts.pages.dev";

export function onRequest({ request }) {
  const url = new URL(request.url);
  return fetch(new Request(editor + url.pathname + url.search, request), { redirect: "manual" });
}
