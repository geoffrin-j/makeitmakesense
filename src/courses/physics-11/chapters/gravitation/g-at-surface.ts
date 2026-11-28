import type { Topic } from "../../schema";
import { ar } from "../shared";

export const gAtSurface: Topic = {
  id: "g-at-surface",
  title: "Acceleration due to gravity",
  summary: "The Earth pulls a cricket ball harder than a tennis ball. They still land together.",
  minutes: 11,
  screens: [
    {
      type: "hook",
      messages: [
        "You're on a terrace with a cricket ball (160 g) and a tennis ball (58 g).",
        "You drop them at the same moment from the same height.",
      ],
      question: {
        kind: "mcq",
        id: "g-at-surface.two-balls",
        question: "Which hits the ground first?",
        options: [
          {
            text: "The cricket ball, because it's heavier",
            feedback:
              "That's what most people expect, and what Aristotle taught for 2000 years. Try it: they land together, near enough.",
          },
          {
            text: "They land at almost the same time",
            correct: true,
            feedback: "Yes. Air slows the light tennis ball a tiny bit, but from a terrace you can't tell.",
          },
          {
            text: "The tennis ball, because it's lighter",
            feedback: "Lighter doesn't mean faster. They land together, near enough.",
          },
        ],
      },
    },
    {
      type: "predict",
      messages: ["Now think about the force. The Earth pulls on both balls."],
      question: {
        kind: "mcq",
        id: "g-at-surface.which-force",
        question: "Which ball does the Earth pull harder?",
        options: [
          {
            text: "The same force on both",
            feedback:
              "Look at Newton's law: $F = GMm/r^2$. The force depends on the ball's mass $m$ too.",
          },
          {
            text: "The cricket ball",
            correct: true,
            feedback: "Yes. Almost three times harder. So why don't they fall differently?",
          },
          { text: "The tennis ball", feedback: "Newton's law says more mass means more pull, so the cricket ball." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "Here's the resolution. The cricket ball gets a bigger pull, but it's also harder to speed up, because it has more mass.",
        "Write it out. Force: $F = GMm/R^2$. Acceleration: $a = F/m$.",
        "The ball's mass $m$ is on top and bottom, so it **cancels**: $a = GM/R^2$. Only the Earth's mass and radius are left.",
      ],
    },
    {
      type: "name-it",
      intro: "That acceleration gets its own letter.",
      term: "Acceleration due to gravity",
      statement:
        "The acceleration of a freely falling body near the Earth's surface. It depends only on the Earth's mass $M_E$ and radius $R_E$, not on the mass of the falling body. Near the surface, $g \\approx 9.8$ m s⁻².",
      formula: "g = \\dfrac{GM_E}{R_E^{\\,2}}",
    },
    {
      type: "derivation",
      title: "$g$ from the law of gravitation",
      steps: [
        "A body of mass $m$ on the surface is pulled by the Earth with $F = \\frac{GM_Em}{R_E^2}$ (treat the Earth as a point mass at its centre).",
        "That force is the body's weight, $mg$.",
        "$mg = \\frac{GM_Em}{R_E^2}$, so $g = \\frac{GM_E}{R_E^2}$: the same for every body, whatever its mass.",
      ],
      result: "g = \\frac{GM_E}{R_E^2}",
    },
    {
      type: "chat",
      messages: [
        "This formula did something amazing: it let people **weigh the Earth**.",
        "Measure $g$ with a falling object, take $R_E = 6.4 \\times 10^6$ m, and once Cavendish measured $G$, solve $M_E = gR_E^2/G$.",
        "You get about $6 \\times 10^{24}$ kg. Worked out from a falling stone.",
      ],
    },
    {
      type: "trap",
      messages: [
        "Imagine the Earth were squashed to half its radius, keeping exactly the same mass.",
      ],
      question: {
        kind: "mcq",
        id: "g-at-surface.half-radius",
        question: "What would $g$ be at its new surface?",
        options: [
          {
            text: "The same, because the mass hasn't changed",
            feedback:
              "Mass is only half the story. You'd be standing closer to the centre, and $g$ depends on $1/R^2$.",
          },
          { text: "$g/2$", feedback: "Getting closer makes the pull stronger, not weaker." },
          { text: "$2g$", feedback: "Close, but radius is squared: halving $R$ multiplies $g$ by $2^2$." },
          { text: "$4g$", correct: true, feedback: "Yes. $g \\propto 1/R^2$, and $(1/2)^2 = 1/4$, so $g$ is 4 times bigger." },
        ],
      },
    },
    {
      type: "worked",
      problem: "The Moon's mass is $7.4 \\times 10^{22}$ kg and its radius $1.74 \\times 10^6$ m. Find $g$ on the Moon.",
      steps: [
        "$g_M = \\frac{GM}{R^2}$ $= \\frac{6.67 \\times 10^{-11} \\times 7.4 \\times 10^{22}}{(1.74 \\times 10^6)^2}$.",
        "Top: $4.94 \\times 10^{12}$. Bottom: $3.03 \\times 10^{12}$.",
        "$g_M \\approx 1.63$ m s⁻². Compare with the Earth: $9.8/1.63 \\approx 6$.",
      ],
      answer: "About 1.6 m s⁻², roughly one-sixth of the Earth's.",
    },
    {
      type: "explain-it",
      id: "g-at-surface.explain-same-g",
      prompt:
        "The Earth pulls a heavy stone much harder than a light pebble. Explain why, without air, they still fall with the same acceleration.",
      modelAnswer:
        "The gravitational force is proportional to the body's mass, so the heavy stone gets a bigger force. But it also has more mass to accelerate, and acceleration is force divided by mass. The mass cancels, leaving g = GM/R², which is the same for every body.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "1-mark",
          kind: "written",
          id: "g-at-surface.exam-depend-mass",
          question: "Does the acceleration due to gravity of a body depend on its mass? Give a reason.",
          modelAnswer:
            "No. $g = GM_E/R_E^2$ depends only on the Earth's mass and radius; the body's own mass cancels out.",
        },
        {
          format: "assertion-reason",
          kind: "mcq",
          id: "g-at-surface.exam-ar-heavy",
          question:
            "**Assertion (A):** In a vacuum, a heavy stone and a light stone dropped together reach the ground together.\n**Reason (R):** The Earth pulls both stones with the same gravitational force.",
          options: ar(2, [
            "R is false, so it can't explain A. The force on the heavier stone is bigger.",
            "R is not true: the heavier stone is pulled harder.",
            "Correct. A is true, but the forces differ; it is the acceleration $g = F/m$ that is the same.",
            "A is true: without air, both fall with the same acceleration $g$.",
          ]),
        },
        {
          format: "short-answer",
          kind: "written",
          id: "g-at-surface.exam-planet",
          question:
            "A planet has twice the mass and twice the radius of the Earth. Find the acceleration due to gravity on its surface. (Take $g = 9.8$ m s⁻² on Earth.)",
          modelAnswer:
            "$g'$ $= G(2M)/(2R)^2$ $= (2/4)\\,GM/R^2$ $= g/2$ $= 4.9$ m s⁻².",
        },
        {
          format: "challenge",
          kind: "mcq",
          id: "g-at-surface.exam-density",
          question:
            "A planet has the same average density as the Earth but twice its radius. The value of $g$ on its surface is:",
          options: [
            {
              text: "$g/2$",
              feedback: "A bigger radius alone would weaken $g$, but same density means the mass grows as $R^3$.",
            },
            { text: "$g$", feedback: "Mass and radius both change. Write $M = \\rho \\cdot \\frac{4}{3}\\pi R^3$ and simplify." },
            {
              text: "$2g$",
              correct: true,
              feedback: "Yes. $g = GM/R^2 = \\frac{4}{3}\\pi G\\rho R$, so at the same density $g \\propto R$.",
            },
            { text: "$8g$", feedback: "The mass is 8 times bigger, but $R^2$ is 4 times bigger too." },
          ],
        },
      ],
    },
    {
      type: "cheatsheet",
      definitions: [
        { term: "Acceleration due to gravity ($g$)", meaning: "The acceleration produced in a freely falling body by the Earth's gravitational pull; near the surface $g \\approx 9.8$ m s⁻²." },
        { term: "Universal gravitational constant ($G$)", meaning: "The force of attraction between two point masses of 1 kg each placed 1 m apart; $G = 6.67 \\times 10^{-11}$ N m² kg⁻²." },
      ],
      formulas: [
        { tex: "g = \\frac{GM_E}{R_E^2}", note: "Acceleration due to gravity at the surface.", units: "m s⁻²" },
      ],
      points: [
        "$g \\approx 9.8$ m s⁻², independent of the falling body's mass.",
        "$g$ lets us find Earth's mass: $M_E = gR_E^2/G \\approx 6 \\times 10^{24}$ kg.",
      ],
      mistakes: [
        "Don't say $g$ depends on the falling body's mass.",
        "Don't call $g$ a universal constant; it varies.",
      ],
      examTips: [
        "Don't confuse $g$ (varies) with $G$ (universal).",
        "Planet problems: $g \\propto M/R^2$.",
      ],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "g-at-surface.p-g-formula",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "Show that $g = GM/R^2$ at the Earth's surface. Why is $g$ the same for all bodies?",
      "modelAnswer": "The weight of a body equals the Earth's gravitational pull on it: $mg = \\dfrac{GMm}{R^2}$.\nThe mass $m$ cancels, giving $g = GM/R^2$, which depends only on the Earth, so all bodies fall with the same acceleration."
    },
    {
      "id": "g-at-surface.p-earth-mass",
      "kind": "written",
      "marks": 3,
      "level": "average",
      "question": "Using $g = 9.8$ m s⁻², $R = 6.4 \\times 10^6$ m and $G = 6.67 \\times 10^{-11}$ N m² kg⁻², find the mass and the average density of the Earth.",
      "modelAnswer": "From $g = GM/R^2$, the mass is $M = gR^2/G = 9.8 \\times (6.4 \\times 10^6)^2/(6.67 \\times 10^{-11}) \\approx 6.0 \\times 10^{24}$ kg.\nThe Earth's volume is $\\tfrac43\\pi R^3 \\approx 1.10 \\times 10^{21}$ m³.\nSo its average density is about $6.0 \\times 10^{24}/1.10 \\times 10^{21} \\approx 5500$ kg m⁻³, much more than surface rock, so the core must be very dense."
    },
    {
      "id": "g-at-surface.p-case-g",
      "kind": "case",
      "marks": 4,
      "level": "easy",
      "passage": "The acceleration due to gravity at the Earth's surface is $g = GM/R^2$. It is about 9.8 m s⁻² and is the same for every falling body, whatever its mass.",
      "parts": [
        {
          "kind": "mcq",
          "id": "g-at-surface.p-case-g-1",
          "question": "$g$ depends on",
          "options": [
            {
              "text": "the shape of the falling body",
              "feedback": "Not in a vacuum."
            },
            {
              "text": "the speed of the body",
              "feedback": "$g$ is fixed at a place."
            },
            {
              "text": "the mass of the falling body",
              "feedback": "That cancels out."
            },
            {
              "text": "the Earth's mass and radius",
              "correct": true,
              "feedback": "$g = GM/R^2$."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "g-at-surface.p-case-g-2",
          "question": "A 1 kg and a 10 kg ball are dropped together in a vacuum. They",
          "options": [
            {
              "text": "float",
              "feedback": "They fall."
            },
            {
              "text": "fall with different accelerations",
              "feedback": "Both fall with $g$."
            },
            {
              "text": "land together",
              "correct": true,
              "feedback": "Same $g$ for both."
            },
            {
              "text": "land at different times",
              "feedback": "$g$ is the same."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "g-at-surface.p-case-g-3",
          "question": "The weight of a 60 kg person is about",
          "options": [
            {
              "text": "6 N",
              "feedback": "60 × 9.8."
            },
            {
              "text": "590 N",
              "correct": true,
              "feedback": "60 × 9.8."
            },
            {
              "text": "60 kg",
              "feedback": "Weight is a force, in newtons."
            },
            {
              "text": "60 N",
              "feedback": "Multiply by $g$."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "g-at-surface.p-case-g-4",
          "question": "On a planet with the Earth's radius but twice its mass, $g$ would be",
          "options": [
            {
              "text": "4.9 m s⁻²",
              "feedback": "More mass means larger $g$."
            },
            {
              "text": "39.2 m s⁻²",
              "feedback": "Twice, not four times."
            },
            {
              "text": "19.6 m s⁻²",
              "correct": true,
              "feedback": "$g \\propto M$."
            },
            {
              "text": "9.8 m s⁻²",
              "feedback": "$g$ depends on $M$."
            }
          ]
        }
      ]
    },
  ],
  // practice-bank:end
};
