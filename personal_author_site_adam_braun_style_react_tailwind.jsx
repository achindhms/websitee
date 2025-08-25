import React, { useState } from "react";

// Single-page React + Tailwind site
// Persona: Achindh M S — Fractional Marketer for Early‑Stage B2B SaaS

const ACHINDH_IMG =
  "https://i.ibb.co/CK7tYnpx/223fe6ef-d2f5-4c91-bc10-d855ae813983.png"; // provided portrait
const LINKEDIN_IMG = "https://media.licdn.com/dms/image/v2/D5603AQEX2G2ggS45Pg/profile-displayphoto-shrink_400_400/profile-displayphoto-shrink_400_400/0/1728324116069?e=1758758400&v=beta&t=jKNNCLK4-0xmP8oNKGaADzjJQvOlcD1fndQSJOBiCE0";
const PORTRAIT_FALLBACK =
  "https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=1600&auto=format&fit=crop";

export default function App() {
  return (
    <div className="min-h-screen bg-white text-neutral-900 selection:bg-black selection:text-white font-sans-mont">
      <Fonts />
      <Header />
      <main>
        <Hero />
        <BrandStrip />
        <CompaniesWorked />
        <Programs />
        <Testimonials />
        <AboutSection />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}

function Fonts() {
  return (
    <>
      <link rel="preconnect" href="https://fonts.googleapis.com" />
      <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      <link
        href="https://fonts.googleapis.com/css2?family=Montserrat:wght@400;500;600;700&family=Pacifico&display=swap"
        rel="stylesheet"
      />
      <style>{`
        .font-sans-mont { font-family: 'Montserrat', ui-sans-serif, system-ui, -apple-system, Segoe UI, Roboto, 'Helvetica Neue', Arial, 'Noto Sans', 'Apple Color Emoji','Segoe UI Emoji'; }
        .font-signature { font-family: 'Pacifico', cursive; }
        html { scroll-behavior: smooth; }
        @keyframes marqueeX { from { transform: translateX(0); } to { transform: translateX(-50%); } }
        .marquee { width: max-content; animation: marqueeX 28s linear infinite; }
      `}</style>
    </>
  );
}

function Header() {
  return (
    <header className="sticky top-0 z-50 backdrop-blur bg-white/70 border-b border-neutral-200">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">
          <a href="#hero" className="font-signature text-2xl" aria-label="Home">
            Achindh M S
          </a>
          <nav className="hidden md:flex items-center gap-8 text-sm font-medium" aria-label="Primary">
            <a href="#programs" className="hover:opacity-80">Programs</a>
            <a href="#about" className="hover:opacity-80">Meet Achindh</a>
            <a href="#contact" className="hover:opacity-80">Contact</a>
          </nav>
          <div className="hidden md:flex items-center gap-3">
            <Button href="#contact" className="rounded-2xl px-5">Book Achindh</Button>
          </div>
        </div>
      </div>
    </header>
  );
}

function ImageWithFallback({ sources = [], alt = '', className = '', style = {}, ...props }) {
  const [idx, setIdx] = useState(0);
  const src = sources[idx];
  return (
    <img
      src={src}
      alt={alt}
      className={className}
      style={style}
      referrerPolicy="no-referrer"
      onError={() => { if (idx < sources.length - 1) setIdx(idx + 1); }}
      {...props}
    />
  );
}

function Hero() {
  return (
    <section id="hero" className="relative overflow-hidden bg-neutral-950 text-white min-h-[90vh]" aria-label="Hero">
      {/* Vignette background */}
      <div className="pointer-events-none absolute inset-0 -z-10" aria-hidden="true">
        <div className="absolute inset-0 bg-[radial-gradient(100%_60%_at_30%_50%,#1a1a1a_0%,#0a0a0a_70%)]" />
      </div>

      {/* Portrait pinned to the whole hero, bottom-left; scaled */}
      <div className="absolute bottom-0 left-0 h-full z-0 select-none">
        <ImageWithFallback
          sources={[ACHINDH_IMG, LINKEDIN_IMG, PORTRAIT_FALLBACK]}
          alt="Achindh M S portrait"
          className="block h-full w-auto object-cover -scale-x-100"
          style={{ objectPosition: 'center top' }}
        />
      </div>

      {/* Content */}
      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-28 pb-12">
        <div className="grid lg:grid-cols-2 gap-10 items-center">
          <div className="order-1 lg:order-2 max-w-xl lg:ml-auto">
            <p className="text-sm font-medium text-yellow-400">
              <span className="underline underline-offset-4">Fractional Marketer</span> for Early‑Stage B2B SaaS
            </p>
            <h1 className="mt-4 text-4xl sm:text-6xl font-semibold leading-tight tracking-tight">
              Build Pipeline Momentum, Not One‑Off Campaigns
            </h1>
            <p className="mt-4 text-neutral-300">
              I help founders go from traction to repeatable growth: sharpen ICP, craft a clear story, and ship acquisition + lifecycle systems that turn interest into revenue.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a
                href="#contact"
                className="inline-flex items-center justify-center rounded-full bg-yellow-400 px-6 py-4 text-base font-medium text-black hover:bg-yellow-300 focus:outline-none focus:ring-2 focus:ring-yellow-300"
              >
                Plan My Pipeline
              </a>
              <a
                href="#programs"
                className="inline-flex items-center justify-center rounded-full border border-white/30 bg-transparent px-6 py-4 text-base font-medium text-white hover:bg-white/10 focus:outline-none focus:ring-2 focus:ring-white/20"
              >
                <span className="mr-2">▶︎</span> See All Programs
              </a>
            </div>
            {/* Brand pillars */}
            <div className="mt-6 flex flex-wrap gap-2">
              {[
                { k: "Founder‑first", l: "hands‑on partnership" },
                { k: "Outcome‑driven", l: "SQLs & revenue" },
                { k: "Systematic", l: "loops, not hacks" }
              ].map((s) => (
                <span key={s.k} className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/5 px-3 py-2 text-sm text-white">
                  <strong className="tracking-tight">{s.k}</strong>
                  <span className="text-white/70">{s.l}</span>
                </span>
              ))}
            </div>
          </div>
          <div className="order-2 lg:order-1" />
        </div>
      </div>
    </section>
  );
}

function BrandStrip() {
  return (
    <section className="py-6 bg-neutral-900 text-white border-y border-white/10">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 flex flex-wrap items-center gap-3 text-sm">
        <span className="opacity-80">Positioning</span>
        <span className="opacity-30">•</span>
        <span className="opacity-80">Acquisition Loops</span>
        <span className="opacity-30">•</span>
        <span className="opacity-80">Lifecycle & Ops</span>
        <span className="opacity-30">•</span>
        <span className="opacity-80">Founder‑friendly, outcome‑driven</span>
      </div>
    </section>
  );
}

function CompaniesWorked() {
  const companies = ['Webex', 'Qoruz', 'Hashfame', 'CertifyMe', 'Sprinto', 'Openly', 'Thinkific'];
  const items = [...companies, ...companies]; // for seamless marquee
  return (
    <section className="py-10 border-y border-neutral-200 bg-neutral-50">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <p className="text-xs uppercase tracking-[0.2em] text-neutral-500 mb-4">Companies worked / featured at</p>
        <div className="relative w-full overflow-hidden">
          <div className="flex gap-4 items-center marquee" aria-label="Companies marquee">
            {items.map((name, i) => (
              <div key={`${name}-${i}`} className="flex items-center gap-3 rounded-full border border-neutral-200 bg-white px-4 py-2 shadow-sm">
                <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-neutral-900 text-white text-xs font-semibold">
                  {name.charAt(0)}
                </span>
                <span className="text-sm font-medium">{name}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function Programs() {
  const [open, setOpen] = useState('fractional');
  const items = [
    {
      key: 'fractional',
      title: 'Fractional Marketing (your on‑call CMO)',
      blurb:
        'Hands‑on leadership for early‑stage B2B SaaS. Set direction, build the pipeline engine, and upskill the team while shipping weekly.',
      bullets: [
        'ICP, value props, and messaging foundations',
        'Acquisition loops: SEO, paid, partners, referrals',
        'Lifecycle & ops: scoring, routing, SLAs, nurture'
      ],
      stats: [
        { kpi: '+27%', label: 'SQLs created' },
        { kpi: '90 days', label: 'pilot length' },
        { kpi: '−22%', label: 'CAC change' }
      ]
    },
    {
      key: 'abm',
      title: 'ABM Sprint (90 days)',
      blurb:
        'One‑to‑few ABM program you can run immediately. Pick segments, craft messages, and ship multi‑touch plays that create meetings.',
      bullets: [
        'Segment selection, ICP fit scoring, account lists',
        'Messaging matrix and offer strategy',
        'Plays across email, LinkedIn, paid, and partners'
      ],
      stats: [
        { kpi: '+32%', label: 'SQLs created' },
        { kpi: '11 wks', label: 'time to impact' },
        { kpi: '−18%', label: 'CAC change' }
      ]
    },
    {
      key: 'lifecycle',
      title: 'Lifecycle Ops Tune‑Up',
      blurb:
        'Fix the MQL→SQL handoff. Score, route, and nurture so Sales gets ready‑to‑talk opportunities and value tracks to revenue.',
      bullets: [
        'Lead scoring + qualification rules',
        'Routing + SLA design with RevOps',
        'Nurture sequences and attribution hygiene'
      ],
      stats: [
        { kpi: '+38%', label: 'MQL→SQL lift' },
        { kpi: '8 wks', label: 'time to impact' },
        { kpi: '−15%', label: 'CAC change' }
      ]
    }
  ];
  const active = items.find((i) => i.key === open) || items[0];

  return (
    <section id="programs" className="py-20 bg-neutral-50 border-y border-neutral-200">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-10 flex items-center justify-between">
          <h2 className="text-3xl sm:text-5xl font-semibold tracking-tight">Programs for Early‑Stage B2B SaaS</h2>
          <a href="#contact" className="text-neutral-700 underline">Book a call</a>
        </div>

        <div className="grid lg:grid-cols-2 gap-10 items-start">
          <div className="space-y-3">
            {items.map((it) => (
              <div key={it.key} className={`rounded-2xl border ${open === it.key ? 'border-neutral-900 bg-white' : 'border-neutral-200 bg-white'}`}>
                <button
                  className="w-full text-left px-5 py-4 flex items-center justify-between"
                  onClick={() => setOpen(it.key)}
                >
                  <span className="font-medium">{it.title}</span>
                  <span className="ml-4 inline-flex h-7 w-7 items-center justify-center rounded-full border border-neutral-300">
                    {open === it.key ? '−' : '+'}
                  </span>
                </button>
                {open === it.key && (
                  <div className="px-5 pb-5 pt-0 text-neutral-700">
                    <p>{it.blurb}</p>
                    <ul className="mt-4 space-y-2 list-disc pl-5">
                      {it.bullets.map((b) => (
                        <li key={b}>{b}</li>
                      ))}
                    </ul>
                    <div className="mt-5 flex gap-3">
                      <Button href="#contact" className="rounded-2xl px-5">Start this program</Button>
                      <Button href="#about" variant="outline" className="rounded-2xl px-5">See wins</Button>
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>

          <div className="rounded-3xl overflow-hidden border border-neutral-200 bg-white">
            <div className="p-6">
              <h3 className="text-xl font-semibold">What success looks like</h3>
              <p className="mt-2 text-neutral-700">{active.blurb}</p>
              <div className="mt-4 grid sm:grid-cols-3 gap-3">
                {active.stats.map((s) => (
                  <Stat key={s.label} kpi={s.kpi} label={s.label} />
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="mt-10 flex gap-3">
          <Button href="#contact" className="rounded-2xl px-6 py-4 text-base">Book a discovery call</Button>
          <Button href="#about" variant="outline" className="rounded-2xl px-6 py-4 text-base">See case studies</Button>
        </div>
      </div>
    </section>
  );
}

function Testimonials() {
  const quotes = [
    {
      quote: 'We needed signal fast. Achindh helped us clarify ICP and ship a focused ABM pilot that created meetings within weeks.',
      name: 'Founder, NimbusCloud (Seed)'
    },
    {
      quote: 'Our lifecycle was leaky. His scoring + routing tune-up was the unlock for consistent SQLs without spiking spend.',
      name: 'Head of Marketing, BrightStack (Series A)'
    },
    {
      quote: 'Pragmatic, fast, and data-driven. We finally have a repeatable flow from trials to paid.',
      name: 'Founder, AltoWorks (Pre‑A)'
    },
    {
      quote: 'Achindh gave us clarity on positioning and a simple plan that aligned marketing and sales within a month.',
      name: 'Co‑founder, ClearPath (Seed)'
    },
    {
      quote: 'His ABM sprint created early enterprise traction and got us our first 10 meetings with target logos.',
      name: 'Growth Lead, ZenithOps (Series A)'
    },
    {
      quote: 'From messy funnels to predictable SQLs. Achindh’s lifecycle tune‑up was a turning point for us.',
      name: 'Founder, NovaSuite (Seed)'
    }
  ];
  return (
    <section className="py-20 bg-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-8 flex items-center justify-between">
          <h2 className="text-2xl sm:text-4xl font-semibold tracking-tight">Founder’s Say</h2>
        </div>
        <div className="grid md:grid-cols-3 gap-6">
          {quotes.map((q, i) => (
            <blockquote key={i} className="rounded-3xl border border-neutral-200 bg-neutral-50 p-6">
              <p className="text-neutral-800">“{q.quote}”</p>
              <footer className="mt-4 text-sm text-neutral-600">{q.name}</footer>
            </blockquote>
          ))}
        </div>
      </div>
    </section>
  );
}

function AboutSection() {
  return (
    <section id="about" className="py-24 bg-neutral-50 border-y border-neutral-200">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center">
        <h2 className="text-3xl sm:text-5xl font-semibold tracking-tight mb-6">Meet Achindh</h2>
        <p className="mt-2 text-neutral-700 max-w-2xl mx-auto">
          Achindh M S is a fractional marketer and demand generation consultant helping early‑stage B2B SaaS founders build the pipeline engines that turn interest into revenue.
        </p>
        <p className="mt-3 text-neutral-600 max-w-2xl mx-auto">
          He has worked with Webex, Qoruz, Hashfame, CertifyMe, Sprinto, Openly, and Thinkific.
        </p>
      </div>
    </section>
  );
}

function Contact() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [company, setCompany] = useState("");
  const [message, setMessage] = useState("");

  function handleSubmit(e) {
    e.preventDefault();
    const subject = encodeURIComponent("Inquiry: Fractional Marketing");
    const body = encodeURIComponent(`Name: ${name}
Email: ${email}
Company/Role: ${company}

Message:
${message}`);
    window.location.href = `mailto:achindh@example.com?subject=${subject}&body=${body}`;
  }

  return (
    <section id="contact" className="py-20 bg-white">
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8 text-center">
        <h2 className="text-3xl sm:text-5xl font-semibold tracking-tight">Let’s connect</h2>
        <p className="mt-4 text-neutral-700">Tell me about your project and I’ll reply soon.</p>
        <form className="mt-8 grid gap-4 text-left" onSubmit={handleSubmit}>
          <div className="grid sm:grid-cols-2 gap-4">
            <input value={name} onChange={(e) => setName(e.target.value)} className="rounded-2xl border border-neutral-300 px-4 py-3 focus:outline-none focus:ring-2 focus:ring-black" placeholder="Your name" required />
            <input value={email} onChange={(e) => setEmail(e.target.value)} type="email" className="rounded-2xl border border-neutral-300 px-4 py-3 focus:outline-none focus:ring-2 focus:ring-black" placeholder="Your email" required />
          </div>
          <input value={company} onChange={(e) => setCompany(e.target.value)} className="rounded-2xl border border-neutral-300 px-4 py-3 focus:outline-none focus:ring-2 focus:ring-black" placeholder="Company & role" />
          <textarea value={message} onChange={(e) => setMessage(e.target.value)} className="rounded-2xl border border-neutral-300 px-4 py-3 h-28 focus:outline-none focus:ring-2 focus:ring-black" placeholder="What problem are we solving?" />
          <Button className="rounded-2xl px-6 py-4 text-base justify-center">Send inquiry</Button>
        </form>
        <p className="mt-2 text-xs text-neutral-500">Prefer WhatsApp? <a href="#contact" className="underline">Message me</a> for a quick response.</p>
      </div>
    </section>
  );
}

function Footer() {
  const social = [
    { label: "IG", href: "#" },
    { label: "X", href: "#" },
    { label: "LI", href: "https://www.linkedin.com/in/achindh/" },
    { label: "YT", href: "#" },
    { label: "@", href: "mailto:achindh@example.com" }
  ];
  return (
    <footer className="border-t border-neutral-200 bg-neutral-50">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="text-sm text-neutral-600">© {new Date().getFullYear()} ACHINDH M S. All rights reserved.</div>
          <div className="flex items-center gap-3">
            {social.map((s, i) => (
              <a key={i} href={s.href} className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-neutral-300 bg-white hover:bg-neutral-100 text-xs font-medium" aria-label={s.label}>
                {s.label}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}

// --- Small UI primitives ---
function Button({ href, variant = "default", size = "md", className = "", children, ...props }) {
  const base = "inline-flex items-center justify-center rounded-2xl whitespace-nowrap transition-colors";
  const variants = {
    default: "bg-black text-white hover:bg-neutral-800",
    outline: "border border-neutral-300 bg-white text-neutral-900 hover:bg-neutral-100",
    link: "text-neutral-700 underline hover:opacity-80"
  };
  const sizes = {
    sm: "px-4 py-2 text-sm",
    md: "px-6 py-3 text-base",
    lg: "px-7 py-4 text-lg"
  };
  const cls = `${base} ${variants[variant] || variants.default} ${sizes[size] || sizes.md} ${className}`.trim();
  return href ? (
    <a href={href} className={cls} {...props}>{children}</a>
  ) : (
    <button type="submit" className={cls} {...props}>{children}</button>
  );
}

function Stat({ kpi, label, className = '' }) {
  return (
    <div className={`rounded-2xl border border-neutral-200 bg-white p-5 text-center ${className}`.trim()}>
      <div className="text-2xl font-semibold tracking-tight">{kpi}</div>
      <div className="text-xs uppercase tracking-[0.2em] text-neutral-500 mt-1">{label}</div>
    </div>
  );
}
