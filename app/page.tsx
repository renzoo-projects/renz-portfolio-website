import type { Metadata } from "next";
import { AboutSection } from "@/components/AboutSection";
import { CapabilityRows } from "@/components/CapabilityRows";
import { ContactSection } from "@/components/ContactSection";
import { CursorFollower } from "@/components/CursorFollower";
import { ExperienceSection } from "@/components/ExperienceSection";
import { FaqSection } from "@/components/FaqSection";
import { HeroSection } from "@/components/HeroSection";
import { ImageStrip } from "@/components/ImageStrip";
import { ManifestoSection } from "@/components/ManifestoSection";
import { Marquee } from "@/components/Marquee";
import { Navbar } from "@/components/Navbar";
import { PageFrame } from "@/components/PageFrame";
import { ProcessCards } from "@/components/ProcessCards";
import { SiteFooter } from "@/components/SiteFooter";
import { WorkSection } from "@/components/WorkSection";
import { featuredProjects, projects } from "@/lib/projects";
import { site } from "@/lib/site";
import { toolkit } from "@/lib/toolkit";

export const metadata: Metadata = {
  alternates: {
    canonical: "/",
  },
};

const structuredData = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: site.name,
  url: site.url,
  jobTitle: "Software Engineer",
  description: site.description,
  knowsAbout: ["React", "Next.js", "Node.js", "Firebase", "SQL"],
  mainEntityOfPage: site.url,
  hasPart: projects.map((project) => ({
    "@type": "CreativeWork",
    name: project.title,
    description: project.description,
    url: `${site.url}/projects#${project.slug}`,
    dateCreated: project.year,
    keywords: project.tags.join(", "),
  })),
};

export default function Home() {
  return (
    <div id="top" className="relative isolate min-h-screen bg-black text-white">
      {/* SEO */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(structuredData),
        }}
      />

      <CursorFollower />
      <PageFrame />
      <Navbar />

      <main id="content">
        <HeroSection />
        <ImageStrip items={featuredProjects} />
        <ManifestoSection />
        <AboutSection />
        <CapabilityRows />
        <ExperienceSection />
        <WorkSection />
        <ProcessCards />
        <Marquee items={toolkit} />
        <FaqSection />
        <ContactSection />
      </main>

      <SiteFooter />
    </div>
  );
}
