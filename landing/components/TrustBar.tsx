import { site } from "@/lib/site";

export function TrustBar() {
  const stats = [
    { value: `${site.yearsInBusiness}+`, label: "Years in Texas" },
    { value: site.installsCompleted.toLocaleString() + "+", label: "Homes upgraded" },
    { value: `${site.reviewAverage}★`, label: `${site.reviewCount}+ reviews` },
    { value: "30%", label: "Avg. energy savings" },
  ];

  return (
    <section className="border-y border-ink-100 bg-ink-50">
      <div className="container-x grid grid-cols-2 gap-6 py-8 sm:grid-cols-4">
        {stats.map((s) => (
          <div key={s.label} className="text-center sm:text-left" data-reveal>
            <div className="font-display text-3xl font-semibold text-ink-900 sm:text-4xl">
              {s.value}
            </div>
            <div className="mt-0.5 text-sm text-ink-600">{s.label}</div>
          </div>
        ))}
      </div>
    </section>
  );
}
