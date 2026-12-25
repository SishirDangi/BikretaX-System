import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, CircleHelp } from "lucide-react";

export const metadata: Metadata = {
  title: "FAQs",
  description: "Answers to common questions about BikretaX, multi-store workspaces, and plans.",
};

const questions = [
  { category: "ABOUT BIKRETAX", question: "What is BikretaX?", answer: "BikretaX is a business workspace for bringing products, stock, sales activity, locations, and people into one more connected view." },
  { category: "ABOUT BIKRETAX", question: "Who is BikretaX built for?", answer: "It is designed for businesses that want a clearer way to coordinate everyday operations, especially when more than one team or location is involved." },
  { category: "MULTI-LOCATION", question: "Can I manage more than one store?", answer: "Yes. BikretaX is built around a shared view of multiple locations, with room for each store to keep its own day-to-day context." },
  { category: "MULTI-LOCATION", question: "Does each business get its own workspace?", answer: "BikretaX is designed for separate tenant workspaces. The exact workspace and domain setup is planned around your business." },
  { category: "PLANS", question: "How much does BikretaX cost?", answer: "Plan pricing is tailored to your locations, team, and setup. Book a demo or contact us for a quote based on your needs." },
  { category: "PLANS", question: "Can I change my plan later?", answer: "Plans are designed to support different stages of growth. We can help you review the right setup as your business changes." },
  { category: "GETTING STARTED", question: "Can I see BikretaX before choosing a plan?", answer: "Of course. Book a guided demo and we’ll show you the platform with your business needs in mind." },
  { category: "GETTING STARTED", question: "How do I sign in to my workspace?", answer: "Use the Log in link and enter your BikretaX workspace name or tenant domain. Each tenant has its own workspace address." },
];

export default function FAQPage() {
  const categories = [...new Set(questions.map((item) => item.category))];
  return (
    <>
      <section className="faq-hero section-pad"><div className="page-shell faq-hero-layout"><div><span className="eyebrow"><span className="eyebrow-dot" /> HERE TO HELP</span><h1>Questions, meet<br /><em>clear answers.</em></h1><p>A few things people often want to know about BikretaX and getting started.</p></div><div className="faq-hero-bubble" aria-hidden="true"><CircleHelp size={49} strokeWidth={1.3} /><span>Good to ask.</span></div></div></section>
      <section className="section-pad section-white faq-content-section"><div className="page-shell faq-layout"><aside className="faq-sidebar"><span className="eyebrow">JUMP TO</span>{categories.map((category) => <a href={`#${category.toLowerCase().replaceAll(" ", "-")}`} key={category}>{category.toLowerCase()}</a>)}<div className="faq-side-card"><b>Still wondering?</b><p>We’re happy to talk through your setup and questions.</p><Link href="/contact">Get in touch <ArrowRight size={14} /></Link></div></aside><div className="faq-groups">{categories.map((category) => <section className="faq-group" id={category.toLowerCase().replaceAll(" ", "-")} key={category}><span className="eyebrow">{category}</span>{questions.filter((item) => item.category === category).map(({ question, answer }) => <details className="faq-item" key={question}><summary>{question}<span className="faq-toggle">+</span></summary><p>{answer}</p></details>)}</section>)}</div></div></section>
      <section className="section-pad faq-cta-section"><div className="page-shell faq-cta"><span className="faq-cta-icon"><CircleHelp size={22} /></span><div><span className="eyebrow">YOUR BUSINESS IS YOURS</span><h2>Let’s talk about what you need.</h2><p>Get a guided walkthrough, focused on the work behind your stores.</p></div><Link className="button button-dark" href="/book-demo">Book a demo <ArrowUpRight size={16} /></Link></div></section>
    </>
  );
}
