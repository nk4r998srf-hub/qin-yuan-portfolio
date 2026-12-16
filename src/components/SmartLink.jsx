import { useToast } from "@/context/ToastContext";
import { cn } from "@/lib/cn";

const LINK_PLACEHOLDER_MESSAGE =
  "This link is still a placeholder — add your real URL in src/data/content.js.";

function hasRealHref(href) {
  return typeof href === "string" && href.trim() !== "" && href.trim() !== "#";
}

/**
 * Renders a real link when `href` is provided, otherwise a button that
 * explains the placeholder instead of silently doing nothing.
 */
export default function SmartLink({
  href,
  children,
  className,
  placeholderMessage = LINK_PLACEHOLDER_MESSAGE,
  ...props
}) {
  const { notify } = useToast();
  const target = hasRealHref(href) ? href.trim() : null;

  if (target) {
    const isExternal = /^https?:\/\//i.test(target);
    return (
      <a
        href={target}
        className={className}
        {...(isExternal
          ? { target: "_blank", rel: "noopener noreferrer" }
          : {})}
        {...props}
      >
        {children}
      </a>
    );
  }

  return (
    <button
      type="button"
      className={cn("placeholder-link", className)}
      onClick={() => notify(placeholderMessage)}
      {...props}
    >
      {children}
    </button>
  );
}
