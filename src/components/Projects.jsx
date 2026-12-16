import { projects } from "@/data/content";
import { asset } from "@/lib/asset";
import { cn } from "@/lib/cn";
import { ArrowUpRight } from "./Icons";
import Reveal from "./Reveal";
import SectionHeader from "./SectionHeader";
import SmartLink from "./SmartLink";

export default function Projects() {
  const { items } = projects;

  return (
    <section
      id="projects"
      className="section section-tinted"
      aria-labelledby="projects-title"
    >
      <div className="shell">
        <SectionHeader
          number={projects.number}
          label={projects.label}
          zh={projects.zh}
        />

        <div className="mt-12 grid gap-8 lg:mt-16 lg:grid-cols-12 lg:items-end">
          <Reveal className="lg:col-span-7">
            <p className="eyebrow">{projects.eyebrow}</p>
            <h2 id="projects-title" className="section-title">
              {projects.title[0]}
              <br />
              <em>{projects.title[1]}</em>
            </h2>
          </Reveal>
          <Reveal className="lg:col-span-4 lg:col-start-9" delay={80}>
            <p className="section-lead">{projects.intro}</p>
          </Reveal>
        </div>

        <div className="projects-list">
          {items.map((project, index) => (
            <Reveal
              as="article"
              className={cn(
                "project-row",
                index % 2 === 1 && "is-reversed",
              )}
              key={project.id}
              delay={index * 40}
            >
              <div className="project-media">
                <div className="project-cover">
                  <img
                    src={asset(project.cover)}
                    alt={project.coverAlt}
                    width="1200"
                    height="800"
                    loading="lazy"
                    decoding="async"
                  />
                  {project.isSample ? (
                    <span className="project-sample-tag">Sample project</span>
                  ) : null}
                  <span
                    className="project-cover-number"
                    aria-hidden="true"
                  >
                    {project.number}
                  </span>
                </div>
              </div>

              <div className="project-info">
                <div className="project-meta">
                  <span className="project-index">No. {project.number}</span>
                  <span className="project-status">
                    <span
                      className={cn(
                        "status-dot",
                        project.statusTone === "blue"
                          ? "status-dot--blue"
                          : "status-dot--orange",
                      )}
                      aria-hidden="true"
                    />
                    {project.status}
                  </span>
                </div>

                <h3 className="project-title">{project.title}</h3>
                <p className="project-kind">{project.kind}</p>
                <p className="project-description">{project.description}</p>

                <ul
                  className="tech-list"
                  aria-label={`${project.title} tech stack`}
                >
                  {project.tech.map((tech) => (
                    <li className="tech-chip" key={tech}>
                      {tech}
                    </li>
                  ))}
                </ul>

                {(project.links || []).length ? (
                  <div className="project-actions">
                    {project.links.map((link) => (
                      <SmartLink
                        key={link.label}
                        href={link.href}
                        className="project-link"
                        placeholderMessage={`The ${project.title} ${link.label} link is a placeholder — add the real URL in src/data/content.js.`}
                      >
                        {link.label}
                        <ArrowUpRight className="size-3.5" />
                      </SmartLink>
                    ))}
                  </div>
                ) : null}
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
