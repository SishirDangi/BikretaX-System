import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, Compass, HeartHandshake, Layers3, Sparkles } from "lucide-react";

export const metadata: Metadata = {
  title: "About",
  description: "Learn about the BikretaX approach to running growing businesses.",
};

const principles = [
  { icon: Compass, title: "Clarity first", text: "The right information should be easy to find and straightforward to use." },
  { icon: Layers3, title: "Built for real work", text: "Tools should support the routines people already rely on every day." },
  { icon: HeartHandshake, title: "Grow together", text: "A good platform gives a business room to change without losing its footing." },
];

export default function AboutPage() {
  return (
    <>
      <section className="inner-hero about-hero section-pad"><div className="page-shell about-hero-layout"><div><span className="eyebrow"><span className="eyebrow-dot" /> ABOUT BIKRETAX</span><h1>Good business deserves<br />a <em>clearer way forward.</em></h1><p>BikretaX is a workspace for the people keeping stores, teams, and everyday operations moving.</p><Link className="button button-dark" href="/features">Explore what we do <ArrowRight size={16} /></Link></div><div className="about-hero-art" aria-hidden="true"><div className="about-art-circle about-art-circle-one" /><div className="about-art-circle about-art-circle-two" /><div className="about-art-card"><span className="about-art-brand"><Sparkles size={17} /> THE BIGGER PICTURE</span><strong>Make space<br />for what’s next.</strong><span className="about-art-rule" /><span className="about-art-small">BikretaX · one connected workspace</span></div><div className="about-art-token about-art-token-one">B</div><div className="about-art-token about-art-token-two">X</div></div></div></section>
      <section className="section-pad section-white"><div className="page-shell about-story-layout"><div><span className="eyebrow">WHY BIKRETAX</span><h2>Growing a business is a team effort.</h2></div><div className="about-story-copy"><p className="large-copy">When a business grows, so does the work of keeping everything connected.</p><p>More products, more people, more locations: the details can start to pull in different directions. BikretaX brings those moving pieces into a shared workspace, so the people behind the business can spend less time chasing information and more time making progress.</p><p>We believe the tools that support a business should feel clear, useful, and ready for the next step.</p></div></div></section>
      <section className="section-pad about-values-section"><div className="page-shell"><div className="section-heading centered-heading"><span className="eyebrow">WHAT WE BELIEVE</span><h2>Made with the work <em>in mind.</em></h2><p>A few simple principles guide the way we think about better business tools.</p></div><div className="values-grid">{principles.map(({ icon: Icon, title, text }, index) => <article className="value-card" key={title}><span className="value-icon"><Icon size={21} /></span><span className="card-number">0{index + 1}</span><h3>{title}</h3><p>{text}</p></article>)}</div></div></section>
      <section className="section-pad about-quote-section"><div className="page-shell about-quote"><span className="quote-mark">“</span><blockquote>Better tools don’t just track the work. They help people see where they can take it.</blockquote><span className="quote-caption">THE IDEA BEHIND BIKRETAX</span></div></section>
      <section className="section-pad section-white"><div className="page-shell feature-bottom-cta"><div><span className="eyebrow">READY TO SEE MORE?</span><h2>Let’s find your <em>next step.</em></h2><p>Get a guided look at the BikretaX workspace and how it can support your business.</p></div><Link className="button button-dark" href="/book-demo">Book a demo <ArrowUpRight size={16} /></Link></div></section>
    </>
  );
}
