import Image from "next/image";

const CONTACT_EMAIL = "m21newyork@gmail.com";

const navLinks = [
  { href: "#free", label: "Free site" },
  { href: "#pricing", label: "Pricing" },
  { href: "#contact", label: "Contact" },
];

const freeFeatures = [
  "Fully static, blazing-fast pages",
  "Built-in CMS so you can edit content yourself",
  "Mobile-responsive design",
  "Hosting-ready delivery",
];

const cmsBenefits = [
  {
    title: "Update in minutes, not days",
    text: "Change your hours, menu, prices, or photos yourself — no waiting on a developer.",
  },
  {
    title: "No code required",
    text: "Edit headlines, paragraphs, and images in a simple dashboard, like filling out a form.",
  },
  {
    title: "Your site stays fast & secure",
    text: "Visitors still get a lightning-fast static site; only you log in to manage content.",
  },
];

const pricingPlans = [
  {
    name: "Starter",
    price: "$0",
    suffix: "",
    tagline: "One-time build, no fee",
    popular: false,
    cta: "Request free site",
    mailSubject: "Free%20static%20site%20request",
    features: [
      { text: "1-page landing site", included: true },
      { text: "Mobile responsive", included: true },
      { text: "Basic CMS", included: true },
      { text: "Custom domain setup", included: false },
      { text: "SEO optimization", included: false },
      { text: "Monthly updates", included: false },
    ],
  },
  {
    name: "Growth",
    price: "$49",
    suffix: "/mo",
    tagline: "Build free + monthly care",
    popular: true,
    cta: "Get started",
    mailSubject: "Growth%20plan%20inquiry",
    features: [
      { text: "Up to 5 pages", included: true },
      { text: "Mobile responsive", included: true },
      { text: "Full CMS", included: true },
      { text: "Custom domain setup", included: true },
      { text: "SEO optimization", included: true },
      { text: "2 updates/month", included: true },
    ],
  },
  {
    name: "Pro",
    price: "$99",
    suffix: "/mo",
    tagline: "Full-service web presence",
    popular: false,
    cta: "Get started",
    mailSubject: "Pro%20plan%20inquiry",
    features: [
      { text: "Unlimited pages", included: true },
      { text: "Mobile responsive", included: true },
      { text: "Full CMS + blog", included: true },
      { text: "Custom domain setup", included: true },
      { text: "Advanced SEO", included: true },
      { text: "Unlimited updates", included: true },
    ],
  },
];

