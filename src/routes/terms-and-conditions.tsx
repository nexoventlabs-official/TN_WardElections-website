import { createFileRoute, Link } from "@tanstack/react-router";

export const Route = createFileRoute("/terms-and-conditions")({
  component: TermsAndConditionsPage,
});

function TermsAndConditionsPage() {
  return (
    <main className="min-h-screen bg-background text-foreground">
      <div className="mx-auto flex min-h-screen max-w-4xl flex-col px-6 py-16 lg:px-8">
        <Link to="/" className="mb-8 inline-flex w-fit items-center text-sm font-semibold text-[var(--maroon)] transition hover:underline">
          ← Back to home
        </Link>
        <div className="rounded-3xl border border-border bg-card p-8 shadow-[var(--shadow-card)] sm:p-10">
          <p className="text-xs font-semibold uppercase tracking-[0.3em] text-[var(--maroon)]">Terms & Conditions</p>
          <h1 className="mt-4 font-display text-4xl font-bold text-[var(--ink)]">Terms & Conditions</h1>
          <p className="mt-6 text-sm leading-7 text-muted-foreground">
            By using this website, you agree to the following terms. This platform is intended to provide general information about Tamil Nadu ward elections and related civic engagement resources.
          </p>

          <section className="mt-8 space-y-4">
            <h2 className="text-xl font-semibold text-[var(--ink)]">Use of the site</h2>
            <p className="text-sm leading-7 text-muted-foreground">
              The content on this website is for informational purposes only. Users are expected to use the information responsibly and verify official updates through authorized government channels.
            </p>
          </section>

          <section className="mt-8 space-y-4">
            <h2 className="text-xl font-semibold text-[var(--ink)]">Intellectual property</h2>
            <p className="text-sm leading-7 text-muted-foreground">
              All content, design, and materials presented on the site belong to the project unless otherwise stated. Reproduction or redistribution without consent is not permitted.
            </p>
          </section>

          <section className="mt-8 space-y-4">
            <h2 className="text-xl font-semibold text-[var(--ink)]">Limitation of liability</h2>
            <p className="text-sm leading-7 text-muted-foreground">
              The project team is not liable for any losses arising from the use of this website, including reliance on information that may change over time.
            </p>
          </section>
        </div>
      </div>
    </main>
  );
}
