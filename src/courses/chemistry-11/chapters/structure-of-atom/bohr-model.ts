import type { Topic } from "../../schema";
import { ar } from "../shared";

export const bohrModel: Topic = {
  id: "bohr-model",
  title: "Bohr's model of the hydrogen atom",
  summary: "Bohr fixed Rutherford's collapsing atom with one bold rule: electrons may only sit on certain energy levels.",
  minutes: 13,
  screens: [
    {
      type: "hook",
      messages: [
        "Rutherford's orbiting electron should radiate energy and spiral into the nucleus within a hundred-millionth of a second. Yet hydrogen atoms last forever.",
      ],
      question: {
        kind: "mcq",
        id: "bohr-model.idea",
        question: "What did Niels Bohr (1913) propose?",
        options: [
          {
            text: "Electrons move only in certain fixed orbits, where they don't radiate energy",
            correct: true,
            feedback: "Yes. These 'stationary states' have fixed energies. Energy changes only when an electron jumps between them.",
          },
          { text: "Electrons sit still beside the nucleus", feedback: "Bohr's electrons do move, but only in allowed orbits with fixed energies." },
          { text: "The nucleus repels electrons to keep them away", feedback: "The nucleus attracts electrons. Bohr's rule is about which orbits are allowed." },
        ],
      },
    },
    {
      type: "name-it",
      term: "Bohr's postulates",
      statement:
        "(1) Electrons move in circular orbits (stationary states or energy levels) of fixed energy, without radiating. (2) Energy is absorbed or emitted only when an electron jumps between levels: $\\Delta E = E_2 - E_1 = h\\nu$. (3) Only orbits whose angular momentum is a whole-number multiple of $h/2\\pi$ are allowed:",
      formula: "m_e v r = n\\,\\dfrac{h}{2\\pi}",
    },
    {
      type: "chat",
      messages: [
        "From these, Bohr calculated the energy and size of each level. For hydrogen: $E_n = -2.18 \\times 10^{-18}\\left(\\dfrac{1}{n^2}\\right)$ J, and radius $r_n = 52.9\\,n^2$ pm.",
        "For hydrogen-like ions (one electron, like $\\ce{He+}$ and $\\ce{Li^2+}$): $E_n = -2.18 \\times 10^{-18}\\,(Z^2/n^2)$ J and $r_n = 52.9\\,(n^2/Z)$ pm.",
      ],
    },
    {
      type: "predict",
      messages: ["n = 1 has radius 52.9 pm (the Bohr radius)."],
      question: {
        kind: "mcq",
        id: "bohr-model.radius",
        question: "What's the radius of the n = 2 orbit in hydrogen?",
        options: [
          { text: "211.6 pm", correct: true, feedback: "Yes. 52.9 × 2² = 211.6 pm." },
          { text: "105.8 pm", feedback: "Radius grows with n², not n: × 4." },
          { text: "26.5 pm", feedback: "Higher orbits are bigger, not smaller." },
        ],
      },
    },
    {
      type: "trap",
      messages: ["$E_1 = -2.18 \\times 10^{-18}$ J for hydrogen."],
      question: {
        kind: "mcq",
        id: "bohr-model.energy",
        question: "What is $E_2$?",
        options: [
          { text: "−5.45 × 10⁻¹⁹ J", correct: true, feedback: "Yes. −2.18 × 10⁻¹⁸ ÷ 4. Higher levels are **less negative**, so higher in energy." },
          { text: "−8.72 × 10⁻¹⁸ J", feedback: "That multiplies by 4. Energy goes as 1/n², so divide by 4." },
          { text: "+5.45 × 10⁻¹⁹ J", feedback: "All bound levels are negative. Zero is the free electron at n = ∞." },
        ],
      },
      after: [
        "Why negative? Zero energy is defined for an electron completely free of the nucleus (n = ∞). A bound electron has less energy than that, so its energy is negative.",
        "Removing hydrogen's electron from n = 1 needs 2.18 × 10⁻¹⁸ J (13.6 eV, or 1312 kJ mol⁻¹): its ionisation energy.",
      ],
    },
    {
      type: "chat",
      messages: [
        "Bohr's model explained the hydrogen spectrum beautifully. But it **failed** for atoms with more than one electron, couldn't explain the fine splitting of lines (or their splitting in magnetic and electric fields), and couldn't explain how atoms form molecules.",
        "It also gives electrons exact orbits, which, as you'll see next, quantum mechanics says is impossible.",
      ],
    },
    {
      type: "worked",
      problem: "In a hydrogen atom, the electron falls from $n = 3$ to $n = 2$. Find the energy of the photon emitted and its wavelength.",
      steps: [
        "$E_n = -2.18 \\times 10^{-18}/n^2$ J. So $E_3$ = −2.18 × 10⁻¹⁸ ÷ 9 = −2.42 × 10⁻¹⁹ J and $E_2$ = −2.18 × 10⁻¹⁸ ÷ 4 = −5.45 × 10⁻¹⁹ J.",
        "Energy given out: ΔE = $E_3 - E_2$ = −2.42 × 10⁻¹⁹ − (−5.45 × 10⁻¹⁹) = 3.03 × 10⁻¹⁹ J.",
        "Wavelength: λ = $hc$/ΔE = (6.626 × 10⁻³⁴ × 3.0 × 10⁸) ÷ (3.03 × 10⁻¹⁹) = 6.56 × 10⁻⁷ m.",
      ],
      answer: "ΔE ≈ 3.03 × 10⁻¹⁹ J, λ ≈ 656 nm: the red line of the Balmer series, the one that makes hydrogen glow pinkish-red.",
    },
    {
      type: "worked",
      problem: "For the one-electron ion $\\ce{He+}$ ($Z$ = 2), find (a) the radius of its first orbit and (b) the energy needed to remove the electron from $n$ = 1.",
      steps: [
        "(a) $r_n = 52.9\\,n^2/Z$ pm = 52.9 × 1 ÷ 2 = 26.5 pm. The double charge pulls the electron in to half hydrogen's radius.",
        "(b) $E_1 = -2.18 \\times 10^{-18} \\times Z^2/n^2$ J = −2.18 × 10⁻¹⁸ × 4 = −8.72 × 10⁻¹⁸ J.",
        "Removing the electron takes it to $E_\\infty$ = 0, so the energy needed = 0 − (−8.72 × 10⁻¹⁸) = 8.72 × 10⁻¹⁸ J.",
      ],
      answer: "(a) 26.5 pm; (b) 8.72 × 10⁻¹⁸ J, four times hydrogen's ionisation energy.",
    },
    {
      type: "explain-it",
      id: "bohr-model.explain-spectrum",
      prompt: "How does Bohr's model explain the line spectrum of hydrogen?",
      modelAnswer:
        "In Bohr's model the electron can only occupy levels with fixed energies, Eₙ = −2.18 × 10⁻¹⁸/n² J. When it jumps from a higher level to a lower one, it emits a photon with energy equal to the difference, ΔE = hν. Since only certain energy differences are possible, only certain frequencies are emitted, giving lines. Jumps ending on n = 1 give the Lyman series, on n = 2 the Balmer series, and so on.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "1-mark",
          kind: "written",
          id: "bohr-model.exam-energy",
          question: "Write the expression for the energy of the electron in the nth orbit of the hydrogen atom.",
          modelAnswer: "$E_n = -2.18 \\times 10^{-18}\\left(\\dfrac{1}{n^2}\\right)$ J.",
        },
        {
          format: "assertion-reason",
          kind: "mcq",
          id: "bohr-model.exam-ar-negative",
          question:
            "**Assertion (A):** The energy of an electron in a hydrogen atom is negative.\n**Reason (R):** The energy of a free electron at infinite distance from the nucleus is taken as zero, and a bound electron has lower energy.",
          options: ar(0, [
            "Correct.",
            "R explains A.",
            "R is true.",
            "A is true: Eₙ is negative for all n.",
          ]),
        },
        {
          format: "short-answer",
          kind: "written",
          id: "bohr-model.exam-ionise",
          question: "How much energy is needed to remove the electron from a hydrogen atom in the n = 3 level?",
          modelAnswer: "E₃ = −2.18 × 10⁻¹⁸ ÷ 9 = −2.42 × 10⁻¹⁹ J. Energy needed to reach n = ∞ (E = 0): 2.42 × 10⁻¹⁹ J.",
        },
        {
          format: "challenge",
          kind: "mcq",
          id: "bohr-model.exam-he",
          question: "The radius of the first Bohr orbit of $\\ce{He+}$ (Z = 2) is:",
          options: [
            { text: "26.45 pm", correct: true, feedback: "Yes. 52.9 × 1²/2." },
            { text: "105.8 pm", feedback: "Radius is divided by Z, not multiplied." },
            { text: "52.9 pm", feedback: "That's hydrogen. The larger nuclear charge pulls the electron closer: ÷ Z." },
            { text: "13.2 pm", feedback: "Divide by Z (2), not Z² (4), for the radius." },
          ],
        },
      ],
    },
    {
      type: "cheatsheet",
      definitions: [
        { term: "Stationary state", meaning: "An allowed orbit (energy level) in which an electron moves without radiating energy." },
        { term: "Ionisation energy (H)", meaning: "Energy to remove the electron from n = 1 to n = ∞: 2.18 × 10⁻¹⁸ J per atom." },
      ],
      formulas: [
        { tex: "E_n = -2.18 \\times 10^{-18}\\,\\dfrac{Z^2}{n^2}\\ \\text{J}", note: "Z = 1 for hydrogen.", units: "J" },
        { tex: "r_n = 52.9\\,\\dfrac{n^2}{Z}\\ \\text{pm}", note: "Bohr radius a₀ = 52.9 pm.", units: "pm" },
        { tex: "m_e v r = \\dfrac{nh}{2\\pi}", note: "Quantised angular momentum.", units: "J s" },
        { tex: "h\\nu = 2.18 \\times 10^{-18}\\left(\\dfrac{1}{n_f^2} - \\dfrac{1}{n_i^2}\\right)\\ \\text{J}", note: "Energy of the photon emitted when the electron falls from $n_i$ to $n_f$ ($n_i > n_f$)." },
      ],
      points: [
        "Energy is negative for bound electrons; zero at n = ∞.",
        "Higher n → larger radius (∝ n²) and higher (less negative) energy.",
        "H ionisation energy: 2.18 × 10⁻¹⁸ J = 13.6 eV = 1312 kJ mol⁻¹.",
        "Limitations: fails for multi-electron atoms, fine structure, Zeeman and Stark effects, chemical bonding; conflicts with the uncertainty principle.",
      ],
      mistakes: [
        "Don't drop the minus sign in $E_n$.",
        "Don't use the Bohr model for multi-electron atoms.",
      ],
      examTips: [
        "Keep track of signs: emission → energy released; absorption → energy needed.",
        "For ions like He⁺ and Li²⁺, don't forget Z² in energy and Z in radius.",
      ],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "bohr-model.p-postulates",
      "kind": "written",
      "marks": 5,
      "level": "easy",
      "question": "State the postulates of Bohr's model of the hydrogen atom and give one of its limitations.",
      "modelAnswer": "Electrons move round the nucleus in certain circular orbits (stationary states) of fixed energy without radiating.\nThe energy of the nth orbit of hydrogen is $E_n = -2.18 \\times 10^{-18}/n^2$ J, so the energy is quantised.\nOnly orbits in which the angular momentum is a whole-number multiple of $h/2\\pi$ are allowed: $mvr = nh/2\\pi$.\nAn electron absorbs or emits energy only when it jumps between orbits, with $\\Delta E = h\\nu$.\nLimitation: it can't explain the spectra of atoms with more than one electron, or the splitting of lines in magnetic and electric fields."
    },
    {
      "id": "bohr-model.p-h-energies",
      "kind": "written",
      "marks": 3,
      "level": "average",
      "question": "Using $E_n = -2.18 \\times 10^{-18}/n^2$ J, find the energy of the electron in the first and third orbits of hydrogen, and the energy needed to move it from the first to the third orbit.",
      "modelAnswer": "In the first orbit the energy is $E_1 = -2.18 \\times 10^{-18}$ J.\nIn the third orbit it is $E_3 = -2.18 \\times 10^{-18}/9 \\approx -2.42 \\times 10^{-19}$ J.\nThe energy needed is $E_3 - E_1 \\approx 1.94 \\times 10^{-18}$ J, which the electron must absorb."
    },
    {
      "id": "bohr-model.p-he-plus",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "The energy of the electron in the ground state of $\\ce{He+}$ is",
      "options": [
        {
          "text": "$-8.72 \\times 10^{-18}$ J",
          "correct": true,
          "feedback": "$-2.18 \\times 10^{-18} \\times Z^2$ with Z = 2."
        },
        {
          "text": "$-2.18 \\times 10^{-18}$ J",
          "feedback": "That's hydrogen; multiply by Z² = 4."
        },
        {
          "text": "$+8.72 \\times 10^{-18}$ J",
          "feedback": "Bound states have negative energy."
        },
        {
          "text": "$-4.36 \\times 10^{-18}$ J",
          "feedback": "Use Z², not Z."
        }
      ]
    },
    {
      "id": "bohr-model.p-ar-zeeman",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "**Assertion (A):** Bohr's model explains the spectra of hydrogen-like ions such as $\\ce{He+}$.\n**Reason (R):** Bohr's model explains the splitting of spectral lines in a magnetic field (Zeeman effect).",
      "options": [
        {
          "text": "Both A and R are true, and R is the correct explanation of A.",
          "feedback": "R is false."
        },
        {
          "text": "Both A and R are true, but R is not the correct explanation of A.",
          "feedback": "R is false: it can't explain the Zeeman effect."
        },
        {
          "text": "A is true, but R is false.",
          "correct": true,
          "feedback": "Correct. A is true, but R is false."
        },
        {
          "text": "A is false, but R is true.",
          "feedback": "A is true."
        }
      ],
      "form": "assertion-reason"
    },
    {
      "id": "bohr-model.p-li-radius",
      "kind": "written",
      "marks": 2,
      "level": "difficult",
      "question": "The radius of the nth Bohr orbit of a hydrogen-like ion is $r_n = 52.9\\,n^2/Z$ pm. Find the radius of the second orbit of $\\ce{Li^2+}$ (Z = 3).",
      "modelAnswer": "For the second orbit $n = 2$, and lithium has $Z = 3$.\nSo the radius is $52.9 \\times 2^2/3 \\approx 70.5$ pm, smaller than in hydrogen because the nucleus pulls more strongly."
    },
    {
      "id": "bohr-model.p-case-bohr",
      "kind": "case",
      "marks": 4,
      "level": "difficult",
      "passage": "For hydrogen-like species, Bohr's model gives $E_n = -2.18 \\times 10^{-18}\\,Z^2/n^2$ J and $r_n = 52.9\\,n^2/Z$ pm.",
      "parts": [
        {
          "kind": "mcq",
          "id": "bohr-model.p-case-bohr-1",
          "question": "The ionisation energy of a hydrogen atom in its ground state is",
          "options": [
            {
              "text": "$8.72 \\times 10^{-18}$ J",
              "feedback": "That's He⁺."
            },
            {
              "text": "$5.45 \\times 10^{-19}$ J",
              "feedback": "That's from n = 2."
            },
            {
              "text": "$2.18 \\times 10^{-18}$ J",
              "correct": true,
              "feedback": "Energy to take the electron from n = 1 to ∞."
            },
            {
              "text": "$-2.18 \\times 10^{-18}$ J",
              "feedback": "Energy supplied is positive."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "bohr-model.p-case-bohr-2",
          "question": "The radius of the second orbit of hydrogen is",
          "options": [
            {
              "text": "52.9 pm",
              "feedback": "That's n = 1."
            },
            {
              "text": "26.5 pm",
              "feedback": "Radius grows with n²."
            },
            {
              "text": "211.6 pm",
              "correct": true,
              "feedback": "52.9 × 4."
            },
            {
              "text": "105.8 pm",
              "feedback": "Use n² = 4."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "bohr-model.p-case-bohr-3",
          "question": "The energy emitted when the electron falls from $n = 2$ to $n = 1$ in hydrogen is",
          "options": [
            {
              "text": "$5.45 \\times 10^{-19}$ J",
              "feedback": "That's E₂'s magnitude."
            },
            {
              "text": "$2.18 \\times 10^{-18}$ J",
              "feedback": "That's to infinity."
            },
            {
              "text": "$1.09 \\times 10^{-18}$ J",
              "feedback": "Use 1 − 1/4 = 3/4."
            },
            {
              "text": "$1.64 \\times 10^{-18}$ J",
              "correct": true,
              "feedback": "$2.18 \\times 10^{-18} \\times \\tfrac34$."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "bohr-model.p-case-bohr-4",
          "question": "As $n$ increases, the energy levels get",
          "options": [
            {
              "text": "more negative",
              "feedback": "They become less negative."
            },
            {
              "text": "further apart",
              "feedback": "They crowd together."
            },
            {
              "text": "equally spaced",
              "feedback": "Spacing shrinks."
            },
            {
              "text": "closer together",
              "correct": true,
              "feedback": "1/n² differences shrink."
            }
          ]
        }
      ]
    },
    {
      "id": "bohr-model.p-ionisation-full",
      "kind": "written",
      "marks": 5,
      "level": "difficult",
      "question": "Using $E_n = -2.18 \\times 10^{-18}/n^2$ J for hydrogen, find (a) the ionisation energy of one atom from the ground state, (b) the ionisation energy in kJ mol⁻¹, (c) the energy to ionise from $n = 2$, (d) the longest wavelength that can do this. (e) Give one limitation of Bohr's model. ($N_A = 6.022 \\times 10^{23}$, $hc = 1.988 \\times 10^{-25}$ J m)",
      "modelAnswer": "(a) Ionisation takes the electron from $n = 1$ to $n = \\infty$ (energy 0), which needs $2.18 \\times 10^{-18}$ J.\n(b) For a mole of atoms it is $2.18 \\times 10^{-18} \\times 6.022 \\times 10^{23} \\approx 1.31 \\times 10^6$ J, i.e. about 1312 kJ mol⁻¹.\n(c) From $n = 2$, the energy needed is $2.18 \\times 10^{-18}/4 \\approx 5.45 \\times 10^{-19}$ J.\n(d) The longest wavelength that can do this is $\\lambda = hc/E = 1.988 \\times 10^{-25}/5.45 \\times 10^{-19} \\approx 3.65 \\times 10^{-7}$ m, i.e. 365 nm.\n(e) It can't explain the spectra of multi-electron atoms, and it ignores the wave nature of the electron and the uncertainty principle."
    },
  ],
  // practice-bank:end
};
