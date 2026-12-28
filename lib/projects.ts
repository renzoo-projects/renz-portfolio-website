import type { StaticImageData } from "next/image";
import arrozPosImage from "@/public/images/ARROZ-POS.webp";
import cogssyImage from "@/public/images/Cogssy.webp";
import laundryImage from "@/public/images/Laundry-Management-System.webp";
import pondStatImage from "@/public/images/PondStat.webp";
import pathfindingImage from "@/public/images/Pathfinding-Visualizer.webp";
import portfolioImage from "@/public/images/Personal-Portfolio-Website.webp";

export type ProjectCategory = "startup" | "personal";

export type Project = {
  title: string;
  slug: string;
  description: string;
  year: string;
  category: ProjectCategory;
  tags: string[];
  featured?: boolean;
  image: StaticImageData;
  href?: string;
};

export const projects: Project[] = [
  {
    title: "ARROZ POS",
    slug: "arroz-pos",
    description:
      "A point-of-sale platform I founded that lets shop owners track live sales, staff, and stock from their phone, for one shop or many branches. It keeps selling without internet, deducts ingredients with every sale, and reads supplier receipts with AI. One codebase ships three apps: register, kitchen display, and owner manager.",
    year: "2026",
    category: "startup",
    tags: [
      "Next.js",
      "React",
      "TypeScript",
      "Tailwind CSS",
      "Cloudflare Workers",
      "Neon Postgres",
      "IndexedDB",
      "Capacitor",
    ],
    featured: true,
    href: "https://arrozpos.com/",
    image: arrozPosImage,
  },
  {
    title: "Cogssy",
    slug: "cogssy",
    description:
      "A pricing tool for makers and small businesses. It turns ingredient costs, unit conversions, and overheads into a target selling price, with live margin updates.",
    year: "2026",
    category: "personal",
    tags: ["Next.js", "React", "TypeScript", "Tailwind CSS"],
    featured: true,
    href: "https://cogssy.vercel.app/",
    image: cogssyImage,
  },
  {
    title: "Laundry Management System",
    slug: "laundry-management-system",
    description:
      "A team-built web application in PHP and MySQL that helps small laundry businesses manage orders and track customers.",
    year: "2026",
    category: "personal",
    tags: ["HTML", "CSS", "JavaScript", "PHP", "MySQL"],
    featured: true,
    href: "https://github.com/renzoupv/Laundry-Management-System",
    image: laundryImage,
  },
  {
    title: "PondStat",
    slug: "pondstat",
    description:
      "A team-built pond monitoring app for UPV Fisheries students. I built the login and sign-up screens and three-replicate water-quality recording.",
    year: "2025",
    category: "personal",
    tags: ["Flutter", "Dart", "Firebase"],
    featured: true,
    href: "https://github.com/PondStat/PondStat-Mobile-App",  
    image: pondStatImage,
  },
  {
    title: "Pathfinding Visualizer",
    slug: "pathfinding-visualizer",
    description:
      "An interactive visualizer in C and WebAssembly for A*, Dijkstra, BFS, DFS, and other pathfinding algorithms.",
    year: "2024",
    category: "personal",
    tags: ["WASM", "C", "HTML", "CSS", "JavaScript"],
    featured: true,
    href: "https://github.com/renzoupv/Pathfinding-Visualizer",
    image: pathfindingImage,
  },
  {
    title: "renzdearroz.com",
    slug: "personal-portfolio-website",
    description:
      "This website. First built in 2024 and redesigned in 2026 with an editorial layout, motion that respects reduced-motion settings, and structured data for search.",
    year: "2024",
    category: "personal",
    tags: ["Next.js", "React", "TypeScript", "Tailwind CSS"],
    featured: false,
    image: portfolioImage,
  },
];

export const featuredProjects = projects.filter((project) => project.featured);

export const startupProjects = projects.filter(
  (project) => project.category === "startup",
);

export const personalProjects = projects.filter(
  (project) => project.category === "personal",
);
