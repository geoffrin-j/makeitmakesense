import type { Topic } from "../../schema";
import { ar } from "../shared";

export const escapeSpeed: Topic = {
  id: "escape-speed",
  title: "Escape speed",
  summary: "Throw something fast enough and it never comes back. How fast is enough?",
  minutes: 12,
  screens: [
    {
      type: "hook",
      messages: [
        "Throw a stone straight up. It rises, slows, and falls back.",
        "Throw it faster and it goes higher before falling back. Ignore air completely.",
      ],
      question: {
        kind: "mcq",
        id: "escape-speed.never-back",
        question: "Is there a speed at which it never comes back?",
        options: [
          {
            text: "No, gravity reaches forever, so it always comes back",
            feedback:
              "Gravity does reach forever, but it gets weaker with distance. The total energy it can take away turns out to be limited.",
          },
          {
            text: "Yes",
            correct: true,
            feedback: "Yes. Let's work out what that speed is.",
          },
        ],
      },
      after: [
        "Last topic, you saw that lifting something from the surface all the way to infinity takes a **limited** amount of energy: $GMm/R$.",
        "So if the stone starts with at least that much kinetic energy, gravity can never take it all away.",
      ],
    },
    {
      type: "predict",
      messages: ["Before the formula, a guess."],
      question: {
        kind: "mcq",
        id: "escape-speed.mass-guess",
        question: "Does a heavier object need a higher speed to escape?",
        options: [
          {
            text: "Yes, gravity pulls it harder",
            feedback:
              "It does pull harder, but the heavier object also has more kinetic energy at the same speed. See what cancels.",
          },
          {
            text: "No, every object needs the same speed",
            correct: true,
            feedback: "Yes. Here's why.",
          },
          { text: "No, it needs a lower speed", feedback: "Mass doesn't help or hurt. Let's see why it cancels." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "Energy needed to escape: $GMm/R$. Energy available: $\\frac{1}{2}mv^2$.",
        "Set them equal: $\\frac{1}{2}mv^2 = GMm/R$. The mass $m$ is on both sides, so it cancels.",
        "That leaves $v = \\sqrt{2GM/R}$. Using $GM = gR^2$, this is $\\sqrt{2gR}$, about **11.2 km/s** for the Earth.",
      ],
    },
    {
      type: "name-it",
      intro: "That threshold has a name.",
      term: "Escape speed",
      statement:
        "The minimum speed with which a body must be projected from a planet's surface so that it never returns (ignoring air). It doesn't depend on the body's mass. For the Earth, $v_e \\approx 11.2$ km s⁻¹.",
      formula: "v_e = \\sqrt{\\dfrac{2GM}{R}} = \\sqrt{2gR}",
    },
    {
      type: "derivation",
      title: "Escape speed",
      steps: [
        "Launch a body of mass $m$ from the surface with speed $v$. Its total energy is $\\tfrac12 mv^2 - \\frac{GM_Em}{R_E}$.",
        "To just escape, it reaches infinity with zero speed, where its total energy is 0.",
        "Energy is conserved: $\\tfrac12 mv_e^2 - \\frac{GM_Em}{R_E} = 0$, so $v_e = \\sqrt{\\frac{2GM_E}{R_E}}$.",
        "Using $GM_E = gR_E^2$: $v_e = \\sqrt{2gR_E} \\approx 11.2$ km/s. The body's mass cancels.",
      ],
      result: "\\begin{gathered}v_e = \\sqrt{\\frac{2GM_E}{R_E}} \\\\ = \\sqrt{2gR_E}\\end{gathered}",
    },
    {
      type: "trap",
      messages: [
        "Now a classic trap.",
        "Imagine a giant cannon on a mountain, above the air. It fires a ball **horizontally** at 11.2 km/s.",
      ],
      question: {
        kind: "mcq",
        id: "escape-speed.horizontal",
        question: "Does the ball escape?",
        options: [
          {
            text: "No, to escape you must fire straight up",
            feedback:
              "Escape is about energy, and kinetic energy doesn't care about direction. As long as the ball doesn't hit the ground, it escapes.",
          },
          {
            text: "Yes",
            correct: true,
            feedback:
              "Yes. Kinetic energy $\\frac{1}{2}mv^2$ is the same whichever way it points. Direction only matters if the path hits the planet.",
          },
          {
            text: "Only if it's fired eastward",
            feedback: "Firing east borrows a bit of the Earth's spin, which helps real rockets. But at 11.2 km/s it escapes in any direction.",
          },
        ],
      },
      after: [
        "Real rockets don't fire at 11.2 km/s from the ground. They burn their engines for minutes, adding energy gradually above the thick air.",
        "Escape speed is the speed needed for a single throw with no more push after it.",
      ],
    },
    {
      type: "chat",
      messages: [
        "The Moon is small: its escape speed is only about 2.3 km/s.",
        "Gas molecules zipping around in sunlight can reach speeds like that. Over time, any gas around the Moon leaked away into space.",
      ],
    },
    {
      type: "worked",
      problem: "Mars has mass $6.4 \\times 10^{23}$ kg and radius $3.4 \\times 10^6$ m. Find its escape speed.",
      steps: [
        "$v_e = \\sqrt{\\frac{2GM}{R}}$ $= \\sqrt{\\frac{2 \\times 6.67 \\times 10^{-11} \\times 6.4 \\times 10^{23}}{3.4 \\times 10^6}}$.",
        "Inside the root: $\\frac{8.5 \\times 10^{13}}{3.4 \\times 10^6} \\approx 2.5 \\times 10^7$.",
        "$v_e \\approx 5.0 \\times 10^3$ m s⁻¹.",
      ],
      answer: "About 5 km/s, less than half the Earth's 11.2 km/s.",
    },
    {
      type: "explain-it",
      id: "escape-speed.explain-moon",
      prompt: "Use the idea of escape speed to explain why the Moon has no atmosphere.",
      modelAnswer:
        "The Moon's mass is small, so its escape speed is low, only about 2.3 km/s. Gas molecules heated by the Sun move fast, and many of them reach speeds above this. Those molecules escape the Moon's gravity, so over time any atmosphere it had leaked away into space.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "1-mark",
          kind: "written",
          id: "escape-speed.exam-value",
          question: "What is the escape speed from the Earth's surface?",
          modelAnswer: "About 11.2 km s⁻¹.",
        },
        {
          format: "assertion-reason",
          kind: "mcq",
          id: "escape-speed.exam-ar-mass",
          question:
            "**Assertion (A):** The escape speed of a body from the Earth does not depend on the mass of the body.\n**Reason (R):** Both the kinetic energy of the body and the energy needed to escape are proportional to its mass.",
          options: ar(0, [
            "Correct. Since both energies are proportional to $m$, the mass cancels.",
            "R is the explanation: $\\frac{1}{2}mv^2 = GMm/R$, and $m$ cancels.",
            "R is true. Both $\\frac{1}{2}mv^2$ and $GMm/R$ have $m$ in them.",
            "A is true: $v_e = \\sqrt{2GM/R}$ has no $m$ in it.",
          ]),
        },
        {
          format: "short-answer",
          kind: "written",
          id: "escape-speed.exam-planet",
          question:
            "A planet has 8 times the Earth's mass and twice its radius. Find the escape speed from its surface. (Escape speed from Earth = 11.2 km s⁻¹)",
          modelAnswer:
            "$v_e \\propto \\sqrt{M/R}$, so $v' = 11.2 \\times \\sqrt{8/2} = 11.2 \\times 2 = 22.4$ km s⁻¹.",
        },
        {
          format: "challenge",
          kind: "mcq",
          id: "escape-speed.exam-three-times",
          question:
            "A body is fired from the Earth's surface at three times the escape speed $v_e$. Ignoring air, what is its speed very far from the Earth?",
          options: [
            {
              text: "$3v_e$",
              feedback: "It loses kinetic energy climbing out of the Earth's pull, so it must slow down.",
            },
            {
              text: "$2v_e$",
              feedback: "You subtracted speeds. Energy is what's conserved, so subtract $v^2$: $9v_e^2 - v_e^2$.",
            },
            {
              text: "$2\\sqrt{2}\\,v_e$",
              correct: true,
              feedback: "Yes. $\\frac{1}{2}mv^2 = \\frac{1}{2}m(3v_e)^2 - \\frac{1}{2}mv_e^2$, so $v^2 = 8v_e^2$. That's about 31.7 km/s.",
            },
            { text: "Zero", feedback: "It only reaches zero if it starts at exactly $v_e$. It has energy to spare." },
          ],
        },
      ],
    },
    {
      type: "cheatsheet",
      definitions: [
        { term: "Escape speed", meaning: "The minimum speed with which a body must be projected from the surface of a planet so that it escapes the planet's gravitational pull and never returns." },
      ],
      formulas: [
        { tex: "v_e = \\sqrt{\\frac{2GM}{R}} = \\sqrt{2gR}", note: "Escape speed from the surface.", units: "m s⁻¹ (Earth: 11.2 km s⁻¹)" },
      ],
      points: [
        "Earth: about 11.2 km s⁻¹; Moon: about 2.4 km s⁻¹.",
        "Independent of the mass of the object and the direction of launch.",
        "The Moon has no atmosphere: gas molecules exceed its escape speed.",
      ],
      mistakes: [
        "Don't think escape speed depends on the projectile's mass or direction.",
      ],
      examTips: [
        "Derive it by setting total energy = 0.",
        "Escape speed = $\\sqrt 2$ × orbital speed near the surface.",
      ],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "escape-speed.p-earth-value",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "The escape speed from the Earth's surface is about",
      "options": [
        {
          "text": "11.2 km s⁻¹",
          "correct": true,
          "feedback": "$\\sqrt{2gR}$ for the Earth."
        },
        {
          "text": "7.9 km s⁻¹",
          "feedback": "That's the orbital speed near the surface."
        },
        {
          "text": "340 m s⁻¹",
          "feedback": "That's the speed of sound."
        },
        {
          "text": "3 × 10⁸ m s⁻¹",
          "feedback": "That's the speed of light."
        }
      ]
    },
    {
      "id": "escape-speed.p-depends",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "The escape speed from a planet's surface does **not** depend on",
      "options": [
        {
          "text": "the mass of the object being launched",
          "correct": true,
          "feedback": "$v_e = \\sqrt{2GM/R}$ has no $m$ in it."
        },
        {
          "text": "the value of $G$",
          "feedback": "$G$ appears in the formula."
        },
        {
          "text": "the mass of the planet",
          "feedback": "A heavier planet holds things more strongly."
        },
        {
          "text": "the radius of the planet",
          "feedback": "A larger radius (same mass) lowers the escape speed."
        }
      ]
    },
    {
      "id": "escape-speed.p-define-derive",
      "kind": "written",
      "marks": 3,
      "level": "easy",
      "question": "What is escape speed? Derive an expression for it from the Earth's surface.",
      "modelAnswer": "Escape speed is the least speed with which a body must be launched from a planet's surface so that it escapes the planet's gravity and never comes back.\nTo just escape, its kinetic energy must equal the work needed to take it to infinity: $\\tfrac12 mv_e^2 = \\dfrac{GMm}{R}$.\nSo the escape speed is $v_e = \\sqrt{2GM/R} = \\sqrt{2gR}$, about 11.2 km s⁻¹ for the Earth."
    },
    {
      "id": "escape-speed.p-bigger-planet",
      "kind": "written",
      "marks": 3,
      "level": "difficult",
      "question": "A planet has twice the Earth's radius and the same average density. Find the escape speed from it.",
      "modelAnswer": "With the same density, the mass grows as the volume, $M \\propto R^3$, so the planet has 8 times the Earth's mass.\nThe escape speed is $v_e = \\sqrt{2GM/R}$, so it scales as $\\sqrt{8/2} = 2$.\nSo the escape speed from the planet is $2 \\times 11.2 = 22.4$ km s⁻¹."
    },
    {
      "id": "escape-speed.p-escape-full",
      "kind": "written",
      "marks": 5,
      "level": "average",
      "question": "(a) Derive the escape speed from a planet of mass $M$ and radius $R$. (b) Find its value for the Earth, taking $g = 9.8$ m s⁻² and $R = 6.4 \\times 10^6$ m. (c) How is it related to the orbital speed close to the surface? (d) Why has the Moon no atmosphere?",
      "modelAnswer": "(a) To escape, the body's kinetic energy must at least equal the work needed to take it to infinity: $\\tfrac12 mv_e^2 = \\dfrac{GMm}{R}$.\nSo the escape speed is $v_e = \\sqrt{2GM/R} = \\sqrt{2gR}$.\n(b) For the Earth, $v_e = \\sqrt{2 \\times 9.8 \\times 6.4 \\times 10^6} \\approx 1.12 \\times 10^4$ m s⁻¹, i.e. 11.2 km s⁻¹.\n(c) The orbital speed near the surface is $\\sqrt{gR}$, so the escape speed is $\\sqrt 2$ times it.\n(d) The Moon's escape speed is only about 2.4 km s⁻¹, and gas molecules moving faster than this escaped long ago."
    },
    {
      "id": "escape-speed.p-ar-mass-indep",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "**Assertion (A):** The escape speed from a planet doesn't depend on the mass of the object launched.\n**Reason (R):** Both the kinetic energy and the gravitational potential energy are proportional to the object's mass.",
      "options": [
        {
          "text": "Both A and R are true, and R is the correct explanation of A.",
          "correct": true,
          "feedback": "Correct. Mass cancels in $\\tfrac12 mv^2 = GMm/R$."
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
      "id": "escape-speed.p-case-escape",
      "kind": "case",
      "marks": 4,
      "level": "average",
      "passage": "The escape speed is the least launch speed needed to escape a planet's gravity for good: $v_e = \\sqrt{2GM/R} = \\sqrt{2gR}$. For the Earth it is about 11.2 km s⁻¹.",
      "parts": [
        {
          "kind": "mcq",
          "id": "escape-speed.p-case-escape-1",
          "question": "The escape speed of a 2 kg stone compared with a 1 kg stone is",
          "options": [
            {
              "text": "half",
              "feedback": "Mass cancels."
            },
            {
              "text": "four times",
              "feedback": "It doesn't depend on the object's mass."
            },
            {
              "text": "the same",
              "correct": true,
              "feedback": "Mass of the object cancels."
            },
            {
              "text": "double",
              "feedback": "It doesn't depend on the object's mass."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "escape-speed.p-case-escape-2",
          "question": "A planet with the Earth's mass but half its radius has an escape speed of about",
          "options": [
            {
              "text": "11.2 km s⁻¹",
              "feedback": "Radius changed."
            },
            {
              "text": "22.4 km s⁻¹",
              "feedback": "$v_e \\propto 1/\\sqrt R$."
            },
            {
              "text": "15.8 km s⁻¹",
              "correct": true,
              "feedback": "$11.2 \\times \\sqrt2$."
            },
            {
              "text": "5.6 km s⁻¹",
              "feedback": "Smaller radius, larger escape speed."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "escape-speed.p-case-escape-3",
          "question": "The escape speed is related to the orbital speed close to the surface by",
          "options": [
            {
              "text": "$v_e = v_o$",
              "feedback": "Escape needs more speed."
            },
            {
              "text": "$v_e = v_o/\\sqrt2$",
              "feedback": "Escape speed is bigger."
            },
            {
              "text": "$v_e = \\sqrt2\\,v_o$",
              "correct": true,
              "feedback": "$\\sqrt{2gR}$ vs $\\sqrt{gR}$."
            },
            {
              "text": "$v_e = 2v_o$",
              "feedback": "The factor is $\\sqrt2$."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "escape-speed.p-case-escape-4",
          "question": "The Moon has no atmosphere mainly because",
          "options": [
            {
              "text": "it doesn't rotate",
              "feedback": "It's about escape speed."
            },
            {
              "text": "its escape speed is low, so gas molecules escaped",
              "correct": true,
              "feedback": "About 2.4 km s⁻¹."
            },
            {
              "text": "it has no water",
              "feedback": "Gases escaped its weak gravity."
            },
            {
              "text": "it is too cold",
              "feedback": "Low escape speed is the key."
            }
          ]
        }
      ]
    },
  ],
  // practice-bank:end
};
