import Link from "next/link";
import Footer from "./Footer";

export function LegalDocument({
  title,
  effectiveDate,
  children,
}: {
  title: string;
  effectiveDate: string;
  children: React.ReactNode;
}) {
  return (
    <div className="relative min-h-screen overflow-x-clip bg-[var(--color-shell)]">
      <header className="border-b border-[color:color-mix(in_srgb,var(--color-sand)_24%,transparent)] bg-[var(--color-deep-sea)]">
        <div className="section-wrap flex items-center justify-between py-4">
          <Link href="/" className="font-heading text-xl text-[var(--color-shell)]">
            Coleman Crozier
          </Link>
          <Link
            href="/"
            className="text-xs font-medium tracking-[0.12em] text-[color:color-mix(in_srgb,var(--color-sand)_82%,white)] transition hover:text-[var(--color-shell)]"
          >
            ← Home
          </Link>
        </div>
      </header>

      <main className="section-wrap py-14 sm:py-16">
        <article className="mx-auto max-w-3xl">
          <p className="eyebrow !text-[var(--color-deep-sea)]">Legal</p>
          <h1 className="mt-2 font-heading text-4xl text-[var(--color-ink)] sm:text-5xl">{title}</h1>
          <p className="mt-3 text-sm text-[color:color-mix(in_srgb,var(--color-ink)_55%,transparent)]">
            Effective date: {effectiveDate}
          </p>
          <div className="legal-prose mt-10 space-y-8 text-sm leading-relaxed text-[color:color-mix(in_srgb,var(--color-ink)_88%,transparent)]">
            {children}
          </div>
        </article>
      </main>

      <Footer />
    </div>
  );
}

export function LegalSection({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section className="space-y-3">
      <h2 className="font-heading text-2xl text-[var(--color-ink)]">{title}</h2>
      <div className="space-y-3">{children}</div>
    </section>
  );
}
