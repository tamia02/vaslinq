import { speechLine } from "./playback";

// Recognition and playback alternate so the microphone cannot transcribe the reply.
type SpeechInput = {
  lang: string;
  continuous: boolean;
  interimResults: boolean;
  onresult: (event: {results: ArrayLike<{isFinal: boolean; 0: {transcript: string}}>}) => void;
  onstart: () => void;
  onend: () => void;
  onerror: (event: {error: string}) => void;
  start(): void;
  abort(): void;
  stop(): void;
};
type Recognizer = new () => SpeechInput;
export type Phase = "listening" | "speaking" | "preparing" | "thinking" | "reconnecting";
type Failure = "mic" | "unavailable" | "silence" | "unsupported";
export function speechInput() {
  const w = window as Window & { SpeechRecognition?: Recognizer; webkitSpeechRecognition?: Recognizer };
  if (!window.isSecureContext || !w.speechSynthesis || !window.SpeechSynthesisUtterance) return;
  return w.SpeechRecognition || w.webkitSpeechRecognition;
}

export function voiceSession(
  locale: string,
  respond: (query: string) => Promise<{text:string; locale:string} | undefined>,
  update: (status: Phase, interim?: string) => void,
  onFailure: (reason: Failure) => void,
) {
  let live = true;
  let input: SpeechInput | undefined;
  let utterance: SpeechSynthesisUtterance | undefined;
  let timer: number | undefined;

  function end(reason?: Failure) {
    if (!live) return;
    live = false;
    clearTimeout(timer);
    input?.abort();
    if (utterance) window.speechSynthesis.cancel();
    if (reason) onFailure(reason);
  }
  function resume() {
    if (!live) return;
    clearTimeout(timer);
    utterance = undefined;
    update("preparing");
    timer = window.setTimeout(listen, 300);
  }
  async function reply(text: string) {
    update("preparing");
    try {
      const response = await respond(text);
      if (!live) return;
      if (!response) return end("unavailable");
      const line = speechLine(response);
      if (!line) return end("unavailable");
      utterance = line;
      line.onend = () => { if (utterance === line) resume(); };
      line.onerror = () => { if (utterance === line) end("unavailable"); };
      update("speaking");
      timer = window.setTimeout(() => end("unavailable"), 60000);
      window.speechSynthesis.speak(line);
    } catch { end("unavailable"); }
  }
  function listen() {
    if (!live) return;
    const Recognition = speechInput();
    if (!Recognition) return end("unsupported");
    try {
      const mic = new Recognition();
      input = mic;
      mic.lang = locale;
      mic.continuous = false;
      mic.interimResults = true;
      let final = "";
      mic.onstart = () => { if (live && mic === input) update("listening"); };
      mic.onresult = ({results}) => {
        if (!live || mic !== input || final) return;
        const parts = Array.from(results);
        const text = parts.map(r => r[0].transcript).join(" ").trim().slice(0,500);
        if (parts.length && parts.every(r => r.isFinal)) {
          final = text;
          mic.stop();
        } else update("listening", text);
      };
      mic.onerror = ({error}) => {
        if (!live || mic !== input) return;
        end(error === "not-allowed" || error === "service-not-allowed" ? "mic" : error === "no-speech" ? "silence" : "unavailable");
      };
      mic.onend = () => {
        if (!live || mic !== input) return;
        input = undefined;
        clearTimeout(timer);
        if (!final) return end("silence");
        void reply(final);
      };
      timer = window.setTimeout(() => end("silence"), 40000);
      mic.start();
    } catch { end("unavailable"); }
  }
  return {
    listen,
    stop: () => end(),
    interrupt() {
      if (!live || !utterance) return;
      utterance = undefined;
      window.speechSynthesis.cancel();
      resume();
    }
  };
}
