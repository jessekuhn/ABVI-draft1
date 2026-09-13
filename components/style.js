// Tiny helper shared by every ABV component: register a stylesheet once per page.
// Keeps components self-contained (no CSS-in-JS dependency) while still allowing
// real :hover / :focus-visible / :disabled states driven by the brand tokens.
export function injectOnce(id, css) {
  if (typeof document === "undefined") return;
  if (document.getElementById(id)) return;
  const el = document.createElement("style");
  el.id = id;
  el.textContent = css;
  document.head.appendChild(el);
}

export function cx() {
  return Array.prototype.slice.call(arguments).filter(Boolean).join(" ");
}
