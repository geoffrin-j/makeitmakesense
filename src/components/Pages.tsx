import { useEffect, useRef, useState } from "react";
import {
  chaptersOf,
  findTopic,
  loadTopic,
  questionsOf,
  topicIdOf,
  topicsOf,
  useTopic,
  type ChapterMeta,
  type TopicMeta,
} from "../content";
import type { CheatSheetScreen, Question } from "../content/schema";
import { activeCurricula, activeLevels, courseName, courses, curriculumOf, findCourse, type Course } from "../courses/registry";
import { CourseContext, href, useCourseId, useProgress } from "../lib/hooks";
import {
  courseProgress,
  currentStreak,
  dueReviews,
  exportProgress,
  importProgress,
  rememberPlace,
  resetProgress,
  type Progress,
} from "../lib/storage";
import { CheatSheet } from "./CheatSheet";
import { HomeArt } from "./HomeArt";
import { AnyQuestion } from "./AnyQuestion";
import { PracticeSection } from "./Practice";

/* ---------- Home: pick a curriculum (once there's more than one), a level, then a subject ---------- */

export function Home({ curriculum, level }: { curriculum?: string; level?: string }) {
  const p = useProgress();
  const curList = activeCurricula();
  // Default to where the student was last browsing, else the course they used last, else the first.
  const lastCourse = p.lastCourseId ? findCourse(p.lastCourseId) : undefined;
  const last = p.lastPlace ?? (lastCourse && { curriculum: lastCourse.curriculum, level: lastCourse.level });
  const cur = curList.find((c) => c.id === curriculum) ?? (last && curList.find((c) => c.id === last.curriculum)) ?? curList[0];
  const levels = activeLevels(cur);
  const lvl =
    levels.find((l) => l.id === level) ??
    (last?.curriculum === cur.id ? levels.find((l) => l.id === last.level) : undefined) ??
    // Otherwise the first level with a live course (Cambridge opens on IGCSE until Foundation English is live).
    levels.find((l) => courses.some((c) => c.curriculum === cur.id && c.level === l.id && c.status === "live")) ??
    levels[0];
  // Picking a curriculum or level here is remembered for the next visit.
  useEffect(() => {
    if (curriculum) rememberPlace(cur.id, lvl.id);
  }, [curriculum, cur.id, lvl.id]);
  const streak = currentStreak(p);
  const done = Object.values(p.courses).reduce((n, c) => n + Object.keys(c.completed).length, 0);
  const due = dueReviews(p).length;
  const resume = resumeOf(p);

  return (
    <main className="home">
      <section className="hero home-hero">
        <div className="home-hero-text">
          <p className="eyebrow">{curList.map((c) => (curList.length === 1 ? c.tagline : c.name)).join(" · ")}</p>
          <h1 className="hero-title">
            Physics and Chemistry that finally <span className="grad-text">make sense.</span>
          </h1>
          <p className="hero-sub">
            Short lessons, one question at a time. You guess first, then find out why.
          </p>
        </div>
        <HomeArt />
      </section>

      {resume && (
        <a className={`resume-card subject-${resume.course.subject}`} href={href.topic(resume.course.id, resume.topic.id)}>
          <span className="resume-label">Pick up where you left off · {courseName(resume.course)}</span>
          <span className="resume-title">{resume.topic.title}</span>
          <span className="btn">Continue</span>
        </a>
      )}

      <section className="course-picker" aria-labelledby="picker-h">
        {curList.length > 1 && (
          <nav className="seg seg-curriculum" aria-label="Curriculum">
            {curList.map((c) => (
              <a key={c.id} href={href.level(c.id)} aria-current={c.id === cur.id ? "page" : undefined}>
                {c.name}
              </a>
            ))}
          </nav>
        )}
        <div className="picker-head">
          <h2 id="picker-h" className="section-title">
            {levels.length > 1 ? `Choose your ${cur.levelNoun}` : "Choose a course"}
          </h2>
          {levels.length > 1 && (
            <nav className="seg" aria-label={cur.levelNoun === "class" ? "Class" : "Level"}>
              {levels.map((l) => (
                <a key={l.id} href={href.level(cur.id, l.id)} aria-current={l.id === lvl.id ? "page" : undefined}>
                  {l.label}
                </a>
              ))}
            </nav>
          )}
        </div>
        <div className="course-cards">
          {courses
            .filter((c) => c.curriculum === cur.id && c.level === lvl.id)
            .map((c) => (
              <CourseCard key={c.id} course={c} p={p} />
            ))}
        </div>
      </section>

      {(done > 0 || due > 0) && (
        <div className="stats">
          <Stat num={streak} label="Day streak" />
          <Stat num={done} label={done === 1 ? "Topic done" : "Topics done"} />
          <Stat num={due} label="To review" href={due > 0 ? href.review : undefined} />
        </div>
      )}
    </main>
  );
}

