import { useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { FaGithub } from "react-icons/fa";
import projects from "../data/projects";
import { socialLinks } from "../data/socials";
import ProjectCard from "../components/ProjectCard";
import ProjectModal from "../components/ProjectModal";

const filters = ["All", "Frontend", "Full Stack", "API"];

const github = socialLinks.find((link) => link.name === "GitHub");

// Featured projects first; the sort is stable, so the rest keep their order
const orderedProjects = [...projects].sort(
  (a, b) => Number(Boolean(b.featured)) - Number(Boolean(a.featured))
);

// How many projects each filter shows (counted from projects.js)
function getCount(filter) {
  return filter === "All"
    ? projects.length
    : projects.filter((project) => project.type === filter).length;
}

function Projects() {
  const [activeFilter, setActiveFilter] = useState("All");
  const [selectedProject, setSelectedProject] = useState(null);

  const filteredProjects =
    activeFilter === "All"
      ? orderedProjects
      : orderedProjects.filter((project) => project.type === activeFilter);

  const total = filteredProjects.length;

  // Featured projects get large cards, the rest go in a compact grid
  const featured = filteredProjects.filter((project) => project.featured);
  const others = filteredProjects.filter((project) => !project.featured);

  return (
    <section id="projects" className="bg-page px-5 py-24 text-ink md:px-10 md:py-28">
      <div className="mx-auto max-w-6xl">
        <h2 className="text-center text-5xl font-bold tracking-tight md:text-7xl">
          Projects<span className="text-brand">.</span>
        </h2>
        <p className="mx-auto mt-4 max-w-xl text-center leading-7 text-muted">
          A selection of projects I have built while learning web development,
          from static websites to full stack applications. Start with the
          featured ones.
        </p>

        {/* Filters */}
        <div
          className="mt-10 flex flex-wrap justify-center gap-3"
          role="group"
          aria-label="Filter projects"
        >
          {filters.map((filter) => {
            const isActive = activeFilter === filter;
            return (
              <button
                key={filter}
                type="button"
                onClick={() => setActiveFilter(filter)}
                aria-pressed={isActive}
                className={`rounded-lg border border-b-4 px-5 py-2 text-sm font-semibold transition-all ${
                  isActive
                    ? "translate-y-0.5 border-brand bg-brand text-page"
                    : "border-line bg-card text-ink hover:border-brand hover:text-brand"
                }`}
              >
                {filter}
                <span className="ml-1.5 text-xs font-medium opacity-70">
                  ({getCount(filter)})
                </span>
              </button>
            );
          })}
        </div>

        {/* Announces the result to screen readers when the filter changes */}
        <p className="sr-only" role="status" aria-live="polite">
          Showing {total} {total === 1 ? "project" : "projects"}
        </p>

        {/* List (the key restarts the fade-in whenever the filter changes) */}
        <div key={activeFilter} className="mt-16">
          {featured.length > 0 && (
            <div className="space-y-20 lg:space-y-28">
              {featured.map((project, index) => (
                <ProjectCard
                  key={project.number}
                  project={project}
                  flip={index % 2 === 1}
                  onOpenCaseStudy={setSelectedProject}
                />
              ))}
            </div>
          )}

          {others.length > 0 && (
            <div className={featured.length > 0 ? "mt-24" : ""}>
              {featured.length > 0 && (
                <h3 className="mb-8 text-2xl font-bold">More projects</h3>
              )}
              <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {others.map((project) => (
                  <ProjectCard
                    key={project.number}
                    project={project}
                    compact
                    onOpenCaseStudy={setSelectedProject}
                  />
                ))}
              </div>
            </div>
          )}
        </div>

        {total === 0 && (
          <p className="py-10 text-center text-muted">No projects found.</p>
        )}

        {/* More on GitHub */}
        {github && (
          <div className="mt-24 text-center">
            <p className="mb-4 text-sm text-muted">
              Want to see more of my code?
            </p>
            <a
              href={github.href}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-line bg-card px-6 py-3 text-sm font-semibold text-ink transition-colors hover:border-brand hover:text-brand"
            >
              <FaGithub size={16} />
              See all my repositories on GitHub
              <ArrowUpRight size={16} />
            </a>
          </div>
        )}
      </div>

      {selectedProject && (
        <ProjectModal
          key={selectedProject.number}
          project={selectedProject}
          onClose={() => setSelectedProject(null)}
        />
      )}
    </section>
  );
}

export default Projects;
