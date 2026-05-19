import About from "@/components/About";
import ContactCTA from "@/components/ContactCTA";
import ExperienceTimeline from "@/components/ExperienceTimeline";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Principles from "@/components/Principles";
import ProjectCard from "@/components/ProjectCard";
import SectionHeading from "@/components/SectionHeading";
import ToolsGrid from "@/components/ToolsGrid";
import VerticalRail from "@/components/VerticalRail";
import { projects } from "@/data/portfolio";

export default function Home() {
  return (
    <>
      <div className="particle-field" aria-hidden="true">
        {Array.from({ length: 10 }).map((_, index) => (
          <span key={index} />
        ))}
      </div>
      <Header />
      <VerticalRail />
      <main className="overflow-x-hidden">
        <Hero />
        <About />
        <section id="projects" className="relative py-24 sm:py-28">
          <div className="absolute inset-x-0 top-20 -z-10 h-96 bg-[radial-gradient(circle,rgba(91,255,74,0.12),transparent_60%)]" />
          <div className="section-shell">
            <SectionHeading
              eyebrow="02 / FEATURED PROJECTS"
              title="Signals from the build floor."
              description="Real products with sharp use cases, technical depth, and room to scale."
            />
            <div className="grid gap-5 md:grid-cols-2">
              {projects.map((project, index) => (
                <ProjectCard key={project.title} project={project} index={index} />
              ))}
            </div>
          </div>
        </section>
        <ExperienceTimeline />
        <ToolsGrid />
        <Principles />
        <ContactCTA />
      </main>
      <Footer />
    </>
  );
}
