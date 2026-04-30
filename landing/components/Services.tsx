import { ArrowRightIcon, DoorIcon, WindowIcon, LeafIcon, HammerIcon, SparkleIcon } from "./Icons";

const featuredServices = [
  {
    icon: WindowIcon,
    title: "Replacement Windows",
    blurb:
      "Double- and triple-pane Low-E vinyl, fiberglass, and wood-clad windows custom-fit for Texas heat.",
    image: "/images/service-windows.jpg",
    alt: "Bright dining room with large replacement windows.",
  },
  {
    icon: DoorIcon,
    title: "Entry & Patio Doors",
    blurb:
      "Fiberglass, steel, sliding, and French doors with secure hardware and durable finishes.",
    image: "/images/service-door.jpg",
    alt: "Modern glass entry door set into a dark exterior wall.",
  },
  {
    icon: LeafIcon,
    title: "Energy-Efficient Glass",
    blurb:
      "Low-E coatings, argon fills, and warm-edge spacers that help rooms stay cooler and quieter.",
    image: "/images/energy-window.jpg",
    alt: "Interior window with bright blue daylight through divided panes.",
  },
];

const additionalServices = [
  {
    icon: HammerIcon,
    title: "Storm & Impact Windows",
    blurb: "Reinforced glass packages for hail, wind, security, and sound control.",
  },
  {
    icon: HammerIcon,
    title: "Commercial Glazing",
    blurb: "Storefronts, office systems, and tenant build-outs handled end-to-end.",
  },
  {
    icon: SparkleIcon,
    title: "Custom Specialty Shapes",
    blurb: "Arches, transoms, bay windows, and made-to-measure architectural details.",
  },
];

export function Services() {
  return (
    <section id="services" className="bg-white py-20 sm:py-28">
      <div className="container-x">
        <div className="mx-auto max-w-2xl text-center">
          <span className="eyebrow">What we install</span>
          <h2 className="section-title mt-3">
            Premium products with installation that feels calm from start to finish.
          </h2>
          <p className="mt-4 text-base leading-relaxed text-ink-600 sm:text-lg">
            We keep the product menu focused, the quote clear, and the craftsmanship accountable. No subcontractors - our crews, our standards.
          </p>
        </div>

        <div className="mt-12 grid gap-5 lg:grid-cols-3">
          {featuredServices.map((s) => (
            <article key={s.title} className="card group overflow-hidden p-0" data-reveal="scale">
              <div className="image-frame h-52 rounded-none">
                <img
                  src={s.image}
                  alt={s.alt}
                  className="h-full w-full object-cover"
                  loading="lazy"
                  decoding="async"
                  data-parallax="18"
                />
              </div>
              <div className="p-5">
                <div className="flex items-center gap-3">
                  <div className="grid h-10 w-10 place-items-center rounded-lg bg-brand-50 text-brand-600 transition group-hover:bg-brand-500 group-hover:text-white">
                    <s.icon className="h-5 w-5" />
                  </div>
                  <h3 className="font-display text-2xl font-semibold text-ink-900">{s.title}</h3>
                </div>
                <p className="mt-4 text-sm leading-relaxed text-ink-600">{s.blurb}</p>
                <a
                  href="#quote"
                  className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-brand-700 hover:text-brand-800"
                >
                  Get a quote
                  <ArrowRightIcon className="h-4 w-4" />
                </a>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-8 grid gap-3 lg:grid-cols-3">
          {additionalServices.map((s) => (
            <article
              key={s.title}
              className="flex items-start gap-3 rounded-lg border border-ink-100 bg-ink-50 p-4"
              data-reveal
            >
              <div className="grid h-9 w-9 flex-none place-items-center rounded-lg bg-white text-brand-600">
                <s.icon className="h-4 w-4" />
              </div>
              <div>
                <h3 className="font-semibold text-ink-900">{s.title}</h3>
                <p className="mt-1 text-sm text-ink-600">{s.blurb}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
