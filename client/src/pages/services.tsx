import { motion } from "framer-motion";
import {
  BadgeCheck,
  ClipboardList,
  HardHat,
  Shield,
  Sparkles,
  Users,
} from "lucide-react";
import SiteLayout from "@/components/site-layout";
import Section from "@/components/section";

const services = [
  {
    id: "security",
    title: "Security Services",
    icon: Shield,
    description:
      "Uniformed guards, access control, visitor management, and patrolling with clear reporting.",
    benefits: [
      "Trained & uniformed security staff",
      "Access control and visitor registers",
      "Patrolling, incident prevention & reporting",
      "Supervision and client communication",
    ],
  },
  {
    id: "housekeeping",
    title: "Housekeeping Services",
    icon: ClipboardList,
    description:
      "Hospital-grade cleaning, hygiene routines, and daily checklists to maintain a professional environment.",
    benefits: [
      "Hygiene-focused processes",
      "Daily cleaning checklists",
      "Washroom & common area upkeep",
      "Quality checks & supervision",
    ],
  },
  {
    id: "cleaning-staff",
    title: "Sweeper / Cleaning Staff",
    icon: Sparkles,
    description:
      "Reliable cleaning manpower for offices, societies, and facilities—disciplined attendance and neat presentation.",
    benefits: [
      "Disciplined attendance",
      "Quick replacements",
      "On-site supervision",
      "Flexible shift timings",
    ],
  },
  {
    id: "manpower",
    title: "Manpower Supply (Skilled & Unskilled)",
    icon: HardHat,
    description:
      "Skilled and unskilled manpower for operations and support roles—responsive staffing and clear coordination.",
    benefits: [
      "Skilled/unskilled workforce",
      "Flexible deployment",
      "Shift-based staffing",
      "Responsive replacements",
    ],
  },
];

export default function Services() {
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
              data-testid="text-services-eyebrow"
            >
              SERVICES
            </div>
            <h1
              className="mt-3 font-display text-3xl font-semibold tracking-tight md:text-5xl"
              data-testid="text-services-title"
            >
              Premium staffing for safety & cleanliness
            </h1>
            <p
              className="mt-4 text-base leading-relaxed text-muted-foreground md:text-lg"
              data-testid="text-services-intro"
            >
              Modern corporate and hospital environments require predictable,
              supervised service. We provide structured staffing, clear checklists,
              and responsive replacements.
            </p>
          </motion.div>
        </div>
      </section>

      <Section
        eyebrow="Offerings"
        title="Services we provide"
        description="Each service includes supervision, reporting, and a disciplined staffing model." 
      >
        <div className="grid gap-4 md:grid-cols-2">
          {services.map((s) => (
            <div
              key={s.id}
              className="shine grain rounded-3xl border bg-card p-7 shadow-lg"
              data-testid={`card-service-detail-${s.id}`}
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <div className="grid size-11 place-items-center rounded-2xl bg-secondary">
                    <s.icon className="h-5 w-5 text-primary" />
                  </div>
                  <div className="mt-4 text-xl font-semibold" data-testid={`text-service-title-${s.id}`}>
                    {s.title}
                  </div>
                  <div className="mt-2 text-sm leading-relaxed text-muted-foreground" data-testid={`text-service-desc-${s.id}`}>
                    {s.description}
                  </div>
                </div>
                <div className="hidden rounded-2xl border bg-background/70 px-3 py-1.5 text-xs font-semibold text-muted-foreground sm:inline-flex">
                  <BadgeCheck className="mr-2 h-4 w-4 text-accent" />
                  Supervised
                </div>
              </div>

              <div className="mt-5">
                <div className="text-sm font-semibold" data-testid={`text-service-benefits-${s.id}`}>
                  Benefits
                </div>
                <ul className="mt-3 grid gap-2 text-sm text-muted-foreground">
                  {s.benefits.map((b, idx) => (
                    <li key={idx} className="flex items-start gap-2" data-testid={`row-benefit-${s.id}-${idx}`}>
                      <Users className="mt-0.5 h-4 w-4 text-primary" />
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </Section>

      <Section
        eyebrow="Compliance"
        title="Documentation-ready for corporate onboarding"
        description="We support clients with compliance documentation and professional coordination." 
        className="pt-0"
      >
        <div className="grid gap-4 md:grid-cols-3">
          {["ISO processes", "EPF / ESIC", "GST Registered"].map((t, idx) => (
            <div
              key={t}
              className="rounded-3xl border bg-card p-6 shadow-sm"
              data-testid={`card-services-compliance-${idx}`}
            >
              <div className="text-base font-semibold">{t}</div>
              <div className="mt-2 text-sm text-muted-foreground">
                Clear documentation and professional coordination for smoother
                onboarding and audits.
              </div>
            </div>
          ))}
        </div>
      </Section>
    </SiteLayout>
  );
}