/** The topic the student was last in the middle of: the most recent course first, then any other. */
function resumeOf(p: Progress): { course: Course; topic: TopicMeta } | undefined {
  const ids = Object.keys(p.courses).sort((a, b) => Number(b === p.lastCourseId) - Number(a === p.lastCourseId));
  for (const id of ids) {
    const course = findCourse(id);
    const cp = courseProgress(p, id);
    if (!course || !cp.lastTopicId || cp.inProgress[cp.lastTopicId] === undefined) continue;
    const found = findTopic(id, cp.lastTopicId);
    if (found) return { course, topic: found.topic };
  }
  return undefined;
}

function CourseCard({ course, p }: { course: Course; p: Progress }) {
  const cls = `course-card subject-${course.subject}`;
  if (course.status === "soon") {
    return (
      <div className={`${cls} is-soon`}>
        <h3 className="course-card-title">
          <i className="subject-dot" aria-hidden="true" />
          {course.title}
        </h3>
        <p className="course-card-meta">{course.span}</p>
        <span className="chip">Coming soon</span>
      </div>
    );
  }
  const chapters = chaptersOf(course.id).filter((c) => c.topics.length > 0);
  const topics = topicsOf(course.id);
  const done = topics.filter((t) => courseProgress(p, course.id).completed[t.id]).length;
  const started = done > 0 || Object.keys(courseProgress(p, course.id).inProgress).length > 0;
  // A course whose plan is published before its lessons: link to the plan.
  if (topics.length === 0) {
    return (
      <a className={cls} href={href.course(course.id)}>
        <h3 className="course-card-title">
          <i className="subject-dot" aria-hidden="true" />
          {course.title}
        </h3>
        <p className="course-card-meta">
          {chaptersOf(course.id).length} chapters planned
          <br />
          {course.span}
        </p>
        <span className="chip">Lessons coming soon</span>
        <div className="course-card-foot">
          <span className="course-card-done">See what it will cover</span>
          <span className="btn">See the plan</span>
        </div>
      </a>
    );
  }
  return (
    <a className={cls} href={href.course(course.id)}>
      <h3 className="course-card-title">
        <i className="subject-dot" aria-hidden="true" />
        {course.title}
      </h3>
      <p className="course-card-meta">
        {chapters.length} {chapters.length === 1 ? "chapter" : "chapters"} · {topics.length} {topics.length === 1 ? "topic" : "topics"}
        <br />
        {course.span}
      </p>
      <span className="chip">Free while in early access</span>
      {started && (
        <div className="progress" aria-hidden="true">
          <i style={{ width: `${(100 * done) / Math.max(1, topics.length)}%` }} />
        </div>
      )}
      <div className="course-card-foot">
        <span className="course-card-done">
          {started ? `${done} of ${topics.length} done` : "About 12 minutes a topic"}
        </span>
        <span className="btn">{started ? "Continue" : "Start"}</span>
      </div>
    </a>
  );
}

