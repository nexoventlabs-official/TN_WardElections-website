import { createFileRoute, Link } from "@tanstack/react-router";

export const Route = createFileRoute("/privacy-policy")({
  component: PrivacyPolicyPage,
});

function PrivacyPolicyPage() {
  return (
    <main className="min-h-screen bg-background text-foreground">
      <div className="mx-auto flex min-h-screen max-w-4xl flex-col px-6 py-16 lg:px-8">
        <Link to="/" className="mb-8 inline-flex w-fit items-center text-sm font-semibold text-[var(--maroon)] transition hover:underline">
          ← Back to home
        </Link>
        <div className="rounded-3xl border border-border bg-card p-8 shadow-[var(--shadow-card)] sm:p-10">
          <p className="text-xs font-semibold uppercase tracking-[0.3em] text-[var(--maroon)]">Privacy Policy</p>
          <h1 className="mt-4 font-display text-4xl font-bold text-[var(--ink)]">Privacy Policy</h1>
          <p className="mt-6 text-sm leading-7 text-muted-foreground">
            We respect your privacy. This site collects only the information needed to improve the experience for voters and visitors exploring Tamil Nadu ward election information.
          </p>

          <section className="mt-8 space-y-4">
            <h2 className="text-xl font-semibold text-[var(--ink)]">What information we collect</h2>
            <p className="text-sm leading-7 text-muted-foreground">
              We may collect basic contact details, site usage analytics, and feedback submitted through forms. We do not share personal data with third parties except as required by law or to support the delivery of our services.
            </p>
          </section>

          <section className="mt-8 space-y-4">
            <h2 className="text-xl font-semibold text-[var(--ink)]">How we use your information</h2>
            <p className="text-sm leading-7 text-muted-foreground">
              Collected information helps us respond to inquiries, improve navigation, and ensure the site remains accurate and informative for residents and voters.
            </p>
          </section>

          <section className="mt-8 space-y-4">
            <h2 className="text-xl font-semibold text-[var(--ink)]">Contact</h2>
            <p className="text-sm leading-7 text-muted-foreground">
              If you have any questions about this Privacy Policy, please reach out through the WhatsApp button on the site or contact our support team.
            </p>
          </section>
        </div>
      </div>
    </main>
  );
}
