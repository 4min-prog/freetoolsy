import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getTranslations, getMessages, setRequestLocale } from "next-intl/server";
import { NextIntlClientProvider } from "next-intl";
import { Link } from "@/i18n/navigation";
import { categories, getTool, isToolNew, tools, type Tool } from "@/data/tools";
import type { Locale } from "@/i18n/routing";
import {
  categoryPath,
  categoryUrl,
  localizedUrl,
  siteUrl,
  toolPath,
  toolUrl,
} from "@/lib/paths";
import { pickToolMessages } from "@/lib/clientMessages";
import { clampDescription } from "@/lib/seo";
import { applyFiscalTokens } from "@/lib/fiscalContent";
import { POPULAR_SLUGS } from "@/data/popular";
import { DYNAMIC_TOOL_SLUGS } from "@/data/dynamicTools";
import ToolLoader from "@/components/tools/ToolLoader";
import ToolDynamic from "@/components/tools/ToolDynamic";
import { guides } from "@/data/guides";
import JsonLd from "@/components/JsonLd";
import ToolJsonLd from "@/components/ToolJsonLd";
import ToolFaqJsonLd from "@/components/ToolFaqJsonLd";
import ToolFaq from "@/components/ToolFaq";
import ToolSeoContent from "@/components/ToolSeoContent";
import ToolIcon from "@/components/ToolIcon";
import ToolViewTracker from "@/components/ToolViewTracker";
import { categoryTheme } from "@/components/categoryTheme";

export const dynamicParams = false;

export const revalidate = 86400;

export function generateStaticParams() {
  return ["en", "tr"].flatMap((locale) =>
    tools.map((tool) => ({ locale, slug: tool.slug }))
  );
}

