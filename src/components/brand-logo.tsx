import type { ReactNode } from "react";

/**
 * ADZVO brand logo: the blue-to-cyan infinity "ai" symbol plus the wide-set ADZVO wordmark.
 * Files live in /public/brand. The wordmark is used as a stencil filled with the current
 * text colour, so it shows white on dark backgrounds and dark on light ones automatically.
 */

export function BrandMark({ className = "size-9" }: { className?: string }) {
  return <img src="/brand/adzvo-symbol.png" alt="" aria-hidden width={267} height={192} className={`shrink-0 object-contain ${className}`} />;
}

export function BrandLogo({ className = "", markClassName, textClassName = "text-xl" }: { className?: string; markClassName?: string; textClassName?: string }) {
  return (
    <span className={`inline-flex items-center gap-3 ${className}`}>
      <BrandMark {...(markClassName ? { className: markClassName } : {})} />
      <span aria-hidden className={`leading-none ${textClassName}`}>
        <span
          className="block bg-current"
          style={{
            height: "0.78em",
            aspectRatio: "1001 / 120",
            WebkitMaskImage: "url(/brand/adzvo-wordmark.png)",
            maskImage: "url(/brand/adzvo-wordmark.png)",
            WebkitMaskSize: "100% 100%",
            maskSize: "100% 100%",
          }}
        />
      </span>
      <span className="sr-only">ADZVO</span>
    </span>
  );
}

/** The logo typeface, for numbers and small labels. */
export const LOGO_FONT = { fontFamily: "'Space Grotesk', Inter, system-ui, sans-serif" };

/** The one section label used across the site: logo symbol + wide-set caps. */
export function SectionLabel({ children, light = false }: { children: ReactNode; light?: boolean }) {
  return (
    <span className={`inline-flex items-center gap-2.5 text-xs font-bold uppercase tracking-[0.22em] ${light ? "text-primary-foreground" : "text-navy"}`} style={LOGO_FONT}>
      <BrandMark className="size-6" />{children}
    </span>
  );
}

/** The one heading emphasis: upright text with a brand-colour stroke. On dark backgrounds the stroke sits under the text so white letters stay readable. */
export function Highlight({ children, dark = false }: { children: ReactNode; dark?: boolean }) {
  return (
    <span className="relative inline-block">
      <span aria-hidden className={`absolute inset-x-0 rounded-full ${dark ? "-bottom-1 h-1.5 brand-bar-on-dark" : "bottom-1.5 h-3 brand-bar-soft sm:h-3.5"}`} />
      <span className="relative">{children}</span>
    </span>
  );
}
