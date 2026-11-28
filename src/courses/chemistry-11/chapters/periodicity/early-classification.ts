import type { Topic } from "../../schema";
import { ar } from "../shared";

export const earlyClassification: Topic = {
  id: "early-classification",
  title: "Early attempts and Mendeleev's table",
  summary: "Mendeleev left gaps in his table, and dared to describe elements nobody had found yet.",
  minutes: 12,
  screens: [
    {
      type: "hook",
      messages: [
        "In 1869, the Russian chemist Dmitri Mendeleev arranged the 63 known elements into a table.",
        "In several places he deliberately left empty boxes.",
      ],
      question: {
        kind: "mcq",
        id: "early-classification.gaps",
        question: "Why did he leave gaps?",
        options: [
          { text: "He ran out of elements that fitted", feedback: "He could have closed the gaps, but then elements would sit next to unlike ones. He chose not to." },
          {
            text: "He believed undiscovered elements would fill them",
            correct: true,
            feedback: "Yes. He even predicted their properties, and he was right.",
          },
          { text: "Those elements were too dangerous to study", feedback: "The gaps weren't about danger. He was confident those elements existed but hadn't been found yet." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "Others had spotted patterns before him. In 1829, Döbereiner found **triads**: groups of three similar elements where the middle one's atomic weight is about the average of the other two. Li (7), Na (23), K (39).",
        "In 1865, Newlands arranged elements by atomic weight and noticed every **eighth** element was similar to the first, like notes in a musical octave. His **law of octaves** worked only up to calcium.",
      ],
    },
    {
      type: "predict",
      messages: ["Another Döbereiner triad: calcium (40), strontium (?), barium (137)."],
      question: {
        kind: "mcq",
        id: "early-classification.triad",
        question: "What atomic weight would the triad rule predict for strontium?",
        options: [
          { text: "About 88", correct: true, feedback: "Yes. $(40 + 137) \\div 2 \\approx 88.5$, and strontium's is 88." },
          { text: "About 97", feedback: "That's $137 - 40$. The middle element is the **average** of the other two." },
          { text: "About 177", feedback: "That's the sum. Divide by 2." },
        ],
      },
    },
    {
      type: "name-it",
      intro: "Mendeleev (and, independently, Lothar Meyer) put it into one law.",
      term: "Mendeleev's periodic law",
      statement:
        "The properties of the elements are a periodic function of their atomic weights. Mendeleev arranged elements in order of increasing atomic weight, in rows and columns, so that elements with similar properties fell in the same vertical column.",
    },
    {
      type: "trap",
      messages: ["Tellurium (127.6) is heavier than iodine (126.9), yet Mendeleev placed tellurium first."],
      question: {
        kind: "mcq",
        id: "early-classification.te-i",
        question: "Why did he break his own rule?",
        options: [
          { text: "He made a mistake in ordering them", feedback: "It was deliberate. He trusted properties over strict weight order." },
          {
            text: "Iodine's properties clearly matched fluorine, chlorine and bromine",
            correct: true,
            feedback: "Yes. Properties mattered more to him than strict atomic-weight order.",
          },
          { text: "Iodine's atomic weight was unknown then", feedback: "Both weights were known. He chose to group by properties." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "His boldest move: for a gap below silicon he predicted **eka-silicon**, with atomic weight 72, density 5.5 g cm⁻³ and an oxide $\\ce{EsO2}$.",
        "Germanium, found in 1886, has atomic weight 72.6, density 5.36 g cm⁻³ and forms $\\ce{GeO2}$. Eka-aluminium turned out to be gallium (1875).",
      ],
    },
    {
      type: "chat",
      messages: [
        "Mendeleev's table still had loose ends. Hydrogen fitted with the alkali metals and the halogens alike, and isotopes (unknown then) would each need their own box, since they differ in atomic weight.",
        "A few pairs, like Co/Ni and Ar/K, sat in the wrong order by weight. All of these vanish once elements are ordered by atomic number, which is the next topic.",
      ],
    },
    {
      type: "explain-it",
      id: "early-classification.explain-merits",
      prompt: "Why was Mendeleev's table accepted when earlier attempts like Newlands' octaves were not?",
      modelAnswer:
        "Newlands' octaves only worked up to calcium. Mendeleev's table worked across all known elements because he grouped elements by similar properties, even if it meant breaking the atomic-weight order (Te before I). He left gaps for undiscovered elements and predicted their properties, such as eka-silicon and eka-aluminium. When germanium and gallium were discovered with almost exactly those properties, his table was convincing.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "1-mark",
          kind: "written",
          id: "early-classification.exam-law",
          question: "State Mendeleev's periodic law.",
          modelAnswer: "The properties of the elements are a periodic function of their atomic weights.",
        },
        {
          format: "assertion-reason",
          kind: "mcq",
          id: "early-classification.exam-ar-octaves",
          question:
            "**Assertion (A):** Newlands' law of octaves was not widely accepted.\n**Reason (R):** It seemed to hold only for elements up to calcium.",
          options: ar(0, [
            "Correct. Its limited range is why it wasn't accepted.",
            "R is the reason for A.",
            "R is true: the pattern breaks down after calcium.",
            "A is true. (He was later awarded the Davy Medal, in 1887.)",
          ]),
        },
        {
          format: "short-answer",
          kind: "written",
          id: "early-classification.exam-merits",
          question: "Give two achievements of Mendeleev's periodic table.",
          modelAnswer:
            "(1) He left gaps for undiscovered elements and predicted their properties (eka-aluminium → gallium, eka-silicon → germanium).\n(2) He grouped elements by similar properties, even placing some out of atomic-weight order (Te before I), and corrected some doubtful atomic weights.",
        },
        {
          format: "challenge",
          kind: "mcq",
          id: "early-classification.exam-eka",
          question: "The element Mendeleev called eka-silicon is now known as:",
          options: [
            { text: "Gallium", feedback: "Gallium was eka-aluminium." },
            { text: "Germanium", correct: true, feedback: "Yes. Discovered in 1886, matching his predictions closely." },
            { text: "Tin", feedback: "Tin was already known. Eka-silicon was the missing element just below silicon." },
            { text: "Scandium", feedback: "Scandium was eka-boron." },
          ],
        },
      ],
    },
    {
      type: "cheatsheet",
      definitions: [
        { term: "Döbereiner's triads (1829)", meaning: "Groups of three similar elements in which the middle element's atomic weight is about the average of the other two (Li, Na, K)." },
        { term: "Newlands' law of octaves (1865)", meaning: "When elements are arranged by atomic weight, every eighth element has properties similar to the first. Worked only up to Ca." },
        { term: "Mendeleev's periodic law (1869)", meaning: "The properties of elements are a periodic function of their atomic weights." },
      ],
      points: [
        "Lothar Meyer independently plotted physical properties (atomic volume) against atomic weight.",
        "Mendeleev left gaps and predicted eka-aluminium (gallium) and eka-silicon (germanium).",
        "Eka-silicon predicted: at. wt 72, density 5.5; germanium found: 72.6, 5.36.",
        "He placed Te before I to keep similar elements together, ignoring strict weight order.",
      ],
      mistakes: [
        "Don't say Mendeleev arranged by atomic number.",
        "Don't confuse Newlands' octaves with the modern period length.",
      ],
      examTips: [
        "Know the dates: triads 1829, octaves 1865, Mendeleev 1869.",
        "Mendeleev used **atomic weight**; the modern law uses **atomic number**. Don't mix them up.",
      ],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "early-classification.p-ar-gaps",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "**Assertion (A):** Mendeleev left gaps in his periodic table.\n**Reason (R):** Mendeleev arranged the elements in order of increasing atomic mass.",
      "options": [
        {
          "text": "Both A and R are true, and R is the correct explanation of A.",
          "feedback": "R is true, but it doesn't explain A: the gaps were left for elements he expected to be discovered."
        },
        {
          "text": "Both A and R are true, but R is not the correct explanation of A.",
          "correct": true,
          "feedback": "Correct. Both are true, but R doesn't explain A."
        },
        {
          "text": "A is true, but R is false.",
          "feedback": "R is true."
        },
        {
          "text": "A is false, but R is true.",
          "feedback": "A is true."
        }
      ],
      "form": "assertion-reason"
    },
    {
      "id": "early-classification.p-mendeleev",
      "kind": "written",
      "marks": 3,
      "level": "easy",
      "question": "State Mendeleev's periodic law. Give two merits and one defect of his periodic table.",
      "modelAnswer": "Mendeleev's law: the properties of elements are a periodic function of their atomic masses.\nMerits: he left gaps for undiscovered elements and predicted their properties (for example gallium and germanium), and he corrected doubtful atomic masses.\nDefect: some elements had to be placed in reverse order of atomic mass (for example Ar before K), and isotopes had no proper place."
    },
    {
      "id": "early-classification.p-history-full",
      "kind": "written",
      "marks": 5,
      "level": "average",
      "question": "Trace the development of the periodic table from Döbereiner to the modern periodic law.",
      "modelAnswer": "Döbereiner grouped elements in triads, where the middle element's atomic mass was roughly the average of the other two (for example Li, Na, K).\nNewlands' law of octaves said that, arranged by atomic mass, every eighth element had similar properties; it worked only up to calcium.\nMendeleev arranged elements by atomic mass and similar properties, left gaps for undiscovered elements and predicted their properties.\nMoseley showed that X-ray frequencies depend on atomic number, not atomic mass.\nThis led to the modern periodic law: the properties of elements are a periodic function of their atomic numbers."
    },
  ],
  // practice-bank:end
};
