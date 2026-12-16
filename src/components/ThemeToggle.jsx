import { MoonIcon, SunIcon } from "./Icons";

export default function ThemeToggle({ theme, onToggle, className = "" }) {
  const isDark = theme === "dark";
  const label = isDark ? "Switch to light mode" : "Switch to dark mode";

  return (
    <button
      type="button"
      className={`theme-toggle ${className}`.trim()}
      onClick={onToggle}
      aria-label={label}
      title={label}
    >
      <span className="theme-toggle-icon" aria-hidden="true">
        {isDark ? (
          <SunIcon className="size-[1.05rem]" />
        ) : (
          <MoonIcon className="size-[1.05rem]" />
        )}
      </span>
    </button>
  );
}
