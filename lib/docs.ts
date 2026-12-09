import "server-only"

import type { ComponentType } from "react"

import type { Locale } from "@/lib/i18n/config"

import En01TheVision, { frontmatter as En01TheVisionMeta } from "@/content/docs/en/01-the-vision.mdx"
import Fr01TheVision, { frontmatter as Fr01TheVisionMeta } from "@/content/docs/fr/01-the-vision.mdx"
import En02HowItWorks, { frontmatter as En02HowItWorksMeta } from "@/content/docs/en/02-how-it-works.mdx"
import Fr02HowItWorks, { frontmatter as Fr02HowItWorksMeta } from "@/content/docs/fr/02-how-it-works.mdx"
import En03TheDeveloperPact, { frontmatter as En03TheDeveloperPactMeta } from "@/content/docs/en/03-the-developer-pact.mdx"
import Fr03TheDeveloperPact, { frontmatter as Fr03TheDeveloperPactMeta } from "@/content/docs/fr/03-the-developer-pact.mdx"
import En04ActorsAndResponsibilities, { frontmatter as En04ActorsAndResponsibilitiesMeta } from "@/content/docs/en/04-actors-and-responsibilities.mdx"
import Fr04ActorsAndResponsibilities, { frontmatter as Fr04ActorsAndResponsibilitiesMeta } from "@/content/docs/fr/04-actors-and-responsibilities.mdx"
import En05TheEconomicFramework, { frontmatter as En05TheEconomicFrameworkMeta } from "@/content/docs/en/05-the-economic-framework.mdx"
import Fr05TheEconomicFramework, { frontmatter as Fr05TheEconomicFrameworkMeta } from "@/content/docs/fr/05-the-economic-framework.mdx"
import En06QualityAndAccountableDelivery, { frontmatter as En06QualityAndAccountableDeliveryMeta } from "@/content/docs/en/06-quality-and-accountable-delivery.mdx"
import Fr06QualityAndAccountableDelivery, { frontmatter as Fr06QualityAndAccountableDeliveryMeta } from "@/content/docs/fr/06-quality-and-accountable-delivery.mdx"
import En07GovernanceAndTransparency, { frontmatter as En07GovernanceAndTransparencyMeta } from "@/content/docs/en/07-governance-and-transparency.mdx"
import Fr07GovernanceAndTransparency, { frontmatter as Fr07GovernanceAndTransparencyMeta } from "@/content/docs/fr/07-governance-and-transparency.mdx"
import En08MarketZonesAndStandards, { frontmatter as En08MarketZonesAndStandardsMeta } from "@/content/docs/en/08-market-zones-and-standards.mdx"
import Fr08MarketZonesAndStandards, { frontmatter as Fr08MarketZonesAndStandardsMeta } from "@/content/docs/fr/08-market-zones-and-standards.mdx"
import En09JoinTheModel, { frontmatter as En09JoinTheModelMeta } from "@/content/docs/en/09-join-the-model.mdx"
import Fr09JoinTheModel, { frontmatter as Fr09JoinTheModelMeta } from "@/content/docs/fr/09-join-the-model.mdx"

export interface DocMeta {
  slug: string
  title: string
  description: string
  order: number
}

interface DocEntry {
  Content: ComponentType
  meta: unknown
}

/**
 * Static registry of compiled MDX chapters, keyed by locale and slug.
 *
 * Both the component and its frontmatter come from the compiled module, so
 * nothing here touches the filesystem. That matters on Cloudflare Workers and
 * other serverless runtimes, where the content directory is not readable at
 * request time — reading it there silently yielded an empty chapter list.
 */
const docRegistry: Record<Locale, Record<string, DocEntry>> = {
  en: {
    "01-the-vision": { Content: En01TheVision, meta: En01TheVisionMeta },
    "02-how-it-works": { Content: En02HowItWorks, meta: En02HowItWorksMeta },
    "03-the-developer-pact": { Content: En03TheDeveloperPact, meta: En03TheDeveloperPactMeta },
    "04-actors-and-responsibilities": { Content: En04ActorsAndResponsibilities, meta: En04ActorsAndResponsibilitiesMeta },
    "05-the-economic-framework": { Content: En05TheEconomicFramework, meta: En05TheEconomicFrameworkMeta },
    "06-quality-and-accountable-delivery": { Content: En06QualityAndAccountableDelivery, meta: En06QualityAndAccountableDeliveryMeta },
    "07-governance-and-transparency": { Content: En07GovernanceAndTransparency, meta: En07GovernanceAndTransparencyMeta },
    "08-market-zones-and-standards": { Content: En08MarketZonesAndStandards, meta: En08MarketZonesAndStandardsMeta },
    "09-join-the-model": { Content: En09JoinTheModel, meta: En09JoinTheModelMeta },
  },
  fr: {
    "01-the-vision": { Content: Fr01TheVision, meta: Fr01TheVisionMeta },
    "02-how-it-works": { Content: Fr02HowItWorks, meta: Fr02HowItWorksMeta },
    "03-the-developer-pact": { Content: Fr03TheDeveloperPact, meta: Fr03TheDeveloperPactMeta },
    "04-actors-and-responsibilities": { Content: Fr04ActorsAndResponsibilities, meta: Fr04ActorsAndResponsibilitiesMeta },
    "05-the-economic-framework": { Content: Fr05TheEconomicFramework, meta: Fr05TheEconomicFrameworkMeta },
    "06-quality-and-accountable-delivery": { Content: Fr06QualityAndAccountableDelivery, meta: Fr06QualityAndAccountableDeliveryMeta },
    "07-governance-and-transparency": { Content: Fr07GovernanceAndTransparency, meta: Fr07GovernanceAndTransparencyMeta },
    "08-market-zones-and-standards": { Content: Fr08MarketZonesAndStandards, meta: Fr08MarketZonesAndStandardsMeta },
    "09-join-the-model": { Content: Fr09JoinTheModel, meta: Fr09JoinTheModelMeta },
  },
}

/** Normalise a raw MDX frontmatter object into a DocMeta. */
function toDocMeta(slug: string, raw: unknown): DocMeta {
  const data = (raw ?? {}) as Record<string, unknown>
  return {
    slug,
    title: typeof data.title === "string" ? data.title : slug,
    description: typeof data.description === "string" ? data.description : "",
    order: typeof data.order === "number" ? data.order : 99,
  }
}

/** The compiled MDX component for a chapter, or undefined if it does not exist. */
export function loadDoc(locale: Locale, slug: string): ComponentType | undefined {
  return docRegistry[locale]?.[slug]?.Content
}

export function getDocSlugs(locale: Locale): string[] {
  return getDocList(locale).map((doc) => doc.slug)
}

/** Ordered chapter list for the current locale, from MDX frontmatter. */
export function getDocList(locale: Locale): DocMeta[] {
  return Object.entries(docRegistry[locale] ?? {})
    .map(([slug, entry]) => toDocMeta(slug, entry.meta))
    .sort((a, b) => a.order - b.order)
}

/** Frontmatter metadata for a single chapter. */
export function getDocMeta(locale: Locale, slug: string): DocMeta | undefined {
  const entry = docRegistry[locale]?.[slug]
  return entry ? toDocMeta(slug, entry.meta) : undefined
}

/** Neighbouring chapters for prev/next navigation. */
export function getDocNeighbours(locale: Locale, slug: string) {
  const docs = getDocList(locale)
  const index = docs.findIndex((doc) => doc.slug === slug)
  return {
    prev: index > 0 ? docs[index - 1] : undefined,
    next: index >= 0 && index < docs.length - 1 ? docs[index + 1] : undefined,
  }
}
