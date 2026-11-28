import type { Topic } from "../../schema";
import { ar } from "../shared";

export const energyLevels: Topic = {
  id: "energy-levels",
  title: "Energy levels",
  summary: "Hydrogen's electron can only have energies of −13.6, −3.4, −1.51 eV and so on. Give it 13.6 eV and it's free.",
  minutes: 14,
  screens: [
    {
      type: "hook",
      messages: ["It takes 13.6 eV to pull the electron out of a hydrogen atom in its normal state."],
      question: {
        kind: "mcq",
        id: "energy-levels.ionise",
        question: "So what is the total energy of the electron in that state?",
        options: [
          {
            text: "−13.6 eV",
            correct: true,
            feedback: "Yes. A free electron at rest has 0 eV; you must add 13.6 eV to get there, so it starts at −13.6 eV.",
          },
          { text: "+13.6 eV", feedback: "A bound electron has negative energy: you add energy to free it." },
          { text: "0 eV", feedback: "0 eV is the free electron at rest." },
        ],
      },
    },
    {
      type: "derivation",
      title: "Energy of the nth level",
      steps: [
        "Total energy of an electron in orbit radius r: $E = -\\frac{e^2}{8\\pi\\varepsilon_0 r}$.",
        "Bohr radius of the nth orbit: $r_n = \\frac{n^2h^2\\varepsilon_0}{\\pi m e^2}$.",
        "Substitute: $E_n = -\\frac{e^2}{8\\pi\\varepsilon_0}\\cdot\\frac{\\pi m e^2}{n^2h^2\\varepsilon_0} = -\\frac{me^4}{8\\varepsilon_0^2h^2}\\cdot\\frac{1}{n^2}$.",
        "Putting in the constants, $\\frac{me^4}{8\\varepsilon_0^2h^2} \\approx 2.18 \\times 10^{-18}$ J $= 13.6$ eV.",
      ],
      result: "E_n = -\\frac{13.6}{n^2}\\ \\text{eV}",
    },
    {
      type: "name-it",
      term: "Energy levels and ionisation energy",
      statement:
        "The lowest level, n = 1 (−13.6 eV), is the **ground state**; higher levels (n = 2: −3.40 eV; n = 3: −1.51 eV…) are **excited states**, crowding together towards 0 eV as n → ∞. The energy needed to free the electron from the ground state, 13.6 eV, is the **ionisation energy** of hydrogen. Above 0 eV the electron is free and can have any energy.",
    },
    {
      type: "visual",
      visual: "hydrogen-levels",
      caption: "Pick a starting level and a lower level. See the photon's energy and wavelength, and whether it's ultraviolet, visible or infrared.",
    },
    {
      type: "predict",
      question: {
        kind: "mcq",
        id: "energy-levels.excite",
        question: "How much energy is needed to raise the electron from the ground state to n = 2 (the first excited state)?",
        options: [
          { text: "10.2 eV", correct: true, feedback: "Yes. −3.40 − (−13.6) = 10.2 eV." },
          { text: "3.4 eV", feedback: "That's how much it would then need to escape from n = 2." },
          { text: "13.6 eV", feedback: "That's enough to remove it completely." },
        ],
      },
    },
    {
      type: "trap",
      messages: ["A hydrogen atom in its ground state is hit by a photon of 11 eV."],
      question: {
        kind: "mcq",
        id: "energy-levels.eleven",
        question: "What happens?",
        options: [
          {
            text: "Nothing: 11 eV doesn't match any gap from n = 1 (10.2 eV, 12.09 eV…), so the photon isn't absorbed",
            correct: true,
            feedback: "Yes. A photon is absorbed only if its energy exactly matches a jump between levels (or exceeds 13.6 eV, to ionise).",
          },
          { text: "It goes to n = 2 and keeps 0.8 eV as extra energy", feedback: "A photon is absorbed whole or not at all; 11 eV matches no gap." },
          { text: "It is ionised", feedback: "Ionisation needs at least 13.6 eV." },
        ],
      },
    },
    {
      type: "worked",
      problem: "Find the energy needed to (a) excite a hydrogen atom from n = 1 to n = 3, (b) ionise a hydrogen atom that is already in the n = 2 state.",
      steps: [
        "$E_1 = -13.6$ eV, $E_2 = -\\frac{13.6}{4} = -3.40$ eV, $E_3 = -\\frac{13.6}{9} = -1.51$ eV.",
        "(a) $E_3 - E_1 = -1.51 + 13.6$ $= 12.09$ eV.",
        "(b) From n = 2 to free (0 eV): $0 - (-3.40)$ $= 3.40$ eV.",
      ],
      answer: "(a) 12.09 eV; (b) 3.40 eV.",
    },
    {
      type: "explain-it",
      id: "energy-levels.explain-negative",
      prompt: "Why are the energies of the electron in a hydrogen atom negative, and why do the levels get closer together as n increases?",
      modelAnswer:
        "The energies are measured from 0 eV, the energy of a free electron at rest far from the nucleus. A bound electron has less energy than this, since energy must be supplied to free it, so its energy is negative. Since E_n = −13.6/n² eV, the gaps between successive levels shrink as n increases (−13.6, −3.40, −1.51, −0.85 eV …), so the levels crowd together as they approach 0 eV.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "1-mark",
          kind: "written",
          id: "energy-levels.exam-ionisation",
          question: "What is the ionisation energy of a hydrogen atom in its ground state?",
          modelAnswer: "13.6 eV.",
        },
        {
          format: "assertion-reason",
          kind: "mcq",
          id: "energy-levels.exam-ar-room",
          question:
            "**Assertion (A):** At room temperature most hydrogen atoms are in the ground state.\n**Reason (R):** The ground state has the lowest energy.",
          options: ar(0, [
            "Correct. Thermal energy at room temperature is far too small to excite them.",
            "R explains A.",
            "R is true.",
            "Both are true.",
          ]),
        },
        {
          format: "short-answer",
          kind: "written",
          id: "energy-levels.exam-derive",
          question: "Derive the expression for the energy of the electron in the nth orbit of hydrogen.",
          modelAnswer:
            "The total energy of an electron in an orbit of radius r is E = −e²/(8πε₀r).\nIn the nth Bohr orbit, r_n = n²h²ε₀/(πme²).\nSubstituting gives E_n = −me⁴/(8ε₀²h²n²) = −13.6/n² eV.",
        },
        {
          format: "challenge",
          kind: "mcq",
          id: "energy-levels.exam-k",
          question: "In the ground state of hydrogen, the kinetic energy of the electron is:",
          options: [
            { text: "+13.6 eV", correct: true, feedback: "Yes. K = −E." },
            { text: "−13.6 eV", feedback: "That's the total energy." },
            { text: "−27.2 eV", feedback: "That's the potential energy." },
            { text: "0", feedback: "The electron is moving: K = 13.6 eV." },
          ],
        },
      ],
    },
    {
      type: "cheatsheet",
      definitions: [
        { term: "Ground state", meaning: "The lowest energy state of an atom (n = 1 for hydrogen, −13.6 eV)." },
        { term: "Excited state", meaning: "Any state of higher energy than the ground state." },
        { term: "Ionisation energy", meaning: "The minimum energy needed to remove the electron from the ground state: 13.6 eV for hydrogen." },
      ],
      formulas: [
        { tex: "E_n = -\\frac{me^4}{8\\varepsilon_0^2h^2n^2} = -\\frac{13.6}{n^2}\\ \\text{eV}", note: "Hydrogen." },
        { tex: "K = -E, \\quad U = 2E", note: "In any orbit." },
      ],
      points: [
        "E₁ = −13.6, E₂ = −3.40, E₃ = −1.51, E₄ = −0.85 eV.",
        "Excitation 1→2: 10.2 eV; 1→3: 12.09 eV.",
        "Levels crowd together towards 0 eV; above 0 eV, energy can take any value (free electron).",
      ],
      mistakes: ["Don't forget the negative sign of E_n.", "Don't think a photon can give part of its energy to excite an atom."],
      examTips: ["Excitation energy = E_higher − E_lower."],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "energy-levels.p-ground",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "The energy of the electron in the ground state of hydrogen is",
      "options": [
        {
          "text": "−3.4 eV",
          "feedback": "That's n = 2."
        },
        {
          "text": "0 eV",
          "feedback": "That's a free electron."
        },
        {
          "text": "−13.6 eV",
          "correct": true,
          "feedback": "E₁ = −13.6/1²."
        },
        {
          "text": "+13.6 eV",
          "feedback": "A bound electron has negative energy."
        }
      ]
    },
    {
      "id": "energy-levels.p-excite-12",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "How much energy is needed to excite a hydrogen atom from the ground state to n = 3?",
      "modelAnswer": "E₁ = −13.6 eV and E₃ = −13.6/9 = −1.51 eV.\nSo the energy needed is E₃ − E₁ = −1.51 + 13.6 = 12.09 eV."
    },
    {
      "id": "energy-levels.p-case-levels",
      "kind": "case",
      "marks": 4,
      "level": "easy",
      "passage": "The energy levels of hydrogen are E_n = −13.6/n² eV. At room temperature almost all hydrogen atoms are in the ground state. The figure shows the lowest levels.",
      "parts": [
        {
          "kind": "mcq",
          "id": "energy-levels.p-case-levels-1",
          "question": "E₂ is",
          "options": [
            {
              "text": "−6.8 eV",
              "feedback": "Divide by n² = 4."
            },
            {
              "text": "−3.40 eV",
              "correct": true,
              "feedback": "−13.6/4."
            },
            {
              "text": "+3.40 eV",
              "feedback": "Bound states are negative."
            },
            {
              "text": "−1.51 eV",
              "feedback": "That's n = 3."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "energy-levels.p-case-levels-2",
          "question": "The ionisation energy from the ground state is",
          "options": [
            {
              "text": "3.4 eV",
              "feedback": "That's ionisation from n = 2."
            },
            {
              "text": "13.6 eV",
              "correct": true,
              "feedback": "From −13.6 eV to 0."
            },
            {
              "text": "10.2 eV",
              "feedback": "That's excitation to n = 2."
            },
            {
              "text": "27.2 eV",
              "feedback": "That's the size of the potential energy."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "energy-levels.p-case-levels-3",
          "question": "To raise an atom from n = 1 to n = 2 needs",
          "options": [
            {
              "text": "3.4 eV",
              "feedback": "Subtract the energies."
            },
            {
              "text": "13.6 eV",
              "feedback": "That frees the electron."
            },
            {
              "text": "6.8 eV",
              "feedback": "E₂ − E₁ = 10.2 eV."
            },
            {
              "text": "10.2 eV",
              "correct": true,
              "feedback": "−3.40 + 13.6."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "energy-levels.p-case-levels-4",
          "question": "As n increases, the levels",
          "options": [
            {
              "text": "are equally spaced",
              "feedback": "They crowd together towards 0."
            },
            {
              "text": "get further apart",
              "feedback": "The gaps shrink."
            },
            {
              "text": "get closer together",
              "correct": true,
              "feedback": "E ∝ −1/n²."
            },
            {
              "text": "become positive",
              "feedback": "All bound levels are negative."
            }
          ]
        }
      ],
      "figure": {
        "alt": "Energy-level diagram for hydrogen: horizontal lines at −13.6 eV (n = 1), −3.4 eV (n = 2) and −1.51 eV (n = 3), and a dashed line at 0 eV (n = ∞), with the levels crowding together towards the top.",
        "panels": [
          {
            "type": "graph",
            "x": {
              "label": "",
              "max": 1.25
            },
            "y": {
              "label": "E (eV)",
              "max": 1.5,
              "ticks": [
                -13.6,
                -3.4,
                0
              ],
              "min": -14.5
            },
            "lines": [
              {
                "points": [
                  [
                    0.15,
                    -13.6
                  ],
                  [
                    0.85,
                    -13.6
                  ]
                ]
              },
              {
                "points": [
                  [
                    0.15,
                    -3.4
                  ],
                  [
                    0.85,
                    -3.4
                  ]
                ]
              },
              {
                "points": [
                  [
                    0.15,
                    -1.51
                  ],
                  [
                    0.85,
                    -1.51
                  ]
                ]
              },
              {
                "points": [
                  [
                    0.15,
                    0
                  ],
                  [
                    0.85,
                    0
                  ]
                ],
                "dashed": true
              }
            ],
            "labels": [
              {
                "at": [
                  0.87,
                  -13.9
                ],
                "text": "n = 1"
              },
              {
                "at": [
                  0.87,
                  -3.6999999999999997
                ],
                "text": "n = 2"
              },
              {
                "at": [
                  0.87,
                  -1.81
                ],
                "text": "n = 3"
              },
              {
                "at": [
                  0.87,
                  0.6
                ],
                "text": "n = ∞"
              }
            ]
          }
        ]
      }
    },
    {
      "id": "energy-levels.p-derive-e",
      "kind": "written",
      "marks": 5,
      "level": "easy",
      "question": "Derive the expression for the total energy of the electron in the nth orbit of hydrogen. Find E₁, E₂ and E₃ and explain the meaning of the negative sign.",
      "modelAnswer": "The Coulomb force provides the centripetal force, so mv² = e²/(4πε₀r) and K = ½mv² = e²/(8πε₀r).\nThe potential energy is U = −e²/(4πε₀r), so E = K + U = −e²/(8πε₀r).\nSubstituting r_n = n²h²ε₀/(πme²) gives E_n = −me⁴/(8ε₀²h²n²) = −13.6/n² eV.\nSo E₁ = −13.6 eV, E₂ = −3.40 eV and E₃ = −1.51 eV.\nThe negative sign means the electron is bound: energy must be supplied to free it (to reach 0 eV)."
    },
    {
      "id": "energy-levels.p-ar-11ev",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "**Assertion (A):** A ground-state hydrogen atom does not absorb a photon of energy 11 eV.\n**Reason (R):** A photon is absorbed only if its energy matches the difference between two energy levels (or exceeds the ionisation energy).",
      "options": [
        {
          "text": "Both A and R are true, and R is the correct explanation of A.",
          "correct": true,
          "feedback": "Correct. 11 eV matches no gap from n = 1."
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
      "id": "energy-levels.p-ionise-n2",
      "kind": "written",
      "marks": 3,
      "level": "average",
      "question": "Find the energy needed to ionise a hydrogen atom (a) from the ground state, (b) from n = 2, (c) from n = 3.",
      "modelAnswer": "The ionisation energy from level n is 0 − E_n = 13.6/n² eV.\n(a) From the ground state it is 13.6 eV, and (b) from n = 2 it is 3.40 eV.\n(c) From n = 3 it is 1.51 eV."
    },
    {
      "id": "energy-levels.p-k-to-u",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "In any Bohr orbit, the ratio of potential energy to kinetic energy of the electron is",
      "options": [
        {
          "text": "2",
          "feedback": "U is negative."
        },
        {
          "text": "−1/2",
          "feedback": "U = −2K."
        },
        {
          "text": "−1",
          "feedback": "That's E/K."
        },
        {
          "text": "−2",
          "correct": true,
          "feedback": "U = −2K."
        }
      ]
    },
    {
      "id": "energy-levels.p-12-75",
      "kind": "written",
      "marks": 2,
      "level": "difficult",
      "question": "A ground-state hydrogen atom absorbs a photon of energy 12.75 eV. To which level is it raised?",
      "modelAnswer": "After absorption E = −13.6 + 12.75 = −0.85 eV.\nSince E_n = −13.6/n², n² = 13.6/0.85 = 16, so n = 4."
    },
    {
      "id": "energy-levels.p-levels-explain",
      "kind": "written",
      "marks": 3,
      "level": "difficult",
      "question": "Why does the energy needed to ionise a hydrogen atom decrease as the atom is more highly excited? Give the values from n = 1, 2 and 4.",
      "modelAnswer": "The ionisation energy from level n is 13.6/n² eV, since the electron must be raised from E_n to 0.\nHigher levels are less tightly bound (less negative energy, larger orbit, weaker attraction), so less energy is needed.\nFrom n = 1, 2 and 4 the values are 13.6 eV, 3.40 eV and 0.85 eV."
    },
    {
      "id": "energy-levels.p-case-absorb",
      "kind": "case",
      "marks": 4,
      "level": "difficult",
      "passage": "A beam of photons with energies 10.2 eV, 11.0 eV, 12.09 eV and 14.0 eV passes through hydrogen gas whose atoms are all in the ground state.",
      "parts": [
        {
          "kind": "mcq",
          "id": "energy-levels.p-case-absorb-1",
          "question": "Which photons can raise atoms to n = 2?",
          "options": [
            {
              "text": "12.09 eV",
              "feedback": "That reaches n = 3."
            },
            {
              "text": "10.2 eV",
              "correct": true,
              "feedback": "Exactly E₂ − E₁."
            },
            {
              "text": "14.0 eV",
              "feedback": "That ionises."
            },
            {
              "text": "11.0 eV",
              "feedback": "No level lies 11.0 eV above the ground state."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "energy-levels.p-case-absorb-2",
          "question": "The 11.0 eV photons are",
          "options": [
            {
              "text": "used to ionise",
              "feedback": "Ionisation needs 13.6 eV."
            },
            {
              "text": "not absorbed",
              "correct": true,
              "feedback": "They match no level difference."
            },
            {
              "text": "absorbed, leaving 0.8 eV spare",
              "feedback": "Photons are absorbed whole only at matching energies."
            },
            {
              "text": "absorbed to n = 3",
              "feedback": "That needs 12.09 eV."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "energy-levels.p-case-absorb-3",
          "question": "The 14.0 eV photons",
          "options": [
            {
              "text": "are not absorbed",
              "feedback": "Above 13.6 eV, any energy can be absorbed: the free electron takes the rest."
            },
            {
              "text": "raise atoms to n = 4",
              "feedback": "That needs 12.75 eV."
            },
            {
              "text": "raise atoms to n = 5",
              "feedback": "That needs 13.06 eV."
            },
            {
              "text": "ionise the atoms, giving electrons 0.4 eV of kinetic energy",
              "correct": true,
              "feedback": "14.0 − 13.6."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "energy-levels.p-case-absorb-4",
          "question": "Atoms raised to n = 3 can emit photons of",
          "options": [
            {
              "text": "only 1.89 eV",
              "feedback": "Several routes exist."
            },
            {
              "text": "12.09, 10.2 and 1.89 eV",
              "correct": true,
              "feedback": "3→1, 2→1, 3→2."
            },
            {
              "text": "11.0 eV",
              "feedback": "No such gap."
            },
            {
              "text": "only 12.09 eV",
              "feedback": "They can also cascade via n = 2."
            }
          ]
        }
      ]
    },
    {
      "id": "energy-levels.p-full-d",
      "kind": "written",
      "marks": 5,
      "level": "difficult",
      "question": "Draw (describe) the energy level diagram of hydrogen for n = 1 to 4 with energies. Explain excitation and ionisation, and find the energy and wavelength of the photon needed to excite an atom from n = 2 to n = 4. ($hc = 1240$ eV nm)",
      "modelAnswer": "The levels are E₁ = −13.6 eV (ground state), E₂ = −3.40 eV, E₃ = −1.51 eV and E₄ = −0.85 eV, crowding towards 0 eV.\nExcitation raises the electron to a higher level by supplying exactly the energy difference, by absorbing a photon or by a collision.\nIonisation removes the electron completely by raising it to 0 eV; from the ground state this needs 13.6 eV.\nFrom n = 2 to n = 4 the photon must supply E₄ − E₂ = −0.85 + 3.40 = 2.55 eV.\nIts wavelength is 1240/2.55 ≈ 486 nm, in the visible (blue-green)."
    },
  ],
  // practice-bank:end
};
