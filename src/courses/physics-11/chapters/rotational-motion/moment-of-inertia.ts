import type { Topic } from "../../schema";
import { ar } from "../shared";

export const momentOfInertia: Topic = {
  id: "moment-of-inertia",
  title: "Moment of inertia",
  summary: "A ring and a disc of the same mass and size. One is noticeably harder to spin up. It's about where the mass sits.",
  minutes: 13,
  screens: [
    {
      type: "hook",
      messages: ["A steel ring and a solid steel disc have the same mass and the same radius. You spin each about its centre."],
      question: {
        kind: "mcq",
        id: "moment-of-inertia.ring-disc",
        question: "Which is harder to get spinning?",
        options: [
          {
            text: "The ring",
            correct: true,
            feedback: "Yes. All its mass is at the rim, far from the axis. Mass far from the axis resists rotation more.",
          },
          { text: "The disc, because it's solid", feedback: "Same mass. The disc has much of its mass near the centre, where it barely resists turning." },
          { text: "Equal, same mass", feedback: "For rotation, it's not just how much mass, but how far it is from the axis." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "Kinetic energy of a rotating body: each particle has $\\frac{1}{2}m_i v_i^2 = \\frac{1}{2}m_i r_i^2\\omega^2$. Add them: $K = \\frac{1}{2}\\left(\\sum m_i r_i^2\\right)\\omega^2$.",
        "That bracket plays the role mass plays in $\\frac{1}{2}mv^2$. It's the rotational inertia.",
      ],
    },
    {
      type: "name-it",
      term: "Moment of inertia",
      statement:
        "The moment of inertia of a body about an axis is $I = \\sum m_i r_i^2$, where $r_i$ is each particle's distance from the axis. It measures rotational inertia and depends on the mass, its distribution, and the **axis chosen**. Unit: kg m². Then $K = \\frac{1}{2}I\\omega^2$. The **radius of gyration** $k$ is defined by $I = Mk^2$.",
      formula: "I = \\sum m_i r_i^2, \\qquad K_{rot} = \\tfrac{1}{2}I\\omega^2",
    },
    {
      type: "derivation",
      title: "Rotational kinetic energy and radius of gyration",
      steps: [
        "A rigid body turns at $\\omega$. A particle $m_i$ at distance $r_i$ from the axis moves at $v_i = r_i\\omega$.",
        "Its kinetic energy is $\\tfrac12 m_i r_i^2\\omega^2$. Add over all particles: $K = \\tfrac12\\left(\\sum m_i r_i^2\\right)\\omega^2$.",
        "The bracket is the moment of inertia $I$, so $K = \\tfrac12 I\\omega^2$: like $\\tfrac12 mv^2$, with $I$ for $m$ and $\\omega$ for $v$.",
        "Radius of gyration $k$: the distance at which the whole mass $M$ would give the same $I$. So $I = Mk^2$ and $k = \\sqrt{I/M}$.",
      ],
      result: "\\begin{gathered}K = \\tfrac12 I\\omega^2 \\\\ k = \\sqrt{\\frac{I}{M}}\\end{gathered}",
    },
    {
      type: "chat",
      messages: [
        "Standard results: ring about its central axis $MR^2$; disc or solid cylinder about its axis $MR^2/2$; thin rod about its middle (perpendicular) $ML^2/12$; solid sphere about a diameter $\\frac{2}{5}MR^2$; ring about a diameter $MR^2/2$; disc about a diameter $MR^2/4$.",
      ],
    },
    {
      type: "trap",
      messages: ["The same thin rod, spun two ways: about its middle, or about one end."],
      question: {
        kind: "mcq",
        id: "moment-of-inertia.axis",
        question: "Does it have the same moment of inertia both ways?",
        options: [
          { text: "No; about the end it's larger", correct: true, feedback: "Yes. About an end, more mass is far from the axis. (It's $ML^2/3$, four times $ML^2/12$.)" },
          { text: "Yes, same rod, same $I$", feedback: "$I$ depends on the axis. Moving the axis moves the mass farther away on average." },
        ],
      },
    },
    {
      type: "predict",
      messages: ["A flywheel is a heavy wheel on an engine shaft that keeps the motion smooth."],
      question: {
        kind: "mcq",
        id: "moment-of-inertia.flywheel",
        question: "How should its mass be arranged?",
        options: [
          { text: "Mostly in a heavy rim, far from the axle", correct: true, feedback: "Yes. That gives a large $I$, so sudden torques barely change its speed." },
          { text: "Concentrated near the axle", feedback: "That gives a small $I$, so the speed would jerk with every change in torque." },
        ],
      },
    },
    {
      type: "worked",
      problem: "Two 1 kg balls are fixed to the ends of a light 1 m rod. Find the moment of inertia about an axis through the middle of the rod, and about one end, both perpendicular to the rod.",
      steps: [
        "About the middle: each ball is 0.5 m away. $I = 1 \\times 0.5^2 + 1 \\times 0.5^2 = 0.5$ kg m².",
        "About one end: one ball is on the axis ($r = 0$), the other 1 m away. $I = 0 + 1 \\times 1^2 = 1$ kg m².",
        "Same body, same mass, double the moment of inertia: it depends on where the axis is.",
      ],
      answer: "0.5 kg m² about the middle; 1 kg m² about an end.",
    },
    {
      type: "explain-it",
      id: "moment-of-inertia.explain-analogy",
      prompt: "Explain why moment of inertia is called the rotational analogue of mass, and how it differs from mass.",
      modelAnswer:
        "Mass measures how strongly a body resists changes in its linear motion; moment of inertia measures how strongly it resists changes in rotation. They appear in the same places: $K = \\frac{1}{2}mv^2$ and $\\frac{1}{2}I\\omega^2$; $F = ma$ and $\\tau = I\\alpha$; $p = mv$ and $L = I\\omega$. But mass is a fixed property of the body, while $I$ depends on how the mass is distributed and on which axis is chosen.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "1-mark",
          kind: "written",
          id: "moment-of-inertia.exam-depends",
          question: "On what factors does the moment of inertia of a body depend?",
          modelAnswer: "Its mass, how the mass is distributed, and the position and orientation of the axis of rotation.",
        },
        {
          format: "assertion-reason",
          kind: "mcq",
          id: "moment-of-inertia.exam-ar-ring",
          question:
            "**Assertion (A):** A ring has a larger moment of inertia than a disc of the same mass and radius, about their central axes.\n**Reason (R):** In a ring all the mass is at the maximum distance from the axis.",
          options: ar(0, ["Correct: $MR^2$ vs $MR^2/2$.", "R explains A.", "R is true.", "A is true."]),
        },
        {
          format: "short-answer",
          kind: "written",
          id: "moment-of-inertia.exam-gyration",
          question: "Find the radius of gyration of a solid disc of radius $R$ about its central axis.",
          modelAnswer: "$I = MR^2/2 = Mk^2$, so $k = R/\\sqrt 2 \\approx 0.71R$.",
        },
        {
          format: "challenge",
          kind: "mcq",
          id: "moment-of-inertia.exam-particles",
          question: "Two 1 kg masses are fixed at the ends of a light 2 m rod. What is $I$ about a perpendicular axis through the rod's centre?",
          options: [
            { text: "2 kg m²", correct: true, feedback: "Yes. Each mass is 1 m from the axis: $1(1)^2 + 1(1)^2 = 2$ kg m²." },
            { text: "8 kg m²", feedback: "Each mass is 1 m from the centre, not 2 m." },
            { text: "4 kg m²", feedback: "Use $r = 1$ m for each: $\\sum mr^2 = 2$." },
            { text: "1 kg m²", feedback: "Add both masses' contributions." },
          ],
        },
      ],
    },
    {
      type: "cheatsheet",
      definitions: [
        { term: "Moment of inertia", meaning: "$I = \\sum m_i r_i^2$: rotational inertia; depends on mass distribution and axis." },
      ],
      formulas: [
        { tex: "I_{ring} = MR^2,\\ I_{disc} = \\tfrac{1}{2}MR^2,\\ I_{sphere} = \\tfrac{2}{5}MR^2,\\ I_{rod,c} = \\tfrac{1}{12}ML^2", note: "About symmetry axes.", units: "kg m²" },
        { tex: "K = \\tfrac{1}{2}I\\omega^2,\\quad I = Mk^2", note: "Rotational KE; radius of gyration $k$.", units: "$K$: J; $k$: m" },
      ],
      points: [
        "Mass farther from the axis → larger $I$.",
        "Flywheels have large $I$ to smooth out speed changes.",
      ],
      mistakes: [
        "Don't quote $I$ without saying which axis.",
        "Don't use $\\frac{1}{12}ML^2$ for a rod about its end; that's $\\frac{1}{3}ML^2$.",
        "Don't think $I$ depends only on mass.",
      ],
      examTips: [
        "State the axis whenever you quote $I$.",
        "Don't confuse $I$ with mass: same mass, different shapes, different $I$.",
      ],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "moment-of-inertia.p-not-depend",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "The moment of inertia of a rigid body does **not** depend on",
      "options": [
        {
          "text": "its angular velocity",
          "correct": true,
          "feedback": "Moment of inertia depends on mass and how it is spread about the axis, not on how fast it spins."
        },
        {
          "text": "the axis of rotation",
          "feedback": "Changing the axis changes the distances, so it changes $I$."
        },
        {
          "text": "its mass",
          "feedback": "More mass means more moment of inertia."
        },
        {
          "text": "how its mass is distributed",
          "feedback": "Mass farther from the axis increases the moment of inertia."
        }
      ]
    },
    {
      "id": "moment-of-inertia.p-ring-disc",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "A ring and a disc have the same mass and radius. About their central axes,",
      "options": [
        {
          "text": "they are equal",
          "feedback": "Same mass and radius, but the mass is spread differently."
        },
        {
          "text": "it depends on how fast they spin",
          "feedback": "Moment of inertia doesn't depend on angular speed."
        },
        {
          "text": "the disc has the larger moment of inertia",
          "feedback": "Much of the disc's mass is close to the axis, so its $I$ is smaller."
        },
        {
          "text": "the ring has the larger moment of inertia",
          "correct": true,
          "feedback": "$MR^2$ for the ring against $\\tfrac12 MR^2$ for the disc, because all the ring's mass is at the rim."
        }
      ]
    },
    {
      "id": "moment-of-inertia.p-define-mi",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "Define the moment of inertia of a body and its radius of gyration.",
      "modelAnswer": "The moment of inertia about an axis is the sum of each particle's mass times the square of its distance from the axis: $I = \\sum m_ir_i^2$.\nThe radius of gyration $k$ is the distance from the axis at which the whole mass could be placed to give the same moment of inertia: $I = Mk^2$."
    },
    {
      "id": "moment-of-inertia.p-disc-ke",
      "kind": "written",
      "marks": 2,
      "level": "difficult",
      "question": "Find the rotational kinetic energy of a 2 kg disc of radius 0.5 m spinning at 20 rad s⁻¹ about its axis.",
      "modelAnswer": "The moment of inertia of a disc about its axis is $I = \\tfrac12 MR^2 = \\tfrac12 \\times 2 \\times 0.25 = 0.25$ kg m².\nIts rotational kinetic energy is $K = \\tfrac12 I\\omega^2 = \\tfrac12 \\times 0.25 \\times 400 = 50$ J."
    },
    {
      "id": "moment-of-inertia.p-dumbbell",
      "kind": "written",
      "marks": 3,
      "level": "average",
      "question": "Two 1 kg masses are fixed to the ends of a light 1 m rod. Find the moment of inertia about an axis through the centre perpendicular to the rod, the radius of gyration about it, and the moment of inertia about an axis through one end.",
      "modelAnswer": "About the centre, each mass is 0.5 m from the axis, so $I = 2 \\times 1 \\times 0.5^2 = 0.5$ kg m².\nThe radius of gyration about the centre is $k = \\sqrt{I/M} = \\sqrt{0.5/2} = 0.5$ m.\nAbout one end, only the far mass is away from the axis, so $I = 1 \\times 1^2 = 1$ kg m², twice as much."
    },
    {
      "id": "moment-of-inertia.p-mi-full",
      "kind": "written",
      "marks": 5,
      "level": "easy",
      "question": "(a) Define moment of inertia and state the factors it depends on. (b) Define radius of gyration. (c) Write the moments of inertia of a ring, a disc and a thin rod about their usual central axes. (d) Why does a flywheel have a large moment of inertia?",
      "modelAnswer": "(a) The moment of inertia about an axis is $I = \\sum m_ir_i^2$; it measures how hard it is to change the body's rotation.\nIt depends on the mass of the body, on how that mass is distributed, and on the position of the axis.\n(b) The radius of gyration $k$ is defined by $I = Mk^2$: the distance at which all the mass would give the same $I$.\n(c) Ring: $MR^2$; disc: $\\tfrac12 MR^2$, both about the axis through the centre and perpendicular to the plane; thin rod about its centre, perpendicular to its length: $\\tfrac{1}{12}ML^2$.\n(d) A large moment of inertia resists changes in angular speed, so a flywheel smooths out the jerky running of an engine."
    },
    {
      "id": "moment-of-inertia.p-two-masses-rod",
      "kind": "written",
      "marks": 5,
      "level": "difficult",
      "question": "Masses of 2 kg and 3 kg are fixed to the ends of a light 1 m rod. Find (a) the position of the centre of mass, (b) the moment of inertia about an axis through it, perpendicular to the rod, (c) the radius of gyration about that axis, (d) the moment of inertia about an axis through the 2 kg mass, (e) the kinetic energy when spinning at 10 rad s⁻¹ about the centre of mass.",
      "modelAnswer": "(a) The centre of mass is $3 \\times 1/5 = 0.6$ m from the 2 kg mass, so it is 0.4 m from the 3 kg mass.\n(b) About this axis, $I = 2 \\times 0.6^2 + 3 \\times 0.4^2 = 0.72 + 0.48 = 1.2$ kg m².\n(c) The radius of gyration is $k = \\sqrt{I/M} = \\sqrt{1.2/5} \\approx 0.49$ m.\n(d) About an axis through the 2 kg mass, only the 3 kg mass contributes: $I = 3 \\times 1^2 = 3$ kg m², more than about the centre of mass.\n(e) At 10 rad s⁻¹ about the centre of mass, the kinetic energy is $\\tfrac12 \\times 1.2 \\times 100 = 60$ J."
    },
    {
      "id": "moment-of-inertia.p-ar-ring-disc",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "**Assertion (A):** A ring has a larger moment of inertia than a disc of the same mass and radius, about their central axes.\n**Reason (R):** All the mass of a ring is at the greatest distance from the axis.",
      "options": [
        {
          "text": "Both A and R are true, and R is the correct explanation of A.",
          "correct": true,
          "feedback": "Correct. Moment of inertia grows with distance squared."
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
      "id": "moment-of-inertia.p-ar-depends",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "**Assertion (A):** The moment of inertia of a body increases when it spins faster.\n**Reason (R):** Moment of inertia depends on the angular speed of the body.",
      "options": [
        {
          "text": "Both A and R are true, and R is the correct explanation of A.",
          "feedback": "Both are false."
        },
        {
          "text": "Both A and R are true, but R is not the correct explanation of A.",
          "feedback": "Both are false."
        },
        {
          "text": "A is true, but R is false.",
          "feedback": "A is false: $I$ depends on mass and its distribution about the axis, not on $\\omega$."
        },
        {
          "text": "Both A and R are false.",
          "correct": true,
          "feedback": "Correct. Both are false: moment of inertia doesn't depend on how fast the body spins."
        }
      ],
      "form": "assertion-reason"
    },
    {
      "id": "moment-of-inertia.p-case-mi",
      "kind": "case",
      "marks": 4,
      "level": "average",
      "passage": "Moment of inertia measures how hard it is to change a body's rotation. It depends on the mass and how far it is from the axis: $I = \\sum m_ir_i^2$. About their central axes, a ring has $MR^2$, a disc $\\tfrac12 MR^2$, and a thin rod about its middle $\\tfrac{1}{12}ML^2$.",
      "parts": [
        {
          "kind": "mcq",
          "id": "moment-of-inertia.p-case-mi-1",
          "question": "A 2 kg ring of radius 0.5 m has a moment of inertia of",
          "options": [
            {
              "text": "0.25 kg m²",
              "feedback": "That would be a disc."
            },
            {
              "text": "0.5 kg m²",
              "correct": true,
              "feedback": "$2 \\times 0.25$."
            },
            {
              "text": "2 kg m²",
              "feedback": "Multiply by $R^2 = 0.25$."
            },
            {
              "text": "1 kg m²",
              "feedback": "Square the radius."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "moment-of-inertia.p-case-mi-2",
          "question": "A 2 kg disc of radius 0.5 m has a moment of inertia of",
          "options": [
            {
              "text": "1 kg m²",
              "feedback": "Use $\\tfrac12 MR^2$."
            },
            {
              "text": "0.25 kg m²",
              "correct": true,
              "feedback": "$\\tfrac12 \\times 2 \\times 0.25$."
            },
            {
              "text": "0.125 kg m²",
              "feedback": "$\\tfrac12 \\times 0.5 = 0.25$."
            },
            {
              "text": "0.5 kg m²",
              "feedback": "That's the ring."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "moment-of-inertia.p-case-mi-3",
          "question": "The radius of gyration of the ring about its axis is",
          "options": [
            {
              "text": "0.35 m",
              "feedback": "That's the disc's."
            },
            {
              "text": "0.5 m",
              "correct": true,
              "feedback": "$k = \\sqrt{I/M} = R$."
            },
            {
              "text": "1 m",
              "feedback": "$\\sqrt{0.5/2} = 0.5$."
            },
            {
              "text": "0.25 m",
              "feedback": "Take the square root."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "moment-of-inertia.p-case-mi-4",
          "question": "The disc is spun at 10 rad s⁻¹. Its rotational kinetic energy is",
          "options": [
            {
              "text": "12.5 J",
              "correct": true,
              "feedback": "$\\tfrac12 \\times 0.25 \\times 100$."
            },
            {
              "text": "25 J",
              "feedback": "Use the $\\tfrac12$."
            },
            {
              "text": "50 J",
              "feedback": "$\\tfrac12 \\times 0.25 \\times 100$."
            },
            {
              "text": "1.25 J",
              "feedback": "Square $\\omega$."
            }
          ]
        }
      ]
    },
  ],
  // practice-bank:end
};
