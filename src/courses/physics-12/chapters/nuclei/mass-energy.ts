import type { Topic } from "../../schema";
import { ar } from "../shared";

export const massEnergy: Topic = {
  id: "mass-energy",
  title: "Mass–energy and mass defect",
  summary: "Weigh a helium nucleus and its two protons and two neutrons separately: the nucleus is lighter. The missing mass is the energy holding it together.",
  minutes: 14,
  screens: [
    {
      type: "hook",
      messages: ["Two protons and two neutrons, weighed separately, total 4.0319 u. A helium-4 nucleus made from them has a mass of only 4.0015 u."],
      question: {
        kind: "mcq",
        id: "mass-energy.missing",
        question: "Where has the missing 0.03 u gone?",
        options: [
          {
            text: "It was released as energy when the nucleons bound together",
            correct: true,
            feedback: "Yes. Mass and energy are equivalent: E = mc². The 'lost' mass is the binding energy, given out when the nucleus formed.",
          },
          { text: "Some nucleons escaped", feedback: "All four nucleons are still there. Mass became energy." },
          { text: "It's a measurement error", feedback: "It's real and always appears: the mass defect." },
        ],
      },
    },
    {
      type: "name-it",
      term: "Mass–energy equivalence",
      statement: "Einstein showed that mass is a form of energy. A mass m is equivalent to energy:",
      formula: "E = mc^2, \\qquad 1\\ \\text{u} \\equiv 931.5\\ \\text{MeV}",
    },
    {
      type: "predict",
      question: {
        kind: "mcq",
        id: "mass-energy.one-gram",
        question: "How much energy is equivalent to 1 g of mass?",
        options: [
          { text: "9 × 10¹³ J", correct: true, feedback: "Yes. 10⁻³ × (3 × 10⁸)² J: about the energy of 20 kilotonnes of TNT." },
          { text: "9 × 10⁵ J", feedback: "c² = 9 × 10¹⁶: multiply by 10⁻³ kg." },
          { text: "3 × 10⁵ J", feedback: "Use c², not c." },
        ],
      },
    },
    {
      type: "name-it",
      term: "Mass defect and binding energy",
      statement:
        "The mass of a nucleus is less than the total mass of its separate nucleons. The difference is the **mass defect** ΔM. The energy equivalent, the **binding energy** $E_b$, is the energy released when the nucleus forms, or the energy needed to split it into separate nucleons.",
      formula: "\\Delta M = [Zm_p + (A - Z)m_n] - M, \\qquad E_b = \\Delta M c^2",
    },
    {
      type: "worked",
      problem: "Find the binding energy of $^7_3$Li. Atomic mass of ⁷Li = 7.016004 u, $m_H$ = 1.007825 u (use atomic masses: electrons cancel), $m_n$ = 1.008665 u, 1 u = 931.5 MeV.",
      steps: [
        "Separate parts: $3 \\times 1.007825 + 4 \\times 1.008665$ $= 3.023475 + 4.034660 = 7.058135$ u.",
        "Mass defect: $\\Delta M = 7.058135 - 7.016004$ $= 0.042131$ u.",
        "$E_b = 0.042131 \\times 931.5$ $\\approx 39.2$ MeV; per nucleon $39.2/7 \\approx 5.6$ MeV.",
      ],
      answer: "About 39.2 MeV (5.6 MeV per nucleon).",
    },
    {
      type: "trap",
      messages: ["In a nuclear reaction, the number of protons and the number of neutrons are both the same before and after."],
      question: {
        kind: "mcq",
        id: "mass-energy.conserved",
        question: "So how can mass be turned into energy?",
        options: [
          {
            text: "The binding energies of the nuclei differ, so the total rest mass changes even though nucleon numbers don't",
            correct: true,
            feedback: "Yes. Products that are more tightly bound have more mass defect, so total mass falls and energy is released.",
          },
          { text: "Some nucleons are destroyed", feedback: "Protons and neutrons are conserved. Binding energy changes." },
          { text: "It can't: mass is always conserved", feedback: "Rest mass alone isn't conserved: mass–energy is." },
        ],
      },
    },
    {
      type: "explain-it",
      id: "mass-energy.explain",
      prompt: "What is mass defect? How is it related to binding energy?",
      modelAnswer:
        "The mass of a nucleus is always less than the sum of the masses of its separate protons and neutrons. This difference is the mass defect, ΔM = [Zm_p + (A − Z)m_n] − M. By Einstein's relation E = mc², the mass defect is equivalent to energy: the binding energy E_b = ΔMc². It is the energy released when the nucleons come together to form the nucleus, and equally the energy needed to break the nucleus into separate nucleons.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "1-mark",
          kind: "written",
          id: "mass-energy.exam-u",
          question: "What energy (in MeV) is equivalent to 1 u of mass?",
          modelAnswer: "931.5 MeV.",
        },
        {
          format: "assertion-reason",
          kind: "mcq",
          id: "mass-energy.exam-ar-lighter",
          question:
            "**Assertion (A):** A nucleus has less mass than the sum of the masses of its nucleons.\n**Reason (R):** Energy is released when nucleons combine to form a nucleus, and this energy carries mass away.",
          options: ar(0, [
            "Correct. The released binding energy corresponds to the mass defect.",
            "R explains A.",
            "R is true.",
            "Both are true.",
          ]),
        },
        {
          format: "short-answer",
          kind: "written",
          id: "mass-energy.exam-he",
          question: "Find the binding energy of ⁴He (atomic mass 4.002603 u), using m_H = 1.007825 u, m_n = 1.008665 u, 1 u = 931.5 MeV.",
          modelAnswer: "ΔM = 2 × 1.007825 + 2 × 1.008665 − 4.002603 = 0.030377 u.\nE_b = 0.030377 × 931.5 ≈ 28.3 MeV (about 7.07 MeV per nucleon).",
        },
        {
          format: "challenge",
          kind: "mcq",
          id: "mass-energy.exam-deuteron",
          question: "The binding energy of a deuteron is 2.22 MeV. Its mass defect is about:",
          options: [
            { text: "0.0024 u", correct: true, feedback: "Yes. 2.22/931.5." },
            { text: "2.22 u", feedback: "Divide by 931.5 MeV/u." },
            { text: "0.24 u", feedback: "Check the division." },
            { text: "2068 u", feedback: "Divide, don't multiply." },
          ],
        },
      ],
    },
    {
      type: "cheatsheet",
      definitions: [
        { term: "Mass defect", meaning: "The difference between the total mass of the separate nucleons and the mass of the nucleus." },
        { term: "Binding energy", meaning: "The energy equivalent of the mass defect: the energy needed to separate a nucleus into its nucleons." },
      ],
      formulas: [
        { tex: "E = mc^2", note: "Mass–energy equivalence." },
        { tex: "\\Delta M = Zm_p + (A - Z)m_n - M", note: "Use m_H with atomic masses so electrons cancel." },
        { tex: "E_b = \\Delta M \\times 931.5\\ \\text{MeV/u}", note: "Binding energy." },
      ],
      points: ["1 u ≡ 931.5 MeV; 1 g ≡ 9 × 10¹³ J.", "In nuclear reactions nucleon numbers are conserved, but total rest mass changes."],
      mistakes: ["Don't mix nuclear masses with m_H: use atomic masses with m_H (electrons cancel)."],
      examTips: ["Keep enough decimal places in the masses: the defect is a small difference."],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "mass-energy.p-defect",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "What is mass defect? How is it related to binding energy?",
      "modelAnswer": "The mass defect is the difference between the total mass of the separate nucleons and the mass of the nucleus.\nIts energy equivalent is the binding energy: E_b = ΔMc², or ΔM (in u) × 931.5 MeV."
    },
    {
      "id": "mass-energy.p-he4",
      "kind": "written",
      "marks": 3,
      "level": "easy",
      "question": "Find the binding energy of ⁴He and its binding energy per nucleon. (atomic mass 4.002603 u; m_H = 1.007825 u; m_n = 1.008665 u; 1 u = 931.5 MeV)",
      "modelAnswer": "The mass defect is ΔM = 2 × 1.007825 + 2 × 1.008665 − 4.002603 = 0.030377 u.\nThe binding energy is E_b = 0.030377 × 931.5 ≈ 28.3 MeV.\nThe binding energy per nucleon is 28.3/4 ≈ 7.07 MeV."
    },
    {
      "id": "mass-energy.p-full-mass",
      "kind": "written",
      "marks": 5,
      "level": "easy",
      "question": "Explain mass–energy equivalence, mass defect and binding energy. Find the binding energy of ¹⁶O (atomic mass 15.994915 u; m_H = 1.007825 u; m_n = 1.008665 u; 1 u = 931.5 MeV) and its binding energy per nucleon.",
      "modelAnswer": "Mass is a form of energy: a mass m is equivalent to energy E = mc², with 1 u ≡ 931.5 MeV.\nA nucleus is lighter than its separate nucleons; this difference is the mass defect ΔM.\nThe energy equivalent of the mass defect is the binding energy, E_b = ΔMc², the energy needed to separate the nucleus into its nucleons.\nFor ¹⁶O, ΔM = 8 × 1.007825 + 8 × 1.008665 − 15.994915 = 0.137005 u, so E_b = 0.137005 × 931.5 ≈ 127.6 MeV.\nIts binding energy per nucleon is 127.6/16 ≈ 7.98 MeV."
    },
    {
      "id": "mass-energy.p-u-mev",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "The energy equivalent of 1 atomic mass unit is about",
      "options": [
        {
          "text": "9 × 10¹⁶ J",
          "feedback": "That's 1 kg."
        },
        {
          "text": "931.5 MeV",
          "correct": true,
          "feedback": "uc²."
        },
        {
          "text": "1.6 × 10⁻¹⁹ J",
          "feedback": "That's 1 eV."
        },
        {
          "text": "13.6 eV",
          "feedback": "That's hydrogen's ionisation energy."
        }
      ]
    },
    {
      "id": "mass-energy.p-deuteron",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "Find the binding energy of the deuteron (atomic mass 2.014102 u; m_H = 1.007825 u; m_n = 1.008665 u; 1 u = 931.5 MeV).",
      "modelAnswer": "ΔM = 1.007825 + 1.008665 − 2.014102 = 0.002388 u.\nSo E_b = 0.002388 × 931.5 ≈ 2.22 MeV."
    },
    {
      "id": "mass-energy.p-case-gram",
      "kind": "case",
      "marks": 4,
      "level": "average",
      "passage": "Imagine converting 1 g of matter entirely into energy (c = 3 × 10⁸ m/s). Compare: a household uses about 3.6 × 10⁶ J (1 kWh) of electricity in an hour of running a heater.",
      "parts": [
        {
          "kind": "mcq",
          "id": "mass-energy.p-case-gram-1",
          "question": "The energy released is",
          "options": [
            {
              "text": "9 × 10¹⁰ J",
              "feedback": "Check the powers of ten."
            },
            {
              "text": "9 × 10¹⁶ J",
              "feedback": "That's 1 kg."
            },
            {
              "text": "9 × 10¹³ J",
              "correct": true,
              "feedback": "10⁻³ × 9 × 10¹⁶."
            },
            {
              "text": "3 × 10⁵ J",
              "feedback": "Use c²."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "mass-energy.p-case-gram-2",
          "question": "Half a gram would run the heater for about",
          "options": [
            {
              "text": "1.25 × 10⁷ hours",
              "correct": true,
              "feedback": "4.5 × 10¹³/3.6 × 10⁶."
            },
            {
              "text": "2.5 × 10⁷ hours",
              "feedback": "That's for 1 g."
            },
            {
              "text": "1.25 × 10⁴ hours",
              "feedback": "Check the powers of ten."
            },
            {
              "text": "1 hour",
              "feedback": "Far, far longer."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "mass-energy.p-case-gram-3",
          "question": "In practice, fission converts only about",
          "options": [
            {
              "text": "all of the mass",
              "feedback": "Only the mass defect difference."
            },
            {
              "text": "half of the mass",
              "feedback": "Far less."
            },
            {
              "text": "none of the mass",
              "feedback": "A small fraction is converted."
            },
            {
              "text": "0.1% of the mass into energy",
              "correct": true,
              "feedback": "About 0.2 u out of 236 u."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "mass-energy.p-case-gram-4",
          "question": "Mass–energy equivalence also applies to chemical reactions, but there the mass change is",
          "options": [
            {
              "text": "larger than in nuclear reactions",
              "feedback": "It's about a million times smaller."
            },
            {
              "text": "far too small to measure",
              "correct": true,
              "feedback": "Chemical energies are only eV per atom."
            },
            {
              "text": "negative",
              "feedback": "Mass falls when energy is released, just very slightly."
            },
            {
              "text": "exactly zero",
              "feedback": "It's tiny, not zero."
            }
          ]
        }
      ]
    },
    {
      "id": "mass-energy.p-ar-reaction",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "**Assertion (A):** In a nuclear reaction, the total number of nucleons is conserved.\n**Reason (R):** Mass is converted to energy in nuclear reactions because nucleons are destroyed.",
      "options": [
        {
          "text": "Both A and R are true, and R is the correct explanation of A.",
          "feedback": "R is false: nucleons are conserved; the binding energy changes."
        },
        {
          "text": "Both A and R are true, but R is not the correct explanation of A.",
          "feedback": "R is false."
        },
        {
          "text": "A is true, but R is false.",
          "correct": true,
          "feedback": "Correct. A is true; R is false: mass changes because binding energies differ, not because nucleons vanish."
        },
        {
          "text": "Both A and R are false.",
          "feedback": "A is true."
        }
      ],
      "form": "assertion-reason"
    },
    {
      "id": "mass-energy.p-li7",
      "kind": "written",
      "marks": 3,
      "level": "difficult",
      "question": "Find the binding energy per nucleon of ⁷Li (atomic mass 7.016004 u; m_H = 1.007825 u; m_n = 1.008665 u; 1 u = 931.5 MeV), and compare it with ⁴He (7.07 MeV).",
      "modelAnswer": "The mass defect is ΔM = 3 × 1.007825 + 4 × 1.008665 − 7.016004 = 0.042131 u.\nSo E_b = 0.042131 × 931.5 ≈ 39.2 MeV, and per nucleon 39.2/7 ≈ 5.6 MeV.\nThis is less than helium's 7.07 MeV, so ⁷Li is less tightly bound than ⁴He."
    },
    {
      "id": "mass-energy.p-case-o16",
      "kind": "case",
      "marks": 4,
      "level": "difficult",
      "passage": "Oxygen-16 has an atomic mass of 15.994915 u. Take m_H = 1.007825 u, m_n = 1.008665 u and 1 u = 931.5 MeV.",
      "parts": [
        {
          "kind": "mcq",
          "id": "mass-energy.p-case-o16-1",
          "question": "The total mass of its separate parts (8 H atoms + 8 neutrons) is",
          "options": [
            {
              "text": "15.994915 u",
              "feedback": "That's the atom itself."
            },
            {
              "text": "8.06 u",
              "feedback": "There are 16 nucleons."
            },
            {
              "text": "16.131920 u",
              "correct": true,
              "feedback": "8 × 1.007825 + 8 × 1.008665."
            },
            {
              "text": "16.000000 u",
              "feedback": "Add the masses."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "mass-energy.p-case-o16-2",
          "question": "The mass defect is",
          "options": [
            {
              "text": "0.0304 u",
              "feedback": "That's helium."
            },
            {
              "text": "16.13 u",
              "feedback": "That's the total of the parts."
            },
            {
              "text": "1.37 u",
              "feedback": "Check the subtraction."
            },
            {
              "text": "0.137005 u",
              "correct": true,
              "feedback": "16.131920 − 15.994915."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "mass-energy.p-case-o16-3",
          "question": "The binding energy is about",
          "options": [
            {
              "text": "931.5 MeV",
              "feedback": "Multiply by ΔM."
            },
            {
              "text": "28.3 MeV",
              "feedback": "That's helium."
            },
            {
              "text": "12.8 MeV",
              "feedback": "Check the decimal point."
            },
            {
              "text": "127.6 MeV",
              "correct": true,
              "feedback": "0.137005 × 931.5."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "mass-energy.p-case-o16-4",
          "question": "Its binding energy per nucleon is about",
          "options": [
            {
              "text": "127.6 MeV",
              "feedback": "That's the total."
            },
            {
              "text": "15.9 MeV",
              "feedback": "Divide by 16, not 8."
            },
            {
              "text": "8.75 MeV",
              "feedback": "That's iron."
            },
            {
              "text": "7.98 MeV",
              "correct": true,
              "feedback": "127.6/16."
            }
          ]
        }
      ]
    },
  ],
  // practice-bank:end
};