export async function generateMetadata({
  params,
}: {
  params: { locale: string; slug: string };
}): Promise<Metadata> {
  const tool = getTool(params.slug);
  if (!tool) notFound();
  const locale = params.locale as Locale;
  setRequestLocale(locale);
  const t = await getTranslations(`ToolMeta.${tool.slug}`);
  const canonical = toolUrl(locale, tool.slug);
  const render = (value: string) => applyFiscalTokens(value, locale);
  const pageDesc = clampDescription(render(t("pageDesc")));
  const name = render(t("name"));
  const shareTitle = t.has("seoTitle")
    ? render(t("seoTitle"))
    : `${name} — ${locale === "en" ? "100% Free Online Tool" : "%100 Ücretsiz Araç"}`;
  return {
    title: t.has("seoTitle")
      ? { absolute: shareTitle }
      : `${name} — ${locale === "en" ? "100% Free Online Tool" : "%100 Ücretsiz Araç"}`,
    description: pageDesc,
    alternates: {
      canonical,
      languages: {
        en: toolUrl("en", tool.slug),
        tr: toolUrl("tr", tool.slug),
      },
    },
    openGraph: {
      type: "website",
      siteName: "FreetoolsY",
      locale: locale === "tr" ? "tr_TR" : "en_US",
      url: canonical,
      title: shareTitle,
      description: pageDesc,
      images: [
        {
          url: `${siteUrl}/og/${tool.slug}?locale=${locale}`,
          width: 1200,
          height: 630,
          alt: pageDesc,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: shareTitle,
      description: pageDesc,
      images: [`${siteUrl}/og/${tool.slug}?locale=${locale}`],
    },
  };
}

export default async function ToolPage({
  params,
}: {
  params: { locale: string; slug: string };
}) {
  const tool = getTool(params.slug);
  if (!tool) notFound();

  const locale = params.locale as Locale;
  setRequestLocale(locale);
  const t = await getTranslations(`ToolMeta.${tool.slug}`);
  const tc = await getTranslations("Categories");
  const tPage = await getTranslations("ToolPage");
  const tRehber = await getTranslations("Rehber");
  const tInfo = await getTranslations("Info");
  const tCommon = await getTranslations("Common");
  const messages = await getMessages();
  const toolMessages = pickToolMessages(messages, tool.slug);
  const meta = (messages as { ToolMeta?: Record<string, { name?: string }> })
    .ToolMeta;
  const similarTools = tools
    .filter((item) => item.slug !== tool.slug && item.category === tool.category)
    .filter((item) => !POPULAR_SLUGS.includes(item.slug))
    .slice(0, 4);
  const popularTools = POPULAR_SLUGS.map((slug) => getTool(slug))
    .filter(
      (item): item is Tool => item !== undefined && item.slug !== tool.slug
    )
    .slice(0, 6);

  const theme = categoryTheme(tool.category);
  const isWideTool = tool.slug === "image-crop" || tool.slug === "image-compressor";
  const guideLinks = guides.filter((guide) =>
    guide.relatedTools.includes(tool.slug)
  );

  const category = categories.find((item) => item.id === tool.category);
  const categoryId = category ? category.id : tool.category;
  const homeUrl = localizedUrl(locale, "/");

  const guidesSection =
    guideLinks.length > 0 ? (
      <section
        aria-label={tRehber("relatedToolsTitle")}
        className="rounded-xl border border-border bg-surface p-4 shadow-card sm:p-6"
      >
        <h2 className="text-base font-semibold tracking-tight text-text">
          {tRehber("backToAll")}
        </h2>
        <ul className="mt-4 space-y-2">
          {guideLinks.map((guide) => (
            <li key={guide.slug}>
              <Link
                href={`/rehber/${guide.slug}`}
                className="flex items-center gap-2 rounded-lg border border-border bg-bg px-3 py-2 text-sm text-muted transition-colors hover:border-accent hover:text-accent"
              >
                <span aria-hidden="true" className="text-accent">→</span>
                <span className="truncate">{guide.content[locale].title}</span>
              </Link>
            </li>
          ))}
        </ul>
      </section>
    ) : null;

  const similarSection =
    similarTools.length > 0 ? (
      <section
        aria-label={tPage("similarTitle")}
        className="rounded-xl border border-border bg-surface p-4 shadow-card sm:p-6"
      >
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2 className="text-base font-semibold tracking-tight text-text">
            {tPage("similarTitle")}
          </h2>
          <Link
            href={categoryPath(locale, categoryId)}
            className="text-sm font-medium text-accent transition-opacity hover:opacity-80"
          >
            {tPage("otherAll")}
          </Link>
        </div>
        <ul className="mt-4 space-y-2">
          {similarTools.map((item) => (
            <li key={item.slug}>
              <Link
                href={toolPath(locale, item.slug)}
                className="flex items-center gap-2 rounded-lg border border-border bg-bg px-3 py-2 text-sm text-muted transition-colors hover:border-accent hover:text-accent"
              >
                <ToolIcon id={item.slug} className="h-4 w-4 shrink-0 text-accent" />
                <span className="line-clamp-3 leading-snug">
                  {meta?.[item.slug]?.name ?? item.slug}
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </section>
    ) : null;

  const popularSection =
    popularTools.length > 0 ? (
      <section
        aria-label={tPage("otherTitle")}
        className="rounded-xl border border-border bg-surface p-4 shadow-card sm:p-6"
      >
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2 className="text-base font-semibold tracking-tight text-text">
            {tPage("otherTitle")}
          </h2>
          <Link
            href="/"
            className="text-sm font-medium text-accent transition-opacity hover:opacity-80"
          >
            {tPage("otherAll")}
          </Link>
        </div>
        <ul className="mt-4 space-y-2">
          {popularTools.map((item) => (
            <li key={item.slug}>
              <Link
                href={toolPath(locale, item.slug)}
                className="flex items-center gap-2 rounded-lg border border-border bg-bg px-3 py-2 text-sm text-muted transition-colors hover:border-accent hover:text-accent"
              >
                <ToolIcon id={item.slug} className="h-4 w-4 shrink-0 text-accent" />
                <span className="line-clamp-3 leading-snug">
                  {meta?.[item.slug]?.name ?? item.slug}
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </section>
    ) : null;

  const isNumberRelated =
    tool.slug === "number-base-converter" ||
    tool.slug === "number-to-words" ||
    tool.slug === "roman-numeral-converter";

  const crossLinkNote = isNumberRelated
    ? tool.slug === "roman-numeral-converter"
      ? null
      : locale === "tr"
        ? (
            <p className="mt-3 text-xs text-muted">
              Sayıları Roma rakamlarına çevirmek mi istiyorsunuz?{" "}
              <Link href="/tools/roman-numeral-converter" className="text-accent hover:opacity-80">
                Roma Rakamı Dönüştürücü →
              </Link>
            </p>
          )
        : (
            <p className="mt-3 text-xs text-muted">
              Need Roman numerals?{" "}
              <Link href="/tools/roman-numeral-converter" className="text-accent hover:opacity-80">
                Try the Roman Numeral Converter →
              </Link>
            </p>
          )
    : null;

  const linklyNote = (
    <p className="mt-10 text-center text-sm text-muted">
      {tPage("linklyPre")}{" "}
      <a
        href="https://linklyhub.com"
        target="_blank"
        rel="noopener noreferrer"
        className="font-medium text-accent transition-opacity hover:opacity-80"
      >
        linklyhub.com
      </a>{" "}
      {tPage("linklyPost")}
    </p>
  );

  return (
    <main
      className={
        isWideTool
          ? "w-full flex-1 px-3 py-6 sm:px-5 sm:py-8 lg:px-8"
          : "mx-auto w-full max-w-7xl flex-1 px-4 py-10 sm:px-6 sm:py-14"
      }
      style={{ "--cat-accent": theme.hex } as React.CSSProperties}
    >
      <ToolViewTracker slug={tool.slug} />
      <ToolJsonLd slug={tool.slug} />
      <ToolFaqJsonLd slug={tool.slug} />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: [
            {
              "@type": "ListItem",
              position: 1,
              name: tInfo("breadcrumbHome"),
              item: homeUrl,
            },
            {
              "@type": "ListItem",
              position: 2,
              name: tc(tool.category),
              item: categoryUrl(locale, categoryId),
            },
            {
              "@type": "ListItem",
              position: 3,
              name: t("name"),
              item: toolUrl(locale, tool.slug),
            },
          ],
        }}
      />

      {isWideTool ? (
        <>
          <div className="mx-auto w-full max-w-2xl">
            <nav
              aria-label={tPage("breadcrumbAria")}
              className="flex flex-wrap items-center gap-1.5 text-sm text-muted"
            >
              <Link href="/" className="transition-colors hover:text-text">
                {tInfo("breadcrumbHome")}
              </Link>
              <span aria-hidden="true" className="text-faint">/</span>
              <Link
                href={categoryPath(locale, categoryId)}
                className="transition-colors hover:text-text"
              >
                {tc(tool.category)}
              </Link>
              <span aria-hidden="true" className="text-faint">/</span>
              <span className="text-text">{t("name")}</span>
            </nav>

            <div className="mt-5 flex flex-wrap items-center gap-x-3 gap-y-2">
              <span
                className={`grid h-11 w-11 shrink-0 place-items-center rounded-lg ${
                  categoryTheme(tool.category).iconBg
                }`}
              >
                <ToolIcon
                  id={tool.slug}
                  className={`h-6 w-6 ${categoryTheme(tool.category).iconText}`}
                />
              </span>
              <h1 className="text-2xl font-semibold tracking-tight text-text sm:text-3xl">
                {t("name")}
              </h1>
              {isToolNew(tool) && (
                <span className="rounded-full bg-accent px-2.5 py-0.5 text-xs font-bold uppercase tracking-wide text-on-accent">
                  {tCommon("new")}
                </span>
              )}
              <span
                className="rounded-md border px-2 py-0.5 text-xs font-medium"
                style={{
                  color: theme.hex,
                  backgroundColor: `${theme.hex}14`,
                  borderColor: `${theme.hex}33`,
                }}
              >
                {tc(tool.category)}
              </span>
            </div>
            <p className="mt-3 max-w-[65ch] text-sm leading-relaxed text-muted sm:text-base">
              {applyFiscalTokens(t("pageDesc"), locale)}
            </p>
          </div>

          <div
            className={`mt-8 overflow-hidden rounded-xl border border-border bg-surface p-5 shadow-card sm:p-6 ${
              tool.slug === "image-compressor" ? "mx-auto w-full max-w-3xl" : ""
            }`}
          >
            <NextIntlClientProvider messages={toolMessages}>
              {DYNAMIC_TOOL_SLUGS.has(tool.slug) ? (
                <ToolDynamic slug={tool.slug} />
              ) : (
                <ToolLoader slug={tool.slug} />
              )}
            </NextIntlClientProvider>
          </div>

          <div className="mx-auto w-full max-w-2xl">
            <ToolSeoContent slug={tool.slug} />
            <ToolFaq slug={tool.slug} />
            {guidesSection}
            {similarSection}
            {popularSection}
            {crossLinkNote}
            {linklyNote}
          </div>
        </>
      ) : (
        <div className="lg:grid lg:grid-cols-[minmax(0,1fr)_18rem] lg:items-start lg:gap-8">
          <div className="mx-auto w-full max-w-3xl">
            <nav
              aria-label={tPage("breadcrumbAria")}
              className="flex flex-wrap items-center gap-1.5 text-sm text-muted"
            >
              <Link href="/" className="transition-colors hover:text-text">
                {tInfo("breadcrumbHome")}
              </Link>
              <span aria-hidden="true" className="text-faint">/</span>
              <Link
                href={categoryPath(locale, categoryId)}
                className="transition-colors hover:text-text"
              >
                {tc(tool.category)}
              </Link>
              <span aria-hidden="true" className="text-faint">/</span>
              <span className="text-text">{t("name")}</span>
            </nav>

            <div className="mt-5 flex flex-wrap items-center gap-x-3 gap-y-2">
              <span
                className={`grid h-11 w-11 shrink-0 place-items-center rounded-lg ${
                  categoryTheme(tool.category).iconBg
                }`}
              >
                <ToolIcon
                  id={tool.slug}
                  className={`h-6 w-6 ${categoryTheme(tool.category).iconText}`}
                />
              </span>
              <h1 className="text-2xl font-semibold tracking-tight text-text sm:text-3xl">
                {t("name")}
              </h1>
              {isToolNew(tool) && (
                <span className="rounded-full bg-accent px-2.5 py-0.5 text-xs font-bold uppercase tracking-wide text-on-accent">
                  {tCommon("new")}
                </span>
              )}
              <span
                className="rounded-md border px-2 py-0.5 text-xs font-medium"
                style={{
                  color: theme.hex,
                  backgroundColor: `${theme.hex}14`,
                  borderColor: `${theme.hex}33`,
                }}
              >
                {tc(tool.category)}
              </span>
            </div>
            <p className="mt-3 max-w-[65ch] text-sm leading-relaxed text-muted sm:text-base">
              {applyFiscalTokens(t("pageDesc"), locale)}
            </p>

            <div className="mt-8 overflow-hidden rounded-xl border border-border bg-surface p-5 shadow-card sm:p-6">
              <NextIntlClientProvider messages={toolMessages}>
                {DYNAMIC_TOOL_SLUGS.has(tool.slug) ? (
                  <ToolDynamic slug={tool.slug} />
                ) : (
                  <ToolLoader slug={tool.slug} />
                )}
              </NextIntlClientProvider>
            </div>

            <ToolSeoContent slug={tool.slug} />
            <ToolFaq slug={tool.slug} />
            {crossLinkNote}
            {linklyNote}
          </div>

          <aside className="mt-12 space-y-6 lg:sticky lg:top-24 lg:mt-0">
            {similarSection}
            {popularSection}
            {guidesSection}
          </aside>
        </div>
      )}
    </main>
  );
}