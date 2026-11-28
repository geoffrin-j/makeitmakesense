import type { Topic } from "../../schema";
import { ar } from "../shared";

export const keplersLaws: Topic = {
  id: "keplers-laws",
  title: "Kepler's laws",
  summary: "Earth is closest to the Sun in January. So why isn't January our hottest month?",
  minutes: 12,
  screens: [
    {
      type: "hook",
      messages: [
        "Quick one. Earth's distance from the Sun changes a little through the year.",
        "Think about when India is hottest.",
      ],
      question: {
        kind: "mcq",
        id: "keplers-laws.closest-month",
        question: "When is Earth closest to the Sun?",
        options: [
          {
            text: "Around May–June",
            feedback:
              "That's when India is hottest, so it feels right. But Earth is actually closest in early January.",
          },
          {
            text: "Around early January",
            correct: true,
            feedback: "Yes. Surprising, since it's winter in Delhi then.",
          },
          {
            text: "The distance never changes",
            feedback: "It does change, by about 5 million km over a year. Earth is closest in early January.",
          },
        ],
      },
      after: [
        "Seasons come from the tilt of Earth's axis, not the distance. That's a geography lesson for another day.",
        "But here's the physics: if the distance changes, **Earth's orbit can't be a perfect circle.**",
      ],
    },
    {
      type: "predict",
      messages: ["So Earth is a bit closer to the Sun in January and a bit farther in July."],
      question: {
        kind: "mcq",
        id: "keplers-laws.speed-guess",
        question: "Does Earth move at the same speed all year?",
        options: [
          {
            text: "Yes, the same speed throughout",
            feedback: "That's true for a perfect circle. Earth's orbit isn't one, so let's see what changes.",
          },
          {
            text: "No, it's faster when it's closer to the Sun",
            correct: true,
            feedback: "Good guess. Let's see why.",
          },
          {
            text: "No, it's faster when it's farther from the Sun",
            feedback:
              "Think of a ball rolling down into a bowl: it speeds up as it falls in. Earth speeds up as it falls closer to the Sun.",
          },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "Around 1600, the astronomer Tycho Brahe spent decades recording planet positions with the naked eye. No telescope.",
        "His assistant, Johannes Kepler, spent years fitting circles to that data. They never quite worked.",
        "Then he tried an **ellipse**: a stretched circle. Every planet fit, with the Sun not at the centre but at a special point called a **focus**.",
      ],
    },
    {
      type: "name-it",
      intro: "Kepler packed what he found into three rules.",
      term: "Kepler's laws",
      statement:
        "**1. Law of orbits:** all planets move in elliptical orbits with the Sun at one focus.\n**2. Law of areas:** the line joining a planet to the Sun sweeps out equal areas in equal intervals of time.\n**3. Law of periods:** the square of a planet's time period is proportional to the cube of the semi-major axis of its orbit.",
      formula: "T^2 \\propto a^3",
    },
    {
      type: "derivation",
      title: "Law of areas from angular momentum",
      steps: [
        "In a short time $\\Delta t$ the planet moves $\\vec v\\,\\Delta t$. The line from the Sun sweeps a thin triangle of area $\\Delta\\vec A = \\tfrac12\\,\\vec r\\times\\vec v\\,\\Delta t$.",
        "So the areal velocity is $\\frac{\\Delta\\vec A}{\\Delta t} = \\tfrac12\\,\\vec r\\times\\vec v = \\frac{\\vec r\\times\\vec p}{2m} = \\frac{\\vec L}{2m}$.",
        "Gravity on the planet points along $\\vec r$, towards the Sun, so its torque $\\vec r\\times\\vec F$ is zero and $\\vec L$ is constant.",
        "So $\\Delta A/\\Delta t$ is constant: equal areas in equal times.",
      ],
      result: "\\frac{\\Delta A}{\\Delta t} = \\frac{L}{2m} = \\text{constant}",
    },
    {
      type: "visual",
      visual: "kepler-areas",
      caption:
        "The shaded slice is the area swept in one month. Near the Sun it's short and wide; far away it's long and thin. Same area, so the planet must move faster when it's close. (The ellipse is stretched far more than Earth's real orbit.)",
    },
    {
      type: "chat",
      messages: [
        "Why equal areas? The Sun's pull always points straight at the Sun, so it can't twist the planet round faster or slower.",
        "That keeps the planet's **angular momentum** about the Sun constant. Close in, it must swing round fast; far out, slowly.",
      ],
    },
    {
      type: "trap",
      messages: [
        "Now the third law. The semi-major axis of Earth's orbit is called 1 AU, and Earth's period is 1 year.",
        "Jupiter's semi-major axis is about 5.2 AU.",
      ],
      question: {
        kind: "mcq",
        id: "keplers-laws.jupiter-period",
        question: "Roughly how long is a year on Jupiter?",
        options: [
          {
            text: "About 5.2 Earth years",
            feedback:
              "That assumes period is proportional to distance. Kepler's law is $T^2 \\propto a^3$, so $T \\propto a^{3/2}$.",
          },
          {
            text: "About 12 Earth years",
            correct: true,
            feedback: "Right: $T = 5.2^{3/2} \\approx 11.9$ years.",
          },
          {
            text: "About 27 Earth years",
            feedback: "That's $5.2^2$. You squared the distance, but the law squares the period and cubes the distance.",
          },
          {
            text: "About 140 Earth years",
            feedback: "That's $5.2^3$. Remember the period is squared too, so take the square root at the end.",
          },
        ],
      },
      after: [
        "Here's the shortcut. In years and AU, $T^2 = a^3$ for every planet. So $T = \\sqrt{5.2^3} \\approx 11.9$ years.",
        "Farther planets have longer years for two reasons: a bigger loop to travel, **and** a slower speed along it.",
      ],
    },
    {
      type: "worked",
      problem: "Mars orbits the Sun with a semi-major axis of 1.52 AU. How long is a Martian year?",
      steps: [
        "Kepler's third law in years and AU: $T^2 = a^3$.",
        "$a^3 = 1.52^3 \\approx 3.51$.",
        "$T = \\sqrt{3.51}$.",
      ],
      answer: "About 1.87 Earth years.",
    },
    {
      type: "explain-it",
      id: "keplers-laws.explain-comet",
      prompt:
        "Halley's comet whips past the Sun in a few weeks, then takes decades to crawl back out and return. Explain why, using Kepler's laws.",
      modelAnswer:
        "The comet moves in a very stretched ellipse with the Sun at one focus. By the law of areas, the line from the Sun to the comet sweeps equal areas in equal times. Near the Sun this line is short, so the comet must move very fast to cover the same area. Far away the line is long, so it moves slowly and spends most of its time there.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "short-answer",
          kind: "written",
          id: "keplers-laws.exam-areas",
          question: "State Kepler's law of areas. Use it to explain why a planet moves fastest when it is nearest the Sun.",
          modelAnswer: "The line joining a planet to the Sun sweeps out equal areas in equal intervals of time.\nNear the Sun the distance is small, so to sweep the same area in the same time the planet must cover a longer stretch of its orbit: it moves fastest at perihelion.\nThe law follows from conservation of angular momentum, because the Sun's gravitational force on the planet acts along the line joining them and exerts no torque about the Sun.",
        },
        {
          format: "1-mark",
          kind: "written",
          id: "keplers-laws.exam-state-areas",
          question: "State Kepler's law of areas.",
          modelAnswer:
            "The line joining a planet to the Sun sweeps out equal areas in equal intervals of time.",
        },
        {
          format: "assertion-reason",
          kind: "mcq",
          id: "keplers-laws.exam-ar-speed",
          question:
            "**Assertion (A):** A planet moves fastest when it is closest to the Sun.\n**Reason (R):** The gravitational force on a planet points towards the Sun, so the planet's angular momentum about the Sun stays constant.",
          options: ar(0, [
            "Correct. Constant angular momentum is exactly why the planet speeds up when it's closer.",
            "R does explain A here: constant angular momentum means speed must rise when distance falls.",
            "R is true. Gravity always points at the Sun, so it can't change the angular momentum about the Sun.",
            "A is true. Think back to the comet: fastest when it's closest.",
          ]),
        },
        {
          format: "challenge",
          kind: "mcq",
          id: "keplers-laws.exam-period-8",
          question:
            "A planet takes 8 Earth years to go round the Sun. Its semi-major axis, in AU, is:",
          options: [
            { text: "2", feedback: "That's $8^{1/3}$. You need $a^3 = T^2 = 64$, so take the cube root of 64." },
            { text: "4", correct: true, feedback: "Yes. $a^3 = 8^2 = 64$, so $a = 4$ AU." },
            { text: "8", feedback: "Period isn't proportional to distance. Use $a^3 = T^2$." },
            { text: "64", feedback: "64 is $a^3$. Take its cube root." },
          ],
        },
      ],
    },
    {
      type: "cheatsheet",
      definitions: [
        { term: "Kepler's laws", meaning: "1. Orbits are ellipses with the Sun at a focus. 2. The line Sun–planet sweeps equal areas in equal times. 3. $T^2 \\propto a^3$." },
      ],
      formulas: [
        { tex: "T^2 \\propto a^3", note: "Law of periods ($a$ = semi-major axis)." },
        { tex: "\\frac{dA}{dt} = \\frac{L}{2m}", note: "Areal velocity is constant.", units: "m² s⁻¹" },
      ],
      points: [
        "Second law ⇔ conservation of angular momentum (central force).",
        "Planets move fastest at perihelion, slowest at aphelion.",
      ],
      mistakes: [
        "Don't put the Sun at the centre of the ellipse; it's at a focus.",
        "Don't think the planet moves at constant speed.",
      ],
      examTips: [
        "Use $T_1^2/T_2^2 = a_1^3/a_2^3$ for ratio problems.",
        "Explain the second law using angular momentum.",
      ],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "keplers-laws.p-first-law",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "According to Kepler's first law, planets move round the Sun in",
      "options": [
        {
          "text": "circles, with the Sun at the centre",
          "feedback": "Orbits are ellipses; a circle is only a special case."
        },
        {
          "text": "straight lines",
          "feedback": "Gravity keeps bending the path into a closed orbit."
        },
        {
          "text": "ellipses, with the Sun at one focus",
          "correct": true,
          "feedback": "That is the law of orbits."
        },
        {
          "text": "ellipses, with the Sun at the centre",
          "feedback": "The Sun is at a focus, not at the centre of the ellipse."
        }
      ]
    },
    {
      "id": "keplers-laws.p-fastest",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "A planet moves fastest in its orbit when it is",
      "options": [
        {
          "text": "at the same speed everywhere",
          "feedback": "Only in a circular orbit is the speed constant."
        },
        {
          "text": "farthest from the Sun (aphelion)",
          "feedback": "It is slowest at aphelion."
        },
        {
          "text": "nearest the Sun (perihelion)",
          "correct": true,
          "feedback": "Equal areas in equal times means it must move faster when closer."
        },
        {
          "text": "halfway between",
          "feedback": "Its speed is greatest at the closest point."
        }
      ]
    },
    {
      "id": "keplers-laws.p-second-third",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "State Kepler's second and third laws.",
      "modelAnswer": "Second law (law of areas): the line joining a planet to the Sun sweeps out equal areas in equal intervals of time.\nThird law (law of periods): the square of the period of a planet is proportional to the cube of the semi-major axis of its orbit, $T^2 \\propto a^3$."
    },
    {
      "id": "keplers-laws.p-four-times",
      "kind": "written",
      "marks": 2,
      "level": "difficult",
      "question": "A planet orbits the Sun at four times the Earth's orbital radius. What is its period?",
      "modelAnswer": "By Kepler's third law, $T^2 \\propto r^3$, so $T \\propto r^{3/2}$.\nSo the period is $T = 4^{3/2} \\times 1$ year $= 8$ years."
    },
    {
      "id": "keplers-laws.p-kepler-full",
      "kind": "written",
      "marks": 5,
      "level": "easy",
      "question": "(a) State Kepler's three laws of planetary motion. (b) Explain the second law using conservation of angular momentum. (c) Show that $T^2 \\propto r^3$ for a planet in a circular orbit.",
      "modelAnswer": "(a) First law: every planet moves in an ellipse with the Sun at one focus.\nSecond law: the line from the Sun to a planet sweeps out equal areas in equal times; third law: the square of the period is proportional to the cube of the semi-major axis.\n(b) Gravity points towards the Sun, so it exerts no torque about the Sun, and the planet's angular momentum stays constant; the rate of sweeping area is $L/2m$, which is therefore constant.\n(c) For a circular orbit, gravity provides the centripetal force: $\\dfrac{GMm}{r^2} = m\\omega^2r = m\\dfrac{4\\pi^2}{T^2}r$.\nRearranging gives $T^2 = \\dfrac{4\\pi^2}{GM}r^3$, so the square of the period is proportional to the cube of the radius."
    },
    {
      "id": "keplers-laws.p-ar-areas",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "**Assertion (A):** A planet moves fastest when it is closest to the Sun.\n**Reason (R):** Planets move in perfectly circular orbits.",
      "options": [
        {
          "text": "Both A and R are true, and R is the correct explanation of A.",
          "feedback": "R is false."
        },
        {
          "text": "Both A and R are true, but R is not the correct explanation of A.",
          "feedback": "R is false: orbits are ellipses."
        },
        {
          "text": "A is true, but R is false.",
          "correct": true,
          "feedback": "Correct. A is true (law of areas), but R is false."
        },
        {
          "text": "Both A and R are false.",
          "feedback": "A is true."
        }
      ],
      "form": "assertion-reason"
    },
    {
      "id": "keplers-laws.p-case-kepler",
      "kind": "case",
      "marks": 4,
      "level": "average",
      "passage": "Kepler's laws: (1) planets move in ellipses with the Sun at one focus; (2) the line from the Sun to a planet sweeps equal areas in equal times; (3) $T^2 \\propto a^3$, where $a$ is the semi-major axis.",
      "parts": [
        {
          "kind": "mcq",
          "id": "keplers-laws.p-case-kepler-1",
          "question": "The second law follows from conservation of",
          "options": [
            {
              "text": "mass",
              "feedback": "It's angular momentum."
            },
            {
              "text": "angular momentum",
              "correct": true,
              "feedback": "Gravity exerts no torque about the Sun."
            },
            {
              "text": "energy",
              "feedback": "It's angular momentum."
            },
            {
              "text": "linear momentum",
              "feedback": "The direction keeps changing."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "keplers-laws.p-case-kepler-2",
          "question": "A planet with an orbit 4 times the Earth's (in size) has a period of",
          "options": [
            {
              "text": "16 years",
              "feedback": "$4^{3/2} = 8$."
            },
            {
              "text": "2 years",
              "feedback": "$4^{3/2} = 8$."
            },
            {
              "text": "4 years",
              "feedback": "Use $T^2 \\propto a^3$."
            },
            {
              "text": "8 years",
              "correct": true,
              "feedback": "$T \\propto a^{3/2}$."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "keplers-laws.p-case-kepler-3",
          "question": "The Sun is",
          "options": [
            {
              "text": "moving round the planet",
              "feedback": "Planets orbit the Sun."
            },
            {
              "text": "on the ellipse",
              "feedback": "It's inside, at a focus."
            },
            {
              "text": "at one focus of the ellipse",
              "correct": true,
              "feedback": "First law."
            },
            {
              "text": "at the centre of the ellipse",
              "feedback": "At a focus."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "keplers-laws.p-case-kepler-4",
          "question": "A planet's speed is least at",
          "options": [
            {
              "text": "halfway",
              "feedback": "Least at the farthest point."
            },
            {
              "text": "aphelion (farthest point)",
              "correct": true,
              "feedback": "Equal areas: slow when far."
            },
            {
              "text": "perihelion",
              "feedback": "It's fastest there."
            },
            {
              "text": "every point equally",
              "feedback": "Speed varies in an ellipse."
            }
          ]
        }
      ]
    },
  ],
  // practice-bank:end
};
