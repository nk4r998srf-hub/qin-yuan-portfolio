import { useState } from "react";
import { thoughts } from "@/data/content";
import { formatDate } from "@/lib/format";
import { ArrowRight, ArrowUpRight } from "./Icons";
import ArticleDialog from "./ArticleDialog";
import Reveal from "./Reveal";
import SectionHeader from "./SectionHeader";

export default function Thoughts() {
  const [activeThought, setActiveThought] = useState(null);
  const noteCount = String(thoughts.items.length).padStart(2, "0");

  return (
    <section
      id="thoughts"
      className="section section-tinted"
      aria-labelledby="thoughts-title"
    >
      <div className="shell">
        <SectionHeader
          number={thoughts.number}
          label={thoughts.label}
          zh={thoughts.zh}
        />

        <div className="mt-12 grid gap-12 lg:mt-16 lg:grid-cols-12 lg:gap-8">
          <div className="lg:sticky lg:top-28 lg:col-span-4 lg:self-start">
            <Reveal>
              <p className="eyebrow">{thoughts.eyebrow}</p>
              <h2 id="thoughts-title" className="section-title">
                {thoughts.title[0]}
                <br />
                <em>{thoughts.title[1]}</em>
              </h2>
              <p className="section-lead thoughts-lead">{thoughts.intro}</p>

              <div className="thoughts-count" aria-hidden="true">
                <span className="thoughts-count-number">{noteCount}</span>
                <span className="thoughts-count-label">
                  notes
                  <br />
                  in the notebook
                </span>
              </div>
            </Reveal>
          </div>

          <div className="lg:col-span-7 lg:col-start-6">
            <div className="thoughts-list">
              {thoughts.items.map((item, index) => (
                <Reveal key={item.id} delay={index * 60}>
                  <article className="thought-row">
                    <div className="thought-meta">
                      <time dateTime={item.date}>{formatDate(item.date)}</time>
                      <span>{item.category}</span>
                      <span>{item.readingTime}</span>
                      {item.isSample ? (
                        <span className="sample-chip">Sample</span>
                      ) : null}
                    </div>

                    <h3 className="thought-title">
                      <button
                        type="button"
                        className="thought-title-button"
                        onClick={() => setActiveThought(item)}
                        aria-label={`${thoughts.readLabel}: ${item.title}`}
                      >
                        <span>{item.title}</span>
                        <span
                          className="thought-title-arrow"
                          aria-hidden="true"
                        >
                          <ArrowUpRight className="size-4" />
                        </span>
                      </button>
                    </h3>

                    <p className="thought-excerpt">{item.excerpt}</p>

                    <button
                      type="button"
                      className="thought-read"
                      onClick={() => setActiveThought(item)}
                      aria-label={`${thoughts.readLabel}: ${item.title}`}
                    >
                      {thoughts.readLabel}
                      <ArrowRight className="size-3.5" />
                    </button>
                  </article>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </div>

      <ArticleDialog
        thought={activeThought}
        onClose={() => setActiveThought(null)}
      />
    </section>
  );
}
