"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { LogoMark } from "../lux/Logo";
import { answer, detect, prompts, type Answer } from "./answer";
import { nativeLanguages, type Language } from "./knowledge";
import { copy, extra, extraLanguages, loadBridge, type Bridge } from "./languages";
import { speechInput, voiceSession, type Phase } from "./voice";
import { speechLine } from "./playback";
import { geminiCall, isConnected, liveSupported, requestGemini, type Call, type Plan } from "./gemini";

const paths = {
  speak: "M3 9v6h4l5 4V5L7 9z M16 8q4 4 0 8 M19 5q7 7 0 14",
  close: "M6 6l12 12M18 6L6 18",
  mic: "M9 5a3 3 0 0 1 6 0v7a3 3 0 0 1-6 0z M5 10v2a7 7 0 0 0 14 0v-2 M12 19v3",
  send: "M12 20V4M5 11l7-7 7 7",
  arrow: "M6 18L18 6M7 6h11v11",
  end: "M3 16l4-2v-3a16 16 0 0 1 10 0v3l4 2c4-12-22-12-18 0z",
  globe: "M21 12a9 9 0 1 1-18 0 9 9 0 1 1 18 0M3 12h18M12 3a15 15 0 0 0 0 18 15 15 0 0 0 0-18",
};
function Icon({ name }: { name: keyof typeof paths }) {
  return <svg width="19" height="19" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round"><path d={paths[name]} /></svg>;
}
type Turn = Answer & { question: string; language: Language; locale: string; basic?: boolean; plan?: Plan };
const asksForPlan = /\b(?:pdf|roadmap|project plan|plan (?:for|my|bana\w*|chahiye)|(?:make|create|build|draft|give|need|a|my|ka|ki|ke|erp|crm) (?:a |me a )?plan)\b|प्लान|योजना|रोडमैप|पीडीएफ/i;
const native = (locale: string) => (Object.keys(nativeLanguages) as Language[]).find(code => nativeLanguages[code][1] === locale);

