import { contact } from "@/data/content";
import { ArrowUpRight, SparkleIcon } from "./Icons";
import Reveal from "./Reveal";
import SmartLink from "./SmartLink";

export default function Contact() {
  const { title } = contact;
  const hasPlaceholderLinks = contact.links.some(
    (link) => !link.href || !link.href.trim(),
  );

  return (
    <section
      id="contact"
      className="section contact-section"
      aria-labelledby="contact-title"
    >
      <div className="shell">
        <Reveal>
          <div className="contact-panel">
            <SparkleIcon className="contact-star" />

            <div className="contact-panel-head">
              <div className="contact-panel-head-group">
                <span className="contact-panel-index">{contact.number}</span>
                <span
                  className="contact-panel-rule"
                  aria-hidden="true"
                />
                <span>{contact.label}</span>
              </div>
              <span className="contact-panel-zh" lang="zh-CN">
                {contact.zh}
              </span>
            </div>

            <div className="contact-main">
              <div className="contact-headline">
                <p className="contact-eyebrow">{contact.eyebrow}</p>
                <h2 id="contact-title" className="contact-title">
                  {title.firstLine} <em>{title.emphasis}</em>{" "}
                  <span className="contact-title-last">
                    {title.lastLine}
                  </span>
                </h2>
              </div>

              <div className="contact-side">
                <p className="contact-body">{contact.body}</p>
                <p className="contact-chinese" lang="zh-CN">
                  {contact.chinese}
                </p>
              </div>
            </div>

            <div className="contact-links">
              {contact.links.map((link) => (
                <SmartLink
                  key={link.label}
                  href={link.href}
                  className="contact-link"
                  placeholderMessage={`The ${link.label} link is still a placeholder — add your real contact details in src/data/content.js.`}
                >
                  <span className="contact-link-label">{link.label}</span>
                  <span className="contact-link-value">{link.value}</span>
                  <span className="contact-link-icon" aria-hidden="true">
                    <ArrowUpRight className="size-5" />
                  </span>
                </SmartLink>
              ))}
            </div>

            {hasPlaceholderLinks ? (
              <p className="contact-placeholder-note">
                {contact.placeholderNote}
              </p>
            ) : null}

            <div className="contact-panel-foot">
              <span className="contact-foot-kicker">
                <span
                  className="status-dot status-dot--pulse"
                  aria-hidden="true"
                />
                {contact.kicker}
              </span>
              <span>QY / {contact.number}</span>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
