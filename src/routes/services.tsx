import { createFileRoute, Link } from "@tanstack/react-router";
import { Check } from "lucide-react";
import hairImg from "../assets/hair.jpg";
import facialImg from "../assets/facial.jpg";
import bridalImg from "../assets/bridal.jpg";
import nailsImg from "../assets/nails.jpg";
import { SectionHeading } from "../components/SectionHeading";

export const Route = createFileRoute("/services")({
  head: () => ({
    meta: [
      { title: "Services — Glow & Grace Salon Bangalore" },
      {
        name: "description",
        content:
          "Hair styling, skin & facial treatments, bridal makeovers and nail care at Glow & Grace Salon, Bangalore.",
      },
      { property: "og:title", content: "Services — Glow & Grace Salon" },
      {
        property: "og:description",
        content: "Hair, skin, bridal and nail care services in Bangalore.",
      },
      { property: "og:url", content: "/services" },
    ],
    links: [{ rel: "canonical", href: "/services" }],
  }),
  component: ServicesPage,
});

const services = [
  {
    title: "Hair Styling & Haircuts",
    image: hairImg,
    description:
      "Precision cuts, expert styling and rich, dimensional colour — designed around your face shape, hair texture and personality.",
    benefits: [
      "Consultative cuts tailored to your features",
      "Ammonia-free, salon-grade colour systems",
      "Keratin, smoothening and gloss treatments",
      "Blow-dries that hold for days",
    ],
  },
  {
    title: "Skin & Facial Treatments",
    image: facialImg,
    description:
      "Result-driven facials using clean, dermatologist-approved formulations. Calm, brighten and rebalance — never irritate.",
    benefits: [
      "Customised analysis for every skin type",
      "Hydration, anti-acne and glow facials",
      "Korean glass-skin signature treatment",
      "Gentle peels and brightening masks",
    ],
  },
  {
    title: "Bridal Makeovers",
    image: bridalImg,
    description:
      "From your first consultation to your final touch-up — we choreograph every detail so you can be entirely present on your day.",
    benefits: [
      "HD & airbrush bridal makeup",
      "Pre-bridal skin and hair packages",
      "Engagement, mehendi and reception looks",
      "On-location service across Bangalore",
    ],
  },
  {
    title: "Nail & Grooming Services",
    image: nailsImg,
    description:
      "A pristine nail bar and full grooming menu — manicures, pedicures, waxing and threading, all in our quiet, hygienic suites.",
    benefits: [
      "Classic, gel and extension manicures",
      "Spa pedicures with paraffin therapy",
      "Roll-on and crystal waxing",
      "Brow shaping and lash lifts",
    ],
  },
];

function ServicesPage() {
  return (
    <>
      <section className="border-b border-border bg-secondary/30 py-20">
        <div className="mx-auto max-w-7xl px-6 text-center lg:px-10">
          <SectionHeading
            align="center"
            eyebrow="Our Services"
            title={<>Curated <span className="italic text-primary">beauty rituals</span></>}
            description="Every service is a small ceremony — slow, considered and undeniably you."
          />
        </div>
      </section>

      <section className="py-20">
        <div className="mx-auto flex max-w-6xl flex-col gap-20 px-6 lg:px-10">
          {services.map((s, i) => (
            <article
              key={s.title}
              className={`grid gap-10 lg:grid-cols-2 lg:items-center ${i % 2 === 1 ? "lg:[&>div:first-child]:order-2" : ""}`}
            >
              <div>
                <img
                  src={s.image}
                  alt={s.title}
                  width={1200}
                  height={1400}
                  loading="lazy"
                  className="aspect-[4/5] w-full rounded-2xl object-cover shadow-lg"
                />
              </div>
              <div>
                <p className="text-xs font-medium uppercase tracking-[0.25em] text-primary">
                  0{i + 1}
                </p>
                <h2 className="mt-3 font-display text-4xl text-foreground md:text-5xl">
                  {s.title}
                </h2>
                <p className="mt-4 text-base leading-relaxed text-muted-foreground md:text-lg">
                  {s.description}
                </p>
                <ul className="mt-6 space-y-3">
                  {s.benefits.map((b) => (
                    <li key={b} className="flex items-start gap-3 text-sm text-foreground/80">
                      <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-primary/15 text-primary">
                        <Check className="h-3 w-3" />
                      </span>
                      {b}
                    </li>
                  ))}
                </ul>
                <Link
                  to="/contact"
                  className="mt-8 inline-flex items-center justify-center rounded-full bg-primary px-7 py-3.5 text-sm font-medium text-primary-foreground transition hover:bg-primary/90"
                >
                  Book This Service
                </Link>
              </div>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}