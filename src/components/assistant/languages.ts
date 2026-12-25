import { local, nativeLanguages } from "./knowledge";

export const copy = {
  thinking: local("Thinking…","जवाब तैयार हो रहा है…","ভাবছি…","أفكر…","Pensando…","Réflexion…"),
  reconnecting: local("Reconnecting…","फिर से जुड़ रहा है…","আবার সংযোগ হচ্ছে…","إعادة الاتصال…","Reconectando…","Reconnexion…"),
  plan: local("Create a PDF plan","PDF प्लान बनाएं","PDF পরিকল্পনা তৈরি করুন","إنشاء خطة PDF","Crear plan PDF","Créer un plan PDF"),
  download: local("Download PDF","PDF डाउनलोड करें","PDF ডাউনলোড করুন","تنزيل PDF","Descargar PDF","Télécharger le PDF"),
  building: local("Preparing your plan…","प्लान तैयार हो रहा है…","পরিকল্পনা তৈরি হচ্ছে…","جار إعداد الخطة…","Preparando el plan…","Préparation du plan…"),
  project: local("What would you like to build? Describe your project and I’ll draft a PDF plan.","क्या बनवाना चाहेंगे? अपना प्रोजेक्ट बताइए, मैं उसका PDF प्लान तैयार करूँगी।","কী তৈরি করতে চান?","ما المشروع الذي تريد بناءه؟","¿Qué proyecto quieres crear?","Quel projet souhaitez-vous créer ?"),
  retryPlan: local("Couldn’t create the plan. Please try again.","प्लान नहीं बन पाया। कृपया फिर कोशिश करें।","আবার চেষ্টা করুন।","حاول مرة أخرى.","Inténtalo de nuevo.","Veuillez réessayer."),
  basic: local("Basic answers","सामान्य जवाब","সাধারণ উত্তর","ردود أساسية","Respuestas básicas","Réponses simples"),
  busy: local("Too many requests. Please wait a minute.","अभी बहुत अनुरोध हैं। एक मिनट बाद कोशिश करें।","এক মিনিট পরে চেষ্টা করুন।","حاول بعد دقيقة.","Espera un minuto.","Réessayez dans une minute."),
  offline: local("Gemini is unavailable. Showing a basic answer.","Gemini उपलब्ध नहीं है। नीचे सामान्य जवाब है।","Gemini অনুপলব্ধ। সাধারণ উত্তর দেখানো হচ্ছে।","Gemini غير متاح حالياً.","Gemini no está disponible.","Gemini est indisponible."),
  gemini: local("AI voice. Google processes messages and call audio. Avoid private details.","यह AI की आवाज़ है। Google मैसेज और कॉल की आवाज़ प्रोसेस करता है। निजी जानकारी न दें।","এআই কণ্ঠ। Google বার্তা এবং কলের অডিও প্রসেস করে।","صوت اصطناعي. تعالج Google الرسائل وصوت المكالمة.","Voz de IA. Google procesa mensajes y audio. Evita datos privados.","Voix IA. Google traite les messages et l’audio. Évitez les données privées."),
  mute: local("Mute","माइक बंद","মাইক বন্ধ","كتم","Silenciar","Couper le micro"),
  unmute: local("Unmute","माइक खोलें","মাইক চালু","تشغيل","Activar","Activer"),
  muted: local("Muted","माइक बंद है","মাইক বন্ধ","مكتوم","En silencio","Micro coupé"),
  title: local("Ask Vaslix", "Vaslix से पूछें", "Vaslix-কে জিজ্ঞাসা করুন", "اسأل Vaslix", "Pregunta a Vaslix", "Demandez à Vaslix"),
  greeting: local("How can I help?", "क्या जानना चाहेंगे?", "কী জানতে চান?", "كيف أساعدك؟", "¿Cómo puedo ayudarte?", "Comment vous aider ?"),
  intro: local("Ask about our services, prices or projects.", "हमारी सेवाओं, कीमत और काम के बारे में पूछें।", "আমাদের কাজ, খরচ বা সেবা সম্পর্কে জিজ্ঞাসা করুন।", "اسأل عن خدماتنا وأسعارنا وأعمالنا.", "Pregunta por servicios, precios o proyectos.", "Services, tarifs, projets… Posez votre question."),
  start: local("Start voice chat", "आवाज़ में बात करें", "ভয়েস চ্যাট শুরু করুন", "ابدأ المحادثة الصوتية", "Hablar por voz", "Discussion vocale"),
  stop: local("End call", "कॉल बंद करें", "কল শেষ করুন", "إنهاء المكالمة", "Colgar", "Raccrocher"),
  input: local("Type your question…", "अपना सवाल लिखें…", "প্রশ্ন লিখুন…", "اكتب سؤالك…", "Escribe tu pregunta…", "Votre question…"),
  listening: local("Listening…", "सुन रही हूँ…", "শুনছি…", "أستمع…", "Escuchando…", "J’écoute…"),
  speaking: local("Speaking…", "जवाब दे रही हूँ…", "বলছি…", "أتحدث…", "Hablando…", "Je parle…"),
  preparing: local("Connecting…", "जुड़ रहा है…", "সংযোগ হচ্ছে…", "جار الاتصال…", "Conectando…", "Connexion…"),
  unsupported: local("This browser doesn’t support voice chat. You can still type below.", "इस ब्राउज़र में वॉइस चैट उपलब्ध नहीं है। नीचे सवाल लिखें।", "এই ব্রাউজারে ভয়েস নেই। প্রশ্ন লিখুন।", "الصوت غير مدعوم هنا. اكتب سؤالك.", "Este navegador no admite voz. Puedes escribir.", "Ce navigateur ne prend pas en charge la voix. Écrivez votre question."),
  mic: local("Allow microphone access in your browser to talk, or type below.", "बात करने के लिए ब्राउज़र में माइक की अनुमति दें या नीचे लिखें।", "মাইক্রোফোনের অনুমতি দিন বা লিখুন।", "اسمح بالميكروفون أو اكتب سؤالك.", "Permite el micrófono o escribe.", "Autorisez le micro ou écrivez."),
  unavailable: local("Voice stopped. Check the language, microphone and connection, or type instead.", "कॉल रुक गई। भाषा, माइक और इंटरनेट जाँचें या सवाल लिखें।", "কল বন্ধ হয়েছে। মাইক দেখে আবার চেষ্টা করুন।", "توقفت المكالمة. تحقق من الميكروفون والاتصال.", "Comprueba el idioma, el micrófono y la conexión.", "Vérifiez la langue, le micro et la connexion."),
  silence: local("I didn’t hear anything. Tap to try again.", "आवाज़ नहीं आई। फिर से शुरू करें।", "শুনতে পাইনি। আবার শুরু করুন।", "لم أسمع شيئًا. حاول مجددًا.", "No oí nada. Inténtalo de nuevo.", "Je n’ai rien entendu. Réessayez."),
  privacy: local("Your browser may process voice online. Avoid private details.", "ब्राउज़र आवाज़ ऑनलाइन प्रोसेस कर सकता है। निजी जानकारी न बोलें।", "ব্রাউজার অনলাইনে কণ্ঠ প্রসেস করতে পারে। ব্যক্তিগত তথ্য দেবেন না।", "قد يعالج المتصفح صوتك عبر الإنترنت. تجنب المعلومات الخاصة.", "El navegador puede procesar tu voz en línea. Evita datos privados.", "Le navigateur peut traiter votre voix en ligne. Évitez les données privées."),
  link: local("View details", "और देखें", "বিস্তারিত", "التفاصيل", "Ver detalles", "Voir les détails"),
  book: local("Choose a time", "समय चुनें", "সময় বাছুন", "اختر موعداً", "Elegir hora", "Choisir un horaire"),
  send: local("Send", "भेजें", "পাঠান", "إرسال", "Enviar", "Envoyer"),
  close: local("Close", "बंद करें", "বন্ধ করুন", "إغلاق", "Cerrar", "Fermer"),
  interrupt: local("Interrupt", "बीच में बोलें", "থামান", "مقاطعة", "Interrumpir", "Interrompre"),
};

