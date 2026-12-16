const baseProps = {
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.65,
  strokeLinecap: "round",
  strokeLinejoin: "round",
  "aria-hidden": "true",
  focusable: "false",
};

export function ArrowUpRight({ className = "size-4" }) {
  return (
    <svg {...baseProps} className={className}>
      <path d="M7 17 17 7M8 7h9v9" />
    </svg>
  );
}

export function ArrowRight({ className = "size-4" }) {
  return (
    <svg {...baseProps} className={className}>
      <path d="M4 12h16M14 6l6 6-6 6" />
    </svg>
  );
}

export function ArrowDown({ className = "size-4" }) {
  return (
    <svg {...baseProps} className={className}>
      <path d="M12 4v16M6 14l6 6 6-6" />
    </svg>
  );
}

export function ArrowUp({ className = "size-4" }) {
  return (
    <svg {...baseProps} className={className}>
      <path d="M12 20V4M6 10l6-6 6 6" />
    </svg>
  );
}

export function CloseIcon({ className = "size-4" }) {
  return (
    <svg {...baseProps} className={className}>
      <path d="M6 6l12 12M18 6 6 18" />
    </svg>
  );
}

export function SunIcon({ className = "size-4" }) {
  return (
    <svg {...baseProps} className={className}>
      <circle cx="12" cy="12" r="4" />
      <path d="M12 2.5v2M12 19.5v2M4.6 4.6 6 6M18 18l1.4 1.4M2.5 12h2M19.5 12h2M4.6 19.4 6 18M18 6l1.4-1.4" />
    </svg>
  );
}

export function MoonIcon({ className = "size-4" }) {
  return (
    <svg {...baseProps} className={className}>
      <path d="M20.2 14.2A8.5 8.5 0 0 1 9.8 3.8 8.5 8.5 0 1 0 20.2 14.2Z" />
    </svg>
  );
}

export function SparkleIcon({ className = "size-4" }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      focusable="false"
      className={className}
    >
      <path d="M12 1.8c.8 5.7 4.5 9.4 10.2 10.2-5.7.8-9.4 4.5-10.2 10.2C11.2 16.5 7.5 12.8 1.8 12 7.5 11.2 11.2 7.5 12 1.8Z" />
    </svg>
  );
}
