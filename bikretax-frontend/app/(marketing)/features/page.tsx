import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  BarChart3,
  Boxes,
  Check,
  CircleUserRound,
  ClipboardList,
  Globe2,
  ShieldCheck,
  Store,
} from "lucide-react";

export const metadata: Metadata = {
  title: "Features",
  description: "Explore the BikretaX tools for managing stores, stock, sales, and teams.",
};

const featureGroups = [
  { icon: Boxes, number: "01", title: "Products that stay organized", text: "Keep product details and stock information in one dependable place. See what you carry and make it easier for your team to stay current.", tags: ["Product catalogue", "Stock visibility", "Low-stock awareness"] },
  { icon: Store, number: "02", title: "A connected view of every store", text: "Bring locations into the same workspace while keeping the context each store needs to do its work.", tags: ["Multiple locations", "Location overview", "Shared workspace"] },
  { icon: BarChart3, number: "03", title: "Sales you can understand", text: "Give your team a more useful view of daily activity and business performance, without piecing together separate reports.", tags: ["Sales overview", "Activity trends", "Business reporting"] },
  { icon: CircleUserRound, number: "04", title: "People with the right access", text: "Create a more orderly way for your people to work across the business and its locations.", tags: ["Team workspace", "Role-aware access", "Central oversight"] },
  { icon: ClipboardList, number: "05", title: "Everyday work, in one flow", text: "Connect the routines that keep a store moving so your team spends less effort jumping between tools.", tags: ["Daily operations", "Clear handoffs", "Consistent process"] },
  { icon: ShieldCheck, number: "06", title: "A foundation for growth", text: "Start with the setup you need now, then add stores, people, and structure as the business changes.", tags: ["Flexible setup", "Growth-ready", "Central management"] },
];

export default function FeaturesPage() {
  return (
    <>
      <section className="inner-hero section-pad">
        <div className="page-shell inner-hero-content"><span className="eyebrow"><span className="eyebrow-dot" /> THE BIKRETAX PLATFORM</span><h1>All the moving pieces.<br /><em>One better view.</em></h1><p>Useful tools for the work behind every store, brought together in a workspace that can grow with you.</p><div className="inner-hero-actions"><Link className="button button-dark" href="/book-demo">See it in a demo <ArrowUpRight size={16} /></Link><span>Built for single and multi-location businesses</span></div><div className="feature-hero-orbit" aria-hidden="true"><div className="orbit-ring orbit-ring-one" /><div className="orbit-ring orbit-ring-two" /><div className="orbit-center"><Boxes size={29} /></div><span className="orbit-node orbit-node-one"><Store size={17} /></span><span className="orbit-node orbit-node-two"><BarChart3 size={17} /></span><span className="orbit-node orbit-node-three"><CircleUserRound size={17} /></span></div></div>
      </section>
      <section className="feature-intro-strip"><div className="page-shell feature-intro-inner"><span className="feature-intro-mark"><Globe2 size={21} /></span><p><b>One workspace for more than one store.</b> Keep a clear view across locations while giving each team the context to do its best work.</p><Link className="text-link" href="/pricing">Explore plans <ArrowRight size={15} /></Link></div></section>
      <section className="section-pad section-white"><div className="page-shell"><div className="section-heading split-heading"><div><span className="eyebrow">TOOLS THAT WORK TOGETHER</span><h2>The details, connected<br /><em>to the bigger picture.</em></h2></div><p>Start with the parts of the business that need more clarity. BikretaX keeps the experience in one place as your needs expand.</p></div><div className="feature-detail-grid">{featureGroups.map(({ icon: Icon, number, title, text, tags }, index) => <article className={`feature-detail-card feature-detail-card-${index + 1}`} key={number}><div className="feature-detail-top"><span className="feature-detail-icon"><Icon size={21} strokeWidth={1.8} /></span><span className="card-number">{number}</span></div><h3>{title}</h3><p>{text}</p><div className="feature-tag-list">{tags.map((tag) => <span key={tag}><Check size={12} />{tag}</span>)}</div></article>)}</div></div></section>
      <section className="section-pad multitenant-section"><div className="page-shell multitenant-layout"><div className="multitenant-copy"><span className="eyebrow eyebrow-light">MADE FOR MULTIPLE TENANTS</span><h2>Your business has its own space.</h2><p>Each business gets a separate workspace, while your central view makes it easier to oversee the bigger operation. A practical foundation for shared ownership and local day-to-day work.</p><ul className="check-list check-list-light"><li><Check size={16} /> Separate business workspaces</li><li><Check size={16} /> A clear path for adding locations</li><li><Check size={16} /> One consistent BikretaX experience</li></ul><Link className="button button-light" href="/book-demo">Talk through your setup <ArrowRight size={16} /></Link></div><div className="tenant-visual"><div className="tenant-root-card"><span className="tenant-root-icon"><Globe2 size={18} /></span><span><b>Your business</b><small>Central workspace</small></span><span className="tenant-status">CONNECTED</span></div><div className="tenant-connector"><i /><i /><i /></div><div className="tenant-cards"><div><span className="tenant-store-dot tenant-store-dot-green">M</span><b>Maple &amp; Main</b><small>Location workspace</small></div><div><span className="tenant-store-dot tenant-store-dot-gold">N</span><b>Northside Goods</b><small>Location workspace</small></div><div><span className="tenant-store-dot tenant-store-dot-blue">R</span><b>River Shop</b><small>Location workspace</small></div></div><span className="tenant-visual-caption">A shared view, with space for each store.</span></div></div></section>
      <section className="section-pad section-white"><div className="page-shell feature-bottom-cta"><div><span className="eyebrow">PUT IT TO WORK</span><h2>See how it fits <em>your business.</em></h2><p>Walk through the platform with a guided look at the parts that matter to you.</p></div><Link className="button button-dark" href="/book-demo">Book a demo <ArrowUpRight size={16} /></Link></div></section>
    </>
  );
}
