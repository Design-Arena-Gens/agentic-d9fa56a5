import Link from "next/link";

const footerLinks = [
  {
    title: "Resources",
    links: [
      { label: "Editorial Guidelines", href: "/about#guidelines" },
      { label: "Style Kits", href: "/resources/style-kits" },
      { label: "Theme Marketplace", href: "/resources/themes" },
      { label: "Support Center", href: "/contact" },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "About AuroraPress", href: "/about" },
      { label: "Our Team", href: "/about#team" },
      { label: "Careers", href: "/careers" },
      { label: "Press", href: "/press" },
    ],
  },
];

export function Footer() {
  return (
    <footer className="border-t border-[var(--border)] bg-slate-900 text-slate-200">
      <div className="mx-auto flex max-w-6xl flex-col gap-12 px-6 py-12 md:flex-row md:justify-between">
        <div className="max-w-md">
          <span className="inline-block rounded-full bg-white/10 px-3 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-sky-300">
            AuroraPress
          </span>
          <h2 className="mt-4 text-3xl font-semibold leading-tight text-white">
            Publish with the polish of a flagship WordPress theme.
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-slate-300">
            Crafted for creators, agencies, and marketers who need high-impact
            editorial design with the agility of Next.js. Launch once, iterate
            often, and captivate readers.
          </p>
          <form className="mt-6 flex flex-col gap-3 sm:flex-row">
            <label className="sr-only" htmlFor="footer-email">
              Email address
            </label>
            <input
              id="footer-email"
              type="email"
              name="email"
              placeholder="you@email.com"
              className="w-full rounded-md border border-white/20 bg-white/10 px-4 py-2 text-sm text-white placeholder:text-slate-400 focus:border-sky-400 focus:outline-none"
            />
            <button
              type="submit"
              className="rounded-md bg-sky-400 px-5 py-2 text-sm font-semibold text-slate-900 transition hover:bg-sky-300"
            >
              Subscribe
            </button>
          </form>
        </div>
        <div className="grid flex-1 gap-8 sm:grid-cols-2">
          {footerLinks.map((section) => (
            <div key={section.title}>
              <h3 className="text-sm font-semibold uppercase tracking-[0.2em] text-sky-300">
                {section.title}
              </h3>
              <ul className="mt-4 space-y-3 text-sm text-slate-300">
                {section.links.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="transition hover:text-white"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
      <div className="border-t border-white/10 bg-slate-950/60">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-2 px-6 py-4 text-xs text-slate-400 md:flex-row">
          <p>
            © {new Date().getFullYear()} AuroraPress. Crafted for the WordPress
            generation of storytellers.
          </p>
          <div className="flex gap-4">
            <Link href="/privacy" className="hover:text-white">
              Privacy Policy
            </Link>
            <Link href="/terms" className="hover:text-white">
              Terms of Service
            </Link>
            <Link href="/brand" className="hover:text-white">
              Brand Assets
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
