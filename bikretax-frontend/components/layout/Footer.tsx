import Link from "next/link";
import { ArrowUpRight, Boxes } from "lucide-react";

const footerLinks = [
  { href: "/features", label: "Features" },
  { href: "/pricing", label: "Pricing" },
  { href: "/about", label: "About BikretaX" },
  { href: "/faq", label: "FAQs" },
  { href: "/contact", label: "Contact" },
];

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-main page-shell">
        <div className="footer-brand-block">
          <Link href="/" className="brand-mark footer-brand">
            <span className="brand-icon" aria-hidden="true"><Boxes size={19} strokeWidth={2.2} /></span>
            <span>Bikreta<span className="brand-x">X</span></span>
          </Link>
          <p>One clearer way to run every store.</p>
        </div>
        <div className="footer-link-column">
          <span className="footer-label">Explore</span>
          {footerLinks.map((link) => <Link key={link.href} href={link.href}>{link.label}</Link>)}
        </div>
        <div className="footer-cta-card">
          <span className="eyebrow eyebrow-light">A better view of your business</span>
          <h2>Make your next move with confidence.</h2>
          <Link className="button button-light" href="/book-demo">See BikretaX in action <ArrowUpRight size={16} /></Link>
        </div>
      </div>
      <div className="footer-bottom page-shell">
        <span>© BikretaX</span>
        <span>Built for businesses ready to grow.</span>
      </div>
    </footer>
  );
}
