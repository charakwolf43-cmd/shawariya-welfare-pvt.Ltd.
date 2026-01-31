import { motion } from "framer-motion";
import { CheckCircle2, ShieldCheck, Users } from "lucide-react";
import SiteLayout from "@/components/site-layout";
import Section from "@/components/section";

export default function About() {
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
              data-testid="text-about-eyebrow"
            >
              ABOUT US
            </div>
            <h1
              className="mt-3 font-display text-3xl font-semibold tracking-tight md:text-5xl"
              data-testid="text-about-title"
            >
              Trusted facility services, delivered with discipline
            </h1>
            <p
              className="mt-4 text-base leading-relaxed text-muted-foreground md:text-lg"
              data-testid="text-about-intro"
            >
              Sawariya Welfare Services Pvt. Ltd. is a trusted and reliable provider
              of security, housekeeping, and manpower services. We serve corporate
              offices, industrial units, hospitals, and residential sites with
              professionalism and discipline.
            </p>
          </motion.div>
        </div>
      </section>

      <Section
        eyebrow="Specialties"
        title="What we’re known for"
        description="A clear operating system that keeps service quality consistent across sites."
      >
        <div className="grid gap-4 md:grid-cols-3">
          {
            [
              {
                title: "Experienced & Qualified Team",
                desc: "Onboarding discipline with role-specific staffing and site orientation.",
                icon: Users,
              },
              {
                title: "Trained & Verified Staff",
                desc: "Training standards, verification, and uniformed presentation for client confidence.",
                icon: ShieldCheck,
              },
              {
                title: "24×7 Monitoring & Support",
                desc: "Fast escalation and support for incidents, replacements, and shift changes.",
                icon: CheckCircle2,
              },
            ].map((c, idx) => (
              <div
                key={c.title}
                className="grain rounded-3xl border bg-card p-6 shadow-sm"
                data-testid={`card-about-specialty-${idx}`}
              >
                <div className="grid size-11 place-items-center rounded-2xl bg-secondary">
                  <c.icon className="h-5 w-5 text-primary" />
                </div>
                <div className="mt-4 text-lg font-semibold" data-testid={`text-about-specialty-title-${idx}`}>
                  {c.title}
                </div>
                <div className="mt-2 text-sm leading-relaxed text-muted-foreground" data-testid={`text-about-specialty-desc-${idx}`}>
                  {c.desc}
                </div>
              </div>
            ))
          }
        </div>
      </Section>

      <Section
        eyebrow="Mission & Vision"
        title="Built for long-term trust"
        description="Clarity in purpose, consistency in delivery."
      >
        <div className="grid gap-4 md:grid-cols-2">
          <div className="shine grain rounded-3xl border bg-card p-7 shadow-lg" data-testid="card-mission">
            <div className="font-display text-xl font-semibold">Mission</div>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground" data-testid="text-mission">
              To deliver high-quality security and facility management services
              based on safety, reliability, and professionalism.
            </p>
          </div>
          <div className="shine grain rounded-3xl border bg-card p-7 shadow-lg" data-testid="card-vision">
            <div className="font-display text-xl font-semibold">Vision</div>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground" data-testid="text-vision">
              To become a leading pan-India security and facility management
              company.
            </p>
          </div>
        </div>
      </Section>
    </SiteLayout>
  );
}
