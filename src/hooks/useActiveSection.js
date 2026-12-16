import { useEffect, useState } from "react";

/**
 * Tracks which section is crossing the middle of the viewport.
 * It is used only to highlight the matching navigation item.
 */
export function useActiveSection(sectionIds) {
  const [activeId, setActiveId] = useState("");
  const sectionKey = sectionIds.join("|");

  useEffect(() => {
    const ids = sectionKey.split("|").filter(Boolean);
    const sections = ids
      .map((id) => document.getElementById(id))
      .filter(Boolean);

    if (!sections.length) return undefined;

    const visibleSections = new Map();

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            visibleSections.set(entry.target.id, entry.boundingClientRect.top);
          } else {
            visibleSections.delete(entry.target.id);
          }
        });

        if (visibleSections.size) {
          const [nextActiveId] = [...visibleSections.entries()].sort(
            (a, b) => Math.abs(a[1]) - Math.abs(b[1]),
          )[0];
          setActiveId(nextActiveId);
        }
      },
      {
        // A narrow horizontal band around the middle of the screen.
        rootMargin: "-38% 0px -57% 0px",
        threshold: 0,
      },
    );

    sections.forEach((section) => observer.observe(section));

    return () => observer.disconnect();
  }, [sectionKey]);

  return activeId;
}
