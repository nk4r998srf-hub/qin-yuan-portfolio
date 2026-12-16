import { useEffect, useRef } from "react";
import { site } from "@/data/content";
import { useLockBodyScroll } from "@/hooks/useLockBodyScroll";
import { cn } from "@/lib/cn";
import {
  ArrowUpRight,
  CloseIcon,
  MoonIcon,
  SunIcon,
} from "./Icons";

export default function MobileMenu({
  open,
  onClose,
  activeId,
  theme,
  onToggleTheme,
}) {
  const dialogRef = useRef(null);
  const closeButtonRef = useRef(null);
  const closeCallbackRef = useRef(onClose);
  const scrollTimerRef = useRef(null);

  useLockBodyScroll(open);

  useEffect(() => {
    closeCallbackRef.current = onClose;
  }, [onClose]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return undefined;

    const handleNativeClose = () => {
      closeCallbackRef.current?.();
    };

    dialog.addEventListener("close", handleNativeClose);
    return () => dialog.removeEventListener("close", handleNativeClose);
  }, []);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (open) {
      if (!dialog.open) dialog.showModal();
      closeButtonRef.current?.focus();
    } else if (dialog.open) {
      dialog.close();
    }
  }, [open]);

  useEffect(
    () => () => {
      window.clearTimeout(scrollTimerRef.current);
    },
    [],
  );

  const handleNavigate = (event, id) => {
    event.preventDefault();
    onClose();

    // Let the native dialog close and restore focus before scrolling.
    window.clearTimeout(scrollTimerRef.current);
    scrollTimerRef.current = window.setTimeout(() => {
      const target = document.getElementById(id);
      if (!target) return;

      const prefersReducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)",
      ).matches;

      target.scrollIntoView({
        behavior: prefersReducedMotion ? "auto" : "smooth",
        block: "start",
      });
      window.history.replaceState(null, "", `#${id}`);
    }, 90);
  };

  const isDark = theme === "dark";
  const themeLabel = isDark ? "Switch to light mode" : "Switch to dark mode";

  return (
    <dialog
      ref={dialogRef}
      id="mobile-navigation"
      className="menu-dialog"
      aria-labelledby="mobile-menu-title"
    >
      <div className="menu-inner">
        <h2 id="mobile-menu-title" className="sr-only">
          Site navigation
        </h2>

        <div className="menu-top">
          <a
            href="#top"
            className="wordmark"
            onClick={(event) => handleNavigate(event, "top")}
          >
            {site.wordmark}
            <span className="wordmark-dot">.</span>
          </a>
          <button
            ref={closeButtonRef}
            type="button"
            className="icon-button menu-close"
            onClick={onClose}
            aria-label="Close navigation menu"
          >
            <CloseIcon className="size-5" />
          </button>
        </div>

        <nav className="menu-nav" aria-label="Mobile">
          <ul className="menu-list">
            {site.nav.map((item, index) => (
              <li key={item.id} style={{ "--menu-index": index }}>
                <a
                  href={`#${item.id}`}
                  className={cn(
                    "menu-link",
                    activeId === item.id && "is-active",
                  )}
                  onClick={(event) => handleNavigate(event, item.id)}
                >
                  <span className="menu-link-index">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <span className="menu-link-label">{item.label}</span>
                  <span className="menu-link-zh" lang="zh-CN">
                    {item.zh}
                  </span>
                  <ArrowUpRight className="menu-link-arrow size-5" />
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="menu-bottom">
          <button
            type="button"
            className="menu-appearance"
            onClick={onToggleTheme}
            aria-label={themeLabel}
          >
            {isDark ? (
              <SunIcon className="size-4" />
            ) : (
              <MoonIcon className="size-4" />
            )}
            <span>{themeLabel}</span>
          </button>
          <p className="menu-note">{site.footer.tagline}</p>
          <div className="menu-foot">
            <span>© {new Date().getFullYear()} {site.name}</span>
            <span>Vol. 01</span>
          </div>
        </div>
      </div>
    </dialog>
  );
}