function Stat({ num, label, href: to }: { num: number; label: string; href?: string }) {
  const inner = (
    <>
      <span className="stat-label">{label}</span>
      <span className="stat-num">{num}</span>
    </>
  );
  return to ? (
    <a className="stat" href={to}>
      {inner}
    </a>
  ) : (
    <div className="stat">{inner}</div>
  );
}

/* ---------- One course ---------- */

export function CoursePage({ course }: { course: Course }) {
  const p = useProgress();
  const cp = courseProgress(p, course.id);
  const chapters = chaptersOf(course.id);
  const all = topicsOf(course.id);
  const done = all.filter((t) => cp.completed[t.id]).length;
  const due = dueReviews(p, course.id).length;

  const resumeId = cp.lastTopicId && cp.inProgress[cp.lastTopicId] !== undefined ? cp.lastTopicId : undefined;
  const resume = resumeId ? findTopic(course.id, resumeId) : undefined;
  const fresh = all.find((t) => !cp.completed[t.id]);

  return (
    <main className="home">
      <a className="back" href={href.level(course.curriculum, course.level)}>
        All courses
      </a>
      <section className="hero">
        <span className="pill">{courseName(course)}</span>
        {resume ? (
          <>
            <p className="hero-kicker">Pick up where you left off</p>
            <h1 className="hero-title">{resume.topic.title}</h1>
            <a className="btn btn-big" href={href.topic(course.id, resume.topic.id)}>
              Continue
            </a>
          </>
        ) : fresh ? (
          <>
            <h1 className="hero-title">
              {course.title}, <span className="grad-text">one conversation</span> at a time.
            </h1>
            <p className="hero-sub">
              Short topics, about 12 minutes each. You'll guess first, then find out why
              {course.hasNotes ? ", and finish with a cheat sheet for the exam." : "."}
            </p>
            <a className="btn btn-big" href={href.topic(course.id, fresh.id)}>
              Start: {fresh.title}
            </a>
          </>
        ) : all.length === 0 ? (
          <>
            <h1 className="hero-title">
              {course.title}: <span className="grad-text">the course plan</span>
            </h1>
            <p className="hero-sub">Lessons are being written. Here is everything the course will cover, unit by unit.</p>
          </>
        ) : (
          <>
            <h1 className="hero-title">You've finished everything so far.</h1>
            <p className="hero-sub">New topics are on the way. Review keeps what you've learnt fresh.</p>
          </>
        )}
      </section>

      {all.length > 0 && (
      <>
      <div className="stats">
        <Stat num={done} label={done === 1 ? "Topic done" : "Topics done"} />
        <Stat num={all.length - done} label="To go" />
        <Stat num={due} label="To review" href={due > 0 ? href.review : undefined} />
      </div>
      <a className="btn btn-quiet how-link" href={href.stats(course.id)}>
        How am I doing?
      </a>
      </>
      )}

      {course.paths && all.length > 0 && <LearningPaths course={course} chapters={chapters} completed={cp.completed} />}

      <section aria-labelledby="chapters-h">
        <div className="section-head">
          <p className="eyebrow">{curriculumOf(course).chapterOrder}</p>
          <h2 id="chapters-h" className="section-title">
            Chapters
          </h2>
          {course.hasNotes && all.length > 0 && (
            <a className="btn btn-quiet notes-link" href={href.notes(course.id)}>
              All notes
            </a>
          )}
        </div>
        {/* Syllabus units (Cambridge) head their chapters; NCERT chapters have no unit. */}
        {groupByUnit(chapters).map(({ unit, chapters: cs }) => (
          <div key={unit ?? "all"}>
            {unit && <h3 className="unit-heading">{unit}</h3>}
            {unit && course.mcqPaper && cs.some((c) => c.practice > 0) && (
              <a className="btn btn-quiet unit-paper" href={href.mcq(course.id, `unit-${unitsOf(chapters).find((u) => u.name === unit)!.n}`)}>
                Timed MCQ paper · {course.mcqPaper.questions} questions, {course.mcqPaper.minutes} min
              </a>
            )}
            {unit && course.unitTest && cs.some((c) => c.practice > 0) && (() => {
              const n = unitsOf(chapters).find((u) => u.name === unit)!.n;
              const cfg = course.byUnit?.[n]?.unitTest ?? course.unitTest;
              return (
                <a className="btn btn-quiet unit-paper" href={href.unitTest(course.id, n)}>
                  {cfg.link ??
                    (cfg.blueprint.includes("calculation")
                      ? `Timed unit test · theory paper, ${cfg.minutesPerMark > 1.2 ? "about an hour and a half" : "about an hour"}`
                      : "Timed unit test · every kind of question, about 45 minutes")}
                </a>
              );
            })()}
            <ol className="chapter-list">
              {cs.map((c) => (
                <ChapterRow key={c.id} c={c} completed={c.topics.filter((t) => cp.completed[t.id]).length} />
              ))}
            </ol>
          </div>
        ))}
      </section>
    </main>
  );
}

