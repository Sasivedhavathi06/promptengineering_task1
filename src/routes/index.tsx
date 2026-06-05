import { createFileRoute, Link } from "@tanstack/react-router";
import { Scissors, Sparkles, Crown, Hand, Heart, Award, Clock, Leaf, Star, MapPin, Phone } from "lucide-react";
import heroImg from "../assets/hero.jpg";
import interiorImg from "../assets/interior.jpg";
import { SectionHeading } from "../components/SectionHeading";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Glow & Grace Salon — Beauty Salon in Bangalore" },
      {
        name: "description",
        content:
          "Beautiful Hair. Radiant Skin. Complete Confidence. Premium hair, skin, bridal & nail care in Bangalore. Book your appointment today.",
      },
      { property: "og:title", content: "Glow & Grace Salon — Beauty Salon in Bangalore" },
      {
        property: "og:description",
        content: "Beautiful Hair. Radiant Skin. Complete Confidence.",
      },
      { property: "og:url", content: "/" },
    ],
    links: [{ rel: "canonical", href: "/" }],
  }),
  component: HomePage,
});

const benefits = [
  { icon: Award, title: "Expert Stylists", text: "Trained professionals with 10+ years of experience in advanced techniques." },
  { icon: Leaf, title: "Premium Products", text: "Globally sourced, sulfate-free and skin-safe formulations only." },
  { icon: Heart, title: "Personalized Care", text: "Every service tailored to your hair, skin and lifestyle." },
  { icon: Sparkles, title: "Relaxing Ambience", text: "An intimate, candle-lit space designed for true unwinding." },
  { icon: Clock, title: "On-Time Service", text: "We respect your schedule — appointments always start on time." },
  { icon: Star, title: "Affordable Luxury", text: "Five-star treatments at honest, transparent prices." },
];

const testimonials = [
  {
    quote: "My bridal makeover was a dream. The team understood my vision and made me feel like the most beautiful version of myself.",
    name: "Ananya R.",
    service: "Bridal Makeover",
  },
  {
    quote: "I've finally found a salon that gets my hair. The colour I got six weeks ago still looks freshly done.",
    name: "Priya M.",
    service: "Hair Colour & Cut",
  },
  {
    quote: "The facial here is on another level. My skin has never looked this calm and radiant. Worth every rupee.",
    name: "Sneha K.",
    service: "Signature Facial",
  },
];

