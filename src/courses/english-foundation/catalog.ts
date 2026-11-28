/**
 * Foundation English: the skills of Cambridge Primary English Stages 4–6, written for older learners
 * (no phonics). The first rung of the English ladder (docs/english.md): Foundation, then Lower Secondary
 * (Stages 7–9), then IGCSE First Language English (0500). Chapters not written yet list their planned
 * lessons in `upcoming`, so the whole course plan shows on the site.
 *
 * Only build tools import this file (scripts/manifest.mjs). The app itself imports
 * src/content/index.ts, which downloads each topic on demand. To add a topic, import it here,
 * add it to its chapter's `topics` list and remove its title from `upcoming`.
 */
import type { Chapter } from "./schema";
import { nounsPronouns } from "./chapters/word-classes/nouns-pronouns";
import { verbs } from "./chapters/word-classes/verbs";
import { adjectivesAdverbs } from "./chapters/word-classes/adjectives-adverbs";
import { linkingWords } from "./chapters/word-classes/linking-words";
import { prefixes } from "./chapters/building-words/prefixes";
import { suffixes } from "./chapters/building-words/suffixes";
import { roots } from "./chapters/building-words/roots";
import { plurals } from "./chapters/spelling/plurals";
import { addingEndings } from "./chapters/spelling/adding-endings";
import { homophones } from "./chapters/spelling/homophones";
import { trickySpellings } from "./chapters/spelling/tricky-spellings";
import { spellingStrategies } from "./chapters/spelling/spelling-strategies";
import { meaningFromContext } from "./chapters/vocabulary/meaning-from-context";
import { synonymsAntonyms } from "./chapters/vocabulary/synonyms-antonyms";
import { shadesOfMeaning } from "./chapters/vocabulary/shades-of-meaning";
import { dictionaryThesaurus } from "./chapters/vocabulary/dictionary-thesaurus";
import { idioms } from "./chapters/vocabulary/idioms";
import { subjectPredicate } from "./chapters/sentence-basics/subject-predicate";
import { sentenceTypes } from "./chapters/sentence-basics/sentence-types";
import { phrasesClauses } from "./chapters/sentence-basics/phrases-clauses";
import { simpleTenses } from "./chapters/tenses/simple-tenses";
import { continuousTenses } from "./chapters/tenses/continuous-tenses";
import { perfectTenses } from "./chapters/tenses/perfect-tenses";
import { agreement } from "./chapters/tenses/agreement";
import { consistentTense } from "./chapters/tenses/consistent-tense";
import { compoundSentences } from "./chapters/joining-ideas/compound-sentences";
import { complexSentences } from "./chapters/joining-ideas/complex-sentences";
import { relativeClauses } from "./chapters/joining-ideas/relative-clauses";
import { sentenceOpenings } from "./chapters/joining-ideas/sentence-openings";
import { activePassive } from "./chapters/verb-forms/active-passive";
import { modalVerbs } from "./chapters/verb-forms/modal-verbs";
import { conditionals } from "./chapters/verb-forms/conditionals";
import { fragments } from "./chapters/fixing-sentences/fragments";
import { runOns } from "./chapters/fixing-sentences/run-ons";
import { grammarSlips } from "./chapters/fixing-sentences/grammar-slips";
import { capitalsEndMarks } from "./chapters/ending-separating/capitals-end-marks";
import { commasListsOpeners } from "./chapters/ending-separating/commas-lists-openers";
import { commasClauses } from "./chapters/ending-separating/commas-clauses";
import { apostrophesOmission } from "./chapters/apostrophes/apostrophes-omission";
import { apostrophesPossession } from "./chapters/apostrophes/apostrophes-possession";
import { itsIts } from "./chapters/apostrophes/its-its";
import { directSpeech } from "./chapters/speech-punctuation/direct-speech";
import { reportedSpeech } from "./chapters/speech-punctuation/reported-speech";
import { colons } from "./chapters/more-punctuation/colons";
import { semicolons } from "./chapters/more-punctuation/semicolons";
import { dashesBracketsHyphens } from "./chapters/more-punctuation/dashes-brackets-hyphens";
import { ellipsis } from "./chapters/more-punctuation/ellipsis";
import { newParagraph } from "./chapters/paragraphs/new-paragraph";
import { topicSentences } from "./chapters/paragraphs/topic-sentences";
import { linkingParagraphs } from "./chapters/paragraphs/linking-paragraphs";
import { timeConnectives } from "./chapters/connectives/time-connectives";
import { logicalConnectives } from "./chapters/connectives/logical-connectives";
import { purpose } from "./chapters/purpose-audience/purpose";
import { textTypes } from "./chapters/purpose-audience/text-types";
import { audience } from "./chapters/purpose-audience/audience";
import { standardEnglish } from "./chapters/register/standard-english";
import { formalInformal } from "./chapters/register/formal-informal";
import { skimmingScanning } from "./chapters/finding-information/skimming-scanning";
import { retrievingInformation } from "./chapters/finding-information/retrieving-information";
import { quoting } from "./chapters/finding-information/quoting";
import { readingBetweenLines } from "./chapters/inference/reading-between-lines";
import { pee } from "./chapters/inference/pee";
import { factOpinion } from "./chapters/fact-opinion-summary/fact-opinion";
import { mainIdeas } from "./chapters/fact-opinion-summary/main-ideas";
import { writingSummary } from "./chapters/fact-opinion-summary/writing-summary";
import { similesMetaphors } from "./chapters/language-effect/similes-metaphors";
import { personification } from "./chapters/language-effect/personification";
import { soundDevices } from "./chapters/language-effect/sound-devices";
import { wordChoices } from "./chapters/language-effect/word-choices";
import { plotStructure } from "./chapters/fiction/plot-structure";
import { character } from "./chapters/fiction/character";
import { settingAtmosphere } from "./chapters/fiction/setting-atmosphere";
import { narrativeVoice } from "./chapters/fiction/narrative-voice";
import { readingPoem } from "./chapters/poetry-drama/reading-poem";
import { poeticForms } from "./chapters/poetry-drama/poetic-forms";
import { playscripts } from "./chapters/poetry-drama/playscripts";
import { informationTexts } from "./chapters/non-fiction/information-texts";
import { persuasiveTexts } from "./chapters/non-fiction/persuasive-texts";
import { newsReports } from "./chapters/non-fiction/news-reports";
import { planningMethods } from "./chapters/planning/planning-methods";
import { writingToBrief } from "./chapters/planning/writing-to-brief";
import { openings } from "./chapters/narrative/openings";
import { buildingTension } from "./chapters/narrative/building-tension";
import { dialogueInStories } from "./chapters/narrative/dialogue-in-stories";
import { endings } from "./chapters/narrative/endings";
import { showDontTell } from "./chapters/descriptive/show-dont-tell";
import { senses } from "./chapters/descriptive/senses";
import { zoomingIn } from "./chapters/descriptive/zooming-in";
import { lettersEmails } from "./chapters/non-fiction-writing/letters-emails";
import { reports } from "./chapters/non-fiction-writing/reports";
import { articles } from "./chapters/non-fiction-writing/articles";
import { instructionsExplanations } from "./chapters/non-fiction-writing/instructions-explanations";
import { persuasiveTechniques } from "./chapters/persuasive/persuasive-techniques";
import { balancedArguments } from "./chapters/persuasive/balanced-arguments";
import { proofreading } from "./chapters/editing/proofreading";
import { improvingDraft } from "./chapters/editing/improving-draft";
import { givingTalk } from "./chapters/speaking-listening/giving-talk";
import { listening } from "./chapters/speaking-listening/listening";
import { discussionDebate } from "./chapters/speaking-listening/discussion-debate";
import { readingAloud } from "./chapters/speaking-listening/reading-aloud";
import { wordEndings } from "./chapters/spelling/word-endings";
import { noteTaking } from "./chapters/finding-information/note-taking";
import { genres } from "./chapters/fiction/genres";
import { comparingTexts } from "./chapters/fiction/comparing-texts";
import { biography } from "./chapters/non-fiction/biography";
import { charactersViewpoint } from "./chapters/narrative/characters-viewpoint";
import { writingPlayscripts } from "./chapters/narrative/writing-playscripts";
import { writingPoems } from "./chapters/descriptive/writing-poems";
import { diariesRecounts } from "./chapters/non-fiction-writing/diaries-recounts";
import { dramaEvaluating } from "./chapters/speaking-listening/drama-evaluating";