/** Suggested routes through the units: each card links to its units and to the next lesson on that route. */
function LearningPaths({ course, chapters, completed }: { course: Course; chapters: ChapterMeta[]; completed: Record<string, unknown> }) {
  const units = unitsOf(chapters);
  return (
    <section className="paths" aria-labelledby="paths-h">
      <div className="section-head">
        <h2 id="paths-h" className="section-title">
          Where to start
        </h2>
      </div>
      <div className="path-grid">
        {course.paths!.map((path) => {
          const us = path.units.map((n) => units.find((u) => u.n === n)).filter((u) => u !== undefined);
          const topics = us.flatMap((u) => u.chapters.flatMap((c) => c.topics));
          const next = topics.find((t) => !completed[t.id]);
          const started = topics.some((t) => completed[t.id]);
          return (
            <article key={path.title} className="path-card">
              <h3 className="path-title">{path.title}</h3>
              <p className="path-who">{path.who}</p>
              <ol className="path-units">
                {us.map((u) => {
                  const done = u.chapters.every((c) => c.topics.every((t) => completed[t.id]));
                  return (
                    <li key={u.n}>
                      <a className={`path-unit${done ? " is-done" : ""}`} href={href.chapter(course.id, u.chapters[0].id)}>
                        <span className="path-unit-n">{u.n}</span> {u.name.replace(/^Unit \d+ · /, "")}
                      </a>
                    </li>
                  );
                })}
              </ol>
              {next ? (
                <a className="btn btn-quiet path-go" href={href.topic(course.id, next.id)}>
                  {started ? "Continue" : "Start"}: {next.title}
                </a>
              ) : (
                <p className="path-done">Route complete</p>
              )}
            </article>
          );
        })}
      </div>
    </section>
  );
}

/** The course's syllabus units, in order. `n` is the unit's number in URLs (unit-1…): taken from a name like
 *  "Unit 0 · Start here", otherwise its position, so a unit added in front doesn't renumber saved tests. */
export function unitsOf(chapters: ChapterMeta[]): { name: string; n: number; chapters: ChapterMeta[] }[] {
  return groupByUnit(chapters)
    .flatMap((g) => (g.unit ? [{ name: g.unit, chapters: g.chapters }] : []))
    .map((u, i) => ({ ...u, n: Number(/^Unit (\d+)\b/.exec(u.name)?.[1] ?? i + 1) }));
}

/** The unit with this URL number. */
export function unitNumbered(chapters: ChapterMeta[], n: number) {
  return unitsOf(chapters).find((u) => u.n === n);
}

