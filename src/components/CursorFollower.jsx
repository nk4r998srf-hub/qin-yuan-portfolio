import { useEffect, useRef } from "react";

/**
 * A restrained two-part cursor follower for precise pointers.
 * The native cursor stays visible and fully usable; this is decoration only.
 * It is disabled on touch devices and for reduced-motion visitors.
 */
export default function CursorFollower() {
  const dotRef = useRef(null);
  const ringRef = useRef(null);

  useEffect(() => {
    const hasFinePointer = window.matchMedia(
      "(hover: hover) and (pointer: fine)",
    ).matches;
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    if (!hasFinePointer || prefersReducedMotion) return undefined;

    const dot = dotRef.current;
    const ring = ringRef.current;
    if (!dot || !ring) return undefined;

    let frame = 0;
    let targetX = 0;
    let targetY = 0;
    let currentX = 0;
    let currentY = 0;
    let visible = false;

    const setVisible = (nextVisible) => {
      visible = nextVisible;
      dot.classList.toggle("is-visible", visible);
      ring.classList.toggle("is-visible", visible);
    };

    const render = () => {
      currentX += (targetX - currentX) * 0.16;
      currentY += (targetY - currentY) * 0.16;
      ring.style.transform = `translate3d(${currentX}px, ${currentY}px, 0) translate(-50%, -50%)`;

      if (
        Math.abs(targetX - currentX) > 0.2 ||
        Math.abs(targetY - currentY) > 0.2
      ) {
        frame = window.requestAnimationFrame(render);
      } else {
        frame = 0;
      }
    };

    const handlePointerMove = (event) => {
      targetX = event.clientX;
      targetY = event.clientY;

      if (!visible) {
        currentX = targetX;
        currentY = targetY;
        setVisible(true);
      }

      dot.style.transform = `translate3d(${targetX}px, ${targetY}px, 0) translate(-50%, -50%)`;

      const target =
        event.target instanceof Element
          ? event.target.closest(
              "a, button, [role='button'], summary, input, textarea, select, label",
            )
          : null;
      ring.classList.toggle("is-active", Boolean(target));

      if (!frame) {
        frame = window.requestAnimationFrame(render);
      }
    };

    const handlePointerLeave = () => {
      setVisible(false);
      ring.classList.remove("is-active");
    };

    const handlePointerEnter = () => setVisible(true);

    window.addEventListener("pointermove", handlePointerMove, {
      passive: true,
    });
    document.documentElement.addEventListener("mouseleave", handlePointerLeave);
    document.documentElement.addEventListener("mouseenter", handlePointerEnter);

    return () => {
      window.removeEventListener("pointermove", handlePointerMove);
      document.documentElement.removeEventListener(
        "mouseleave",
        handlePointerLeave,
      );
      document.documentElement.removeEventListener(
        "mouseenter",
        handlePointerEnter,
      );
      window.cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <>
      <span ref={ringRef} className="cursor-ring" aria-hidden="true" />
      <span ref={dotRef} className="cursor-dot" aria-hidden="true" />
    </>
  );
}
