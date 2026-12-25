import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, Check, CircleHelp, Sparkles } from "lucide-react";

export const metadata: Metadata = {
  title: "Pricing",
  description: "Compare BikretaX plans for single-store businesses, growing teams, and multi-location operations.",
};

const plans = [
  {
    name: "Start",
    eyebrow: "THE ESSENTIALS",
    summary: "A more organized home for a small business getting its tools together.",
    fit: "For a focused start",
    highlighted: false,
    features: ["Core business workspace", "Product and stock overview", "Sales activity view", "Team access basics", "Guided setup conversation"],
  },
  {
    name: "Grow",
    eyebrow: "ROOM TO EXPAND",
    summary: "A shared view for teams bringing more people and locations together.",
    fit: "For a growing operation",
    highlighted: true,
    features: ["Everything in Start", "Multiple location workspace", "Central business overview", "Expanded team coordination", "Growth-focused setup guidance"],
  },
  {
    name: "Scale",
    eyebrow: "BUILT AROUND YOU",
    summary: "A considered setup for a larger operation with more moving parts.",
    fit: "For a bigger picture",
    highlighted: false,
    features: ["Everything in Grow", "Tailored workspace configuration", "Multi-location rollout planning", "Dedicated implementation discussion", "Plan shaped to your operation"],
  },
];

const compareRows = [
  ["Business workspace", "✓", "✓", "✓"],
  ["Product and stock overview", "✓", "✓", "✓"],
  ["Sales activity view", "✓", "✓", "✓"],
  ["Multiple locations", "Talk with us", "✓", "✓"],
  ["Setup and rollout support", "Guided", "Guided", "Tailored"],
];

export default function PricingPage() {
  return (
    <>
      <section className="pricing-hero section-pad"><div className="page-shell pricing-hero-content"><span className="eyebrow"><span className="eyebrow-dot" /> BIKRETAX PLANS</span><h1>Plans that meet you<br /><em>where you’re going.</em></h1><p>Choose a starting point around your business today. We’ll help you shape a setup that can grow with it.</p><span className="pricing-no-surprise"><Sparkles size={15} /> Pricing is tailored to your locations and team.</span></div><div className="pricing-hero-decoration" aria-hidden="true"><span /><span /><span /></div></section>
      <section className="section-pad pricing-cards-section"><div className="page-shell"><div className="pricing-card-grid">{plans.map((plan, index) => <article className={`pricing-card${plan.highlighted ? " pricing-card-featured" : ""}`} key={plan.name}><div className="pricing-card-top"><span className="eyebrow">{plan.eyebrow}</span>{plan.highlighted && <span className="popular-pill">A GOOD FIT FOR GROWTH</span>}</div><h2>{plan.name}</h2><p className="pricing-summary">{plan.summary}</p><div className="pricing-fit"><span>{plan.fit}</span><b>Talk with us</b><small>for a tailored quote</small></div><Link className={plan.highlighted ? "button button-light pricing-card-button" : "button button-outline pricing-card-button"} href="/book-demo">Discuss this plan <ArrowUpRight size={15} /></Link><div className="pricing-card-rule" /><span className="pricing-includes">WHAT’S INCLUDED</span><ul>{plan.features.map((feature) => <li key={feature}><Check size={15} />{feature}</li>)}</ul><span className="pricing-card-index">0{index + 1}</span></article>)}</div><div className="pricing-note"><CircleHelp size={17} /><p><b>Need a number before you decide?</b> Tell us how many stores and people you’re planning for. We’ll walk through the right fit and share a quote.</p><Link className="text-link" href="/contact">Ask a question <ArrowRight size={15} /></Link></div></div></section>
      <section className="section-pad section-white pricing-compare-section"><div className="page-shell"><div className="section-heading split-heading"><div><span className="eyebrow">SIDE BY SIDE</span><h2>A quick look at<br /><em>what fits where.</em></h2></div><p>Each plan builds on the one before it. The best fit depends on how your business is set up and where you want to go next.</p></div><div className="compare-wrap"><table className="compare-table"><thead><tr><th>Workspace features</th><th>Start</th><th className="compare-highlight">Grow</th><th>Scale</th></tr></thead><tbody>{compareRows.map(([label, start, grow, scale]) => <tr key={label}><th scope="row">{label}</th><td>{start}</td><td className="compare-highlight">{grow}</td><td>{scale}</td></tr>)}</tbody></table></div></div></section>
      <section className="section-pad pricing-questions"><div className="page-shell pricing-questions-inner"><div><span className="eyebrow eyebrow-light">A FEW THINGS PEOPLE ASK</span><h2>Good questions<br />make good plans.</h2></div><div className="pricing-question-list"><details><summary>How do I get an exact price?<span>+</span></summary><p>Share your store count, team size, and what you want to manage. We’ll use that to recommend a plan and prepare a quote.</p></details><details><summary>Can I change plans as my business grows?<span>+</span></summary><p>Plans are designed to give you a place to start and a path to expand. We can talk through a change whenever your needs shift.</p></details><details><summary>Can I see the platform before choosing?<span>+</span></summary><p>Yes. Book a guided demo and we’ll focus the walkthrough on the way your business operates.</p></details></div></div></section>
      <section className="section-pad section-white"><div className="page-shell feature-bottom-cta"><div><span className="eyebrow">LET’S FIND YOUR FIT</span><h2>We’ll help you <em>choose clearly.</em></h2><p>Bring your questions. We’ll talk through your setup, the plans, and what comes next.</p></div><Link className="button button-dark" href="/book-demo">Talk through your plan <ArrowUpRight size={16} /></Link></div></section>
    </>
  );
}
