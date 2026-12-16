/** Join conditional class names without pulling in a utility dependency. */
export function cn(...classes) {
  return classes.filter(Boolean).join(" ");
}
