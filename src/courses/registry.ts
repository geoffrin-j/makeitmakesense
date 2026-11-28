/**
 * Every course on the site, live or coming soon. A live course has a folder
 * next to this file (catalog.ts, chapters/, visuals.tsx, schema.ts).
 *
 * Courses belong to a curriculum (NCERT, later Cambridge) and a level within it
 * (Class 11, IGCSE, AS Level…). A curriculum appears on the site only once it has
 * at least one course, so a new one can be prepared here before launch.
 */
export type Subject = "physics" | "chemistry" | "computer-science" | "english" | "biology" | "mathematics" | "reasoning";

export interface Level {
  /** URL id, e.g. "11" or "igcse". */
  id: string;
  /** Shown before the subject, e.g. "Class 11" → "Class 11 Physics". */
  label: string;
}

export interface Curriculum {
  id: "ncert" | "cambridge" | "skills";
  /** Short name, e.g. "NCERT". */
  name: string;
  /** What the site offers for this curriculum, e.g. "Class 11 and 12 Physics and Chemistry". */
  offering: string;
  /** Home page eyebrow, e.g. "NCERT · Class 11 & 12". */
  tagline: string;
  /** "class" or "level", for "Choose your class". */
  levelNoun: string;
  levels: Level[];
  /** Heading over a course's chapter list. */
  chapterOrder: string;
  /** Who the AI is talking to, e.g. "students aged 15–17 in India". */
  audience: string;
  /** The syllabus the AI must stay within, e.g. "NCERT syllabus". */
  syllabus: string;
  /** Where everyday examples should come from. */
  examples: string;
  /** Trademark or "not endorsed" line shown in the footer while the curriculum has courses. */
  notice?: string;
  /** False for a section that isn't a school syllabus (the old English section), so the site doesn't call it one. */
  followsSyllabus?: boolean;
}

export const curricula: Curriculum[] = [
  {
    id: "ncert",
    name: "NCERT",
    offering: "Class 11 and 12 Physics and Chemistry",
    tagline: "NCERT · Class 11 & 12",
    levelNoun: "class",
    levels: [
      { id: "11", label: "Class 11" },
      { id: "12", label: "Class 12" },
    ],
    chapterOrder: "NCERT order",
    audience: "students aged 15–17 in India",
    syllabus: "NCERT syllabus",
    examples: "Indian daily life (trains, cricket, cooking, scooters, monsoon rain)",
  },
  {
    // Prepared for later; hidden until it has a course. Check naming and
    // trademark wording before launch.
    id: "cambridge",
    name: "Cambridge",
    // Say only what is live; widen when AS / A Level or more IGCSE subjects arrive.
    offering: "IGCSE Physics, Chemistry and Computer Science, plus English from Foundation to IGCSE",
    tagline: "Cambridge · IGCSE",
    levelNoun: "level",
    // English runs from Foundation (Primary skills for older learners) through Lower Secondary to IGCSE.
    levels: [
      { id: "foundation", label: "Foundation" },
      { id: "lower-secondary", label: "Lower Secondary" },
      { id: "igcse", label: "IGCSE" },
      { id: "as", label: "AS Level" },
      { id: "a", label: "A Level" },
    ],
    chapterOrder: "Syllabus order",
    audience: "students aged 14–18 around the world",
    syllabus: "Cambridge syllabus",
    examples: "everyday life anywhere in the world (sport, cooking, transport, phones, weather)",
    // REVIEW: check the wording Cambridge University Press & Assessment asks third parties to use.
    notice:
      "Cambridge IGCSE is a trademark of Cambridge University Press & Assessment, which has not reviewed or endorsed this site.",
  },
  {
    // Skills for every learner, whatever their syllabus (docs/reasoning-lab.md).
    id: "skills",
    name: "Skills",
    offering: "The Reasoning Lab, thinking skills for any exam",
    tagline: "Skills · for every learner",
    levelNoun: "stage",
    levels: [{ id: "all", label: "" }],
    chapterOrder: "Phase order: pass each checkpoint before the next",
    audience: "learners aged 13 and up, from any school system, building the reasoning, speed and self-checking that science and aptitude exams reward",
    syllabus: "the skills taught in this phase of The Reasoning Lab (no syllabus)",
    examples: "everyday life anywhere (shopping, travel, sport, cooking, money)",
    followsSyllabus: false,
  },
];

