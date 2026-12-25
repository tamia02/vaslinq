import { BUSINESS } from "../../lib/site";
import { CALENDLY } from "../lux/links";

export const nativeLanguages = {
  en: ["English", "en-IN"], hi: ["हिन्दी", "hi-IN"], bn: ["বাংলা", "bn-IN"],
  ar: ["العربية", "ar-SA"], es: ["Español", "es-ES"], fr: ["Français", "fr-FR"],
} as const;
export type Language = keyof typeof nativeLanguages;
export function local(en: string, hi: string, bn: string, ar: string, es: string, fr: string) {
  return { en, hi, bn, ar, es, fr };
}

const { founder, email, phoneDisplay, udyamRegistration } = BUSINESS;
function topic(href: string, examples: string, answers: ReturnType<typeof local>) {
  return { href, examples, answers };
}

// Short examples train the in-browser intent matcher. Only the reviewed answer is returned.
export const topics = {
  about: topic("/about",
    "about vaslix|what is your name|your name|vaslix|तुम्हारा नाम|आपका नाम|वसलिक्स|वासलिक्स|वास्लिक्स|what is vaslix|who are you|your company|introduce yourself|what do you do|vaslix ke bare mein|kya karte ho|vaslix kya hai|क्या करते हो|के बारे में|आप कौन|कंपनी|तुम कौन|কি করেন|সম্পর্কে|من أنتم|عن الشركة|qué es vaslix|quiénes son|présentez vous|qui êtes vous",
    local(
      "Vaslix is an online studio based in Kanpur, India. We build websites, custom software and AI assistants that help teams handle enquiries, bookings and follow-ups. What would you like to build?",
      "Vaslix कानपुर का ऑनलाइन स्टूडियो है। हम वेबसाइट, कस्टम सॉफ़्टवेयर और AI असिस्टेंट बनाते हैं जो ग्राहकों के सवाल, बुकिंग और फ़ॉलो-अप संभाल सकें। आप क्या बनवाना चाहते हैं?",
      "Vaslix কানপুরের একটি অনলাইন স্টুডিও। আমরা ওয়েবসাইট, সফটওয়্যার এবং গ্রাহকের প্রশ্ন ও বুকিং সামলাতে এআই সহকারী তৈরি করি।",
      "Vaslix استوديو يعمل عبر الإنترنت من كانبور في الهند. نصمّم المواقع والبرمجيات ومساعدي الذكاء الاصطناعي للرد على العملاء وإدارة الحجوزات والمتابعة.",
      "Vaslix es un estudio en línea de Kanpur, India. Creamos sitios web, software a medida y asistentes de IA para consultas, reservas y seguimiento.",
      "Vaslix est un studio en ligne basé à Kanpur, en Inde. Nous créons des sites, des logiciels et des assistants IA pour les demandes, les réservations et les relances."
    )),
  founder: topic("/about",
    "founder|owner|ceo|who founded|who started|who owns|who runs|tasmiya|tasmia|malik|kisne banaya|founder kaun|फाउंडर|संस्थापक|मालिक|किसने|तस्मिया|প্রতিষ্ঠাতা|মালিক|المؤسس|مؤسس|أسس|fundador|fundadora|fundó|fondateur|fondatrice|fondé",
    local(
      founder + " founded Vaslix and leads its AI strategy. She starts with a question for each team. Where do you lose the most time?",
      "तस्मिया सिद्दीकी Vaslix की फ़ाउंडर और AI स्ट्रैटेजिस्ट हैं। वे पहले समझती हैं कि आपकी टीम का समय सबसे ज़्यादा कहाँ जाता है।",
      "তাসমিয়া সিদ্দিকী Vaslix-এর প্রতিষ্ঠাতা এবং এআই কৌশলবিদ।",
      "تسمية صديقي هي مؤسِّسة Vaslix والمسؤولة عن استراتيجية الذكاء الاصطناعي.",
      founder + " fundó Vaslix y dirige su estrategia de inteligencia artificial.",
      founder + " a fondé Vaslix et dirige sa stratégie en intelligence artificielle."
    )),
  services: topic("/work",
    "service|services|what can you build|what do you offer|what can you do|offerings|help my business|kya banate ho|kya kar sakte|kya kya karte ho|सर्विस|सेवाएं|सेवाएँ|क्या बनाते|क्या क्या करते हैं|क्या कर सकते|কী তৈরি করেন|সেবা|পরিষেবা|خدماتكم|خدمات|تقدمون|servicios|ofrecen|prestations|proposez",
    local(
      "We build websites and online stores, custom software, and chat or voice agents. We can also connect WhatsApp, calendars and your CRM. Which part of your business needs help?",
      "हम वेबसाइट, ऑनलाइन स्टोर, सॉफ़्टवेयर और चैट या वॉइस एजेंट बनाते हैं। WhatsApp, कैलेंडर और CRM को भी जोड़ सकते हैं। आपको किस काम में मदद चाहिए?",
      "আমরা ওয়েবসাইট, অনলাইন স্টোর, সফটওয়্যার, চ্যাট ও ভয়েস এজেন্ট তৈরি করি। WhatsApp, ক্যালেন্ডার ও CRM সংযুক্ত করি।",
      "نبني مواقع ومتاجر وبرمجيات ومساعدين للمحادثات والمكالمات، ونربط واتساب بالتقويم ونظام إدارة العملاء.",
      "Creamos sitios, tiendas, software y asistentes de chat o voz. También conectamos WhatsApp, calendarios y CRM.",
      "Nous créons des sites, des boutiques, des logiciels et des assistants vocaux ou de chat. Nous relions aussi WhatsApp, votre calendrier et votre CRM."
    )),
  location: topic("/website-design-kanpur",
    "location|address|office|where are you|where is vaslix|where based|visit|in kanpur|india|worldwide|online only|kahan|kaha se|pata|कहाँ|कहां|पता|ऑफिस|कानपुर|शहर|কোথায়|ঠিকানা|أين|عنوان|مكتب|dónde|oficina|ubicación|où|adresse|bureau",
    local(
      "We’re based in Kanpur, Uttar Pradesh, India. All meetings and projects are online, including for clients outside India. We don’t have a walk-in office.",
      "हम कानपुर, उत्तर प्रदेश में हैं। भारत और दूसरे देशों के ग्राहकों के साथ काम और मीटिंग ऑनलाइन होती हैं। मिलने के लिए कोई वॉक-इन ऑफिस नहीं है।",
      "আমরা কানপুর, উত্তরপ্রদেশ থেকে ভারত ও বিদেশের গ্রাহকদের সঙ্গে অনলাইনে কাজ করি। সরাসরি দেখা করার অফিস নেই।",
      "مقرنا في كانبور، أتر برديش، الهند. نعمل مع العملاء حول العالم عبر الإنترنت فقط ولا نستقبل زيارات مكتبية.",
      "Estamos en Kanpur, Uttar Pradesh, India. Atendemos a clientes de todo el mundo exclusivamente en línea.",
      "Nous sommes à Kanpur, dans l’Uttar Pradesh, en Inde. Nous travaillons exclusivement en ligne avec des clients du monde entier."
    )),
  registration: topic("/about",
    "msme|udyam|registered|registration|certified|रजिस्ट्रेशन|उद्यम|पंजीकरण|নিবন্ধন|تسجيل|registro|immatriculation",
    local("Vaslix’s MSME registration is ", "Vaslix का उद्यम रजिस्ट्रेशन नंबर है ", "Vaslix-এর নিবন্ধন নম্বর ", "رقم تسجيل Vaslix هو ", "El registro de Vaslix es ", "Le numéro d’immatriculation de Vaslix est ")),
  website: topic("/software",
    "website|websites|web designer|web design|website designer|web development|landing page|site design|online store|orders|online orders|shop|ecommerce|e commerce|storefront|seo|3d|site banwani|website banani hai|वेबसाइट|वेब डिजाइन|ऑनलाइन स्टोर|दुकान|ওয়েবসাইট|দোকান|موقع|متجر|sitio web|página web|tienda|site web|site internet|boutique",
    local(
      "We design mobile-friendly business sites, online stores and interactive 3D pages. A service site can take enquiries. A store adds product pages and checkout. Do you want enquiries or online orders?",
      "हम मोबाइल पर अच्छी दिखने वाली वेबसाइट, ऑनलाइन स्टोर और 3D पेज बनाते हैं। आपको ग्राहकों की पूछताछ चाहिए या वेबसाइट पर ऑर्डर और पेमेंट भी लेने हैं?",
      "আমরা মোবাইলের উপযোগী সাইট, অনলাইন দোকান ও থ্রিডি পেজ বানাই। আপনি কি শুধু প্রশ্ন নিতে চান, নাকি অর্ডারও?",
      "نبني مواقع مناسبة للهاتف ومتاجر وصفحات تفاعلية ثلاثية الأبعاد. هل تريد استقبال استفسارات أم طلبات شراء أيضاً؟",
      "Diseñamos sitios para móviles, tiendas y páginas 3D. ¿Quieres recibir consultas o vender productos con pago en línea?",
      "Nous réalisons des sites adaptés au mobile, des boutiques et des pages 3D. Souhaitez-vous recevoir des demandes ou vendre en ligne ?"
    )),
  software: topic("/software",
    "software|app development|web app|application|dashboard|saas|portal|custom development|marketplace|login|सॉफ्टवेयर|सॉफ़्टवेयर|ऐप|पोर्टल|সফটওয়্যার|অ্যাপ|برمجيات|برنامج|تطبيق|aplicación|plataforma|logiciel|tableau de bord",
    local(
      "We build custom web applications, SaaS products, dashboards and marketplaces. For example, launchOS combines user accounts, a project dashboard and credit-based subscriptions.",
      "हम कस्टम वेब ऐप, SaaS, डैशबोर्ड और मार्केटप्लेस बनाते हैं। जैसे launchOS में यूज़र अकाउंट, प्रोजेक्ट डैशबोर्ड और क्रेडिट पर आधारित सब्सक्रिप्शन हैं।",
      "আমরা ওয়েব অ্যাপ, সাবস্ক্রিপশন সফটওয়্যার, ড্যাশবোর্ড ও মার্কেটপ্লেস তৈরি করি।",
      "نطوّر تطبيقات الويب ومنصات الاشتراك ولوحات التحكم والأسواق الرقمية حسب احتياجاتك.",
      "Desarrollamos aplicaciones web a medida, productos SaaS, paneles y mercados digitales.",
      "Nous développons des applications web, des produits SaaS, des tableaux de bord et des places de marché."
    )),
  agents: topic("/ai-agents",
    "ai|ai agents|voice|calls|phone agent|call bot|chatbot|chatbots|chat bot|whatsapp bot|whatsapp|assistant|chat|booking agent|school|clinic|real estate|एआई|चैटबॉट|चैट बॉट|एजेंट|वॉइस|व्हाट्सएप|वाट्सऐप|स्कूल|क्लिनिक|চ্যাটবট|ভয়েস|مساعد|المكالمات|صوتي|واتساب|agente|voz|asistente|vocal|agents",
    local(
      "We build assistants for websites, WhatsApp and calls. They can answer routine questions, check appointment slots and hand complex requests to staff. For a property enquiry, an agent could collect the budget and arrange a site visit.",
      "हम वेबसाइट, WhatsApp और कॉल के लिए AI एजेंट बनाते हैं। ये सवालों के जवाब, बुकिंग और ज़रूरत पर टीम को बातचीत सौंपने में मदद करते हैं। जैसे कोई प्रॉपर्टी पूछे, तो बजट समझकर साइट विज़िट तय कर सकते हैं।",
      "ওয়েবসাইট, WhatsApp ও কলের জন্য আমাদের এআই সহকারী প্রশ্নের উত্তর দিতে, বুকিং নিতে ও প্রয়োজনে কর্মীদের জানাতে পারে।",
      "نبني مساعدين للمواقع وواتساب والمكالمات للإجابة عن الأسئلة وحجز المواعيد وتحويل الطلبات المعقدة إلى فريقك.",
      "Creamos asistentes para sitios, WhatsApp y llamadas. Pueden resolver dudas, reservar citas y pasar casos complejos a tu equipo.",
      "Nos assistants pour le web, WhatsApp et les appels répondent aux questions, prennent des rendez-vous et transmettent les cas complexes à votre équipe."
    )),
  automation: topic("/automation",
    "automation|automate|follow up|followup|crm|integration|integrate|connect|workflow|new leads|enquiries|inquiries|manual work|ऑटोमेशन|ऑटोमेट|फॉलो अप|लीड|जोड़|অটোমেশন|স্বয়ংক্রিয়|أتمتة|ربط|متابعة|automatización|automatizar|seguimiento|automatisation|automatiser|relance",
    local(
      "A new enquiry can create a CRM record, assign a teammate and schedule a reminder. We can connect WhatsApp, email and calendars after checking what your tools allow.",
      "नई पूछताछ आते ही CRM में एंट्री, टीम को काम और फ़ॉलो-अप रिमाइंडर अपने आप लग सकते हैं। पहले हम देखते हैं कि आपके टूल्स WhatsApp, ईमेल और कैलेंडर से कैसे जुड़ेंगे।",
      "নতুন প্রশ্ন এলে CRM-এ তথ্য রাখা, কর্মীকে কাজ দেওয়া এবং রিমাইন্ডার দেওয়া যায়।",
      "يمكن تسجيل الاستفسار في نظام العملاء وإسناده لموظف وجدولة تذكير. نتحقق من توافق أدواتك أولاً.",
      "Una consulta puede crear una ficha en el CRM, asignar una persona y programar un recordatorio. Primero comprobamos tus integraciones.",
      "Une demande peut créer une fiche CRM, désigner un responsable et planifier une relance. Nous vérifions d’abord vos intégrations."
    )),
  work: topic("/work",
    "work examples|portfolio|clients|client|projects|examples|show me|previous work|sample|demo|your work|brands|kis kis|kaam dikhao|काम दिखाओ|क्लाइंट|पोर्टफोलियो|उदाहरण|प्रोजेक्ट्स|डेमो|ক্লায়েন্ট|উদাহরণ|أعمالكم|عملاء|أمثلة|clientes|ejemplos|proyectos|réalisations|exemples|projets",
    local(
      "Our portfolio includes GharLeads for real estate, Volvoro for travel, Mother India Convent for education and Aandré Amelie for skincare. Ask about a project by name or explore the full portfolio.",
      "हमारे काम में रियल एस्टेट के लिए GharLeads, ट्रैवल के लिए Volvoro, स्कूल के लिए Mother India Convent और स्किनकेयर के लिए Aandré Amelie शामिल हैं। किसी प्रोजेक्ट का नाम पूछिए।",
      "আমাদের কাজের মধ্যে আছে GharLeads, Volvoro, Mother India Convent ও Aandré Amelie।",
      "تشمل أعمالنا GharLeads للعقارات وVolvoro للسفر وMother India Convent للتعليم وAandré Amelie للعناية بالبشرة.",
      "Nuestros proyectos incluyen GharLeads, Volvoro, Mother India Convent y Aandré Amelie.",
      "Nos réalisations incluent GharLeads, Volvoro, Mother India Convent et Aandré Amelie."
    )),
  pricing: topic("/contact",
    "price|prices|pricing|cost|costs|how much|budget|quote|quotation|charge|charges|fee|fees|rate|package|free website|kitna|kitne|kitni|kharja|kharcha|paisa|lagat|daam|कितना|कितनी|कितने पैसे|खर्च|कीमत|क़ीमत|दाम|चार्ज|लागत|प्राइस|बजट|দাম|খরচ|কত টাকা|تكلفة|السعر|كم يكلف|precio|cuánto cuesta|presupuesto|prix|combien|coût|tarif|devis",
    local(
      "Pricing depends on the features, integrations and support you need. After a free discovery call, we send a proposal with the price, timeline and deliverables. What’s the main task you want customers to complete?",
      "कीमत फीचर्स, इंटीग्रेशन और सपोर्ट पर निर्भर है। पहली कॉल मुफ़्त है। उसके बाद हम खर्च, समय और काम की जानकारी लिखकर देते हैं। आपके ग्राहक को सबसे पहले क्या करना चाहिए?",
      "দাম নির্ভর করে ফিচার, সংযোগ ও সহায়তার ওপর। প্রথম আলোচনা বিনামূল্যে। এরপর কাজ, দাম ও সময় লিখিতভাবে জানাই।",
      "يعتمد السعر على الميزات والتكاملات والدعم. بعد مكالمة أولى مجانية نرسل عرضاً يوضح السعر والمدة وما سنسلّمه.",
      "El precio depende de las funciones, integraciones y soporte. Tras una primera llamada gratuita, enviamos una propuesta con precio, plazos y entregables.",
      "Le prix dépend des fonctions, intégrations et besoins de support. Après un premier appel gratuit, nous envoyons un devis avec le calendrier et les livrables."
    )),
  time: topic("/contact",
    "timeline|timing|delivery time|how long|how soon|days|weeks|duration|when can|time lagega|kitne din|samay|waqt|दिन|समय|टाइम|वक्त|हफ्ते|कब तक|সপ্তাহ|কতদিন|সময়|الوقت|مدة|يستغرق|cuánto tarda|plazo|tiempo|délai|combien de temps|durée",
    local(
      "A small automation or AI agent can take a few weeks. Larger projects depend on integrations and review stages. We agree on a timeline after discussing your scope.",
      "छोटे ऑटोमेशन या AI एजेंट में कुछ हफ़्ते लग सकते हैं। बड़े प्रोजेक्ट का समय फीचर और इंटीग्रेशन पर निर्भर है। काम समझकर हम टाइमलाइन तय करते हैं।",
      "ছোট অটোমেশন বা এআই সহকারী তৈরিতে কয়েক সপ্তাহ লাগতে পারে। বড় কাজের সময় আলোচনা করে ঠিক করি।",
      "قد يستغرق مشروع أتمتة صغير بضعة أسابيع. نتفق على المدة بعد فهم متطلبات المشروع.",
      "Una automatización pequeña puede llevar unas semanas. Acordamos el plazo según el alcance del proyecto.",
      "Une petite automatisation peut prendre quelques semaines. Nous fixons le délai selon le périmètre du projet."
    )),
  book: topic(CALENDLY,
    "कॉल करनी|कॉल करो|कॉल करना|book a call|book call|schedule|discovery call|appointment|consultation|meeting|book a demo|get started|start a project|call book|call karni|कॉल बुक|मीटिंग|अपॉइंटमेंट|बुक करना|মিটিং|বুকিং|موعد|حجز|reserva|reunión|rendez vous|réserver",
    local(
      "Pick a time for a free discovery call with the team using the booking link. The booking is complete only after you confirm it there.",
      "टीम से मुफ़्त बातचीत के लिए नीचे दिए लिंक पर समय चुनें। बुकिंग तभी होगी जब आप वहाँ उसे कन्फर्म करेंगे।",
      "বিনামূল্যে আলোচনার জন্য লিঙ্কে সময় বেছে নিয়ে নিশ্চিত করুন।",
      "اختر موعداً لمكالمة مجانية مع الفريق وأكّد حجزك عبر الرابط.",
      "Elige y confirma una hora en el enlace para una primera llamada gratuita.",
      "Choisissez un créneau et confirmez votre premier appel gratuit via le lien."
    )),
  contact: topic("/contact",
    "contact|how to contact|get in touch|human|person|real person|email|mail|phone number|whatsapp number|contact details|speak to team|talk to founder|number|sampark|baat karni|नंबर|सम्पर्क|संपर्क|ईमेल|मेल|इंसान|टीम से|बात करनी|যোগাযোগ|নম্বর|البريد|تواصل|رقم|اتصال|contacto|correo|teléfono|contacter|téléphone|joindre",
    local("You can email the team or reach us on WhatsApp.", "ईमेल या WhatsApp पर हमारी टीम से बात कर सकते हैं।", "ইমেল বা WhatsApp-এ যোগাযোগ করুন।", "تواصل معنا بالبريد الإلكتروني أو واتساب.", "Puedes escribirnos por correo o WhatsApp.", "Contactez-nous par e-mail ou WhatsApp.")),
  tools: topic("/tools",
    "free tools|tools|resume|cv|invoice|thumbnail|seo checker|job keywords|टूल|रिज्यूमे|रिज़्यूमे|बायोडाटा|इनवॉइस|টুল|রিজিউম|أدوات|سيرة|herramientas|factura|outils|facture",
    local(
      "Try our free résumé builder, SEO checker, invoice generator and content tools. Some AI features have usage limits.",
      "हमारे मुफ़्त टूल से रिज़्यूमे, इनवॉइस और कंटेंट बना सकते हैं और SEO जाँच सकते हैं। कुछ AI फीचर्स की सीमा हो सकती है।",
      "রিজিউম, ইনভয়েস ও SEO পরীক্ষার জন্য আমাদের বিনামূল্যের টুল দেখুন।",
      "جرّب أدوات السيرة الذاتية والفواتير وفحص المواقع. قد توجد حدود لبعض الميزات.",
      "Prueba las herramientas gratuitas para CV, facturas y SEO. Algunas funciones tienen límites.",
      "Essayez nos outils gratuits pour les CV, les factures et le SEO. Certaines fonctions ont des limites."
    )),
  news: topic("/ai-updates",
    "news|ai updates|latest ai|latest update|new models|anthropic|gemini|chatgpt|openai|claude|न्यूज़|खबर|अपडेट|খবর|أخبار|noticias|actualités",
    local("Our AI Updates page explains new releases, who can use them and what to check before adopting them. Each brief links to the original source.", "AI Updates में नई घोषणाएँ, किसे सुविधा मिली और क्या जाँचें, सब मूल स्रोत के साथ बताया जाता है।", "AI Updates-এ মূল সূত্রসহ নতুন ঘোষণার ব্যাখ্যা পাবেন।", "ستجد آخر أخبار الذكاء الاصطناعي مع روابط المصادر الأصلية.", "Lee las novedades de IA con enlaces a las fuentes originales.", "Lisez les actualités IA avec les liens vers les sources originales.")),
  languages: topic("/ai-agents",
    "language|languages|hindi|english|multilingual|hinglish|भाषा|भाषाओं|हिंदी|अंग्रेजी|ভাষা|لغات|اللغات|idiomas|langues",
    local("We build agents for Hindi, English, Hinglish, Arabic and regional languages. For this chat, choose a language above before speaking. Voice support depends on your browser and device.",
      "हम हिंदी, अंग्रेज़ी, हिंग्लिश, अरबी और क्षेत्रीय भाषाओं के लिए एजेंट बनाते हैं। यहाँ बोलने से पहले ऊपर भाषा चुनें। आवाज़ का सपोर्ट आपके फ़ोन और ब्राउज़र पर निर्भर है।",
      "কথা বলার আগে উপরে ভাষা বেছে নিন। ভয়েসের সুবিধা আপনার ডিভাইসের ওপর নির্ভর করে।",
      "اختر لغة المحادثة قبل التحدث. يعتمد دعم الصوت على جهازك ومتصفحك.",
      "Elige el idioma antes de hablar. La voz depende de tu navegador y dispositivo.",
      "Choisissez la langue avant de parler. La voix dépend du navigateur et de votre appareil.")),
  process: topic("/insights",
    "process|how do you work|how it works|how does it work|blog|guide|insights|steps|kaise|कैसे|प्रक्रिया|ब्लॉग|কীভাবে|كيف|proceso|cómo trabajan|processus|étapes",
    local("First we map the customer’s steps with your team. Then we design, build, test and launch. Our guides explain how to plan a project.", "पहले हम आपकी टीम के साथ ग्राहक का अनुभव समझते हैं। फिर डिज़ाइन, डेवलपमेंट, टेस्टिंग और लॉन्च करते हैं। गाइड में इसकी तैयारी पढ़ सकते हैं।", "আমরা প্রথমে কাজ বুঝি, তারপর ডিজাইন, তৈরি, পরীক্ষা ও লঞ্চ করি।", "نفهم رحلة العميل ثم نصمم ونبني ونختبر ونطلق المشروع.", "Estudiamos el recorrido del cliente, diseñamos, construimos, probamos y lanzamos.", "Nous étudions le parcours client, puis nous concevons, développons, testons et lançons le projet.")),
};

for (const code of Object.keys(nativeLanguages) as Language[]) {
  topics.registration.answers[code] += udyamRegistration;
  topics.contact.answers[code] += " " + email + " · " + phoneDisplay;
}
