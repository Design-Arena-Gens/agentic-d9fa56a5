type NewsletterSignupProps = {
  headline?: string;
  ctaLabel?: string;
  variant?: "banner" | "card";
  formId?: string;
};

export function NewsletterSignup({
  headline = "Join 28K creators upgrading their publishing stack every week.",
  ctaLabel = "Subscribe now",
  variant = "banner",
  formId,
}: NewsletterSignupProps) {
  const base = "rounded-3xl border border-[var(--border)] bg-white shadow-xl";
  const variantClass =
    variant === "banner"
      ? "px-8 py-10 md:flex md:items-center md:justify-between md:gap-10"
      : "px-6 py-8";
  const inputId = formId ?? `newsletter-${variant}`;

  return (
    <section className={`${base} ${variantClass}`}>
      <div>
        <span className="inline-block rounded-full bg-[var(--accent-soft)] px-3 py-1 text-xs font-semibold uppercase tracking-[0.25em] text-[var(--accent)]">
          Newsletter
        </span>
        <h3 className="mt-3 text-2xl font-semibold leading-snug text-slate-900 md:text-3xl">
          {headline}
        </h3>
        <p className="mt-2 text-sm text-slate-500">
          Weekly strategies, creative prompts, and product updates straight from
          the AuroraPress team. No spam—unsubscribe anytime.
        </p>
      </div>
      <form className="mt-6 flex flex-col gap-3 md:mt-0 md:min-w-[320px] md:flex-row">
        <label className="sr-only" htmlFor={inputId}>
          Email address
        </label>
        <input
          id={inputId}
          name="email"
          type="email"
          placeholder="name@yourdomain.com"
          className="h-12 flex-1 rounded-full border border-[var(--border)] bg-white px-5 text-sm text-slate-600 transition focus:border-[var(--accent)] focus:outline-none"
          required
        />
        <button
          type="submit"
          className="h-12 rounded-full bg-slate-900 px-6 text-sm font-semibold uppercase tracking-[0.25em] text-white transition hover:bg-slate-700"
        >
          {ctaLabel}
        </button>
      </form>
    </section>
  );
}
