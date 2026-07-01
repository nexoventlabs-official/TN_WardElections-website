import { Link, createFileRoute } from "@tanstack/react-router";
import heroImg from "@/assets/tn-hero.jpg";
import voteImg from "@/assets/tn-vote.jpg";
import templeImg from "@/assets/tn-temple.jpg";
import wardImg from "@/assets/tn-ward.jpg";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Tamil Nadu Ward Elections 2026 | Vote for Your Ward" },
      { name: "description", content: "Official portal for Tamil Nadu Ward Elections. Find your ward, verify voter ID, meet candidates, and track results across all 38 districts." },
      { property: "og:title", content: "Tamil Nadu Ward Elections 2026" },
      { property: "og:description", content: "Democracy at your doorstep. Every ward. Every voice. Every vote." },
      { property: "og:image", content: heroImg },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <div className="min-h-screen bg-background text-foreground font-sans">
      <Navbar />
      <Hero />
      <StatsStrip />
      <WardFinder />
      <Timeline />
      <DistrictGrid />
      <VoterGuide />
      <Footer />
    </div>
  );
}

function Emblem() {
  return (
    <div className="flex items-center gap-3">
      <div className="relative h-11 w-11 shrink-0">
        <div className="absolute inset-0 rounded-full bg-[var(--saffron)]" />
        <div className="absolute inset-[3px] rounded-full bg-[var(--deep-maroon)] flex items-center justify-center">
          <svg viewBox="0 0 32 32" className="h-6 w-6 text-[var(--saffron)]" fill="none" stroke="currentColor" strokeWidth="2">
            <circle cx="16" cy="16" r="6" />
            {Array.from({ length: 12 }).map((_, i) => {
              const a = (i * Math.PI) / 6;
              return (
                <line
                  key={i}
                  x1={16 + Math.cos(a) * 8}
                  y1={16 + Math.sin(a) * 8}
                  x2={16 + Math.cos(a) * 13}
                  y2={16 + Math.sin(a) * 13}
                  strokeLinecap="round"
                />
              );
            })}
          </svg>
        </div>
      </div>
      <div className="leading-tight">
        <div className="font-display text-lg font-bold text-[var(--ivory)] tracking-tight">
          Tamil Nadu Ward Elections
        </div>
        <div className="text-[10px] uppercase tracking-[0.25em] text-[var(--saffron)]">
          தமிழ்நாடு வார்டு தேர்தல்
        </div>
      </div>
    </div>
  );
}

function Navbar() {
  const links = ["Find Your Ward", "Candidates", "Timeline", "Districts", "Voter Guide"];
  return (
    <header className="absolute top-0 left-0 right-0 z-30">
      <div className="mx-auto max-w-7xl px-6 py-5 flex items-center justify-between">
        <Emblem />
        <nav className="hidden lg:flex items-center gap-8">
          {links.map((l) => (
            <a key={l} href={`#${l.toLowerCase().replace(/\s+/g, "-")}`} className="text-sm font-medium text-[var(--ivory)]/80 hover:text-[var(--saffron)] transition-colors">
              {l}
            </a>
          ))}
        </nav>
        <button className="rounded-full bg-[var(--saffron)] text-[var(--deep-maroon)] px-5 py-2.5 text-sm font-semibold hover:brightness-110 transition">
          Register to Vote
        </button>
      </div>
    </header>
  );
}

