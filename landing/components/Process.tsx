const steps = [
  {
    n: "01",
    title: "Call or request a quote",
    body: "Tell us about your project and we will schedule your free in-home consultation.",
  },
  {
    n: "02",
    title: "In-home design consult",
    body: "A senior consultant measures, listens, and walks through products, finishes, and energy upgrades.",
  },
  {
    n: "03",
    title: "Written quote, no pressure",
    body: "You get an itemized written quote you can compare at your own pace.",
  },
  {
    n: "04",
    title: "Expert installation",
    body: "Our W-2 crews install, finish, inspect, and clean the workspace before they leave.",
  },
];

export function Process() {
  return (
    <section id="process" className="bg-ink-50 py-20 sm:py-28">
      <div className="container-x grid gap-12 lg:grid-cols-12 lg:items-center">
        <div className="lg:col-span-5" data-reveal="left">
          <div className="image-frame h-80 border border-ink-100 bg-white shadow-card sm:h-[30rem]">
            <img
              src="/images/hero-front-porch.jpg"
              alt="Freshly painted front porch with windows and an entry door."
              className="h-full w-full object-cover"
              loading="lazy"
              decoding="async"
              data-parallax="20"
            />
          </div>
        </div>

        <div className="lg:col-span-7" data-reveal="right">
          <span className="eyebrow">How it works</span>
          <h2 className="section-title mt-3">A simpler path from first call to finished install.</h2>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-ink-600 sm:text-lg">
            The process is intentionally plain: measure well, explain the tradeoffs, quote clearly, and install carefully.
          </p>

          <ol className="mt-10 space-y-6">
            {steps.map((s) => (
              <li key={s.n} className="flex gap-4" data-reveal>
                <div className="grid h-12 w-12 flex-none place-items-center rounded-lg bg-white font-display text-xl font-semibold text-brand-600 shadow-card">
                  {s.n}
                </div>
                <div className="border-b border-ink-200 pb-6">
                  <h3 className="font-display text-2xl font-semibold text-ink-900">{s.title}</h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-ink-600">{s.body}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
