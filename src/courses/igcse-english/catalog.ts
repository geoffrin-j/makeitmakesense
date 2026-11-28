/**
 * IGCSE First Language English: Cambridge IGCSE First Language English 0500 (exams 2027–2029), the top rung of
 * the English ladder (docs/english.md). Units follow the exam: Paper 1 Reading (Questions 1–4), Paper 2
 * Directed Writing and Composition, Component 3 Coursework (instead of Paper 2), the optional Speaking and
 * Listening Test, and full exam practice. Lessons not written yet are in `upcoming`.
 *
 * Only build tools import this file (scripts/manifest.mjs). To add a topic, import it here, add it to its
 * chapter's `topics` list and remove its title from `upcoming`.
 */
import type { Chapter } from "./schema";
import { locatingInformation } from "./chapters/explicit-meaning/locating-information";
import { ownWords } from "./chapters/explicit-meaning/own-words";
import { wordsInContext } from "./chapters/explicit-meaning/words-in-context";
import { inference } from "./chapters/implicit-meaning/inference";
import { writersAttitudes } from "./chapters/implicit-meaning/writers-attitudes";
import { supportingEvidence } from "./chapters/implicit-meaning/supporting-evidence";
import { q1Subquestions } from "./chapters/comprehension/q1-subquestions";
import { marksTiming } from "./chapters/comprehension/marks-timing";
import { relevantPoints } from "./chapters/selecting-ideas/relevant-points";
import { cuttingExamples } from "./chapters/selecting-ideas/cutting-examples";
import { summaryOwnWords } from "./chapters/writing-summary/summary-own-words";
import { summary120 } from "./chapters/writing-summary/summary-120";
import { organisingSummary } from "./chapters/writing-summary/organising-summary";
import { assessingAttitude } from "./chapters/attitudes-opinions/assessing-attitude";
import { answering2b } from "./chapters/attitudes-opinions/answering-2b";
import { connotation } from "./chapters/how-effects-work/connotation";
import { figurativeLanguage } from "./chapters/how-effects-work/figurative-language";
import { soundRhythm } from "./chapters/how-effects-work/sound-rhythm";
import { sentenceEffects } from "./chapters/how-effects-work/sentence-effects";
import { powerfulWords } from "./chapters/writing-about-effects/powerful-words";
import { explainingEffects } from "./chapters/writing-about-effects/explaining-effects";
import { shortLanguageQuestions } from "./chapters/language-task/short-language-questions";
import { languageResponse } from "./chapters/language-task/language-response";

const UNIT1 = "Unit 1 · Reading for meaning (Paper 1, Question 1)";
const UNIT2 = "Unit 2 · Summary (Paper 1, Question 2)";
const UNIT3 = "Unit 3 · Writers' effects (Paper 1, Question 3)";
const UNIT4 = "Unit 4 · Extended response to reading (Paper 1, Question 4)";
const UNIT5 = "Unit 5 · Directed writing (Paper 2, Section A)";
const UNIT6 = "Unit 6 · Composition (Paper 2, Section B)";
const UNIT7 = "Unit 7 · Coursework portfolio (Component 3)";
const UNIT8 = "Unit 8 · Speaking and listening (Component 4)";
const UNIT9 = "Unit 9 · Exam practice";