/** Consecutive chapters with the same unit, in order. */
function groupByUnit(chapters: ChapterMeta[]): { unit?: string; chapters: ChapterMeta[] }[] {
  const out: { unit?: string; chapters: ChapterMeta[] }[] = [];
  for (const c of chapters) {
    const last = out[out.length - 1];
    if (last && last.unit === c.unit) last.chapters.push(c);
    else out.push({ unit: c.unit, chapters: [c] });
  }
  return out;
}

function ChapterRow({ c, completed }: { c: ChapterMeta; completed: number }) {
  const courseId = useCourseId();
  const total = c.topics.length + (c.upcoming?.length ?? 0);
  const ready = c.topics.length > 0;
  const inner = (
    <>
      <span className="chapter-num">{c.number}</span>
      <span className="chapter-title">{c.title}</span>
      <span className="chapter-meta">
        {ready ? `${completed} of ${total} done` : c.upcoming?.length ? `Coming soon · ${c.upcoming.length} ${c.upcoming.length === 1 ? "lesson" : "lessons"} planned` : "Coming soon"}
      </span>
    </>
  );
  return (
    <li>
      {ready ? (
        <a className="chapter-row" href={href.chapter(courseId, c.id)}>
          {inner}
        </a>
      ) : c.upcoming?.length ? (
        // Not written yet: open it to see the planned lessons.
        <details className="chapter-plan">
          <summary className="chapter-row is-locked">{inner}</summary>
          <ul className="chapter-plan-list">
            {c.upcoming.map((t) => (
              <li key={t}>{t}</li>
            ))}
          </ul>
        </details>
      ) : (
        <div className="chapter-row is-locked">{inner}</div>
      )}
    </li>
  );
}

export function ChapterPage({ course, chapter, focusPractice }: { course: Course; chapter: ChapterMeta; focusPractice?: boolean }) {
  const cp = courseProgress(useProgress(), course.id);
  return (
    <main className="chapter-page">
      <a className="back" href={href.course(course.id)}>
        {courseName(course)}
      </a>
      <h1 className="page-title">
        <span className="chapter-num">{chapter.number}</span> {chapter.title}
      </h1>
      {chapter.topics.length > 0 && (
        <div className="chapter-actions">
          {course.hasNotes && (
            <a className="btn btn-quiet notes-link" href={href.notes(course.id, chapter.id)}>
              Chapter notes
            </a>
          )}
          <a className="btn btn-quiet notes-link" href={href.test(course.id, chapter.id)}>
            Chapter test
          </a>
          {course.mcqPaper && chapter.practice > 0 && (
            <a className="btn btn-quiet notes-link" href={href.mcq(course.id, chapter.id)}>
              Timed MCQ
            </a>
          )}
        </div>
      )}
      <ol className="topic-list">
        {chapter.topics.map((t) => {
          const status = cp.completed[t.id]
            ? "Done"
            : cp.inProgress[t.id] !== undefined
              ? "In progress"
              : `${t.minutes} min`;
          return (
            <li key={t.id}>
              <a className="topic-row" href={href.topic(course.id, t.id)}>
                <span className="topic-title">{t.title}</span>
                <span className="topic-summary">{t.summary}</span>
                <span className={`topic-status ${cp.completed[t.id] ? "is-done" : ""}`}>{status}</span>
              </a>
            </li>
          );
        })}
        {chapter.upcoming?.map((title) => (
          <li key={title}>
            <div className="topic-row is-locked">
              <span className="topic-title">{title}</span>
              <span className="topic-status">Coming soon</span>
            </div>
          </li>
        ))}
      </ol>
      {chapter.practice > 0 && <PracticeSection course={course} chapter={chapter} focus={focusPractice} />}
    </main>
  );
}


/* ---------- Review, across every course ---------- */

interface ReviewItem {
  question: Question;
  course: Course;
  topicId: string;
  topicTitle: string;
}

