import { createContext, useContext, useEffect, useState, useSyncExternalStore } from "react";
import { load, subscribe, type Progress } from "./storage";
import type { InfoPage } from "../components/SitePages";

const INFO_PAGES = ["contact", "terms", "privacy", "refunds"];

export function useProgress(): Progress {
  return useSyncExternalStore(subscribe, load);
}

/** The course a lesson, question or visual belongs to. */
export const CourseContext = createContext<string>("");
export const useCourseId = () => useContext(CourseContext);

export type Route =
  /** Home, showing one curriculum's courses at one level (defaults chosen by Home). */
  | { name: "home"; curriculum?: string; level?: string }
  | { name: "course"; course: string }
  | { name: "chapter"; course: string; id: string }
  | { name: "test"; course: string; id: string }
  | { name: "practice"; course: string; id: string }
  /** Timed MCQ paper: `scope` is a chapter id, or "unit-<n>" for a whole syllabus unit. */
  | { name: "mcq"; course: string; scope: string }
  | { name: "unit-test"; course: string; unit: number }
  | { name: "topic"; course: string; id: string }
  | { name: "notes"; course: string; id?: string }
  | { name: "stats"; course: string }
  | { name: "review" }
  | { name: "settings" }
  | { name: "info"; page: InfoPage };

function parse(hash: string): Route {
  const [, a, b, c, d, e] = hash.replace(/^#/, "").split("/");
  if (a === "c" && b) {
    if (c === "chapter" && d && e === "test") return { name: "test", course: b, id: d };
    if (c === "chapter" && d && e === "practice") return { name: "practice", course: b, id: d };
    if (c === "mcq" && d) return { name: "mcq", course: b, scope: d };
    if (c === "unit-test" && d && /^\d+$/.test(d)) return { name: "unit-test", course: b, unit: Number(d) };
    if (c === "chapter" && d) return { name: "chapter", course: b, id: d };
    if (c === "topic" && d) return { name: "topic", course: b, id: d };
    if (c === "notes") return { name: "notes", course: b, id: d || undefined };
    if (c === "how-am-i-doing") return { name: "stats", course: b };
    return { name: "course", course: b };
  }
  if (a === "review") return { name: "review" };
  if (a === "settings") return { name: "settings" };
  if (INFO_PAGES.includes(a)) return { name: "info", page: a as InfoPage };
  // NCERT keeps its original links (#/class/11); other curricula use #/l/<curriculum>/<level>.
  if (a === "class" && b) return { name: "home", curriculum: "ncert", level: b };
  if (a === "l" && b) return { name: "home", curriculum: b, level: c || undefined };
  return { name: "home" };
}

export function useRoute(): Route {
  const [route, setRoute] = useState(() => parse(location.hash));
  useEffect(() => {
    const onChange = () => {
      const next = parse(location.hash);
      // Switching class on the home page keeps the scroll position.
      setRoute((prev) => {
        if (!(prev.name === "home" && next.name === "home")) window.scrollTo(0, 0);
        return next;
      });
    };
    window.addEventListener("hashchange", onChange);
    return () => window.removeEventListener("hashchange", onChange);
  }, []);
  return route;
}

export const href = {
  home: "#/",
  level: (curriculum: string, level?: string) =>
    curriculum === "ncert" && level ? `#/class/${level}` : `#/l/${curriculum}${level ? `/${level}` : ""}`,
  course: (course: string) => `#/c/${course}`,
  chapter: (course: string, id: string) => `#/c/${course}/chapter/${id}`,
  test: (course: string, id: string) => `#/c/${course}/chapter/${id}/test`,
  practice: (course: string, id: string) => `#/c/${course}/chapter/${id}/practice`,
  mcq: (course: string, scope: string) => `#/c/${course}/mcq/${scope}`,
  unitTest: (course: string, unit: number) => `#/c/${course}/unit-test/${unit}`,
  topic: (course: string, id: string) => `#/c/${course}/topic/${id}`,
  notes: (course: string, id?: string) => (id ? `#/c/${course}/notes/${id}` : `#/c/${course}/notes`),
  stats: (course: string) => `#/c/${course}/how-am-i-doing`,
  review: "#/review",
  settings: "#/settings",
  info: (page: InfoPage) => `#/${page}`,
};
