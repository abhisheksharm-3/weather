import type { ReactNode } from "react";

function CreditLink({ href, children }: { href: string; children: ReactNode }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="underline underline-offset-2 hover:text-[hsl(var(--foreground))] transition-colors"
    >
      {children}
    </a>
  );
}

export function Footer() {
  return (
    <footer className="mt-auto border-t border-[hsl(var(--border))]">
      <div className="mx-auto max-w-6xl px-6 py-6 flex items-center justify-between gap-6 text-xs leading-relaxed text-[hsl(var(--muted-foreground))]">
        <span>
          <CreditLink href="https://open-meteo.com/">Weather data by Open-Meteo.com</CreditLink>
          {" ("}
          <CreditLink href="https://creativecommons.org/licenses/by/4.0/">CC BY 4.0</CreditLink>
          {"). Air quality from "}
          <CreditLink href="https://atmosphere.copernicus.eu/">Copernicus CAMS</CreditLink>
          {". Places from "}
          <CreditLink href="https://www.geonames.org/">GeoNames</CreditLink>.
        </span>
        <span className="hidden sm:inline">
          {new Date().getFullYear()}
        </span>
      </div>
    </footer>
  );
}
