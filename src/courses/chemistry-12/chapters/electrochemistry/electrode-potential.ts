import type { Topic } from "../../schema";
import { ar } from "../shared";

export const electrodePotential: Topic = {
  id: "electrode-potential",
  title: "Electrode potential and the standard hydrogen electrode",
  summary: "You can't measure one electrode's potential alone, so chemists agreed on a zero: the hydrogen electrode. Every other half-cell is measured against it.",
  minutes: 17,
  screens: [
    {
      type: "hook",
      messages: ["A voltmeter always has two leads. To measure the \"potential\" of a zinc electrode, where do you put the second lead?"],
      question: {
        kind: "mcq",
        id: "electrode-potential.reference",
        question: "What's the way out?",
        options: [
          {
            text: "Pair it with a reference electrode agreed to have zero potential, and measure the cell",
            correct: true,
            feedback: "Yes. Only differences can be measured, so we fix one electrode as the zero.",
          },
          { text: "Touch the second lead to the solution", feedback: "That creates a second electrode–solution interface with its own unknown potential." },
          { text: "Use a more sensitive voltmeter", feedback: "Sensitivity doesn't help. A single electrode's potential can't be measured on its own." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "At each electrode, metal and ions settle into a balance that leaves a potential difference across the boundary: the **electrode potential**. When all concentrations are 1 M (and gases at 1 bar) at 298 K, it's the **standard electrode potential**, $E^\\circ$.",
        "The agreed zero is the **standard hydrogen electrode** (SHE): a platinum foil coated with platinum black, dipped in 1 M H⁺ with pure hydrogen gas at 1 bar bubbling over it. Its reaction is $\\ce{H+(aq) + e- -> 1/2 H2(g)}$, and its potential is set at 0.00 V at all temperatures.",
      ],
    },
    {
      type: "name-it",
      term: "Standard electrode potential",
      statement:
        "The **standard electrode potential** $E^\\circ$ of a half-cell is the potential of a cell in which that half-cell (all species at unit concentration, 298 K) is the cathode and the standard hydrogen electrode is the anode. By convention it is written as a **reduction potential**. Then $E^\\circ_{\\text{cell}} = E^\\circ_{\\text{right}} - E^\\circ_{\\text{left}}$ = $E^\\circ_{\\text{cathode}} - E^\\circ_{\\text{anode}}$.",
    },
    {
      type: "chat",
      messages: [
        "Pair SHE with Cu²⁺/Cu: copper is reduced, and the cell reads 0.34 V, so $E^\\circ_{\\ce{Cu^2+/Cu}} = +0.34$ V. A positive value means the ion is **more easily reduced** than H⁺.",
        "Pair SHE with Zn²⁺/Zn: now zinc is oxidised and hydrogen ions are reduced. The cell reads 0.76 V with SHE as the positive side, so $E^\\circ_{\\ce{Zn^2+/Zn}} = -0.76$ V. Negative means the metal is **more easily oxidised** than hydrogen.",
        "List all half-cells by $E^\\circ$ and you get the **electrochemical series**. At the top, F₂ (+2.87 V) is the strongest oxidising agent; at the bottom, Li (−3.05 V) is the strongest reducing agent.",
      ],
    },
    {
      type: "predict",
      messages: ["$E^\\circ_{\\ce{Zn^2+/Zn}} = -0.76$ V and $E^\\circ_{\\ce{Cu^2+/Cu}} = +0.34$ V."],
      question: {
        kind: "mcq",
        id: "electrode-potential.daniell",
        question: "What is $E^\\circ_{\\text{cell}}$ for the Daniell cell?",
        options: [
          { text: "1.10 V", correct: true, feedback: "Yes. 0.34 − (−0.76) = 1.10 V, with copper as the cathode." },
          { text: "−0.42 V", feedback: "You've added them. Use $E^\\circ_{\\text{cathode}} - E^\\circ_{\\text{anode}}$." },
          { text: "−1.10 V", feedback: "Subtract anode from cathode: copper (+0.34) is the cathode." },
        ],
      },
    },
    {
      type: "visual",
      visual: "galvanic-cell",
      caption: "Pick two half-cells. The one with the higher reduction potential becomes the cathode; the cell potential is the difference.",
    },
    {
      type: "trap",
      messages: ["To get 2 Ag⁺ + 2e⁻ → 2Ag from Ag⁺ + e⁻ → Ag ($E^\\circ$ = +0.80 V), a student doubles $E^\\circ$ to 1.60 V."],
      question: {
        kind: "mcq",
        id: "electrode-potential.intensive",
        question: "Is that right?",
        options: [
          {
            text: "No: E° is an intensive property and stays +0.80 V whatever the multiplier",
            correct: true,
            feedback: "Yes. Potential is energy per unit charge, so doubling both energy and charge leaves it unchanged.",
          },
          { text: "Yes: twice the electrons, twice the potential", feedback: "Twice the charge carries twice the energy; the potential (their ratio) is the same." },
          { text: "No: it halves to 0.40 V", feedback: "It doesn't change at all." },
        ],
      },
    },
    {
      type: "worked",
      problem: "Using $E^\\circ_{\\ce{Mg^2+/Mg}} = -2.36$ V and $E^\\circ_{\\ce{Ag+/Ag}} = +0.80$ V, find $E^\\circ_{\\text{cell}}$ for $\\ce{Mg + 2Ag+ -> Mg^2+ + 2Ag}$ and say whether it's spontaneous.",
      steps: [
        "Magnesium is oxidised (anode); silver ions are reduced (cathode).",
        "$E^\\circ_{\\text{cell}} = E^\\circ_{\\text{cathode}} - E^\\circ_{\\text{anode}}$ $= 0.80 - (-2.36)$ $= 3.16$ V.",
        "E° is intensive, so the factor 2 for silver doesn't change 0.80 V. A positive $E^\\circ_{\\text{cell}}$ means the reaction is spontaneous.",
      ],
      answer: "$E^\\circ_{\\text{cell}} = 3.16$ V; spontaneous as written.",
    },
    {
      type: "explain-it",
      id: "electrode-potential.explain",
      prompt: "Describe the standard hydrogen electrode and explain how it is used to find the standard electrode potential of the Zn²⁺/Zn electrode.",
      modelAnswer:
        "The standard hydrogen electrode is a platinum electrode coated with platinum black, dipped in a 1 M solution of H⁺ ions with pure hydrogen gas at 1 bar bubbled through it; its potential is taken as zero at all temperatures. To find E° for Zn²⁺/Zn, a zinc rod in 1 M Zn²⁺ is connected to the SHE through a salt bridge at 298 K. Zinc is oxidised and H⁺ is reduced, and the cell potential is 0.76 V with the hydrogen electrode positive. Since E°cell = E°(SHE) − E°(Zn²⁺/Zn) = 0.76 V, the standard reduction potential of zinc is −0.76 V.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "1-mark",
          kind: "written",
          id: "electrode-potential.exam-store",
          question: "Can copper sulphate solution be stored in a zinc pot? ($E^\\circ_{\\ce{Zn^2+/Zn}} = -0.76$ V, $E^\\circ_{\\ce{Cu^2+/Cu}} = +0.34$ V)",
          modelAnswer: "No. Zinc has a lower reduction potential, so it would be oxidised and reduce Cu²⁺ to copper, dissolving the pot.",
        },
        {
          format: "assertion-reason",
          kind: "mcq",
          id: "electrode-potential.exam-ar-f2",
          question:
            "**Assertion (A):** Fluorine is the strongest oxidising agent.\n**Reason (R):** Fluorine has the most negative standard reduction potential.",
          options: ar(2, [
            "R is false: F₂ has the most positive E° (+2.87 V).",
            "R is false.",
            "Correct. A is true, but its E° is the most positive, not negative.",
            "A is true.",
          ]),
        },
        {
          format: "short-answer",
          kind: "written",
          id: "electrode-potential.exam-calc",
          question: "Calculate E°cell for $\\ce{Ni(s) | Ni^2+(aq)}$ ‖ $\\ce{Ag+(aq) | Ag(s)}$. ($E^\\circ_{\\ce{Ni^2+/Ni}} = -0.25$ V, $E^\\circ_{\\ce{Ag+/Ag}} = +0.80$ V)",
          modelAnswer: "E°cell = E°(cathode) − E°(anode) = 0.80 − (−0.25).\nE°cell = 1.05 V.",
        },
        {
          format: "challenge",
          kind: "mcq",
          id: "electrode-potential.exam-reductant",
          question: "Given E° values: Cr³⁺/Cr −0.74 V, Fe²⁺/Fe −0.44 V, Ni²⁺/Ni −0.25 V, Cu²⁺/Cu +0.34 V. The strongest reducing agent is",
          options: [
            { text: "Cr", correct: true, feedback: "Yes. Most negative E°: the metal most easily oxidised." },
            { text: "Cu", feedback: "Cu has the most positive E°: weakest reducing agent of these." },
            { text: "Cu²⁺", feedback: "Cu²⁺ is an oxidising agent." },
            { text: "Fe", feedback: "Cr's E° is more negative than Fe's." },
          ],
        },
      ],
    },
    {
      type: "cheatsheet",
      definitions: [
        { term: "Electrode potential", meaning: "The potential difference between an electrode and its electrolyte." },
        { term: "Standard electrode potential (E°)", meaning: "The reduction potential of a half-cell with all species at unit concentration (gases 1 bar) at 298 K, measured against the SHE." },
        { term: "Standard hydrogen electrode", meaning: "Pt (platinum black) in 1 M H⁺ with H₂ at 1 bar; E° = 0 at all temperatures." },
        { term: "Electrochemical series", meaning: "Half-cells arranged in order of standard reduction potential." },
      ],
      formulas: [{ tex: "E^\\circ_{\\text{cell}} = E^\\circ_{\\text{cathode}} - E^\\circ_{\\text{anode}}", note: "Both as reduction potentials." }],
      points: [
        "Positive E°: easier to reduce than H⁺ (Cu²⁺/Cu +0.34). Negative E°: easier to oxidise (Zn²⁺/Zn −0.76).",
        "Strongest oxidising agent F₂ (+2.87 V); strongest reducing agent Li (−3.05 V).",
        "E° is intensive: don't multiply it by stoichiometric coefficients.",
        "E°cell > 0: reaction spontaneous as written.",
      ],
      mistakes: ["Don't add the two E° values; subtract anode from cathode.", "Don't double E° when doubling a half-equation."],
      examTips: ["Decide the anode first (lower E°), then subtract."],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "electrode-potential.p-she-zero",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "The standard electrode potential of the standard hydrogen electrode is taken as",
      "options": [
        {
          "text": "1.00 V",
          "feedback": "It's defined as zero."
        },
        {
          "text": "−0.059 V",
          "feedback": "That's −0.059 × pH for pH 1, not the SHE."
        },
        {
          "text": "0.00 V at all temperatures",
          "correct": true,
          "feedback": "It's the agreed reference."
        },
        {
          "text": "0.00 V at 298 K only",
          "feedback": "By convention it is zero at all temperatures."
        }
      ]
    },
    {
      "id": "electrode-potential.p-ar-intensive",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "**Assertion (A):** The standard electrode potential of a half-cell doubles when its half-equation is multiplied by 2.\n**Reason (R):** Standard electrode potential is an intensive property.",
      "options": [
        {
          "text": "Both A and R are true, and R is the correct explanation of A.",
          "feedback": "A is false: E° doesn't change."
        },
        {
          "text": "Both A and R are true, but R is not the correct explanation of A.",
          "feedback": "A is false."
        },
        {
          "text": "A is true, but R is false.",
          "feedback": "A is false, R is true."
        },
        {
          "text": "A is false, but R is true.",
          "correct": true,
          "feedback": "Correct. A is false because E° is intensive (R)."
        }
      ],
      "form": "assertion-reason"
    },
    {
      "id": "electrode-potential.p-she",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "Describe the standard hydrogen electrode.",
      "modelAnswer": "It is a platinum electrode coated with platinum black, dipped in a solution of 1 M H⁺ ions, with pure hydrogen gas at 1 bar bubbled through it.\nIts electrode reaction is H⁺(aq) + e⁻ → ½H₂(g), and its standard potential is taken as zero at all temperatures."
    },
    {
      "id": "electrode-potential.p-cell-calc",
      "kind": "written",
      "marks": 3,
      "level": "easy",
      "question": "For the cell $\\ce{Zn(s) | Zn^2+(aq)}$ ‖ $\\ce{Ag+(aq) | Ag(s)}$, write the electrode reactions and calculate E°cell. ($E^\\circ_{\\ce{Zn^2+/Zn}}$ = −0.76 V, $E^\\circ_{\\ce{Ag+/Ag}}$ = +0.80 V)",
      "modelAnswer": "At the anode zinc is oxidised: Zn → Zn²⁺ + 2e⁻.\nAt the cathode silver ions are reduced: 2Ag⁺ + 2e⁻ → 2Ag.\nE°cell = E°(cathode) − E°(anode) = 0.80 − (−0.76) = 1.56 V."
    },
    {
      "id": "electrode-potential.p-series-full",
      "kind": "written",
      "marks": 5,
      "level": "easy",
      "question": "What is the standard electrode potential? Explain how it is measured using the standard hydrogen electrode, taking the Cu²⁺/Cu electrode as an example. What is the electrochemical series, and how does it show the strongest oxidising and reducing agents?",
      "modelAnswer": "The standard electrode potential is the reduction potential of a half-cell when all species are at unit concentration (gases at 1 bar) at 298 K.\nIt is measured by connecting the half-cell to a standard hydrogen electrode, whose potential is taken as zero, through a salt bridge.\nWith Cu²⁺/Cu, copper ions are reduced and H₂ is oxidised; the cell gives 0.34 V with copper positive, so E°(Cu²⁺/Cu) = +0.34 V.\nThe electrochemical series lists half-cells in order of their standard reduction potentials.\nThe species with the most positive E° (F₂, +2.87 V) is the strongest oxidising agent, and the one with the most negative E° (Li, −3.05 V) is the strongest reducing agent."
    },
    {
      "id": "electrode-potential.p-fe-reducer",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "E° (V): Fe³⁺/Fe²⁺ +0.77, Fe²⁺/Fe −0.44, Zn²⁺/Zn −0.76, Cu²⁺/Cu +0.34, Ag⁺/Ag +0.80. Which metal can reduce Fe³⁺ to Fe²⁺ but cannot reduce Fe²⁺ to Fe?",
      "options": [
        {
          "text": "Fe",
          "feedback": "Iron reduces Fe³⁺, but it is the Fe²⁺/Fe couple itself, so the question doesn't apply."
        },
        {
          "text": "Zn",
          "feedback": "Zinc (−0.76) can reduce Fe²⁺ to Fe as well."
        },
        {
          "text": "Ag",
          "feedback": "Ag⁺/Ag (+0.80) is above Fe³⁺/Fe²⁺, so silver can't reduce Fe³⁺."
        },
        {
          "text": "Cu",
          "correct": true,
          "feedback": "+0.34 lies between −0.44 and +0.77."
        }
      ]
    },
    {
      "id": "electrode-potential.p-case-reactivity",
      "kind": "case",
      "marks": 4,
      "level": "difficult",
      "passage": "Standard reduction potentials (V): Li⁺/Li −3.05, Mg²⁺/Mg −2.36, Al³⁺/Al −1.66, Zn²⁺/Zn −0.76, Ni²⁺/Ni −0.25, Cu²⁺/Cu +0.34, Ag⁺/Ag +0.80, Br₂/Br⁻ +1.09, Cl₂/Cl⁻ +1.36, F₂/F⁻ +2.87.",
      "parts": [
        {
          "kind": "mcq",
          "id": "electrode-potential.p-case-reactivity-1",
          "question": "The strongest reducing agent in the list is",
          "options": [
            {
              "text": "Mg²⁺",
              "feedback": "Ions here are oxidising agents."
            },
            {
              "text": "Ag",
              "feedback": "Ag is a weak reducing agent."
            },
            {
              "text": "F⁻",
              "feedback": "F⁻ is the weakest reducing agent."
            },
            {
              "text": "Li",
              "correct": true,
              "feedback": "Most negative E°."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "electrode-potential.p-case-reactivity-2",
          "question": "Which can oxidise Br⁻ to Br₂ under standard conditions?",
          "options": [
            {
              "text": "Cu²⁺",
              "feedback": "0.34 V is too low."
            },
            {
              "text": "Cl₂",
              "correct": true,
              "feedback": "E°(Cl₂/Cl⁻) is higher than E°(Br₂/Br⁻)."
            },
            {
              "text": "Zn²⁺",
              "feedback": "Zn²⁺ is a very weak oxidising agent."
            },
            {
              "text": "Ag⁺",
              "feedback": "0.80 V is below 1.09 V."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "electrode-potential.p-case-reactivity-3",
          "question": "Can nickel displace copper from CuSO₄ solution?",
          "options": [
            {
              "text": "No, metals never displace each other",
              "feedback": "More reactive metals displace less reactive ones."
            },
            {
              "text": "No, E°cell = −0.59 V",
              "feedback": "Ni is the anode: 0.34 − (−0.25) is positive."
            },
            {
              "text": "Yes, E°cell = +0.09 V",
              "feedback": "Subtract a negative: 0.34 + 0.25."
            },
            {
              "text": "Yes, E°cell = +0.59 V",
              "correct": true,
              "feedback": "0.34 − (−0.25)."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "electrode-potential.p-case-reactivity-4",
          "question": "Which metal could NOT be used to make hydrogen from dilute acid?",
          "options": [
            {
              "text": "Nickel",
              "feedback": "Nickel's E° is below zero."
            },
            {
              "text": "Zinc",
              "feedback": "Zinc reduces H⁺."
            },
            {
              "text": "Magnesium",
              "feedback": "Magnesium reduces H⁺."
            },
            {
              "text": "Copper",
              "correct": true,
              "feedback": "E° is above zero, so Cu can't reduce H⁺."
            }
          ]
        }
      ]
    },
  ],
  // practice-bank:end
};
