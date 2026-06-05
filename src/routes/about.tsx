import { createFileRoute, Link } from "@tanstack/react-router";
import interiorImg from "../assets/interior.jpg";
import heroImg from "../assets/hero.jpg";
import bridalImg from "../assets/bridal.jpg";
import { SectionHeading } from "../components/SectionHeading";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About — Glow & Grace Salon Bangalore" },
      {
        name: "description",
        content:
          "Learn about Glow & Grace Salon — a soft-luxury beauty destination in Bangalore for hair, skin, bridal and nail care.",
      },
      { property: "og:title", content: "About — Glow & Grace Salon" },
      { property: "og:description", content: "Our story, values, and team." },
      { property: "og:url", content: "/about" },
    ],
    links: [{ rel: "canonical", href: "/about" }],
  }),
  component: AboutPage,
});

const values = [
  { title: "Hand-crafted", text: "Every service is performed by senior stylists. No assembly-line beauty." },
  { title: "Skin-first", text: "We start with what's healthy — then layer on what's beautiful." },
  { title: "Honest pricing", text: "Transparent menus, no upsells, no surprise add-ons at checkout." },
  { title: "Quiet luxury", text: "Soft music, gentle lighting and a space that finally feels yours." },
];

function AboutPage() {
  return (
    <>
      <section className="py-20">
        <div className="mx-auto max-w-4xl px-6 text-center lg:px-10">
          <p className="mb-4 text-xs font-medium uppercase tracking-[0.3em] text-primary">
            About Glow & Grace
          </p>
          <h1 className="font-display text-5xl leading-tight text-foreground md:text-6xl">
            A salon built like a <span className="italic text-primary">sanctuary</span>.
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-muted-foreground md:text-lg">
            Founded in 2018 in the heart of Bangalore, Glow & Grace began with a
            simple idea: salons should feel as good as they look. Seven years
            later, we're proud to be the trusted second home for hundreds of
            working professionals, college students and brides across the city.
          </p>
        </div>
      </section>

      <section className="pb-20">
        <div className="mx-auto grid max-w-7xl gap-4 px-6 md:grid-cols-3 lg:px-10">
          <img src={interiorImg} alt="Salon interior" loading="lazy" className="h-72 w-full rounded-2xl object-cover md:h-96 md:col-span-2" />
          <img src={heroImg} alt="Salon styling" loading="lazy" className="h-72 w-full rounded-2xl object-cover md:h-96" />
          <img src={bridalImg} alt="Bridal work" loading="lazy" className="h-72 w-full rounded-2xl object-cover md:h-80" />
          <img src={interiorImg} alt="Salon detail" loading="lazy" className="h-72 w-full rounded-2xl object-cover md:h-80 md:col-span-2" />
        </div>
      </section>

      <section className="bg-secondary/30 py-20">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <SectionHeading
            align="center"
            eyebrow="What we stand for"
            title="Four values, every appointment"
          />
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {values.map((v) => (
              <div key={v.title} className="rounded-2xl border border-border bg-background p-6">
                <h3 className="font-display text-2xl text-foreground">{v.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{v.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 text-center">
        <div className="mx-auto max-w-2xl px-6">
          <h2 className="font-display text-4xl text-foreground md:text-5xl">Come say hello.</h2>
          <p className="mt-4 text-muted-foreground">We'd love to meet you — and your hair.</p>
          <Link to="/contact" className="mt-8 inline-flex rounded-full bg-primary px-7 py-3.5 text-sm font-medium text-primary-foreground transition hover:bg-primary/90">
            Schedule Your Visit
          </Link>
        </div>
      </section>
    </>
  );
}