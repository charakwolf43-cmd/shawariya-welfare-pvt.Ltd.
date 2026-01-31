import { ReactNode } from "react";
import { Link, useLocation } from "wouter";
import { Menu, PhoneCall, ShieldCheck, X } from "lucide-react";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { Button } from "@/components/ui/button";

const navItems = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/services", label: "Services" },
  { href: "/why-choose-us", label: "Why Choose Us" },
  { href: "/contact", label: "Contact" },
];

function NavLink({ href, label }: { href: string; label: string }) {
  const [location] = useLocation();
  const active = location === href;

  return (
    <Link
      href={href}
      data-testid={`link-nav-${label.toLowerCase().replace(/\s+/g, "-")}`}
      className={
        "relative text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/50 rounded-md px-3 py-2 " +
        (active
          ? "text-foreground"
          : "text-muted-foreground hover:text-foreground")
      }
    >
      <span className={active ? "link-underline" : ""}>{label}</span>
    </Link>
  );
}

function Brand() {
  return (
    <Link
      href="/"
      className="flex items-center gap-3"
      data-testid="link-brand-home"
    >
      <div className="grid size-10 place-items-center rounded-2xl border bg-card shadow-sm">
        <ShieldCheck className="h-5 w-5 text-primary" strokeWidth={2.2} />
      </div>
      <div className="leading-tight">
        <div className="font-display text-sm font-semibold tracking-tight">
          Sawariya Welfare
        </div>
        <div className="text-xs text-muted-foreground">
          Services Pvt. Ltd.
        </div>
      </div>
    </Link>
  );
}

