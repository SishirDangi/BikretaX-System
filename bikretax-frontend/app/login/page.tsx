import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, Boxes, ShieldCheck } from "lucide-react";
import WorkspaceRedirectForm from "./WorkspaceRedirectForm";

export const metadata: Metadata = {
  title: "Log in",
  description: "Continue to your BikretaX tenant workspace.",
};

export default function LoginPage() {
  return (
    <section className="login-page">
      <div className="login-decoration" aria-hidden="true"><span /><span /><span /><span /></div>
      <div className="login-card">
        <Link href="/" className="login-back"><ArrowLeft size={15} /> Back to BikretaX</Link>
        <div className="login-brand-mark"><span className="brand-icon"><Boxes size={19} /></span><span>Bikreta<span className="brand-x">X</span></span></div>
        <span className="eyebrow">YOUR BUSINESS WORKSPACE</span>
        <h1>Welcome<br />back.</h1>
        <p className="login-intro">Enter your workspace to continue to your team’s BikretaX login.</p>
        <WorkspaceRedirectForm />
        <div className="login-security"><ShieldCheck size={16} /><span>Each business has its own secure workspace address.</span></div>
        <div className="login-demo-note"><span>New to BikretaX?</span> <Link href="/book-demo">Book a guided demo</Link></div>
      </div>
      <p className="login-copyright">© BikretaX · A clearer way to work.</p>
    </section>
  );
}
