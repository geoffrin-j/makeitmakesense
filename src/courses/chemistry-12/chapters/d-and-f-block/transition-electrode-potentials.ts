import type { Topic } from "../../schema";
import { ar } from "../shared";

export const transitionElectrodePotentials: Topic = {
  id: "transition-electrode-potentials",
  title: "Standard electrode potentials and reactivity",
  summary: "Why doesn't copper dissolve in dilute acid while zinc fizzes? Why is Cr²⁺ a strong reducing agent and Mn³⁺ a strong oxidising one? The E° values tell the story.",
  minutes: 15,
  screens: [
    {
      type: "hook",
      messages: ["Drop iron, zinc and copper into dilute hydrochloric acid. Iron and zinc release hydrogen; copper does nothing."],
      question: {
        kind: "mcq",
        id: "transition-electrode-potentials.cu",
        question: "What explains copper's behaviour?",
        options: [
          {
            text: "E°(Cu²⁺/Cu) is positive (+0.34 V), so copper can't reduce H⁺ to H₂",
            correct: true,
            feedback: "Yes. It's the only 3d metal with a positive E°(M²⁺/M).",
          },
          { text: "Copper is coated with oxide", feedback: "Even clean copper doesn't react. It's about E°." },
          { text: "Copper is too heavy", feedback: "Mass doesn't decide reactivity." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "E°(M²⁺/M) measures how easily M(s) → M²⁺(aq) happens. Behind it is an energy balance: **enthalpy of atomisation** (solid → gas atoms) plus **ionisation enthalpies** (atoms → gaseous ions), minus the **hydration enthalpy** released when the ions enter water.",
        "Across the 3d series E°(M²⁺/M) generally becomes **less negative**, because the sum of the first and second ionisation enthalpies increases.",
        "Copper is unusual: its high enthalpy of atomisation and high ionisation enthalpies are not balanced by its hydration enthalpy, so E° is positive. That's why copper doesn't liberate H₂ from acids; only oxidising acids such as nitric acid and hot concentrated sulphuric acid dissolve it.",
      ],
    },
    {
      type: "name-it",
      term: "Irregularities in E°(M²⁺/M)",
      statement:
        "E°(M²⁺/M) values are **more negative than expected** for **Mn** and **Zn** because Mn²⁺ (d⁵) and Zn²⁺ (d¹⁰) have specially stable configurations, and for **Ni** because Ni²⁺ has the most negative hydration enthalpy. Copper alone has a **positive** value (+0.34 V).",
    },
    {
      type: "chat",
      messages: [
        "Now the M³⁺/M²⁺ couples. **E°(Mn³⁺/Mn²⁺) = +1.57 V**: very high, because Mn²⁺ is the stable d⁵. So Mn³⁺ is a strong **oxidising** agent (it grabs an electron to become d⁵).",
        "**E°(Fe³⁺/Fe²⁺) = +0.77 V** is comparatively low, because Fe³⁺ is d⁵. **E°(Cr³⁺/Cr²⁺) = −0.41 V**: negative, because Cr³⁺ has a stable half-filled t₂g³ arrangement, so Cr²⁺ is a strong **reducing** agent.",
        "Sc³⁺ (d⁰) and Zn²⁺ (d¹⁰) are stable for the same reason: noble-gas-like or full configurations.",
      ],
    },
    {
      type: "predict",
      messages: ["Cr²⁺ (d⁴) and Fe²⁺ (d⁶) are both M²⁺ ions. E°(Cr³⁺/Cr²⁺) = −0.41 V; E°(Fe³⁺/Fe²⁺) = +0.77 V."],
      question: {
        kind: "mcq",
        id: "transition-electrode-potentials.reducing",
        question: "Which is the stronger reducing agent?",
        options: [
          { text: "Cr²⁺: its oxidation to Cr³⁺ is much more favourable", correct: true, feedback: "Yes. The lower E°(M³⁺/M²⁺), the more easily M²⁺ gives up an electron." },
          { text: "Fe²⁺", feedback: "Fe²⁺ → Fe³⁺ has E° of +0.77 V, so it's a weaker reducer than Cr²⁺." },
          { text: "They're equal", feedback: "Their E° values differ by more than 1 V." },
        ],
      },
    },
    {
      type: "trap",
      messages: ["A student says: \"Mn³⁺ is a strong reducing agent because manganese loses electrons easily.\""],
      question: {
        kind: "mcq",
        id: "transition-electrode-potentials.mn3",
        question: "Is that right?",
        options: [
          {
            text: "No: Mn³⁺ is a strong oxidising agent; it gains an electron to become the stable d⁵ Mn²⁺",
            correct: true,
            feedback: "Yes. E°(Mn³⁺/Mn²⁺) = +1.57 V, a high reduction potential.",
          },
          { text: "Yes, it's a strong reducing agent", feedback: "A high positive E° for M³⁺/M²⁺ means M³⁺ is easily reduced: an oxidising agent." },
          { text: "It is neither", feedback: "It's a strong oxidising agent." },
        ],
      },
    },
    {
      type: "worked",
      problem: "E°(Co³⁺/Co²⁺) = +1.97 V and E°(O₂, H⁺/H₂O) = +1.23 V. Will Co³⁺ be stable in water?",
      steps: [
        "If Co³⁺ oxidises water: cathode Co³⁺ + e⁻ → Co²⁺ (1.97 V); anode 2H₂O → O₂ + 4H⁺ + 4e⁻ (1.23 V).",
        "E°cell = 1.97 − 1.23 $= +0.74$ V, positive.",
        "So the reaction is spontaneous: Co³⁺ oxidises water, releasing oxygen.",
      ],
      answer: "No: aqueous Co³⁺ is reduced to Co²⁺ by water. (Co³⁺ is stable only in complexes.)",
    },
    {
      type: "explain-it",
      id: "transition-electrode-potentials.explain",
      prompt: "Explain why E°(Cu²⁺/Cu) is positive, and why E°(Mn³⁺/Mn²⁺) is very high while E°(Fe³⁺/Fe²⁺) is comparatively low.",
      modelAnswer:
        "E°(M²⁺/M) depends on the enthalpy of atomisation and the ionisation enthalpies needed to form M²⁺(g), balanced against the hydration enthalpy released. For copper, the high enthalpy of atomisation and high ionisation enthalpies are not compensated by its hydration enthalpy, so E°(Cu²⁺/Cu) is positive (+0.34 V) and copper cannot liberate hydrogen from acids. E°(Mn³⁺/Mn²⁺) is very high (+1.57 V) because Mn²⁺ has the stable half-filled 3d⁵ configuration, so Mn³⁺ readily gains an electron. E°(Fe³⁺/Fe²⁺) is comparatively low (+0.77 V) because Fe³⁺ is itself 3d⁵, so it is relatively stable and less eager to be reduced.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "1-mark",
          kind: "written",
          id: "transition-electrode-potentials.exam-acid",
          question: "Why doesn't copper liberate hydrogen from dilute hydrochloric acid?",
          modelAnswer: "E°(Cu²⁺/Cu) is positive (+0.34 V), so copper cannot reduce H⁺ ions to hydrogen.",
        },
        {
          format: "assertion-reason",
          kind: "mcq",
          id: "transition-electrode-potentials.exam-ar",
          question:
            "**Assertion (A):** Cr²⁺ is a strong reducing agent.\n**Reason (R):** Cr³⁺ has a stable half-filled t₂g³ configuration.",
          options: ar(0, [
            "Correct. Cr²⁺ readily loses an electron to reach the stable Cr³⁺.",
            "R explains A.",
            "R is true.",
            "A is true.",
          ]),
        },
        {
          format: "short-answer",
          kind: "written",
          id: "transition-electrode-potentials.exam-zn-mn",
          question: "Why are E°(M²⁺/M) values of Mn and Zn more negative than expected from the trend?",
          modelAnswer: "Mn²⁺ has a stable half-filled 3d⁵ configuration, and Zn²⁺ a stable completely filled 3d¹⁰ configuration.\nThe extra stability of these ions makes their formation more favourable, so E° is more negative.",
        },
        {
          format: "challenge",
          kind: "mcq",
          id: "transition-electrode-potentials.exam-oxid",
          question: "Which ion is the strongest oxidising agent in water? E°(M³⁺/M²⁺): Cr −0.41, Mn +1.57, Fe +0.77, Co +1.97 V.",
          options: [
            { text: "Co³⁺", correct: true, feedback: "Yes. Highest reduction potential." },
            { text: "Mn³⁺", feedback: "Strong, but Co³⁺ is higher still." },
            { text: "Fe³⁺", feedback: "+0.77 V is lower." },
            { text: "Cr³⁺", feedback: "−0.41 V: Cr³⁺ is hard to reduce." },
          ],
        },
      ],
    },
    {
      type: "cheatsheet",
      points: [
        "E°(M²⁺/M) depends on ΔaH + ΔiH₁ + ΔiH₂ − hydration enthalpy; generally less negative across the series.",
        "Cu: only positive E°(M²⁺/M) (+0.34 V); doesn't liberate H₂ from acids.",
        "More negative than expected: Mn (d⁵), Zn (d¹⁰), Ni (largest hydration enthalpy).",
        "E°(M³⁺/M²⁺): Mn +1.57 (Mn³⁺ strong oxidant), Co +1.97 (Co³⁺ oxidises water), Fe +0.77 (Fe³⁺ d⁵), Cr −0.41 (Cr²⁺ strong reductant).",
        "Sc³⁺ (d⁰) and Zn²⁺ (d¹⁰) are especially stable.",
      ],
      mistakes: ["High E°(M³⁺/M²⁺) means M³⁺ is an oxidising agent, not a reducing agent."],
      examTips: ["Explain E° irregularities by naming the stable configuration (d⁰, d⁵, d¹⁰, t₂g³) reached."],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "transition-electrode-potentials.p-cu-acid",
      "kind": "written",
      "marks": 3,
      "level": "easy",
      "question": "Why can't copper liberate hydrogen from dilute acids? How can copper be dissolved?",
      "modelAnswer": "E°(Cu²⁺/Cu) is +0.34 V, positive, the only such value in the 3d series.\nIts high enthalpy of atomisation and ionisation enthalpies are not balanced by its hydration enthalpy, so copper cannot reduce H⁺ to hydrogen.\nCopper dissolves only in oxidising acids, such as nitric acid or hot concentrated sulphuric acid."
    },
    {
      "id": "transition-electrode-potentials.p-reducer",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "Which is the strongest reducing agent? E°(M³⁺/M²⁺): Cr −0.41, Mn +1.57, Fe +0.77, Co +1.97 V.",
      "options": [
        {
          "text": "Co²⁺",
          "feedback": "It has the highest E°, so it's the weakest reducer."
        },
        {
          "text": "Fe²⁺",
          "feedback": "Cr²⁺ is far stronger."
        },
        {
          "text": "Mn²⁺",
          "feedback": "Mn²⁺ (d⁵) is hard to oxidise."
        },
        {
          "text": "Cr²⁺",
          "correct": true,
          "feedback": "The most negative E°(M³⁺/M²⁺)."
        }
      ]
    },
    {
      "id": "transition-electrode-potentials.p-ar-mn3-e",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "**Assertion (A):** E°(Mn³⁺/Mn²⁺) has a large positive value.\n**Reason (R):** Mn³⁺ has a stable half-filled 3d⁵ configuration.",
      "options": [
        {
          "text": "Both A and R are true, and R is the correct explanation of A.",
          "feedback": "R is false: Mn³⁺ is 3d⁴; it's Mn²⁺ that is 3d⁵."
        },
        {
          "text": "Both A and R are true, but R is not the correct explanation of A.",
          "feedback": "R is false."
        },
        {
          "text": "A is true, but R is false.",
          "correct": true,
          "feedback": "Correct. A is true because Mn²⁺ is d⁵, but R misstates the configuration."
        },
        {
          "text": "A is false, but R is true.",
          "feedback": "A is true."
        }
      ],
      "form": "assertion-reason"
    },
    {
      "id": "transition-electrode-potentials.p-ni",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "Why is E°(Ni²⁺/Ni) more negative than expected from the trend across the 3d series?",
      "modelAnswer": "E°(M²⁺/M) depends on the balance between the energy needed to form M²⁺(g) and the hydration enthalpy released.\nNi²⁺ has the most negative hydration enthalpy of the series, which makes its formation in water more favourable, so E° is more negative."
    },
    {
      "id": "transition-electrode-potentials.p-co3",
      "kind": "written",
      "marks": 3,
      "level": "average",
      "question": "E°(Co³⁺/Co²⁺) = +1.97 V and E°(O₂, H⁺/H₂O) = +1.23 V. Is Co³⁺ stable in water? Explain, and say how Co³⁺ can be stabilised.",
      "modelAnswer": "For Co³⁺ oxidising water, E°cell = 1.97 − 1.23 = +0.74 V, which is positive.\nSo the reaction is spontaneous: Co³⁺ oxidises water to oxygen and is reduced to Co²⁺, so it is not stable in water.\nCo³⁺ is stabilised in complexes with strong-field ligands, such as [Co(NH₃)₆]³⁺."
    },
    {
      "id": "transition-electrode-potentials.p-case-e-values",
      "kind": "case",
      "marks": 4,
      "level": "average",
      "passage": "E°(M²⁺/M) values (V): Ti −1.63, V −1.18, Cr −0.90, Mn −1.18, Fe −0.44, Co −0.28, Ni −0.25, Cu +0.34, Zn −0.76.",
      "parts": [
        {
          "kind": "mcq",
          "id": "transition-electrode-potentials.p-case-e-values-1",
          "question": "The general trend across the series is that E°(M²⁺/M)",
          "options": [
            {
              "text": "becomes less negative",
              "correct": true,
              "feedback": "The sum of the first two ionisation enthalpies rises."
            },
            {
              "text": "is always positive",
              "feedback": "Only copper's is positive."
            },
            {
              "text": "stays constant",
              "feedback": "It changes a lot."
            },
            {
              "text": "becomes more negative",
              "feedback": "It rises from −1.63 to +0.34 overall."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "transition-electrode-potentials.p-case-e-values-2",
          "question": "Mn breaks the trend with a more negative value because",
          "options": [
            {
              "text": "Mn is radioactive",
              "feedback": "It isn't."
            },
            {
              "text": "Mn is the smallest atom",
              "feedback": "Size isn't the reason."
            },
            {
              "text": "Mn²⁺ has a full 3d",
              "feedback": "Mn²⁺ is d⁵."
            },
            {
              "text": "Mn²⁺ has a stable half-filled 3d⁵ configuration",
              "correct": true,
              "feedback": "Its formation is favoured."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "transition-electrode-potentials.p-case-e-values-3",
          "question": "Which metal cannot liberate hydrogen from dilute HCl?",
          "options": [
            {
              "text": "Zn",
              "feedback": "Its E° is −0.76 V."
            },
            {
              "text": "Fe",
              "feedback": "Its E° is −0.44 V."
            },
            {
              "text": "Cu",
              "correct": true,
              "feedback": "Positive E°."
            },
            {
              "text": "Ni",
              "feedback": "Its E° is −0.25 V."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "transition-electrode-potentials.p-case-e-values-4",
          "question": "E°(Zn²⁺/Zn) is more negative than expected because",
          "options": [
            {
              "text": "zinc has unpaired d electrons",
              "feedback": "It has none."
            },
            {
              "text": "zinc is very dense",
              "feedback": "Density is irrelevant."
            },
            {
              "text": "Zn²⁺ has a stable full 3d¹⁰ configuration",
              "correct": true,
              "feedback": "Its formation is favoured."
            },
            {
              "text": "Zn²⁺ has a small hydration enthalpy",
              "feedback": "That's not the reason given."
            }
          ]
        }
      ]
    },
    {
      "id": "transition-electrode-potentials.p-e-full",
      "kind": "written",
      "marks": 5,
      "level": "average",
      "question": "Discuss the trend in E°(M²⁺/M) across the 3d series and explain the irregular values for Mn, Ni, Zn and Cu. What do E°(Mn³⁺/Mn²⁺) = +1.57 V and E°(Cr³⁺/Cr²⁺) = −0.41 V tell you about Mn³⁺ and Cr²⁺?",
      "modelAnswer": "E°(M²⁺/M) generally becomes less negative across the series, because the sum of the first and second ionisation enthalpies increases.\nMn and Zn have more negative values than expected, because Mn²⁺ (3d⁵) and Zn²⁺ (3d¹⁰) have specially stable configurations.\nNi has a more negative value because Ni²⁺ has the most negative hydration enthalpy; Cu has a positive value (+0.34 V), because its high atomisation and ionisation enthalpies aren't balanced by hydration.\nThe large positive E°(Mn³⁺/Mn²⁺) shows Mn³⁺ is a strong oxidising agent, readily gaining an electron to become the stable d⁵ Mn²⁺.\nThe negative E°(Cr³⁺/Cr²⁺) shows Cr²⁺ is a strong reducing agent, readily losing an electron to form Cr³⁺ with its stable half-filled t₂g³ level."
    },
    {
      "id": "transition-electrode-potentials.p-disprop",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "E°(Cu⁺/Cu) = +0.52 V and E°(Cu²⁺/Cu⁺) = +0.16 V. In water, Cu⁺",
      "options": [
        {
          "text": "disproportionates to Cu²⁺ and Cu",
          "correct": true,
          "feedback": "E°cell = 0.52 − 0.16 = +0.36 V."
        },
        {
          "text": "is stable indefinitely",
          "feedback": "The positive E°cell shows it disproportionates."
        },
        {
          "text": "is reduced to Cu²⁺",
          "feedback": "Cu⁺ → Cu²⁺ is oxidation."
        },
        {
          "text": "is oxidised to Cu³⁺",
          "feedback": "Copper(III) isn't formed."
        }
      ]
    },
    {
      "id": "transition-electrode-potentials.p-cu-plus",
      "kind": "written",
      "marks": 2,
      "level": "difficult",
      "question": "Why is Cu⁺ unstable in aqueous solution, although Cu⁺ has a stable 3d¹⁰ configuration?",
      "modelAnswer": "Cu²⁺ is smaller and more highly charged than Cu⁺, so its hydration enthalpy is much more negative.\nThis large hydration enthalpy more than compensates for copper's second ionisation enthalpy, so 2Cu⁺ → Cu²⁺ + Cu is favourable in water."
    },
    {
      "id": "transition-electrode-potentials.p-case-m3-m2",
      "kind": "case",
      "marks": 4,
      "level": "difficult",
      "passage": "E°(M³⁺/M²⁺) values (V): Ti −0.37, V −0.26, Cr −0.41, Mn +1.57, Fe +0.77, Co +1.97. E°(O₂, H⁺/H₂O) = +1.23 V.",
      "parts": [
        {
          "kind": "mcq",
          "id": "transition-electrode-potentials.p-case-m3-m2-1",
          "question": "Which M³⁺ ion can oxidise water to oxygen?",
          "options": [
            {
              "text": "Cr³⁺",
              "feedback": "Negative E°."
            },
            {
              "text": "Fe³⁺",
              "feedback": "0.77 < 1.23."
            },
            {
              "text": "Co³⁺",
              "correct": true,
              "feedback": "1.97 > 1.23."
            },
            {
              "text": "Ti³⁺",
              "feedback": "Negative E°."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "transition-electrode-potentials.p-case-m3-m2-2",
          "question": "The most stable +3 ion towards reduction is",
          "options": [
            {
              "text": "Mn³⁺",
              "feedback": "Easily reduced."
            },
            {
              "text": "Cr³⁺",
              "correct": true,
              "feedback": "Most negative E°(M³⁺/M²⁺)."
            },
            {
              "text": "Fe³⁺",
              "feedback": "Positive E°."
            },
            {
              "text": "Co³⁺",
              "feedback": "Most easily reduced."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "transition-electrode-potentials.p-case-m3-m2-3",
          "question": "The low value for Fe compared with Mn is because",
          "options": [
            {
              "text": "Fe is larger",
              "feedback": "It's about configurations."
            },
            {
              "text": "Mn³⁺ is 3d⁵",
              "feedback": "Mn³⁺ is 3d⁴."
            },
            {
              "text": "Fe³⁺ is 3d⁶",
              "feedback": "Fe³⁺ is 3d⁵."
            },
            {
              "text": "Fe³⁺ is 3d⁵, while Mn³⁺ is 3d⁴",
              "correct": true,
              "feedback": "Fe³⁺ is stable; Mn³⁺ wants to become d⁵."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "transition-electrode-potentials.p-case-m3-m2-4",
          "question": "Would Fe³⁺ oxidise iodide (E°(I₂/I⁻) = +0.54 V)?",
          "options": [
            {
              "text": "No reaction is possible",
              "feedback": "It is spontaneous."
            },
            {
              "text": "No: E°cell = −0.23 V",
              "feedback": "Fe³⁺ is the oxidant: 0.77 − 0.54 is positive."
            },
            {
              "text": "Yes: E°cell = +1.31 V",
              "feedback": "Subtract, don't add."
            },
            {
              "text": "Yes: E°cell = +0.23 V",
              "correct": true,
              "feedback": "0.77 − 0.54."
            }
          ]
        }
      ]
    },
  ],
  // practice-bank:end
};