const UNIT1 = "Unit 1 · Words";
const UNIT2 = "Unit 2 · Sentences";
const UNIT3 = "Unit 3 · Punctuation";
const UNIT4 = "Unit 4 · Texts and paragraphs";
const UNIT5 = "Unit 5 · Reading";
const UNIT6 = "Unit 6 · Writing";
const UNIT7 = "Unit 7 · Speaking and listening";

export const chapters: Chapter[] = [
  {
    id: "word-classes",
    number: "1.1",
    unit: UNIT1,
    title: "Word classes",
    topics: [nounsPronouns, verbs, adjectivesAdverbs, linkingWords],
  },
  {
    id: "building-words",
    number: "1.2",
    unit: UNIT1,
    title: "Building words",
    topics: [prefixes, suffixes, roots],
  },
  {
    id: "spelling",
    number: "1.3",
    unit: UNIT1,
    title: "Spelling",
    topics: [plurals, addingEndings, homophones, trickySpellings, wordEndings, spellingStrategies],
  },
  {
    id: "vocabulary",
    number: "1.4",
    unit: UNIT1,
    title: "Vocabulary",
    topics: [meaningFromContext, synonymsAntonyms, shadesOfMeaning, dictionaryThesaurus, idioms],
  },
  {
    id: "sentence-basics",
    number: "2.1",
    unit: UNIT2,
    title: "Sentence basics",
    topics: [subjectPredicate, sentenceTypes, phrasesClauses],
  },
  {
    id: "tenses",
    number: "2.2",
    unit: UNIT2,
    title: "Verbs and tenses",
    topics: [simpleTenses, continuousTenses, perfectTenses, agreement, consistentTense],
  },
  {
    id: "joining-ideas",
    number: "2.3",
    unit: UNIT2,
    title: "Joining ideas",
    topics: [compoundSentences, complexSentences, relativeClauses, sentenceOpenings],
  },
  {
    id: "verb-forms",
    number: "2.4",
    unit: UNIT2,
    title: "More verb forms",
    topics: [activePassive, modalVerbs, conditionals],
  },
  {
    id: "fixing-sentences",
    number: "2.5",
    unit: UNIT2,
    title: "Fixing sentences",
    topics: [fragments, runOns, grammarSlips],
  },
  {
    id: "ending-separating",
    number: "3.1",
    unit: UNIT3,
    title: "Ending and separating",
    topics: [capitalsEndMarks, commasListsOpeners, commasClauses],
  },
  {
    id: "apostrophes",
    number: "3.2",
    unit: UNIT3,
    title: "Apostrophes",
    topics: [apostrophesOmission, apostrophesPossession, itsIts],
  },
  {
    id: "speech-punctuation",
    number: "3.3",
    unit: UNIT3,
    title: "Speech",
    topics: [directSpeech, reportedSpeech],
  },
  {
    id: "more-punctuation",
    number: "3.4",
    unit: UNIT3,
    title: "More punctuation",
    topics: [colons, semicolons, dashesBracketsHyphens, ellipsis],
  },
  {
    id: "paragraphs",
    number: "4.1",
    unit: UNIT4,
    title: "Paragraphs",
    topics: [newParagraph, topicSentences, linkingParagraphs],
  },
  {
    id: "connectives",
    number: "4.2",
    unit: UNIT4,
    title: "Connectives",
    topics: [timeConnectives, logicalConnectives],
  },
  {
    id: "purpose-audience",
    number: "4.3",
    unit: UNIT4,
    title: "Purpose, audience and form",
    topics: [purpose, textTypes, audience],
  },
  {
    id: "register",
    number: "4.4",
    unit: UNIT4,
    title: "Register",
    topics: [standardEnglish, formalInformal],
  },
  {
    id: "finding-information",
    number: "5.1",
    unit: UNIT5,
    title: "Finding information",
    topics: [skimmingScanning, retrievingInformation, quoting, noteTaking],
  },
  {
    id: "inference",
    number: "5.2",
    unit: UNIT5,
    title: "Inference",
    topics: [readingBetweenLines, pee],
  },
  {
    id: "fact-opinion-summary",
    number: "5.3",
    unit: UNIT5,
    title: "Fact, opinion and summary",
    topics: [factOpinion, mainIdeas, writingSummary],
  },
  {
    id: "language-effect",
    number: "5.4",
    unit: UNIT5,
    title: "Language for effect",
    topics: [similesMetaphors, personification, soundDevices, wordChoices],
  },
  {
    id: "fiction",
    number: "5.5",
    unit: UNIT5,
    title: "Reading fiction",
    topics: [genres, plotStructure, character, settingAtmosphere, narrativeVoice, comparingTexts],
  },
  {
    id: "poetry-drama",
    number: "5.6",
    unit: UNIT5,
    title: "Poetry and drama",
    topics: [readingPoem, poeticForms, playscripts],
  },
  {
    id: "non-fiction",
    number: "5.7",
    unit: UNIT5,
    title: "Reading non-fiction",
    topics: [informationTexts, persuasiveTexts, newsReports, biography],
  },
  {
    id: "planning",
    number: "6.1",
    unit: UNIT6,
    title: "Planning",
    topics: [planningMethods, writingToBrief],
  },
  {
    id: "narrative",
    number: "6.2",
    unit: UNIT6,
    title: "Narrative writing",
    topics: [openings, charactersViewpoint, buildingTension, dialogueInStories, endings, writingPlayscripts],
  },
  {
    id: "descriptive",
    number: "6.3",
    unit: UNIT6,
    title: "Descriptive writing",
    topics: [showDontTell, senses, zoomingIn, writingPoems],
  },
  {
    id: "non-fiction-writing",
    number: "6.4",
    unit: UNIT6,
    title: "Non-fiction writing",
    topics: [lettersEmails, diariesRecounts, reports, articles, instructionsExplanations],
  },
  {
    id: "persuasive",
    number: "6.5",
    unit: UNIT6,
    title: "Persuasive writing",
    topics: [persuasiveTechniques, balancedArguments],
  },
  {
    id: "editing",
    number: "6.6",
    unit: UNIT6,
    title: "Editing",
    topics: [proofreading, improvingDraft],
  },
  {
    id: "speaking-listening",
    number: "7.1",
    unit: UNIT7,
    title: "Speaking and listening",
    topics: [givingTalk, listening, discussionDebate, readingAloud, dramaEvaluating],
  },
];