function HomePage() {
  return (
    <>
      {/* Split-screen hero */}
      <section className="relative">
        <div className="grid min-h-[calc(100vh-73px)] lg:grid-cols-2">
          <div className="flex items-center px-6 py-16 md:px-12 lg:px-16 xl:px-24">
            <div className="max-w-xl">
              <p className="mb-5 text-xs font-medium uppercase tracking-[0.3em] text-primary">
                Bangalore · Est. 2018
              </p>
              <h1 className="font-display text-5xl leading-[1.05] text-foreground md:text-6xl lg:text-7xl">
                Beautiful Hair.
                <br />
                <span className="italic text-primary">Radiant</span> Skin.
                <br />
                Complete Confidence.
              </h1>
              <p className="mt-6 max-w-md text-base leading-relaxed text-muted-foreground md:text-lg">
                A soft-luxury salon for women who care about how they feel as
                much as how they look. Hair, skin, bridal and nails —
                thoughtfully crafted by hand.
              </p>
              <div className="mt-9 flex flex-wrap items-center gap-3">
                <Link
                  to="/contact"
                  className="inline-flex items-center justify-center rounded-full bg-primary px-7 py-3.5 text-sm font-medium text-primary-foreground shadow-md transition hover:bg-primary/90 hover:shadow-lg"
                >
                  Book Appointment
                </Link>
                <Link
                  to="/services"
                  className="inline-flex items-center justify-center rounded-full border border-primary/40 px-7 py-3.5 text-sm font-medium text-foreground transition hover:border-primary hover:bg-primary/5"
                >
                  Explore Services
                </Link>
              </div>
              <div className="mt-10 flex items-center gap-6 text-xs text-muted-foreground">
                <div className="flex items-center gap-1">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="h-3.5 w-3.5 fill-primary text-primary" />
                  ))}
                </div>
                <span>4.9 average · 800+ happy clients</span>
              </div>
            </div>
          </div>

          <div className="relative h-[60vh] overflow-hidden lg:h-auto">
            <img
              src={heroImg}
              alt="Stylist at Glow & Grace Salon in Bangalore"
              width={1280}
              height={1600}
              className="h-full w-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-primary/20 via-transparent to-transparent" />
            <div className="absolute bottom-6 left-6 right-6 rounded-2xl bg-background/90 px-5 py-4 shadow-xl backdrop-blur md:left-auto md:right-8 md:max-w-xs">
              <p className="font-display text-2xl italic text-primary">"Where you arrive a guest and leave glowing."</p>
            </div>
          </div>
        </div>
      </section>

      {/* About */}
      <section className="bg-secondary/30 py-24">
        <div className="mx-auto grid max-w-7xl gap-12 px-6 lg:grid-cols-2 lg:items-center lg:px-10">
          <div className="relative">
            <img
              src={interiorImg}
              alt="Interior of Glow & Grace Salon"
              width={1600}
              height={1100}
              loading="lazy"
              className="rounded-2xl object-cover shadow-xl"
            />
            <div className="absolute -bottom-6 -right-6 hidden rounded-2xl border border-border bg-background p-6 shadow-lg md:block">
              <p className="font-display text-4xl text-primary">7+</p>
              <p className="text-xs uppercase tracking-widest text-muted-foreground">Years in Bangalore</p>
            </div>
          </div>
          <div>
            <SectionHeading
              eyebrow="Our Story"
              title={<>A beauty atelier built on <span className="italic text-primary">care</span>.</>}
              description="Glow & Grace was founded by a small team of stylists and skin therapists who believed Bangalore deserved a salon that felt like a sanctuary. Today, we serve working professionals, college students and brides-to-be — each with the same attention to detail."
            />
            <div className="mt-8 grid grid-cols-2 gap-6">
              <div>
                <p className="font-display text-3xl text-primary">800+</p>
                <p className="text-sm text-muted-foreground">Loyal clients</p>
              </div>
              <div>
                <p className="font-display text-3xl text-primary">150+</p>
                <p className="text-sm text-muted-foreground">Bridal stories</p>
              </div>
            </div>
            <Link
              to="/about"
              className="mt-8 inline-flex items-center text-sm font-medium text-primary hover:underline"
            >
              Read our full story →
            </Link>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <SectionHeading
            align="center"
            eyebrow="Why Choose Us"
            title={<>Six reasons we're <span className="italic text-primary">Bangalore's favourite</span></>}
            description="We obsess over the small things — the temperature of the water, the music in the room, the formulation of every product we use."
          />
          <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {benefits.map((b) => (
              <div
                key={b.title}
                className="group rounded-2xl border border-border bg-card p-8 transition-all hover:border-primary/40 hover:shadow-lg"
              >
                <div className="mb-5 inline-flex h-12 w-12 items-center justify-center rounded-full bg-primary/10 text-primary transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
                  <b.icon className="h-5 w-5" />
                </div>
                <h3 className="font-display text-2xl text-foreground">{b.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{b.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="bg-secondary/30 py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <SectionHeading
            align="center"
            eyebrow="Kind Words"
            title="Loved by our clients"
          />
          <div className="mt-14 grid gap-6 md:grid-cols-3">
            {testimonials.map((t) => (
              <figure
                key={t.name}
                className="rounded-2xl border border-border bg-background p-8 shadow-sm"
              >
                <div className="mb-4 flex gap-0.5">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="h-4 w-4 fill-primary text-primary" />
                  ))}
                </div>
                <blockquote className="font-display text-xl leading-snug text-foreground">
                  "{t.quote}"
                </blockquote>
                <figcaption className="mt-6 border-t border-border pt-4">
                  <p className="font-medium text-foreground">{t.name}</p>
                  <p className="text-xs text-muted-foreground">{t.service}</p>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* Contact preview */}
      <section className="py-24">
        <div className="mx-auto max-w-5xl px-6 lg:px-10">
          <div className="overflow-hidden rounded-3xl bg-gradient-to-br from-primary to-accent p-10 text-center md:p-16">
            <h2 className="font-display text-4xl leading-tight text-primary-foreground md:text-5xl">
              Schedule your visit
            </h2>
            <p className="mx-auto mt-4 max-w-lg text-primary-foreground/90">
              Reserve a quiet hour for yourself. Walk-ins welcome, but appointments are loved more.
            </p>
            <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
              <Link
                to="/contact"
                className="inline-flex items-center justify-center rounded-full bg-background px-7 py-3.5 text-sm font-medium text-primary shadow transition hover:shadow-lg"
              >
                Book Appointment
              </Link>
              <a
                href="tel:+919876543210"
                className="inline-flex items-center gap-2 rounded-full border border-primary-foreground/40 px-7 py-3.5 text-sm font-medium text-primary-foreground transition hover:bg-primary-foreground/10"
              >
                <Phone className="h-4 w-4" /> +91 98765 43210
              </a>
            </div>
            <p className="mt-6 inline-flex items-center gap-2 text-xs text-primary-foreground/80">
              <MapPin className="h-3.5 w-3.5" /> 100 Lavelle Road, Bangalore
            </p>
          </div>
        </div>
      </section>
    </>
  );
}