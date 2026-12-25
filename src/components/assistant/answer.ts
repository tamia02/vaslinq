import { local, topics, type Language } from "./knowledge";
import { FEATURED } from "../lux/work";

export const prompts = [
  local("What do you build?", "क्या बनाते हैं?", "কী তৈরি করেন?", "ما خدماتكم؟", "¿Qué servicios ofrecen?", "Que proposez-vous ?"),
  local("How much does it cost?", "कितना खर्च आएगा?", "খরচ কত?", "كم يكلف؟", "¿Cuánto cuesta?", "Quel est le prix ?"),
  local("Show me your work", "काम दिखाओ", "কাজের উদাহরণ", "أمثلة على أعمالكم", "Ver proyectos", "Voir vos projets"),
];
const fallback = local(
  "I’m not sure about that. I can explain Vaslix services, show projects or help you book a call. For a specific request, ask our team.",
  "इसका पक्का जवाब मेरे पास नहीं है। आप Vaslix की सेवाओं, प्रोजेक्ट या बुकिंग के बारे में पूछ सकते हैं। बाकी सवाल हमारी टीम से पूछें।",
  "আমি নিশ্চিত নই। কাজ, খরচ বা বুকিং নিয়ে প্রশ্ন করুন অথবা আমাদের দলের সঙ্গে কথা বলুন।",
  "لست متأكداً. اسأل عن خدماتنا أو المشاريع أو حجز موعد، أو تواصل مع فريقنا.",
  "No tengo esa información. Pregúntame por servicios, proyectos o reservas, o habla con el equipo.",
  "Je n’ai pas cette information. Posez une question sur nos services, projets ou rendez-vous, ou contactez notre équipe."
);
const thanks = local("You’re welcome! Is there anything else about Vaslix you’d like to know?", "खुशी हुई! Vaslix के बारे में और कुछ जानना चाहेंगे?", "স্বাগতম। আর কিছু জানতে চান?", "على الرحب والسعة. أي سؤال آخر؟", "¡De nada! ¿Alguna otra pregunta?", "Avec plaisir ! Une autre question ?");
const projectNotes: Record<string, string> = {
  gharleads: "रियल एस्टेट के लिए लीड, WhatsApp AI, वॉइस एजेंट और CRM एक साथ।",
  "volvoro-travel": "ग्रुप ट्रिप, निजी यात्रा की पूछताछ और नक्शे वाली ट्रैवल वेबसाइट।",
  onlinesallutions: "डिजिटल सेवाओं और सब्सक्रिप्शन का मार्केटप्लेस।",
  "mother-india-convent": "स्कूल की वेबसाइट का प्रोजेक्ट।",
  launchos: "फाउंडर्स के लिए AI प्लेटफ़ॉर्म जिसमें अकाउंट, डैशबोर्ड और सब्सक्रिप्शन हैं।",
  "pool-softwarehub": "सॉफ़्टवेयर सब्सक्रिप्शन का मार्केटप्लेस और रीसेलर पोर्टल।",
  aandreamelie: "स्किनकेयर स्टोर जिसमें ज़रूरत के हिसाब से प्रोडक्ट, विशलिस्ट और चेकआउट हैं।",
  kusho: "स्लीप और कम्फर्ट प्रोडक्ट का स्टोर जिसमें विकल्पों की तुलना कर सकते हैं।",
  "aarc-bookkeeping": "अमेरिकी बुककीपिंग फ़र्म की सेवाओं और कंसल्टेशन बुकिंग की वेबसाइट।",
};

export function detect(text: string, selected: Language): Language {
  // A courtesy greeting alone shouldn't change the language of a longer reply.
  text = text.replace(/^namaste\b[\s,!.-]+(?=\S)/i,"");
  if (/[\u0900-\u097f]/.test(text) || /\b(kaun|kya|kitn[iae]|kaise|kaisa|kab|hai|hain|chahiye|mujhe|banwana|banwani|batao|aap|kahan|kaha|namaste|lagega)\b/i.test(text)) return "hi";
  if (/[\u0980-\u09ff]/.test(text)) return "bn";
  if (/[\u0600-\u06ff]/.test(text)) return "ar";
  if (/[¿¡]|\b(hola|cuánto|precio|servicios|gracias|fundador|sitio|quién)\b/i.test(text)) return "es";
  if (/\b(bonjour|merci|quels|combien|prix|votre|vous|fondateur|comment)\b/i.test(text)) return "fr";
  if (/\b(what|where|who|how|can you|do you|i need|tell me|english)\b/i.test(text)) return "en";
  return selected;
}

function words(s: string) {
  return s.toLowerCase().normalize("NFC").replace(/[أإآ]/g,"ا").replace(/\u093c/g,"")
    .replace(/[^\p{L}\p{N}\p{M}]+/gu, " ").trim().split(/\s+/).filter(Boolean);
}
type Topic = keyof typeof topics;
export type Answer = { text: string; href?: string; topic?: Topic };

