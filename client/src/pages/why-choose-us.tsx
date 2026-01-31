import { motion } from "framer-motion";
import {
  BadgeCheck,
  Banknote,
  ClipboardCheck,
  ShieldCheck,
  ThumbsUp,
} from "lucide-react";
import SiteLayout from "@/components/site-layout";
import Section from "@/components/section";

const reasons = [
  {
    title: "ISO 9001:2015 Process Discipline",
    desc: "Quality workflows and supervision systems designed for consistent outcomes.",
    icon: BadgeCheck,
  },
  {
    title: "EPF, ESIC & GST Registered",
    desc: "Compliance-friendly operations for corporate onboarding and audits.",
    icon: ShieldCheck,
  },
  {
    title: "Professional & Reliable Staff",
    desc: "Uniformed presentation, trained behaviour, and verified onboarding.",
    icon: ThumbsUp,
  },
  {
    title: "Affordable & Flexible Pricing",
    desc: "Right-sized manpower plans based on your shifts, site type, and service scope.",
    icon: Banknote,
  },
  {
    title: "Regular Supervision & Quality Checks",
    desc: "Daily checklists, site visits, and reporting to maintain standards.",
    icon: ClipboardCheck,
  },
];

export default function WhyChooseUs() {
  return (
    <SiteLayout>
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 -z-10">
          <div className="absolute inset-0 bg-[radial-gradient(60rem_30rem_at_0%_0%,hsl(var(--primary)/0.18),transparent_55%),radial-gradient(60rem_30rem_at_100%_10%,hsl(var(--accent)/0.18),transparent_55%)]" />
          <div className="absolute inset-0 bg-[linear-gradient(to_bottom,hsl(var(--background)),hsl(var(--background)/0.92),hsl(var(--background)))]" />
        </div>

        <div className="mx-auto w-full max-w-7xl px-4 py-14 safe-px md:py-18">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className="max-w-3xl"
          >
            <div
              className="font-display text-xs font-semibold tracking-[0.18em] text-muted-foreground"
              data-testid="text-why-eyebrow"
            >
              WHY CHOOSE US
            </div>
            <h1
              className="mt-3 font-display text-3xl font-semibold tracking-tight md:text-5xl"
              data-testid="text-why-title"
            >
              Confidence for critical environments
            </h1>
            <p
              className="mt-4 text-base leading-relaxed text-muted-foreground md:text-lg"
              data-testid="text-why-intro"
            >
              Our operating approach focuses on compliance, supervision, and
              disciplined staffing—so you can rely on consistent delivery.
            </p>
          </motion.div>
        </div>
      </section>

      <Section
        eyebrow="Proof points"
        title="What sets us apart"
        description="Designed to meet expectations of corporates, hospitals, industries, and societies." 
      >
        <div className="grid gap-4 md:grid-cols-2">
          {reasons.map((r, idx) => (
            <div
              key={r.title}
              className="grain rounded-3xl border bg-card p-6 shadow-sm"
              data-testid={`card-reason-${idx}`}
            >
              <div className="flex items-start gap-3">
                <div className="grid size-10 place-items-center rounded-2xl bg-secondary">
                  <r.icon className="h-5 w-5 text-primary" />
                </div>
                <div>
                  <div className="text-base font-semibold" data-testid={`text-reason-title-${idx}`}>
                    {r.title}
                  </div>
                  <div className="mt-1 text-sm leading-relaxed text-muted-foreground" data-testid={`text-reason-desc-${idx}`}>
                    {r.desc}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </Section>

      <Section
        eyebrow="Next step"
        title="Request a quote"
        description="Share your site type, number of staff, and shift timings—we’ll respond quickly." 
        className="pt-0"
      >
        <div className="shine grain rounded-3xl border bg-card p-8 shadow-lg">
          <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
            <div>
              <div className="font-display text-2xl font-semibold" data-testid="text-why-cta-title">
                Corporate-grade service at a practical cost
              </div>
              <div className="mt-2 text-sm text-muted-foreground" data-testid="text-why-cta-desc">
                We’ll propose a staffing and supervision plan suited to your site.
              </div>
            </div>
            <a href="tel:+917354366609" data-testid="link-why-call">
              <div className="btn-premium btn-primary">Call Now</div>
            </a>
          </div>
        </div>
      </Section>
    </SiteLayout>
  );
}
