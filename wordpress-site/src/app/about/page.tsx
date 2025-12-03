import type { Metadata } from "next";
import Image from "next/image";
import { NewsletterSignup } from "@/components/NewsletterSignup";

export const metadata: Metadata = {
  title: "About",
  description:
    "AuroraPress is a WordPress-inspired experience studio helping publishers ship modern, high-performing editorial platforms.",
};

const team = [
  {
    name: "Sofia Laurent",
    role: "Editorial Director",
    bio: "Shapes tonal systems and story architecture for launch-day impact.",
    photo:
      "https://images.unsplash.com/photo-1544723795-3fb6469f5b39?auto=format&fit=crop&w=400&q=80",
  },
  {
    name: "Ravi Patel",
    role: "Principal Engineer",
    bio: "Bridges legacy WordPress workflows with headless-first infrastructure.",
    photo:
      "https://images.unsplash.com/photo-1521572267360-ee0c2909d518?auto=format&fit=crop&w=400&q=80",
  },
  {
    name: "Layla Díaz",
    role: "SEO Strategist",
    bio: "Turns evergreen libraries into growth flywheels with structured content.",
    photo:
      "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=400&q=80",
  },
];

const principles = [
  {
    title: "Editorial-first",
    description:
      "We respect the craft of storytelling. Every template and typography scale is reviewed through an editor’s eye.",
  },
  {
    title: "Performance obsessed",
    description:
      "From lazy-loaded images to streaming routes, AuroraPress meets Core Web Vitals benchmarks out of the box.",
  },
  {
    title: "Composable by design",
    description:
      "We keep the flexibility of WordPress blocks while wiring them into a modern component architecture you can extend.",
  },
];

export default function AboutPage() {
  return (
    <div className="bg-gradient-to-b from-white via-white to-slate-50">
      <section className="border-b border-[var(--border)] bg-[radial-gradient(circle_at_top,_rgba(14,165,233,0.16),_transparent_60%)] py-20">
        <div className="mx-auto flex max-w-5xl flex-col gap-6 px-6 text-slate-900">
          <span className="w-fit rounded-full bg-white px-3 py-1 text-xs font-semibold uppercase tracking-[0.25em] text-slate-500 shadow">
            Our story
          </span>
          <h1 className="font-serif text-4xl font-semibold leading-tight md:text-5xl">
            We grew up building on WordPress. Now we help teams evolve without
            losing the magic.
          </h1>
          <p className="max-w-3xl text-lg leading-relaxed text-slate-600">
            AuroraPress is a studio of editorial designers, growth strategists,
            and engineers who have launched hundreds of WordPress sites over the
            past decade. As the modern tech stack evolved, we translated that
            hard-earned wisdom into a set of Next.js experiences that feel
            unmistakably WordPress—just faster, leaner, and easier to iterate.
          </p>
        </div>
      </section>

      <main className="mx-auto max-w-5xl space-y-16 px-6 py-16 text-slate-900">
        <section id="guidelines" className="grid gap-6 md:grid-cols-[1.2fr_1fr]">
          <div className="space-y-6">
            <h2 className="font-serif text-3xl font-semibold">
              Editorial guidelines grounded in real workflows
            </h2>
            <p className="text-base leading-relaxed text-slate-600">
              We’ve collaborated with magazines, SaaS scale-ups, universities,
              and creator-led ventures. Our playbooks distill that experience
              into modular templates—hero stories, lesson hubs, gated resource
              libraries—that editors can reconfigure with confidence.
            </p>
            <ul className="space-y-3 text-sm text-slate-600">
              <li>• Accessible typography that feels premium on every device.</li>
              <li>• Flexible layout builder inspired by WordPress’s block editor.</li>
              <li>• Conversion-ready CTAs designed alongside growth teams.</li>
            </ul>
          </div>
          <div className="rounded-3xl border border-[var(--border)] bg-white p-8 shadow-xl">
            <h3 className="font-serif text-2xl font-semibold">
              Credentials at a glance
            </h3>
            <ul className="mt-6 space-y-4 text-sm text-slate-600">
              <li className="flex justify-between">
                <span>WordPress launches led</span>
                <span className="font-semibold text-slate-900">180+</span>
              </li>
              <li className="flex justify-between">
                <span>Headless migrations completed</span>
                <span className="font-semibold text-slate-900">42</span>
              </li>
              <li className="flex justify-between">
                <span>Average Core Web Vitals score</span>
                <span className="font-semibold text-slate-900">98</span>
              </li>
            </ul>
          </div>
        </section>

        <section id="team" className="space-y-8">
          <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
            <div>
              <span className="rounded-full bg-[var(--accent-soft)] px-3 py-1 text-xs font-semibold uppercase tracking-[0.25em] text-[var(--accent)]">
                Meet the team
              </span>
              <h2 className="mt-4 font-serif text-3xl font-semibold">
                Specialists across editorial, growth, and engineering.
              </h2>
            </div>
            <p className="max-w-xl text-sm text-slate-600">
              We embed with your team from migration planning to post-launch
              optimization. Each lead has shipped dozens of high-traffic
              WordPress experiences.
            </p>
          </div>
          <div className="grid gap-6 md:grid-cols-3">
            {team.map((member) => (
              <article
                key={member.name}
                className="overflow-hidden rounded-3xl border border-[var(--border)] bg-white shadow-sm"
              >
                <div className="relative h-56">
                  <Image
                    src={member.photo}
                    alt={member.name}
                    fill
                    className="object-cover"
                  />
                </div>
                <div className="space-y-3 px-5 py-6">
                  <div>
                    <h3 className="font-serif text-xl font-semibold text-slate-900">
                      {member.name}
                    </h3>
                    <p className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-500">
                      {member.role}
                    </p>
                  </div>
                  <p className="text-sm text-slate-600">{member.bio}</p>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="grid gap-6 md:grid-cols-3">
          {principles.map((principle) => (
            <article
              key={principle.title}
              className="rounded-3xl border border-[var(--border)] bg-white p-6 shadow-sm"
            >
              <h3 className="font-serif text-xl font-semibold text-slate-900">
                {principle.title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-slate-600">
                {principle.description}
              </p>
            </article>
          ))}
        </section>

        <NewsletterSignup
          headline="Access our WordPress migration checklist."
          ctaLabel="Send the checklist"
          formId="newsletter-about"
        />
      </main>
    </div>
  );
}
