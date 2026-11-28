import type { Topic } from "../../schema";
import { ar } from "../shared";

export const fission: Topic = {
  id: "fission",
  title: "Nuclear fission",
  summary: "A slow neutron hits uranium-235 and the nucleus splits, releasing about 200 MeV, fifty million times more than burning one carbon atom.",
  minutes: 13,
  screens: [
    {
      type: "hook",
      messages: ["Burning one carbon atom with oxygen releases about 4 eV. Splitting one uranium-235 nucleus releases about 200 MeV."],
      question: {
        kind: "mcq",
        id: "fission.compare",
        question: "Why is the nuclear figure so much larger?",
        options: [
          {
            text: "Nuclear binding energies are millions of times larger than chemical (electron) binding energies",
            correct: true,
            feedback: "Yes. Nucleons are bound with MeV per nucleon; electrons in molecules with only a few eV.",
          },
          { text: "Uranium is a very heavy element", feedback: "Mass alone isn't it; it's the size of nuclear binding energies." },
          { text: "Fission destroys the nucleons", feedback: "Nucleons are conserved. Binding energy changes." },
        ],
      },
    },
    {
      type: "name-it",
      term: "Nuclear fission",
      statement:
        "The splitting of a heavy nucleus into two middle-mass fragments, usually triggered by a neutron, releasing energy and more neutrons. For example:",
      formula: "^1_0\\text{n} + {}^{235}_{92}\\text{U} \\to {}^{236}_{92}\\text{U} \\to {}^{144}_{56}\\text{Ba} + {}^{89}_{36}\\text{Kr} + 3\\,{}^1_0\\text{n}",
    },
    {
      type: "chat",
      messages: [
        "The same reaction can give other fragment pairs, such as $^{133}_{51}$Sb + $^{99}_{41}$Nb + 4n, or $^{140}_{54}$Xe + $^{94}_{38}$Sr + 2n. The fragments are radioactive and emit β particles in turn until they become stable.",
        "Where does ~200 MeV come from? For A = 240, $E_{bn}$ ≈ 7.6 MeV; for two A = 120 fragments, ≈ 8.5 MeV. Gain ≈ 0.9 MeV × 240 ≈ 216 MeV. It appears first as kinetic energy of the fragments and neutrons, and ends as heat.",
      ],
    },
    {
      type: "predict",
      question: {
        kind: "mcq",
        id: "fission.balance",
        question: "In $^1_0$n + $^{235}_{92}$U → $^{140}_{54}$Xe + $^{94}_{38}$Sr + x $^1_0$n, what is x?",
        options: [
          { text: "2", correct: true, feedback: "Yes. Mass numbers: 1 + 235 = 140 + 94 + x, so x = 2. Charges: 92 = 54 + 38 ✓." },
          { text: "3", feedback: "Check: 236 − 140 − 94 = 2." },
          { text: "1", feedback: "Balance the mass numbers: 236 = 234 + x." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "Each fission releases 2 or 3 neutrons, which can cause further fissions. Uncontrolled, the energy release grows explosively, as in an atom bomb. Controlled, so that on average one neutron from each fission causes one more, it gives steady heat in a **nuclear reactor**, used to generate electricity.",
      ],
    },
    {
      type: "trap",
      messages: ["A fission reaction conserves the number of protons and the number of neutrons."],
      question: {
        kind: "mcq",
        id: "fission.mass",
        question: "Then is the total mass after fission the same as before?",
        options: [
          {
            text: "No: the products are slightly lighter; the missing mass (about 0.2 u) is the energy released",
            correct: true,
            feedback: "Yes. 200 MeV ÷ 931.5 MeV/u ≈ 0.21 u of mass becomes energy.",
          },
          { text: "Yes: nucleons are conserved, so mass is too", feedback: "Binding energy changes, so total rest mass falls." },
          { text: "No: the products are heavier", feedback: "Energy is released, so the products are lighter." },
        ],
      },
    },
    {
      type: "worked",
      problem: "A reactor produces 100 MW of power from the fission of U-235, each fission releasing 200 MeV. How many fissions happen each second?",
      steps: [
        "Energy per fission: $200 \\times 10^6 \\times 1.6 \\times 10^{-19}$ $= 3.2 \\times 10^{-11}$ J.",
        "Fissions per second $= \\frac{100 \\times 10^6}{3.2 \\times 10^{-11}}$ $\\approx 3.1 \\times 10^{18}$.",
      ],
      answer: "About 3 × 10¹⁸ fissions per second.",
    },
    {
      type: "explain-it",
      id: "fission.explain",
      prompt: "Explain, using the binding energy curve, why the fission of a heavy nucleus releases energy, and estimate the energy released per fission.",
      modelAnswer:
        "Heavy nuclei like uranium have a binding energy per nucleon of about 7.6 MeV, while middle-mass nuclei around A = 120 have about 8.5 MeV. When a heavy nucleus splits into two middle-mass fragments, the nucleons become more tightly bound, and the increase in binding energy is released. The gain is about 0.9 MeV per nucleon, so for about 240 nucleons roughly 200 MeV is released per fission, mostly as kinetic energy of the fragments, which becomes heat.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "1-mark",
          kind: "written",
          id: "fission.exam-energy",
          question: "About how much energy is released in the fission of one U-235 nucleus?",
          modelAnswer: "About 200 MeV.",
        },
        {
          format: "assertion-reason",
          kind: "mcq",
          id: "fission.exam-ar-neutrons",
          question:
            "**Assertion (A):** Fission of U-235 can sustain itself as a chain reaction.\n**Reason (R):** Each fission releases 2 or 3 neutrons, which can cause further fissions.",
          options: ar(0, [
            "Correct. The released neutrons keep the reaction going.",
            "R explains A.",
            "R is true.",
            "Both are true.",
          ]),
        },
        {
          format: "short-answer",
          kind: "written",
          id: "fission.exam-uses",
          question: "Distinguish between the use of fission in a nuclear reactor and in an atom bomb.",
          modelAnswer: "In a reactor the fission is controlled so that it proceeds at a steady rate, giving a steady output of heat for electricity.\nIn an atom bomb the fission is uncontrolled, so the number of fissions multiplies rapidly and an enormous amount of energy is released almost instantly.",
        },
        {
          format: "challenge",
          kind: "mcq",
          id: "fission.exam-kg",
          question: "Roughly how much energy is released by complete fission of 1 kg of U-235 (200 MeV each, N_A = 6 × 10²³ mol⁻¹)?",
          options: [
            { text: "8 × 10¹³ J", correct: true, feedback: "Yes. (1000/235) × 6 × 10²³ nuclei × 3.2 × 10⁻¹¹ J ≈ 8.2 × 10¹³ J." },
            { text: "8 × 10⁷ J", feedback: "Count the nuclei: about 2.6 × 10²⁴." },
            { text: "3.2 × 10⁻¹¹ J", feedback: "That's one fission." },
            { text: "9 × 10¹⁶ J", feedback: "That's complete conversion of 1 kg of mass; fission converts only about 0.1%." },
          ],
        },
      ],
    },
    {
      type: "cheatsheet",
      definitions: [{ term: "Nuclear fission", meaning: "Splitting of a heavy nucleus into two middle-mass nuclei, usually triggered by a neutron, with release of energy and neutrons." }],
      formulas: [
        { tex: "^1_0\\text{n} + {}^{235}_{92}\\text{U} \\to {}^{144}_{56}\\text{Ba} + {}^{89}_{36}\\text{Kr} + 3\\,{}^1_0\\text{n}", note: "About 200 MeV." },
      ],
      points: [
        "Energy ≈ 0.9 MeV × 240 ≈ 200 MeV per fission; appears as KE of fragments, then heat.",
        "Fragments are radioactive (β emitters).",
        "Reactor: controlled chain reaction; atom bomb: uncontrolled.",
        "Balance both A and Z in fission equations.",
      ],
      mistakes: ["Don't say mass is conserved in fission."],
      examTips: ["Use the binding energy curve to explain the energy release."],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "fission.p-define",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "What is nuclear fission? Give one example.",
      "modelAnswer": "Nuclear fission is the splitting of a heavy nucleus into two middle-mass nuclei, usually triggered by a neutron, with the release of energy and neutrons.\nFor example, ¹n + ²³⁵U → ¹⁴⁴Ba + ⁸⁹Kr + 3 ¹n, releasing about 200 MeV."
    },
    {
      "id": "fission.p-case-reactor",
      "kind": "case",
      "marks": 4,
      "level": "easy",
      "passage": "In a nuclear power station, U-235 nuclei absorb slow neutrons and split. Each fission releases about 200 MeV and 2 or 3 neutrons. The rate of fission is kept steady.",
      "parts": [
        {
          "kind": "mcq",
          "id": "fission.p-case-reactor-1",
          "question": "The energy first appears as",
          "options": [
            {
              "text": "light",
              "feedback": "Mostly kinetic energy."
            },
            {
              "text": "electrical energy",
              "feedback": "That's produced later by generators."
            },
            {
              "text": "chemical energy",
              "feedback": "It's nuclear."
            },
            {
              "text": "kinetic energy of the fragments and neutrons",
              "correct": true,
              "feedback": "It becomes heat."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "fission.p-case-reactor-2",
          "question": "The released neutrons can",
          "options": [
            {
              "text": "stop all fission",
              "feedback": "They sustain it."
            },
            {
              "text": "cause further fissions",
              "correct": true,
              "feedback": "A chain reaction."
            },
            {
              "text": "turn into protons immediately",
              "feedback": "They cause more fissions."
            },
            {
              "text": "only escape",
              "feedback": "Some cause further fissions."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "fission.p-case-reactor-3",
          "question": "Keeping the rate steady distinguishes a reactor from",
          "options": [
            {
              "text": "the Sun",
              "feedback": "The Sun uses fusion."
            },
            {
              "text": "a battery",
              "feedback": "Batteries are chemical."
            },
            {
              "text": "an X-ray tube",
              "feedback": "Not related."
            },
            {
              "text": "an atom bomb",
              "correct": true,
              "feedback": "There the chain reaction is uncontrolled."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "fission.p-case-reactor-4",
          "question": "The energy comes from",
          "options": [
            {
              "text": "burning uranium",
              "feedback": "It's nuclear, not chemical."
            },
            {
              "text": "an increase in binding energy per nucleon",
              "correct": true,
              "feedback": "Products are more tightly bound."
            },
            {
              "text": "the neutron's kinetic energy",
              "feedback": "Slow neutrons carry little energy."
            },
            {
              "text": "destruction of nucleons",
              "feedback": "Nucleons are conserved."
            }
          ]
        }
      ]
    },
    {
      "id": "fission.p-neutrons-x",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "In ¹₀n + ²³⁵₉₂U → ¹⁴⁰₅₄Xe + ⁹⁴₃₈Sr + x ¹₀n, x is",
      "options": [
        {
          "text": "1",
          "feedback": "236 = 140 + 94 + x."
        },
        {
          "text": "2",
          "correct": true,
          "feedback": "236 − 234."
        },
        {
          "text": "4",
          "feedback": "x = 2."
        },
        {
          "text": "3",
          "feedback": "Balance the mass numbers."
        }
      ]
    },
    {
      "id": "fission.p-estimate",
      "kind": "written",
      "marks": 3,
      "level": "average",
      "question": "Estimate the energy released when a nucleus of mass number 240 (E_bn ≈ 7.6 MeV) splits into two nuclei of mass number 120 (E_bn ≈ 8.5 MeV). How much mass is converted?",
      "modelAnswer": "The binding energy per nucleon increases by 8.5 − 7.6 = 0.9 MeV.\nFor 240 nucleons, the energy released is 240 × 0.9 ≈ 216 MeV (about 200 MeV).\nThe mass converted is about 216/931.5 ≈ 0.23 u."
    },
    {
      "id": "fission.p-full-fission",
      "kind": "written",
      "marks": 5,
      "level": "average",
      "question": "Explain nuclear fission with an equation. Show why it releases about 200 MeV per fission. Explain what a chain reaction is and how fission is used in reactors and bombs.",
      "modelAnswer": "In fission a heavy nucleus such as ²³⁵U absorbs a neutron and splits into two middle-mass fragments: ¹n + ²³⁵U → ¹⁴⁴Ba + ⁸⁹Kr + 3 ¹n.\nThe binding energy per nucleon rises from about 7.6 MeV to about 8.5 MeV, a gain of about 0.9 MeV for each of 240 nucleons, so about 200 MeV is released.\nEach fission releases 2 or 3 neutrons, which can cause further fissions: a chain reaction.\nIn a nuclear reactor the chain reaction is controlled so that it proceeds steadily, giving heat to generate electricity.\nIn an atom bomb the chain reaction is uncontrolled and releases enormous energy almost instantly."
    },
    {
      "id": "fission.p-power",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "A 1000 MW reactor runs on fissions of 200 MeV each. The number of fissions per second is about",
      "options": [
        {
          "text": "5 × 10⁶",
          "feedback": "Convert MeV to joules first."
        },
        {
          "text": "3 × 10¹⁶",
          "feedback": "Check the powers of ten: 1000 MW = 10⁹ W."
        },
        {
          "text": "3 × 10¹⁹",
          "correct": true,
          "feedback": "10⁹/(3.2 × 10⁻¹¹)."
        },
        {
          "text": "3.2 × 10⁻¹¹",
          "feedback": "That's the energy per fission in J."
        }
      ]
    },
    {
      "id": "fission.p-kg",
      "kind": "written",
      "marks": 3,
      "level": "difficult",
      "question": "Find the energy released by complete fission of 1 kg of ²³⁵U, if each fission releases 200 MeV (N_A = 6.02 × 10²³ mol⁻¹). How many kilograms of coal (3 × 10⁷ J/kg) would give the same energy?",
      "modelAnswer": "The number of nuclei is (1000/235) × 6.02 × 10²³ ≈ 2.56 × 10²⁴.\nThe energy is 2.56 × 10²⁴ × 200 × 1.6 × 10⁻¹³ J ≈ 8.2 × 10¹³ J.\nThat equals the energy from about 8.2 × 10¹³/(3 × 10⁷) ≈ 2.7 × 10⁶ kg of coal."
    },
    {
      "id": "fission.p-case-fragments",
      "kind": "case",
      "marks": 4,
      "level": "difficult",
      "passage": "Three possible fission reactions of ²³⁶U (formed when ²³⁵U absorbs a neutron): (1) → ¹⁴⁴₅₆Ba + ⁸⁹₃₆Kr + 3n; (2) → ¹³³₅₁Sb + ⁹⁹₄₁Nb + xn; (3) → ¹⁴⁰₅₄Xe + ⁹⁴₃₈Sr + 2n.",
      "parts": [
        {
          "kind": "mcq",
          "id": "fission.p-case-fragments-1",
          "question": "In reaction (2), x is",
          "options": [
            {
              "text": "3",
              "feedback": "Balance A: 236 = 232 + x."
            },
            {
              "text": "4",
              "correct": true,
              "feedback": "236 − 133 − 99."
            },
            {
              "text": "1",
              "feedback": "x = 4."
            },
            {
              "text": "2",
              "feedback": "x = 4."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "fission.p-case-fragments-2",
          "question": "In every reaction, the atomic numbers of the fragments add up to",
          "options": [
            {
              "text": "it varies",
              "feedback": "It's always 92."
            },
            {
              "text": "236",
              "feedback": "That's A."
            },
            {
              "text": "92",
              "correct": true,
              "feedback": "Charge is conserved."
            },
            {
              "text": "90",
              "feedback": "Z must stay 92."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "fission.p-case-fragments-3",
          "question": "The fragments are typically",
          "options": [
            {
              "text": "completely stable",
              "feedback": "They are neutron-rich and β-active."
            },
            {
              "text": "uranium isotopes",
              "feedback": "They are middle-mass elements."
            },
            {
              "text": "radioactive, emitting β particles in turn",
              "correct": true,
              "feedback": "They have too many neutrons."
            },
            {
              "text": "alpha emitters only",
              "feedback": "They emit β particles."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "fission.p-case-fragments-4",
          "question": "Each reaction releases about",
          "options": [
            {
              "text": "2000 MeV",
              "feedback": "About 200 MeV."
            },
            {
              "text": "2 MeV",
              "feedback": "Far more: about 200 MeV."
            },
            {
              "text": "13.6 eV",
              "feedback": "That's an atomic energy."
            },
            {
              "text": "200 MeV",
              "correct": true,
              "feedback": "All move to E_bn ≈ 8.5 MeV."
            }
          ]
        }
      ]
    },
  ],
  // practice-bank:end
};
