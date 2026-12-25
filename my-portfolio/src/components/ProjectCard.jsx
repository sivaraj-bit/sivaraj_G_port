import { useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { FaGithub } from "react-icons/fa";

// compact = small card for the grid; otherwise a large featured card
function ProjectCard({ project, onOpenCaseStudy, flip, compact }) {
  const [imageFailed, setImageFailed] = useState(false);
  const showImage = project.image && !imageFailed;
  const technologies = compact
    ? project.technologies.slice(0, 4)
    : project.technologies;
  const hidden = project.technologies.length - technologies.length;
  const buttonSize = compact ? "px-4 py-2" : "px-6 py-3";

  return (
    <article
      className={`group animate-[fade-up_0.6s_ease-out_backwards] ${
        compact
          ? "flex h-full flex-col overflow-hidden rounded-2xl border border-line bg-card transition duration-300 hover:-translate-y-1 hover:border-brand motion-reduce:transform-none"
          : "grid items-center gap-8 lg:grid-cols-[1.2fr_1fr] lg:gap-14"
      }`}
    >
      {/* Screenshot */}
      <div
        className={`relative aspect-[3/2] overflow-hidden bg-surface ${
          compact
            ? "border-b border-line"
            : `rounded-2xl border border-line shadow-xl ${flip ? "lg:order-2" : ""}`
        }`}
      >
        {showImage ? (
          <img
            src={project.image}
            alt={`${project.name} website preview`}
            width="600"
            height="400"
            loading="lazy"
            decoding="async"
            onError={() => setImageFailed(true)}
            className="h-full w-full object-cover object-top transition-transform duration-700 group-hover:scale-105 motion-reduce:transform-none"
          />
        ) : (
          <div className="flex h-full w-full flex-col items-center justify-center px-5 text-center">
            <span className="mb-3 text-sm text-muted">Preview coming soon</span>
            <span className="text-2xl font-bold">{project.name}</span>
          </div>
        )}

        {/* Hover overlay: a shortcut for mouse and touch users.
            Keyboard users reach the same link through the Live Demo button. */}
        <a
          href={project.live}
          target="_blank"
          rel="noopener noreferrer"
          tabIndex={-1}
          aria-hidden="true"
          className="absolute inset-0 flex items-center justify-center bg-page/70 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        >
          <span className="inline-flex items-center gap-1.5 rounded-full bg-brand px-6 py-3 text-sm font-semibold text-page">
            View Project
            <ArrowUpRight size={16} />
          </span>
        </a>
      </div>

      {/* Details */}
      <div className={compact ? "flex flex-1 flex-col p-5" : "min-w-0"}>
        <p className="font-mono text-xs font-semibold text-accent">
          {project.featured && "Featured · "}
          {project.type} · {project.category}
        </p>
        <h3
          className={`mt-2 font-bold transition-colors group-hover:text-brand ${
            compact ? "text-xl" : "text-3xl md:text-4xl"
          }`}
        >
          {project.name}
        </h3>
        <p
          className={`text-muted ${
            compact ? "mt-2 line-clamp-3 text-sm leading-6" : "mt-4 leading-7"
          }`}
        >
          {project.description}
        </p>

        <ul className="mt-4 flex flex-wrap gap-2">
          {technologies.map((tech) => (
            <li
              key={tech}
              className="rounded-md border border-line px-3 py-1 font-mono text-xs"
            >
              {tech}
            </li>
          ))}
          {hidden > 0 && (
            <li className="px-1 py-1 font-mono text-xs text-muted">+{hidden}</li>
          )}
        </ul>

        <div
          className={`flex flex-wrap items-center gap-3 ${
            compact ? "mt-auto pt-5" : "mt-7"
          }`}
        >
          <a
            href={project.live}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Live demo of ${project.name}`}
            className={`inline-flex items-center gap-1.5 rounded-full bg-brand text-sm font-semibold text-page transition-colors hover:bg-brand-dark ${buttonSize}`}
          >
            Live Demo
            <ArrowUpRight size={16} />
          </a>
          <a
            href={project.github}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`${project.name} on GitHub`}
            className={`inline-flex items-center gap-1.5 rounded-full border border-line text-sm font-semibold transition-colors hover:border-brand hover:text-brand ${buttonSize}`}
          >
            <FaGithub size={16} />
            GitHub
          </a>
          {project.caseStudy && (
            <button
              type="button"
              onClick={() => onOpenCaseStudy(project)}
              aria-label={`Read case study for ${project.name}`}
              className="px-2 py-2 text-sm font-semibold text-brand underline underline-offset-4"
            >
              {compact ? "Details" : "Read Case Study"}
            </button>
          )}
        </div>
      </div>
    </article>
  );
}

export default ProjectCard;
