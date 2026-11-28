/**
 * All progress lives here. Components never touch localStorage directly,
 * so this file is the only thing to change when accounts are added.
 * Progress is kept per course, because topic ids can repeat across courses
 * (Physics and Chemistry both have "si-units").
 */
import { site } from "../content/site";

const KEY = "mims:v1";

/** Days until a missed question comes back, by review box. */
const INTERVALS = [1, 3, 7];

export interface ReviewItem {
  topicId: string;
  /** Index into INTERVALS. */
  box: number;
  /** yyyy-mm-dd */
  due: string;
}

export interface CourseProgress {
  completed: Record<string, string>;
  /** Where to resume a topic that was started but not finished. */
  inProgress: Record<string, number>;
  lastTopicId?: string;
  review: Record<string, ReviewItem>;
  explanations: Record<string, string>;
  /** Self-check stats: for each question, first and latest result (1 right, 0 wrong) and tries. */
  answers?: Record<string, { first: 0 | 1; last: 0 | 1; n: number }>;
  /** Share of key points covered (0–1) in the latest check of each written answer. */
  written?: Record<string, number>;
  /** Review questions answered right three times and retired. */
  mastered?: number;
  /** Timed unit tests taken, by test key (e.g. "unit-1"), oldest first. */
  tests?: Record<string, TestAttempt[]>;
}

/** One timed unit test: when, the tier, the score and the time used. */
export interface TestAttempt {
  date: string;
  tier: "core" | "extended";
  got: number;
  max: number;
  seconds: number;
}

export interface Progress {
  courses: Record<string, CourseProgress>;
  streak: { count: number; lastDay?: string };
  /** The course the student opened most recently. */
  lastCourseId?: string;
  /** The curriculum and level last browsed (a course opened, or picked on the home page),
      so Home opens there even before anything is answered. */
  lastPlace?: { curriculum: string; level?: string };
  /** Days (yyyy-mm-dd) the student answered or finished something; last 60 kept. */
  activeDays?: string[];
}

const emptyCourse = (): CourseProgress => ({
  completed: {},
  inProgress: {},
  review: {},
  explanations: {},
});

const empty = (): Progress => ({ courses: {}, streak: { count: 0 } });

const EMPTY_COURSE: CourseProgress = Object.freeze(emptyCourse()) as CourseProgress;

