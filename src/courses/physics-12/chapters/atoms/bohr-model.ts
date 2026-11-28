import type { Topic } from "../../schema";
import { ar } from "../shared";

export const bohrModel: Topic = {
  id: "bohr-model",
  title: "Bohr's model of the hydrogen atom",
  summary: "Bohr simply declared that electrons in certain orbits don't radiate. Three bold rules, and hydrogen's spectrum came out right.",
  minutes: 16,
  screens: [
    {
      type: "hook",
      messages: ["Classical physics says an orbiting electron must radiate and spiral into the nucleus within a fraction of a microsecond. Yet hydrogen atoms last forever."],
      question: {
        kind: "mcq",
        id: "bohr-model.rescue",
        question: "How did Bohr (1913) get round this?",
        options: [
          {
            text: "He postulated special 'stationary' orbits in which the electron does not radiate",
            correct: true,
            feedback: "Yes. He broke with classical physics on purpose, and then let only certain orbits be allowed.",
          },
          { text: "He showed electrons don't really accelerate", feedback: "Circular motion is accelerated. Bohr simply postulated that certain orbits don't radiate." },
          { text: "He put the electrons inside the nucleus", feedback: "Electrons stay outside, in allowed orbits." },
        ],
      },
    },
    {
      type: "name-it",
      term: "Bohr's postulates",
      statement:
        "**1.** An electron in an atom can revolve in certain stable orbits (stationary states) without emitting radiant energy. **2.** These orbits are those for which the electron's angular momentum is an integral multiple of $h/2\\pi$: $L = mvr = \\frac{nh}{2\\pi}$, where n = 1, 2, 3… is the principal quantum number. **3.** An electron can jump from one stationary orbit to another of lower energy, emitting a photon whose energy equals the energy difference: $h\\nu = E_i - E_f$.",
    },
    {
      type: "predict",
      question: {
        kind: "mcq",
        id: "bohr-model.which-quantised",
        question: "Bohr's second postulate quantises which quantity directly?",
        options: [
          { text: "The electron's angular momentum", correct: true, feedback: "Yes. L = nh/2π. Quantised radius and energy then follow." },
          { text: "The electron's charge", feedback: "Charge is fixed at e. Bohr quantised angular momentum." },
          { text: "The speed of light", feedback: "It's the angular momentum: mvr = nh/2π." },
        ],
      },
    },
    {
      type: "derivation",
      title: "Radius and speed of the nth orbit",
      steps: [
        "Coulomb attraction provides the centripetal force: $\\frac{mv_n^2}{r_n} = \\frac{e^2}{4\\pi\\varepsilon_0 r_n^2}$, so $mv_n^2 r_n = \\frac{e^2}{4\\pi\\varepsilon_0}$. (1)",
        "Quantisation: $mv_n r_n = \\frac{nh}{2\\pi}$. (2)",
        "Divide (1) by (2): $v_n = \\frac{e^2}{4\\pi\\varepsilon_0}\\cdot\\frac{2\\pi}{nh} = \\frac{e^2}{2\\varepsilon_0 nh}$, so $v_n \\propto \\frac1n$.",
        "From (2): $r_n = \\frac{nh}{2\\pi m v_n} = \\frac{n^2h^2\\varepsilon_0}{\\pi m e^2}$, so $r_n \\propto n^2$.",
        "For n = 1: the **Bohr radius** $a_0 = \\frac{h^2\\varepsilon_0}{\\pi m e^2} \\approx 5.3 \\times 10^{-11}$ m, and $v_1 \\approx 2.2 \\times 10^6$ m/s.",
      ],
      result: "r_n = n^2 a_0 = \\frac{n^2h^2\\varepsilon_0}{\\pi m e^2}, \\qquad v_n = \\frac{e^2}{2\\varepsilon_0 nh}",
    },
    {
      type: "trap",
      messages: ["The electron moves from n = 1 to n = 3."],
      question: {
        kind: "mcq",
        id: "bohr-model.radius-ratio",
        question: "How many times larger is the n = 3 orbit?",
        options: [
          { text: "9 times", correct: true, feedback: "Yes. r ∝ n²: 3² = 9, about 4.8 × 10⁻¹⁰ m." },
          { text: "3 times", feedback: "r ∝ n², not n." },
          { text: "1/9 as large", feedback: "Higher orbits are larger." },
        ],
      },
    },
    {
      type: "worked",
      problem: "Find the radius of and speed in the second Bohr orbit of hydrogen. ($a_0 = 5.3 \\times 10^{-11}$ m, $v_1 = 2.2 \\times 10^6$ m/s)",
      steps: [
        "$r_2 = 2^2 a_0 = 4 \\times 5.3 \\times 10^{-11}$ $= 2.1 \\times 10^{-10}$ m.",
        "$v_2 = \\frac{v_1}{2} = \\frac{2.2 \\times 10^6}{2}$ $= 1.1 \\times 10^6$ m/s.",
      ],
      answer: "r₂ ≈ 2.1 × 10⁻¹⁰ m; v₂ ≈ 1.1 × 10⁶ m/s.",
    },
    {
      type: "explain-it",
      id: "bohr-model.explain-postulates",
      prompt: "State Bohr's three postulates for the hydrogen atom.",
      modelAnswer:
        "First, an electron revolves round the nucleus only in certain stable orbits, called stationary states, without emitting radiation. Second, the allowed orbits are those in which the angular momentum of the electron is an integral multiple of h/2π, that is mvr = nh/2π with n = 1, 2, 3, …. Third, when the electron jumps from a higher-energy stationary orbit to a lower one, it emits a photon whose energy equals the difference in energy: hν = E_i − E_f.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "1-mark",
          kind: "written",
          id: "bohr-model.exam-quant",
          question: "Write Bohr's quantisation condition.",
          modelAnswer: "The angular momentum of the electron is mvr = nh/2π, where n = 1, 2, 3, …",
        },
        {
          format: "assertion-reason",
          kind: "mcq",
          id: "bohr-model.exam-ar-radius",
          question:
            "**Assertion (A):** The radius of the second Bohr orbit is four times that of the first.\n**Reason (R):** The radius of the nth orbit is proportional to n².",
          options: ar(0, [
            "Correct. 2² = 4.",
            "R explains A.",
            "R is true.",
            "Both are true.",
          ]),
        },
        {
          format: "short-answer",
          kind: "written",
          id: "bohr-model.exam-derive",
          question: "Using Bohr's postulates, show that the radius of the nth orbit of hydrogen is proportional to n².",
          modelAnswer:
            "The Coulomb force provides the centripetal force: mv²/r = e²/(4πε₀r²), so mv²r = e²/(4πε₀).\nBohr's condition gives mvr = nh/2π; dividing gives v = e²/(2ε₀nh).\nSo r = nh/(2πmv) = n²h²ε₀/(πme²), which is proportional to n².",
        },
        {
          format: "challenge",
          kind: "mcq",
          id: "bohr-model.exam-period",
          question: "The time period of revolution of the electron in the nth Bohr orbit is proportional to:",
          options: [
            { text: "n³", correct: true, feedback: "Yes. T = 2πr/v ∝ n²/(1/n) = n³." },
            { text: "n²", feedback: "Divide r ∝ n² by v ∝ 1/n." },
            { text: "n", feedback: "T = 2πr/v ∝ n³." },
            { text: "1/n", feedback: "Larger orbits take longer." },
          ],
        },
      ],
    },
    {
      type: "cheatsheet",
      definitions: [{ term: "Stationary state", meaning: "An allowed orbit in which the electron does not radiate energy." }],
      formulas: [
        { tex: "mvr = \\frac{nh}{2\\pi}", note: "Bohr's quantisation condition." },
        { tex: "r_n = \\frac{n^2h^2\\varepsilon_0}{\\pi m e^2} = n^2a_0", note: "$a_0 = 5.3 \\times 10^{-11}$ m." },
        { tex: "v_n = \\frac{e^2}{2\\varepsilon_0 nh} = \\frac{v_1}{n}", note: "$v_1 \\approx 2.2 \\times 10^6$ m/s." },
        { tex: "h\\nu = E_i - E_f", note: "Photon emitted in a transition." },
      ],
      points: ["r ∝ n², v ∝ 1/n, T ∝ n³.", "Bohr's model applies to hydrogen-like (one-electron) atoms."],
      mistakes: ["Don't write L = nh: it's nh/2π."],
      examTips: ["In the derivation, number the two equations and divide them."],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "bohr-model.p-radius-n2",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "In Bohr's model, the radius of the nth orbit is proportional to",
      "options": [
        {
          "text": "1/n²",
          "feedback": "That's how |E| varies."
        },
        {
          "text": "n",
          "feedback": "It grows as n²."
        },
        {
          "text": "1/n",
          "feedback": "Higher orbits are larger."
        },
        {
          "text": "n²",
          "correct": true,
          "feedback": "r_n = n²a₀."
        }
      ]
    },
    {
      "id": "bohr-model.p-ar-classical",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "**Assertion (A):** According to Bohr, an electron in a stationary orbit radiates energy continuously.\n**Reason (R):** According to Bohr, the angular momentum of the electron can have any value.",
      "options": [
        {
          "text": "Both A and R are true, and R is the correct explanation of A.",
          "feedback": "A is false: stationary orbits don't radiate."
        },
        {
          "text": "Both A and R are true, but R is not the correct explanation of A.",
          "feedback": "A is false."
        },
        {
          "text": "A is true, but R is false.",
          "feedback": "A is false."
        },
        {
          "text": "Both A and R are false.",
          "correct": true,
          "feedback": "Correct. Both are false: stationary orbits don't radiate, and L = nh/2π is quantised."
        }
      ],
      "form": "assertion-reason"
    },
    {
      "id": "bohr-model.p-postulates",
      "kind": "written",
      "marks": 3,
      "level": "easy",
      "question": "State the three postulates of Bohr's model of the hydrogen atom.",
      "modelAnswer": "An electron revolves round the nucleus only in certain stable orbits (stationary states) without radiating energy.\nIn these orbits its angular momentum is an integral multiple of h/2π: mvr = nh/2π.\nWhen it jumps from a higher orbit to a lower one, it emits a photon of energy hν = E_i − E_f."
    },
    {
      "id": "bohr-model.p-derive-r",
      "kind": "written",
      "marks": 5,
      "level": "easy",
      "question": "Using Bohr's postulates, derive expressions for the radius of the nth orbit and the speed of the electron in it for hydrogen. Show that r ∝ n² and v ∝ 1/n.",
      "modelAnswer": "The Coulomb force provides the centripetal force: mv²/r = e²/(4πε₀r²), so mv²r = e²/(4πε₀).\nBohr's quantisation condition is mvr = nh/2π.\nDividing the first by the second gives v = e²/(2ε₀nh), so v ∝ 1/n.\nThen r = nh/(2πmv) = n²h²ε₀/(πme²), so r ∝ n².\nFor n = 1 the Bohr radius is a₀ ≈ 5.3 × 10⁻¹¹ m and v₁ ≈ 2.2 × 10⁶ m/s."
    },
    {
      "id": "bohr-model.p-r3",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "Find the radius of the third Bohr orbit of hydrogen and the electron's speed in it. ($a_0 = 0.53$ Å, $v_1 = 2.2 \\times 10^6$ m/s)",
      "modelAnswer": "r₃ = 3² × 0.53 Å = 4.77 Å ≈ 4.8 × 10⁻¹⁰ m.\nv₃ = v₁/3 = 2.2 × 10⁶/3 ≈ 7.3 × 10⁵ m/s."
    },
    {
      "id": "bohr-model.p-case-orbits",
      "kind": "case",
      "marks": 4,
      "level": "average",
      "passage": "In Bohr's model of hydrogen, the radius of the first orbit is a₀ = 0.53 × 10⁻¹⁰ m and the speed of the electron in it is about 2.2 × 10⁶ m/s.",
      "parts": [
        {
          "kind": "mcq",
          "id": "bohr-model.p-case-orbits-1",
          "question": "The radius of the second orbit is",
          "options": [
            {
              "text": "1.06 × 10⁻¹⁰ m",
              "feedback": "r ∝ n², not n."
            },
            {
              "text": "0.53 × 10⁻¹⁰ m",
              "feedback": "That's the first orbit."
            },
            {
              "text": "0.13 × 10⁻¹⁰ m",
              "feedback": "Higher orbits are larger."
            },
            {
              "text": "2.12 × 10⁻¹⁰ m",
              "correct": true,
              "feedback": "4a₀."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "bohr-model.p-case-orbits-2",
          "question": "The speed in the second orbit is",
          "options": [
            {
              "text": "4.4 × 10⁶ m/s",
              "feedback": "Outer electrons move slower."
            },
            {
              "text": "2.2 × 10⁶ m/s",
              "feedback": "It changes with n."
            },
            {
              "text": "0.55 × 10⁶ m/s",
              "feedback": "v ∝ 1/n, not 1/n²."
            },
            {
              "text": "1.1 × 10⁶ m/s",
              "correct": true,
              "feedback": "v ∝ 1/n."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "bohr-model.p-case-orbits-3",
          "question": "The angular momentum in the second orbit is",
          "options": [
            {
              "text": "h/2π",
              "feedback": "That's n = 1."
            },
            {
              "text": "h/π",
              "correct": true,
              "feedback": "2h/2π."
            },
            {
              "text": "2h",
              "feedback": "L = nh/2π."
            },
            {
              "text": "h/4π",
              "feedback": "L increases with n."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "bohr-model.p-case-orbits-4",
          "question": "Compared with the first orbit, the period of revolution in the second is",
          "options": [
            {
              "text": "4 times longer",
              "feedback": "T ∝ n³."
            },
            {
              "text": "the same",
              "feedback": "It depends on n."
            },
            {
              "text": "8 times longer",
              "correct": true,
              "feedback": "T ∝ n³."
            },
            {
              "text": "2 times longer",
              "feedback": "T = 2πr/v ∝ n²/(1/n)."
            }
          ]
        }
      ]
    },
    {
      "id": "bohr-model.p-ar-period",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "**Assertion (A):** The period of revolution of the electron in a Bohr orbit is proportional to n³.\n**Reason (R):** In Bohr's model, r ∝ n² and v ∝ 1/n.",
      "options": [
        {
          "text": "Both A and R are true, and R is the correct explanation of A.",
          "correct": true,
          "feedback": "Correct. T = 2πr/v ∝ n³."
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
      "id": "bohr-model.p-ten-lines",
      "kind": "written",
      "marks": 3,
      "level": "difficult",
      "question": "Hydrogen atoms are excited to n = 5. How many spectral lines can be emitted? Which of these transitions gives the longest wavelength, and which the shortest?",
      "modelAnswer": "The number of lines is n(n − 1)/2 = 5 × 4/2 = 10.\nThe longest wavelength comes from the smallest energy gap, the 5 → 4 transition.\nThe shortest wavelength comes from the largest gap, the 5 → 1 transition."
    },
    {
      "id": "bohr-model.p-case-hydrogenlike",
      "kind": "case",
      "marks": 4,
      "level": "difficult",
      "passage": "For a hydrogen-like ion with nuclear charge Ze and one electron (such as He⁺, Z = 2), Bohr's model gives r_n = n²a₀/Z and E_n = −13.6Z²/n² eV.",
      "parts": [
        {
          "kind": "mcq",
          "id": "bohr-model.p-case-hydrogenlike-1",
          "question": "The ground-state energy of He⁺ is",
          "options": [
            {
              "text": "−27.2 eV",
              "feedback": "Z² = 4, not 2."
            },
            {
              "text": "−13.6 eV",
              "feedback": "That's hydrogen."
            },
            {
              "text": "−6.8 eV",
              "feedback": "Multiply by Z²."
            },
            {
              "text": "−54.4 eV",
              "correct": true,
              "feedback": "−13.6 × 4."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "bohr-model.p-case-hydrogenlike-2",
          "question": "The radius of the first orbit of He⁺ is",
          "options": [
            {
              "text": "a₀",
              "feedback": "It depends on Z."
            },
            {
              "text": "2a₀",
              "feedback": "A larger nuclear charge pulls the electron closer."
            },
            {
              "text": "a₀/4",
              "feedback": "r ∝ 1/Z, not 1/Z²."
            },
            {
              "text": "a₀/2",
              "correct": true,
              "feedback": "r ∝ 1/Z."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "bohr-model.p-case-hydrogenlike-3",
          "question": "The energy needed to ionise He⁺ from its ground state is",
          "options": [
            {
              "text": "40.8 eV",
              "feedback": "That's the n = 1 → 2 gap."
            },
            {
              "text": "13.6 eV",
              "feedback": "That's hydrogen."
            },
            {
              "text": "27.2 eV",
              "feedback": "−13.6 × Z²."
            },
            {
              "text": "54.4 eV",
              "correct": true,
              "feedback": "From −54.4 eV to 0."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "bohr-model.p-case-hydrogenlike-4",
          "question": "Bohr's model works for He⁺ but not neutral helium because",
          "options": [
            {
              "text": "He⁺ has no electrons",
              "feedback": "It has one."
            },
            {
              "text": "helium has no nucleus",
              "feedback": "It does."
            },
            {
              "text": "it applies only to atoms with a single electron",
              "correct": true,
              "feedback": "Electron–electron repulsion isn't included."
            },
            {
              "text": "helium's electrons don't orbit",
              "feedback": "The model ignores electron interactions."
            }
          ]
        }
      ]
    },
    {
      "id": "bohr-model.p-limits-full",
      "kind": "written",
      "marks": 5,
      "level": "difficult",
      "question": "Show that Bohr's model gives T ∝ n³ for the period of revolution. State two successes and two limitations of Bohr's model.",
      "modelAnswer": "In Bohr's model r_n ∝ n² and v_n ∝ 1/n.\nSo the period T = 2πr_n/v_n ∝ n²/(1/n) = n³.\nSuccesses: it explains the stability of the hydrogen atom and gives its ionisation energy (13.6 eV) correctly.\nIt also explains hydrogen's line spectrum, with wavelengths that match experiment.\nLimitations: it applies only to one-electron atoms and ions, not to atoms with more electrons, and it cannot explain the relative intensities of spectral lines."
    },
  ],
  // practice-bank:end
};