function Hero() {
  return (
    <section className="relative min-h-[100svh] w-full overflow-hidden">
      <img
        src={heroImg}
        alt="Tamil Nadu landmarks at sunset"
        width={1920}
        height={1280}
        className="absolute inset-0 h-full w-full object-cover"
      />
      <div className="absolute inset-0" style={{ background: "var(--gradient-hero)" }} />
      <div className="absolute inset-0 bg-gradient-to-r from-[var(--deep-maroon)]/80 via-transparent to-transparent" />

      <div className="relative z-10 mx-auto max-w-7xl px-6 pt-40 pb-24 min-h-[100svh] flex flex-col justify-end">
        <div className="max-w-3xl">
          <div className="inline-flex items-center gap-2 rounded-full border border-[var(--saffron)]/40 bg-[var(--ink)]/40 backdrop-blur px-4 py-1.5 text-xs font-medium text-[var(--saffron)] uppercase tracking-[0.2em]">
            <span className="h-1.5 w-1.5 rounded-full bg-[var(--saffron)] animate-pulse" />
            Election 2026 · Nomination Live
          </div>
          <h1 className="mt-6 font-display text-5xl md:text-7xl lg:text-8xl font-black text-[var(--ivory)] leading-[0.95] tracking-tight">
            Every Ward.
            <br />
            <span className="text-[var(--saffron)]">Every Voice.</span>
            <br />
            Every Vote.
          </h1>
          <p className="mt-6 max-w-xl text-lg text-[var(--ivory)]/80 leading-relaxed">
            The official portal for Tamil Nadu's ward-level elections. Find your booth, meet your candidates, and shape the future of your street, your village, your city.
          </p>
          <div className="mt-10 flex flex-wrap gap-4">
            <a href="#find-your-ward" className="rounded-full bg-[var(--saffron)] text-[var(--deep-maroon)] px-8 py-4 text-base font-semibold hover:brightness-110 transition shadow-[0_10px_30px_-10px_oklch(0.72_0.19_55_/_0.6)]">
              Find your ward →
            </a>
            <a href="#voter-guide" className="rounded-full border border-[var(--ivory)]/30 text-[var(--ivory)] px-8 py-4 text-base font-semibold hover:bg-[var(--ivory)]/10 transition">
              Voter guide
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

function StatsStrip() {
  const stats = [
    { n: "38", l: "Districts" },
    { n: "12,838", l: "Wards" },
    { n: "6.28 Cr", l: "Registered Voters" },
    { n: "68,000+", l: "Polling Booths" },
  ];
  return (
    <section className="bg-[var(--deep-maroon)] text-[var(--ivory)] border-y border-[var(--saffron)]/20">
      <div className="mx-auto max-w-7xl px-6 py-10 grid grid-cols-2 md:grid-cols-4 gap-8">
        {stats.map((s) => (
          <div key={s.l} className="text-center md:text-left">
            <div className="font-display text-4xl md:text-5xl font-bold text-[var(--saffron)]">{s.n}</div>
            <div className="mt-1 text-xs uppercase tracking-[0.2em] text-[var(--ivory)]/70">{s.l}</div>
          </div>
        ))}
      </div>
    </section>
  );
}

function WardFinder() {
  return (
    <section id="find-your-ward" className="mx-auto max-w-7xl px-6 py-24 md:py-32">
      <div className="grid lg:grid-cols-2 gap-16 items-center">
        <div>
          <div className="text-xs uppercase tracking-[0.3em] text-[var(--maroon)] font-semibold">
            Step 01 · Locate
          </div>
          <h2 className="mt-4 font-display text-4xl md:text-6xl font-bold text-[var(--ink)] leading-tight">
            Find your ward in <span className="text-[var(--maroon)]">30 seconds.</span>
          </h2>
          <p className="mt-6 text-lg text-muted-foreground max-w-lg">
            Enter your voter ID or address. We'll map you to your polling booth, ward number, and current elected representative.
          </p>

          <div className="mt-10 rounded-2xl bg-card border border-border p-6 shadow-[var(--shadow-card)]">
            <label className="text-xs uppercase tracking-wider text-muted-foreground font-semibold">
              Voter EPIC ID
            </label>
            <div className="mt-3 flex gap-3">
              <input
                type="text"
                placeholder="e.g. TN/01/234/567890"
                className="flex-1 rounded-lg border border-border bg-background px-4 py-3.5 text-base focus:outline-none focus:ring-2 focus:ring-[var(--saffron)]"
              />
              <button className="rounded-lg bg-[var(--maroon)] text-[var(--ivory)] px-6 py-3.5 font-semibold hover:bg-[var(--deep-maroon)] transition">
                Search
              </button>
            </div>
            <div className="mt-4 text-xs text-muted-foreground">
              Don't have your EPIC? <a className="text-[var(--maroon)] underline underline-offset-2" href="#">Search by address</a>
            </div>
          </div>
        </div>

        <div className="relative">
          <div className="absolute -inset-4 rounded-3xl bg-[var(--gradient-saffron)] opacity-20 blur-2xl" />
          <div className="relative rounded-3xl overflow-hidden shadow-[var(--shadow-elegant)] aspect-[4/5]">
            <img src={voteImg} alt="Voter with inked finger" loading="lazy" width={1024} height={1024} className="h-full w-full object-cover" />
            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[var(--deep-maroon)] to-transparent p-8">
              <div className="text-[var(--saffron)] text-xs uppercase tracking-[0.3em] font-semibold">Your Right</div>
              <div className="mt-2 font-display text-2xl text-[var(--ivory)] font-bold">One inked finger. One future.</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Timeline() {
  const items = [
    { d: "12 Jan 2026", t: "Notification", desc: "Election commission issues formal notification." },
    { d: "22 Jan 2026", t: "Nomination Closes", desc: "Final day for candidates to file nominations." },
    { d: "05 Feb 2026", t: "Polling Day", desc: "Booths open 7 AM – 6 PM across all wards." },
    { d: "08 Feb 2026", t: "Counting & Results", desc: "Live results by ward, district, and party." },
  ];
  return (
    <section id="timeline" className="bg-[var(--muted)] py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-6">
        <div className="max-w-2xl">
          <div className="text-xs uppercase tracking-[0.3em] text-[var(--maroon)] font-semibold">Roadmap</div>
          <h2 className="mt-4 font-display text-4xl md:text-6xl font-bold text-[var(--ink)] leading-tight">
            Key dates for 2026.
          </h2>
        </div>

        <div className="mt-16 grid md:grid-cols-4 gap-6">
          {items.map((it, i) => (
            <div key={it.t} className="relative rounded-2xl bg-card p-8 border border-border shadow-[var(--shadow-card)] hover:-translate-y-1 transition">
              <div className="absolute -top-4 left-8 flex h-8 w-8 items-center justify-center rounded-full bg-[var(--maroon)] text-[var(--saffron)] font-display font-bold text-sm">
                {i + 1}
              </div>
              <div className="text-xs uppercase tracking-wider text-[var(--maroon)] font-semibold">{it.d}</div>
              <div className="mt-3 font-display text-xl font-bold text-[var(--ink)]">{it.t}</div>
              <p className="mt-2 text-sm text-muted-foreground leading-relaxed">{it.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function DistrictGrid() {
  const districts = [
    "Chennai", "Coimbatore", "Madurai", "Tiruchirappalli", "Salem", "Tirunelveli",
    "Vellore", "Erode", "Thanjavur", "Kanyakumari", "Dindigul", "Cuddalore",
  ];
  return (
    <section id="districts" className="mx-auto max-w-7xl px-6 py-24 md:py-32">
      <div className="grid lg:grid-cols-[1fr_1.4fr] gap-16 items-start">
        <div className="lg:sticky lg:top-24">
          <div className="text-xs uppercase tracking-[0.3em] text-[var(--maroon)] font-semibold">Coverage</div>
          <h2 className="mt-4 font-display text-4xl md:text-6xl font-bold text-[var(--ink)] leading-tight">
            From Kanyakumari to the Nilgiris.
          </h2>
          <p className="mt-6 text-lg text-muted-foreground">
            Every one of Tamil Nadu's 38 districts, mapped ward by ward. Local candidates. Local issues. Local accountability.
          </p>
          <div className="mt-8 rounded-2xl overflow-hidden aspect-[4/5] shadow-[var(--shadow-elegant)]">
            <img src={templeImg} alt="Meenakshi temple towers" loading="lazy" width={1024} height={1280} className="h-full w-full object-cover" />
          </div>
        </div>

        <div className="grid sm:grid-cols-2 gap-4">
          {districts.map((d, i) => (
            <a
              key={d}
              href="#"
              className="group flex items-center justify-between rounded-xl bg-card border border-border px-6 py-5 hover:border-[var(--saffron)] hover:bg-[var(--maroon)] hover:text-[var(--ivory)] transition-all"
            >
              <div className="flex items-center gap-4">
                <span className="font-display text-2xl font-bold text-[var(--saffron)] group-hover:text-[var(--saffron)]">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span className="font-semibold">{d}</span>
              </div>
              <span className="text-muted-foreground group-hover:text-[var(--saffron)] transition">→</span>
            </a>
          ))}
          <a href="#" className="sm:col-span-2 mt-2 text-center rounded-xl border-2 border-dashed border-[var(--maroon)]/30 py-5 font-semibold text-[var(--maroon)] hover:bg-[var(--maroon)]/5 transition">
            View all 38 districts →
          </a>
        </div>
      </div>
    </section>
  );
}

function VoterGuide() {
  const guides = [
    { t: "First-time voter?", desc: "Register your EPIC ID online in under 5 minutes." },
    { t: "Moved recently?", desc: "Update your address to vote in your current ward." },
    { t: "Know your candidate", desc: "Read affidavits, criminal records, and manifestos." },
  ];
  return (
    <section id="voter-guide" className="relative overflow-hidden bg-[var(--deep-maroon)] text-[var(--ivory)] py-24 md:py-32">
      <img src={wardImg} alt="Village panchayat gathering" loading="lazy" width={1280} height={1024} className="absolute inset-0 h-full w-full object-cover opacity-15" />
      <div className="absolute inset-0 bg-gradient-to-b from-[var(--deep-maroon)] via-[var(--deep-maroon)]/95 to-[var(--deep-maroon)]" />

      <div className="relative mx-auto max-w-7xl px-6">
        <div className="max-w-2xl">
          <div className="text-xs uppercase tracking-[0.3em] text-[var(--saffron)] font-semibold">Voter Guide</div>
          <h2 className="mt-4 font-display text-4xl md:text-6xl font-bold leading-tight">
            Democracy works when <span className="text-[var(--saffron)]">you show up.</span>
          </h2>
        </div>

        <div className="mt-16 grid md:grid-cols-3 gap-6">
          {guides.map((g, i) => (
            <div key={g.t} className="rounded-2xl border border-[var(--saffron)]/20 bg-[var(--ink)]/30 backdrop-blur p-8 hover:border-[var(--saffron)]/60 transition">
              <div className="font-display text-6xl font-black text-[var(--saffron)]/40">0{i + 1}</div>
              <div className="mt-4 font-display text-2xl font-bold">{g.t}</div>
              <p className="mt-3 text-[var(--ivory)]/75 leading-relaxed">{g.desc}</p>
              <a href="#" className="mt-6 inline-block text-sm font-semibold text-[var(--saffron)] hover:underline">
                Learn more →
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="bg-[var(--ink)] text-[var(--ivory)]/80">
      <div className="mx-auto max-w-7xl px-6 py-16 grid md:grid-cols-4 gap-10">
        <div className="md:col-span-2">
          <Emblem />
          <p className="mt-6 max-w-md text-sm text-[var(--ivory)]/60 leading-relaxed">
            An initiative for transparent local governance in Tamil Nadu. Managed under the State Election Commission's ward election framework.
          </p>
        </div>
        <div>
          <div className="text-xs uppercase tracking-[0.25em] text-[var(--saffron)] font-semibold">Voters</div>
          <ul className="mt-4 space-y-2 text-sm">
            <li><a href="#" className="hover:text-[var(--saffron)]">Register</a></li>
            <li><a href="#" className="hover:text-[var(--saffron)]">Find your booth</a></li>
            <li><a href="#" className="hover:text-[var(--saffron)]">Voter ID download</a></li>
          </ul>
        </div>
        <div>
          <div className="text-xs uppercase tracking-[0.25em] text-[var(--saffron)] font-semibold">Election</div>
          <ul className="mt-4 space-y-2 text-sm">
            <li><a href="#" className="hover:text-[var(--saffron)]">Candidates</a></li>
            <li><a href="#" className="hover:text-[var(--saffron)]">Results</a></li>
            <li><a href="#" className="hover:text-[var(--saffron)]">Model code</a></li>
          </ul>
        </div>
      </div>
      <div className="border-t border-[var(--ivory)]/10">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-center gap-4 px-6 py-4 text-xs text-[var(--ivory)]/50">
          <Link to="/privacy-policy" className="transition hover:text-[var(--saffron)]">
            Privacy Policy
          </Link>
          <Link to="/terms-and-conditions" className="transition hover:text-[var(--saffron)]">
            Terms & Conditions
          </Link>
        </div>
      </div>
      <div className="border-t border-[var(--ivory)]/10">
        <div className="mx-auto max-w-7xl px-6 py-6 flex flex-col md:flex-row items-center justify-between gap-3 text-xs text-[var(--ivory)]/50">
          <div>© 2026 Tamil Nadu Ward Elections · தமிழ்நாடு வார்டு தேர்தல்</div>
          <div>Vote. It's your right. It's your responsibility.</div>
        </div>
      </div>
    </footer>
  );
}
