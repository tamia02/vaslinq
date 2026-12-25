import { assistant } from "../../server/assistant.mjs";

// Cloudflare Pages serves the exported site on vaslix.com.
export function onRequest({request, env}) {
  return assistant(request, env, request.headers.get("cf-connecting-ip") || "unknown");
}
