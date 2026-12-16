import { useEffect, useState } from "react";
import { site } from "@/data/content";
import { useActiveSection } from "@/hooks/useActiveSection";
import { cn } from "@/lib/cn";
import { ArrowUpRight } from "./Icons";
import MobileMenu from "./MobileMenu";
import ThemeToggle from "./ThemeToggle";

const SECTION_IDS = site.nav.map((item) => item.id);
const OBSERVED_IDS = ["top", ...SECTION_IDS];

export default function Navbar({ theme, onToggleTheme }) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const activeId = useActiveSection(OBSERVED_IDS);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 18);
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Never leave the full-screen menu open when the layout becomes desktop.
  useEffect(() => {
    const desktopQuery = window.matchMedia("(min-width: 1024px)");
    const handleBreakpointChange = (event) => {
      if (event.matches) setMenuOpen(false);
    };

    desktopQuery.addEventListener("change", handleBreakpointChange);
    return () =>
      desktopQuery.removeEventListener("change", handleBreakpointChange);
  }, []);

  return (
    <>
      <header className={cn("site-header", scrolled && "is-scrolled")}>
        <nav className="shell nav-inner" aria-label="Primary">
          <a href="#top" className="wordmark" aria-label={`${site.name} — back to top`}>
            {site.wordmark}
            <span className="wordmark-dot">.</span>
          </a>

          <ul className="nav-links">
            {site.nav.map((item) => (
              <li key={item.id}>
                <a
                  href={`#${item.id}`}
                  className={cn(
                    "nav-link",
                    activeId === item.id && "is-active",
                  )}
                  aria-current={activeId === item.id ? "location" : undefined}
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>

          <div className="nav-actions">
            <ThemeToggle theme={theme} onToggle={onToggleTheme} />
            <a href={site.navCta.href} className="nav-cta">
              {site.navCta.label}
              <ArrowUpRight className="size-3.5" />
            </a>
            <button
              type="button"
              className="menu-trigger"
              onClick={() => setMenuOpen(true)}
              aria-label="Open navigation menu"
              aria-haspopup="dialog"
              aria-expanded={menuOpen}
              aria-controls="mobile-navigation"
            >
              <span aria-hidden="true" />
              <span aria-hidden="true" />
            </button>
          </div>
        </nav>
      </header>

      <MobileMenu
        open={menuOpen}
        onClose={() => setMenuOpen(false)}
        activeId={activeId}
        theme={theme}
        onToggleTheme={onToggleTheme}
      />
    </>
  );
}