export default function Panel({onClose}: {onClose: () => void}) {
  const dialog = useRef<HTMLDialogElement>(null);
  const log = useRef<HTMLDivElement>(null);
  const session = useRef<Call | null>(null);
  const pending = useRef<AbortController | null>(null);
  const [gemini, setGemini] = useState(false);
  const [checking, setChecking] = useState(true);
  const [planning, setPlanning] = useState(false);
  const [exporting, setExporting] = useState(false);
  const [pendingText, setPendingText] = useState("");
  const [muted, setMuted] = useState(false);
  const bridge = useRef<Bridge | null>(null);
  const version = useRef(0);
  const previous = useRef<Answer["topic"]>(undefined);
  const [turns, setTurns] = useState<Turn[]>([]);
  const [locale, setLocale] = useState<string>(() => {
    const code = navigator.language.split("-")[0] as Language;
    return nativeLanguages[code]?.[1] || "en-IN";
  });
  const [packs, setPacks] = useState<string[]>([]);
  const [working, setBusy] = useState(false);
  const busy = checking || working || exporting;
  const [phase, setPhase] = useState<Phase>();
  const [interim, setInterim] = useState("");
  const [notice, setNotice] = useState("");
  const [draft, setDraft] = useState("");
  const [reading, setReading] = useState<Turn>();
  const playback = useRef<SpeechSynthesisUtterance | undefined>(undefined);
  const lang = native(locale) || "en";
  const t = (key: keyof typeof copy) => copy[key][lang];
  const voice = gemini ? liveSupported() : !!speechInput();

  const silence = useCallback(() => {
    if (!playback.current) return;
    playback.current = undefined;
    window.speechSynthesis.cancel();
    setReading(undefined);
  }, []);
  function read(turn:Turn) {
    silence();
    if (reading === turn) return;
    const line = speechLine(turn);
    if (!line) { setNotice(t("unavailable")); return; }
    line.onend = line.onerror = () => {
      if (playback.current !== line) return;
      playback.current = undefined;
      setReading(undefined);
    };
    playback.current = line;
    setReading(turn);
    window.speechSynthesis.speak(line);
  }
  const stop = useCallback(() => {
    version.current++;
    pending.current?.abort();
    pending.current = null;
    setPendingText("");
    setMuted(false);
    silence();
    session.current?.stop();
    session.current = null;
    setPhase(undefined);
    setInterim("");
    setBusy(false);
  }, [silence]);
  function dismiss() {
    stop();
    dialog.current?.close();
    onClose();
  }
  useEffect(() => {
    const node = dialog.current!;
    node.showModal();
    const onHide = () => { if (document.hidden && (session.current || playback.current)) stop(); };
    document.addEventListener("visibilitychange",onHide);
    window.addEventListener("pagehide",stop);
    const probe = new AbortController();
    let disposed = false;
    const probeTimer = window.setTimeout(()=>probe.abort(),7000);
    void isConnected(probe.signal).catch(()=>false).then(async enabled=>{
      clearTimeout(probeTimer);
      if (disposed) return;
      setGemini(enabled);
      setChecking(false);
      const supported = enabled ? Object.keys(extra) : await extraLanguages();
      if (!disposed) setPacks(supported);
    });
    window.speechSynthesis?.getVoices();
    const size = () => {
      const viewport = window.visualViewport;
      if (!viewport) return;
      node.style.setProperty("--vh", viewport.height + "px");
      node.style.setProperty("--top", viewport.offsetTop + "px");
    };
    size();
    window.visualViewport?.addEventListener("resize",size);
    window.visualViewport?.addEventListener("scroll",size);
    return () => {
      disposed = true;
      clearTimeout(probeTimer);
      probe.abort();
      stop();
      bridge.current?.destroy();
      node.close();
      document.removeEventListener("visibilitychange",onHide);
      window.removeEventListener("pagehide",stop);
      window.visualViewport?.removeEventListener("resize",size);
      window.visualViewport?.removeEventListener("scroll",size);
    };
  }, [stop]);
  useEffect(() => {
    if (log.current && turns.length) log.current.scrollTop = log.current.scrollHeight;
  }, [turns, phase, notice, pendingText]);

  async function changeLanguage(next: string) {
    stop();
    const run = version.current;
    setNotice("");
    if (!native(next) && !gemini) {
      setBusy(true);
      setNotice("Preparing translation on your device…");
      try {
        const models = await loadBridge(next);
        if (run !== version.current) { models.destroy(); return; }
        bridge.current?.destroy();
        bridge.current = models;
        setNotice("");
      } catch {
        if (run === version.current) setNotice("Translation unavailable. Please choose another language.");
        return;
      } finally { if (run === version.current) setBusy(false); }
    } else {
      bridge.current?.destroy();
      bridge.current = null;
    }
    setLocale(next);
  }
  async function download(turn: Turn) {
    if (!turn.plan || busy) return;
    const run = version.current;
    setExporting(true);
    setNotice("");
    try {
      const { planPdf } = await import("./planPdf");
      const url = URL.createObjectURL(await planPdf(turn.plan,turn.locale));
      window.setTimeout(()=>URL.revokeObjectURL(url),60000);
      if (run !== version.current) return;
      const link = document.createElement("a");
      link.href = url;
      link.download = "Vaslix-project-plan.pdf";
      document.body.appendChild(link);
      link.click();
      link.remove();
    } catch { setNotice(t("retryPlan")); }
    finally { setExporting(false); }
  }
  async function ask(value: string, suggestion = false, forcePlan = false) {
    const question = value.trim();
    if (!question || checking) return;
    const wantPlan = gemini && (planning || forcePlan || asksForPlan.test(question) || /^plan[.!?]*$/i.test(question));
    setPlanning(wantPlan);
    silence();
    const run = version.current;
    const translator = bridge.current;
    setBusy(true);
    setNotice("");
    const controller = pending.current = new AbortController();
    const timeout = window.setTimeout(()=>controller.abort(),wantPlan ? 40000 : 26000);
    try {
      if (gemini) {
        setPendingText(question);
        const language = native(locale) ? detect(question,lang) : lang;
        const {text,plan} = await requestGemini(turns,locale,{question,mode:wantPlan ? "plan" : undefined},controller.signal);
        if (run !== version.current) return;
        setPlanning(wantPlan && !plan);
        const responseLanguage = native(locale) ? detect(text,plan && language==="hi" ? "en" : language) : lang;
        const replyLocale = native(locale) ? nativeLanguages[responseLanguage][1] : locale;
        const { href, topic } = answer(question,language,previous.current);
        previous.current = topic;
        setTurns(old=>[...old.slice(-39), {question,text,plan,language:responseLanguage,locale:replyLocale,topic,href:!wantPlan && topic ? href : undefined}]);
        setDraft("");
        setLocale(replyLocale);
        return {text,locale:replyLocale};
      }
      const query = translator && !suggestion ? await translator.toEnglish.translate(question) : question;
      const language = translator ? "en" : detect(query,lang);
      const result = answer(query, language, previous.current);
      const text = translator ? await translator.fromEnglish.translate(result.text) : result.text;
      if (run !== version.current) return;
      const replyLocale = translator ? locale : nativeLanguages[language][1];
      previous.current = result.topic;
      setTurns(old => [...old.slice(-39), { ...result, text, language, question, locale: replyLocale }]);
      if (!session.current && !translator) setLocale(replyLocale);
      setDraft("");
      return {text,locale: replyLocale};
    } catch (error) {
      if (run !== version.current) return;
      if (!gemini) setNotice("Couldn’t translate that message. Please try another language.");
      else if (wantPlan) {
        setNotice(error instanceof Error && error.message === "busy" ? t("busy") : t("retryPlan"));
        setDraft(question);
      } else {
        const language = detect(question,lang);
        const result = answer(question,language,previous.current);
        setNotice(error instanceof Error && error.message === "busy" ? t("busy") : t("offline"));
        setTurns(old=>[...old.slice(-39), {...result,question,language,locale:nativeLanguages[language][1],basic:true}]);
        setDraft("");
      }
    } finally {
      clearTimeout(timeout);
      if (run === version.current) {
        setBusy(false);
        setPendingText("");
        pending.current = null;
      }
    }
  }
  function call() {
    if (!voice || busy || session.current) return;
    setPlanning(false);
    silence();
    setNotice("");
    setPhase("preparing");
    session.current = gemini ? geminiCall({
      locale, turns,
      update(state,text) { setPhase(state); setInterim(text || ""); },
      failed(reason) { stop(); setNotice(t(reason)); },
      received(exchange) {
        const language = native(locale) ? detect(exchange.text,lang) : lang;
        const {href,topic} = answer(exchange.question,language);
        setTurns(old=>[...old.slice(-39), {...exchange,language,locale,href:topic ? href : undefined,topic}]);
      }
    }) : voiceSession(locale, ask,
      (state, text) => { setPhase(state); setInterim(text || ""); },
      reason => { stop(); setNotice(t(reason)); }
    );
    session.current.listen();
  }
  const controls = phase ? <>
    {gemini && phase !== "preparing" && <button className="vx-interrupt" onClick={() => {
      session.current?.mute?.(!muted); setMuted(!muted);
    }}>{muted ? t("unmute") : t("mute")}</button>}
    {!gemini && phase === "speaking" && <button className="vx-interrupt" onClick={() => session.current?.interrupt?.()}>{t("interrupt")}</button>}
    <button className="vx-voice vx-hang" onClick={stop}><Icon name="end"/>{t("stop")}</button>
  </> : voice && <button type="button" className="vx-voice" disabled={busy} onClick={call}><Icon name="mic"/>{t("start")}</button>;

  return <dialog className="vx-chat" ref={dialog} aria-label="Vaslix assistant" data-lenis-prevent=""
    lang={lang} dir={lang === "ar" ? "rtl" : "ltr"} onCancel={e => {e.preventDefault(); dismiss();}}
    onClick={e => {if (e.target === dialog.current) dismiss();}}>
    <div className="vx-chat-body">
      <header>
        <LogoMark size={30}/>
        <strong tabIndex={-1} autoFocus>{t("title")}<small>{checking ? t("preparing") : gemini ? "Gemini AI" : t("basic")}</small></strong>
        <label className="vx-language">
          <Icon name="globe"/>
          <select aria-label="Conversation language" value={locale} disabled={busy} onChange={e => void changeLanguage(e.target.value)}>
            {Object.values(nativeLanguages).map(([label,id]) => <option key={id} value={id}>{label}</option>)}
            {packs.length > 0 && <optgroup label={gemini ? "Gemini" : "Device translation · may download language packs"}>
              {packs.map(id => <option key={id} value={id}>{extra[id]}</option>)}
            </optgroup>}
          </select>
        </label>
        <button onClick={dismiss} aria-label={t("close")}><Icon name="close"/></button>
      </header>
      <div className="vx-transcript" ref={log} role="log" aria-live="polite" data-lenis-prevent="">
        {!turns.length && !phase && !pendingText && <div className="vx-welcome">
          <div className="vx-art" aria-hidden="true"/>
          <h2>{t("greeting")}</h2>
          <p>{planning ? t("project") : t("intro")}</p>
          {controls}
          <div className="vx-prompts">
            {!planning && gemini && <button className="vx-plan-start" disabled={busy} onClick={()=>{
              setPlanning(true);
              dialog.current?.querySelector("input")?.focus();
            }}>{t("plan")}<Icon name="arrow"/></button>}
            {!planning && prompts.map(p => <button key={p.en} disabled={busy} onClick={() => void ask(p[lang], true)}>{p[lang]}<Icon name="arrow"/></button>)}
          </div>
        </div>}
        {turns.map((turn,i) => <div className="vx-turn" key={i}>
          <div className="vx-user" dir="auto">{turn.question}</div>
          <div className="vx-bot" dir="auto" lang={turn.locale}>
            {turn.basic && <small>{t("basic")}</small>}
            {turn.text}
            {!phase && turn.plan && <button type="button" className="vx-pdf" disabled={busy} onClick={()=>void download(turn)}>
              {exporting ? "…" : copy.download[turn.language]}
            </button>}
            {!phase && !turn.plan && !turn.basic && gemini && !planning && i === turns.length-1 &&
              <button type="button" className="vx-pdf vx-create" disabled={busy} onClick={()=>void ask(draft.trim() || t("plan"),false,true)}>{t("plan")}</button>}
            <div className="vx-reply-actions">
            {turn.href && <a href={turn.href} onClick={dismiss}>
              {turn.topic === "book" ? copy.book[turn.language] : copy.link[turn.language]}<Icon name="arrow"/>
            </a>}
            {!phase && !!window.speechSynthesis && <button type="button" aria-label={reading === turn ? "Stop playback" : "Listen to reply"} onClick={() => read(turn)}>
              {reading === turn ? "■" : <Icon name="speak"/>}
            </button>}
            </div>
          </div>
        </div>)}
        {pendingText && <div className="vx-turn">
          <div className="vx-user" dir="auto">{pendingText}</div>
          <div className="vx-bot" role="status">{planning ? t("building") : "Gemini …"}</div>
        </div>}
      </div>
      {phase && <div className="vx-oncall" role="status">
        <div className="vx-art" aria-hidden="true"/>
        <strong>{muted && phase === "listening" ? t("muted") : t(phase)}</strong>
        {interim && <p dir="auto">{interim}</p>}
        <div>{controls}</div>
      </div>}
      <footer>
        {!phase && !!turns.length && controls}
        {planning && !busy && !phase && <button type="button" className="vx-plan-cancel" onClick={()=>{setPlanning(false);setNotice("");}}>{t("plan")} ×</button>}
        {notice && <p role="status">{notice}</p>}
        <p>{gemini ? t("gemini") : voice ? t("privacy") : t("unsupported")}</p>
        {!phase && <form onSubmit={e => { e.preventDefault(); if(!busy) void ask(draft); }}>
          <input type="text" dir="auto" maxLength={500} autoComplete="off" aria-label={t("input")} placeholder={t("input")} value={draft} onChange={e => setDraft(e.target.value)} readOnly={busy}/>
          <button type="submit" disabled={!draft.trim() || busy} aria-label={t("send")}><Icon name="send"/></button>
        </form>}
      </footer>
    </div>
  </dialog>;
}
