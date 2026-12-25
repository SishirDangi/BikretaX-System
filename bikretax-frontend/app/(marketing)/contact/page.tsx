import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, Mail, MessageCircle, Sparkles } from "lucide-react";

export const metadata: Metadata = {
  title: "Contact",
  description: "Get in touch with the BikretaX team about product questions, plans, and demos.",
};

export default function ContactPage() {
  return (
    <>
      <section className="contact-hero section-pad"><div className="page-shell contact-hero-layout"><div><span className="eyebrow"><span className="eyebrow-dot" /> LET’S CONNECT</span><h1>Tell us where<br />you want to <em>go.</em></h1><p>Whether you’re comparing plans, exploring a rollout, or just getting to know us, we’d be glad to hear from you.</p></div><div className="contact-hero-art" aria-hidden="true"><span className="contact-art-shape contact-art-shape-one" /><span className="contact-art-shape contact-art-shape-two" /><div className="contact-art-note"><MessageCircle size={23} /><span>Every good plan<br />starts with a conversation.</span></div></div></div></section>
      <section className="section-pad section-white contact-options-section"><div className="page-shell contact-options-layout"><div className="contact-options-intro"><span className="eyebrow">HOW CAN WE HELP?</span><h2>A good next step<br /><em>starts right here.</em></h2><p>Pick the path that matches what you’re looking for. We’ll help you get oriented.</p><div className="contact-email-line"><Mail size={17} /><span>Prefer email?</span><a href="mailto:hello@bikretax.com">hello@bikretax.com</a></div></div><div className="contact-option-cards"><article className="contact-option-card contact-option-featured"><span className="contact-option-icon"><Sparkles size={19} /></span><span className="eyebrow">SEE IT FOR YOURSELF</span><h3>Get a guided demo</h3><p>Walk through the BikretaX workspace and focus on what matters to your stores.</p><Link className="text-link" href="/book-demo">Book a demo <ArrowRight size={15} /></Link></article><article className="contact-option-card"><span className="contact-option-icon contact-option-icon-light"><MessageCircle size={19} /></span><span className="eyebrow">HAVE A QUESTION?</span><h3>Talk with our team</h3><p>Ask about plans, setup, multi-location work, or anything you’d like to understand better.</p><a className="text-link" href="mailto:hello@bikretax.com?subject=BikretaX%20question">Send us a note <ArrowUpRight size={15} /></a></article></div></div></section>
      <section className="section-pad contact-bottom-section"><div className="page-shell contact-bottom"><div className="contact-bottom-number">01—03</div><div><span className="eyebrow eyebrow-light">A THOUGHTFUL START</span><h2>We’ll help you make sense of the options.</h2><p>Share a little about your business and the kind of setup you’re exploring. We’ll take it from there.</p></div><Link className="button button-light" href="/book-demo">Start with a demo <ArrowUpRight size={16} /></Link></div></section>
    </>
  );
}
