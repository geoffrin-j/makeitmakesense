/**
 * Lower Secondary English: Cambridge Lower Secondary English 0861 (Stages 7, 8 and 9), the second rung of the
 * English ladder (docs/english.md). One unit per stage; chapters follow the framework's areas (words and
 * spelling, language, grammar and punctuation, structure, reading fiction / poetry and drama / non-fiction,
 * creating texts, presentation and editing, speaking and listening). Lessons not written yet are in `upcoming`.
 *
 * Only build tools import this file (scripts/manifest.mjs). To add a topic, import it here, add it to its
 * chapter's `topics` list and remove its title from `upcoming`.
 */
import type { Chapter } from "./schema";
import { wordFamilies } from "./chapters/s7-words/word-families";
import { unfamiliarWords } from "./chapters/s7-words/unfamiliar-words";
import { spellingStrategies } from "./chapters/s7-words/spelling-strategies";
import { wordChoice } from "./chapters/s7-language/word-choice";
import { soundEffects } from "./chapters/s7-language/sound-effects";
import { imagery } from "./chapters/s7-language/imagery";
import { preciseVocabulary } from "./chapters/s7-language/precise-vocabulary";
import { sentenceTypes } from "./chapters/s7-grammar/sentence-types";
import { buildingDetail } from "./chapters/s7-grammar/building-detail";
import { advancedPunctuation } from "./chapters/s7-grammar/advanced-punctuation";
import { standardEnglish } from "./chapters/s7-grammar/standard-english";
import { formalInformal } from "./chapters/s7-grammar/formal-informal";
import { textOrganisation } from "./chapters/s7-structure/text-organisation";
import { linkingParagraphs } from "./chapters/s7-structure/linking-paragraphs";
import { connectivesOpenings } from "./chapters/s7-structure/connectives-openings";
import { explicitImplicit } from "./chapters/s7-fiction/explicit-implicit";
import { theme } from "./chapters/s7-fiction/theme";
import { voice } from "./chapters/s7-fiction/voice";
import { combiningTechniques } from "./chapters/s7-fiction/combining-techniques";
import { respondingToBooks } from "./chapters/s7-fiction/responding-to-books";
import { poeticForms } from "./chapters/s7-poetry-drama/poetic-forms";
import { narrativePoems } from "./chapters/s7-poetry-drama/narrative-poems";
import { readingPlayscripts } from "./chapters/s7-poetry-drama/reading-playscripts";
import { viewpointPurpose } from "./chapters/s7-non-fiction/viewpoint-purpose";
import { spottingBias } from "./chapters/s7-non-fiction/spotting-bias";
import { collatingSummarising } from "./chapters/s7-non-fiction/collating-summarising";
import { annotating } from "./chapters/s7-non-fiction/annotating";
import { visualTexts } from "./chapters/s7-non-fiction/visual-texts";
import { planningMethods } from "./chapters/s7-writing/planning-methods";
import { storiesPoems } from "./chapters/s7-writing/stories-poems";
import { purposeAudience } from "./chapters/s7-writing/purpose-audience";
import { personalViewpoint } from "./chapters/s7-writing/personal-viewpoint";
import { developingVoice } from "./chapters/s7-writing/developing-voice";
import { noteTaking } from "./chapters/s7-presentation/note-taking";
import { layoutPresentation } from "./chapters/s7-presentation/layout-presentation";
import { evaluatingEditing } from "./chapters/s7-presentation/evaluating-editing";
import { adaptingSpeech } from "./chapters/s7-speaking/adapting-speech";
import { groupDiscussion } from "./chapters/s7-speaking/group-discussion";
import { presentations } from "./chapters/s7-speaking/presentations";
import { persuasiveSpeeches } from "./chapters/s7-speaking/persuasive-speeches";
import { dramaReadingAloud } from "./chapters/s7-speaking/drama-reading-aloud";
import { complexWords } from "./chapters/s8-words/complex-words";
import { etymology } from "./chapters/s8-words/etymology";
import { languagePurpose } from "./chapters/s8-language/language-purpose";
import { hyperboleOxymoron } from "./chapters/s8-language/hyperbole-oxymoron";
import { languageCulturesTimes } from "./chapters/s8-language/language-cultures-times";
import { creatingEffects } from "./chapters/s8-language/creating-effects";
import { punctuationMeaning } from "./chapters/s8-grammar/punctuation-meaning";
import { sentencesForEffect } from "./chapters/s8-grammar/sentences-for-effect";
import { clauseOrder } from "./chapters/s8-grammar/clause-order";
import { standardEnglishEffect } from "./chapters/s8-grammar/standard-english-effect";
import { choosingRegister } from "./chapters/s8-grammar/choosing-register";
import { structureEffect } from "./chapters/s8-structure/structure-effect";
import { organisingClarity } from "./chapters/s8-structure/organising-clarity";
import { emphaticConnectives } from "./chapters/s8-structure/emphatic-connectives";
import { impliedMeaning } from "./chapters/s8-fiction/implied-meaning";
import { comparingThemes } from "./chapters/s8-fiction/comparing-themes";
import { combiningFeatures } from "./chapters/s8-fiction/combining-features";
import { distinguishingVoices } from "./chapters/s8-fiction/distinguishing-voices";
import { poemsCultures } from "./chapters/s8-poetry-drama/poems-cultures";
import { sonnets } from "./chapters/s8-poetry-drama/sonnets";
import { dramaEmpathy } from "./chapters/s8-poetry-drama/drama-empathy";
import { impactOfBias } from "./chapters/s8-non-fiction/impact-of-bias";
import { mainSubsidiary } from "./chapters/s8-non-fiction/main-subsidiary";
import { summarisingTexts } from "./chapters/s8-non-fiction/summarising-texts";
import { tracingViewpoints } from "./chapters/s8-non-fiction/tracing-viewpoints";
import { planningApproach } from "./chapters/s8-writing/planning-approach";
import { consistentViewpoint } from "./chapters/s8-writing/consistent-viewpoint";
import { differentAudiences } from "./chapters/s8-writing/different-audiences";
import { characterVoices } from "./chapters/s8-writing/character-voices";
import { techniquesTogether } from "./chapters/s8-writing/techniques-together";
import { purposefulNotes } from "./chapters/s8-presentation/purposeful-notes";
import { layoutEffect } from "./chapters/s8-presentation/layout-effect";
import { editingRange } from "./chapters/s8-presentation/editing-range";
import { organisingTalk } from "./chapters/s8-speaking/organising-talk";
import { complexIdeas } from "./chapters/s8-speaking/complex-ideas";
import { buildingDiscussion } from "./chapters/s8-speaking/building-discussion";
import { speechesPresentations } from "./chapters/s8-speaking/speeches-presentations";
import { evaluatingTalk } from "./chapters/s8-speaking/evaluating-talk";
import { technicalWords } from "./chapters/s9-words/technical-words";
import { choosingStrategy } from "./chapters/s9-words/choosing-strategy";
import { analysingImagery } from "./chapters/s9-language/analysing-imagery";
import { loadedLanguage } from "./chapters/s9-language/loaded-language";
import { consciousChoices } from "./chapters/s9-language/conscious-choices";
import { rhetoricalPunctuation } from "./chapters/s9-grammar/rhetorical-punctuation";
import { manipulatingSentences } from "./chapters/s9-grammar/manipulating-sentences";
import { embeddedClauses } from "./chapters/s9-grammar/embedded-clauses";
import { registerContexts } from "./chapters/s9-grammar/register-contexts";
import { manipulatingStructure } from "./chapters/s9-structure/manipulating-structure";
import { evaluatingOrganisation } from "./chapters/s9-structure/evaluating-organisation";
import { experimentingStructure } from "./chapters/s9-structure/experimenting-structure";
import { layersOfMeaning } from "./chapters/s9-fiction/layers-of-meaning";
import { relatedTexts } from "./chapters/s9-fiction/related-texts";
import { writersVoice } from "./chapters/s9-fiction/writers-voice";
import { contextInterpretation } from "./chapters/s9-fiction/context-interpretation";
import { enjambmentCaesura } from "./chapters/s9-poetry-drama/enjambment-caesura";
import { onePoet } from "./chapters/s9-poetry-drama/one-poet";
import { dramaComplexIdeas } from "./chapters/s9-poetry-drama/drama-complex-ideas";
import { synthesisingInformation } from "./chapters/s9-non-fiction/synthesising-information";
import { analysingViewpoints } from "./chapters/s9-non-fiction/analysing-viewpoints";
import { evaluatingEvidence } from "./chapters/s9-non-fiction/evaluating-evidence";
import { sustainingViewpoint } from "./chapters/s9-writing/sustaining-viewpoint";
import { multipleViewpoints } from "./chapters/s9-writing/multiple-viewpoints";
import { manipulatingConventions } from "./chapters/s9-writing/manipulating-conventions";
import { shapingContent } from "./chapters/s9-writing/shaping-content";
import { specificEffect } from "./chapters/s9-writing/specific-effect";
import { noteStyles } from "./chapters/s9-presentation/note-styles";
import { layoutImpact } from "./chapters/s9-presentation/layout-impact";
import { editingPurpose } from "./chapters/s9-presentation/editing-purpose";
import { speechImpact } from "./chapters/s9-speaking/speech-impact";
import { shapingDiscussion } from "./chapters/s9-speaking/shaping-discussion";
import { compromiseOutcome } from "./chapters/s9-speaking/compromise-outcome";
import { persuasiveSpeaking } from "./chapters/s9-speaking/persuasive-speaking";
import { analysingCommunication } from "./chapters/s9-speaking/analysing-communication";