// A small nearest-neighbour classifier. Rare words distinguish overlapping
// examples, e.g. "voice agent" vs "book a call". Train once when chat opens.
const samples = Object.entries(topics).flatMap(([id, item]) =>
  item.examples.split("|").map(sample => ({ id: id as Topic, tokens: words(sample) }))
);
const freq = new Map<string, number>();
for (const { tokens } of samples) {
  for (const token of new Set(tokens)) freq.set(token, (freq.get(token) || 0) + 1);
}
const weight = (token: string) => Math.log(1 + samples.length / (freq.get(token) || 1));
const priorities: Partial<Record<Topic, number>> = {
  time: 1.95, pricing: 1.85, book: 1.8, founder: 1.7, contact: 1.5, languages: 1.7,
  tools: 1.45, news: 1.45, location: 0.94, about: 0.72, process: 0.68,
};
function classify(input: string[]) {
  const query = new Set(input);
  let best = 0, match: Topic | undefined;
  for (const { id, tokens } of samples) {
    if (tokens.length > query.size) continue;
    const overlap = tokens.reduce((sum, token) => sum + (query.has(token) ? weight(token) : 0), 0);
    const total = tokens.reduce((sum, token) => sum + weight(token), 0);
    if (overlap < total * .73) continue;
    const score = overlap / Math.sqrt(total) * (priorities[id] || 1);
    if (score > best) { match = id; best = score; }
  }
  return match;
}

export function answer(input: string, lang: Language, previous?: Topic): Answer {
  const tokens = words(input);
  const text = tokens.join(" ");
  if (/^(hi|hello|hey|namaste|नमस्ते|हेलो|हैलो|हाय|নমস্কার|مرحبا|hola|bonjour)( vaslix)?$/.test(text))
    return { text: topics.about.answers[lang], topic: "about" };
  if (/^(thanks|thank you|thank you so much|धन्यवाद|शुक्रिया|धন্যবাদ|شكرا|gracias|merci)$/.test(text))
    return { text: thanks[lang] };
  const compact = text.replaceAll(" ", "");
  const project = FEATURED.find(p => [p.slug, p.name.split(" ")[0], p.name].some(alias => {
    const key = words(alias).join("");
    return key.length >= 4 && !["online", "software", "mother"].includes(key) && compact.includes(key);
  }));
  if (project) {
    const detail = lang === "en" ? project.blurb : lang === "hi" ? projectNotes[project.slug] : "";
    const intro = local("Explore this project in our portfolio.", "इस प्रोजेक्ट को पोर्टफोलियो में देखें।", "আমাদের পোর্টফোলিওতে প্রকল্পটি দেখুন।", "شاهد المشروع ضمن أعمالنا.", "Consulta este proyecto en nuestro portafolio.", "Découvrez ce projet dans notre portfolio.");
    return { text: project.name + " — " + (detail || intro[lang]), href: "/work", topic: "work" };
  }

  let id = classify(tokens);
  if (previous === "website" && /orders|online orders|ऑर्डर|पेमेंट|checkout/.test(text)) {
    return {topic:"website", href:"/software", text:lang === "hi"
      ? "ऑर्डर के लिए ऑनलाइन स्टोर सही रहेगा। इसमें प्रोडक्ट, कार्ट, पेमेंट और ऑर्डर की जानकारी जोड़ सकते हैं। क्या आप ऐसा कोई प्रोजेक्ट देखना चाहेंगे?"
      : "An online store can handle product selection, checkout and order details. Would you like to see an example?"};
  }
  if (previous === "website" && /^(enquiries|inquiries|just enquiries|पूछताछ|सिर्फ पूछताछ)$/.test(text)) {
    return {topic:"website",href:"/website-design-kanpur",text:lang === "hi"
      ? "तब आप सर्विस पेज, काम के उदाहरण और एक छोटे फ़ॉर्म से शुरुआत कर सकते हैं। फ़ॉर्म को WhatsApp से भी जोड़ सकते हैं।"
      : "Start with a service page, examples of your work and a short enquiry form. We can connect it to WhatsApp too."};
  }
  if (/^(more|tell me more|yes|और बताओ|और बताइए|haan|हाँ|details)$/.test(text) && previous) {
    id = previous === "about" ? "services" : previous === "pricing" || previous === "time" ? "book" : "work";
  }
  if (/\b(how long|how much time|kitn[ai] (din|time|samay))\b|समय|कितने दिन|कितना टाइम/.test(text)) id = "time";
  if (/\b(price|pricing|cost|charges|quote|kharcha|kitne paise)\b|खर्च|कीमत|पैसे/.test(text)) id = "pricing";
  if (/\b(contact|reach|call|email) (your |the )?(founder|team|tasmiya)\b/.test(text)) id = "contact";
  if (/\b(book (a )?(call|meeting)|schedule a call)\b/.test(text)) id = "book";
  if (!id) return { text: fallback[lang], href: "/contact" };
  const result = topics[id];
  return { text: result.answers[lang], href: result.href, topic: id };
}
