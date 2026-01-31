import { Link } from "wouter";
import { motion } from "framer-motion";
import {
  ArrowRight,
  Building2,
  CheckCircle2,
  ClipboardCheck,
  Factory,
  Headphones,
  Hospital,
  Shield,
  Sparkles,
  Users,
} from "lucide-react";
import SiteLayout from "@/components/site-layout";
import Section from "@/components/section";

function Badge({ label }: { label: string }) {
  return (
    <div
      className="inline-flex items-center gap-2 rounded-full border bg-card px-3 py-1.5 text-xs font-semibold shadow-xs"
      data-testid={`badge-${label.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`}
    >
      <CheckCircle2 className="h-4 w-4 text-accent" />
      {label}
    </div>
  );
}

export default function Home() {
  return (
    <SiteLayout>
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 -z-10">
          <div className="absolute inset-0 bg-[radial-gradient(80rem_40rem_at_10%_0%,hsl(var(--primary)/0.20),transparent_55%),radial-gradient(80rem_40rem_at_100%_20%,hsl(var(--accent)/0.22),transparent_55%)]" />
          <div className="absolute inset-0 bg-[linear-gradient(to_bottom,hsl(var(--background)),hsl(var(--background)/0.92),hsl(var(--background)))]" />
        </div>

        <div className="mx-auto w-full max-w-7xl px-4 py-16 safe-px md:py-24">
          <div className="grid gap-10 md:grid-cols-12 md:items-center">
            <motion.div
              className="md:col-span-6"
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, ease: "easeOut" }}
            >
              <div
                className="inline-flex items-center gap-2 rounded-full border bg-background/70 px-3 py-1.5 text-xs font-semibold backdrop-blur"
                data-testid="badge-hero-premium"
              >
                <Sparkles className="h-4 w-4 text-accent" />
                Corporate-grade staffing & supervision
              </div>

              <h1
                className="mt-5 font-display text-4xl font-semibold tracking-tight text-balance md:text-6xl"
                data-testid="text-hero-title"
              >
                Your Trust, Our Priority
              </h1>

              <p
                className="mt-5 max-w-xl text-base leading-relaxed text-muted-foreground md:text-lg"
                data-testid="text-hero-subtitle"
              >
                Sawariya Welfare Services Pvt. Ltd. provides disciplined security,
                hospital housekeeping, and reliable manpower solutions for
                corporates, industries, and residential societies—backed by trained,
                verified staff and regular supervision.
              </p>

              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <Link href="/contact" data-testid="link-cta-quote">
                  <div className="btn-premium btn-primary w-full sm:w-auto">
                    Get a Quote
                    <ArrowRight className="h-4 w-4" />
                  </div>
                </Link>
                <Link href="/contact" data-testid="link-cta-contact">
                  <div className="btn-premium btn-secondary w-full sm:w-auto">
                    Contact Us
                  </div>
                </Link>
              </div>

              <div className="mt-10 flex flex-wrap gap-2" data-testid="row-badges">
                <Badge label="ISO Compliant" />
                <Badge label="EPF" />
                <Badge label="ESIC" />
                <Badge label="GST" />
              </div>
            </motion.div>

            <motion.div
              className="md:col-span-6"
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, ease: "easeOut", delay: 0.08 }}
            >
              <div className="shine grain relative overflow-hidden rounded-3xl border bg-card p-6 shadow-lg">
                <div className="grid gap-4">
                  <div className="grid gap-3 sm:grid-cols-2">
                    <div className="rounded-2xl border bg-background/70 p-4 shadow-xs">
                      <div className="flex items-center gap-3">
                        <div className="grid size-10 place-items-center rounded-2xl bg-secondary">
                          <Shield className="h-5 w-5 text-primary" />
                        </div>
                        <div>
                          <div
                            className="text-sm font-semibold"
                            data-testid="text-hero-stat-1-title"
                          >
                            Verified Staff
                          </div>
                          <div
                            className="text-xs text-muted-foreground"
                            data-testid="text-hero-stat-1-desc"
                          >
                            Background checks & training
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="rounded-2xl border bg-background/70 p-4 shadow-xs">
                      <div className="flex items-center gap-3">
                        <div className="grid size-10 place-items-center rounded-2xl bg-secondary">
                          <ClipboardCheck className="h-5 w-5 text-primary" />
                        </div>
                        <div>
                          <div
                            className="text-sm font-semibold"
                            data-testid="text-hero-stat-2-title"
                          >
                            Regular Supervision
                          </div>
                          <div
                            className="text-xs text-muted-foreground"
                            data-testid="text-hero-stat-2-desc"
                          >
                            Quality checks, daily reporting
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="rounded-2xl border bg-background/70 p-5 shadow-xs">
                    <div className="flex flex-wrap items-center justify-between gap-4">
                      <div>
                        <div
                          className="text-sm font-semibold"
                          data-testid="text-hero-coverage-title"
                        >
                          Coverage built for sensitive environments
                        </div>
                        <div
                          className="mt-1 text-sm text-muted-foreground"
                          data-testid="text-hero-coverage-desc"
                        >
                          Hospitals, plants, gated communities & offices.
                        </div>
                      </div>
                      <div className="flex items-center gap-2 text-xs text-muted-foreground">
                        <Headphones className="h-4 w-4" />
                        24×7 Support
                      </div>
                    </div>

                    <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-4">
                      {[{ icon: Building2, label: "Corporate" }, { icon: Factory, label: "Industry" }, { icon: Hospital, label: "Hospitals" }, { icon: Users, label: "Societies" }].map(
                        (it) => (
                          <div
                            key={it.label}
                            className="rounded-xl border bg-card p-3 text-center shadow-xs"
                            data-testid={`card-hero-sector-${it.label.toLowerCase()}`}
                          >
                            <it.icon className="mx-auto h-5 w-5 text-primary" />
                            <div className="mt-2 text-xs font-semibold">
                              {it.label}
                            </div>
                          </div>
                        ),
                      )}
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      <Section
        eyebrow="Services"
        title="Reliable services for critical sites"
        description="Our teams are trained, verified, and supervised—so your operations stay safe, clean, and uninterrupted."
      >
        <div className="grid gap-4 md:grid-cols-3">
          {[
            {
              title: "Security Services",
              desc: "Uniformed guards, access control, patrolling, and incident reporting tailored to your site.",
              icon: Shield,
              href: "/services",
              id: "security",
            },
            {
              title: "Housekeeping Services",
              desc: "Hospital-grade cleaning, hygiene processes, and floor upkeep with daily quality checks.",
              icon: Users,
              href: "/services",
              id: "housekeeping",
            },
            {
              title: "Manpower Supply",
              desc: "Skilled & unskilled staffing with attendance discipline and responsive replacements.",
              icon: ClipboardCheck,
              href: "/services",
              id: "manpower",
            },
          ].map((c) => (
            <Link
              key={c.id}
              href={c.href}
              data-testid={`card-service-${c.id}`}
              className="group rounded-3xl border bg-card p-6 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md"
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <div className="grid size-11 place-items-center rounded-2xl bg-secondary">
                    <c.icon className="h-5 w-5 text-primary" />
                  </div>
                  <div className="mt-4 text-lg font-semibold">{c.title}</div>
                  <div className="mt-2 text-sm leading-relaxed text-muted-foreground">
                    {c.desc}
                  </div>
                </div>
                <ArrowRight className="h-5 w-5 text-muted-foreground transition group-hover:text-foreground group-hover:translate-x-0.5" />
              </div>
            </Link>
          ))}
        </div>
      </Section>

      <Section
        eyebrow="Why clients choose us"
        title="High-trust delivery, built on discipline"
        description="We combine professional manpower with clear supervision—so you get predictable outcomes." 
      >
        <div className="grid gap-4 md:grid-cols-2">
          {
            [
              {
                title: "Trained & verified staff",
                desc: "Police verification and background checks where applicable, with onboarding discipline.",
              },
              {
                title: "Supervision & quality checks",
                desc: "Regular site visits, checklists, and reporting for consistent service standards.",
              },
              {
                title: "Flexible staffing",
                desc: "Skilled and unskilled manpower with quick replacements when required.",
              },
              {
                title: "24×7 monitoring & support",
                desc: "Responsive communication for incidents, escalations, and urgent staffing needs.",
              },
            ].map((f, idx) => (
              <div
                key={f.title}
                className="grain rounded-3xl border bg-card p-6 shadow-sm"
                data-testid={`card-feature-${idx}`}
              >
                <div className="flex items-start gap-3">
                  <div className="grid size-10 place-items-center rounded-2xl bg-secondary">
                    <CheckCircle2 className="h-5 w-5 text-accent" />
                  </div>
                  <div>
                    <div className="text-base font-semibold" data-testid={`text-feature-title-${idx}`}>
                      {f.title}
                    </div>
                    <div className="mt-1 text-sm leading-relaxed text-muted-foreground" data-testid={`text-feature-desc-${idx}`}>
                      {f.desc}
                    </div>
                  </div>
                </div>
              </div>
            ))
          }
        </div>
      </Section>

      <Section
        eyebrow="Get started"
        title="Tell us your site requirements"
        description="We’ll respond quickly with the right staffing model, supervision plan, and pricing." 
        className="pt-0"
      >
        <div className="shine grain rounded-3xl border bg-card p-8 shadow-lg">
          <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
            <div>
              <div className="font-display text-2xl font-semibold" data-testid="text-cta-title">
                Fast quotes for corporate and residential sites
              </div>
              <div className="mt-2 text-sm text-muted-foreground" data-testid="text-cta-desc">
                Share your location, manpower count, and shift timings—we’ll do the rest.
              </div>
            </div>
            <Link href="/contact" data-testid="link-cta-bottom">
              <div className="btn-premium btn-primary">
                Contact Us
                <ArrowRight className="h-4 w-4" />
              </div>
            </Link>
          </div>
        </div>
      </Section>
    </SiteLayout>
  );
}
