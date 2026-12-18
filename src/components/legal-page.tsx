import type { ReactNode } from "react";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";

export function LegalPage({
  title,
  updated,
  subtitle,
  children,
}: {
  title: string;
  updated: string;
  subtitle?: string;
  children: ReactNode;
}) {
  return (
    <>
      <SiteHeader variant="legal" />
      <main className="mx-auto w-full max-w-3xl flex-1 px-5 py-14">
        <h1 className="font-heading text-4xl font-semibold tracking-tight">{title}</h1>
        <p className="mt-2 text-muted-foreground">{updated}</p>
        {subtitle ? <p className="mt-1 text-muted-foreground">{subtitle}</p> : null}
        <article className="legal-copy mt-8">{children}</article>
      </main>
      <SiteFooter />
    </>
  );
}
