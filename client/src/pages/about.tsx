import { motion } from "framer-motion";
import { CheckCircle2, ShieldCheck, Users, Target, Eye } from "lucide-react";
import SiteLayout from "@/components/site-layout";
import Section from "@/components/section";
import corporateAbout from "@/assets/images/corporate-about.jpg";

export default function About() {
  return (
    <SiteLayout>
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 -z-10">
          <div className="absolute inset-0 bg-[radial-gradient(60rem_30rem_at_0%_0%,hsl(var(--primary)/0.18),transparent_55%),radial-gradient(60rem_30rem_at_100%_10%,hsl(var(--accent)/0.18),transparent_55%)]" />
          <div className="absolute inset-0 bg-[linear-gradient(to_bottom,hsl(var(--background)),hsl(var(--background)/0.92),hsl(var(--background)))]" />
        </div>

        <div className="mx-auto w-full max-w-7xl px-4 py-20 safe-px md:py-28">
          <div className="grid gap-12 md:grid-cols-2 md:items-center">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, ease: "easeOut" }}
            >
              <div
                className="font-display text-xs font-semibold tracking-[0.18em] text-muted-foreground"
                data-testid="text-about-eyebrow"
              >
                ABOUT US
              </div>
              <h1
                className="mt-3 font-display text-4xl font-semibold tracking-tight md:text-6xl"
                data-testid="text-about-title"
              >
                Trusted facility services, delivered with discipline
              </h1>
              <p
                className="mt-6 text-base leading-relaxed text-muted-foreground md:text-xl"
                data-testid="text-about-intro"
              >
                Sawariya Welfare Services Pvt. Ltd. is a trusted and reliable provider
                of security, housekeeping, and manpower services. We serve corporate
                offices, industrial units, hospitals, and residential sites with
                professionalism and discipline.
              </p>
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8 }}
              className="relative aspect-video overflow-hidden rounded-[2.5rem] border shadow-2xl md:aspect-square"
            >
              <img 
                src={corporateAbout} 
                alt="Corporate Professionalism" 
                className="h-full w-full object-cover" 
              />
              <div className="absolute inset-0 bg-primary/10" />
            </motion.div>
          </div>
        </div>
      </section>

      <Section
        eyebrow="Specialties"
        title="What we’re known for"
        description="A clear operating system that keeps service quality consistent across sites."
      >
        <div className="grid gap-6 md:grid-cols-3">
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
                className="shine grain rounded-[2rem] border bg-card p-8 shadow-sm transition hover:shadow-md"
                data-testid={`card-about-specialty-${idx}`}
              >
                <div className="grid size-12 place-items-center rounded-2xl bg-secondary">
                  <c.icon className="h-6 w-6 text-primary" />
                </div>
                <div className="mt-6 text-xl font-semibold" data-testid={`text-about-specialty-title-${idx}`}>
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
        <div className="grid gap-6 md:grid-cols-2">
          <div className="shine grain rounded-[2.5rem] border bg-card p-10 shadow-lg" data-testid="card-mission">
            <div className="grid size-12 place-items-center rounded-2xl bg-primary/5 text-primary mb-6">
              <Target className="h-6 w-6" />
            </div>
            <div className="font-display text-2xl font-semibold">Our Mission</div>
            <p className="mt-4 text-lg leading-relaxed text-muted-foreground" data-testid="text-mission">
              To deliver high-quality security and facility management services
              based on safety, reliability, and professionalism.
            </p>
          </div>
          <div className="shine grain rounded-[2.5rem] border bg-card p-10 shadow-lg" data-testid="card-vision">
            <div className="grid size-12 place-items-center rounded-2xl bg-accent/10 text-accent mb-6">
              <Eye className="h-6 w-6" />
            </div>
            <div className="font-display text-2xl font-semibold">Our Vision</div>
            <p className="mt-4 text-lg leading-relaxed text-muted-foreground" data-testid="text-vision">
              To become a leading pan-India security and facility management
              company.
            </p>
          </div>
        </div>
      </Section>
    </SiteLayout>
  );
}
