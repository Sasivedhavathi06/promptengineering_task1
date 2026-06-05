import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { z } from "zod";
import { MapPin, Phone, Mail, Clock, Check, Instagram, Facebook, MessageCircle } from "lucide-react";
import { SectionHeading } from "../components/SectionHeading";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact & Book — Glow & Grace Salon Bangalore" },
      {
        name: "description",
        content:
          "Book an appointment at Glow & Grace Salon, Bangalore. Find our address, contact details and salon hours.",
      },
      { property: "og:title", content: "Contact — Glow & Grace Salon" },
      { property: "og:description", content: "Book your appointment in Bangalore." },
      { property: "og:url", content: "/contact" },
    ],
    links: [{ rel: "canonical", href: "/contact" }],
  }),
  component: ContactPage,
});

const schema = z.object({
  name: z.string().trim().min(2, "Please share your name").max(100),
  email: z.string().trim().email("Please enter a valid email").max(255),
  phone: z.string().trim().min(7, "Please enter a valid phone").max(20),
  service: z.string().min(1, "Please choose a service"),
  message: z.string().trim().max(1000).optional(),
});

type Errors = Partial<Record<keyof z.infer<typeof schema>, string>>;

function ContactPage() {
  const [errors, setErrors] = useState<Errors>({});
  const [submitted, setSubmitted] = useState(false);

  function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const parsed = schema.safeParse({
      name: fd.get("name"),
      email: fd.get("email"),
      phone: fd.get("phone"),
      service: fd.get("service"),
      message: fd.get("message") ?? "",
    });
    if (!parsed.success) {
      const errs: Errors = {};
      for (const issue of parsed.error.issues) {
        const k = issue.path[0] as keyof Errors;
        if (!errs[k]) errs[k] = issue.message;
      }
      setErrors(errs);
      return;
    }
    setErrors({});
    setSubmitted(true);
  }

  return (
    <>
      <section className="border-b border-border bg-secondary/30 py-20">
        <div className="mx-auto max-w-3xl px-6 text-center lg:px-10">
          <SectionHeading
            align="center"
            eyebrow="Get in touch"
            title={<>Schedule your <span className="italic text-primary">visit</span></>}
            description="Tell us a little about what you need and we'll be in touch within a few hours."
          />
        </div>
      </section>

      <section className="py-20">
        <div className="mx-auto grid max-w-7xl gap-12 px-6 lg:grid-cols-[1.2fr_1fr] lg:px-10">
          {/* Form */}
          <div className="rounded-3xl border border-border bg-card p-8 shadow-sm md:p-10">
            {submitted ? (
              <div className="flex flex-col items-center justify-center py-16 text-center">
                <div className="mb-5 inline-flex h-14 w-14 items-center justify-center rounded-full bg-primary/10 text-primary">
                  <Check className="h-6 w-6" />
                </div>
                <h3 className="font-display text-3xl text-foreground">Thank you!</h3>
                <p className="mt-2 max-w-sm text-muted-foreground">
                  Your request is in. A member of our team will reach out shortly to confirm your appointment.
                </p>
              </div>
            ) : (
              <form onSubmit={onSubmit} noValidate className="space-y-5">
                <Field label="Your name" name="name" placeholder="Anika Sharma" error={errors.name} />
                <div className="grid gap-5 sm:grid-cols-2">
                  <Field label="Email" name="email" type="email" placeholder="you@email.com" error={errors.email} />
                  <Field label="Phone" name="phone" type="tel" placeholder="+91 98765 43210" error={errors.phone} />
                </div>
                <div>
                  <label className="mb-1.5 block text-xs font-medium uppercase tracking-widest text-foreground/70">
                    Service interested in
                  </label>
                  <select
                    name="service"
                    defaultValue=""
                    className="w-full rounded-lg border border-input bg-background px-4 py-3 text-sm text-foreground focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
                  >
                    <option value="" disabled>Select a service…</option>
                    <option>Hair Styling & Haircuts</option>
                    <option>Skin & Facial Treatments</option>
                    <option>Bridal Makeover</option>
                    <option>Nail & Grooming</option>
                    <option>Not sure yet</option>
                  </select>
                  {errors.service && <p className="mt-1 text-xs text-destructive">{errors.service}</p>}
                </div>
                <div>
                  <label className="mb-1.5 block text-xs font-medium uppercase tracking-widest text-foreground/70">
                    Anything we should know? <span className="normal-case text-muted-foreground/70">(optional)</span>
                  </label>
                  <textarea
                    name="message"
                    rows={4}
                    placeholder="Preferred date, occasion, hair type…"
                    className="w-full resize-none rounded-lg border border-input bg-background px-4 py-3 text-sm text-foreground focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
                  />
                </div>
                <button
                  type="submit"
                  className="inline-flex w-full items-center justify-center rounded-full bg-primary px-7 py-3.5 text-sm font-medium text-primary-foreground transition hover:bg-primary/90"
                >
                  Send Booking Request
                </button>
              </form>
            )}
          </div>

          {/* Info */}
          <div className="space-y-6">
            <InfoCard icon={MapPin} title="Visit">
              100 Lavelle Road<br />Bangalore, Karnataka 560001
            </InfoCard>
            <InfoCard icon={Phone} title="Call">
              <a href="tel:+919876543210" className="hover:text-primary">+91 98765 43210</a>
            </InfoCard>
            <InfoCard icon={Mail} title="Email">
              <a href="mailto:hello@glowandgrace.in" className="hover:text-primary">hello@glowandgrace.in</a>
            </InfoCard>
            <InfoCard icon={Clock} title="Hours">
              Mon–Sat · 10:00 – 20:00<br />Sun · 11:00 – 18:00
            </InfoCard>
            <div className="flex gap-3 pt-2">
              <a href="#" aria-label="Instagram" className="rounded-full border border-border bg-background p-3 text-foreground/70 transition hover:border-primary hover:text-primary">
                <Instagram className="h-4 w-4" />
              </a>
              <a href="#" aria-label="Facebook" className="rounded-full border border-border bg-background p-3 text-foreground/70 transition hover:border-primary hover:text-primary">
                <Facebook className="h-4 w-4" />
              </a>
              <a href="#" aria-label="WhatsApp" className="rounded-full border border-border bg-background p-3 text-foreground/70 transition hover:border-primary hover:text-primary">
                <MessageCircle className="h-4 w-4" />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Map */}
      <section className="pb-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <div className="overflow-hidden rounded-3xl border border-border shadow-sm">
            <iframe
              title="Glow & Grace Salon Location"
              src="https://www.google.com/maps?q=Lavelle+Road+Bangalore&output=embed"
              className="h-[420px] w-full"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>
      </section>
    </>
  );
}

function Field({
  label,
  name,
  type = "text",
  placeholder,
  error,
}: {
  label: string;
  name: string;
  type?: string;
  placeholder?: string;
  error?: string;
}) {
  return (
    <div>
      <label className="mb-1.5 block text-xs font-medium uppercase tracking-widest text-foreground/70">
        {label}
      </label>
      <input
        name={name}
        type={type}
        placeholder={placeholder}
        className="w-full rounded-lg border border-input bg-background px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground/60 focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
      />
      {error && <p className="mt-1 text-xs text-destructive">{error}</p>}
    </div>
  );
}

function InfoCard({
  icon: Icon,
  title,
  children,
}: {
  icon: React.ComponentType<{ className?: string }>;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <div className="flex gap-4 rounded-2xl border border-border bg-card p-5">
      <div className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary">
        <Icon className="h-4 w-4" />
      </div>
      <div>
        <p className="text-xs font-medium uppercase tracking-widest text-foreground/60">{title}</p>
        <div className="mt-1 text-sm leading-relaxed text-foreground">{children}</div>
      </div>
    </div>
  );
}