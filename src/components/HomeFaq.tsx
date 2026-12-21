import { useT } from "@/lib/i18n";

// FAQ ringkas di beranda. Teks sama dengan FAQPage JSON-LD beranda dan ikut
// ter-prerender ke HTML mentah (SEO/AEO).
export function HomeFaq() {
  const t = useT();
  const faqs = [
    { q: t("faq.q1"), a: t("faq.a1") },
    { q: t("faq.q2"), a: t("faq.a2") },
    { q: t("faq.q3"), a: t("faq.a3") },
  ];
  return (
    <section className="space-y-2" aria-labelledby="home-faq">
      <h2 id="home-faq" className="font-display text-base font-bold tracking-tight">
        {t("faq.heading")}
      </h2>
      <div className="divide-y divide-border/60 overflow-hidden rounded-xl border">
        {faqs.map((f) => (
          <details key={f.q} className="group">
            <summary className="flex cursor-pointer list-none items-center justify-between gap-2 px-3 py-2.5 text-sm font-semibold text-foreground marker:hidden">
              {f.q}
              <span aria-hidden className="text-muted-foreground group-open:hidden">
                +
              </span>
              <span aria-hidden className="hidden text-muted-foreground group-open:inline">
                −
              </span>
            </summary>
            <p className="px-3 pb-3 text-sm leading-relaxed text-muted-foreground">{f.a}</p>
          </details>
        ))}
      </div>
    </section>
  );
}
