export type Theme = "system" | "light" | "dark";

const KEY = "mims:theme";

export function getTheme(): Theme {
  try {
    const t = localStorage.getItem(KEY);
    if (t === "light" || t === "dark") return t;
  } catch {
    /* ignore */
  }
  return "system";
}

export function applyTheme(t: Theme = getTheme()) {
  if (t === "system") document.documentElement.removeAttribute("data-theme");
  else document.documentElement.setAttribute("data-theme", t);
}

/** The theme actually showing: the saved choice, or the device setting. */
export function effectiveTheme(): "light" | "dark" {
  const t = getTheme();
  if (t !== "system") return t;
  return matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
}

export function setTheme(t: Theme) {
  try {
    if (t === "system") localStorage.removeItem(KEY);
    else localStorage.setItem(KEY, t);
  } catch {
    /* ignore */
  }
  applyTheme(t);
}

/* The site's look: "paper" (warm, serif headings) or "ink" (the original neutral look).
   Saved per device; ?look=paper or ?look=ink in the address switches it. */
export type Look = "paper" | "ink";
const LOOK_KEY = "mims:style";

export function getLook(): Look {
  try {
    const fromUrl = new URLSearchParams(location.search).get("look");
    if (fromUrl === "paper" || fromUrl === "ink") {
      localStorage.setItem(LOOK_KEY, fromUrl);
      return fromUrl;
    }
    const l = localStorage.getItem(LOOK_KEY);
    if (l === "paper" || l === "ink") return l;
  } catch {
    /* ignore */
  }
  return "paper";
}

export function applyLook(l: Look = getLook()) {
  document.documentElement.setAttribute("data-look", l);
}
