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
import securityHero from "@/assets/images/security-hero.jpg";
import housekeepingImg from "@/assets/images/housekeeping.jpg";
import manpowerImg from "@/assets/images/manpower.jpg";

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
      <div className="relative overflow-hidden bg-primary/5 border-b py-4">
        <motion.div 
          className="flex whitespace-nowrap"
          animate={{ x: ["0%", "-50%"] }}
          transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
        >
          {[...Array(4)].map((_, i) => (
            <div key={i} className="flex items-center gap-12 px-6">
              <span className="font-display text-4xl font-bold tracking-tighter text-primary/10 uppercase md:text-6xl">
                Sawariya Welfare Services Pvt. Ltd.
              </span>
              <Shield className="h-8 w-8 text-primary/10" />
            </div>
          ))}
        </motion.div>
      </div>

      <section className="relative overflow-hidden">
        <div className="absolute inset-0 -z-10">
          <div className="absolute inset-0 bg-[radial-gradient(80rem_40rem_at_10%_0%,hsl(var(--primary)/0.20),transparent_55%),radial-gradient(80rem_40rem_at_100%_20%,hsl(var(--accent)/0.22),transparent_55%)]" />
          <div className="absolute inset-0 bg-[linear-gradient(to_bottom,hsl(var(--background)),hsl(var(--background)/0.92),hsl(var(--background)))]" />
        </div>

        <div className="mx-auto w-full max-w-7xl px-4 py-16 safe-px md:py-24">
          <div className="grid gap-12 md:grid-cols-12 md:items-center">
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
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
            >
              <div className="relative aspect-square overflow-hidden rounded-[2.5rem] border shadow-2xl md:aspect-[4/5]">
                <img 
                  src={securityHero} 
                  alt="Professional Security Services" 
                  className="h-full w-full object-cover transition-transform duration-700 hover:scale-105"
                  data-testid="img-hero-security"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-primary/40 to-transparent" />
                
                <div className="absolute bottom-6 left-6 right-6">
                  <div className="rounded-2xl border border-white/10 bg-black/40 p-4 backdrop-blur-md shadow-xl">
                    <div className="flex items-center gap-3">
                      <div className="grid size-10 place-items-center rounded-xl bg-accent text-accent-foreground">
                        <Shield className="h-5 w-5" />
                      </div>
                      <div>
                        <div className="text-sm font-semibold text-white">Elite Security Force</div>
                        <div className="text-xs text-white/70">24/7 Professional Surveillance</div>
                      </div>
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
        <div className="grid gap-6 md:grid-cols-3">
          {[
            {
              title: "Security Services",
              desc: "Uniformed guards, access control, patrolling, and incident reporting tailored to your site.",
              icon: Shield,
              image: securityHero,
              id: "security",
            },
            {
              title: "Housekeeping Services",
              desc: "Hospital-grade cleaning, hygiene processes, and floor upkeep with daily quality checks.",
              icon: Users,
              image: housekeepingImg,
              id: "housekeeping",
            },
            {
              title: "Manpower Supply",
              desc: "Skilled & unskilled staffing with attendance discipline and responsive replacements.",
              icon: ClipboardCheck,
              image: manpowerImg,
              id: "manpower",
            },
          ].map((c) => (
            <Link
              key={c.id}
              href="/services"
              data-testid={`card-service-${c.id}`}
              className="group overflow-hidden rounded-[2rem] border bg-card shadow-sm transition hover:-translate-y-1 hover:shadow-xl"
            >
              <div className="aspect-[4/3] overflow-hidden">
                <img 
                  src={c.image} 
                  alt={c.title} 
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110" 
                />
              </div>
              <div className="p-6">
                <div className="flex items-center gap-3">
                  <div className="grid size-10 place-items-center rounded-xl bg-secondary">
                    <c.icon className="h-5 w-5 text-primary" />
                  </div>
                  <div className="text-lg font-semibold">{c.title}</div>
                </div>
                <div className="mt-3 text-sm leading-relaxed text-muted-foreground">
                  {c.desc}
                </div>
                <div className="mt-4 flex items-center gap-2 text-sm font-medium text-primary">
                  View details
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </div>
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
