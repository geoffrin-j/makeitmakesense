import type { Topic } from "../../schema";
import { ar } from "../shared";

export const centreOfMass: Topic = {
  id: "centre-of-mass",
  title: "Rigid bodies and the centre of mass",
  summary: "Throw a cricket bat spinning end over end. One point on it flies in a perfect parabola.",
  minutes: 13,
  screens: [
    {
      type: "hook",
      messages: ["You toss a cricket bat to a friend. It tumbles and spins through the air in a complicated way."],
      question: {
        kind: "mcq",
        id: "centre-of-mass.bat",
        question: "Is any point on the bat following a simple path?",
        options: [
          {
            text: "Yes, one special point moves in a smooth parabola, like a thrown ball",
            correct: true,
            feedback: "Yes. That point is the centre of mass. The rest of the bat spins around it.",
          },
          { text: "No, every point wobbles", feedback: "Most points do, but one point moves exactly like a ball thrown the same way: the centre of mass." },
          { text: "Only the handle", feedback: "The handle loops around too. The smooth point is nearer the heavy blade: the centre of mass." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "A **rigid body** is one whose shape never changes: distances between its particles stay fixed. It can **translate** (every point has the same velocity), **rotate** about an axis, or both, like a rolling wheel.",
        "To describe the translation part, we use one point that represents the whole body's mass.",
      ],
    },
    {
      type: "name-it",
      term: "Centre of mass",
      statement:
        "For particles of masses $m_i$ at positions $\\vec r_i$, the centre of mass is the mass-weighted average position. For two particles on a line, it lies between them, closer to the heavier one. For uniform symmetric bodies it is at the geometric centre.",
      formula: "\\vec R = \\frac{\\sum m_i \\vec r_i}{M}, \\qquad X = \\frac{m_1x_1 + m_2x_2}{m_1 + m_2}",
    },
    {
      type: "predict",
      messages: ["A 2 kg mass is at $x = 0$ and a 1 kg mass is at $x = 3$ m."],
      question: {
        kind: "mcq",
        id: "centre-of-mass.two",
        question: "Where is their centre of mass?",
        options: [
          { text: "$x = 1$ m", correct: true, feedback: "Yes. $X = (2 \\times 0 + 1 \\times 3)/3 = 1$ m, closer to the heavier mass." },
          { text: "$x = 1.5$ m", feedback: "That's the midpoint, which is right only for equal masses." },
          { text: "$x = 2$ m", feedback: "That's closer to the lighter mass. The centre of mass leans towards the heavier one." },
        ],
      },
    },
    {
      type: "trap",
      messages: ["A uniform ring, like a steel bangle."],
      question: {
        kind: "mcq",
        id: "centre-of-mass.ring",
        question: "Where is its centre of mass?",
        options: [
          { text: "At the centre of the ring, where there's no metal", correct: true, feedback: "Yes. The centre of mass need not lie inside the material. By symmetry it's at the geometric centre." },
          { text: "Somewhere on the metal", feedback: "It doesn't have to be on the body. For a ring, symmetry puts it at the empty centre." },
        ],
      },
      after: [
        "Symmetry is a great shortcut. A uniform rod: its midpoint. A uniform triangular plate: the centroid, where the medians meet. An L-shape made of three equal squares: treat each square as a point mass at its centre.",
      ],
    },
    {
      type: "worked",
      problem: "Masses of 1 kg, 2 kg and 1 kg sit at (0, 0), (4 m, 0) and (0, 4 m). Find their centre of mass.",
      steps: [
        "Total mass $M = 4$ kg.",
        "$X = \\frac{1 \\times 0 + 2 \\times 4 + 1 \\times 0}{4} = 2$ m.",
        "$Y = \\frac{1 \\times 0 + 2 \\times 0 + 1 \\times 4}{4} = 1$ m.",
      ],
      answer: "(2 m, 1 m): pulled towards the heavier 2 kg mass.",
    },
    {
      type: "explain-it",
      id: "centre-of-mass.explain-L",
      prompt: "A uniform L-shaped plate is made of three 1 m × 1 m squares, with centres at (0.5, 0.5), (1.5, 0.5) and (0.5, 1.5) m. Explain how to find its centre of mass.",
      modelAnswer:
        "Each square is uniform, so its own centre of mass is at its geometric centre, and the three squares have equal mass $m$. Treat them as three point masses at those centres. Then $X = (0.5 + 1.5 + 0.5)m/3m = 5/6$ m and $Y = (0.5 + 0.5 + 1.5)m/3m = 5/6$ m. The centre of mass is at (5/6 m, 5/6 m), on the line of symmetry of the L.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "1-mark",
          kind: "written",
          id: "centre-of-mass.exam-rigid",
          question: "What is a rigid body?",
          modelAnswer: "A body in which the distances between all pairs of particles remain constant, whatever forces act on it.",
        },
        {
          format: "assertion-reason",
          kind: "mcq",
          id: "centre-of-mass.exam-ar-outside",
          question:
            "**Assertion (A):** The centre of mass of a body may lie where there is no mass.\n**Reason (R):** The centre of mass is a mass-weighted average position, not a material point.",
          options: ar(0, ["Correct: e.g. a ring or a hollow sphere.", "R explains A.", "R is true.", "A is true."]),
        },
        {
          format: "short-answer",
          kind: "written",
          id: "centre-of-mass.exam-triangle",
          question:
            "Masses 100 g, 150 g and 200 g are at the corners (0, 0), (0.5, 0) and (0.25, 0.433) m of an equilateral triangle of side 0.5 m. Find the centre of mass.",
          modelAnswer:
            "$X$ $= (100 \\times 0 + 150 \\times 0.5 + 200 \\times 0.25)/450$ $= 125/450 \\approx 0.28$ m.\n$Y = (200 \\times 0.433)/450 \\approx 0.19$ m.",
        },
        {
          format: "challenge",
          kind: "mcq",
          id: "centre-of-mass.exam-water",
          question: "In a water molecule, where is the centre of mass relative to the oxygen atom?",
          options: [
            { text: "Very close to the oxygen atom, on the line bisecting the H–O–H angle", correct: true, feedback: "Yes. Oxygen is 16 times heavier than each hydrogen, and by symmetry the CM lies on the bisector." },
            { text: "Halfway between the two hydrogens", feedback: "That ignores the heavy oxygen atom, which pulls the CM right next to itself." },
            { text: "Exactly at the oxygen nucleus", feedback: "Close, but the two hydrogens pull it slightly towards them along the bisector." },
            { text: "Outside the molecule", feedback: "It's inside, very near the oxygen." },
          ],
        },
      ],
    },
    {
      type: "cheatsheet",
      definitions: [
        { term: "Rigid body", meaning: "A body whose particle separations don't change." },
        { term: "Centre of mass", meaning: "The point where the whole mass can be treated as concentrated for translational motion." },
      ],
      formulas: [
        { tex: "X = \\frac{\\sum m_i x_i}{\\sum m_i}", note: "Centre of mass (similarly $Y$, $Z$).", units: "m" },
        { tex: "X = \\frac{m_1x_1 + m_2x_2}{m_1 + m_2}", note: "Two particles.", units: "m" },
      ],
      points: [
        "CM of symmetric uniform bodies lies at the geometric centre.",
        "CM of a two-particle system lies on the line joining them, nearer the heavier.",
        "CM may lie outside the body (a ring).",
      ],
      mistakes: [
        "Don't assume the CM must lie inside the body (ring, boomerang).",
        "Don't forget negative coordinates on the other side of the origin.",
        "Don't treat a removed part as positive mass; subtract it.",
      ],
      examTips: [
        "Choose the origin to make the arithmetic easy.",
        "Treat each part of a composite body as a point mass at its own CM.",
      ],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "centre-of-mass.p-rod",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "Where is the centre of mass of a thin uniform rod?",
      "options": [
        {
          "text": "Outside the rod",
          "feedback": "For a straight uniform rod it lies on the rod, at the middle."
        },
        {
          "text": "At its midpoint",
          "correct": true,
          "feedback": "The mass is spread evenly, so it balances at the middle."
        },
        {
          "text": "At one end",
          "feedback": "A uniform rod has equal mass on either side of its middle."
        },
        {
          "text": "A third of the way along",
          "feedback": "That would need more mass towards one end."
        }
      ]
    },
    {
      "id": "centre-of-mass.p-two-masses",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "A 1 kg mass is at $x = 0$ and a 3 kg mass is at $x = 4$ m. The centre of mass is at",
      "options": [
        {
          "text": "x = 1 m",
          "feedback": "The centre of mass is closer to the heavier mass, not the lighter one."
        },
        {
          "text": "x = 2 m",
          "feedback": "The midpoint would be the centre of mass only for equal masses."
        },
        {
          "text": "x = 3 m",
          "correct": true,
          "feedback": "$(1 \\times 0 + 3 \\times 4)/4 = 3$ m, closer to the heavier mass."
        },
        {
          "text": "x = 4 m",
          "feedback": "Both masses count; it lies between them."
        }
      ]
    },
    {
      "id": "centre-of-mass.p-define",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "What is the centre of mass of a body? Must it lie inside the body? Give an example.",
      "modelAnswer": "The centre of mass is the point where the whole mass of the body can be taken to be concentrated for describing its translational motion.\nIt need not lie inside the body: for a ring it is at the centre, where there is no material."
    },
    {
      "id": "centre-of-mass.p-three-particles",
      "kind": "written",
      "marks": 3,
      "level": "easy",
      "question": "Masses of 1 kg, 2 kg and 3 kg are placed at the points (0, 0), (2, 0) and (0, 3) m. Find the centre of mass.",
      "modelAnswer": "The total mass is 6 kg, and the centre of mass is the mass-weighted average of the positions.\nThe x-coordinate is $x = (1 \\times 0 + 2 \\times 2 + 3 \\times 0)/6 \\approx 0.67$ m.\nThe y-coordinate is $y = (1 \\times 0 + 2 \\times 0 + 3 \\times 3)/6 = 1.5$ m."
    },
    {
      "id": "centre-of-mass.p-cm-full",
      "kind": "written",
      "marks": 5,
      "level": "easy",
      "question": "(a) Define the centre of mass of a system of particles. (b) Write its position for $n$ particles. (c) Find it for two particles. (d) Where is it for a uniform rod, ring and sphere? (e) Locate it for 2 kg and 3 kg masses 5 m apart.",
      "modelAnswer": "(a) The centre of mass is the point that moves as if the whole mass of the system were concentrated there and all external forces acted on it.\n(b) For $n$ particles its position is the mass-weighted average: $\\vec R = \\dfrac{\\sum m_i\\vec r_i}{\\sum m_i}$.\n(c) For two particles on the x-axis, $X = \\dfrac{m_1x_1 + m_2x_2}{m_1 + m_2}$, which lies between them and nearer the heavier one.\n(d) For a uniform rod it is at the midpoint, and for a uniform ring or sphere it is at the geometric centre.\n(e) Measuring from the 2 kg mass, $X = 3 \\times 5/5 = 3$ m, so it is 3 m from the 2 kg mass and 2 m from the 3 kg mass."
    },
    {
      "id": "centre-of-mass.p-ar-ring",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "**Assertion (A):** The centre of mass of a uniform ring lies at its centre.\n**Reason (R):** The centre of mass of a body must always lie on the body.",
      "options": [
        {
          "text": "Both A and R are true, and R is the correct explanation of A.",
          "feedback": "R is false."
        },
        {
          "text": "Both A and R are true, but R is not the correct explanation of A.",
          "feedback": "R is false: the ring is an example."
        },
        {
          "text": "A is true, but R is false.",
          "correct": true,
          "feedback": "Correct. A is true, but R is false."
        },
        {
          "text": "Both A and R are false.",
          "feedback": "A is true."
        }
      ],
      "form": "assertion-reason"
    },
    {
      "id": "centre-of-mass.p-case-cm",
      "kind": "case",
      "marks": 4,
      "level": "easy",
      "passage": "The centre of mass of a system is the point that moves as if all its mass were there. For two particles on a line it lies between them, closer to the heavier one. For uniform symmetric bodies it is at the geometric centre, which need not be inside the material.",
      "parts": [
        {
          "kind": "mcq",
          "id": "centre-of-mass.p-case-cm-1",
          "question": "A 2 kg mass is at $x = 0$ and a 3 kg mass at $x = 5$ m. The centre of mass is at",
          "options": [
            {
              "text": "x = 5 m",
              "feedback": "Both masses count."
            },
            {
              "text": "x = 3 m",
              "correct": true,
              "feedback": "(0 + 15)/5."
            },
            {
              "text": "x = 2.5 m",
              "feedback": "That's the midpoint; the heavier mass pulls it closer."
            },
            {
              "text": "x = 2 m",
              "feedback": "It's nearer the 3 kg mass."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "centre-of-mass.p-case-cm-2",
          "question": "The centre of mass of a uniform ring is",
          "options": [
            {
              "text": "at its centre, where there is no material",
              "correct": true,
              "feedback": "Symmetry puts it at the centre."
            },
            {
              "text": "anywhere on the ring",
              "feedback": "It's a single point at the centre."
            },
            {
              "text": "nowhere",
              "feedback": "Every body has a centre of mass."
            },
            {
              "text": "on the rim",
              "feedback": "By symmetry it is at the centre."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "centre-of-mass.p-case-cm-3",
          "question": "For a uniform rod, the centre of mass is",
          "options": [
            {
              "text": "at one end",
              "feedback": "The mass is spread evenly."
            },
            {
              "text": "a third of the way along",
              "feedback": "That needs more mass at one end."
            },
            {
              "text": "at its midpoint",
              "correct": true,
              "feedback": "Equal mass on each side."
            },
            {
              "text": "outside the rod",
              "feedback": "For a straight uniform rod it's at the middle."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "centre-of-mass.p-case-cm-4",
          "question": "Two equal masses are 4 m apart. The centre of mass is",
          "options": [
            {
              "text": "at one mass",
              "feedback": "Both count equally."
            },
            {
              "text": "2 m from each",
              "correct": true,
              "feedback": "Equal masses: halfway."
            },
            {
              "text": "1 m from one",
              "feedback": "Equal masses: the midpoint."
            },
            {
              "text": "outside the pair",
              "feedback": "It's between them."
            }
          ]
        }
      ]
    },
  ],
  // practice-bank:end
};
