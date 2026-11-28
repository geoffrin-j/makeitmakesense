import type { Topic } from "../../schema";
import { ar } from "../shared";

export const atomicModels: Topic = {
  id: "atomic-models",
  title: "Thomson's and Rutherford's models",
  summary: "Firing particles at gold foil, Rutherford saw a few bounce straight back. The atom had a tiny, heavy core.",
  minutes: 12,
  screens: [
    {
      type: "hook",
      messages: [
        "Rutherford fired fast, positively charged α-particles at a very thin gold foil.",
        "Most went straight through. A few were deflected. About 1 in 20,000 bounced almost straight back.",
      ],
      question: {
        kind: "mcq",
        id: "atomic-models.bounce",
        question: "What could make an α-particle bounce straight back?",
        options: [
          {
            text: "A tiny, very dense, positively charged core in each atom",
            correct: true,
            feedback: "Yes. Only a concentrated positive charge with most of the atom's mass could repel it that strongly.",
          },
          { text: "Electrons blocking its path", feedback: "Electrons are about 7000 times lighter than α-particles. They can't turn one around." },
          { text: "Positive charge spread evenly through the atom", feedback: "Spread-out charge would only nudge the particles slightly. Something concentrated is needed." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "Before this, J. J. Thomson pictured the atom as a sphere (radius about 10⁻¹⁰ m) of evenly spread positive charge with electrons embedded in it, like seeds in a watermelon (the 'plum pudding' model).",
        "It explained why atoms are neutral, but it could never explain α-particles bouncing back.",
      ],
    },
    {
      type: "name-it",
      term: "Rutherford's nuclear model",
      statement:
        "The positive charge and most of the mass of an atom are packed into an extremely small **nucleus** (radius about 10⁻¹⁵ m). Electrons move around the nucleus in circular paths called orbits, held by electrostatic attraction. Most of the atom is empty space.",
    },
    {
      type: "predict",
      messages: ["An atom's radius is about 10⁻¹⁰ m and its nucleus about 10⁻¹⁵ m."],
      question: {
        kind: "mcq",
        id: "atomic-models.scale",
        question: "If the nucleus were a cricket ball, how big would the atom be?",
        options: [
          { text: "A sphere about 5 km in radius", correct: true, feedback: "Yes. The atom is about 100,000 times larger than its nucleus." },
          { text: "About the size of a stadium seat", feedback: "Far too small. The ratio is 10⁵: the atom would be kilometres across." },
          { text: "About twice the size of the ball", feedback: "The nucleus is tiny compared with the atom: a ratio of about 100,000." },
        ],
      },
    },
    {
      type: "trap",
      messages: ["Classical physics says any charged particle moving in a circle (accelerating) gives off electromagnetic radiation."],
      question: {
        kind: "mcq",
        id: "atomic-models.collapse",
        question: "What should happen to an orbiting electron?",
        options: [
          {
            text: "It loses energy and spirals into the nucleus",
            correct: true,
            feedback: "Yes. In about 10⁻⁸ s. But atoms are stable, so Rutherford's model must be incomplete.",
          },
          { text: "It orbits forever, like a planet", feedback: "Planets aren't charged. A charged orbiting electron should radiate energy and spiral inwards." },
        ],
      },
      after: ["Rutherford's model also said nothing about how electrons are arranged or what their energies are. Bohr's model tackled this next."],
    },
    {
      type: "chat",
      messages: [
        "Rutherford's model had a second gap. It said nothing about how the electrons are arranged or what energies they have.",
        "So it couldn't explain why each element gives its own sharp line spectrum. Fixing both gaps is what Bohr's model, and later quantum mechanics, set out to do.",
      ],
    },
    {
      type: "worked",
      problem: "An atom has a radius of about 10⁻¹⁰ m and its nucleus about 10⁻¹⁵ m. What fraction of the atom's volume does the nucleus fill?",
      steps: [
        "Volume of a sphere = $\\frac{4}{3}\\pi r^3$, so the ratio of volumes = (ratio of radii)³; the $\\frac{4}{3}\\pi$ cancels.",
        "Ratio of radii = 10⁻¹⁵ ÷ 10⁻¹⁰ = 10⁻⁵.",
        "Ratio of volumes = (10⁻⁵)³ = 10⁻¹⁵.",
      ],
      answer: "The nucleus fills about 10⁻¹⁵ (a millionth of a billionth) of the atom's volume, yet holds almost all its mass. The rest is empty space.",
    },
    {
      type: "explain-it",
      id: "atomic-models.explain-observations",
      prompt: "List the observations of the α-particle scattering experiment and what each one showed.",
      modelAnswer:
        "(1) Most α-particles passed straight through the foil: most of the atom is empty space. (2) A small fraction were deflected by small angles: there is a positive charge in the atom that repels them. (3) Very few (about 1 in 20,000) bounced back by nearly 180°: the positive charge and most of the mass are concentrated in a tiny region, the nucleus.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "1-mark",
          kind: "written",
          id: "atomic-models.exam-thomson",
          question: "Describe Thomson's model of the atom in one sentence.",
          modelAnswer: "The atom is a uniform sphere of positive charge (radius about 10⁻¹⁰ m) with electrons embedded in it so that it is electrically neutral.",
        },
        {
          format: "assertion-reason",
          kind: "mcq",
          id: "atomic-models.exam-ar-empty",
          question:
            "**Assertion (A):** Most α-particles pass undeflected through a thin gold foil.\n**Reason (R):** Most of the space in an atom is empty.",
          options: ar(0, [
            "Correct. Empty space lets them pass straight through.",
            "R is the reason for A.",
            "R is true.",
            "A is true.",
          ]),
        },
        {
          format: "short-answer",
          kind: "written",
          id: "atomic-models.exam-drawbacks",
          question: "State two drawbacks of Rutherford's model.",
          modelAnswer:
            "(1) According to electromagnetic theory, an orbiting (accelerating) electron should radiate energy and spiral into the nucleus, so atoms would be unstable; but atoms are stable.\n(2) It says nothing about the distribution of electrons around the nucleus or their energies.",
        },
        {
          format: "challenge",
          kind: "mcq",
          id: "atomic-models.exam-thomson-fail",
          question: "Thomson's model failed mainly because it could not explain:",
          options: [
            { text: "The overall neutrality of the atom", feedback: "Thomson's model does explain neutrality." },
            { text: "The large-angle scattering of α-particles", correct: true, feedback: "Yes. Spread-out charge can't turn back α-particles." },
            { text: "The existence of electrons", feedback: "Thomson discovered the electron's properties; his model includes them." },
            { text: "The mass of the atom", feedback: "Mass wasn't the failure point. Large-angle scattering was." },
          ],
        },
      ],
    },
    {
      type: "cheatsheet",
      definitions: [
        { term: "Thomson model", meaning: "Atom as a sphere of uniform positive charge with electrons embedded in it (plum pudding / watermelon model)." },
        { term: "Rutherford's nuclear model", meaning: "Positive charge and most mass in a tiny nucleus; electrons move around it in orbits; most of the atom is empty space." },
      ],
      points: [
        "α-scattering: most pass through; few deflected; ~1 in 20,000 bounce back.",
        "Atom radius ~10⁻¹⁰ m; nucleus ~10⁻¹⁵ m (ratio ~10⁵).",
        "Electrons and nucleus held by electrostatic attraction.",
        "Drawbacks: can't explain atomic stability (electron should spiral in, ~10⁻⁸ s) or electron arrangement and energies.",
      ],
      mistakes: [
        "Don't say most α-particles bounced back; most went straight through.",
        "Don't say Rutherford's model explains atomic stability; it doesn't.",
      ],
      examTips: [
        "Pair each α-scattering observation with its conclusion.",
        "Mention 'accelerating charge radiates energy' when explaining the instability drawback.",
      ],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "atomic-models.p-ar-rutherford",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "**Assertion (A):** Rutherford's model could not explain the stability of the atom.\n**Reason (R):** By classical theory, an electron moving in a circle radiates energy and would spiral into the nucleus.",
      "options": [
        {
          "text": "Both A and R are true, and R is the correct explanation of A.",
          "correct": true,
          "feedback": "Correct."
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
          "text": "A is false, but R is true.",
          "feedback": "A is true."
        }
      ],
      "form": "assertion-reason"
    },
    {
      "id": "atomic-models.p-case-gold-foil",
      "kind": "case",
      "marks": 4,
      "level": "easy",
      "passage": "In Rutherford's experiment, a thin gold foil was bombarded with α-particles. Most passed straight through, some were deflected through small angles, and a very few bounced back. Earlier, Thomson had pictured the atom as a sphere of positive charge with electrons embedded in it.",
      "parts": [
        {
          "kind": "mcq",
          "id": "atomic-models.p-case-gold-foil-1",
          "question": "Most α-particles passed straight through, showing that the atom is",
          "options": [
            {
              "text": "made only of electrons",
              "feedback": "It's mostly empty."
            },
            {
              "text": "solid throughout",
              "feedback": "Then most would be stopped."
            },
            {
              "text": "mostly empty space",
              "correct": true,
              "feedback": "Little to deflect them."
            },
            {
              "text": "negatively charged",
              "feedback": "Atoms are neutral."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "atomic-models.p-case-gold-foil-2",
          "question": "A very few α-particles bounced back, showing that",
          "options": [
            {
              "text": "gold is radioactive",
              "feedback": "It shows a nucleus."
            },
            {
              "text": "the foil was too thick",
              "feedback": "It shows a nucleus."
            },
            {
              "text": "electrons repel α-particles",
              "feedback": "Electrons are too light."
            },
            {
              "text": "the positive charge and mass are concentrated in a tiny nucleus",
              "correct": true,
              "feedback": "A dense centre repels them."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "atomic-models.p-case-gold-foil-3",
          "question": "Thomson's model is often called the",
          "options": [
            {
              "text": "wave model",
              "feedback": "That's quantum mechanics."
            },
            {
              "text": "planetary model",
              "feedback": "That's Rutherford's."
            },
            {
              "text": "plum-pudding model",
              "correct": true,
              "feedback": "Electrons like plums in a positive pudding."
            },
            {
              "text": "stationary-orbit model",
              "feedback": "That's Bohr's."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "atomic-models.p-case-gold-foil-4",
          "question": "A major drawback of Rutherford's model is that it couldn't explain",
          "options": [
            {
              "text": "the charge on the electron",
              "feedback": "That was measured by Millikan."
            },
            {
              "text": "the stability of the atom",
              "correct": true,
              "feedback": "Accelerating electrons should radiate and spiral in."
            },
            {
              "text": "the scattering of α-particles",
              "feedback": "It explained that."
            },
            {
              "text": "the existence of the nucleus",
              "feedback": "It proposed the nucleus."
            }
          ]
        }
      ]
    },
    {
      "id": "atomic-models.p-models-full",
      "kind": "written",
      "marks": 5,
      "level": "difficult",
      "question": "(a) Describe Thomson's model of the atom. (b) Describe Rutherford's α-particle scattering experiment and its observations. (c) What did Rutherford conclude? (d) Why was his model unsatisfactory?",
      "modelAnswer": "(a) Thomson pictured the atom as a uniform sphere of positive charge with electrons embedded in it, so that the atom is neutral (the plum-pudding model).\n(b) Rutherford fired fast α-particles at a very thin gold foil and watched where they went on a zinc sulphide screen.\nMost α-particles went straight through, a small fraction were deflected by small angles, and very few (about 1 in 20 000) bounced almost straight back.\n(c) He concluded that most of the atom is empty space, and that all its positive charge and almost all its mass are concentrated in a tiny nucleus, with electrons moving round it.\n(d) By classical physics an orbiting electron should radiate energy and spiral into the nucleus, so the model couldn't explain the stability of atoms or their line spectra."
    },
  ],
  // practice-bank:end
};
