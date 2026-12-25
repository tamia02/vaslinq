import type { Metadata } from "next";
import LegalPage from "@/components/lux/LegalPage";
import { SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "How Vaslix handles website enquiries, contact information, third-party services and privacy requests.",
  alternates: { canonical: `${SITE_URL}/privacy-policy` },
};

export default function PrivacyPolicy() {
  return <LegalPage title="Privacy Policy" updated="2026-12-18" intro="This policy explains how Vaslix handles information when you visit this website, enquire about our services or book a discovery call. It covers this website; client projects may have additional privacy terms in their agreements." sections={[
    { title: "Ask Vaslix and voice chat", text: "In Gemini AI mode, Google processes your messages, recent conversation context and, when you start a voice call, your microphone audio. You hear an AI-generated voice. Our server relays text and sets up the call. Live audio travels between your browser and Google. Google handles this information under its API data terms. Vaslix does not keep call recordings or a transcript database. Closing the chat clears the conversation from the page. Basic answers use local matching. Your device may use online speech services for basic voice chat and read-aloud, and may download translation packs. Avoid sharing sensitive details. End the call or close the chat to stop the microphone." },
    { title: "Information we handle", text: "When you contact us, you may provide your name, email, company, phone number and project details. Our contact form prepares a message in WhatsApp or your email app; it does not automatically submit that message to a website database. Hosting and communication providers may also process technical information, such as IP addresses, browser details and access logs, to deliver and secure their services." },
    { title: "Why we use your information", text: "We use enquiry details to answer questions, arrange calls, prepare proposals and manage the services you request. We do not sell your personal information or use a project enquiry as permission for unrelated marketing." },
    { title: "Third-party services", text: "WhatsApp, your email provider and Calendly process information when you choose to contact us or book through them. This website also loads Google Fonts and is served by hosting providers, which may receive technical request information. Those providers handle data under their own privacy policies and may process it outside India." },
    { title: "AI email updates", text: "If you choose to request AI email updates, the newsletter form opens your email app with a subscription request. It does not automatically add you to a mailing list. When you send the request, we use your email and consent record to manage your request and send occasional AI updates. You can unsubscribe or withdraw consent by replying to an update or emailing us; we may keep a minimal suppression record to respect your choice." },
    { title: "Browser storage", text: "The website uses session storage to remember whether you have seen its introductory animation during your visit. The current website does not include advertising pixels or analytics tracking scripts. External services you open may use their own cookies and storage." },
    { title: "Retention and security", text: "We keep enquiry and project communications only for as long as reasonably needed for the enquiry, service delivery, records or applicable legal obligations. We take reasonable steps to protect information, but no online service can guarantee complete security. Please do not send passwords, payment credentials or unnecessary sensitive information through the enquiry form." },
    { title: "Your choices and privacy requests", text: "You can ask to access, correct or delete the personal information you have shared with us, withdraw consent for future processing, or raise a privacy concern by contacting Tasmiya Siddiqui at the email below. We may need to confirm your identity and may retain records where legally required. We will explain any limits that apply; applicable statutory rights and complaint routes remain available to you." },
    { title: "Children and changes", text: "Our services and enquiry tools are intended for business customers, not children. If a child has shared information with us, a parent or guardian can contact us to request its removal. We will update this page and its date when our website practices change." },
  ]} />;
}
