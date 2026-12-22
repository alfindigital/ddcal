import { createFileRoute } from "@tanstack/react-router";
import { z } from "zod";
import { HomePage } from "@/components/HomePage";
import { SITE_URL, buildMeta, canonical } from "@/lib/seo";
import { faqJsonLd, softwareJsonLd } from "@/lib/jsonld";

const DEFAULT_DD = 30;
const DEFAULT_AWAL = 10_000_000;
const DEFAULT_SISA = 7_000_000;

const searchSchema = z.object({
  dd: z.number().int().min(1).max(99).optional().catch(DEFAULT_DD),
  mode: z.enum(["pct", "eq"]).optional().catch("pct"),
  awal: z.number().int().min(0).max(1_000_000_000_000).optional().catch(DEFAULT_AWAL),
  sisa: z.number().int().min(0).max(1_000_000_000_000).optional().catch(DEFAULT_SISA),
});

export const Route = createFileRoute("/")({
  validateSearch: searchSchema,
  head: () => ({
    meta: buildMeta({ url: `${SITE_URL}/` }),
    links: canonical("/"),
    scripts: [
      { type: "application/ld+json", children: JSON.stringify(faqJsonLd()) },
      { type: "application/ld+json", children: JSON.stringify(softwareJsonLd()) },
    ],
  }),
  component: Home,
});

function Home() {
  const s = Route.useSearch();
  return (
    <HomePage
      initial={{
        dd: s.dd ?? DEFAULT_DD,
        mode: s.mode ?? "pct",
        awal: s.awal ?? DEFAULT_AWAL,
        sisa: s.sisa ?? DEFAULT_SISA,
      }}
    />
  );
}
