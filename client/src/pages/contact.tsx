import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import { MapPin, Mail, Phone, Send, Clock } from "lucide-react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";

import SiteLayout from "@/components/site-layout";
import Section from "@/components/section";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { toast } from "sonner";

const schema = z.object({
  name: z.string().min(2, "Please enter your name"),
  phone: z.string().min(10, "Please enter a valid phone number"),
  email: z.string().email("Please enter a valid email"),
  message: z.string().min(10, "Please enter your message"),
});

type FormValues = z.infer<typeof schema>;

export default function Contact() {
  const [submitting, setSubmitting] = useState(false);

  const defaultValues = useMemo<FormValues>(
    () => ({ name: "", phone: "", email: "", message: "" }),
    [],
  );

  const form = useForm<FormValues>({
    resolver: zodResolver(schema),
    defaultValues,
  });

  function onSubmit(values: FormValues) {
    setSubmitting(true);

    setTimeout(() => {
      setSubmitting(false);
      toast.success("Thanks! We’ll contact you shortly.");
      form.reset(defaultValues);
    }, 700);

    console.log("Contact form submission (mock):", values);
  }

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
              data-testid="text-contact-eyebrow"
            >
              CONTACT
            </div>
            <h1
              className="mt-3 font-display text-3xl font-semibold tracking-tight md:text-5xl"
              data-testid="text-contact-title"
            >
              Get a quote or request a callback
            </h1>
            <p
              className="mt-4 text-base leading-relaxed text-muted-foreground md:text-lg"
              data-testid="text-contact-intro"
            >
              Share your requirement. We respond quickly with the right staffing
              plan and pricing.
            </p>
          </motion.div>
        </div>
      </section>

      <Section
        eyebrow="Location"
        title="Find us on the map"
        description="Our office is located in Prem Nagar, Shujalpur. Visit us for detailed consultations."
      >
        <div className="grid gap-8 md:grid-cols-12 md:items-center">
          <div className="md:col-span-4">
            <div className="shine grain rounded-[2rem] border bg-primary p-8 text-primary-foreground shadow-xl">
              <h3 className="font-display text-2xl font-semibold">Contact Details</h3>
              <p className="mt-2 text-sm text-primary-foreground/70">Reach out directly through any of these channels.</p>
              
              <div className="mt-8 space-y-6">
                <div className="flex gap-4">
                  <div className="grid size-10 shrink-0 place-items-center rounded-xl bg-white/10 backdrop-blur-sm">
                    <Phone className="h-5 w-5" />
                  </div>
                  <div>
                    <div className="text-xs font-medium uppercase tracking-wider opacity-60">Call Us</div>
                    <a href="tel:+917354366609" className="text-lg font-semibold hover:underline">+91 73543 66609</a>
                  </div>
                </div>

                <div className="flex gap-4">
                  <div className="grid size-10 shrink-0 place-items-center rounded-xl bg-white/10 backdrop-blur-sm">
                    <Mail className="h-5 w-5" />
                  </div>
                  <div>
                    <div className="text-xs font-medium uppercase tracking-wider opacity-60">Email Address</div>
                    <a href="mailto:balram2002v@gmail.com" className="text-sm font-semibold hover:underline">balram2002v@gmail.com</a>
                  </div>
                </div>

                <div className="flex gap-4">
                  <div className="grid size-10 shrink-0 place-items-center rounded-xl bg-white/10 backdrop-blur-sm">
                    <Clock className="h-5 w-5" />
                  </div>
                  <div>
                    <div className="text-xs font-medium uppercase tracking-wider opacity-60">Working Hours</div>
                    <div className="text-sm font-semibold">Mon - Fri: 08:00 - 19:00</div>
                  </div>
                </div>
              </div>

              <div className="mt-8 pt-8 border-t border-white/10">
                <div className="flex gap-4">
                  <div className="grid size-10 shrink-0 place-items-center rounded-xl bg-white/10 backdrop-blur-sm text-accent">
                    <MapPin className="h-5 w-5" />
                  </div>
                  <div>
                    <div className="text-xs font-medium uppercase tracking-wider opacity-60">Office Location</div>
                    <div className="text-sm leading-relaxed">Manhattan, 9PQ8+7RP, Prem Nagar, Shujalpur, MP 465333</div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="md:col-span-8">
            <div className="relative h-[500px] overflow-hidden rounded-[2.5rem] border shadow-2xl">
              <iframe
                title="Google Map"
                src="https://www.google.com/maps?q=Manhattan,%209PQ8%2B7RP,%20Prem%20Nagar,%20Shujalpur,%20Madhya%20Pradesh%20465333&output=embed"
                className="h-full w-full grayscale contrast-125"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                data-testid="iframe-map"
              />
              <div className="absolute inset-0 pointer-events-none ring-1 ring-inset ring-black/10 rounded-[2.5rem]" />
            </div>
          </div>
        </div>
      </Section>

      <Section
        eyebrow="Get in touch"
        title="Send a message"
        description="Have a specific requirement? Fill out the form below and we'll get back to you with a tailored proposal."
        className="pt-0"
      >
        <div className="mx-auto max-w-4xl">
          <div className="shine grain rounded-[2.5rem] border bg-card p-8 md:p-12 shadow-xl">
            <Form {...form}>
              <form
                onSubmit={form.handleSubmit(onSubmit)}
                className="mt-6 grid gap-4"
                data-testid="form-contact"
              >
                <FormField
                  control={form.control}
                  name="name"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel data-testid="label-name">Name</FormLabel>
                      <FormControl>
                        <Input
                          placeholder="Your full name"
                          {...field}
                          data-testid="input-name"
                        />
                      </FormControl>
                      <FormMessage data-testid="error-name" />
                    </FormItem>
                  )}
                />

                <div className="grid gap-4 md:grid-cols-2">
                  <FormField
                    control={form.control}
                    name="phone"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel data-testid="label-phone">Phone</FormLabel>
                        <FormControl>
                          <Input
                            placeholder="10-digit mobile number"
                            {...field}
                            data-testid="input-phone"
                          />
                        </FormControl>
                        <FormMessage data-testid="error-phone" />
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={form.control}
                    name="email"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel data-testid="label-email">Email</FormLabel>
                        <FormControl>
                          <Input
                            placeholder="you@company.com"
                            {...field}
                            data-testid="input-email"
                          />
                        </FormControl>
                        <FormMessage data-testid="error-email" />
                      </FormItem>
                    )}
                  />
                </div>

                <FormField
                  control={form.control}
                  name="message"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel data-testid="label-message">Message</FormLabel>
                      <FormControl>
                        <Textarea
                          placeholder="Tell us your site type, number of staff, and shift timings"
                          className="min-h-[120px]"
                          {...field}
                          data-testid="input-message"
                        />
                      </FormControl>
                      <FormMessage data-testid="error-message" />
                    </FormItem>
                  )}
                />

                <Button
                  type="submit"
                  className="mt-2 rounded-xl"
                  disabled={submitting}
                  data-testid="button-submit"
                >
                  <Send className="mr-2 h-4 w-4" />
                  {submitting ? "Sending…" : "Send Message"}
                </Button>

                <div className="text-xs text-muted-foreground" data-testid="text-form-note">
                  Note: In this prototype, submissions are saved only in your browser session.
                </div>
              </form>
            </Form>
          </div>
        </div>
      </Section>
    </SiteLayout>
  );
}
