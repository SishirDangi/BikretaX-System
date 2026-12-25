import Link from "next/link";
import { ArrowUpRight, Boxes } from "lucide-react";

const links = [
  { href: "/features", label: "Features" },
  { href: "/pricing", label: "Pricing" },
  { href: "/about", label: "About" },
  { href: "/faq", label: "FAQ" },
];

function Brand() {
  return (
    <Link href="/" className="brand-mark" aria-label="BikretaX home">
      <span className="brand-icon" aria-hidden="true"><Boxes size={19} strokeWidth={2.2} /></span>
      <span>Bikreta<span className="brand-x">X</span></span>
    </Link>
  );
}

export default function Navbar() {
  return (
    <header className="site-header">
      <div className="nav-wrap">
        <Brand />
        <nav className="desktop-nav" aria-label="Main navigation">
          {links.map((link) => <Link key={link.href} href={link.href}>{link.label}</Link>)}
        </nav>
        <div className="nav-actions">
          <Link className="nav-login" href="/login">Log in</Link>
          <Link className="button button-small button-dark" href="/book-demo">
            Book a demo <ArrowUpRight size={15} aria-hidden="true" />
          </Link>
        </div>
        <details className="mobile-nav">
          <summary aria-label="Toggle navigation"><span /><span /><span /></summary>
          <nav aria-label="Mobile navigation">
            {links.map((link) => <a key={link.href} href={link.href}>{link.label}</a>)}
            <a href="/login">Log in</a>
            <a className="mobile-demo-link" href="/book-demo">Book a demo <ArrowUpRight size={15} /></a>
          </nav>
        </details>
      </div>
    </header>
  );
}