export interface Course {
  /** Folder name and URL id, e.g. "physics-11". */
  id: string;
  curriculum: Curriculum["id"];
  /** A level id from the curriculum, e.g. "11". */
  level: string;
  subject: Subject;
  title: string;
  /** Where the course starts and ends, for the course card. */
  span: string;
  status: "live" | "soon";
  /** Topics end with a cheat sheet, so the course has a Notes page. */
  hasNotes: boolean;
  /** The subject's answer checker, who reviews written answers. */
  buddy: Buddy;
  /** Who the AI is talking to, when it differs from the curriculum's audience (e.g. a foundation course). */
  audience?: string;
  /** Difficulty mix of the subject's paper design (easy, average, difficult), used by chapter tests. */
  paperLevels?: [number, number, number];
  /** Names shown for the three difficulty levels; default "Easy", "Average", "Difficult". */
  levelNames?: [string, string, string];
  /**
   * Question forms of one chapter test, in paper order (see `Form` in components/Practice.tsx).
   * Default: the NCERT 27-mark paper (4 MCQ, 2 assertion–reason, 3 × 2, 2 × 3, case study, 5).
   */
  paperBlueprint?: string[];
  /**
   * Timed multiple-choice papers (Cambridge Paper 1/2): a full paper per unit (`questions` in
   * `minutes`) and a shorter timed quiz per chapter (`chapterQuestions`, same time per question).
   */
  mcqPaper?: { questions: number; minutes: number; chapterQuestions: number };
  /**
   * Timed theory paper per unit (Cambridge Paper 3/4): question forms in paper order, timed at
   * `minutesPerMark` (the real paper's pace).
   */
  unitTest?: UnitTestConfig;
  /**
   * Units whose papers differ from the course's defaults (keyed by unit number), e.g. IGCSE Computer
   * Science Unit 2 is Paper 2 (algorithms, trace tables, logic) while Unit 1 is Paper 1.
   */
  byUnit?: Record<number, { paperBlueprint?: string[]; unitTest?: UnitTestConfig }>;
  /** Suggested routes through the units ("Where to start" on the course page), by unit number. */
  paths?: { title: string; who: string; units: number[] }[];
}

export interface UnitTestConfig {
  blueprint: string[];
  minutesPerMark: number;
  /** Which real paper it is like, e.g. "Paper 1 (Computer Systems)". Default: Paper 4 (Extended) or Paper 3 (Core). */
  paper?: string;
  /** The course page's link text, e.g. "Timed Question 1 · Text A and its questions, about 45 minutes". */
  link?: string;
}

export interface Buddy {
  name: string;
  /** Button that starts the check, e.g. "Let's Torque". */
  cta: string;
  /** One line under the button. */
  tagline: string;
}

const torque: Buddy = {
  name: "Torque",
  cta: "Let's Torque",
  tagline: "Torque checks your answer and tells you what's missing",
};
const byte: Buddy = {
  name: "Byte",
  cta: "Let's Byte",
  tagline: "Byte checks your answer and tells you what's missing",
};
const quill: Buddy = {
  name: "Quill",
  cta: "Let's Quill",
  tagline: "Quill reads your answer and tells you what's missing",
};
const spark: Buddy = {
  name: "Spark",
  cta: "Let's Spark",
  tagline: "Spark reads your reasoning and tells you what's missing",
};
const bond: Buddy = {
  name: "Bond",
  cta: "Let's Bond",
  tagline: "Bond checks your answer and tells you what's missing",
};

