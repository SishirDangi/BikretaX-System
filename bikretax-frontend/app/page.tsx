import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  BarChart3,
  Boxes,
  Check,
  CircleDollarSign,
  Globe2,
  Layers3,
  ShieldCheck,
  Store,
  UsersRound,
} from "lucide-react";

const capabilities = [
  { icon: Boxes, title: "Know what’s in stock", copy: "Keep products, quantities, and low-stock signals easy to find." },
  { icon: Store, title: "See every store", copy: "Bring multiple locations into one organized view of your business." },
  { icon: BarChart3, title: "Understand your numbers", copy: "Turn everyday sales activity into a clearer picture of performance." },
  { icon: UsersRound, title: "Keep your team in sync", copy: "Give people the right workspace and a simpler way to get work done." },
];

const steps = [
  { number: "01", title: "Bring your stores together", copy: "Set up your business and connect the locations you want to manage." },
  { number: "02", title: "Give your team a home", copy: "Organize access around the people and work in each store." },
  { number: "03", title: "Make the next move", copy: "Use a shared view of your business to plan what comes next." },
];

function DashboardPreview() {
  return (
    <div className="dashboard-frame" aria-label="Illustration of the BikretaX business dashboard">
      <div className="dashboard-topbar">
        <div className="dashboard-brand"><span className="mini-brand-icon"><Boxes size={13} /></span><b>BikretaX</b></div>
        <span className="dashboard-account"><span className="avatar avatar-dark">M</span> Maple &amp; Main <span className="down-caret">⌄</span></span>
      </div>
      <div className="dashboard-body">
        <aside className="dashboard-sidebar" aria-hidden="true">
          <span className="sidebar-active"><Layers3 size={14} /> Overview</span>
          <span><Boxes size={14} /> Products</span>
          <span><Store size={14} /> Locations</span>
          <span><BarChart3 size={14} /> Reports</span>
        </aside>
        <div className="dashboard-content">
          <div className="dashboard-heading-row">
            <div><span className="dashboard-kicker">MONDAY, OCTOBER 14</span><h2>Good morning, Maya</h2><p>Here’s how your business is doing today.</p></div>
            <button className="period-button" type="button">Last 30 days <span>⌄</span></button>
          </div>
          <div className="stat-grid">
            <div className="stat-card"><span>Gross sales</span><b>Rs. 248,560</b><small className="trend-up">↗ 12.8% <i>vs last month</i></small></div>
            <div className="stat-card"><span>Orders</span><b>1,284</b><small className="trend-up">↗ 8.2% <i>vs last month</i></small></div>
            <div className="stat-card"><span>Active stores</span><b>04</b><small className="stat-muted">All locations connected</small></div>
          </div>
          <div className="dashboard-lower-grid">
            <div className="chart-card">
              <div className="chart-title"><div><b>Sales overview</b><small>Performance across your stores</small></div><span className="chart-legend"><i /> Sales</span></div>
              <div className="chart-area" aria-hidden="true">
                <div className="chart-y-labels"><span>30k</span><span>20k</span><span>10k</span><span>0</span></div>
                <div className="chart-plot"><div className="chart-grid-lines"><i /><i /><i /><i /></div><svg viewBox="0 0 450 148" preserveAspectRatio="none" role="img" aria-label="Sales trend rising through the month"><defs><linearGradient id="sales-fill" x1="0" x2="0" y1="0" y2="1"><stop offset="0%" stopColor="var(--brand-hover)" stopOpacity=".27" /><stop offset="100%" stopColor="var(--brand-hover)" stopOpacity="0" /></linearGradient></defs><path d="M0 119 C25 113 31 95 60 102 S94 117 120 86 S155 99 180 77 S213 95 238 61 S270 70 296 58 S328 74 352 40 S390 60 415 26 S438 38 450 15 L450 148 L0 148Z" fill="url(#sales-fill)" /><path d="M0 119 C25 113 31 95 60 102 S94 117 120 86 S155 99 180 77 S213 95 238 61 S270 70 296 58 S328 74 352 40 S390 60 415 26 S438 38 450 15" fill="none" stroke="var(--brand-primary)" strokeWidth="3" strokeLinecap="round" /></svg><div className="chart-x-labels"><span>Sep 16</span><span>Sep 23</span><span>Sep 30</span><span>Oct 07</span><span>Oct 14</span></div></div>
              </div>
            </div>
            <div className="locations-card"><div className="chart-title"><div><b>Your locations</b><small>Today’s activity</small></div><span className="dots">•••</span></div><div className="location-row"><span className="location-icon">M</span><span><b>Maple &amp; Main</b><small>Central market</small></span><strong>Rs. 42,810</strong></div><div className="location-row"><span className="location-icon location-icon-sand">N</span><span><b>Northside Goods</b><small>North district</small></span><strong>Rs. 31,460</strong></div><div className="location-row"><span className="location-icon location-icon-blue">R</span><span><b>River Shop</b><small>Riverside</small></span><strong>Rs. 28,920</strong></div><div className="location-footer"><span className="online-dot" /> All stores are up to date <ArrowRight size={13} /></div></div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function HomePage() {
  return (
    <>
      <section className="home-hero section-pad">
        <div className="hero-orbit hero-orbit-one" aria-hidden="true" />
        <div className="hero-orbit hero-orbit-two" aria-hidden="true" />
        <div className="page-shell hero-layout">
          <div className="hero-copy">
            <span className="eyebrow"><span className="eyebrow-dot" /> YOUR BUSINESS, IN ONE PLACE</span>
            <h1>Run every store with a <em>clearer view.</em></h1>
            <p className="hero-description">BikretaX brings your products, inventory, sales, and people into one calm, connected workspace.</p>
            <div className="hero-actions"><Link className="button button-dark" href="/book-demo">Book a demo <ArrowUpRight size={17} /></Link><Link className="button button-outline" href="/features">Explore the platform <ArrowRight size={17} /></Link></div>
            <div className="hero-proof"><span className="proof-avatars"><i>A</i><i>N</i><i>R</i></span><span>Made for the people behind every good business.</span></div>
          </div>
          <div className="hero-visual"><div className="hero-visual-glow" aria-hidden="true" /><DashboardPreview /><div className="floating-note"><span className="floating-note-icon"><ShieldCheck size={17} /></span><span><b>One connected view</b><small>Every location, working together</small></span></div></div>
        </div>
        <div className="page-shell hero-footnote"><span>ONE WORKSPACE</span><i /><span>EVERY LOCATION</span><i /><span>BETTER DECISIONS</span></div>
      </section>

      <section className="logo-strip page-shell" aria-label="BikretaX platform benefits"><span>BUILT TO KEEP YOUR BUSINESS MOVING</span><div><span><Store size={17} /> Retail</span><span><Layers3 size={17} /> Operations</span><span><Globe2 size={17} /> Multi-location</span><span><CircleDollarSign size={17} /> Sales</span></div></section>

      <section className="section-pad section-white">
        <div className="page-shell">
          <div className="section-heading split-heading"><div><span className="eyebrow">THE WHOLE PICTURE</span><h2>Less time searching.<br /><em>More time growing.</em></h2></div><p>As your business grows, the moving pieces multiply. BikretaX gives your team a shared place to see what’s happening and what needs attention.</p></div>
          <div className="capability-grid">{capabilities.map(({ icon: Icon, title, copy }, index) => <article className="capability-card" key={title}><span className={`capability-icon capability-icon-${index + 1}`}><Icon size={21} strokeWidth={1.8} /></span><span className="card-number">0{index + 1}</span><h3>{title}</h3><p>{copy}</p><Link href="/features" aria-label={`Explore ${title}`}><ArrowUpRight size={18} /></Link></article>)}</div>
        </div>
      </section>

      <section className="section-pad story-section">
        <div className="page-shell story-layout"><div className="story-visual"><div className="story-panel story-panel-back"><span className="eyebrow eyebrow-light">A SHARED VIEW</span><span className="story-pulse" /><div className="story-bars"><i /><i /><i /><i /><i /><i /><i /><i /></div><div className="story-panel-caption"><b>Room to grow.</b><span>Built around the way you work.</span></div></div><div className="story-sticker"><span><Check size={17} /></span><b>Everything<br />in sync</b></div></div><div className="story-copy"><span className="eyebrow">BUILT FOR THE BIG PICTURE</span><h2>Your stores are different.<br /><em>Your view shouldn’t be.</em></h2><p>Move between locations without losing the thread. BikretaX helps growing businesses keep the day-to-day connected, from stock on the shelf to the people serving customers.</p><ul className="check-list"><li><Check size={16} /> Keep core business information together</li><li><Check size={16} /> Give each location room to work its way</li><li><Check size={16} /> Stay oriented as your business changes</li></ul><Link className="text-link" href="/about">Get to know BikretaX <ArrowRight size={16} /></Link></div></div>
      </section>

      <section className="section-pad section-white">
        <div className="page-shell"><div className="section-heading centered-heading"><span className="eyebrow">A SIMPLE WAY FORWARD</span><h2>From scattered to <em>in sync.</em></h2><p>Start with what you need today. Add more as your business finds its next gear.</p></div><div className="steps-grid">{steps.map((step) => <article className="step-card" key={step.number}><span className="step-number">{step.number}</span><div className="step-line" /><h3>{step.title}</h3><p>{step.copy}</p></article>)}</div></div>
      </section>

      <section className="section-pad pricing-teaser">
        <div className="page-shell pricing-teaser-inner"><div><span className="eyebrow eyebrow-light">PLANS WITH ROOM TO GROW</span><h2>The right fit for<br /><em>your next chapter.</em></h2><p>Choose a plan around your locations, team, and the way you want to grow. We’ll help you find the right setup.</p><Link className="button button-light" href="/pricing">Compare plans <ArrowRight size={16} /></Link></div><div className="plan-preview-stack"><div className="plan-preview plan-preview-back"><span>01 / START</span><b>For one store finding its rhythm.</b><span className="preview-line" /></div><div className="plan-preview plan-preview-front"><div><span>02 / GROW</span><span className="preview-badge">POPULAR FIT</span></div><b>For teams bringing more together.</b><span className="preview-line preview-line-short" /><span className="preview-cta">Find your plan <ArrowUpRight size={14} /></span></div><div className="plan-preview plan-preview-third"><span>03 / SCALE</span><b>For businesses with a bigger view.</b></div></div></div>
      </section>

      <section className="section-pad final-cta-section"><div className="page-shell final-cta"><div className="final-cta-symbol"><Boxes size={28} /></div><span className="eyebrow">LET’S MAKE IT CLEARER</span><h2>See what your business<br />can do in sync.</h2><p>Take a closer look at a workspace built to grow with your stores.</p><Link className="button button-dark" href="/book-demo">Book your guided demo <ArrowUpRight size={17} /></Link></div></section>
    </>
  );
}
