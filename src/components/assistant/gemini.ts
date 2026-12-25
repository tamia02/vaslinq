import type { Phase } from "./voice";

type Exchange = {question: string; text: string};
export type Plan = {title:string; goal:string; steps:{name:string;detail:string}[]; next:string};
export type Call = {listen(): void; stop(): void; interrupt?(): void; mute?(muted:boolean): void};
const endpoint = "/api/assistant";

export async function isConnected(signal: AbortSignal) {
  const r = await fetch(endpoint, {signal,cache:"no-store"});
  return r.ok && (await r.json()).enabled === true;
}

export async function requestGemini(
  turns: Exchange[], locale: string, input: {question: string; mode?: "plan"} | {offer: string}, signal: AbortSignal,
): Promise<{text:string; plan?:Plan}> {
  const history = turns.slice(-6).map(t => ({question:t.question.slice(0,500),text:t.text.slice(0,1200)}));
  const live = "offer" in input;
  const r = await fetch(endpoint, {
    method: "POST", headers: {"Content-Type":"application/json"}, signal, cache:"no-store",
    body: JSON.stringify({...input, mode:live ? "voice" : input.mode ?? "chat", locale, history}),
  });
  if (!r.ok) throw Error(r.status === 429 ? "busy" : "unavailable");
  const data = await r.json();
  const value = live ? data.sdp : data.text;
  if (typeof value !== "string" || !value.trim()) throw Error("unavailable");
  return {text:value, plan:data.plan};
}

export function liveSupported() {
  return window.isSecureContext && !!navigator.mediaDevices?.getUserMedia && !!window.RTCPeerConnection;
}

type LiveOptions = {
  locale: string;
  turns: Exchange[];
  update: (phase: Phase, text?: string) => void;
  received: (turn: Exchange) => void;
  failed: (reason: "mic" | "unavailable" | "silence" | "busy") => void;
};

