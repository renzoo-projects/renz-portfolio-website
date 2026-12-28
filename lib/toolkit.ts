import {
  siClaudecode,
  siClickup,
  siCloudflareworkers,
  siCss,
  siDocker,
  siFlutter,
  siFirebase,
  siHtml5,
  siJavascript,
  siLaravel,
  siNeon,
  siNextdotjs,
  siOpencode,
  siPostgresql,
  siReact,
  siSqlite,
  siSupabase,
  siTailwindcss,
  siTauri,
  siTypescript,
  siVercel,
  siVuedotjs,
  siWordpress,
  type SimpleIcon,
} from "simple-icons";

export type ToolCategory =
  | "frameworks"
  | "web"
  | "data"
  | "tools"
  | "ai";

export type Tool = {
  name: string;
  description: string;
  category: ToolCategory;
  /** Brand mark from simple-icons. Playwright and Codex have no entries, so
   * their cards fall back to generic lucide glyphs. */
  icon?: SimpleIcon;
};

const categories: Record<string, ToolCategory> = {
  "Next.js": "frameworks",
  React: "frameworks",
  Vue: "frameworks",
  Laravel: "frameworks",
  "Tailwind CSS": "frameworks",
  Flutter: "frameworks",
  HTML: "web",
  CSS: "web",
  JavaScript: "web",
  TypeScript: "web",
  PostgreSQL: "data",
  SQLite: "data",
  "Neon DB": "data",
  Supabase: "data",
  Firebase: "data",
  Docker: "tools",
  Tauri: "tools",
  Vercel: "tools",
  "Cloudflare Workers": "tools",
  WordPress: "tools",
  Playwright: "tools",
  ClickUp: "tools",
  "Claude Code": "ai",
  Codex: "ai",
  OpenCode: "ai",
};

const icons: Record<string, SimpleIcon> = {
  ClickUp: siClickup,
  "Next.js": siNextdotjs,
  PostgreSQL: siPostgresql,
  Vercel: siVercel,
  "Cloudflare Workers": siCloudflareworkers,
  React: siReact,
  "Tailwind CSS": siTailwindcss,
  WordPress: siWordpress,
  HTML: siHtml5,
  JavaScript: siJavascript,
  TypeScript: siTypescript,
  CSS: siCss,
  Tauri: siTauri,
  Vue: siVuedotjs,
  Laravel: siLaravel,
  Docker: siDocker,
  SQLite: siSqlite,
  Flutter: siFlutter,
  Firebase: siFirebase,
  "Neon DB": siNeon,
  Supabase: siSupabase,
  "Claude Code": siClaudecode,
  OpenCode: siOpencode,
};

const descriptions: Record<string, string> = {
  ClickUp: "Task and project tracking for client work.",
  "Next.js": "React framework for the sites I ship.",
  PostgreSQL: "Relational database for lasting data.",
  Vercel: "Where the sites and APIs go live.",
  "Cloudflare Workers": "Edge backend behind ARROZ POS.",
  React: "Component-based UI for the web.",
  "Tailwind CSS": "Utility-first styling, no stylesheet switching.",
  Playwright: "Browser tests that catch regressions early.",
  WordPress: "CMS builds when a project needs one.",
  HTML: "The markup foundation under every UI.",
  JavaScript: "The language the web still runs on.",
  TypeScript: "Typed JavaScript across my projects.",
  CSS: "Layout, type, and motion for the web.",
  Tauri: "Desktop apps built with the web stack.",
  Vue: "Reactive framework for interactive interfaces.",
  Laravel: "PHP framework for structured backend work.",
  Docker: "Containers that keep environments reproducible.",
  SQLite: "Embedded database that ships inside the app.",
  Flutter: "Cross-platform UI from one codebase.",
  Firebase: "Backend services for app data and auth.",
  "Neon DB": "Serverless Postgres for cloud projects.",
  Supabase: "Open-source backend built on Postgres.",
  "Claude Code": "AI pair programmer for planning and shipping.",
  Codex: "Coding agent for scoped tasks and iteration.",
  OpenCode: "Open-source coding agent in the terminal.",
};

const names = [
  "ClickUp",
  "Next.js",
  "PostgreSQL",
  "Vercel",
  "Cloudflare Workers",
  "React",
  "Tailwind CSS",
  "Playwright",
  "WordPress",
  "HTML",
  "JavaScript",
  "TypeScript",
  "CSS",
  "Tauri",
  "Vue",
  "Laravel",
  "Docker",
  "SQLite",
  "Flutter",
  "Firebase",
  "Neon DB",
  "Supabase",
  "Claude Code",
  "Codex",
  "OpenCode",
];

export const toolkit: Tool[] = names.map((name) => ({
  name,
  description: descriptions[name] ?? "",
  category: categories[name] ?? "tools",
  icon: icons[name],
}));

export const toolGroups = [
  { id: "frameworks", label: "Frameworks", category: "frameworks" as const },
  { id: "web", label: "Web fundamentals", category: "web" as const },
  { id: "data", label: "Data & backend", category: "data" as const },
  { id: "tools", label: "Tools & platform", category: "tools" as const },
  { id: "ai", label: "AI assistants", category: "ai" as const },
].map((group) => ({
  id: group.id,
  label: group.label,
  tools: toolkit.filter((tool) => tool.category === group.category),
}));
