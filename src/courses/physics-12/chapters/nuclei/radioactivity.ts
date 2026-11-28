import type { Topic } from "../../schema";
import { ar } from "../shared";

export const radioactivity: Topic = {
  id: "radioactivity",
  title: "Radioactivity: alpha, beta and gamma decay",
  summary: "Becquerel left uranium salts wrapped in black paper on a photographic plate. The plate was fogged: the uranium was giving out radiation by itself.",
  minutes: 11,
  screens: [
    {
      type: "hook",
      messages: ["In 1896 Becquerel wrapped a uranium compound in black paper, separated it from a photographic plate by a piece of silver, and left it for hours. The developed plate was blackened."],
      question: {
        kind: "mcq",
        id: "radioactivity.becquerel",
        question: "What did this show?",
        options: [
          {
            text: "The uranium gave out penetrating radiation on its own, from its nuclei",
            correct: true,
            feedback: "Yes: radioactivity. It needs no light or energy input; unstable nuclei decay spontaneously.",
          },
          { text: "Sunlight leaked through the paper", feedback: "The paper blocked light. The radiation came from the uranium itself." },
          { text: "The plate was faulty", feedback: "It happened repeatedly: uranium emits radiation." },
        ],
      },
    },
    {
      type: "name-it",
      term: "Radioactive decay",
      statement:
        "Radioactivity is a nuclear phenomenon in which an **unstable nucleus decays** spontaneously, giving out radiation. Three types occur in nature:",
    },
    {
      type: "chat",
      messages: [
        "**Alpha (α) decay:** a helium nucleus, $^4_2$He, is emitted. The nucleus loses 2 protons and 2 neutrons: Z falls by 2, A by 4. Example: $^{238}_{92}$U → $^{234}_{90}$Th + $^4_2$He.",
        "**Beta (β) decay:** an electron (β⁻) or a positron (β⁺, same mass as an electron but charge +e) is emitted. A stays the same; Z rises by 1 (β⁻) or falls by 1 (β⁺).",
        "**Gamma (γ) decay:** a high-energy photon (hundreds of keV or more) is emitted as an excited nucleus drops to a lower energy state. Neither Z nor A changes.",
      ],
    },
    {
      type: "predict",
      question: {
        kind: "mcq",
        id: "radioactivity.alpha",
        question: "$^{226}_{88}$Ra undergoes alpha decay. The daughter nucleus is:",
        options: [
          { text: "$^{222}_{86}$Rn", correct: true, feedback: "Yes. A falls by 4 and Z by 2: radon-222." },
          { text: "$^{226}_{86}$Rn", feedback: "Alpha decay also lowers A by 4." },
          { text: "$^{222}_{88}$Ra", feedback: "Z also falls by 2: it's a different element." },
          { text: "$^{226}_{89}$Ac", feedback: "That would be β⁻ decay." },
        ],
      },
    },
    {
      type: "trap",
      messages: ["$^{60}_{27}$Co emits a β⁻ particle."],
      question: {
        kind: "mcq",
        id: "radioactivity.beta",
        question: "What is the daughter nucleus?",
        options: [
          { text: "$^{60}_{28}$Ni", correct: true, feedback: "Yes. A neutron turns into a proton (emitting an electron): Z rises by 1, A unchanged." },
          { text: "$^{60}_{26}$Fe", feedback: "β⁻ raises Z; β⁺ would lower it." },
          { text: "$^{59}_{27}$Co", feedback: "Beta decay doesn't change A." },
        ],
      },
    },
    {
      type: "worked",
      problem: "Thorium-232 ($^{232}_{90}\\text{Th}$) emits an alpha particle; the daughter then emits a β⁻ particle. Identify each new nucleus. (Z: Ra 88, Ac 89, Th 90)",
      steps: [
        "Alpha decay removes $^4_2\\text{He}$: A falls by 4 and Z by 2.",
        "$^{232}_{90}\\text{Th} \\to {}^{228}_{88}\\text{Ra} + {}^4_2\\text{He}$: radium-228.",
        "β⁻ decay turns a neutron into a proton: A stays the same, Z rises by 1.",
        "$^{228}_{88}\\text{Ra} \\to {}^{228}_{89}\\text{Ac} + e^- + \\bar\\nu$: actinium-228. Check: A and Z balance on both sides.",
      ],
      answer: "Radium-228, then actinium-228.",
    },
    {
      type: "explain-it",
      id: "radioactivity.explain",
      prompt: "Describe the three types of radioactive decay and how each changes the atomic number and mass number of the nucleus.",
      modelAnswer:
        "In alpha decay the nucleus emits a helium nucleus ⁴₂He, so its atomic number falls by 2 and its mass number by 4. In beta decay it emits an electron (β⁻), raising the atomic number by 1, or a positron (β⁺), lowering it by 1; the mass number is unchanged in both. In gamma decay an excited nucleus emits a high-energy photon as it drops to a lower energy state, so neither the atomic number nor the mass number changes.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "1-mark",
          kind: "written",
          id: "radioactivity.exam-positron",
          question: "What is a positron?",
          modelAnswer: "A particle with the same mass as an electron but with charge +e.",
        },
        {
          format: "assertion-reason",
          kind: "mcq",
          id: "radioactivity.exam-ar-gamma",
          question:
            "**Assertion (A):** Gamma decay does not change the atomic number or mass number of a nucleus.\n**Reason (R):** In gamma decay, a photon is emitted as the nucleus moves from an excited state to a lower energy state.",
          options: ar(0, [
            "Correct. Only energy leaves, no nucleons.",
            "R explains A.",
            "R is true.",
            "Both are true.",
          ]),
        },
        {
          format: "short-answer",
          kind: "written",
          id: "radioactivity.exam-equations",
          question: "Complete the decays: (a) $^{238}_{92}$U → ? + $^4_2$He, (b) $^{32}_{15}$P → ? + e⁻.",
          modelAnswer: "(a) ²³⁸₉₂U → ²³⁴₉₀Th + ⁴₂He: A falls by 4 and Z by 2.\n(b) ³²₁₅P → ³²₁₆S + e⁻ (+ antineutrino): A unchanged, Z rises by 1.",
        },
        {
          format: "challenge",
          kind: "mcq",
          id: "radioactivity.exam-chain",
          question: "A nucleus $^{A}_{Z}$X emits one α particle and then two β⁻ particles. The final nucleus is:",
          options: [
            { text: "$^{A-4}_{Z}$X (an isotope of the original)", correct: true, feedback: "Yes. α: Z − 2, A − 4; two β⁻: Z + 2." },
            { text: "$^{A-4}_{Z-2}$Y", feedback: "Add the two β⁻ decays: Z goes back up by 2." },
            { text: "$^{A}_{Z}$X", feedback: "The α removed 4 from A." },
            { text: "$^{A-4}_{Z+2}$Y", feedback: "α lowers Z by 2 first." },
          ],
        },
      ],
    },
    {
      type: "cheatsheet",
      definitions: [
        { term: "Radioactivity", meaning: "Spontaneous decay of an unstable nucleus, emitting α, β or γ radiation." },
        { term: "Positron", meaning: "A particle with the electron's mass and charge +e." },
      ],
      formulas: [
        { tex: "^A_Z\\text{X} \\to {}^{A-4}_{Z-2}\\text{Y} + {}^4_2\\text{He}", note: "Alpha decay." },
        { tex: "^A_Z\\text{X} \\to {}^{A}_{Z+1}\\text{Y} + e^-", note: "β⁻ decay (A unchanged)." },
        { tex: "^A_Z\\text{X} \\to {}^{A}_{Z-1}\\text{Y} + e^+", note: "β⁺ decay." },
      ],
      points: ["Discovered by Becquerel (1896) with uranium salts.", "γ decay: photon of hundreds of keV or more; Z and A unchanged."],
      mistakes: ["Don't change A in beta decay.", "Don't forget Z falls by 2 in alpha decay."],
      examTips: ["Check that A and Z balance on both sides of a decay equation."],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "radioactivity.p-alpha-is",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "An alpha particle is",
      "options": [
        {
          "text": "an electron",
          "feedback": "That's a β⁻ particle."
        },
        {
          "text": "a neutron",
          "feedback": "It is ⁴₂He."
        },
        {
          "text": "a helium nucleus",
          "correct": true,
          "feedback": "Two protons and two neutrons."
        },
        {
          "text": "a photon",
          "feedback": "That's γ radiation."
        }
      ]
    },
    {
      "id": "radioactivity.p-case-becquerel",
      "kind": "case",
      "marks": 4,
      "level": "easy",
      "passage": "In 1896 Becquerel found that a uranium compound wrapped in black paper fogged a photographic plate. Later work showed three kinds of radiation from radioactive nuclei: alpha, beta and gamma.",
      "parts": [
        {
          "kind": "mcq",
          "id": "radioactivity.p-case-becquerel-1",
          "question": "The radiation came from",
          "options": [
            {
              "text": "the photographic plate",
              "feedback": "The plate detected it."
            },
            {
              "text": "sunlight",
              "feedback": "The paper blocked light."
            },
            {
              "text": "unstable nuclei decaying",
              "correct": true,
              "feedback": "Radioactivity is nuclear."
            },
            {
              "text": "electrons in the atoms",
              "feedback": "It's from the nuclei."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "radioactivity.p-case-becquerel-2",
          "question": "In alpha decay, the mass number",
          "options": [
            {
              "text": "rises by 4",
              "feedback": "Nucleons leave."
            },
            {
              "text": "falls by 4",
              "correct": true,
              "feedback": "A ⁴He nucleus leaves."
            },
            {
              "text": "is unchanged",
              "feedback": "That's beta or gamma decay."
            },
            {
              "text": "falls by 2",
              "feedback": "That's the change in Z."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "radioactivity.p-case-becquerel-3",
          "question": "In β⁻ decay, the atomic number",
          "options": [
            {
              "text": "is unchanged",
              "feedback": "That's gamma."
            },
            {
              "text": "falls by 2",
              "feedback": "That's alpha."
            },
            {
              "text": "rises by 1",
              "correct": true,
              "feedback": "A neutron becomes a proton."
            },
            {
              "text": "falls by 1",
              "feedback": "That's β⁺."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "radioactivity.p-case-becquerel-4",
          "question": "Gamma rays are",
          "options": [
            {
              "text": "helium nuclei",
              "feedback": "That's alpha."
            },
            {
              "text": "high-energy photons",
              "correct": true,
              "feedback": "From excited nuclei."
            },
            {
              "text": "neutrons",
              "feedback": "They're photons."
            },
            {
              "text": "electrons",
              "feedback": "That's beta."
            }
          ]
        }
      ]
    },
    {
      "id": "radioactivity.p-ar-beta-a",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "**Assertion (A):** The mass number of a nucleus does not change in beta decay.\n**Reason (R):** In beta decay, the total number of nucleons stays the same as a neutron turns into a proton (or vice versa).",
      "options": [
        {
          "text": "Both A and R are true, and R is the correct explanation of A.",
          "correct": true,
          "feedback": "Correct. A counts nucleons, which don't change."
        },
        {
          "text": "Both A and R are true, but R is not the correct explanation of A.",
          "feedback": "R explains A."
        },
        {
          "text": "A is true, but R is false.",
          "feedback": "R is true."
        },
        {
          "text": "Both A and R are false.",
          "feedback": "Both are true."
        }
      ],
      "form": "assertion-reason"
    },
    {
      "id": "radioactivity.p-decays",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "Write the products of (a) alpha decay of ²²⁶₈₈Ra and (b) β⁻ decay of ¹⁴₆C.",
      "modelAnswer": "(a) ²²⁶₈₈Ra → ²²²₈₆Rn + ⁴₂He: A falls by 4 and Z by 2.\n(b) ¹⁴₆C → ¹⁴₇N + e⁻ (+ antineutrino): A unchanged and Z rises by 1."
    },
    {
      "id": "radioactivity.p-full-ra",
      "kind": "written",
      "marks": 5,
      "level": "average",
      "question": "What is radioactivity? Describe α, β and γ decay with an example of each, stating how Z and A change.",
      "modelAnswer": "Radioactivity is the spontaneous decay of unstable nuclei with the emission of radiation, discovered by Becquerel in 1896.\nIn alpha decay a ⁴₂He nucleus is emitted, so Z falls by 2 and A by 4; for example ²³⁸₉₂U → ²³⁴₉₀Th + ⁴₂He.\nIn β⁻ decay an electron is emitted, so Z rises by 1 and A is unchanged; for example ⁶⁰₂₇Co → ⁶⁰₂₈Ni + e⁻.\nIn β⁺ decay a positron is emitted, so Z falls by 1 and A is unchanged.\nIn gamma decay an excited nucleus emits a high-energy photon, so neither Z nor A changes."
    },
    {
      "id": "radioactivity.p-chain",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "A nucleus emits one α particle and two β⁻ particles. Its atomic number",
      "options": [
        {
          "text": "is unchanged",
          "correct": true,
          "feedback": "−2 then +2."
        },
        {
          "text": "rises by 2",
          "feedback": "The α takes 2 away first."
        },
        {
          "text": "falls by 2",
          "feedback": "The two β⁻ add 2 back."
        },
        {
          "text": "falls by 4",
          "feedback": "Z changes by −2 + 2."
        }
      ]
    },
    {
      "id": "radioactivity.p-sequence",
      "kind": "written",
      "marks": 3,
      "level": "difficult",
      "question": "²³⁸₉₂U decays by emitting one α particle, then two β⁻ particles. Find the final nucleus and its relation to the original.",
      "modelAnswer": "After α decay: ²³⁴₉₀Th (A − 4, Z − 2).\nAfter two β⁻ decays, Z rises by 2 and A is unchanged: ²³⁴₉₂U.\nThe final nucleus is ²³⁴U, an isotope of the original uranium (same Z, A smaller by 4)."
    },
  ],
  // practice-bank:end
};