export const courses: Course[] = [
  {
    id: "physics-11",
    curriculum: "ncert",
    level: "11",
    subject: "physics",
    title: "Physics",
    span: "Units and Measurement to Waves",
    status: "live",
    hasNotes: true,
    buddy: torque,
    paperLevels: [0.15, 0.7, 0.15],
  },
  {
    id: "chemistry-11",
    curriculum: "ncert",
    level: "11",
    subject: "chemistry",
    title: "Chemistry",
    span: "Some Basic Concepts to Hydrocarbons",
    status: "live",
    hasNotes: true,
    buddy: bond,
    paperLevels: [0.18, 0.64, 0.18],
  },
  {
    id: "igcse-physics",
    curriculum: "cambridge",
    level: "igcse",
    subject: "physics",
    title: "Physics",
    span: "Motion and forces to Space physics",
    status: "live",
    hasNotes: true,
    buddy: torque,
    // Cambridge publishes no difficulty mix; the papers span grades A* to G, so a broad spread.
    paperLevels: [0.3, 0.4, 0.3],
    levelNames: ["Easy", "Medium", "Difficult"],
    // A short theory-style paper: 5 MCQ, then definition, short answer, 2 calculations, descriptive,
    // practical, a graph or diagram question and one structured question (about 30 marks).
    paperBlueprint: ["mcq", "mcq", "mcq", "mcq", "mcq", "definition", "short", "calculation", "calculation", "descriptive", "practical", "diagram", "structured"],
    // Paper 1/2: 40 four-option questions in 45 minutes.
    mcqPaper: { questions: 40, minutes: 45, chapterQuestions: 15 },
    // Paper 3/4: 80 marks in 1 h 15 min. A unit paper of about 60 marks, mostly structured questions.
    unitTest: {
      blueprint: ["definition", "short", "short", "calculation", "calculation", "calculation", "descriptive", "descriptive", "practical", "diagram", "diagram", "structured", "structured", "structured", "structured"],
      minutesPerMark: 75 / 80,
    },
  },
  {
    id: "igcse-chemistry",
    curriculum: "cambridge",
    level: "igcse",
    subject: "chemistry",
    title: "Chemistry",
    span: "States of matter onwards",
    status: "live",
    hasNotes: true,
    buddy: bond,
    // Same papers as Physics (0620 2026–2028): Paper 1/2 MCQ, Paper 3/4 theory, Paper 5/6 practical.
    paperLevels: [0.3, 0.4, 0.3],
    levelNames: ["Easy", "Medium", "Difficult"],
    paperBlueprint: ["mcq", "mcq", "mcq", "mcq", "mcq", "definition", "short", "calculation", "calculation", "descriptive", "practical", "diagram", "structured"],
    mcqPaper: { questions: 40, minutes: 45, chapterQuestions: 15 },
    unitTest: {
      blueprint: ["definition", "short", "short", "calculation", "calculation", "calculation", "descriptive", "descriptive", "practical", "diagram", "diagram", "structured", "structured", "structured", "structured"],
      minutesPerMark: 75 / 80,
    },
  },
  {
    id: "igcse-cs",
    curriculum: "cambridge",
    level: "igcse",
    subject: "computer-science",
    title: "Computer Science",
    span: "Computer systems to Boolean logic",
    status: "live",
    hasNotes: true,
    buddy: byte,
    // 0478 (2026–2028): no tiers, no multiple-choice paper. Paper 1 Computer Systems (Topics 1–6) and
    // Paper 2 Algorithms, Programming and Logic (Topics 7–10): 75 marks in 1 h 45 min each.
    paperLevels: [0.3, 0.4, 0.3],
    levelNames: ["Easy", "Medium", "Difficult"],
    // A short Paper 1-style chapter test (about 30 marks). Chapters without calculations skip that slot.
    paperBlueprint: ["mcq", "mcq", "definition", "short", "short", "calculation", "calculation", "descriptive", "table", "table", "structured", "structured"],
    // A Paper 1-style unit paper of about 60 marks (about 85 minutes), at the real paper's pace (105 min / 75 marks).
    unitTest: {
      blueprint: ["definition", "definition", "short", "short", "short", "calculation", "calculation", "calculation", "descriptive", "descriptive", "descriptive", "table", "table", "table", "structured", "structured", "structured", "structured"],
      minutesPerMark: 105 / 75,
      paper: "Paper 1 (Computer Systems)",
    },
    // Unit 2 is Paper 2: algorithms, trace tables, pseudocode, SQL and logic, same pace.
    byUnit: {
      2: {
        paperBlueprint: ["mcq", "mcq", "definition", "short", "short", "table", "trace", "trace", "code", "code", "structured"],
        unitTest: {
          blueprint: ["definition", "short", "short", "short", "descriptive", "table", "table", "trace", "trace", "trace", "code", "code", "code", "structured", "structured", "structured"],
          minutesPerMark: 105 / 75,
          paper: "Paper 2 (Algorithms, Programming and Logic)",
        },
      },
    },
  },
  // English (First Language): one ladder from the basics to the IGCSE exam (docs/english.md).
  {
    id: "english-foundation",
    curriculum: "cambridge",
    level: "foundation",
    subject: "english",
    title: "English",
    span: "Words and sentences to confident writing",
    status: "live",
    hasNotes: true,
    buddy: quill,
    audience: "learners aged 10–16 around the world building the basics of English",
    levelNames: ["Easy", "Medium", "Difficult"],
    paperLevels: [0.3, 0.4, 0.3],
    // A chapter test: device-marked questions first, then written ones.
    paperBlueprint: ["mcq", "mcq", "mcq", "tap", "tap", "table", "fix", "fix", "short", "short", "writing"],
    unitTest: {
      blueprint: ["mcq", "mcq", "mcq", "mcq", "tap", "tap", "tap", "table", "table", "fix", "fix", "fix", "short", "short", "short", "writing", "structured"],
      minutesPerMark: 1,
      // Read as "A timed test on the whole unit, with every kind of question: …".
      paper: "with every kind of question",
    },
  },
  {
    id: "english-lower-secondary",
    curriculum: "cambridge",
    level: "lower-secondary",
    subject: "english",
    title: "English",
    span: "Stages 7, 8 and 9",
    status: "live",
    hasNotes: true,
    buddy: quill,
    audience: "learners aged 11–14 around the world",
    levelNames: ["Easy", "Medium", "Difficult"],
    paperLevels: [0.3, 0.4, 0.3],
    // Same layout as Foundation: device-marked questions first, then written ones.
    paperBlueprint: ["mcq", "mcq", "mcq", "tap", "tap", "table", "fix", "fix", "short", "short", "writing"],
    unitTest: {
      blueprint: ["mcq", "mcq", "mcq", "mcq", "tap", "tap", "tap", "table", "table", "fix", "fix", "fix", "short", "short", "short", "writing", "structured"],
      minutesPerMark: 1,
      paper: "with every kind of question",
    },
  },
  {
    id: "igcse-english",
    curriculum: "cambridge",
    level: "igcse",
    subject: "english",
    title: "First Language English",
    span: "Reading, directed writing and composition",
    status: "live",
    hasNotes: true,
    buddy: quill,
    audience: "learners aged 14–16 around the world preparing for Cambridge IGCSE First Language English (0500)",
    levelNames: ["Easy", "Medium", "Difficult"],
    paperLevels: [0.3, 0.4, 0.3],
    // 0500 (2027–2029). Unit 1 is Paper 1 Question 1 (comprehension of Text A, 20 marks).
    // A chapter test: device-marked questions first, then short answers and a structured reading question.
    paperBlueprint: ["mcq", "mcq", "tap", "tap", "table", "fix", "fix", "short", "short", "short", "structured"],
    // Paper 1 is 2 hours for 80 marks, including about 15 minutes' reading: 1.5 minutes a mark.
    unitTest: {
      blueprint: ["full", "structured", "short", "short", "tap", "fix"],
      minutesPerMark: 1.5,
      paper: "with a full Question 1 (Text A and all its sub-questions) and more reading questions",
      link: "Timed unit test · a full Question 1 and more, about 50 minutes",
    },
    // Unit 2 is Question 2 (the 120-word summary of Text B and the writer's attitude). Chapter tests include a
    // summary-writing task where the chapter has them; the unit test opens with a full Question 2.
    byUnit: {
      2: {
        paperBlueprint: ["mcq", "mcq", "tap", "tap", "table", "fix", "short", "short", "writing", "structured"],
        unitTest: {
          blueprint: ["full", "structured", "short", "short", "tap", "fix"],
          minutesPerMark: 1.5,
          paper: "with a full Question 2 (the summary of Text B and the writer's attitude) and more questions",
          link: "Timed unit test · a full Question 2 and more, about 50 minutes",
        },
      },
      // Unit 3 is Question 3 (writers' effects in Text C: 3(a)–(d), 20 marks). Chapter tests include a 3(c) or 3(d)
      // writing task where the chapter has them; the unit test opens with a full Question 3.
      3: {
        paperBlueprint: ["mcq", "mcq", "tap", "tap", "table", "fix", "short", "short", "writing", "structured"],
        unitTest: {
          blueprint: ["full", "structured", "short", "short", "tap", "fix"],
          minutesPerMark: 1.5,
          paper: "with a full Question 3 (Text C: the language questions and the 200–250 word analysis) and more questions",
          link: "Timed unit test · a full Question 3 and more, about 50 minutes",
        },
      },
    },
  },
  {
    id: "physics-12",
    curriculum: "ncert",
    level: "12",
    subject: "physics",
    title: "Physics",
    span: "Electric Charges and Fields to Semiconductor Electronics",
    status: "live",
    hasNotes: true,
    buddy: torque,
    // REVIEW: same difficulty mix as Class 11 Physics (easy 15%, average 70%, difficult 15%); check the current design.
    paperLevels: [0.15, 0.7, 0.15],
  },
  {
    id: "chemistry-12",
    curriculum: "ncert",
    level: "12",
    subject: "chemistry",
    title: "Chemistry",
    span: "Solutions to Biomolecules",
    status: "live",
    hasNotes: true,
    buddy: bond,
    // REVIEW: same difficulty mix as Class 11 Chemistry (easy 18%, average 64%, difficult 18%); check the current design.
    paperLevels: [0.18, 0.64, 0.18],
  },
  // Skills section: a course for every learner, outside any syllabus.
  {
    id: "reasoning-lab",
    curriculum: "skills",
    level: "all",
    subject: "reasoning",
    title: "The Reasoning Lab",
    span: "Mental maths to exam craft, in 17 phases",
    status: "live",
    hasNotes: true,
    buddy: spark,
    audience: "learners aged 13 and up, from any school system",
    levelNames: ["Core", "Core+", "Stretch"],
    paperLevels: [0.3, 0.5, 0.2],
    // A phase's checkpoint: quick typed answers first, then choices, then explaining a method.
    paperBlueprint: ["calculation", "calculation", "calculation", "calculation", "calculation", "calculation", "mcq", "mcq", "mcq", "short", "short"],
  },
];