export function geminiCall({locale, turns, update, received, failed}: LiveOptions): Call {
  const controller = new AbortController();
  const audio = new Audio();
  audio.autoplay = true;
  audio.setAttribute("playsinline","");
  let pc: RTCPeerConnection | undefined;
  let channel: RTCDataChannel | undefined;
  let stream: MediaStream | undefined;
  let timer: number | undefined;
  let maxDuration: number | undefined;
  let reconnect: number | undefined;
  let connected = false;
  let muted = false;
  let ended = false;
  const transcripts = new Map<string,{user:boolean; text:string}>();
  let question = "";
  let reply = "";

  function flush() {
    if (question && reply) {
      received({question, text:reply});
      question = reply = "";
    }
  }

  function stop() {
    if (ended) return;
    ended = true;
    controller.abort();
    clearTimeout(timer);
    clearTimeout(maxDuration);
    clearTimeout(reconnect);
    stream?.getTracks().forEach(track=>track.stop());
    audio.pause();
    audio.srcObject = null;
    if (channel?.readyState === "open") {
      try { channel.send(JSON.stringify({event_type:"interaction.complete"})); } catch { /* connection already closed */ }
      window.setTimeout(()=>pc?.close(),1200);
    } else pc?.close();
    flush();
  }
  function fail(reason: Parameters<LiveOptions["failed"]>[0]) {
    if (ended) return;
    stop();
    failed(reason);
  }
  function idle() {
    clearTimeout(timer);
    timer = window.setTimeout(()=>fail("silence"),75000);
  }

  function onEvent(data: string) {
    const e = JSON.parse(data);
    if (e.event_type === "interaction.completed") { pc?.close(); if (!ended) fail("unavailable"); return; }
    if (ended) return;
    if (e.event_type === "error" || e.status === "failed") return fail("unavailable");
    if (!connected && e.event_type === "interaction.status_update") return;
    if (e.event_type === "interaction.status_update" && e.status === "idle") {
      flush();
      update("listening");
    }
    if (e.event_type === "output.transcript.start") {
      idle();
      const user = e.source === "user";
      if (user) { flush(); reply = ""; }
      transcripts.set(e.transcript_id,{user,text:""});
      update(user ? "listening" : "speaking");
    }
    const part = transcripts.get(e.transcript_id);
    if (!part) return;
    if (e.event_type === "output.transcript.delta" && typeof e.text === "string") {
      idle();
      if (e.transcription_type !== "interim") part.text += e.text;
      update(part.user ? "listening" : "speaking",e.transcription_type === "interim" ? e.text : part.text);
    }
    if (e.event_type === "output.transcript.stop") {
      transcripts.delete(e.transcript_id);
      if (part.user) {
        question = (question+" "+part.text).trim().slice(-500);
        update("thinking",question);
      } else {
        reply = (reply+" "+part.text).trim().slice(0,1200);
        update("listening");
      }
      flush();
    }
  }

  async function listen() {
    try {
      timer = window.setTimeout(()=>fail("unavailable"),35000);
      const mic = await navigator.mediaDevices.getUserMedia({audio:{echoCancellation:true,noiseSuppression:true,autoGainControl:true},video:false});
      if (ended) { mic.getTracks().forEach(t=>t.stop()); return; }
      stream = mic;
      const peer = pc = new RTCPeerConnection();
      const track = mic.getAudioTracks()[0];
      track.enabled = false;
      track.onended = () => fail("mic");
      peer.addTrack(track,mic);
      peer.ontrack = ({track:remote,receiver}) => {
        if (ended) return;
        // Let the browser smooth short bursts of late audio packets.
        if ("jitterBufferTarget" in receiver) {
          try { receiver.jitterBufferTarget = 120; } catch { /* browser-managed buffering */ }
        }
        audio.srcObject = new MediaStream([remote]);
        audio.play().catch(()=>fail("unavailable"));
      };
      peer.onconnectionstatechange = () => {
        if (ended) return;
        clearTimeout(reconnect);
        if (peer.connectionState === "disconnected") {
          update("reconnecting");
          reconnect = window.setTimeout(()=>fail("unavailable"),8500);
        } else if (peer.connectionState === "connected" && connected) update("listening");
        else if (["failed","closed"].includes(peer.connectionState)) fail("unavailable");
      };
      // Some sessions send transcripts on a separate, server-opened channel.
      // Keep the locally opened channel for microphone readiness and hang-up.
      const receive = async ({data}: MessageEvent) => {
        if (ended) return;
        try {
          const raw = data instanceof Blob ? await data.text() :
            typeof data === "string" ? data : new TextDecoder().decode(data);
          onEvent(raw);
        } catch { fail("unavailable"); }
      };
      peer.ondatachannel = ({channel: incoming}) => {
        if (incoming.label === "events" && !ended) incoming.onmessage = receive;
      };
      const events = channel = peer.createDataChannel("events");
      events.onmessage = receive;
      events.onclose = events.onerror = () => fail("unavailable");
      events.onopen = () => {
        if (ended) return;
        connected = true;
        track.enabled = !muted;
        update("listening");
        idle();
        maxDuration = window.setTimeout(()=>fail("silence"), 5*60*1000);
      };
      await peer.setLocalDescription(await peer.createOffer());
      if (peer.iceGatheringState !== "complete") {
        await new Promise<void>(resolve => {
          const timeout = window.setTimeout(resolve,1800);
          peer.onicegatheringstatechange = () => {
            if (peer.iceGatheringState === "complete") {clearTimeout(timeout); resolve();}
          };
        });
      }
      if (ended || !peer.localDescription) return;
      const {text:sdp} = await requestGemini(turns,locale,{offer:peer.localDescription.sdp},controller.signal);
      if (!ended) await peer.setRemoteDescription({type:"answer",sdp});
    } catch (error) {
      if (error instanceof DOMException && ["NotAllowedError","NotFoundError"].includes(error.name)) fail("mic");
      else fail(error instanceof Error && error.message === "busy" ? "busy" : "unavailable");
    }
  }

  return {listen,stop,mute(value){
    muted = value;
    stream?.getAudioTracks().forEach(track=>{track.enabled = connected && !muted;});
  }};
}
