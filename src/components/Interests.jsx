import { interests } from "@/data/content";
import { asset } from "@/lib/asset";
import Reveal from "./Reveal";
import SectionHeader from "./SectionHeader";

export default function Interests() {
  return (
    <section
      id="interests"
      className="section"
      aria-labelledby="interests-title"
    >
      <div className="shell">
        <SectionHeader
          number={interests.number}
          label={interests.label}
          zh={interests.zh}
        />

        <div className="mt-12 grid gap-8 lg:mt-16 lg:grid-cols-12 lg:items-end">
          <Reveal className="lg:col-span-7">
            <p className="eyebrow">{interests.eyebrow}</p>
            <h2 id="interests-title" className="section-title">
              {interests.title[0]}
              <br />
              <em>{interests.title[1]}</em>
            </h2>
          </Reveal>
          <Reveal className="lg:col-span-4 lg:col-start-9" delay={80}>
            <p className="section-lead">{interests.intro}</p>
          </Reveal>
        </div>

        <div className="interests-grid">
          {interests.items.map((item, index) => (
            <Reveal
              as="article"
              className="interest-item"
              key={item.id}
              delay={(index % 3) * 70}
            >
              <div className="interest-cover">
                <img
                  src={asset(item.image)}
                  alt={item.imageAlt}
                  width="1200"
                  height="900"
                  loading="lazy"
                  decoding="async"
                />
                <span className="interest-number" aria-hidden="true">
                  {item.number}
                </span>
              </div>

              <div className="interest-body">
                <p className="interest-meta">
                  <span>{item.number}</span>
                  <span>{item.kicker}</span>
                </p>
                <h3 className="interest-title">{item.title}</h3>
                <p className="interest-description">{item.description}</p>
                <ul
                  className="interest-tags"
                  aria-label={`${item.title} themes`}
                >
                  {item.tags.map((tag) => (
                    <li key={tag}>{tag}</li>
                  ))}
                </ul>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
