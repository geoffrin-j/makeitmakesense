import type { Topic } from "../../schema";
import { ar } from "../shared";

export const iupacNames: Topic = {
  id: "iupac-names",
  title: "Naming elements beyond 100",
  summary: "Two countries gave element 104 two different names. Now new elements get an automatic name from their number.",
  minutes: 9,
  screens: [
    {
      type: "hook",
      messages: [
        "American scientists called element 104 rutherfordium. Soviet scientists, who also claimed it, called it kurchatovium.",
      ],
      question: {
        kind: "mcq",
        id: "iupac-names.dispute",
        question: "How does IUPAC avoid such disputes now?",
        options: [
          {
            text: "A temporary name is built from the atomic number itself",
            correct: true,
            feedback: "Yes. Until a discovery is confirmed and named officially, the element gets a systematic name from its digits.",
          },
          { text: "The first country to announce it picks the name", feedback: "That's what caused the dispute. IUPAC now uses a neutral, automatic name first." },
          { text: "New elements are only numbered, never named", feedback: "They do get official names eventually; the systematic name is temporary." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "Each digit has a root: 0 **nil**, 1 **un**, 2 **bi**, 3 **tri**, 4 **quad**, 5 **pent**, 6 **hex**, 7 **sept**, 8 **oct**, 9 **enn**.",
        "Write the roots in the order of the digits and add **-ium**. The symbol is the first letters of the roots.",
      ],
    },
    {
      type: "predict",
      messages: ["Element 120: digits 1, 2, 0."],
      question: {
        kind: "mcq",
        id: "iupac-names.z120",
        question: "What is its systematic name?",
        options: [
          { text: "Unbinilium (Ubn)", correct: true, feedback: "Yes. un + bi + nil + ium." },
          { text: "Unbiumnil (Ubn)", feedback: "Roots go in digit order, and -ium comes only at the very end." },
          { text: "Bitwonilium (Btn)", feedback: "Use the Latin/Greek roots: 1 is un, 2 is bi, 0 is nil." },
        ],
      },
    },
    {
      type: "name-it",
      term: "IUPAC systematic names",
      statement:
        "For elements with atomic number above 100, the name is made from the numerical roots for its digits, in order, followed by **-ium**. The symbol uses the first letters of the roots. When the official name is approved, it replaces the systematic one.",
    },
    {
      type: "trap",
      messages: ["Two spelling rules catch people out: drop the final \"i\" of **bi** and **tri** before \"ium\", and drop the final \"n\" of **enn** before \"nil\"."],
      question: {
        kind: "mcq",
        id: "iupac-names.z112",
        question: "Element 112's systematic name is:",
        options: [
          { text: "Ununbiium", feedback: "\"bi\" + \"ium\" loses one i: bium." },
          { text: "Ununbium", correct: true, feedback: "Yes. Symbol Uub. Its official name is copernicium (Cn)." },
          { text: "Unbiunium", feedback: "Keep the digit order: 1, 1, 2 gives un-un-bi." },
        ],
      },
    },
    {
      type: "worked",
      problem: "Give the IUPAC systematic name and symbol for elements (a) 109 and (b) 116.",
      steps: [
        "(a) 109 → digits 1, 0, 9 → un + nil + enn + ium. 'enn' keeps its n here because it isn't followed by 'nil'.",
        "So: **unnilennium**, symbol **Une** (first letters u, n, e).",
        "(b) 116 → 1, 1, 6 → un + un + hex + ium = **ununhexium**, symbol **Uuh**.",
      ],
      answer: "(a) Unnilennium, Une (official name meitnerium, Mt); (b) ununhexium, Uuh (official name livermorium, Lv). Every element up to 118 now has an official name.",
    },
    {
      type: "explain-it",
      id: "iupac-names.explain-why",
      prompt: "Why did IUPAC introduce systematic names for new elements?",
      modelAnswer:
        "New heavy elements are made in tiny amounts, and different laboratories sometimes claimed the same discovery and gave it different names (element 104 was called both rutherfordium and kurchatovium). To avoid confusion, IUPAC gives each new element a temporary name derived directly from its atomic number until the discovery is confirmed and an official name is approved.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "1-mark",
          kind: "written",
          id: "iupac-names.exam-101",
          question: "Write the IUPAC systematic name and symbol of the element with atomic number 101.",
          modelAnswer: "Unnilunium, Unu. (Official name: mendelevium, Md.)",
        },
        {
          format: "assertion-reason",
          kind: "mcq",
          id: "iupac-names.exam-ar-temp",
          question:
            "**Assertion (A):** The systematic name of an element is replaced once its official name is approved.\n**Reason (R):** Systematic names are temporary names derived from the atomic number.",
          options: ar(0, [
            "Correct. They exist only until the official name is agreed.",
            "R explains A: being temporary is why they're replaced.",
            "R is true.",
            "A is true: e.g. ununbium became copernicium.",
          ]),
        },
        {
          format: "short-answer",
          kind: "written",
          id: "iupac-names.exam-names",
          question: "Give the systematic names and symbols for elements 107 and 115.",
          modelAnswer: "107: unnilseptium, Uns (official: bohrium, Bh).\n115: ununpentium, Uup (official: moscovium, Mc).",
        },
        {
          format: "challenge",
          kind: "mcq",
          id: "iupac-names.exam-118",
          question: "The systematic symbol for element 118 was:",
          options: [
            { text: "Uuo", correct: true, feedback: "Yes. Ununoctium. Its official name is oganesson, Og." },
            { text: "Uuu", feedback: "That's 111. 118 ends in 8: oct." },
            { text: "Uue", feedback: "That would be 119 (enn = 9)." },
            { text: "Uoc", feedback: "The symbol takes one letter from each root: u, u, o." },
          ],
        },
      ],
    },
    {
      type: "cheatsheet",
      definitions: [
        {
          term: "IUPAC systematic name",
          meaning: "A temporary name for an element with Z > 100, made from the numerical roots of its digits plus '-ium'.",
        },
      ],
      points: [
        "Roots: 0 nil, 1 un, 2 bi, 3 tri, 4 quad, 5 pent, 6 hex, 7 sept, 8 oct, 9 enn.",
        "Symbol: first letter of each root (Ubn for 120).",
        "'bi'/'tri' + 'ium' → 'bium'/'trium'; 'enn' + 'nil' → 'ennil'.",
        "Examples: 101 unnilunium (Unu) → Md; 104 unnilquadium (Unq) → Rf; 112 ununbium (Uub) → Cn; 118 ununoctium (Uuo) → Og.",
      ],
      mistakes: [
        "Don't forget the 'ium' ending.",
      ],
      examTips: [
        "Write both the name and the symbol; examiners usually ask for both.",
        "Capitalise only the first letter of the symbol: Uub, not UUB.",
      ],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "iupac-names.p-z120",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "Give the IUPAC temporary name and symbol for the element with atomic number 120.",
      "modelAnswer": "Digits 1, 2, 0 are un, bi, nil, so the name is unbinilium (adding -ium).\nThe symbol is made of the first letters of the roots: Ubn."
    },
    {
      "id": "iupac-names.p-naming-rules",
      "kind": "written",
      "marks": 3,
      "level": "average",
      "question": "Explain how IUPAC temporary names are formed for elements with atomic number above 100, and name the elements with Z = 109 and Z = 114.",
      "modelAnswer": "Each digit of the atomic number has a root: 0 nil, 1 un, 2 bi, 3 tri, 4 quad, 5 pent, 6 hex, 7 sept, 8 oct, 9 enn; the roots are joined in order and -ium is added, with the symbol made from their first letters.\nFor Z = 109 the roots are un, nil, enn, giving unnilennium, symbol Une.\nFor Z = 114 they are un, un, quad, giving ununquadium, symbol Uuq (this element is now named flerovium)."
    },
  ],
  // practice-bank:end
};
