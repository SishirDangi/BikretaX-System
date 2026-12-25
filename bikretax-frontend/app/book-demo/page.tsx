import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, Boxes, Check, Compass, MessageSquareText, Sparkles } from "lucide-react";

export const metadata: Metadata = {
  title: "Book a demo",
  description: "Request a guided look at the BikretaX multi-store workspace.",
};

const demoTopics = [
  { icon: Boxes, title: "Your workspace", text: "See how the core BikretaX view brings everyday work into one place." },
  { icon: Compass, title: "Your locations", text: "Talk through how a shared view can support more than one store." },
  { icon: MessageSquareText, title: "Your questions", text: "Get straightforward answers about setup, plans, and what comes next." },
];

export default function BookDemoPage() {
  return (
    <>
      <section className="demo-hero section-pad"><div className="page-shell demo-hero-layout"><div><span className="eyebrow"><span className="eyebrow-dot" /> A CLOSER LOOK</span><h1>Let’s make it<br /><em>clear together.</em></h1><p>Get a guided walkthrough of BikretaX, shaped around your stores and the work you want to bring together.</p><a className="button button-dark" href="mailto:hello@bikretax.com?subject=Book%20a%20BikretaX%20demo&body=Hello%20BikretaX%20team%2C%0A%0AI%E2%80%99d%20like%20to%20book%20a%20demo.%0A%0ABusiness%20name%3A%0ANumber%20of%20locations%3A%0AThe%20best%20way%20to%20reach%20me%3A%0A%0AThanks!">Request your demo <ArrowUpRight size={16} /></a><span className="demo-hero-note"><Check size={14} /> No commitment. Just a useful conversation.</span></div><div className="demo-hero-visual"><div className="demo-ring demo-ring-one" /><div className="demo-ring demo-ring-two" /><div className="demo-center-mark"><Boxes size={29} /></div><div className="demo-orbit-tag demo-orbit-tag-one"><span className="demo-tag-dot" /> Products</div><div className="demo-orbit-tag demo-orbit-tag-two"><span className="demo-tag-dot demo-tag-dot-gold" /> Stores</div><div className="demo-orbit-tag demo-orbit-tag-three"><span className="demo-tag-dot demo-tag-dot-blue" /> Your team</div><span className="demo-visual-caption">ONE WALKTHROUGH, YOUR WAY</span></div></div></section>
      <section className="section-pad section-white demo-topics-section"><div className="page-shell"><div className="section-heading centered-heading"><span className="eyebrow">WHAT WE’LL WALK THROUGH</span><h2>Focused on <em>your business.</em></h2><p>Bring the questions on your mind. We’ll make the walkthrough useful for where you are now.</p></div><div className="demo-topics-grid">{demoTopics.map(({ icon: Icon, title, text }, index) => <article className="demo-topic-card" key={title}><span className="demo-topic-number">0{index + 1}</span><span className="demo-topic-icon"><Icon size={21} /></span><h3>{title}</h3><p>{text}</p></article>)}</div></div></section>
      <section className="section-pad demo-next-section"><div className="page-shell demo-next-layout"><div><span className="eyebrow eyebrow-light">A FEW GOOD THINGS TO BRING</span><h2>Start with the way<br />you work today.</h2><p>You don’t need a finished plan. A little context helps us focus the conversation on what matters to you.</p></div><div className="demo-prep-card"><span className="demo-prep-heading"><Sparkles size={17} /> A useful starting point</span><ul><li><Check size={15} /> How many locations you manage</li><li><Check size={15} /> Where information gets hard to track</li><li><Check size={15} /> What you want to make easier</li><li><Check size={15} /> Any questions about pricing or setup</li></ul><a className="text-link text-link-light" href="mailto:hello@bikretax.com?subject=Book%20a%20BikretaX%20demo">Email the BikretaX team <ArrowRight size={15} /></a></div></div></section>
      <section className="section-pad section-white"><div className="page-shell feature-bottom-cta"><div><span className="eyebrow">ALREADY HAVE A WORKSPACE?</span><h2>Pick up where <em>you left off.</em></h2><p>Head to your tenant workspace and sign in to continue.</p></div><Link className="button button-dark" href="/login">Go to login <ArrowRight size={16} /></Link></div></section>
    </>
  );
}
