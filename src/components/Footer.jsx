import { site } from "@/data/content";
import { ArrowUp } from "./Icons";

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="shell site-footer-inner">
        <div className="site-footer-brand">
          <a
            href="#top"
            className="wordmark"
            aria-label={`${site.name} — back to top`}
          >
            {site.wordmark}
            <span className="wordmark-dot">.</span>
          </a>
          <p>{site.footer.tagline}</p>
        </div>

        <div className="site-footer-meta">
          <span>
            © {new Date().getFullYear()} {site.name}
          </span>
          <span className="site-footer-built">
            Built with React, Vite &amp; Tailwind CSS
          </span>
          <a href="#top" className="footer-top">
            Back to top
            <ArrowUp className="size-3.5" />
          </a>
        </div>
      </div>
    </footer>
  );
}