export function findCourse(id: string): Course | undefined {
  return courses.find((c) => c.id === id);
}

export function curriculumOf(c: Course): Curriculum {
  return curricula.find((x) => x.id === c.curriculum)!;
}

export function levelOf(c: Course): Level {
  const cur = curriculumOf(c);
  return cur.levels.find((l) => l.id === c.level) ?? { id: c.level, label: c.level };
}

/** E.g. "Class 11 Physics". */
export function courseName(c: Course): string {
  return `${levelOf(c).label} ${c.title}`.trim();
}

/** Curricula that have at least one course, in order. */
export function activeCurricula(): Curriculum[] {
  return curricula.filter((cur) => courses.some((c) => c.curriculum === cur.id));
}

/** E.g. "Class 11 and 12 Physics and Chemistry", for site-wide text. */
export function siteOffering(): string {
  const list = activeCurricula().map((c) => c.offering);
  return list.length > 1 ? `${list.slice(0, -1).join(", ")}, and ${list[list.length - 1]}` : list[0] ?? "";
}

/** E.g. "the NCERT syllabus", or "the NCERT and Cambridge syllabuses". */
export function syllabusNames(): string {
  const names = activeCurricula()
    .filter((c) => c.followsSyllabus !== false)
    .map((c) => c.name);
  return names.length === 1 ? `the ${names[0]} syllabus` : `the ${names.join(" and ")} syllabuses`;
}

/** A curriculum's levels that have at least one course. */
export function activeLevels(cur: Curriculum): Level[] {
  return cur.levels.filter((l) => courses.some((c) => c.curriculum === cur.id && c.level === l.id));
}

/** For the AI: who it's talking to and what it must stay within. */
export function aiContext(c: Course): { who: string; syllabus: string; examples: string } {
  const cur = curriculumOf(c);
  return {
    who: `${courseName(c)} ${c.audience ?? cur.audience}`,
    syllabus: `the ${levelOf(c).label} ${c.title} ${cur.syllabus}`,
    examples: cur.examples,
  };
}
