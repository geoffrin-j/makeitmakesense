import { chaptersOf, findChapter, findTopic, useTopic } from "./content";
import { McqPaper } from "./components/McqPaper";
import { UnitTest } from "./components/UnitTest";
import type { Form } from "./components/Practice";
import { unitNumbered } from "./components/Pages";
import { ChapterTest } from "./components/ChapterTest";
import { findCourse, type Course } from "./courses/registry";
import { CourseContext, href, useProgress, useRoute, type Route } from "./lib/hooks";
import { currentStreak, dueReviews, rememberPlace } from "./lib/storage";
import { useEffect } from "react";
import { site } from "./content/site";
import { TopicPlayer } from "./components/TopicPlayer";
import { ChapterPage, CoursePage, Home, NotesPage, ReviewPage, SettingsPage } from "./components/Pages";
import { StatsPage } from "./components/StatsPage";
import { ThemeToggle } from "./components/ThemeToggle";
import { Footer, InfoPageView, WordmarkText } from "./components/SitePages";

export default function App() {
  const route = useRoute();
  const p = useProgress();
  const due = dueReviews(p).length;
  const streak = currentStreak(p);

  const course = "course" in route ? findCourse(route.course) : undefined;
  const live = course?.status === "live" ? course : undefined;

  // Opening a course makes Home open on its curriculum and level next time.
  useEffect(() => {
    if (live) rememberPlace(live.curriculum, live.level);
  }, [live]);

  let page;
  if (("course" in route && route.course === "english-usage") || (route.name === "home" && route.curriculum === "english")) {
    page = <MovedPage />;
  } else if ("course" in route) {
    page = live ? (
      <CourseContext.Provider value={live.id}>{coursePage(route, live)}</CourseContext.Provider>
    ) : (
      <NotFound />
    );
  } else if (route.name === "review") {
    page = <ReviewPage key={location.hash} />;
  } else if (route.name === "settings") {
    page = <SettingsPage />;
  } else if (route.name === "info") {
    page = <InfoPageView page={route.page} />;
  } else {
    page = <Home curriculum={route.curriculum} level={route.level} />;
  }

  return (
    <div className={`shell${live ? ` subject-${live.subject}` : ""}${route.name === "home" ? " is-wide" : ""}`}>
      <nav className="topbar" aria-label="Main">
        <a className="wordmark" href={href.home}>
          <WordmarkText />
        </a>
        <div className="topbar-links">
          {streak > 0 && (
            <span className="streak" title={`${streak}-day streak`}>
              {streak} {streak === 1 ? "day" : "days"}
            </span>
          )}
          <a href={href.review} className={route.name === "review" ? "is-current" : ""}>
            Review{due > 0 && <span className="badge">{due}</span>}
          </a>
          <a href={href.settings} className={route.name === "settings" ? "is-current" : ""}>
            Progress
          </a>
          <ThemeToggle />
        </div>
      </nav>
      {page}
      {route.name !== "topic" && <Footer />}
    </div>
  );
}

function coursePage(route: Extract<Route, { course: string }>, course: Course) {
  switch (route.name) {
    case "topic":
      return findTopic(course.id, route.id) ? (
        <TopicRoute key={route.id} course={course} id={route.id} />
      ) : (
        <NotFound />
      );
    case "chapter": {
      const chapter = findChapter(course.id, route.id);
      return chapter ? <ChapterPage course={course} chapter={chapter} /> : <NotFound />;
    }
    case "test": {
      const chapter = findChapter(course.id, route.id);
      return chapter && chapter.topics.length > 0 ? <ChapterTest key={route.id} course={course} chapter={chapter} /> : <NotFound />;
    }
    case "practice": {
      const chapter = findChapter(course.id, route.id);
      return chapter ? <ChapterPage key={`${route.id}/practice`} course={course} chapter={chapter} focusPractice /> : <NotFound />;
    }
    case "unit-test": {
      const cfg = course.byUnit?.[route.unit]?.unitTest ?? course.unitTest;
      const unit = unitNumbered(chaptersOf(course.id), route.unit);
      if (!cfg || !unit) return <NotFound />;
      return (
        <UnitTest
          key={route.unit}
          course={course}
          chapters={unit.chapters}
          testKey={`unit-${route.unit}`}
          title={`${unit.name}: unit test`}
          blueprint={cfg.blueprint as Form[]}
          minutesPerMark={cfg.minutesPerMark}
          paperName={cfg.paper}
          back={{ href: href.course(course.id), label: "Chapters" }}
        />
      );
    }
    case "mcq": {
      const cfg = course.mcqPaper;
      if (!cfg) return <NotFound />;
      if (route.scope.startsWith("unit-")) {
        const unit = unitNumbered(chaptersOf(course.id), Number(route.scope.slice(5)));
        if (!unit) return <NotFound />;
        return (
          <McqPaper
            key={route.scope}
            course={course}
            chapters={unit.chapters}
            title={`${unit.name}: multiple-choice paper`}
            count={cfg.questions}
            minutes={cfg.minutes}
            back={{ href: href.course(course.id), label: "Chapters" }}
          />
        );
      }
      const chapter = findChapter(course.id, route.scope);
      if (!chapter || chapter.practice === 0) return <NotFound />;
      return (
        <McqPaper
          key={route.scope}
          course={course}
          chapters={[chapter]}
          title={`${chapter.number} ${chapter.title}: timed MCQ`}
          count={cfg.chapterQuestions}
          minutes={(cfg.minutes * cfg.chapterQuestions) / cfg.questions}
          back={{ href: href.chapter(course.id, chapter.id), label: `${chapter.number}. ${chapter.title}` }}
        />
      );
    }
    case "stats":
      return <StatsPage course={course} />;
    case "notes":
      return course.hasNotes ? <NotesPage key={route.id ?? "all"} course={course} focus={route.id} /> : <NotFound />;
    default:
      return <CoursePage course={course} />;
  }
}

/** Downloads the topic (or reads it from cache), then plays it. */
function TopicRoute({ course, id }: { course: Course; id: string }) {
  const found = findTopic(course.id, id)!;
  const state = useTopic(course.id, id);
  if (state.status === "ready") {
    return <TopicPlayer found={{ topic: state.value, chapter: found.chapter }} />;
  }
  return (
    <main className="narrow">
      <h1 className="page-title">{found.topic.title}</h1>
      {state.status === "loading" ? (
        <p className="muted" role="status">
          Loading the topic…
        </p>
      ) : (
        <>
          <p className="muted" role="alert">
            Couldn't download this topic. Check your connection; it will retry when you're back
            online.
          </p>
          <button className="btn" onClick={() => location.reload()}>
            Try again
          </button>
        </>
      )}
    </main>
  );
}

function NotFound() {
  return (
    <main className="narrow">
      <h1 className="page-title">This page doesn't exist</h1>
      <p className="muted">The link may be old, or the course hasn't been written yet.</p>
      <a className="btn" href={href.home}>
        Back to home
      </a>
    </main>
  );
}

/** Links to the old English section: the English lessons are on the sister site (site.englishSite). */
function MovedPage() {
  const { name, url } = site.englishSite;
  return (
    <main className="narrow info-page">
      <h1 className="page-title">English lessons are on {name}</h1>
      <p>
        Practical English for daily life and work is on our free sister site, {name}, with a daily goal, badges and
        optional accounts: <a href={url}>{url.replace(/^https:\/\//, "")}</a>
      </p>
      <a className="btn btn-big" href={url}>
        Go to {name}
      </a>
    </main>
  );
}
