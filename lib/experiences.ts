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
      "Founded and lead ARROZ IT Solutions, building ARROZ POS—a point-of-sale and inventory platform helping cafés, restaurants, and local shops across Iloilo City run daily operations with ease. Designed to keep selling even without internet, it brings checkout, kitchen orders, stock tracking, and owner reports together in one system. Lead product direction, development, hardware setup, and hands-on customer onboarding.",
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
      "Improved software quality by thoroughly testing features, identifying issues, and validating fixes before release. Contributed to a client project by analyzing the existing codebase, implementing backend tasks, and establishing automated testing.",
    techs: ["ClickUp", "Next.js", "PostgreSQL", "Vercel", "React", "Tailwind CSS", "Playwright"],
  },
  {
    period: "2025 - 2026",
    title: "Technical Developer",
    organization: "Simcoe Employment",
    href: "https://simcoeemployment.com/",
    description:
      "Developed, maintained, and audited 6 WordPress websites, managed DNS record transfers between domains, and configured email DNS settings including MX, SPF, and related records. Improved site performance to 99–100 PageSpeed Insights scores.",
    techs: ["WordPress", "HTML", "JavaScript", "CSS"],
  },
];
