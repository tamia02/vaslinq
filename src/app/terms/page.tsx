import type { Metadata } from "next";
import LegalPage from "@/components/lux/LegalPage";
import { SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: "Terms & Conditions",
  description: "Terms for using the Vaslix website and enquiring about custom software, AI agents and automation services.",
  alternates: { canonical: `${SITE_URL}/terms` },
};

export default function Terms() {
  return <LegalPage title="Terms & Conditions" intro="These terms cover your use of the Vaslix website. Paid project work is governed by the proposal or service agreement accepted by both parties; visiting the website or sending an enquiry does not place an order." sections={[
    { title: "Using this website", text: "Use this website lawfully and provide accurate information when contacting us. Do not attempt unauthorised access, introduce malicious software, interfere with the website or misuse other people's information." },
    { title: "Proposals, payments and cancellations", text: "Scope, deliverables, fees, taxes, payment milestones and timelines are agreed in writing before paid work begins. Any cancellation or refund terms will be stated in that agreement and remain subject to applicable law. An enquiry or discovery call does not commit you to a paid service." },
    { title: "Project changes and responsibilities", text: "Clients are responsible for providing authorised materials, access and timely feedback. Changes to the agreed scope, third-party approvals or delayed inputs may affect cost and delivery dates; we will discuss these changes before proceeding." },
    { title: "Intellectual property", text: "Website branding and original content belong to their respective owners. Client names, trademarks and portfolio screenshots remain the property of those owners. Ownership or licensing of project code, designs and other deliverables is set out in the project agreement; viewing this website does not grant rights to reproduce its content." },
    { title: "AI outputs and third-party services", text: "AI outputs can be incomplete or incorrect and should be reviewed before business use. Third-party platforms, APIs and services have their own terms, fees and availability. We do not guarantee specific revenue, rankings, leads or other commercial outcomes from website examples or service descriptions." },
    { title: "Availability and responsibility", text: "We aim to keep website information accurate and available, but errors or interruptions can occur. Website content is general information rather than a binding offer. Nothing in these terms excludes rights or liabilities that cannot lawfully be excluded; responsibilities for paid services are addressed in the relevant agreement." },
    { title: "Governing law and concerns", text: "These website terms are governed by the laws of India, subject to any mandatory rights that apply to you. Please contact us first to discuss a concern. Any dispute will be handled by a court or forum with jurisdiction under applicable law." },
    { title: "Changes to these terms", text: "We may update these website terms by publishing a revised version with its date. Changes to an existing paid project require the process agreed in that project's contract." },
  ]} />;
}
