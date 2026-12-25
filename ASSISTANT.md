# Ask Vaslix

The chat uses Gemini Flash for text and Gemini Live 1 for voice. The basic browser assistant stays available without a key. Voice conversations use the microphone and the browser's native WebRTC audio path. The model can answer questions about Vaslix, but cannot book meetings, send emails or change client records.

## Local preview

Use Node 22.19 or later. Set GEMINI_API_KEY in the server environment or the Git-ignored web/.env.local file. Use a private environment variable if the project directory is shared or synced. Never prefix it with NEXT_PUBLIC_. GEMINI_CHAT_MODEL optionally selects another supported Gemini text model.

Run these commands in web.

```sh
node --test server/assistant.test.mjs
npm run build
npm run preview:assistant
```

Open http://127.0.0.1:3199/ and select Ask Vaslix. The preview reads the local file on each API request. After changing it, close and reopen the chat. The ordinary static preview and next dev do not run the assistant endpoint.

The Gemini AI label indicates that a key is configured. Verify access by asking a project-specific question, continuing in voice, and referring to a detail from the call in a follow-up message. Check mute, end call and microphone permission denial. The basic-answer label identifies a fallback.

## Production

The site still exports static pages. The only dynamic endpoint is /api/assistant. Cloudflare Pages uses functions/api/assistant.js and Vercel uses api/assistant.js. Configure a server-side GEMINI_API_KEY secret on the hosting service actually serving the domain. Require HTTPS and same-origin microphone permission. Set Google project quotas and an edge rate limit for the POST route before public traffic. The in-process throttle is per instance and cannot enforce a deployment-wide spending cap.

The server sends at most six recent exchanges for continuity. The live interaction uses store=false. Treat provider processing and retention separately from site storage. Do not log keys, request bodies, tokens or SDP. Use the AI disclosure in the panel and privacy page. The app closes the microphone on exit, page hide, timeout or hang-up.

[Google live interaction guide](https://ai.google.dev/gemini-api/docs/live-api/live-interactions) · [Google text generation guide](https://ai.google.dev/gemini-api/docs/generate-content/text-generation)