export default function Home() {
  return (
    <div className="min-h-screen">
      <header className="sticky top-0 z-50 border-b border-[var(--border)] bg-[var(--background)]/90 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
          <a href="#" className="text-lg font-semibold tracking-tight">
            <span className="text-[var(--accent)]">Inclusive</span>{" "}
            <span className="text-[var(--foreground)]">Web Services</span>
          </a>
          <nav className="hidden items-center gap-8 text-sm text-[var(--muted)] sm:flex">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="transition-colors hover:text-[var(--foreground)]"
              >
                {link.label}
              </a>
            ))}
          </nav>
          <a
            href="#contact"
            className="rounded-full bg-[var(--accent)] px-5 py-2.5 text-sm font-medium text-white transition hover:bg-[var(--accent-light)]"
          >
            Get in touch
          </a>
        </div>
      </header>

      <section className="hero-gradient relative overflow-hidden px-6 pb-20 pt-16 md:pb-28 md:pt-24">
        <div className="grid-pattern pointer-events-none absolute inset-0 opacity-40" />
        <div className="relative mx-auto max-w-6xl">
          <div className="float-badge mb-6 inline-flex items-center gap-2 rounded-full border border-[var(--border)] bg-[var(--card)] px-4 py-1.5 text-sm text-[var(--muted)] shadow-sm">
            <span className="h-2 w-2 rounded-full bg-[var(--accent-light)]" />
            Static sites with CMS — completely free
          </div>
          <h1 className="max-w-3xl text-4xl font-semibold leading-[1.1] tracking-tight text-[var(--foreground)] md:text-6xl">
            Professional websites &amp; apps,{" "}
            <span className="text-[var(--accent)]">without the agency price tag</span>
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-[var(--muted)]">
            I build fast static sites with a content management system at no cost.
            Need more? Ongoing care plans from $49/mo — cancel anytime.
          </p>
          <div className="mt-10 flex flex-wrap gap-4">
            <a
              href="#free"
              className="rounded-full bg-[var(--foreground)] px-8 py-3.5 text-sm font-medium text-white transition hover:opacity-90"
            >
              Claim your free site
            </a>
            <a
              href="#pricing"
              className="rounded-full border border-[var(--border)] bg-[var(--card)] px-8 py-3.5 text-sm font-medium text-[var(--foreground)] transition hover:border-[var(--accent)]"
            >
              See pricing
            </a>
          </div>
        </div>
      </section>

      <section id="free" className="scroll-mt-24 px-6 py-20 md:py-28">
        <div className="mx-auto max-w-6xl">
          <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
            <div>
              <p className="text-sm font-medium uppercase tracking-widest text-[var(--accent)]">
                Free tier
              </p>
              <h2 className="mt-3 text-3xl font-semibold tracking-tight md:text-4xl">
                Static website + CMS, on the house
              </h2>
              <p className="mt-4 text-lg leading-relaxed text-[var(--muted)]">
                Perfect for portfolios, small businesses, landing pages, and
                personal brands. You get a polished site and an easy way to update
                text, images, and pages — no developer needed for day-to-day edits.
              </p>
              <ul className="mt-8 space-y-3">
                {freeFeatures.map((feature) => (
                  <li
                    key={feature}
                    className="flex items-start gap-3 text-[var(--foreground)]"
                  >
                    <CheckIcon />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
              <a
                href="#contact"
                className="mt-10 inline-flex items-center gap-2 text-sm font-medium text-[var(--accent)] transition hover:gap-3"
              >
                Request your free site
                <span aria-hidden>→</span>
              </a>
            </div>
            <div className="relative">
              <div className="rounded-2xl border border-[var(--border)] bg-[var(--card)] p-8 shadow-xl shadow-black/5">
                <div className="flex items-baseline justify-between border-b border-[var(--border)] pb-6">
                  <span className="text-sm font-medium text-[var(--muted)]">
                    Static + CMS
                  </span>
                  <span className="text-5xl font-semibold tracking-tight text-[var(--accent)]">
                    $0
                  </span>
                </div>
                <p className="mt-6 text-[var(--muted)]">
                  No hidden fees. You pay nothing for the build — just reach out
                  and tell me about your project.
                </p>
                <div className="mt-8 space-y-3 rounded-xl bg-[var(--background)] p-4 font-mono text-xs text-[var(--muted)]">
                  <p>✓ Design tailored to your brand</p>
                  <p>✓ CMS for blogs, pages &amp; media</p>
                  <p>✓ Handoff docs so you stay in control</p>
                </div>
              </div>
              <div className="absolute -right-4 -top-4 rounded-lg bg-[var(--accent)] px-3 py-1.5 text-xs font-medium text-white shadow-lg md:-right-6">
                Most popular start
              </div>
            </div>
          </div>
          <div className="mt-20 overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--card)] shadow-lg shadow-black/5">
            <div className="grid lg:grid-cols-2">
              <div className="relative aspect-[16/10] bg-[var(--background)] lg:aspect-auto lg:min-h-[420px]">
                <Image
                  src="/cms-business-illustration.png"
                  alt="Diagram showing a business owner editing website content in a CMS dashboard, with changes appearing instantly on their live website"
                  fill
                  className="object-cover object-center"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                />
              </div>
              <div className="flex flex-col justify-center p-8 md:p-10 lg:p-12">
                <p className="text-sm font-medium uppercase tracking-widest text-[var(--accent)]">
                  What is a CMS?
                </p>
                <h3 className="mt-3 text-2xl font-semibold tracking-tight md:text-3xl">
                  A simple control panel for your website
                </h3>
                <p className="mt-4 leading-relaxed text-[var(--muted)]">
                  <strong className="font-medium text-[var(--foreground)]">
                    CMS
                  </strong>{" "}
                  stands for Content Management System. Think of it as the
                  &ldquo;back office&rdquo; of your site — you log in, edit text
                  and images, hit publish, and your live website updates
                  immediately. Perfect for shops, restaurants, salons, and any
                  business that needs to keep information fresh.
                </p>
                <ul className="mt-8 space-y-5">
                  {cmsBenefits.map((benefit) => (
                    <li key={benefit.title}>
                      <p className="font-medium text-[var(--foreground)]">
                        {benefit.title}
                      </p>
                      <p className="mt-1 text-sm leading-relaxed text-[var(--muted)]">
                        {benefit.text}
                      </p>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

        </div>
      </section>

      <section
        id="pricing"
        className="scroll-mt-24 border-y border-[var(--border)] bg-[var(--background)] px-6 py-20 md:py-28"
      >
        <div className="mx-auto max-w-6xl">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-sm font-semibold uppercase tracking-widest text-[var(--accent)]">
              Simple pricing
            </p>
            <h2 className="mt-3 text-3xl font-semibold tracking-tight text-[var(--foreground)] md:text-4xl">
              A site that works for your business
            </h2>
            <p className="mt-4 text-lg text-[var(--muted)]">
              No hidden fees. No lock-in. Cancel anytime.
            </p>
          </div>
          <div className="mt-14 grid gap-6 lg:grid-cols-3">
            {pricingPlans.map((plan) => (
              <PlanCard key={plan.name} plan={plan} email={CONTACT_EMAIL} />
            ))}
          </div>
          <p className="mt-10 text-center text-sm text-[var(--muted)]">
            All plans include hosting-ready delivery · No contracts · Built for
            small businesses
          </p>
        </div>
      </section>


      <section className="px-6 py-20 md:py-28">
        <div className="mx-auto max-w-6xl">
          <div className="grid gap-8 md:grid-cols-3">
            <StepCard number="01" title="Reach out" text="Tell me what you need — static site, dynamic app, or both. Share references if you have them." />
            <StepCard number="02" title="Build & iterate" text="I design and develop. You review; I revise as many times as it takes." />
            <StepCard number="03" title="Launch" text="You get production-ready code, docs, and a site or app you're proud to show off." />
          </div>
        </div>
      </section>

      <section
        id="contact"
        className="scroll-mt-24 px-6 pb-24 pt-8 md:pb-32"
      >
        <div className="mx-auto max-w-6xl">
          <div className="overflow-hidden rounded-3xl border border-[var(--border)] bg-[var(--foreground)] px-8 py-16 text-center text-white md:px-16 md:py-20">
            <h2 className="text-3xl font-semibold tracking-tight md:text-4xl">
              Ready to start?
            </h2>
            <p className="mx-auto mt-4 max-w-lg text-lg text-white/70">
              Whether you want a free static site or a full web application, I&apos;d
              love to hear from you. Drop a line — no commitment, just a conversation.
            </p>
            <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
              <a
                href={`mailto:${CONTACT_EMAIL}?subject=Web%20project%20inquiry`}
                className="rounded-full bg-[var(--accent-light)] px-8 py-3.5 text-sm font-medium text-[var(--foreground)] transition hover:bg-white"
              >
                Email me
              </a>
              <a
                href={`mailto:${CONTACT_EMAIL}?subject=Free%20static%20site%20request`}
                className="rounded-full border border-white/30 px-8 py-3.5 text-sm font-medium text-white transition hover:border-white hover:bg-white/10"
              >
                Request free static site
              </a>
            </div>
            <p className="mt-8 font-mono text-sm text-white/50">
              {CONTACT_EMAIL}
            </p>
          </div>
        </div>
      </section>

      <footer className="border-t border-[var(--border)] px-6 py-8">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 text-sm text-[var(--muted)] sm:flex-row">
          <p>© {new Date().getFullYear()} Inclusive Web Services</p>
          <nav className="flex gap-6">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="transition hover:text-[var(--foreground)]"
              >
                {link.label}
              </a>
            ))}
          </nav>
        </div>
      </footer>
    </div>
  );
}

function CheckIcon({ small = false }: { small?: boolean }) {
  return (
    <svg
      className={`mt-0.5 shrink-0 text-[var(--accent)] ${small ? "h-4 w-4" : "h-5 w-5"}`}
      fill="none"
      viewBox="0 0 24 24"
      stroke="currentColor"
      strokeWidth={2}
      aria-hidden
    >
      <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
    </svg>
  );
}

type Plan = (typeof pricingPlans)[number];

function PlanCard({ plan, email }: { plan: Plan; email: string }) {
  return (
    <div
      className={`relative flex flex-col rounded-2xl border bg-[var(--card)] p-6 md:p-8 ${
        plan.popular
          ? "border-[var(--accent)] shadow-md ring-1 ring-[var(--accent)]"
          : "border-[var(--border)]"
      }`}
    >
      {plan.popular && (
        <span className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-[var(--accent)] px-3 py-1 text-xs font-medium text-white">
          Most popular
        </span>
      )}
      <p className="text-xs font-semibold uppercase tracking-wider text-[var(--muted)]">
        {plan.name}
      </p>
      <p className="mt-4 flex items-baseline gap-1">
        <span className="text-4xl font-semibold tracking-tight text-[var(--foreground)] md:text-5xl">
          {plan.price}
        </span>
        {plan.suffix && (
          <span className="text-sm text-[var(--muted)]">{plan.suffix}</span>
        )}
      </p>
      <p className="mt-2 text-sm text-[var(--muted)]">{plan.tagline}</p>
      <ul className="mt-8 flex-1 space-y-3">
        {plan.features.map((feature) => (
          <li key={feature.text} className="flex items-start gap-3 text-sm">
            {feature.included ? <CheckIcon small /> : <XIcon />}
            <span
              className={
                feature.included
                  ? "text-[var(--foreground)]"
                  : "text-[var(--muted)]"
              }
            >
              {feature.text}
            </span>
          </li>
        ))}
      </ul>
      <a
        href={`mailto:${email}?subject=${plan.mailSubject}`}
        className="mt-8 flex items-center justify-center gap-2 rounded-xl border border-[var(--foreground)] bg-[var(--card)] py-3 text-sm font-medium text-[var(--foreground)] transition hover:bg-[var(--foreground)] hover:text-white"
      >
        {plan.cta}
        <ArrowUpRightIcon />
      </a>
    </div>
  );
}

function XIcon() {
  return (
    <svg
      className="mt-0.5 h-4 w-4 shrink-0 text-[var(--muted)]/60"
      fill="none"
      viewBox="0 0 24 24"
      stroke="currentColor"
      strokeWidth={2}
      aria-hidden
    >
      <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
    </svg>
  );
}

function ArrowUpRightIcon() {
  return (
    <svg
      className="h-4 w-4"
      fill="none"
      viewBox="0 0 24 24"
      stroke="currentColor"
      strokeWidth={2}
      aria-hidden
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M7 17L17 7M7 7h10v10"
      />
    </svg>
  );
}

function StepCard({
  number,
  title,
  text,
}: {
  number: string;
  title: string;
  text: string;
}) {
  return (
    <div className="rounded-2xl border border-[var(--border)] bg-[var(--card)] p-8">
      <span className="font-mono text-sm text-[var(--accent)]">{number}</span>
      <h3 className="mt-3 text-lg font-semibold">{title}</h3>
      <p className="mt-2 leading-relaxed text-[var(--muted)]">{text}</p>
    </div>
  );
}
