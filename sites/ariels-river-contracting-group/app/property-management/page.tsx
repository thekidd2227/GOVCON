import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Outsourced Apartment Turn Coordination for Multifamily | ARCG",
  description: "ARCG schedules approved vendors, follows up on open work, and alerts leasing when a move-in date is at risk.",
  alternates: { canonical: "https://www.arivergroup.com/property-management" },
  openGraph: {
    title: "Keep maintenance on the tools. | ARCG",
    description: "Outsourced apartment turn coordination for multifamily teams.",
    url: "https://www.arivergroup.com/property-management",
    images: ["https://www.arivergroup.com/images/property-management/exterior-dusk-1672.webp"],
  },
};

const CONTACT_EMAIL = "info@arivergroup.com";
const INQUIRY_URL = "https://arcgsystems.com/property-management#inquiry";
// Palette (route-level)
const LIMESTONE = "#F2EEE6";
const LIMESTONE_DEEP = "#E8E1D3";
const INK = "#25272B";
const INK_SOFT = "#4D5056";
const BRASS = "#6F5316"; // brass on light surfaces (>= 5:1 on limestone and the deeper band)
const BRASS_LIGHT = "#D4AE5A"; // brass on dark/photo surfaces
const NAVY = "#112F69"; // sampled from the dusk sky so the mobile hero blends into the photo

const serif = { fontFamily: "var(--font-display)" } as const;
const IMG = "/images/property-management";

/**
 * Property manager + contractor photo for the scheduling / follow-through section.
 * Variants: vendor-scheduling-{640,960,1280,1672}.webp + vendor-scheduling-1672.jpg.
 * Set to null to fall back to the text-only layout.
 */
const VENDOR_PHOTO: { name: string; alt: string } | null = {
  name: "vendor-scheduling",
  alt: "A property manager in a dark blazer holds a printed sheet and points to a cabinet hinge while a contractor in a tan cap and work shirt leans over the counter to look, in a finished apartment kitchen with a window view of a domed building in the distance.",
};

interface PhotoProps {
  name: string;
  alt: string;
  sizes: string;
  eager?: boolean;
  className?: string;
  objectPosition?: string;
}

function Photo({ name, alt, sizes, eager = false, className = "", objectPosition }: PhotoProps) {
  return (
    <picture>
      <img
        src={`${IMG}/${name}-1280.webp`}
        alt={alt}
        width={1672}
        height={941}
        className={className}
        style={objectPosition ? { objectPosition } : undefined}
        sizes={sizes}
        loading={eager ? "eager" : "lazy"}
        decoding="async"
      />
    </picture>
  );
}

const coverage = [
  {
    key: "pilot",
    label: "One-community pilot",
    tag: "Primary offer",
    body: "ARCG coordinates apartment turns for one community, working with your existing vendors, onsite team, and tools. You see how the work runs before deciding on anything further.",
  },
  {
    key: "temporary",
    label: "Temporary or peak-season coverage",
    tag: "",
    body: "Added coordination for a staffing gap, a leave, or a seasonal run of move-outs, for the period you need it.",
  },
  {
    key: "recurring",
    label: "Recurring coordination",
    tag: "",
    body: "Ongoing turn coordination for a community or small portfolio, within a scope we agree on together.",
  },
];

function ArrowRight({ className }: { className: string }) {
  return <svg aria-hidden="true" className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M5 12h14m-7-7 7 7-7 7" /></svg>;
}

