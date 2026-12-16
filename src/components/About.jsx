import { about } from "@/data/content";
import { cn } from "@/lib/cn";
import Reveal from "./Reveal";
import SectionHeader from "./SectionHeader";

export default function About() {
  return (
    <section id="about" className="section" aria-labelledby="about-title">
      <div className="shell">
        <SectionHeader
          number={about.number}
          label={about.label}
          zh={about.zh}
        />

        <div className="mt-12 grid gap-12 lg:mt-16 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-5">
            <Reveal>
              <p className="eyebrow">{about.eyebrow}</p>
              <h2 id="about-title" className="section-title">
                {about.title[0]}
                <br />
                <em>{about.title[1]}</em>
              </h2>
            </Reveal>

            <Reveal delay={100}>
              <aside className="field-notes" aria-label="At a glance">
                <div className="field-notes-head">
                  <span className="mono-label">{about.factsTitle}</span>
                  <span className="field-notes-code">QY / 01</span>
                </div>

                <dl className="field-notes-list">
                  {about.facts.map((fact) => (
                    <div className="field-notes-row" key={fact.label}>
                      <dt className="mono-label">{fact.label}</dt>
                      <dd>
                        <span
                          className={cn(
                            fact.isPlaceholder && "is-placeholder",
                          )}
                        >
                          {fact.value}
                        </span>
                        {fact.isPlaceholder ? (
                          <span className="placeholder-chip">edit me</span>
                        ) : null}
                      </dd>
                    </div>
                  ))}
                </dl>

                <div className="field-notes-foot">
                  <span
                    className="status-dot status-dot--pulse"
                    aria-hidden="true"
                  />
                  <span>{about.factsFooter}</span>
                </div>
              </aside>
            </Reveal>
          </div>

          <div className="lg:col-span-6 lg:col-start-7">
            <Reveal>
              <p className="about-lead">{about.lead}</p>
              <div className="about-copy">
                {about.paragraphs.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>
            </Reveal>

            <Reveal delay={90}>
              <blockquote className="philosophy">
                <span className="philosophy-mark" aria-hidden="true">
                  “
                </span>
                <div>
                  <p className="mono-label">{about.philosophy.label}</p>
                  <p className="philosophy-quote">
                    {about.philosophy.quote}
                  </p>
                  <p className="philosophy-note">{about.philosophy.note}</p>
                </div>
              </blockquote>
            </Reveal>

            <Reveal delay={140}>
              <div className="about-path">
                <h3 className="about-path-title">{about.pathTitle}</h3>
                <ol className="path-list">
                  {about.path.map((item) => (
                    <li
                      className={cn(
                        "path-item",
                        item.current && "is-current",
                      )}
                      key={item.period}
                    >
                      <span className="path-dot" aria-hidden="true" />
                      <span className="path-period">{item.period}</span>
                      <div className="path-content">
                        <h4>{item.title}</h4>
                        <p>{item.body}</p>
                      </div>
                    </li>
                  ))}
                </ol>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
