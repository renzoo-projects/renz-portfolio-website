import type { CSSProperties } from "react";
import { Plus } from "lucide-react";
import { Reveal } from "./Reveal";
import { TagPill } from "./TagPill";
import { site } from "@/lib/site";

const index = (i: number) => ({ "--i": i }) as CSSProperties;

const faqs = [
  {
    question: "What do you actually build?",
    answer:
      "Full-stack web applications, mobile apps, and the systems behind them — point-of-sale tills, owner dashboards, monitoring tools, and internal utilities. If it needs a database and a usable interface, that's the work.",
  },
  {
    question: "What's your stack?",
    answer:
      "Next.js, React, and TypeScript on the front end. Supabase, PostgreSQL, SQLite, MySQL, and Firebase behind it. Flutter for mobile, plus Docker and Playwright when a project needs them.",
  },
  {
    question: "Are you open to full-time roles?",
    answer:
      "Yes. I'm open to full-time software engineering roles and to freelance projects.",
  },
  {
    question: "How do you handle an existing codebase?",
    answer:
      "I read it before I change it. At Prometheus Enterprises that meant analysing a client project, implementing backend tasks, and setting up automated testing so the fixes stayed fixed.",
  },
  {
    question: "How do I reach you?",
    answer: site.email
      ? `Email ${site.email}, or use any of the links in the contact section below.`
      : "Use any of the links in the contact section below — LinkedIn is usually the fastest.",
  },
];

export function FaqSection() {
  return (
    <section
      id="faq"
      className="relative scroll-mt-20 border-t border-white/10 px-6 py-20 sm:px-10 sm:py-28 lg:px-16"
    >
      <div className="mx-auto grid max-w-6xl gap-10 lg:grid-cols-12">
        <Reveal className="lg:col-span-4">
          <TagPill>FAQ</TagPill>

          <h2 className="display mt-6 text-[clamp(1.8rem,4vw,3.2rem)] font-bold uppercase leading-[0.95]">
            <span className="text-white">Common</span>
            <br />
            <span className="text-slate-500">questions</span>
          </h2>
        </Reveal>

        <Reveal variant="group" className="lg:col-span-8">
          <ul className="border-t border-white/10">
            {faqs.map((faq, i) => (
              <li
                key={faq.question}
                className="reveal-item border-b border-white/10"
                style={index(i)}
              >
                <details className="group">
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-5 text-sm font-medium text-white transition-colors hover:text-sky-300 [&::-webkit-details-marker]:hidden">
                    <span>{faq.question}</span>
                    <Plus
                      size={16}
                      aria-hidden="true"
                      className="shrink-0 text-slate-400 transition-transform duration-300 group-open:rotate-45 group-hover:text-sky-300"
                    />
                  </summary>
                  <p className="max-w-2xl pb-6 pr-8 text-sm leading-relaxed text-slate-400">
                    {faq.answer}
                  </p>
                </details>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
