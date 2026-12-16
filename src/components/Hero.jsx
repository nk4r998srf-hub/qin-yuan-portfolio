import { useEffect, useState } from "react";
import { site } from "@/data/content";
import { asset } from "@/lib/asset";
import { formatLocalTime } from "@/lib/format";
import { ArrowDown, ArrowUpRight } from "./Icons";

export default function Hero() {
  const { hero } = site;
  const [now, setNow] = useState(() => new Date());

  useEffect(() => {
    // A minute is enough for a clock; no need to wake up every second.
    const interval = window.setInterval(() => setNow(new Date()), 30_000);
    return () => window.clearInterval(interval);
  }, []);

  const dateLabel = new Intl.DateTimeFormat("en-US", {
    month: "short",
    day: "2-digit",
    year: "numeric",
  }).format(now);

  return (
    <section id="top" className="hero" aria-labelledby="hero-title">
      <div className="shell">
        <div className="hero-meta hero-enter">
          <div className="hero-meta-group">
            <span className="status-dot" aria-hidden="true" />
            <span>Personal journal — Vol. 01</span>
          </div>
          <div className="hero-meta-group">
            <time dateTime={now.toISOString()}>{dateLabel}</time>
            <span className="hero-meta-divider" aria-hidden="true" />
            <span>{formatLocalTime(now)} local</span>
          </div>
        </div>

        <div className="hero-main grid items-center gap-12 pb-10 pt-10 lg:grid-cols-12 lg:gap-8 lg:pb-12 lg:pt-10">
          <div className="hero-copy lg:col-span-7">
            <p
              className="hero-kicker hero-enter"
              style={{ "--enter-delay": "70ms" }}
            >
              <span
                className="status-dot status-dot--pulse"
                aria-hidden="true"
              />
              {hero.kicker}
            </p>

            <h1 id="hero-title" className="hero-title">
              <span
                className="hero-title-lead hero-enter"
                style={{ "--enter-delay": "130ms" }}
              >
                {hero.titleLead}
              </span>{" "}
              <span
                className="hero-title-name hero-enter"
                style={{ "--enter-delay": "200ms" }}
              >
                {hero.titleFirstName}{" "}
                <em>{hero.titleLastName}</em>
                <span className="hero-title-period">.</span>
              </span>
            </h1>

            <p
              className="hero-subtitle hero-enter"
              style={{ "--enter-delay": "310ms" }}
            >
              {hero.subtitle}
            </p>

            <p
              className="hero-chinese hero-enter"
              lang="zh-CN"
              style={{ "--enter-delay": "370ms" }}
            >
              {hero.chinese}
            </p>

            <div
              className="hero-cta hero-enter"
              style={{ "--enter-delay": "430ms" }}
            >
              <a href={hero.primaryCta.href} className="button button-primary">
                {hero.primaryCta.label}
                <span className="button-icon" aria-hidden="true">
                  <ArrowDown className="size-4" />
                </span>
              </a>
              <a href={hero.secondaryCta.href} className="text-link">
                {hero.secondaryCta.label}
                <ArrowUpRight className="size-4" />
              </a>
            </div>

            <ul
              className="hero-tags hero-enter"
              style={{ "--enter-delay": "490ms" }}
              aria-label="A few things I'm curious about"
            >
              {hero.tags.map((tag) => (
                <li className="hero-tag" key={tag}>
                  {tag}
                </li>
              ))}
            </ul>
          </div>

          <div
            className="hero-art hero-enter lg:col-span-5"
            style={{ "--enter-delay": "320ms" }}
          >
            <span className="hero-art-orbit" aria-hidden="true" />
            <span className="hero-art-dot" aria-hidden="true" />

            <figure className="portrait-card">
              <div className="portrait-frame">
                <img
                  src={asset(site.portrait)}
                  alt={site.portraitAlt}
                  width="800"
                  height="1000"
                  fetchPriority="high"
                  decoding="async"
                />
              </div>
              <figcaption className="portrait-caption">
                <span>{hero.portraitCaption}</span>
                <span>{hero.folio}</span>
              </figcaption>
            </figure>

            <div className="hero-stamp" aria-hidden="true">
              <svg
                viewBox="0 0 140 140"
                className="hero-stamp-ring"
                aria-hidden="true"
                focusable="false"
              >
                <defs>
                  <path
                    id="hero-stamp-path"
                    d="M70 70m-48 0a48 48 0 1 1 96 0a48 48 0 1 1 -96 0"
                  />
                </defs>
                <circle cx="70" cy="70" r="67" className="stamp-bg" />
                <circle cx="70" cy="70" r="31" className="stamp-core" />
                <text x="70" y="78" textAnchor="middle" className="stamp-qy">
                  QY
                </text>
                <g className="hero-stamp-rotor">
                  <text className="stamp-text">
                    <textPath href="#hero-stamp-path" startOffset="0">
                      {hero.stamp}
                    </textPath>
                  </text>
                </g>
              </svg>
            </div>

            <div className="hero-note">
              <div className="hero-note-head">
                <span className="hero-note-label">
                  <span
                    className="status-dot status-dot--pulse"
                    aria-hidden="true"
                  />
                  {hero.noteLabel}
                </span>
                <span aria-hidden="true">01 / 01</span>
              </div>
              <p>{hero.noteText}</p>
            </div>
          </div>
        </div>

        <div
          className="hero-footer hero-enter"
          style={{ "--enter-delay": "560ms" }}
        >
          <a href="#about" className="scroll-cue">
            <span className="scroll-cue-line" aria-hidden="true" />
            <span>Scroll to explore</span>
            <ArrowDown className="size-3.5" />
          </a>
          <p className="hero-footer-note">{hero.footerNote}</p>
        </div>
      </div>
    </section>
  );
}