export function ReviewPage() {
  const p = useProgress();
  // Freeze the list when the page opens, so answered questions don't vanish mid-review.
  const [due] = useState(() =>
    dueReviews(p).filter((d) => findCourse(d.courseId) && findTopic(d.courseId, topicIdOf(d.questionId))),
  );
  const [items, setItems] = useState<ReviewItem[] | "error" | undefined>(due.length ? undefined : []);
  const [pos, setPos] = useState(0);
  const [answered, setAnswered] = useState(false);

  // Download (or read from cache) only the topics that have questions due.
  useEffect(() => {
    if (due.length === 0) return;
    let live = true;
    const keys = [...new Set(due.map((d) => `${d.courseId}/${topicIdOf(d.questionId)}`))];
    Promise.all(
      keys.map((k) => {
        const [courseId, topicId] = k.split("/");
        return loadTopic(courseId, topicId).then((topic) => ({ courseId, topic }));
      }),
    ).then(
      (loaded) => {
        const byId = new Map<string, ReviewItem>();
        for (const { courseId, topic } of loaded) {
          const course = findCourse(courseId)!;
          for (const q of questionsOf(topic)) {
            byId.set(`${courseId}/${q.id}`, { question: q, course, topicId: topic.id, topicTitle: topic.title });
          }
        }
        if (live) setItems(due.flatMap((d) => byId.get(`${d.courseId}/${d.questionId}`) ?? []));
      },
      () => live && setItems("error"),
    );
    return () => {
      live = false;
    };
  }, [due]);

  if (items === undefined || items === "error") {
    return (
      <main className="narrow">
        <h1 className="page-title">Review</h1>
        {items === "error" ? (
          <p className="muted" role="alert">
            Couldn't download today's questions. Check your connection and try again.
          </p>
        ) : (
          <p className="muted" role="status">
            Loading today's questions…
          </p>
        )}
      </main>
    );
  }

  if (items.length === 0 || pos >= items.length) {
    const empty = items.length === 0;
    return (
      <main className="narrow">
        <h1 className="page-title">{empty ? "Nothing to review today" : "Review done"}</h1>
        <p className="muted">
          {empty
            ? "Questions you miss come back here after 1 day, then 3, then 7. Get one right three times and it's gone for good."
            : "That's everything due today."}
        </p>
        <a className="btn" href={href.home}>
          Back to home
        </a>
      </main>
    );
  }

  const { question, course, topicId, topicTitle } = items[pos];

  return (
    <main className={`narrow subject-${course.subject}`}>
      <p className="back">
        Review: {pos + 1} of {items.length} ({courseName(course)}, {topicTitle})
      </p>
      <CourseContext.Provider value={course.id}>
        <div key={`${course.id}/${question.id}`}>
          <AnyQuestion q={question} topicId={topicId} onDone={() => setAnswered(true)} />
        </div>
      </CourseContext.Provider>
      <div className="continue-bar">
        <button
          className="btn btn-big"
          disabled={!answered}
          onClick={() => {
            setPos(pos + 1);
            setAnswered(false);
          }}
        >
          {answered ? "Next question" : "Answer to continue"}
        </button>
      </div>
    </main>
  );
}

/* ---------- Progress ---------- */