function Header() {
  return (
    <header className="sticky top-0 z-50 border-b bg-background/80 backdrop-blur supports-[backdrop-filter]:bg-background/70">
      <div className="mx-auto flex w-full max-w-7xl items-center justify-between gap-4 px-4 py-3 safe-px">
        <Brand />

        <nav className="hidden items-center gap-1 md:flex" data-testid="nav-desktop">
          {navItems.map((it) => (
            <NavLink key={it.href} href={it.href} label={it.label} />
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <a
            href="tel:+917354366609"
            className="hidden md:inline-flex"
            data-testid="link-call-header"
          >
            <Button variant="secondary" className="rounded-xl">
              <PhoneCall className="h-4 w-4" />
              Call Now
            </Button>
          </a>

          <Sheet>
            <SheetTrigger asChild>
              <Button
                variant="secondary"
                className="rounded-xl md:hidden"
                data-testid="button-open-menu"
              >
                <Menu className="h-4 w-4" />
                Menu
              </Button>
            </SheetTrigger>
            <SheetContent className="w-[330px] p-0">
              <div className="flex items-center justify-between border-b p-4">
                <Brand />
                <Button
                  variant="ghost"
                  size="icon"
                  className="rounded-xl"
                  data-testid="button-close-menu"
                >
                  <X className="h-5 w-5" />
                </Button>
              </div>
              <div className="p-3">
                <div className="grid gap-1">
                  {navItems.map((it) => (
                    <Link
                      key={it.href}
                      href={it.href}
                      className="rounded-xl px-4 py-3 text-sm font-medium text-foreground hover:bg-secondary transition"
                      data-testid={`link-mobile-nav-${it.label
                        .toLowerCase()
                        .replace(/\s+/g, "-")}`}
                    >
                      {it.label}
                    </Link>
                  ))}
                </div>

                <div className="mt-4 rounded-2xl border bg-card p-4 shadow-sm">
                  <div className="text-sm font-semibold">Need a quick quote?</div>
                  <div className="mt-1 text-sm text-muted-foreground">
                    Call us for security, housekeeping, and manpower services.
                  </div>
                  <a href="tel:+917354366609" data-testid="link-call-mobile">
                    <Button className="mt-3 w-full rounded-xl">Call Now</Button>
                  </a>
                </div>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}

function Footer() {
  return (
    <footer className="border-t bg-background">
      <div className="mx-auto w-full max-w-7xl px-4 py-10 safe-px">
        <div className="grid gap-8 md:grid-cols-12">
          <div className="md:col-span-5">
            <div className="flex items-center gap-3">
              <div className="grid size-10 place-items-center rounded-2xl border bg-card shadow-sm">
                <ShieldCheck className="h-5 w-5 text-primary" strokeWidth={2.2} />
              </div>
              <div>
                <div className="font-display text-base font-semibold">
                  Sawariya Welfare Services Pvt. Ltd.
                </div>
                <div className="text-sm text-muted-foreground">
                  Security • Housekeeping • Manpower
                </div>
              </div>
            </div>

            <p className="mt-4 max-w-md text-sm leading-relaxed text-muted-foreground">
              A trusted provider of security, housekeeping, and manpower services
              for corporate offices, industrial units, hospitals, and residential
              societies. Disciplined staff, regular supervision, dependable
              support.
            </p>
          </div>

          <div className="md:col-span-3">
            <div className="text-sm font-semibold">Quick Links</div>
            <div className="mt-3 grid gap-2 text-sm">
              {navItems.map((it) => (
                <Link
                  key={it.href}
                  href={it.href}
                  className="text-muted-foreground hover:text-foreground transition"
                  data-testid={`link-footer-${it.label
                    .toLowerCase()
                    .replace(/\s+/g, "-")}`}
                >
                  {it.label}
                </Link>
              ))}
              <Link
                href="/privacy-policy"
                className="text-muted-foreground hover:text-foreground transition"
                data-testid="link-footer-privacy"
              >
                Privacy Policy
              </Link>
              <Link
                href="/terms"
                className="text-muted-foreground hover:text-foreground transition"
                data-testid="link-footer-terms"
              >
                Terms & Conditions
              </Link>
            </div>
          </div>

          <div className="md:col-span-4">
            <div className="text-sm font-semibold">Contact</div>
            <div className="mt-3 grid gap-2 text-sm text-muted-foreground">
              <div data-testid="text-footer-address">
                Manhattan, 9PQ8+7RP, Prem Nagar, Shujalpur, Madhya Pradesh 465333
              </div>
              <a
                href="tel:+917354366609"
                className="hover:text-foreground transition"
                data-testid="link-footer-phone"
              >
                +91-7354366609
              </a>
              <a
                href="mailto:balram2002v@gmail.com"
                className="hover:text-foreground transition"
                data-testid="link-footer-email"
              >
                balram2002v@gmail.com
              </a>
              <div data-testid="text-footer-hours">Mon-Fri | 08:00 – 19:00</div>
            </div>
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-2 border-t pt-6 text-xs text-muted-foreground md:flex-row md:items-center md:justify-between">
          <div data-testid="text-footer-copyright">
            © {new Date().getFullYear()} Sawariya Welfare Services Pvt. Ltd.
          </div>
          <div data-testid="text-footer-note">
            Designed for corporate trust and fast response.
          </div>
        </div>
      </div>
    </footer>
  );
}

function FloatingActions() {
  return (
    <div className="fixed bottom-4 right-4 z-50 flex flex-col gap-2">
      <a
        href="tel:+917354366609"
        className="md:hidden"
        data-testid="button-float-call"
      >
        <div className="btn-premium btn-primary rounded-2xl">
          <PhoneCall className="h-4 w-4" />
          Call Now
        </div>
      </a>
      <a
        href="https://wa.me/917354366609"
        target="_blank"
        rel="noreferrer"
        data-testid="button-float-whatsapp"
      >
        <div className="btn-premium btn-secondary rounded-2xl">
          WhatsApp
        </div>
      </a>
    </div>
  );
}

export default function SiteLayout({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-dvh bg-background text-foreground">
      <Header />
      <main>{children}</main>
      <Footer />
      <FloatingActions />
    </div>
  );
}
