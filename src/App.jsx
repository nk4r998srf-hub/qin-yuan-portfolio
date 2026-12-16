import { useEffect } from "react";
import About from "@/components/About";
import Contact from "@/components/Contact";
import CursorFollower from "@/components/CursorFollower";
import Footer from "@/components/Footer";
import Hero from "@/components/Hero";
import Interests from "@/components/Interests";
import Navbar from "@/components/Navbar";
import Projects from "@/components/Projects";
import Ticker from "@/components/Ticker";
import Thoughts from "@/components/Thoughts";
import { ToastProvider } from "@/context/ToastContext";
import { useTheme } from "@/hooks/useTheme";

export default function App() {
  const { theme, toggleTheme } = useTheme();

  // A page opened with a hash (for example /#projects) needs a small nudge:
  // the target section does not exist yet when the browser first parses the URL.
  useEffect(() => {
    const rawHash = window.location.hash.replace(/^#/, "");
    if (!rawHash) return undefined;

    let cancelled = false;
    let id = rawHash;
    try {
      id = decodeURIComponent(rawHash);
    } catch {
      // Keep the raw value if the hash contains malformed percent-encoding.
    }

    const jumpToHash = () => {
      if (cancelled) return;
      const target = document.getElementById(id);
      if (!target) return;

      // Jump immediately on deep links, without fighting the smooth-scroll CSS.
      const root = document.documentElement;
      const previousScrollBehavior = root.style.scrollBehavior;
      root.style.scrollBehavior = "auto";
      target.scrollIntoView({ block: "start" });
      root.style.scrollBehavior = previousScrollBehavior;
    };

    if (document.fonts?.ready) {
      document.fonts.ready.then(jumpToHash).catch(jumpToHash);
    } else {
      jumpToHash();
    }

    return () => {
      cancelled = true;
    };
  }, []);

  return (
    <ToastProvider>
      <a className="skip-link" href="#main-content">
        Skip to content
      </a>
      <div className="page-grain" aria-hidden="true" />
      <CursorFollower />

      <Navbar theme={theme} onToggleTheme={toggleTheme} />

      <main id="main-content" tabIndex={-1}>
        <Hero />
        <Ticker />
        <About />
        <Projects />
        <Interests />
        <Thoughts />
        <Contact />
      </main>

      <Footer />
    </ToastProvider>
  );
}