const STAGE7 = "Stage 7";
const STAGE8 = "Stage 8";
const STAGE9 = "Stage 9";

export const chapters: Chapter[] = [
  {
    id: "s7-words",
    number: "7.1",
    unit: STAGE7,
    title: "Words and spelling",
    topics: [wordFamilies, unfamiliarWords, spellingStrategies],
  },
  {
    id: "s7-language",
    number: "7.2",
    unit: STAGE7,
    title: "Language and technique",
    topics: [wordChoice, soundEffects, imagery, preciseVocabulary],
  },
  {
    id: "s7-grammar",
    number: "7.3",
    unit: STAGE7,
    title: "Grammar and punctuation",
    topics: [sentenceTypes, buildingDetail, advancedPunctuation, standardEnglish, formalInformal],
  },
  {
    id: "s7-structure",
    number: "7.4",
    unit: STAGE7,
    title: "Structure of texts",
    topics: [textOrganisation, linkingParagraphs, connectivesOpenings],
  },
  {
    id: "s7-fiction",
    number: "7.5",
    unit: STAGE7,
    title: "Reading fiction",
    topics: [explicitImplicit, theme, voice, combiningTechniques, respondingToBooks],
  },
  {
    id: "s7-poetry-drama",
    number: "7.6",
    unit: STAGE7,
    title: "Reading poetry and drama",
    topics: [poeticForms, narrativePoems, readingPlayscripts],
  },
  {
    id: "s7-non-fiction",
    number: "7.7",
    unit: STAGE7,
    title: "Reading non-fiction",
    topics: [viewpointPurpose, spottingBias, collatingSummarising, annotating, visualTexts],
  },
  {
    id: "s7-writing",
    number: "7.8",
    unit: STAGE7,
    title: "Creating texts",
    topics: [planningMethods, storiesPoems, purposeAudience, personalViewpoint, developingVoice],
  },
  {
    id: "s7-presentation",
    number: "7.9",
    unit: STAGE7,
    title: "Presentation and editing",
    topics: [noteTaking, layoutPresentation, evaluatingEditing],
  },
  {
    id: "s7-speaking",
    number: "7.10",
    unit: STAGE7,
    title: "Speaking and listening",
    topics: [adaptingSpeech, groupDiscussion, presentations, persuasiveSpeeches, dramaReadingAloud],
  },
  {
    id: "s8-words",
    number: "8.1",
    unit: STAGE8,
    title: "Words and spelling",
    topics: [complexWords, etymology],
  },
  {
    id: "s8-language",
    number: "8.2",
    unit: STAGE8,
    title: "Language and technique",
    topics: [languagePurpose, hyperboleOxymoron, languageCulturesTimes, creatingEffects],
  },
  {
    id: "s8-grammar",
    number: "8.3",
    unit: STAGE8,
    title: "Grammar and punctuation",
    topics: [punctuationMeaning, sentencesForEffect, clauseOrder, standardEnglishEffect, choosingRegister],
  },
  {
    id: "s8-structure",
    number: "8.4",
    unit: STAGE8,
    title: "Structure of texts",
    topics: [structureEffect, organisingClarity, emphaticConnectives],
  },
  {
    id: "s8-fiction",
    number: "8.5",
    unit: STAGE8,
    title: "Reading fiction",
    topics: [impliedMeaning, comparingThemes, combiningFeatures, distinguishingVoices],
  },
  {
    id: "s8-poetry-drama",
    number: "8.6",
    unit: STAGE8,
    title: "Reading poetry and drama",
    topics: [poemsCultures, sonnets, dramaEmpathy],
  },
  {
    id: "s8-non-fiction",
    number: "8.7",
    unit: STAGE8,
    title: "Reading non-fiction",
    topics: [impactOfBias, mainSubsidiary, summarisingTexts, tracingViewpoints],
  },
  {
    id: "s8-writing",
    number: "8.8",
    unit: STAGE8,
    title: "Creating texts",
    topics: [planningApproach, consistentViewpoint, differentAudiences, characterVoices, techniquesTogether],
  },
  {
    id: "s8-presentation",
    number: "8.9",
    unit: STAGE8,
    title: "Presentation and editing",
    topics: [purposefulNotes, layoutEffect, editingRange],
  },
  {
    id: "s8-speaking",
    number: "8.10",
    unit: STAGE8,
    title: "Speaking and listening",
    topics: [organisingTalk, complexIdeas, buildingDiscussion, speechesPresentations, evaluatingTalk],
  },
  {
    id: "s9-words",
    number: "9.1",
    unit: STAGE9,
    title: "Words and spelling",
    topics: [technicalWords, choosingStrategy],
  },
  {
    id: "s9-language",
    number: "9.2",
    unit: STAGE9,
    title: "Language and technique",
    topics: [analysingImagery, loadedLanguage, consciousChoices],
  },
  {
    id: "s9-grammar",
    number: "9.3",
    unit: STAGE9,
    title: "Grammar and punctuation",
    topics: [rhetoricalPunctuation, manipulatingSentences, embeddedClauses, registerContexts],
  },
  {
    id: "s9-structure",
    number: "9.4",
    unit: STAGE9,
    title: "Structure of texts",
    topics: [manipulatingStructure, evaluatingOrganisation, experimentingStructure],
  },
  {
    id: "s9-fiction",
    number: "9.5",
    unit: STAGE9,
    title: "Reading fiction",
    topics: [layersOfMeaning, relatedTexts, writersVoice, contextInterpretation],
  },
  {
    id: "s9-poetry-drama",
    number: "9.6",
    unit: STAGE9,
    title: "Reading poetry and drama",
    topics: [enjambmentCaesura, onePoet, dramaComplexIdeas],
  },
  {
    id: "s9-non-fiction",
    number: "9.7",
    unit: STAGE9,
    title: "Reading non-fiction",
    topics: [synthesisingInformation, analysingViewpoints, evaluatingEvidence],
  },
  {
    id: "s9-writing",
    number: "9.8",
    unit: STAGE9,
    title: "Creating texts",
    topics: [sustainingViewpoint, multipleViewpoints, manipulatingConventions, shapingContent, specificEffect],
  },
  {
    id: "s9-presentation",
    number: "9.9",
    unit: STAGE9,
    title: "Presentation and editing",
    topics: [noteStyles, layoutImpact, editingPurpose],
  },
  {
    id: "s9-speaking",
    number: "9.10",
    unit: STAGE9,
    title: "Speaking and listening",
    topics: [speechImpact, shapingDiscussion, compromiseOutcome, persuasiveSpeaking, analysingCommunication],
  },
];