export const extra: Record<string, string> = {
  "mr-IN":"मराठी", "ta-IN":"தமிழ்", "te-IN":"తెలుగు", "gu-IN":"ગુજરાતી", "pa-IN":"ਪੰਜਾਬੀ", "kn-IN":"ಕನ್ನಡ", "ml-IN":"മലയാളം",
  "ur-PK":"اردو", "ne-NP":"नेपाली", "de-DE":"Deutsch", "it-IT":"Italiano", "pt-BR":"Português", "nl-NL":"Nederlands",
  "zh-CN":"中文", "ja-JP":"日本語", "ko-KR":"한국어", "ru-RU":"Русский", "vi-VN":"Tiếng Việt", "tr-TR":"Türkçe",
  "id-ID":"Bahasa Indonesia", "pl-PL":"Polski", "uk-UA":"Українська", "th-TH":"ไทย", "fa-IR":"فارسی", "he-IL":"עברית",
  "sv-SE":"Svenska", "da-DK":"Dansk", "fi-FI":"Suomi", "el-GR":"Ελληνικά", "ro-RO":"Română", "ms-MY":"Bahasa Melayu",
};

type Pair = {sourceLanguage: string; targetLanguage: string};
type Model = {translate(text: string): Promise<string>; destroy(): void};
type Translator = {availability(options: Pair): Promise<string>; create(options: Pair): Promise<Model>};
export type Bridge = {toEnglish: Model; fromEnglish: Model; destroy(): void};
function translator() { return (window as Window & { Translator?: Translator }).Translator; }

export async function extraLanguages() {
  const api = translator();
  if (!api) return [];
  const result = await Promise.all(Object.keys(extra).map(async locale => {
    const code = locale.split("-")[0];
    try {
      const ok = await Promise.all([api.availability({sourceLanguage:code,targetLanguage:"en"}), api.availability({sourceLanguage:"en",targetLanguage:code})]);
      return ok.includes("unavailable") ? "" : locale;
    } catch { return ""; }
  }));
  return result.filter(Boolean);
}

export async function loadBridge(locale: string): Promise<Bridge> {
  const code = locale.split("-")[0];
  const api = translator();
  if (!api || code in nativeLanguages) throw Error("Unsupported language");
  const [a,b] = await Promise.allSettled([
    api.create({sourceLanguage:code,targetLanguage:"en"}),
    api.create({sourceLanguage:"en",targetLanguage:code}),
  ]);
  if (a.status === "fulfilled" && b.status === "fulfilled") {
    return { toEnglish:a.value, fromEnglish:b.value, destroy(){ a.value.destroy(); b.value.destroy(); } };
  }
  if (a.status === "fulfilled") a.value.destroy();
  if (b.status === "fulfilled") b.value.destroy();
  throw Error("Could not load language");
}