export const chapters: Chapter[] = [
  {
    id: "explicit-meaning",
    number: "1.1",
    unit: UNIT1,
    title: "Explicit meaning",
    topics: [locatingInformation, ownWords, wordsInContext],
  },
  {
    id: "implicit-meaning",
    number: "1.2",
    unit: UNIT1,
    title: "Implicit meaning and attitudes",
    topics: [inference, writersAttitudes, supportingEvidence],
  },
  {
    id: "comprehension",
    number: "1.3",
    unit: UNIT1,
    title: "Comprehension in the exam",
    topics: [q1Subquestions, marksTiming],
  },
  {
    id: "selecting-ideas",
    number: "2.1",
    unit: UNIT2,
    title: "Selecting ideas",
    topics: [relevantPoints, cuttingExamples],
  },
  {
    id: "writing-summary",
    number: "2.2",
    unit: UNIT2,
    title: "Writing the summary",
    topics: [summaryOwnWords, summary120, organisingSummary],
  },
  {
    id: "attitudes-opinions",
    number: "2.3",
    unit: UNIT2,
    title: "Attitudes and opinions",
    topics: [assessingAttitude, answering2b],
  },
  {
    id: "how-effects-work",
    number: "3.1",
    unit: UNIT3,
    title: "How writers create effects",
    topics: [connotation, figurativeLanguage, soundRhythm, sentenceEffects],
  },
  {
    id: "writing-about-effects",
    number: "3.2",
    unit: UNIT3,
    title: "Writing about effects",
    topics: [powerfulWords, explainingEffects],
  },
  {
    id: "language-task",
    number: "3.3",
    unit: UNIT3,
    title: "The language task",
    topics: [shortLanguageQuestions, languageResponse],
  },
  {
    id: "using-the-text",
    number: "4.1",
    unit: UNIT4,
    title: "Using the text",
    topics: [],
    upcoming: ["Developing ideas from the text", "Evaluating and adapting content"],
  },
  {
    id: "text-types",
    number: "4.2",
    unit: UNIT4,
    title: "Text types",
    topics: [],
    upcoming: ["Letters", "Reports", "Journals", "Speeches", "Interviews", "Articles"],
  },
  {
    id: "voice-audience",
    number: "4.3",
    unit: UNIT4,
    title: "Voice and audience",
    topics: [],
    upcoming: ["Writing in role", "Register and tone"],
  },
  {
    id: "responding-to-texts",
    number: "5.1",
    unit: UNIT5,
    title: "Responding to texts",
    topics: [],
    upcoming: ["Evaluating facts, ideas and opinions", "Bias and perspective", "Answering Question 1(a)"],
  },
  {
    id: "argument-persuasion",
    number: "5.2",
    unit: UNIT5,
    title: "Argument and persuasion",
    topics: [],
    upcoming: ["Discursive writing", "Argumentative writing", "Persuasive writing", "Rhetorical techniques"],
  },
  {
    id: "directed-forms",
    number: "5.3",
    unit: UNIT5,
    title: "Forms for directed writing",
    topics: [],
    upcoming: ["Speeches", "Letters", "Articles", "Reports"],
  },
  {
    id: "descriptive-writing",
    number: "6.1",
    unit: UNIT6,
    title: "Descriptive writing",
    topics: [],
    upcoming: ["Choosing a focus", "Imagery and the senses", "Structuring a description", "Atmosphere and mood"],
  },
  {
    id: "narrative-writing",
    number: "6.2",
    unit: UNIT6,
    title: "Narrative writing",
    topics: [],
    upcoming: ["Planning a story", "Openings and endings", "Character and dialogue", "Tension and pace", "Narrative viewpoint"],
  },
  {
    id: "crafting-accuracy",
    number: "6.3",
    unit: UNIT6,
    title: "Crafting and accuracy",
    topics: [],
    upcoming: ["Ambitious, precise vocabulary", "Sentence variety", "Spelling, punctuation and grammar", "Proofreading under time pressure"],
  },
  {
    id: "portfolio",
    number: "7.1",
    unit: UNIT7,
    title: "The coursework portfolio",
    topics: [],
    upcoming: ["Assignment 1: discuss, argue or persuade", "Assignment 2: describe", "Assignment 3: narrate", "Drafting and redrafting"],
  },
  {
    id: "speaking-test",
    number: "8.1",
    unit: UNIT8,
    title: "The Speaking and Listening Test",
    topics: [],
    upcoming: ["Planning an individual talk", "Delivering the talk", "The conversation"],
  },
  {
    id: "paper-1",
    number: "9.1",
    unit: UNIT9,
    title: "Paper 1: Reading",
    topics: [],
    upcoming: ["Reading the insert", "Timing Paper 1", "Practice Paper 1"],
  },
  {
    id: "paper-2",
    number: "9.2",
    unit: UNIT9,
    title: "Paper 2: Directed Writing and Composition",
    topics: [],
    upcoming: ["Choosing your composition", "Timing Paper 2", "Practice Paper 2"],
  },
];