export function SettingsPage() {
  const fileRef = useRef<HTMLInputElement>(null);
  const [message, setMessage] = useState("");
  const [confirming, setConfirming] = useState(false);

  function download() {
    const blob = new Blob([exportProgress()], { type: "application/json" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = "make-it-make-sense-progress.json";
    a.click();
    URL.revokeObjectURL(a.href);
    setMessage("Progress file downloaded.");
  }

  async function upload(file: File) {
    try {
      importProgress(await file.text());
      setMessage("Progress loaded.");
    } catch (e) {
      setMessage(e instanceof Error ? e.message : "That file couldn't be read.");
    }
  }

  return (
    <main className="narrow settings">
      <h1 className="page-title">Your progress</h1>

      <section>
        <h2>Move to another device</h2>
        <p className="muted">
          Progress for every course is saved in this browser only. Download it here, then load
          it on your other phone or laptop.
        </p>
        <div className="row">
          <button className="btn" onClick={download}>
            Download progress
          </button>
          <button className="btn btn-quiet" onClick={() => fileRef.current?.click()}>
            Load progress file
          </button>
          <input
            ref={fileRef}
            type="file"
            accept="application/json,.json"
            hidden
            onChange={(e) => e.target.files?.[0] && upload(e.target.files[0])}
          />
        </div>
        {message && (
          <p className="muted" role="status">
            {message}
          </p>
        )}
      </section>

      <section>
        <h2>Start over</h2>
        <p className="muted">Clears your streak, finished topics and review questions in every course.</p>
        {confirming ? (
          <div className="row">
            <button
              className="btn btn-danger"
              onClick={() => {
                resetProgress();
                setConfirming(false);
                setMessage("Progress cleared.");
              }}
            >
              Yes, clear everything
            </button>
            <button className="btn btn-quiet" onClick={() => setConfirming(false)}>
              Keep my progress
            </button>
          </div>
        ) : (
          <button className="btn btn-danger" onClick={() => setConfirming(true)}>
            Clear all progress
          </button>
        )}
      </section>
    </main>
  );
}

/* ---------- Notes (courses whose topics end in a cheat sheet) ---------- */

export function NotesPage({ course, focus }: { course: Course; focus?: string }) {
  const chapters = chaptersOf(course.id);
  const focusTopic = focus ? findTopic(course.id, focus) : undefined;
  const focusChapter = focusTopic?.chapter ?? chapters.find((c) => c.id === focus);
  const shown = (focusChapter ? [focusChapter] : chapters).filter((c) => c.topics.length > 0);

  return (
    <main className="notes-page">
      <a className="back" href={focusChapter ? href.notes(course.id) : href.course(course.id)}>
        {focusChapter ? "All notes" : courseName(course)}
      </a>
      <h1 className="page-title">{focusChapter ? `${focusChapter.title} notes` : `${course.title} notes`}</h1>
      <p className="muted notes-intro">
        Cheat sheets from the end of each topic: definitions, formulas and exam tips. Open one to
        revise.
      </p>
      {shown.map((c) => (
        <section key={c.id} className="notes-chapter" aria-labelledby={`notes-${c.id}`}>
          <h2 id={`notes-${c.id}`} className="notes-chapter-title">
            <span className="chapter-num">{c.number}</span> {c.title}
          </h2>
          {c.topics.map((t) => (
            <NotesTopic key={t.id} t={t} initiallyOpen={focusTopic?.topic.id === t.id} />
          ))}
        </section>
      ))}
      {shown.length === 0 && <p className="muted">Notes appear here as topics are written.</p>}
    </main>
  );
}

/** One topic on the Notes page. Its cheat sheet downloads only when opened. */
function NotesTopic({ t, initiallyOpen }: { t: TopicMeta; initiallyOpen: boolean }) {
  const courseId = useCourseId();
  const [open, setOpen] = useState(initiallyOpen);
  return (
    <details className="notes-topic" open={initiallyOpen} onToggle={(e) => setOpen(e.currentTarget.open)}>
      <summary>
        <span className="notes-topic-title">{t.title}</span>
        <span className="notes-topic-meta">{t.summary}</span>
      </summary>
      {open && <NotesSheet id={t.id} />}
      <a className="btn-text" href={href.topic(courseId, t.id)}>
        Go through the topic
      </a>
    </details>
  );
}

function NotesSheet({ id }: { id: string }) {
  const state = useTopic(useCourseId(), id);
  if (state.status === "loading") return <p className="muted" role="status">Loading…</p>;
  if (state.status === "error") {
    return (
      <p className="muted" role="alert">
        Couldn't download these notes. Check your connection.
      </p>
    );
  }
  const sheet = state.value.screens.find((s): s is CheatSheetScreen => s.type === "cheatsheet");
  return sheet ? <CheatSheet sheet={sheet} /> : null;
}
