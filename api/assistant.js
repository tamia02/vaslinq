import { assistant } from "../server/assistant.mjs";

export const config = {runtime: "edge"};

export default function handler(request) {
  return assistant(request, {
    GEMINI_API_KEY: process.env.GEMINI_API_KEY,
    GEMINI_CHAT_MODEL: process.env.GEMINI_CHAT_MODEL,
  }, request.headers.get("x-real-ip") || "unknown");
}
