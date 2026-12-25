import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useRef, useState, type ReactNode } from "react";

import heroCentralFlorida from "@/assets/hero-central-florida-v2.webp";
import coLeverai from "@/assets/co-leverai-florida-2.jpg";
import coBreathesafe from "@/assets/co-breathesafe-florida.jpg";
import coSolstone from "@/assets/co-solstone-florida.jpg";
import coOckham from "@/assets/ockham-bayes.webp";
import coMountain from "@/assets/mountain-escape.webp";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Pearl Group Enterprises | Winter Garden, Florida" },
      {
        name: "description",
        content:
          "Pearl Group Enterprises is a family-owned company based in Central Florida, focused on building, developing and managing a diversified portfolio of businesses and investments with a long-term perspective.",
      },
      { property: "og:title", content: "Pearl Group Enterprises" },
      {
        property: "og:description",
        content:
          "Building businesses that improve how people live, work and operate. Winter Garden, Florida.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

interface Business {
  name: string;
  tagline: string;
  description: string;
  image: string;
  alt: string;
  href?: string;
  domain: string;
}

const businesses: Business[] = [
  {
    name: "Breathe Safe Technologies",
    tagline: "Healthier indoor environments.",
    description:
      "Healthy-building and indoor-air-quality solutions for homes, businesses and organizations.",
    image: coBreathesafe,
    alt: "Bright, contemporary indoor workspace with natural light and clean air",
    href: "https://breathesafetech.com",
    domain: "breathesafetech.com",
  },
  {
    name: "Lever AI",
    tagline: "Smarter business operations.",
    description:
      "Practical AI and automation solutions that help growing businesses reduce repetitive work and operate more efficiently.",
    image: coLeverai,
    alt: "Business operator reviewing workflow dashboards on a laptop and tablet",
    href: "https://leversmb.com",
    domain: "leversmb.com",
  },
  {
    name: "Ockham Bayes",
    tagline: "From evidence to action.",
    description:
      "Independent, multidisciplinary advisory services helping businesses and institutions assess risks and opportunities, develop effective strategies, and translate evidence into action.",
    image: coOckham,
    alt: "City skyline, river, green spaces and transport infrastructure in warm light",
    href: "http://ockhambayes.com",
    domain: "ockhambayes.com",
  },
  {
    name: "Solstone Property Management",
    tagline: "Better property performance.",
    description:
      "Property and asset management focused on owner confidence, property care, operational consistency and long-term value.",
    image: coSolstone,
    alt: "Refined Central Florida residence with mature landscaping in warm light",
    href: "https://solstonepm.com",
    domain: "solstonepm.com",
  },
  {
    name: "Mountain Escape Rentals",
    tagline: "Memorable mountain stays.",
    description:
      "Boutique vacation rental experiences in the North Georgia mountains, focused on comfort, hospitality and thoughtful property care.",
    image: coMountain,
    alt: "Woodland Retreat cabin and wraparound deck nestled in a North Georgia forest",
    href: "https://www.mountainescaperentals.com",
    domain: "mountainescaperentals.com",
  },
];

const founders = [
  {
    name: "Juan J. Castillo",
    title: "Co-Founder & Managing Partner",
    expertise: "Strategy · Operations · Business Development",
    link: "https://castillolugo.com",
    linkLabel: "Meet Juan",
  },
  {
    name: "Malory Jimenez",
    title: "Co-Founder & Managing Partner",
    expertise: "Brand · Client Experience · Creative Director",
    link: "https://maloryjimenez.com",
    linkLabel: "Meet Malory",
  },
];

const navLinks = [
  { label: "About", href: "#about" },
  { label: "Our Portfolio", href: "#businesses" },
  { label: "Leadership", href: "#leadership" },
];

function Reveal({ children, className = "" }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const [shown, setShown] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setShown(true);
          observer.disconnect();
        }
      },
      { threshold: 0.12 },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className={`transition-all duration-700 ease-out ${
        shown ? "translate-y-0 opacity-100" : "translate-y-6 opacity-0"
      } ${className}`}
    >
      {children}
    </div>
  );
}

