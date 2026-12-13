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
      "An offline-first point-of-sale and back-office platform I founded for cafés, restaurants, retail stores, and service businesses. Ships three installable apps from one codebase—register, kitchen display, and owner manager—with AI supplier receipt scanning, recipe-based inventory, multi-branch reports, and cloud sync.",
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
      "A COGS calculator for makers and small businesses. Define ingredients with unit conversion, add overheads, compose products, and get a target selling price from your desired margin.",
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
      "A web application that helps small laundry businesses manage orders, track customers, and streamline daily operations.",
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
      "A monitoring tool built to help UPV Fisheries students record pond conditions, track growth, monitor water quality, and analyze pond data.",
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
      "A web application for visualizing and understanding various pathfinding algorithms in real-time, compiled with WebAssembly.",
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
      "A personal portfolio website built with Next.js, showcasing projects and experiences. Designed inspired by the aesthetics of Brittany Chiang's portfolio website.",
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
