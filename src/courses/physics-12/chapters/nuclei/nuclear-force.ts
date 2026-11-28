import type { Topic } from "../../schema";
import { ar } from "../shared";

export const nuclearForce: Topic = {
  id: "nuclear-force",
  title: "The nuclear force",
  summary: "Protons crammed into a nucleus repel each other ferociously. Something far stronger holds them in, but only at very short range.",
  minutes: 11,
  screens: [
    {
      type: "hook",
      messages: ["Two protons about 2 fm apart in a nucleus repel each other with a force of about 60 N, enormous for such tiny particles."],
      question: {
        kind: "mcq",
        id: "nuclear-force.why-together",
        question: "Why doesn't the nucleus fly apart?",
        options: [
          {
            text: "A much stronger attractive force acts between nucleons at short range",
            correct: true,
            feedback: "Yes: the nuclear force. Gravity between them is about 10³⁶ times too weak to help.",
          },
          { text: "Gravity holds them together", feedback: "Gravity between nucleons is utterly negligible." },
          { text: "Electrons hold the protons in", feedback: "Electrons are far outside the nucleus." },
        ],
      },
    },
    {
      type: "name-it",
      term: "Properties of the nuclear force",
      statement:
        "(i) It is **much stronger** than the Coulomb force (which is in turn much stronger than gravity). (ii) It is **short-ranged**: it falls rapidly to zero beyond a few femtometres, so each nucleon interacts only with its neighbours (saturation, giving nearly constant binding energy per nucleon). (iii) It is **attractive** for separations above about 0.8 fm and strongly **repulsive** below that, so nucleons don't collapse into each other. (iv) It is nearly **the same between any two nucleons**: n–n, p–p and n–p (charge independent).",
    },
    {
      type: "predict",
      question: {
        kind: "mcq",
        id: "nuclear-force.range",
        question: "Two protons are 10 fm apart. Which force dominates between them?",
        options: [
          { text: "The Coulomb repulsion", correct: true, feedback: "Yes. At 10 fm the nuclear force has died away, but the Coulomb force (1/r²) is still there." },
          { text: "The nuclear attraction", feedback: "It acts only within a few femtometres." },
          { text: "Gravity", feedback: "Gravity is negligible at any distance here." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "A graph of the potential energy between two nucleons has a minimum at about 0.8 fm. For larger separations the force pulls them together; at smaller separations it pushes them apart. This is why nuclei have a definite size and nearly constant density.",
      ],
    },
    {
      type: "trap",
      messages: ["A student says: 'The nuclear force acts only between protons, to cancel their repulsion.'"],
      question: {
        kind: "mcq",
        id: "nuclear-force.charge",
        question: "Is that right?",
        options: [
          { text: "No: it acts almost equally between all pairs of nucleons, n–n, p–p and n–p", correct: true, feedback: "Yes. It's charge independent; neutrons help bind nuclei without adding repulsion." },
          { text: "Yes: neutrons don't feel it", feedback: "Neutrons feel it as strongly as protons." },
          { text: "No: it acts only between neutrons", feedback: "It acts between any two nucleons." },
        ],
      },
    },
    {
      type: "explain-it",
      id: "nuclear-force.explain",
      prompt: "State four properties of the nuclear force.",
      modelAnswer:
        "The nuclear force is the strongest force known, much stronger than the Coulomb force between protons. It is short-ranged, falling rapidly to zero beyond a few femtometres, so each nucleon interacts only with its nearest neighbours. It is attractive for separations greater than about 0.8 fm and strongly repulsive for smaller separations. It is nearly independent of charge, acting almost equally between two neutrons, two protons, or a neutron and a proton.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "1-mark",
          kind: "written",
          id: "nuclear-force.exam-range",
          question: "What is the approximate range of the nuclear force?",
          modelAnswer: "A few femtometres (about 2–3 × 10⁻¹⁵ m).",
        },
        {
          format: "assertion-reason",
          kind: "mcq",
          id: "nuclear-force.exam-ar-saturation",
          question:
            "**Assertion (A):** The binding energy per nucleon is nearly constant for medium-mass nuclei.\n**Reason (R):** The nuclear force is short-ranged and saturates.",
          options: ar(0, [
            "Correct. Each nucleon is bound only to its neighbours.",
            "R explains A.",
            "R is true.",
            "Both are true.",
          ]),
        },
        {
          format: "short-answer",
          kind: "written",
          id: "nuclear-force.exam-pe",
          question: "Describe how the potential energy of a pair of nucleons varies with their separation.",
          modelAnswer: "The potential energy has a minimum at a separation of about 0.8 fm.\nFor larger separations the force is attractive and falls to zero beyond a few fm; for smaller separations it is strongly repulsive.",
        },
        {
          format: "challenge",
          kind: "mcq",
          id: "nuclear-force.exam-order",
          question: "Arrange in order of decreasing strength (at nuclear distances): gravitational, Coulomb, nuclear.",
          options: [
            { text: "Nuclear > Coulomb > gravitational", correct: true, feedback: "Yes." },
            { text: "Coulomb > nuclear > gravitational", feedback: "Within a nucleus, the nuclear force wins." },
            { text: "Gravitational > Coulomb > nuclear", feedback: "Gravity is the weakest by far." },
            { text: "Nuclear > gravitational > Coulomb", feedback: "Coulomb is much stronger than gravity." },
          ],
        },
      ],
    },
    {
      type: "cheatsheet",
      points: [
        "Strongest force; short range (a few fm); saturates.",
        "Attractive above ~0.8 fm, strongly repulsive below.",
        "Charge independent: n–n ≈ p–p ≈ n–p.",
        "Explains the nearly constant binding energy per nucleon and constant nuclear density.",
      ],
      mistakes: ["Don't say it acts only between protons.", "Don't say it has infinite range like gravity."],
      examTips: ["List at least four properties with numbers (0.8 fm, a few fm)."],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "nuclear-force.p-ar-range",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "**Assertion (A):** The nuclear force is attractive for all separations of nucleons.\n**Reason (R):** The nuclear force has an infinite range.",
      "options": [
        {
          "text": "Both A and R are true, and R is the correct explanation of A.",
          "feedback": "A is false: it becomes repulsive below about 0.8 fm."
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
          "feedback": "Correct. Both are false: it's repulsive at very short range and dies out beyond a few fm."
        }
      ],
      "form": "assertion-reason"
    },
    {
      "id": "nuclear-force.p-properties",
      "kind": "written",
      "marks": 3,
      "level": "easy",
      "question": "State three properties of the nuclear force.",
      "modelAnswer": "The nuclear force is much stronger than the Coulomb force between protons.\nIt is short-ranged, acting only over a few femtometres.\nIt is attractive above about 0.8 fm and repulsive below it, and is nearly the same between any two nucleons (charge independent)."
    },
    {
      "id": "nuclear-force.p-pe-curve",
      "kind": "written",
      "marks": 3,
      "level": "average",
      "question": "Describe the potential energy curve for two nucleons and what it tells us about the nuclear force.",
      "modelAnswer": "The potential energy has a minimum at a separation of about 0.8 fm.\nFor separations greater than this the force is attractive, falling to zero beyond a few femtometres, so the force is short-ranged.\nFor separations less than 0.8 fm the force is strongly repulsive, which keeps nucleons from collapsing together and gives nuclei a nearly constant density."
    },
    {
      "id": "nuclear-force.p-ar-neutron",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "**Assertion (A):** A free neutron is unstable but a neutron inside a stable nucleus is not.\n**Reason (R):** The nuclear force is nearly independent of charge.",
      "options": [
        {
          "text": "Both A and R are true, and R is the correct explanation of A.",
          "feedback": "Both are true, but charge independence doesn't explain the neutron's stability."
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
      "id": "nuclear-force.p-why-stable",
      "kind": "written",
      "marks": 2,
      "level": "difficult",
      "question": "Why can't nuclei with very large numbers of protons be stable, even though the nuclear force is stronger than the Coulomb force?",
      "modelAnswer": "The nuclear force is short-ranged, so each nucleon attracts only its nearest neighbours, while the Coulomb repulsion acts between every pair of protons across the whole nucleus.\nAs Z grows, the total repulsion grows faster than the total attraction, so very heavy nuclei become unstable."
    },
    {
      "id": "nuclear-force.p-full-nf-d",
      "kind": "written",
      "marks": 5,
      "level": "difficult",
      "question": "State the properties of the nuclear force and use them to explain (a) the nearly constant binding energy per nucleon, (b) the constant nuclear density, (c) why there is a limit to the size of stable nuclei.",
      "modelAnswer": "The nuclear force is the strongest force, much stronger than the Coulomb force; it is short-ranged (a few fm), attractive above about 0.8 fm and repulsive below, and nearly charge independent.\n(a) Because it is short-ranged, each nucleon is bound only to its nearest neighbours (saturation), so adding nucleons doesn't increase the binding of each, and E_bn stays near 8 MeV.\n(b) The repulsion at very short range stops nucleons crowding closer, so they pack at a fixed spacing and the density is the same for all nuclei.\n(c) The Coulomb repulsion acts between all pairs of protons across the whole nucleus, while the nuclear attraction acts only between neighbours.\nSo as nuclei grow, repulsion eventually wins, and very large nuclei are unstable."
    },
  ],
  // practice-bank:end
};
