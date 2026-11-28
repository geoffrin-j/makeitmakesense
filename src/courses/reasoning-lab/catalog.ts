/**
 * The Reasoning Lab: thinking skills for any learner aged 13 and up, outside any syllabus (the "Skills"
 * section). Built from the owner's book "The Reasoning Lab" (../Reasoning), reordered and corrected:
 * docs/reasoning-lab.md lists what changed and the plan for each phase.
 *
 * Each chapter is one phase. A phase ends with its checkpoint (the chapter test). Phases not written yet
 * list their planned lessons in `upcoming`.
 *
 * Only build tools import this file (scripts/manifest.mjs). The app imports src/content/index.ts.
 */
import type { Chapter } from "./schema";
import { howTheLabWorks } from "./chapters/speed-foundation/how-the-lab-works";
import { instantRecall } from "./chapters/speed-foundation/instant-recall";
import { compensation } from "./chapters/speed-foundation/compensation";
import { multiplicationShortcuts } from "./chapters/speed-foundation/multiplication-shortcuts";
import { percentageBlocks } from "./chapters/speed-foundation/percentage-blocks";
import { squaresEnding5 } from "./chapters/speed-foundation/squares-ending-5";
import { fractionPercent } from "./chapters/speed-foundation/fraction-percent";
import { orderOfOperations } from "./chapters/speed-foundation/order-of-operations";
import { phase1Checkpoint } from "./chapters/speed-foundation/phase-1-checkpoint";

const FOUNDATIONS = "Phases 1–6 · Foundations: speed, algebra, patterns and careful working";
const WORKING = "Phases 7–13 · Applying it: reasoning, data and checking";
const CRAFT = "Phases 14–17 · Exam craft: stuck, checking and timing";

export const chapters: Chapter[] = [
  {
    id: "speed-foundation",
    number: 1,
    unit: FOUNDATIONS,
    title: "Speed foundation: mental maths",
    topics: [howTheLabWorks, instantRecall, compensation, multiplicationShortcuts, percentageBlocks, squaresEnding5, fractionPercent, orderOfOperations, phase1Checkpoint],
  },
  {
    id: "algebra-reflexes-1",
    number: 2,
    unit: FOUNDATIONS,
    title: "Algebra reflexes I: expanding and factorising",
    topics: [],
    upcoming: ["Expanding and collecting like terms", "Factorising", "The standard identities", "Linear equations and inequalities", "Ratio and proportion"],
  },
  {
    id: "pattern-logic",
    number: 3,
    unit: FOUNDATIONS,
    title: "Pattern and logic: a first look",
    topics: [],
    upcoming: ["Figure series", "Odd one out (figures)", "Rotation", "Blood relations", "Sequencing and arrangements"],
  },
  {
    id: "algebra-reflexes-2",
    number: 4,
    unit: FOUNDATIONS,
    title: "Algebra reflexes II: fractions, powers, roots and quadratics",
    topics: [],
    upcoming: ["Algebraic fractions: factorise before you cancel", "Laws of exponents", "Surds and rationalising", "Three ways to solve a quadratic", "Roots without solving (Vieta's formulas)"],
  },
  {
    id: "working-correctly",
    number: 5,
    unit: FOUNDATIONS,
    title: "Working correctly: read, write, check",
    topics: [],
    upcoming: ["Given and asked", "Trap words and hidden conditions", "Writing a structured solution", "Checking size and sign"],
  },
  {
    id: "algebra-reflexes-3",
    number: 6,
    unit: FOUNDATIONS,
    title: "Algebra reflexes III and diagrams",
    topics: [],
    upcoming: ["Symmetric systems", "Substitution", "Labelling a diagram"],
  },
  {
    id: "disguised-reasoning",
    number: 7,
    unit: WORKING,
    title: "Disguised reasoning",
    topics: [],
    upcoming: ["Two ideas in one problem", "Is it always true?", "Word problems into equations", "Spotting and proving a pattern", "\"Show that\" questions", "Working backwards", "Finding the best case", "Finding the error", "Saying the plan before calculating", "Choosing the right diagram"],
  },
  {
    id: "reading-data",
    number: 8,
    unit: WORKING,
    title: "Reading data correctly",
    topics: [],
    upcoming: ["Tables", "Bar graphs and scales", "Pie charts", "Line graphs: value or rate?", "Combining two sources", "Ratios hidden in data", "Data that doesn't add up"],
  },
  {
    id: "verbal-reasoning",
    number: 9,
    unit: WORKING,
    title: "Verbal reasoning",
    topics: [],
    upcoming: ["Coding and decoding", "Direction sense", "Syllogisms", "If–then reasoning", "Analogies and classification", "Statements and assumptions"],
  },
  {
    id: "non-verbal-reasoning",
    number: 10,
    unit: WORKING,
    title: "Non-verbal reasoning",
    topics: [],
    upcoming: ["Series with two rules", "Figure analogies", "Odd one out, carefully", "Mirror and water images", "Paper folding", "Hidden figures", "Figure matrices", "Dice and cubes"],
  },
  {
    id: "interpretation-writing",
    number: 11,
    unit: WORKING,
    title: "Reading and writing solutions, deeper",
    topics: [],
    upcoming: ["More question traps", "Checking your own solution like a stranger"],
  },
  {
    id: "sanity-diagrams",
    number: 12,
    unit: WORKING,
    title: "Sanity checks and diagrams, deeper",
    topics: [],
    upcoming: ["Units, limits and special cases", "Force and motion diagrams"],
  },
  {
    id: "working-memory",
    number: 13,
    unit: WORKING,
    title: "Working memory: narrating your steps",
    topics: [],
    upcoming: ["What's used and what's still needed", "Narrating when stuck"],
  },
  {
    id: "stuck-problems",
    number: 14,
    unit: CRAFT,
    title: "When you're stuck",
    topics: [],
    upcoming: ["Restate the problem", "Try a smaller version", "Draw it", "Work backwards from the goal", "Test with numbers", "What kind of stuck is this?", "Find a problem you've solved before", "Running a stuck session"],
  },
  {
    id: "cross-verification",
    number: 15,
    unit: CRAFT,
    title: "Checking by a second method",
    topics: [],
    upcoming: ["Solve, then substitute", "Two algebraic routes", "Estimate, then compute", "Picture versus algebra", "Forwards and backwards", "Numbers to test a formula", "Equation versus table"],
  },
  {
    id: "elimination",
    number: 16,
    unit: CRAFT,
    title: "Elimination thinking",
    topics: [],
    upcoming: ["Plugging in the options", "Ruling out by sign or type", "A cheap partial check", "Options that give each other away", "Estimating bounds", "Several statements", "When time runs out"],
  },
  {
    id: "full-simulation",
    number: 17,
    unit: CRAFT,
    title: "Full simulation: timed mixed sets",
    topics: [],
    upcoming: ["Triage", "Switching between topics", "Time-boxing", "Mental maths under pressure", "Quick sanity checks", "Skipping and coming back", "Stamina and pacing"],
  },
];
