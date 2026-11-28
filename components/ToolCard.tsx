"use client";

import { Link } from "@/i18n/navigation";
import { useLocale, useTranslations } from "next-intl";
import ToolIcon from "@/components/ToolIcon";
import { categoryTheme } from "@/components/categoryTheme";
import { isToolNew, type Tool } from "@/data/tools";
import { toolPath } from "@/lib/paths";
import { applyFiscalTokens } from "@/lib/fiscalContent";
import type { Locale } from "@/i18n/routing";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faArrowRight } from "@fortawesome/free-solid-svg-icons";

export default function ToolCard({ tool }: { tool: Tool }) {
  const t = useTranslations(`ToolMeta.${tool.slug}`);
  const locale = useLocale() as Locale;
  const tc = useTranslations("Categories");
  const tCommon = useTranslations("Common");
  const theme = categoryTheme(tool.category);
  const isNew = isToolNew(tool);

  return (
    <Link
      href={toolPath(locale, tool.slug)}
      className={`group relative flex flex-col overflow-hidden border border-border bg-surface p-4 transition-colors hover:bg-surface-2 active:bg-surface-2 sm:p-5 ${theme.hoverBorder}`}
    >
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 right-0 flex w-[30%] items-center justify-center opacity-10 transition-opacity duration-200 group-hover:opacity-20"
      >
        <ToolIcon
          id={tool.slug}
          className={`h-28 w-28 rotate-6 ${theme.iconText}`}
        />
      </span>

      <div className="relative z-10 flex items-start gap-3">
        <ToolIcon
          id={tool.slug}
          className={`mt-0.5 h-5 w-5 shrink-0 ${theme.iconText}`}
        />
        <h3 className="min-w-0 flex-1 text-[15px] font-medium leading-snug tracking-tight text-foreground">
          {t("name")}
        </h3>
        <FontAwesomeIcon
          icon={faArrowRight}
          aria-hidden="true"
          className="mt-0.5 h-4 w-4 shrink-0 text-faint opacity-0 transition-all group-hover:translate-x-0.5 group-hover:text-accent group-hover:opacity-100"
        />
        {isNew && (
          <span className="shrink-0 rounded-full bg-accent px-2 py-0.5 text-[11px] font-bold uppercase tracking-wide text-on-accent">
            {tCommon("new")}
          </span>
        )}
      </div>

      <span className="relative z-10 mt-2 font-mono text-[11px] uppercase tracking-[0.18em] text-faint">
        {tc(tool.category)}
      </span>

      <p className="relative z-10 mt-3 hidden flex-1 text-sm leading-relaxed text-muted sm:block">
        {applyFiscalTokens(t("desc"), locale)}
      </p>
    </Link>
  );
}
