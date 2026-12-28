export type Experience = {
  period: string;
  title: string;
  organization: string;
  description: string;
  techs: string[];
  href?: string;
};

export const experiences: Experience[] = [
  {
    period: "2026 - Present",
    title: "Founder & Lead Engineer",
    organization: "ARROZ IT Solutions",
    href: "https://arrozpos.com/",
    description:
      "Founded the company and lead development of ARROZ POS, a multi-branch point-of-sale and inventory platform that three Iloilo cafés use daily. Built it offline-first so registers keep selling without internet, replaced manual stock encoding with AI receipt scanning and recipe-based deductions, and protect sales, stock, and sync logic with 1,700+ automated tests. Also lead product direction, hardware setup, and customer onboarding.",
    techs: [
      "Next.js",
      "React",
      "TypeScript",
      "Tailwind CSS",
      "Cloudflare Workers",
      "Neon Postgres",
      "Capacitor",
      "Vitest",
    ],
  },
  {
    period: "2026",
    title: "Software Engineer Intern",
    organization: "Prometheus Enterprises",
    href: "https://prometheus.ph/",
    description:
      "Implemented backend tasks in an existing Next.js and PostgreSQL client codebase, and set up its automated testing with Playwright. Tested features before release, reported defects, and verified fixes.",
    techs: ["ClickUp", "Next.js", "PostgreSQL", "Vercel", "React", "Tailwind CSS", "Playwright"],
  },
  {
    period: "2025 - 2026",
    title: "Technical Developer",
    organization: "Simcoe Employment",
    href: "https://simcoeemployment.com/",
    description:
      "Raised site performance to 99–100 PageSpeed Insights scores. Maintained 6 WordPress sites, covering hosting, backups, plugin testing, and security checks, and managed DNS transfers and email records, including MX and SPF.",
    techs: ["WordPress", "HTML", "JavaScript", "CSS"],
  },
];