export default function PropertyManagement() {
  const ctaDark =
    "inline-flex items-center justify-center gap-2 rounded-full bg-[#25272B] px-7 py-4 text-sm font-bold text-white transition hover:bg-black focus:outline-none focus-visible:ring-2 focus-visible:ring-[#6F5316] focus-visible:ring-offset-2 focus-visible:ring-offset-[#F2EEE6]";

  return (
    <div style={{ backgroundColor: LIMESTONE, color: INK }} className="min-h-screen font-sans antialiased">

      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded focus:bg-white focus:px-4 focus:py-2 focus:text-[#25272B]"
      >
        Skip to content
      </a>

      {/* HERO — dusk exterior, full bleed. Header sits on top of it. */}
      <section
        className="relative flex flex-col text-white md:min-h-[clamp(640px,100svh,920px)]"
        style={{ backgroundColor: NAVY }}
        aria-labelledby="pm-hero"
      >
        <header className="relative z-20 mx-auto flex w-full max-w-7xl items-center justify-between px-5 py-5 sm:px-8 lg:px-10">
          <Link href="/" className="group flex flex-col leading-none focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AE5A]">
            <span className="text-xl font-semibold tracking-tight text-white" style={serif}>
              ARCG Systems
            </span>
            <span className="mt-1.5 hidden text-[10px] font-semibold uppercase tracking-[0.2em] sm:block" style={{ color: BRASS_LIGHT }}>
              Apartment Turn Coordination
            </span>
          </Link>
          <a
            href="#inquiry"
            className="whitespace-nowrap rounded-full border border-white/70 px-4 py-2 text-xs font-bold text-white transition hover:bg-white hover:text-[#25272B] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AE5A] sm:px-5 sm:text-sm"
          >
            Discuss coverage
          </a>
        </header>

        {/* Photo: absolute full-bleed on desktop; stacked below the copy on mobile with its own art-directed crop */}
        <div className="relative order-2 -mt-4 md:absolute md:inset-0 md:order-none md:mt-0">
          <picture>
            <source media="(max-width: 767px)" srcSet={`${IMG}/exterior-dusk-mobile-780.webp`} />
            <img
              src={`${IMG}/exterior-dusk-1672.webp`}
              alt="A brick-and-limestone apartment building at dusk with its windows and entrance lit warmly, under a deep blue sky with a domed building faintly visible on the distant skyline."
              width={1672}
              height={941}
              className="block h-auto w-full md:h-full md:object-cover md:[object-position:25%_50%]"
              fetchPriority="high"
              decoding="async"
            />
          </picture>
          {/* mobile: blend the photo up into the copy block */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-0 h-20 md:hidden"
            style={{ background: `linear-gradient(to bottom, ${NAVY}, rgba(17,47,105,0))` }}
          />
          {/* desktop: subtle left-side gradient only where the headline sits */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 hidden md:block"
            style={{
              background:
                "linear-gradient(90deg, rgba(8,22,56,0.62) 0%, rgba(8,22,56,0.38) 34%, rgba(8,22,56,0.12) 52%, rgba(8,22,56,0) 64%)",
            }}
          />
        </div>

        <div className="relative z-10 order-1 mx-auto flex w-full max-w-7xl flex-1 items-center px-5 pb-6 pt-2 sm:px-8 md:pb-24 md:pt-8 lg:px-10">
          <div className="max-w-[30rem]">
            <p className="text-[11px] font-semibold uppercase tracking-[0.16em] sm:text-xs sm:tracking-[0.2em]" style={{ color: BRASS_LIGHT }}>
              Outsourced Apartment Turn Coordination
            </p>
            <h1
              id="pm-hero"
              className="mt-4 text-[2.5rem] font-medium leading-[1.05] tracking-tight sm:mt-5 sm:text-6xl lg:text-[4.25rem]"
              style={serif}
            >
              Keep maintenance on the tools.
            </h1>
            <p className="mt-4 text-base leading-relaxed text-white/90 sm:mt-6 sm:text-lg">
              ARCG coordinates apartment turns for multifamily teams. We schedule approved vendors, follow up on open
              work, and alert leasing when a move-in date is at risk.
            </p>
            <a
              href="#inquiry"
              className="mt-6 inline-flex items-center justify-center gap-2 rounded-full px-6 py-3.5 text-sm font-bold text-[#25272B] transition hover:brightness-110 focus:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#112F69] sm:mt-8 sm:px-7 sm:py-4"
              style={{ backgroundColor: BRASS_LIGHT }}
            >
              Discuss coverage for one community <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>
        </div>
      </section>

      <main id="main">
        {/* 01 — fieldwork (maintenance inspection photo) */}
        <section className="py-20 sm:py-28" aria-labelledby="pm-field">
          <div className="mx-auto grid max-w-7xl items-center gap-10 px-5 sm:px-8 lg:grid-cols-12 lg:gap-16 lg:px-10">
            <div className="overflow-hidden rounded-sm lg:col-span-7">
              <Photo
                name="maintenance-inspection"
                alt="A maintenance technician in a black cap and work jacket rests a hand on a painted door frame while holding a tablet, checking an apartment before move-in."
                sizes="(min-width: 1024px) 58vw, 100vw"
                className="h-auto w-full"
              />
            </div>
            <div className="lg:col-span-5">
              <p className="text-xs font-semibold uppercase tracking-[0.2em]" style={{ color: BRASS }}>
                Fieldwork stays fieldwork
              </p>
              <h2 id="pm-field" className="mt-4 text-3xl font-medium leading-tight sm:text-4xl" style={serif}>
                Your technicians belong in the units, not on the phone.
              </h2>
              <p className="mt-5 text-lg leading-relaxed" style={{ color: INK_SOFT }}>
                A turn pulls maintenance away from the work only they can do: chasing vendor arrival times, confirming
                access, updating the leasing office. ARCG takes that coordination on, so your onsite team can inspect,
                repair, and confirm readiness.
              </p>
            </div>
          </div>
        </section>

        {/* 02 — vendor scheduling, follow-through, escalation (photo 3 optional until supplied) */}
        <section className="py-20 sm:py-28" style={{ backgroundColor: LIMESTONE_DEEP }} aria-labelledby="pm-vendors">
          <div className="mx-auto grid max-w-7xl gap-10 px-5 sm:px-8 lg:grid-cols-12 lg:gap-16 lg:px-10">
            <div className="lg:sticky lg:top-10 lg:col-span-5 lg:self-start">
              <p className="text-xs font-semibold uppercase tracking-[0.2em]" style={{ color: BRASS }}>
                Scheduling, follow-through, escalation
              </p>
              <h2 id="pm-vendors" className="mt-4 text-3xl font-medium leading-tight sm:text-4xl" style={serif}>
                Someone owns the next step on every turn.
              </h2>
              <p className="mt-5 text-lg leading-relaxed" style={{ color: INK_SOFT }}>
                We work with the approved vendors you already use and keep every open item moving until it&rsquo;s done.
              </p>
            </div>
            <div className="lg:col-span-7">
              {VENDOR_PHOTO && (
                <div className="mb-10 overflow-hidden rounded-sm">
                  <Photo
                    name={VENDOR_PHOTO.name}
                    alt={VENDOR_PHOTO.alt}
                    sizes="(min-width: 1024px) 58vw, 100vw"
                    className="h-auto w-full"
                  />
                </div>
              )}
              <ol className="divide-y divide-[#25272B]/20 border-y border-[#25272B]/20">
                {[
                  ["Scheduling and confirmations", "Approved vendors are scheduled and confirmed, and the onsite team knows who is arriving and when."],
                  ["Follow-up on open work", "Open items get chased and tracked to completion, so work doesn’t sit unnoticed between visits."],
                  ["Escalation and move-in risk alerts", "When something slips, the right person hears about it, and leasing is told when a move-in date is at risk."],
                ].map(([title, body], i) => (
                  <li key={title} className="grid grid-cols-[2.5rem_1fr] gap-4 py-6">
                    <span className="text-xl" style={{ ...serif, color: BRASS }}>
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <div>
                      <h3 className="text-xl font-medium" style={serif}>
                        {title}
                      </h3>
                      <p className="mt-2 leading-relaxed" style={{ color: INK_SOFT }}>
                        {body}
                      </p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </section>

        {/* 03 — division of work + founder experience (used once) */}
        <section className="py-20 sm:py-28" aria-labelledby="pm-division">
          <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
            <p className="text-xs font-semibold uppercase tracking-[0.2em]" style={{ color: BRASS }}>
              Who does what
            </p>
            <h2 id="pm-division" className="mt-4 max-w-3xl text-3xl font-medium leading-tight sm:text-4xl" style={serif}>
              A human-led service that starts with your vendors, your team, and your tools.
            </h2>
            <div className="mt-12 grid gap-10 md:grid-cols-3 md:gap-8">
              {[
                ["ARCG", "Owns scheduling, confirmations, vendor follow-up, status tracking, and escalation within the agreed scope."],
                ["Maintenance and approved vendors", "Perform the onsite work."],
                ["Property management and onsite team", "Property management retains spending and scope approvals. The onsite team confirms final readiness."],
              ].map(([who, what]) => (
                <div key={who} className="border-t-2 pt-5" style={{ borderColor: BRASS }}>
                  <h3 className="text-xl font-medium" style={serif}>
                    {who}
                  </h3>
                  <p className="mt-3 leading-relaxed" style={{ color: INK_SOFT }}>
                    {what}
                  </p>
                </div>
              ))}
            </div>

            <figure className="mt-16 grid items-start gap-8 border-t-2 pt-10 md:grid-cols-[auto_1fr] md:gap-14" style={{ borderColor: BRASS }}>
              <div>
                <p className="text-6xl font-medium leading-none tracking-tight sm:text-7xl lg:text-8xl" style={{ ...serif, color: BRASS }}>
                  13,000+
                </p>
                <p className="mt-3 text-xs font-semibold uppercase tracking-[0.2em]" style={{ color: INK_SOFT }}>
                  apartment turns coordinated
                  <br />
                  across communities
                </p>
              </div>
              <div className="max-w-2xl">
                <blockquote className="space-y-4 text-xl leading-relaxed sm:text-2xl" style={serif}>
                  <p>
                    That many units made ready for the next resident, across many communities and management teams, is
                    the experience behind every turn we coordinate for you.
                  </p>
                  <p>
                    Your maintenance team stays on the fieldwork while we handle the scheduling, vendor follow-up and
                    status tracking around it.
                  </p>
                </blockquote>
                <figcaption className="mt-4 text-sm" style={{ color: INK_SOFT }}>
                  Approximate cumulative total, including work by ARCG&rsquo;s leadership before ARCG was founded.
                </figcaption>
              </div>
            </figure>
          </div>
        </section>

        {/* 04 — coverage options */}
        <section id="coverage" className="py-20 sm:py-28" style={{ backgroundColor: LIMESTONE_DEEP }} aria-labelledby="pm-coverage">
          <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
            <p className="text-xs font-semibold uppercase tracking-[0.2em]" style={{ color: BRASS }}>
              Coverage options
            </p>
            <h2 id="pm-coverage" className="mt-4 max-w-3xl text-3xl font-medium leading-tight sm:text-4xl" style={serif}>
              Start with one community.
            </h2>
            <div className="mt-12 grid gap-6 lg:grid-cols-12">
              {coverage.map((c) => {
                const primary = c.key === "pilot";
                return (
                  <div
                    key={c.key}
                    className={`rounded-sm p-8 ${primary ? "lg:col-span-6" : "lg:col-span-3"}`}
                    style={
                      primary
                        ? { backgroundColor: INK, color: "#fff" }
                        : { backgroundColor: LIMESTONE, border: `1px solid rgba(37,39,43,0.2)` }
                    }
                  >
                    {c.tag && (
                      <p className="text-xs font-semibold uppercase tracking-[0.2em]" style={{ color: BRASS_LIGHT }}>
                        {c.tag}
                      </p>
                    )}
                    <h3 className={`${c.tag ? "mt-3" : ""} text-2xl font-medium leading-snug`} style={serif}>
                      {c.label}
                    </h3>
                    <p className="mt-4 leading-relaxed" style={{ color: primary ? "rgba(255,255,255,0.88)" : INK_SOFT }}>
                      {c.body}
                    </p>
                    {primary && (
                      <a
                        href="#inquiry"
                        className="mt-7 inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-bold text-[#25272B] transition hover:brightness-110 focus:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#25272B]"
                        style={{ backgroundColor: BRASS_LIGHT }}
                      >
                        Discuss coverage for one community <ArrowRight className="h-4 w-4" aria-hidden="true" />
                      </a>
                    )}
                  </div>
                );
              })}
            </div>
            <p className="mt-8 text-sm" style={{ color: INK_SOFT }}>
              Pricing is quote-based and set per community after a short conversation.
            </p>
          </div>
        </section>

        {/* 05 — close: move-in-ready apartment beside the coverage CTA + inquiry */}
        <section id="inquiry" className="py-20 sm:py-28" aria-labelledby="pm-inquiry">
          <div className="mx-auto grid max-w-7xl items-start gap-10 px-5 sm:px-8 lg:grid-cols-12 lg:gap-16 lg:px-10">
            <div className="overflow-hidden rounded-sm lg:sticky lg:top-8 lg:col-span-7">
              <Photo
                name="move-in-ready-apartment"
                alt="A move-in-ready apartment seen through an open door: wood-look flooring in afternoon sun, a large black-framed window onto trees, and a dark kitchen island under two brass pendant lights."
                sizes="(min-width: 1024px) 58vw, 100vw"
                className="h-auto w-full"
              />
            </div>
            <div className="lg:col-span-5">
              <p className="text-xs font-semibold uppercase tracking-[0.2em]" style={{ color: BRASS }}>
                Discuss coverage
              </p>
              <h2 id="pm-inquiry" className="mt-4 text-3xl font-medium leading-tight sm:text-4xl" style={serif}>
                Tell us about one community.
              </h2>
              <p className="mt-4 text-lg leading-relaxed" style={{ color: INK_SOFT }}>
                A few details are enough to start. We&rsquo;ll reply to your work email.
              </p>

              <a href={INQUIRY_URL} className={`mt-8 ${ctaDark}`}>
                Open the coverage inquiry form <ArrowRight className="h-4 w-4" />
              </a>
            </div>
          </div>
        </section>
      </main>

      {/* Route-level footer */}
      <footer style={{ backgroundColor: INK, color: "#E9E4D9" }}>
        <div className="mx-auto flex max-w-7xl flex-col gap-8 px-5 py-12 sm:px-8 md:flex-row md:items-end md:justify-between lg:px-10">
          <div>
            <p className="text-xl font-semibold text-white" style={serif}>
              ARCG Systems
            </p>
            <p className="mt-2 max-w-sm text-sm leading-relaxed text-[#CFC9BC]">
              Outsourced apartment turn coordination for multifamily teams.
            </p>
            <p className="mt-4 text-xs text-[#B9B3A6]">An operating brand of Ariel&rsquo;s River Contracting Group LLC</p>
          </div>
          <nav aria-label="Footer" className="flex flex-wrap gap-x-6 gap-y-3 text-sm">
            <a href={`mailto:${CONTACT_EMAIL}`} className="text-white underline-offset-4 hover:underline focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AE5A]">
              {CONTACT_EMAIL}
            </a>
            <Link href="/" className="text-[#E9E4D9] underline-offset-4 hover:underline focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AE5A]">
              ARCG home
            </Link>
            <Link href="https://arcgsystems.com/privacy" className="text-[#E9E4D9] underline-offset-4 hover:underline focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AE5A]">
              Privacy
            </Link>
            <Link href="https://arcgsystems.com/terms" className="text-[#E9E4D9] underline-offset-4 hover:underline focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AE5A]">
              Terms
            </Link>
          </nav>
        </div>
      </footer>
    </div>
  );
}
