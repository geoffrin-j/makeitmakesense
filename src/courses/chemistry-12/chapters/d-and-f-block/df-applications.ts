import type { Topic } from "../../schema";
import { ar } from "../shared";

export const dfApplications: Topic = {
  id: "df-applications",
  title: "Applications of d- and f-block elements",
  summary: "Steel girders, dry cells, polythene, margarine and photographic film all depend on d- and f-block metals and their compounds.",
  minutes: 12,
  screens: [
    {
      type: "hook",
      messages: ["Polythene carry bags are made by polymerising ethene. Without a catalyst it needs enormous pressures; with a Ziegler catalyst it runs under mild conditions."],
      question: {
        kind: "mcq",
        id: "df-applications.ziegler",
        question: "What is a Ziegler catalyst based on?",
        options: [
          {
            text: "TiCl₄ with Al(CH₃)₃ (an aluminium alkyl)",
            correct: true,
            feedback: "Yes. A titanium compound, a transition metal at work.",
          },
          { text: "Finely divided iron", feedback: "That's the Haber process catalyst." },
          { text: "V₂O₅", feedback: "That's for the contact process." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "**Iron and steel** are the most important construction materials. Making them involves reducing iron oxides, removing impurities, and adding carbon and alloying metals such as Cr, Mn and Ni.",
        "**Special compounds**: TiO in the pigment industry; MnO₂ in dry cells. The battery industry also needs Zn and Ni/Cd.",
        "**Coinage metals**: Cu, Ag and Au (group 11) were traditionally used for coins; today many coins use copper-coated steel or copper–nickel alloys.",
      ],
    },
    // REVIEW: the 2026-27 book says the Wacker process oxidises "ethyne"; the Wacker process oxidises ethene, which is used here.
    {
      type: "name-it",
      term: "Industrial catalysts",
      statement:
        "**V₂O₅**: oxidation of SO₂ to SO₃ (contact process, sulphuric acid). **TiCl₄ + Al(CH₃)₃** (Ziegler catalyst): polythene. **Iron**: ammonia from N₂ and H₂ (Haber process). **Nickel**: hydrogenation of oils to fats. **PdCl₂**: oxidation of ethene to ethanal (Wacker process). **Nickel complexes**: polymerisation of alkynes and other organic compounds such as benzene.",
    },
    {
      type: "predict",
      messages: ["Vegetable ghee (vanaspati) is made by adding hydrogen to liquid vegetable oils."],
      question: {
        kind: "mcq",
        id: "df-applications.ni",
        question: "Which catalyst is used?",
        options: [
          { text: "Nickel", correct: true, feedback: "Yes. Nickel catalyses hydrogenation of C=C bonds in oils." },
          { text: "Platinum black in fuel cells", feedback: "Platinum is used in fuel cells, not for making ghee." },
          { text: "V₂O₅", feedback: "That's for SO₂ oxidation." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "The **photographic industry** relies on the light sensitivity of **silver bromide**, AgBr.",
        "From the f-block: **mischmetall** for lighter flints, bullets and shells; mixed lanthanoid oxides as catalysts in petroleum cracking; lanthanoid oxides as phosphors in screens. Actinoids such as uranium and plutonium are fuels in nuclear reactors.",
      ],
    },
    {
      type: "trap",
      messages: ["A student matches: \"Haber process: V₂O₅; contact process: iron.\""],
      question: {
        kind: "mcq",
        id: "df-applications.swap",
        question: "What's the correct match?",
        options: [
          { text: "Haber: iron; contact: V₂O₅", correct: true, feedback: "Yes. Fe for ammonia; V₂O₅ for SO₂ → SO₃." },
          { text: "Haber: nickel; contact: platinum", feedback: "Iron is used in the Haber process; V₂O₅ in the contact process today." },
          { text: "Both use V₂O₅", feedback: "Different processes, different catalysts." },
        ],
      },
    },
    {
      type: "worked",
      problem: "Match each process to its catalyst and the transition-metal property that makes it work: (a) Haber process, (b) contact process, (c) hydrogenation of oils.",
      steps: [
        "(a) Haber: finely divided iron. Its surface adsorbs N₂ and H₂, weakening their bonds.",
        "(b) Contact: V₂O₅. Vanadium switches between +5 and +4 as it oxidises SO₂ and is re-oxidised by O₂.",
        "(c) Hydrogenation: nickel. H₂ and the oil adsorb on the nickel surface, which brings them together.",
      ],
      answer: "Fe (surface adsorption), V₂O₅ (variable oxidation state), Ni (surface adsorption).",
    },
    {
      type: "explain-it",
      id: "df-applications.explain",
      prompt: "Give four industrial uses of d- or f-block elements or their compounds as catalysts, and two other important uses.",
      modelAnswer:
        "Vanadium(V) oxide catalyses the oxidation of SO₂ to SO₃ in the contact process for sulphuric acid. Finely divided iron catalyses the Haber process for making ammonia from nitrogen and hydrogen. Nickel catalyses the hydrogenation of vegetable oils to fats, and TiCl₄ with Al(CH₃)₃ forms the Ziegler catalyst used to make polythene; PdCl₂ catalyses the Wacker oxidation to ethanal. Other uses: iron and steel are the most important construction materials, MnO₂ is used in dry cells, silver bromide in photography, and mischmetall (a lanthanoid–iron alloy) in lighter flints.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "1-mark",
          kind: "written",
          id: "df-applications.exam-agbr",
          question: "Which silver compound is used in photography?",
          modelAnswer: "Silver bromide, AgBr.",
        },
        {
          format: "assertion-reason",
          kind: "mcq",
          id: "df-applications.exam-ar",
          question:
            "**Assertion (A):** MnO₂ is used in dry cells.\n**Reason (R):** Iron is used as a catalyst in the Haber process.",
          options: ar(1, [
            "R doesn't explain A: both are true but unrelated.",
            "Correct. Both true; R is about a different use.",
            "R is true.",
            "A is true.",
          ]),
        },
        {
          format: "short-answer",
          kind: "written",
          id: "df-applications.exam-two",
          question: "Name the catalyst used in (a) the Wacker process and (b) the manufacture of polythene.",
          modelAnswer: "(a) Palladium(II) chloride, PdCl₂, in the Wacker process.\n(b) The Ziegler catalyst, TiCl₄ with Al(CH₃)₃, for polythene.",
        },
        {
          format: "challenge",
          kind: "mcq",
          id: "df-applications.exam-ti",
          question: "TiO is used mainly in",
          options: [
            { text: "the pigment industry", correct: true, feedback: "Yes." },
            { text: "dry cells", feedback: "That's MnO₂." },
            { text: "photography", feedback: "That's AgBr." },
            { text: "lighter flints", feedback: "That's mischmetall." },
          ],
        },
      ],
    },
    {
      type: "cheatsheet",
      points: [
        "Iron and steel: construction (with C, Cr, Mn, Ni).",
        "TiO: pigments. MnO₂: dry cells. Zn, Ni/Cd: batteries. AgBr: photography.",
        "Catalysts: V₂O₅ (contact), Fe (Haber), Ni (hydrogenation), TiCl₄ + Al(CH₃)₃ (Ziegler, polythene), PdCl₂ (Wacker, ethanal), Ni complexes (polymerisation).",
        "f-block: mischmetall (flints, bullets); lanthanoid oxides (cracking catalysts, phosphors); U, Pu (nuclear fuels).",
      ],
      mistakes: ["Don't swap the Haber (Fe) and contact (V₂O₅) catalysts."],
      examTips: ["Learn catalysts as pairs: process → catalyst."],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "df-applications.p-ar-v2o5",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "**Assertion (A):** V₂O₅ is used as a catalyst in the contact process.\n**Reason (R):** Vanadium is an element of the 3d series.",
      "options": [
        {
          "text": "Both A and R are true, and R is the correct explanation of A.",
          "feedback": "R doesn't explain A: V₂O₅ works because vanadium changes oxidation state easily."
        },
        {
          "text": "Both A and R are true, but R is not the correct explanation of A.",
          "correct": true,
          "feedback": "Correct. Both true, but R isn't the reason."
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
      "id": "df-applications.p-case-industry",
      "kind": "case",
      "marks": 4,
      "level": "easy",
      "passage": "A chemistry teacher shows a chart of industrial processes: ammonia (Haber process), sulphuric acid (contact process), vanaspati ghee (hydrogenation of oils) and polythene.",
      "parts": [
        {
          "kind": "mcq",
          "id": "df-applications.p-case-industry-1",
          "question": "The catalyst for the Haber process is",
          "options": [
            {
              "text": "V₂O₅",
              "feedback": "That's the contact process."
            },
            {
              "text": "PdCl₂",
              "feedback": "That's the Wacker process."
            },
            {
              "text": "nickel",
              "feedback": "That's hydrogenation."
            },
            {
              "text": "iron",
              "correct": true,
              "feedback": "Finely divided iron."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "df-applications.p-case-industry-2",
          "question": "The catalyst for the contact process is",
          "options": [
            {
              "text": "TiCl₄ + Al(CH₃)₃",
              "feedback": "That's polythene."
            },
            {
              "text": "V₂O₅",
              "correct": true,
              "feedback": "Oxidation of SO₂ to SO₃."
            },
            {
              "text": "iron",
              "feedback": "That's ammonia."
            },
            {
              "text": "AgBr",
              "feedback": "That's photography."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "df-applications.p-case-industry-3",
          "question": "Vanaspati ghee is made using",
          "options": [
            {
              "text": "V₂O₅",
              "feedback": "That's for sulphuric acid."
            },
            {
              "text": "nickel",
              "correct": true,
              "feedback": "Hydrogenation catalyst."
            },
            {
              "text": "copper",
              "feedback": "Nickel is used."
            },
            {
              "text": "zinc",
              "feedback": "Nickel is used."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "df-applications.p-case-industry-4",
          "question": "The Ziegler catalyst for polythene contains",
          "options": [
            {
              "text": "MnO₂",
              "feedback": "That's for dry cells."
            },
            {
              "text": "TiCl₄ and Al(CH₃)₃",
              "correct": true,
              "feedback": "A titanium compound with an aluminium alkyl."
            },
            {
              "text": "Fe and Mo",
              "feedback": "That's a Haber promoter mix."
            },
            {
              "text": "Pt and Rh",
              "feedback": "Those are car exhaust catalysts."
            }
          ]
        }
      ]
    },
  ],
  // practice-bank:end
};