function Monogram({ className = "" }: { className?: string }) {
  return (
    <span className={`relative inline-flex h-11 w-11 items-center justify-center ${className}`}>
      <span className="absolute inset-0 rounded-full border border-current opacity-40" />
      <span className="font-serif text-lg">P</span>
      <span className="absolute right-1.5 top-1.5 h-1.5 w-1.5 rounded-full bg-pearl-accent" />
    </span>
  );
}

function Index() {
  return (
    <div className="min-h-screen bg-pearl-surface font-sans text-pearl-dark">
      {/* Hero with integrated navigation */}
      <header id="top" className="relative isolate min-h-[92vh] overflow-hidden bg-pearl-dark">
        <img
          src={heroCentralFlorida}
          alt="Contemporary Central Florida architecture beneath a mature live oak in warm natural light"
          width={1672}
          height={941}
          fetchPriority="high"
          className="absolute inset-0 -z-20 h-full w-full object-cover object-[58%_center] md:object-center"
        />
        <div className="absolute inset-0 -z-10 bg-pearl-dark/40" />
        <div className="absolute inset-0 -z-10 bg-linear-to-r from-pearl-ink via-pearl-dark/80 to-pearl-dark/10" />

        <nav className="relative z-10 mx-auto flex max-w-7xl items-center justify-between px-6 py-6 md:px-10">
          <a href="#top" className="flex items-center gap-3 text-pearl-surface">
            <Monogram />
            <span className="leading-tight">
              <span className="block font-serif text-lg tracking-tight">Pearl Group</span>
              <span className="block text-[10px] font-semibold uppercase tracking-[0.28em] text-pearl-surface/70">
                Enterprises
              </span>
            </span>
          </a>
          <div className="hidden items-center gap-9 lg:flex">
            {navLinks.map((l) => (
              <a
                key={l.href}
                href={l.href}
                className="text-sm text-pearl-surface/80 transition-colors hover:text-pearl-accent"
              >
                {l.label}
              </a>
            ))}
            <a
              href="#contact"
              className="group flex items-center gap-2 border border-pearl-surface/25 px-5 py-2.5 text-[11px] font-semibold uppercase tracking-[0.18em] text-pearl-surface transition-colors hover:border-pearl-accent hover:text-pearl-accent"
            >
              Connect With Us
              <span className="transition-transform group-hover:translate-x-1" aria-hidden>
                &rarr;
              </span>
            </a>
          </div>
          <a
            href="#contact"
            className="border border-pearl-surface/25 px-4 py-2 text-[10px] font-semibold uppercase tracking-[0.18em] text-pearl-surface lg:hidden"
          >
            Connect
          </a>
        </nav>

        <div className="relative z-10 mx-auto flex max-w-7xl flex-col justify-center px-6 pb-16 pt-20 md:px-10 md:pb-24 md:pt-32">
          <h1 className="max-w-4xl font-serif text-4xl leading-[1.05] text-pearl-surface sm:text-5xl md:text-6xl xl:text-7xl">
            <span className="block">Building businesses</span>
            <span className="block">that improve how</span>
            <span className="block">
              people <em className="italic text-pearl-accent">live, work and</em>
            </span>
            <em className="block italic text-pearl-accent">operate.</em>
          </h1>
          <p className="mt-8 max-w-xl text-base leading-relaxed text-pearl-surface/70 md:text-lg">
            Pearl Group Enterprises is a family-owned company based in Central Florida, focused on
            building, developing and managing a diversified portfolio of businesses and investments
            with a long-term perspective.
          </p>
          <div className="mt-10 flex flex-wrap gap-4">
            <a
              href="#businesses"
              className="group flex items-center gap-3 bg-pearl-accent px-7 py-4 text-[11px] font-semibold uppercase tracking-[0.18em] text-pearl-dark transition-colors hover:bg-pearl-surface"
            >
              Explore Our Portfolio
              <span className="transition-transform group-hover:translate-y-0.5" aria-hidden>
                &darr;
              </span>
            </a>
            <a
              href="#contact"
              className="group flex items-center gap-3 border border-pearl-surface/30 px-7 py-4 text-[11px] font-semibold uppercase tracking-[0.18em] text-pearl-surface transition-colors hover:border-pearl-accent hover:text-pearl-accent"
            >
              Connect With Us
              <span className="transition-transform group-hover:translate-x-1" aria-hidden>
                &rarr;
              </span>
            </a>
          </div>
        </div>
      </header>

      {/* About */}
      <section id="about" className="bg-pearl-surface">
        <div className="mx-auto max-w-7xl px-6 py-24 md:px-10 md:py-32">
          <Reveal>
            <div className="grid gap-14 lg:grid-cols-2 lg:gap-20">
              <div>
                <p className="mb-8 text-[11px] font-semibold uppercase tracking-[0.3em] text-pearl-teal">
                  Who We Are
                </p>
                <h2 className="font-serif text-4xl leading-[1.1] md:text-5xl xl:text-6xl">
                  A family enterprise with a long-term point of view.
                </h2>
              </div>
              <div className="lg:pt-16">
                <p className="font-serif text-2xl leading-snug md:text-3xl">
                  We build and develop businesses through practical expertise, thoughtful use of
                  technology and disciplined operations.
                </p>
                <p className="mt-8 leading-relaxed text-pearl-dark/60">
                  Our approach emphasizes long-term value creation, meaningful relationships and
                  sustainable growth.
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Our Portfolio */}
      <section id="businesses" className="bg-pearl-surface">
        <div className="mx-auto max-w-7xl px-6 pb-24 md:px-10 md:pb-32">
          <div className="mb-14">
            <h2 className="font-serif text-4xl md:text-6xl">Our Portfolio</h2>
          </div>

          <div className="flex flex-wrap justify-center">
            {businesses.map((co) => {
              const Card = co.href ? "a" : "div";
              return (
              <Reveal key={co.name} className="flex w-full flex-col border border-pearl-dark/10 md:w-1/2 lg:w-1/3">
                <Card
                  {...(co.href ? { href: co.href, target: "_blank", rel: "noreferrer" } : {})}
                  className={`group flex h-full flex-col bg-pearl-surface p-8 transition-colors md:p-10 ${co.href ? "hover:bg-white" : ""}`}
                >
                  <div className="mb-10 flex justify-end">
                    {co.href ? (
                      <span
                        className="text-pearl-gold transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                        aria-hidden
                      >
                        &#8599;
                      </span>
                    ) : (
                      <span aria-hidden className="invisible">&#8599;</span>
                    )}
                  </div>
                  <h3 className="mb-4 font-serif text-2xl leading-snug md:text-[1.75rem]">
                    {co.name}
                  </h3>
                  <p className="mb-4 font-serif italic text-pearl-gold">{co.tagline}</p>
                  <p className="mb-8 leading-relaxed text-pearl-dark/60">{co.description}</p>
                  <div className="mt-auto">
                    <div className="overflow-hidden rounded-sm">
                      <img
                        src={co.image}
                        alt={co.alt}
                        loading="lazy"
                        width={1280}
                        height={853}
                        className="h-52 w-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                      />
                    </div>
                    <span className="mt-6 flex items-center justify-between border-t border-pearl-dark/10 pt-5 text-[10px] uppercase tracking-[0.18em] text-pearl-dark/45 transition-colors group-hover:text-pearl-teal">
                      {co.domain}
                      {co.href ? <span aria-hidden>&#8599;</span> : null}
                    </span>
                  </div>
                </Card>
              </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* Leadership */}
      <section id="leadership" className="border-t border-pearl-dark/10 bg-pearl-surface">
        <div className="mx-auto max-w-7xl px-6 py-24 md:px-10 md:py-32">
          <Reveal>
            <div className="grid gap-14 lg:grid-cols-2 lg:gap-20">
              <div>
                <p className="mb-8 text-[11px] font-semibold uppercase tracking-[0.3em] text-pearl-teal">
                  Leadership
                </p>
                <h2 className="max-w-md font-serif text-4xl leading-[1.1] md:text-5xl">
                  Founder-led. Built with a long-term view.
                </h2>
              </div>
              <div className="grid gap-px self-start bg-pearl-dark/10">
                {founders.map((f) => (
                  <div key={f.name} className="bg-pearl-surface py-8">
                    <h3 className="font-serif text-2xl md:text-[1.75rem]">{f.name}</h3>
                    <p className="mt-2 text-[11px] font-semibold uppercase tracking-[0.2em] text-pearl-teal">
                      {f.title}
                    </p>
                    <p className="mt-3 text-sm text-pearl-dark/55">{f.expertise}</p>
                    <a
                      href={f.link}
                      target="_blank"
                      rel="noreferrer"
                      className="group mt-5 inline-flex items-center gap-2 border-b border-pearl-dark/20 pb-1 text-sm text-pearl-dark/70 transition-colors hover:border-pearl-gold hover:text-pearl-gold"
                    >
                      {f.linkLabel}
                      <span className="transition-transform group-hover:translate-x-1" aria-hidden>
                        &rarr;
                      </span>
                    </a>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Final CTA */}
      <section className="relative overflow-hidden bg-pearl-teal text-pearl-surface">
        <div className="pointer-events-none absolute -right-40 -top-40 h-[36rem] w-[36rem] rounded-full border border-pearl-surface/10" />
        <div className="pointer-events-none absolute -right-24 -top-24 h-[28rem] w-[28rem] rounded-full border border-pearl-surface/10" />
        <div className="relative mx-auto max-w-7xl px-6 py-24 md:px-10 md:py-32">
          <Reveal>
            <p className="mb-8 text-[11px] font-semibold uppercase tracking-[0.3em] text-pearl-accent">
              Connect With Pearl Group
            </p>
            <h2 className="max-w-3xl font-serif text-4xl leading-[1.1] md:text-6xl">
              Let&rsquo;s explore opportunities together.
            </h2>
            <p className="mt-8 max-w-xl leading-relaxed text-pearl-surface/75">
              For partnerships, business opportunities, supplier relationships and institutional
              inquiries, connect with Pearl Group Enterprises.
            </p>
            <a
              href="mailto:hello@pearlgroupenterprises.com"
              className="group mt-12 inline-flex items-center gap-3 bg-pearl-surface px-8 py-4 text-[11px] font-semibold uppercase tracking-[0.18em] text-pearl-dark transition-colors hover:bg-pearl-accent"
            >
              Start a Conversation
              <span className="transition-transform group-hover:translate-x-1" aria-hidden>
                &rarr;
              </span>
            </a>
          </Reveal>
        </div>
      </section>

      {/* Footer */}
      <footer id="contact" className="bg-pearl-ink px-6 py-20 text-pearl-surface md:px-10">
        <div className="mx-auto grid max-w-7xl gap-12 md:grid-cols-2">
          <div>
            <div className="flex items-center gap-3">
              <Monogram />
              <span className="font-serif text-xl">Pearl Group Enterprises LLC</span>
            </div>
            <p className="mt-8 text-[11px] font-semibold uppercase tracking-[0.24em] text-pearl-surface/50">
              Winter Garden, Florida
            </p>
            <a
              href="https://pearlgroupenterprises.com"
              className="mt-4 inline-block text-sm text-pearl-surface/70 transition-colors hover:text-pearl-accent"
            >
              pearlgroupenterprises.com
            </a>
          </div>
          <div className="md:justify-self-end">
            <h2 className="mb-6 text-[10px] font-semibold uppercase tracking-[0.24em] text-pearl-accent">
              Our Portfolio
            </h2>
            <ul className="flex flex-col gap-3 text-sm text-pearl-surface/70">
              {businesses.map((co) => (
                <li key={co.name}>
                  {co.href ? (
                    <a
                      href={co.href}
                      target="_blank"
                      rel="noreferrer"
                      className="transition-colors hover:text-pearl-accent"
                    >
                      {co.name}
                    </a>
                  ) : (
                    <span>{co.name}</span>
                  )}
                </li>
              ))}
            </ul>
          </div>
        </div>
        <div className="mx-auto mt-16 flex max-w-7xl flex-col gap-3 border-t border-pearl-surface/10 pt-8 text-[10px] uppercase tracking-[0.22em] text-pearl-surface/40 sm:flex-row sm:justify-between">
          <span>&copy; {new Date().getFullYear()} Pearl Group Enterprises LLC</span>
          <a
            href="mailto:hello@pearlgroupenterprises.com"
            className="transition-colors hover:text-pearl-accent"
          >
            hello@pearlgroupenterprises.com
          </a>
        </div>
      </footer>
    </div>
  );
}
