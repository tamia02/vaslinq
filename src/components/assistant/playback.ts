import { topics } from "./knowledge";
import { BUSINESS } from "../../lib/site";

// Some devices offer Indian English speech but no native Hindi voice.
// Keep the Hindi screen text intact and give the speaker a Roman Hindi version.
const spoken: Record<keyof typeof topics, string> = {
  about: "Vaslix Kanpur ka online studio hai. Hum websites, custom software aur AI assistants banaate hain. Aap kya banwaana chaahte hain?",
  services: "Hum website, online store, software, chat aur voice agents banaate hain. WhatsApp, calendar aur C R M ko bhi jod sakte hain.",
  founder: "Tasmiya Siddiqui Vaslix ki founder aur AI strategist hain.",
  location: "Hum Kanpur, Uttar Pradesh mein hain. Saari meetings online hoti hain.",
  registration: "Vaslix ka Udyam registration number hai " + BUSINESS.udyamRegistration,
  website: "Hum mobile friendly websites, online stores aur three D pages banaate hain. Aapko enquiries chaahiye ya online orders bhi?",
  software: "Hum custom web apps, dashboards, marketplaces aur subscription software banaate hain.",
  agents: "Hamaare AI agents WhatsApp, website aur calls par sawaalon ke jawaab aur booking mein madad karte hain.",
  automation: "Nayi enquiry ko C R M mein daalna aur follow up reminders lagaana automate ho sakta hai.",
  work: "Hamaare projects mein Ghar Leads, Volvoro, Mother India Convent aur Aandré Amelie shaamil hain.",
  pricing: "Keemat features, integration aur support par depend karti hai. Pehli call free hai. Phir hum aapko proposal bhejte hain.",
  time: "Ek chhote AI agent mein kuch hafte lag sakte hain. Kaam samajh kar hum timeline bataate hain.",
  book: "Team se free call ke liye neeche link par time select karke confirm karein.",
  contact: "Aap hamaari team se email ya WhatsApp par baat kar sakte hain. Details screen par hain.",
  tools: "Hamaare free tools se resume, invoice aur content bana sakte hain aur S E O check kar sakte hain.",
  news: "AI Updates mein nayi khabar aur original source ka link milega.",
  languages: "Hum Hindi, English, Hinglish, Arabic aur regional languages ke liye agents banaate hain. Bolne se pehle upar language chunein.",
  process: "Pehle aapki zaroorat samajhte hain. Phir design, development, testing aur launch karte hain."
};

export function speechLine({text, locale}: {text:string; locale:string}) {
  const voices = window.speechSynthesis.getVoices();
  const find = (code: string) => voices.find(v => v.lang.toLowerCase() === code.toLowerCase())
    || voices.find(v => v.lang.split(/[-_]/)[0] === code.split("-")[0]);
  let voice = find(locale);
  if (!voice && voices.length && locale === "hi-IN") {
    voice = find("en-IN");
    const key = (Object.keys(topics) as (keyof typeof topics)[]).find(k => topics[k].answers.hi === text);
    if (key) text = spoken[key];
    else if (text.includes(" — ")) text = text.split(" — ")[0] + ". Is project ki details screen par hain.";
    else if (text.startsWith("ऑर्डर")) text = "Orders ke liye online store sahi rahega. Kya aap ek example dekhna chaahenge?";
    else if (text.startsWith("तब")) text = "Service page aur ek chhote enquiry form se shuru kar sakte hain.";
    else if (text.startsWith("खुशी")) text = "Khushi hui. Aur kuch jaanna chaahenge?";
    else if (text.startsWith("इसका पक्का")) text = "Iska pakka jawaab hamaare paas nahi hai. Aap services, projects ya bookings ke baare mein pooch sakte hain.";
    else return;
  }
  if (voices.length && !voice) return;
  const line = new SpeechSynthesisUtterance(text);
  line.lang = voice?.lang || locale;
  if (voice) line.voice = voice;
  return line;
}
