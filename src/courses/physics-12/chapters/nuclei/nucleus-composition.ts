import type { Topic } from "../../schema";
import { ar } from "../shared";

export const nucleusComposition: Topic = {
  id: "nucleus-composition",
  title: "Atomic masses and the composition of the nucleus",
  summary: "Chlorine's atomic mass is 35.46, not a whole number. It's a mix of two kinds of chlorine atom with different numbers of neutrons.",
  minutes: 13,
  screens: [
    {
      type: "hook",
      messages: ["The periodic table gives chlorine's atomic mass as 35.46 u. Yet every chlorine nucleus contains a whole number of protons and neutrons."],
      question: {
        kind: "mcq",
        id: "nucleus-composition.chlorine",
        question: "How can the average come out at 35.46?",
        options: [
          {
            text: "Natural chlorine is a mixture of atoms of mass about 35 u and 37 u",
            correct: true,
            feedback: "Yes. About 75.4% is chlorine-35 and 24.6% chlorine-37: isotopes. The weighted average is 35.46 u.",
          },
          { text: "Chlorine nuclei contain fractions of protons", feedback: "Protons and neutrons come whole. It's an average over isotopes." },
          { text: "Electrons add the extra 0.46 u", feedback: "Electrons are far too light. It's a mixture of isotopes." },
        ],
      },
    },
    {
      type: "name-it",
      term: "Atomic mass unit",
      statement:
        "Atomic masses are measured in **atomic mass units (u)**: one twelfth of the mass of a carbon-12 atom. In this unit, a hydrogen atom has mass 1.007825 u, a neutron 1.008665 u and a proton 1.007276 u.",
      formula: "1\\ \\text{u} = \\frac{\\text{mass of one } ^{12}\\text{C atom}}{12} = 1.660539 \\times 10^{-27}\\ \\text{kg}",
    },
    {
      type: "chat",
      messages: [
        "A nucleus contains **protons** (charge +e) and **neutrons** (no charge), together called **nucleons**. The neutron was discovered by James Chadwick in 1932: beryllium bombarded with alpha particles gave out neutral radiation that could knock protons out of paraffin.",
        "A free neutron is unstable (it decays into a proton, an electron and an antineutrino, with a mean life of about 1000 s), but it is stable inside a nucleus.",
      ],
    },
    {
      type: "name-it",
      term: "Atomic number, neutron number, mass number",
      statement:
        "**Z** = number of protons (atomic number); **N** = number of neutrons; **A = Z + N** = mass number (total nucleons). A nuclide is written $^A_Z\\text{X}$, e.g. $^{197}_{79}\\text{Au}$ has 79 protons and 118 neutrons.",
    },
    {
      type: "predict",
      question: {
        kind: "mcq",
        id: "nucleus-composition.isotopes",
        question: "$^{1}_{1}\\text{H}$, $^{2}_{1}\\text{H}$ and $^{3}_{1}\\text{H}$ are:",
        options: [
          { text: "isotopes: same Z, different A", correct: true, feedback: "Yes. Hydrogen, deuterium and tritium: same chemistry, different masses." },
          { text: "isobars: same A, different Z", feedback: "Their A differs; Z is the same." },
          { text: "isotones: same N", feedback: "N is 0, 1, 2: different." },
        ],
      },
    },
    {
      type: "name-it",
      term: "Isotopes, isobars, isotones",
      statement:
        "**Isotopes**: same Z, different N (e.g. ³⁵Cl and ³⁷Cl); same chemical properties. **Isobars**: same A, different Z (e.g. $^3_1$H and $^3_2$He). **Isotones**: same N, different Z (e.g. $^{198}_{80}$Hg and $^{197}_{79}$Au, both N = 118).",
    },
    {
      type: "trap",
      messages: ["$^{14}_{6}\\text{C}$ and $^{14}_{7}\\text{N}$."],
      question: {
        kind: "mcq",
        id: "nucleus-composition.isobars",
        question: "What are they to each other?",
        options: [
          { text: "Isobars", correct: true, feedback: "Yes. Same A = 14, different Z." },
          { text: "Isotopes", feedback: "Isotopes share Z. These share A." },
          { text: "Isotones", feedback: "N is 8 for carbon-14 but 7 for nitrogen-14." },
        ],
      },
    },
    {
      type: "explain-it",
      id: "nucleus-composition.explain",
      prompt: "Define isotopes, isobars and isotones with one example each.",
      modelAnswer:
        "Isotopes are nuclides of the same element with the same atomic number Z but different neutron numbers, so different mass numbers, for example ¹H, ²H and ³H, or ³⁵Cl and ³⁷Cl. Isobars have the same mass number A but different atomic numbers, for example ³H and ³He. Isotones have the same number of neutrons N but different Z, for example ¹⁹⁸Hg and ¹⁹⁷Au, which both have 118 neutrons.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "1-mark",
          kind: "written",
          id: "nucleus-composition.exam-count",
          question: "How many protons and neutrons are there in $^{235}_{92}\\text{U}$?",
          modelAnswer: "92 protons and 235 − 92 = 143 neutrons.",
        },
        {
          format: "assertion-reason",
          kind: "mcq",
          id: "nucleus-composition.exam-ar-chem",
          question:
            "**Assertion (A):** Isotopes of an element have the same chemical properties.\n**Reason (R):** Isotopes have the same number of electrons and the same electronic structure.",
          options: ar(0, [
            "Correct. Chemistry depends on electrons, which are set by Z.",
            "R explains A.",
            "R is true.",
            "Both are true.",
          ]),
        },
        {
          format: "short-answer",
          kind: "written",
          id: "nucleus-composition.exam-average",
          question: "Lithium has two isotopes, ⁶Li (6.015 u, 7.5%) and ⁷Li (7.016 u, 92.5%). Find the atomic mass of natural lithium.",
          modelAnswer: "Average mass = 0.075 × 6.015 + 0.925 × 7.016.\n= 0.451 + 6.490 ≈ 6.941 u.",
        },
        {
          format: "challenge",
          kind: "mcq",
          id: "nucleus-composition.exam-isotones",
          question: "Which pair are isotones?",
          options: [
            { text: "$^{13}_{6}$C and $^{14}_{7}$N", correct: true, feedback: "Yes. Both have N = 7." },
            { text: "$^{12}_{6}$C and $^{13}_{6}$C", feedback: "Those are isotopes." },
            { text: "$^{14}_{6}$C and $^{14}_{7}$N", feedback: "Those are isobars." },
            { text: "$^{16}_{8}$O and $^{17}_{8}$O", feedback: "Those are isotopes." },
          ],
        },
      ],
    },
    {
      type: "cheatsheet",
      definitions: [
        { term: "Atomic mass unit (u)", meaning: "One twelfth of the mass of a carbon-12 atom: 1.660539 × 10⁻²⁷ kg." },
        { term: "Nucleons", meaning: "Protons and neutrons, the particles of a nucleus." },
        { term: "Isotopes / isobars / isotones", meaning: "Same Z / same A / same N." },
      ],
      formulas: [{ tex: "A = Z + N", note: "Mass number = protons + neutrons." }],
      points: [
        "m_p = 1.007276 u, m_n = 1.008665 u, m_H = 1.007825 u.",
        "Neutron discovered by Chadwick (1932); a free neutron decays (mean life ≈ 1000 s), but is stable in a nucleus.",
        "Average atomic mass is the abundance-weighted mean of the isotopes.",
      ],
      mistakes: ["Don't confuse isobars (same A) with isotopes (same Z)."],
      examTips: ["N = A − Z: read both numbers from the symbol."],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "nucleus-composition.p-neutrons",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "The number of neutrons in $^{56}_{26}$Fe is",
      "options": [
        {
          "text": "26",
          "feedback": "That's Z."
        },
        {
          "text": "56",
          "feedback": "That's A."
        },
        {
          "text": "30",
          "correct": true,
          "feedback": "56 − 26."
        },
        {
          "text": "82",
          "feedback": "Subtract Z from A."
        }
      ]
    },
    {
      "id": "nucleus-composition.p-isotopes-isobars",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "Define isotopes and isobars, giving one example of each.",
      "modelAnswer": "Isotopes are nuclides with the same atomic number but different mass numbers, for example ³⁵Cl and ³⁷Cl.\nIsobars are nuclides with the same mass number but different atomic numbers, for example ³H and ³He."
    },
    {
      "id": "nucleus-composition.p-ar-chem",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "**Assertion (A):** Isotopes of an element have the same chemical properties.\n**Reason (R):** Isotopes have different numbers of neutrons.",
      "options": [
        {
          "text": "Both A and R are true, and R is the correct explanation of A.",
          "feedback": "Both are true, but neutron number doesn't explain identical chemistry (that's due to the same electrons)."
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
          "text": "Both A and R are false.",
          "feedback": "A is true."
        }
      ],
      "form": "assertion-reason"
    },
    {
      "id": "nucleus-composition.p-lithium",
      "kind": "written",
      "marks": 2,
      "level": "difficult",
      "question": "Natural lithium is 7.5% ⁶Li (6.015 u) and 92.5% ⁷Li (7.016 u). Find its average atomic mass.",
      "modelAnswer": "Average mass = 0.075 × 6.015 + 0.925 × 7.016.\n= 0.451 + 6.490 ≈ 6.941 u."
    },
    {
      "id": "nucleus-composition.p-case-chadwick",
      "kind": "case",
      "marks": 4,
      "level": "difficult",
      "passage": "In 1932 Chadwick bombarded beryllium with alpha particles. It gave off neutral radiation that knocked protons out of paraffin wax. He showed it consisted of particles of mass about equal to a proton's, with no charge: neutrons.",
      "parts": [
        {
          "kind": "mcq",
          "id": "nucleus-composition.p-case-chadwick-1",
          "question": "The radiation couldn't be gamma rays because",
          "options": [
            {
              "text": "gamma rays don't exist",
              "feedback": "They do."
            },
            {
              "text": "gamma rays are charged",
              "feedback": "Gamma rays are uncharged too."
            },
            {
              "text": "gamma rays are heavier than protons",
              "feedback": "Photons have no rest mass."
            },
            {
              "text": "photons would need far more energy to knock out such fast protons",
              "correct": true,
              "feedback": "Chadwick's argument used energy and momentum."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "nucleus-composition.p-case-chadwick-2",
          "question": "The neutron's mass is about",
          "options": [
            {
              "text": "zero",
              "feedback": "It has mass."
            },
            {
              "text": "4.0 u",
              "feedback": "That's helium."
            },
            {
              "text": "1.0087 u",
              "correct": true,
              "feedback": "Slightly more than a proton (1.0073 u)."
            },
            {
              "text": "0.00055 u",
              "feedback": "That's an electron."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "nucleus-composition.p-case-chadwick-3",
          "question": "A free neutron",
          "options": [
            {
              "text": "decays, with a mean life of about 1000 s",
              "correct": true,
              "feedback": "Into a proton, electron and antineutrino."
            },
            {
              "text": "is perfectly stable",
              "feedback": "It decays outside a nucleus."
            },
            {
              "text": "decays in 10⁻²⁰ s",
              "feedback": "About 1000 s."
            },
            {
              "text": "turns into a photon",
              "feedback": "It becomes a proton, electron and antineutrino."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "nucleus-composition.p-case-chadwick-4",
          "question": "The discovery explained why",
          "options": [
            {
              "text": "electrons orbit",
              "feedback": "Unrelated."
            },
            {
              "text": "atoms are neutral",
              "feedback": "That's from electrons balancing protons."
            },
            {
              "text": "light is a wave",
              "feedback": "Unrelated."
            },
            {
              "text": "nuclear masses are larger than Z times the proton mass",
              "correct": true,
              "feedback": "Neutrons add mass without charge."
            }
          ]
        }
      ]
    },
  ],
  // practice-bank:end
};