export function today(offsetDays = 0): string {
  const d = new Date();
  d.setDate(d.getDate() + offsetDays);
  const m = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${d.getFullYear()}-${m}-${day}`;
}

let cache: Progress | null = null;
const listeners = new Set<() => void>();

export function load(): Progress {
  if (cache) return cache;
  try {
    const raw = localStorage.getItem(KEY);
    cache = raw ? { ...empty(), ...JSON.parse(raw) } : empty();
  } catch {
    cache = empty();
  }
  return cache!;
}

function save(next: Progress) {
  cache = next;
  try {
    localStorage.setItem(KEY, JSON.stringify(next));
  } catch {
    // Storage full or blocked (private mode): progress lasts for this session only.
  }
  listeners.forEach((fn) => fn());
}

export function subscribe(fn: () => void): () => void {
  listeners.add(fn);
  return () => listeners.delete(fn);
}

/** A course's progress (read-only). Courses never opened read as empty. */
export function courseProgress(p: Progress, courseId: string): CourseProgress {
  return p.courses[courseId] ?? EMPTY_COURSE;
}

function update(fn: (p: Progress) => Progress) {
  save(fn(structuredClone(load())));
}

/** Changes one course's progress, creating it on first use. */
function updateCourse(courseId: string, fn: (c: CourseProgress, p: Progress) => Progress | void) {
  update((p) => {
    p.courses[courseId] = { ...emptyCourse(), ...p.courses[courseId] };
    p.lastCourseId = courseId;
    return fn(p.courses[courseId], p) ?? p;
  });
}

/** Remembers the curriculum and level being browsed (saved only when it changes). */
export function rememberPlace(curriculum: string, level?: string) {
  const cur = load().lastPlace;
  if (cur?.curriculum === curriculum && cur?.level === level) return;
  update((p) => ({ ...p, lastPlace: { curriculum, level } }));
}

/** Current streak, counting a streak as broken if yesterday was missed. */
export function currentStreak(p: Progress = load()): number {
  const { lastDay, count } = p.streak;
  if (lastDay === today() || lastDay === today(-1)) return count;
  return 0;
}

function touchStreak(p: Progress): Progress {
  const t = today();
  const days = p.activeDays ?? [];
  if (days[days.length - 1] !== t) p = { ...p, activeDays: [...days, t].slice(-60) };
  if (p.streak.lastDay === t) return p;
  const count = p.streak.lastDay === today(-1) ? p.streak.count + 1 : 1;
  return { ...p, streak: { count, lastDay: t } };
}

/** Record an answer. Wrong answers enter the review queue; right ones move it along. */
export function recordAnswer(courseId: string, questionId: string, topicId: string, correct: boolean) {
  updateCourse(courseId, (c, p) => {
    const r = correct ? 1 : 0;
    const prev = c.answers?.[questionId];
    c.answers = { ...c.answers, [questionId]: { first: prev ? prev.first : r, last: r, n: (prev?.n ?? 0) + 1 } };
    const existing = c.review[questionId];
    if (!correct) {
      c.review[questionId] = { topicId, box: 0, due: today(INTERVALS[0]) };
    } else if (existing) {
      const box = existing.box + 1;
      if (box >= INTERVALS.length) {
        delete c.review[questionId];
        c.mastered = (c.mastered ?? 0) + 1;
      }
      else c.review[questionId] = { ...existing, box, due: today(INTERVALS[box]) };
    }
    return touchStreak(p);
  });
}

/** Remember how complete a written answer was (share of key points covered, 0–1). */
export function recordWritten(courseId: string, questionId: string, share: number) {
  updateCourse(courseId, (c, p) => {
    c.written = { ...c.written, [questionId]: Math.max(0, Math.min(1, share)) };
    return touchStreak(p);
  });
}

/** Save a finished unit test (kept for before / after comparisons). */
export function recordTest(courseId: string, key: string, attempt: TestAttempt) {
  updateCourse(courseId, (c, p) => {
    c.tests = { ...c.tests, [key]: [...(c.tests?.[key] ?? []), attempt].slice(-50) };
    return touchStreak(p);
  });
}

export function saveExplanation(courseId: string, id: string, text: string) {
  updateCourse(courseId, (c, p) => {
    c.explanations[id] = text;
    return touchStreak(p);
  });
}

export function saveTopicPosition(courseId: string, topicId: string, screenIndex: number) {
  updateCourse(courseId, (c) => {
    c.inProgress[topicId] = screenIndex;
    c.lastTopicId = topicId;
  });
}

export function completeTopic(courseId: string, topicId: string) {
  updateCourse(courseId, (c, p) => {
    c.completed[topicId] = today();
    delete c.inProgress[topicId];
    c.lastTopicId = topicId;
    return touchStreak(p);
  });
}

export interface DueQuestion {
  courseId: string;
  questionId: string;
}

/** Questions due today, across every course or just one. */
export function dueReviews(p: Progress = load(), courseId?: string): DueQuestion[] {
  const t = today();
  return Object.entries(p.courses)
    .filter(([id]) => !courseId || id === courseId)
    .flatMap(([id, c]) =>
      Object.entries(c.review)
        .filter(([, item]) => item.due <= t)
        .map(([questionId]) => ({ courseId: id, questionId })),
    );
}

export function exportProgress(): string {
  return JSON.stringify(load(), null, 2);
}

export function importProgress(json: string) {
  const parsed = JSON.parse(json);
  if (typeof parsed !== "object" || !parsed || typeof parsed.courses !== "object") {
    throw new Error(`This file isn't a ${site.name} progress file.`);
  }
  save({ ...empty(), ...parsed });
}

export function resetProgress() {
  save(empty());
}
