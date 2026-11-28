import type { Topic } from "../../schema";
import { ar } from "../shared";

export const nuclearModel: Topic = {
  id: "nuclear-model",
  title: "Rutherford's nuclear model",
  summary: "Aim closer to the nucleus and the alpha particle swings round more sharply. Aim dead centre and it stops and comes straight back.",
  minutes: 15,
  screens: [
    {
      type: "hook",
      messages: ["An alpha particle heads straight for a gold nucleus, slowing as the repulsion grows."],
      question: {
        kind: "mcq",
        id: "nuclear-model.headon",
        question: "What happens at the point where it stops?",
        options: [
          {
            text: "All its kinetic energy has become electric potential energy; then it is pushed straight back",
            correct: true,
            feedback: "Yes. That point is the distance of closest approach. It gives an upper limit for the size of the nucleus.",
          },
          { text: "It enters the nucleus", feedback: "With 5.5 MeV it can't overcome the repulsion of a gold nucleus; it stops short." },
          { text: "It orbits the nucleus", feedback: "Head-on, it simply stops and returns." },
        ],
      },
    },
    {
      type: "name-it",
      term: "Impact parameter",
      statement:
        "The perpendicular distance of the initial velocity of an alpha particle from the centre of the nucleus. A **small** impact parameter means a close approach and a **large** deflection; a head-on approach (impact parameter zero) turns the particle straight back (θ ≈ 180°). Few alpha particles have very small impact parameters, which is why so few rebound.",
    },
    {
      type: "chat",
      messages: [
        "For a head-on collision, at the closest distance $d$ the alpha particle (charge 2e) is momentarily at rest. Its initial kinetic energy K has all turned into potential energy in the field of the nucleus (charge Ze).",
      ],
    },
    {
      type: "derivation",
      title: "Distance of closest approach",
      steps: [
        "Initial kinetic energy K; at closest approach the alpha particle is momentarily at rest.",
        "Energy conservation: $K = \\frac{1}{4\\pi\\varepsilon_0}\\frac{(2e)(Ze)}{d}$.",
        "So $d = \\frac{1}{4\\pi\\varepsilon_0}\\frac{2Ze^2}{K}$.",
        "For gold (Z = 79) and K = 5.5 MeV: $d = \\frac{9 \\times 10^9 \\times 2 \\times 79 \\times (1.6 \\times 10^{-19})^2}{5.5 \\times 10^6 \\times 1.6 \\times 10^{-19}}$ $\\approx 4.1 \\times 10^{-14}$ m.",
        "The nucleus must be smaller than this: about 10⁻¹⁴ m or less.",
      ],
      result: "d = \\frac{1}{4\\pi\\varepsilon_0}\\frac{2Ze^2}{K}",
    },
    {
      type: "predict",
      question: {
        kind: "mcq",
        id: "nuclear-model.double-k",
        question: "If the alpha particle's kinetic energy is doubled, the distance of closest approach:",
        options: [
          { text: "halves", correct: true, feedback: "Yes. d ∝ 1/K." },
          { text: "doubles", feedback: "More energy lets it get closer." },
          { text: "is unchanged", feedback: "d depends on K." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "In Rutherford's model, electrons orbit the nucleus like planets, held by electrostatic attraction, which supplies the centripetal force: $\\frac{mv^2}{r} = \\frac{1}{4\\pi\\varepsilon_0}\\frac{e^2}{r^2}$ for hydrogen.",
      ],
    },
    {
      type: "derivation",
      title: "Energy of an electron in a circular orbit (hydrogen)",
      steps: [
        "Centripetal force from Coulomb attraction: $\\frac{mv^2}{r} = \\frac{e^2}{4\\pi\\varepsilon_0 r^2}$, so $mv^2 = \\frac{e^2}{4\\pi\\varepsilon_0 r}$.",
        "Kinetic energy: $K = \\tfrac12 mv^2 = \\frac{e^2}{8\\pi\\varepsilon_0 r}$.",
        "Potential energy: $U = -\\frac{e^2}{4\\pi\\varepsilon_0 r}$.",
        "Total energy: $E = K + U = -\\frac{e^2}{8\\pi\\varepsilon_0 r}$, negative because the electron is bound; $E = -K$.",
      ],
      result: "E = -\\frac{e^2}{8\\pi\\varepsilon_0 r}",
    },
    {
      type: "trap",
      messages: ["Rutherford's planetary atom looks neat."],
      question: {
        kind: "mcq",
        id: "nuclear-model.collapse",
        question: "What is its fatal flaw according to classical physics?",
        options: [
          {
            text: "An orbiting electron accelerates, so it should radiate, lose energy and spiral into the nucleus",
            correct: true,
            feedback: "Yes. The atom would collapse in about 10⁻⁸ s, and its spiralling would give a continuous spectrum, not lines.",
          },
          { text: "Electrons are too light to orbit", feedback: "Lightness isn't the problem: accelerating charges radiate." },
          { text: "The nucleus would repel the electrons", feedback: "The nucleus attracts electrons." },
        ],
      },
    },
    {
      type: "worked",
      problem: "An alpha particle of kinetic energy 5.0 MeV heads straight at a silver nucleus (Z = 47). Find its distance of closest approach. ($\\frac{1}{4\\pi\\varepsilon_0}$ = 9 × 10⁹ N m² C⁻², e = 1.6 × 10⁻¹⁹ C)",
      steps: [
        "At closest approach it stops for an instant: all its kinetic energy has become electric potential energy.",
        "$K = \\frac{1}{4\\pi\\varepsilon_0}\\frac{(2e)(Ze)}{d}$, so $d = \\frac{1}{4\\pi\\varepsilon_0}\\frac{2Ze^2}{K}$.",
        "$K = 5.0 \\times 1.6 \\times 10^{-13}$ $= 8.0 \\times 10^{-13}$ J.",
        "$d = \\frac{9 \\times 10^9 \\times 94 \\times (1.6 \\times 10^{-19})^2}{8.0 \\times 10^{-13}}$ $\\approx 2.7 \\times 10^{-14}$ m.",
        "That is about 27 fm: the nucleus must be smaller than this.",
      ],
      answer: "About 2.7 × 10⁻¹⁴ m (27 fm).",
    },
    {
      type: "explain-it",
      id: "nuclear-model.explain-flaws",
      prompt: "Explain two drawbacks of Rutherford's nuclear model of the atom.",
      modelAnswer:
        "First, an electron moving in a circular orbit is accelerating, and by classical electromagnetic theory an accelerating charge radiates energy. The electron would lose energy and spiral into the nucleus, so atoms would not be stable. Second, as the electron spiralled inwards its frequency of revolution would change continuously, so it would emit a continuous spectrum, whereas atoms actually emit line spectra.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "1-mark",
          kind: "written",
          id: "nuclear-model.exam-impact",
          question: "Define impact parameter.",
          modelAnswer: "The perpendicular distance of the initial velocity vector of the alpha particle from the centre of the nucleus.",
        },
        {
          format: "assertion-reason",
          kind: "mcq",
          id: "nuclear-model.exam-ar-negative",
          question:
            "**Assertion (A):** The total energy of an electron in an orbit is negative.\n**Reason (R):** The electron is bound to the nucleus.",
          options: ar(0, [
            "Correct. Energy must be supplied to free it.",
            "R explains A.",
            "R is true.",
            "Both are true.",
          ]),
        },
        {
          format: "short-answer",
          kind: "written",
          id: "nuclear-model.exam-closest",
          question: "Derive an expression for the distance of closest approach of an alpha particle of kinetic energy K to a nucleus of atomic number Z.",
          modelAnswer: "At closest approach (head-on), the alpha particle momentarily stops, so all its kinetic energy becomes electrostatic potential energy.\nK = (1/4πε₀)(2e)(Ze)/d, so d = 2Ze²/(4πε₀K).",
        },
        {
          format: "challenge",
          kind: "mcq",
          id: "nuclear-model.exam-ratio",
          question: "For an electron in orbit, the ratio of kinetic energy to total energy is:",
          options: [
            { text: "−1", correct: true, feedback: "Yes. E = −K." },
            { text: "1", feedback: "Total energy is negative; K is positive." },
            { text: "−2", feedback: "That's U/K (U = −2K). The question asks K/E = K/(−K) = −1." },
            { text: "1/2", feedback: "K/E = K/(−K) = −1." },
          ],
        },
      ],
    },
    {
      type: "cheatsheet",
      definitions: [
        { term: "Impact parameter", meaning: "The perpendicular distance of the initial velocity of an alpha particle from the centre of the nucleus." },
        { term: "Distance of closest approach", meaning: "The minimum distance from the nucleus reached by an alpha particle in a head-on collision, where its kinetic energy has all become potential energy." },
      ],
      formulas: [
        { tex: "d = \\frac{1}{4\\pi\\varepsilon_0}\\frac{2Ze^2}{K}", note: "Closest approach; d ∝ 1/K." },
        { tex: "E = -\\frac{e^2}{8\\pi\\varepsilon_0 r} = -K,\\quad U = -2K", note: "Electron in a circular orbit." },
      ],
      points: [
        "Small impact parameter → large scattering angle; zero → rebounds (180°).",
        "5.5 MeV alpha on gold: d ≈ 4 × 10⁻¹⁴ m.",
        "Rutherford's model fails: accelerating electrons should radiate and spiral in; it predicts continuous spectra.",
      ],
      mistakes: ["Don't use charge e for the alpha particle: it's 2e."],
      examTips: ["Write the energy balance K = U at closest approach."],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "nuclear-model.p-closest",
      "kind": "written",
      "marks": 3,
      "level": "easy",
      "question": "Derive the distance of closest approach of an alpha particle of kinetic energy K to a nucleus of charge Ze.",
      "modelAnswer": "In a head-on approach the alpha particle stops momentarily at the distance of closest approach d.\nAll its kinetic energy is then electrostatic potential energy: K = (1/4πε₀)(2e)(Ze)/d.\nSo d = 2Ze²/(4πε₀K)."
    },
    {
      "id": "nuclear-model.p-double-k",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "If the kinetic energy of an alpha particle is doubled, its distance of closest approach to a nucleus",
      "options": [
        {
          "text": "becomes four times",
          "feedback": "d ∝ 1/K."
        },
        {
          "text": "doubles",
          "feedback": "More energy, closer approach."
        },
        {
          "text": "is unchanged",
          "feedback": "d depends on K."
        },
        {
          "text": "halves",
          "correct": true,
          "feedback": "d ∝ 1/K."
        }
      ]
    },
    {
      "id": "nuclear-model.p-ar-radiate",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "**Assertion (A):** Rutherford's nuclear model cannot explain the stability of atoms.\n**Reason (R):** In Rutherford's model, the nucleus is positively charged.",
      "options": [
        {
          "text": "Both A and R are true, and R is the correct explanation of A.",
          "feedback": "Both are true, but the nucleus's charge doesn't explain the instability (accelerating electrons should radiate)."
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
      "id": "nuclear-model.p-flaws",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "Give two limitations of Rutherford's nuclear model of the atom.",
      "modelAnswer": "An orbiting electron is accelerating, so by classical theory it should radiate energy and spiral into the nucleus: the atom would not be stable.\nAs it spiralled in, it would emit a continuous spectrum, but atoms emit line spectra."
    },
    {
      "id": "nuclear-model.p-case-closest",
      "kind": "case",
      "marks": 4,
      "level": "average",
      "passage": "An alpha particle (charge 2e) of kinetic energy 7.7 MeV moves head-on towards a gold nucleus (Z = 79). Take 1/4πε₀ = 9 × 10⁹ N m² C⁻², e = 1.6 × 10⁻¹⁹ C.",
      "parts": [
        {
          "kind": "mcq",
          "id": "nuclear-model.p-case-closest-1",
          "question": "At closest approach, the alpha particle's kinetic energy is",
          "options": [
            {
              "text": "7.7 MeV",
              "feedback": "It has all become potential energy."
            },
            {
              "text": "zero",
              "correct": true,
              "feedback": "It stops momentarily."
            },
            {
              "text": "3.85 MeV",
              "feedback": "Head-on, it stops completely."
            },
            {
              "text": "negative",
              "feedback": "Kinetic energy can't be negative."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "nuclear-model.p-case-closest-2",
          "question": "The distance of closest approach is about",
          "options": [
            {
              "text": "3.0 × 10⁻¹⁰ m",
              "feedback": "That's atomic size."
            },
            {
              "text": "4.1 × 10⁻¹⁴ m",
              "feedback": "That's for 5.5 MeV."
            },
            {
              "text": "1.5 × 10⁻¹⁴ m",
              "feedback": "Use charge 2e for the alpha."
            },
            {
              "text": "3.0 × 10⁻¹⁴ m",
              "correct": true,
              "feedback": "9 × 10⁹ × 2 × 79 × e²/(7.7 MeV)."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "nuclear-model.p-case-closest-3",
          "question": "This gives",
          "options": [
            {
              "text": "an upper limit on the size of the gold nucleus",
              "correct": true,
              "feedback": "The nucleus must be smaller."
            },
            {
              "text": "the exact radius of the nucleus",
              "feedback": "It's an upper limit."
            },
            {
              "text": "the size of the alpha particle",
              "feedback": "It concerns the nucleus."
            },
            {
              "text": "the radius of the atom",
              "feedback": "The atom is about 10⁴ times larger."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "nuclear-model.p-case-closest-4",
          "question": "With a 11 MeV alpha particle, the closest approach would be",
          "options": [
            {
              "text": "the same",
              "feedback": "d depends on K."
            },
            {
              "text": "zero",
              "feedback": "It still stops short of the centre."
            },
            {
              "text": "smaller (about 2.1 × 10⁻¹⁴ m)",
              "correct": true,
              "feedback": "d ∝ 1/K."
            },
            {
              "text": "larger",
              "feedback": "More energy, closer."
            }
          ]
        }
      ]
    },
    {
      "id": "nuclear-model.p-orbit-energy",
      "kind": "written",
      "marks": 5,
      "level": "average",
      "question": "In Rutherford's planetary model of hydrogen, show that the total energy of the electron in an orbit of radius r is −e²/(8πε₀r). What are its kinetic and potential energies? Why does this model fail?",
      "modelAnswer": "The Coulomb attraction provides the centripetal force: mv²/r = e²/(4πε₀r²), so mv² = e²/(4πε₀r).\nSo the kinetic energy is K = ½mv² = e²/(8πε₀r).\nThe potential energy is U = −e²/(4πε₀r), so the total energy is E = K + U = −e²/(8πε₀r) = −K (and U = 2E).\nBut an orbiting electron is accelerating and, by classical theory, should radiate energy and spiral into the nucleus.\nSo atoms would be unstable and would give continuous spectra, contrary to observation."
    },
    {
      "id": "nuclear-model.p-eleven",
      "kind": "written",
      "marks": 2,
      "level": "difficult",
      "question": "Why does an alpha particle approaching a nucleus with a small impact parameter get deflected more than one with a large impact parameter?",
      "modelAnswer": "With a small impact parameter the alpha particle passes much closer to the nucleus, where the Coulomb repulsion (∝ 1/r²) is far stronger.\nThe stronger force acting near the nucleus changes its direction more, giving a larger scattering angle."
    },
    {
      "id": "nuclear-model.p-closest-full",
      "kind": "written",
      "marks": 5,
      "level": "difficult",
      "question": "Derive the distance of closest approach of an alpha particle to a nucleus. Calculate it for a 5.5 MeV alpha particle and a gold nucleus (Z = 79), and explain what it tells us about the size of the nucleus. (1/4πε₀ = 9 × 10⁹ N m² C⁻²)",
      "modelAnswer": "For a head-on approach the alpha particle (charge 2e) stops momentarily at distance d from the nucleus (charge Ze).\nAll its kinetic energy then becomes electrostatic potential energy: K = (1/4πε₀)(2Ze²)/d, so d = 2Ze²/(4πε₀K).\nWith K = 5.5 × 10⁶ × 1.6 × 10⁻¹⁹ J: d = 9 × 10⁹ × 2 × 79 × (1.6 × 10⁻¹⁹)²/(5.5 × 10⁶ × 1.6 × 10⁻¹⁹).\nSo d ≈ 4.1 × 10⁻¹⁴ m.\nThe alpha particle never touches the nucleus, so the nucleus must be smaller than about 10⁻¹⁴ m, about 10⁴ times smaller than the atom."
    },
  ],
  // practice-bank:end
};
