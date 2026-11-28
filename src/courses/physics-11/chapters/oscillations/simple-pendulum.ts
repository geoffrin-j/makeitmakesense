import type { Topic } from "../../schema";
import { ar } from "../shared";

export const simplePendulum: Topic = {
  id: "simple-pendulum",
  title: "The simple pendulum",
  summary: "Galileo timed a swinging chandelier with his pulse. Its period depends on length and gravity, not on its mass.",
  minutes: 12,
  screens: [
    {
      type: "hook",
      messages: ["Two pendulums of the same length: one has a light plastic ball, the other a heavy iron ball."],
      question: {
        kind: "mcq",
        id: "simple-pendulum.mass",
        question: "Which swings faster?",
        options: [
          {
            text: "They swing with the same period",
            correct: true,
            feedback: "Yes. The heavier bob feels a bigger pull of gravity, but also has more inertia: the mass cancels, just as in free fall.",
          },
          { text: "The iron one: gravity pulls it harder", feedback: "Harder pull, but more mass to move. They cancel." },
          { text: "The plastic one: it's lighter", feedback: "Mass cancels out. (Air resistance aside, they keep time together.)" },
        ],
      },
      after: [
        "The story goes that Galileo noticed something similar as a student in Pisa: a swinging lamp seemed to take the same time per swing whether the swings were wide or narrow. That steadiness is what made pendulum clocks possible.",
      ],
    },
    {
      type: "chat",
      messages: [
        "Pull the bob aside by angle $\\theta$. Gravity's component along the arc, $mg\\sin\\theta$, pulls it back. The string's tension is along the string, so it gives no torque about the support.",
        "Torque $= -mgL\\sin\\theta$ and $I = mL^2$, so $\\alpha = -(g/L)\\sin\\theta$. For small angles, $\\sin\\theta \\approx \\theta$ (in radians; good to about 1% up to 15–20°), and that's SHM.",
      ],
    },
    {
      type: "name-it",
      term: "Period of a simple pendulum",
      statement:
        "For small angular displacements, a bob on a light, inextensible string of length $L$ moves in SHM with period:",
      formula: "T = 2\\pi\\sqrt{\\frac{L}{g}}",
    },
    {
      type: "derivation",
      title: "Period of a simple pendulum",
      steps: [
        "Two forces act on the bob: its weight $mg$ downward and the tension along the string.",
        "The tension passes through the support, so it has no torque about it. The weight's torque is $\\tau = -mgL\\sin\\theta$; the minus sign means it turns the bob back towards the vertical.",
        "The bob's moment of inertia about the support is $I = mL^2$. So $\\tau = I\\alpha$ gives $mL^2\\alpha = -mgL\\sin\\theta$.",
        "For small $\\theta$ in radians, $\\sin\\theta \\approx \\theta$, so $\\alpha = -\\frac{g}{L}\\theta$.",
        "This has the SHM form $\\alpha = -\\omega^2\\theta$ with $\\omega = \\sqrt{g/L}$, and $T = 2\\pi/\\omega$.",
      ],
      result: "T = 2\\pi\\sqrt{\\frac{L}{g}}",
    },
    {
      type: "predict",
      messages: ["A 'seconds pendulum' ticks once a second, so its period (there and back) is 2 s. Take $g = 9.8$ m s⁻²."],
      question: {
        kind: "mcq",
        id: "simple-pendulum.seconds",
        question: "How long is it?",
        options: [
          { text: "About 0.99 m", correct: true, feedback: "Yes. $L = gT^2/4\\pi^2 = 9.8 \\times 4/39.5 \\approx 0.99$ m: just under a metre." },
          { text: "About 0.25 m", feedback: "That's for $T = 1$ s. A seconds pendulum has $T = 2$ s." },
          { text: "About 2.0 m", feedback: "$L = gT^2/(4\\pi^2)$, not $T$ itself." },
        ],
      },
    },
    {
      type: "trap",
      messages: ["You take that pendulum clock to the Moon, where $g$ is about one-sixth of Earth's."],
      question: {
        kind: "mcq",
        id: "simple-pendulum.moon",
        question: "What happens to its period?",
        options: [
          { text: "It becomes about 2.45 times longer", correct: true, feedback: "Yes. $T \\propto 1/\\sqrt g$: $\\sqrt 6 \\approx 2.45$. The clock runs slow." },
          { text: "It becomes 6 times longer", feedback: "$T$ goes as $1/\\sqrt g$, not $1/g$." },
          { text: "It stays the same", feedback: "The period depends on $g$, so a weaker $g$ means slower swings." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "Two conditions hide inside that formula. The bob must be small and the string light, so that all the mass sits at distance $L$ and $I = mL^2$.",
        "And the swing must be small. At 30° the true period is under 2% longer, but the motion is no longer exactly SHM.",
      ],
    },
    {
      type: "worked",
      problem: "A simple pendulum has a period of 2.0 s. Find its period inside a lift accelerating upward at 2.2 m s⁻². ($g = 9.8$ m s⁻²)",
      steps: [
        "Inside a lift accelerating upward, everything behaves as if gravity were stronger: $g_{eff} = g + a = 9.8 + 2.2 = 12$ m s⁻².",
        "$T \\propto 1/\\sqrt g$, so $T' = T\\sqrt{g/g_{eff}}$.",
        "$T' = 2.0\\sqrt{9.8/12}$ $= 2.0 \\times 0.904$.",
      ],
      answer: "$T' \\approx 1.8$ s. The pendulum swings faster.",
    },
    {
      type: "explain-it",
      id: "simple-pendulum.explain-small",
      prompt: "Why is the motion of a simple pendulum simple harmonic only for small angles?",
      modelAnswer:
        "The restoring torque is $-mgL\\sin\\theta$, which is proportional to $\\sin\\theta$, not to $\\theta$. SHM needs a restoring torque proportional to the angular displacement itself. For small angles (in radians) $\\sin\\theta \\approx \\theta$, so the torque becomes $-mgL\\theta$ and the motion is SHM. At large angles, $\\sin\\theta$ is noticeably less than $\\theta$, the force law isn't linear, and the period grows slightly with amplitude.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "1-mark",
          kind: "written",
          id: "simple-pendulum.exam-depends",
          question: "On what quantities does the period of a simple pendulum depend for small oscillations?",
          modelAnswer: "Only on its length and the acceleration due to gravity: $T = 2\\pi\\sqrt{L/g}$.",
        },
        {
          format: "assertion-reason",
          kind: "mcq",
          id: "simple-pendulum.exam-ar-mass",
          question:
            "**Assertion (A):** The period of a simple pendulum does not depend on the mass of the bob.\n**Reason (R):** Both the restoring force and the inertia are proportional to the mass.",
          options: ar(0, [
            "Correct. Mass cancels between $mg\\sin\\theta$ and $mL^2$.",
            "R is why mass cancels, so it does explain A.",
            "R is true.",
            "A is true.",
          ]),
        },
        {
          format: "short-answer",
          kind: "written",
          id: "simple-pendulum.exam-g",
          question: "A pendulum 1.20 m long makes 20 complete oscillations in 44 s. Find $g$.",
          modelAnswer: "$T = 44/20 = 2.2$ s.\n$g = 4\\pi^2L/T^2$ $= 39.5 \\times 1.20/4.84$ $\\approx 9.8$ m s⁻².",
        },
        {
          format: "challenge",
          kind: "mcq",
          id: "simple-pendulum.exam-lengthen",
          question: "By what percentage must a pendulum's length increase to make its period 10% longer?",
          options: [
            { text: "21%", correct: true, feedback: "Yes. $L \\propto T^2$: $1.1^2 = 1.21$." },
            { text: "10%", feedback: "$T \\propto \\sqrt L$, so $L \\propto T^2$." },
            { text: "5%", feedback: "That would be for $L \\propto \\sqrt T$. It's the other way round." },
            { text: "20%", feedback: "Close: $1.1^2 = 1.21$, so 21%." },
          ],
        },
      ],
    },
    {
      type: "cheatsheet",
      definitions: [
        { term: "Simple pendulum", meaning: "A heavy point mass (bob) hung from a rigid support by a light, inextensible string, free to swing in a vertical plane." },
        { term: "Effective length", meaning: "The distance from the point of suspension to the centre of gravity of the bob." },
        { term: "Seconds pendulum", meaning: "A simple pendulum with a period of exactly 2 s; its length is about 0.99 m on Earth." },
      ],
      formulas: [
        { tex: "T = 2\\pi\\sqrt{\\frac{L}{g}}", note: "Simple pendulum, small angles.", units: "s" },
      ],
      points: [
        "Restoring torque $-mgL\\sin\\theta \\approx -mgL\\theta$ for small $\\theta$.",
        "Independent of mass and (small) amplitude.",
        "Seconds pendulum ($T = 2$ s): $L \\approx 0.99$ m.",
        "On the Moon ($g/6$): period × $\\sqrt 6 \\approx 2.45$.",
      ],
      mistakes: [
        "Don't think a heavier bob swings faster.",
        "Don't use the formula for large angles.",
        "Don't forget the seconds pendulum has $T = 2$ s, not 1 s.",
      ],
      examTips: [
        "Derive $T$ using $\\tau = I\\alpha$ with $I = mL^2$.",
        "$L \\propto T^2$: a 10% longer period needs a 21% longer string.",
      ],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "simple-pendulum.p-mass",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "If the mass of a simple pendulum's bob is doubled, its period",
      "options": [
        {
          "text": "halves",
          "feedback": "A heavier bob is pulled harder but also has more inertia; the effects cancel."
        },
        {
          "text": "stays the same",
          "correct": true,
          "feedback": "$T = 2\\pi\\sqrt{L/g}$ has no mass in it."
        },
        {
          "text": "increases by $\\sqrt2$",
          "feedback": "Mass doesn't appear in the formula for the period."
        },
        {
          "text": "doubles",
          "feedback": "The period doesn't depend on the mass of the bob."
        }
      ]
    },
    {
      "id": "simple-pendulum.p-moon",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "A pendulum clock is taken to the Moon, where $g$ is one-sixth of its value on Earth. Its period becomes",
      "options": [
        {
          "text": "unchanged",
          "feedback": "The period depends on $g$."
        },
        {
          "text": "6 times longer",
          "feedback": "The period depends on $1/\\sqrt g$, not $1/g$."
        },
        {
          "text": "6 times shorter",
          "feedback": "Weaker gravity makes the pendulum swing more slowly."
        },
        {
          "text": "$\\sqrt 6$ times longer",
          "correct": true,
          "feedback": "$T \\propto 1/\\sqrt g$."
        }
      ]
    },
    {
      "id": "simple-pendulum.p-seconds",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "What is a seconds pendulum? Find its length where $g = 9.8$ m s⁻².",
      "modelAnswer": "A seconds pendulum has a period of exactly 2 s, taking 1 s for each swing from one side to the other.\nFrom $T = 2\\pi\\sqrt{L/g}$, its length is $L = gT^2/4\\pi^2 = 9.8 \\times 4/39.5 \\approx 0.99$ m."
    },
    {
      "id": "simple-pendulum.p-factors",
      "kind": "written",
      "marks": 3,
      "level": "easy",
      "question": "On what factors does the period of a simple pendulum depend, and on what factors does it not depend?",
      "modelAnswer": "The period $T = 2\\pi\\sqrt{L/g}$ is proportional to the square root of the effective length of the pendulum.\nIt is inversely proportional to the square root of $g$, so a pendulum swings more slowly where gravity is weaker.\nIt does not depend on the mass of the bob, nor on the amplitude, as long as the amplitude is small."
    },
    {
      "id": "simple-pendulum.p-lift",
      "kind": "written",
      "marks": 3,
      "level": "average",
      "question": "A simple pendulum of length 1 m is in a lift. Find its period when the lift accelerates upwards at 2.2 m s⁻². What happens if the lift falls freely? Take $g = 9.8$ m s⁻².",
      "modelAnswer": "In a lift accelerating upwards, the effective value of gravity is $g + a = 12$ m s⁻².\nSo the period is $T = 2\\pi\\sqrt{1/12} \\approx 1.81$ s, shorter than on the ground.\nIn free fall the effective gravity is zero, so there is no restoring force and the pendulum does not oscillate at all."
    },
    {
      "id": "simple-pendulum.p-derive",
      "kind": "written",
      "marks": 5,
      "level": "easy",
      "question": "Show that a simple pendulum performs SHM for small swings, and derive its period.",
      "modelAnswer": "A bob of mass $m$ on a string of length $L$ is displaced through a small angle $\\theta$; gravity's component along the arc, $mg\\sin\\theta$, pulls it back towards the mean position.\nThe restoring torque about the support is $\\tau = -mgL\\sin\\theta$, and the moment of inertia of the bob is $mL^2$.\nSo $mL^2\\alpha = -mgL\\sin\\theta$; for small angles $\\sin\\theta \\approx \\theta$, giving $\\alpha = -\\dfrac{g}{L}\\theta$.\nThe angular acceleration is proportional to the angular displacement and opposite to it, so the motion is SHM with $\\omega^2 = g/L$.\nTherefore the period is $T = 2\\pi/\\omega = 2\\pi\\sqrt{L/g}$."
    },
    {
      "id": "simple-pendulum.p-numeric",
      "kind": "written",
      "marks": 5,
      "level": "difficult",
      "question": "A simple pendulum is 1 m long and swings with an amplitude of 5 cm. Take $g = 9.8$ m s⁻². Find (a) its period, (b) the greatest speed of the bob, (c) the length needed for a period of 1 s, (d) its period on a planet where $g = 4.9$ m s⁻².",
      "modelAnswer": "(a) The period is $T = 2\\pi\\sqrt{L/g} = 2\\pi\\sqrt{1/9.8} \\approx 2.0$ s.\n(b) The angular frequency is $\\omega = 2\\pi/T \\approx 3.13$ rad s⁻¹.\nSo the greatest speed of the bob, at the lowest point, is $\\omega A = 3.13 \\times 0.05 \\approx 0.16$ m s⁻¹.\n(c) For a 1 s period, the length is $L = gT^2/4\\pi^2 = 9.8/39.5 \\approx 0.25$ m, a quarter of the original.\n(d) With half the value of $g$, the period grows by $\\sqrt 2$, to about 2.8 s."
    },
    {
      "id": "simple-pendulum.p-ar-mass",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "**Assertion (A):** The period of a simple pendulum doesn't depend on the mass of its bob.\n**Reason (R):** The bob of a simple pendulum is treated as a point mass.",
      "options": [
        {
          "text": "Both A and R are true, and R is the correct explanation of A.",
          "feedback": "R is true, but it doesn't explain A. Mass doesn't appear in $T = 2\\pi\\sqrt{L/g}$."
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
          "feedback": "Both are true."
        }
      ],
      "form": "assertion-reason"
    },
    {
      "id": "simple-pendulum.p-ar-hill",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "**Assertion (A):** A pendulum clock runs slow on top of a high mountain.\n**Reason (R):** The value of $g$ is larger on a mountain top than at sea level.",
      "options": [
        {
          "text": "Both A and R are true, and R is the correct explanation of A.",
          "feedback": "R is false, so it can't explain A."
        },
        {
          "text": "Both A and R are true, but R is not the correct explanation of A.",
          "feedback": "R is false. $g$ is smaller up there, so the period is longer and the clock runs slow."
        },
        {
          "text": "A is true, but R is false.",
          "correct": true,
          "feedback": "Correct. A is true, but R is false. $g$ is smaller up there, so the period is longer and the clock runs slow."
        },
        {
          "text": "Both A and R are false.",
          "feedback": "A is true."
        }
      ],
      "form": "assertion-reason"
    },
    {
      "id": "simple-pendulum.p-case-pendulum",
      "kind": "case",
      "marks": 4,
      "level": "easy",
      "passage": "A simple pendulum has a period $T = 2\\pi\\sqrt{L/g}$ for small swings. Take $g = 9.8$ m s⁻².",
      "parts": [
        {
          "kind": "mcq",
          "id": "simple-pendulum.p-case-pendulum-1",
          "question": "A 1 m pendulum has a period of about",
          "options": [
            {
              "text": "1.0 s",
              "feedback": "Check: 2π × 0.32 ≈ 2.0."
            },
            {
              "text": "6.3 s",
              "feedback": "Take the square root."
            },
            {
              "text": "0.32 s",
              "feedback": "Multiply by 2π."
            },
            {
              "text": "2.0 s",
              "correct": true,
              "feedback": "$2\\pi\\sqrt{1/9.8}$."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "simple-pendulum.p-case-pendulum-2",
          "question": "Doubling the mass of the bob makes the period",
          "options": [
            {
              "text": "double",
              "feedback": "Mass doesn't appear."
            },
            {
              "text": "unchanged",
              "correct": true,
              "feedback": "No mass in the formula."
            },
            {
              "text": "√2 times",
              "feedback": "Mass doesn't matter."
            },
            {
              "text": "half",
              "feedback": "Mass doesn't matter."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "simple-pendulum.p-case-pendulum-3",
          "question": "Making the length four times longer makes the period",
          "options": [
            {
              "text": "half as long",
              "feedback": "Longer pendulums swing slower."
            },
            {
              "text": "four times as long",
              "feedback": "It's √L."
            },
            {
              "text": "unchanged",
              "feedback": "It depends on L."
            },
            {
              "text": "twice as long",
              "correct": true,
              "feedback": "$T \\propto \\sqrt L$."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "simple-pendulum.p-case-pendulum-4",
          "question": "The formula holds only for",
          "options": [
            {
              "text": "small angles of swing",
              "correct": true,
              "feedback": "Uses $\\sin\\theta \\approx \\theta$."
            },
            {
              "text": "long strings",
              "feedback": "Any length, small angles."
            },
            {
              "text": "heavy bobs",
              "feedback": "Mass doesn't matter."
            },
            {
              "text": "large amplitudes",
              "feedback": "Small amplitudes."
            }
          ]
        }
      ]
    },
    {
      "id": "simple-pendulum.p-case-lift",
      "kind": "case",
      "marks": 4,
      "level": "difficult",
      "passage": "A simple pendulum 1 m long hangs inside a lift. Its period is $T = 2\\pi\\sqrt{L/g_{eff}}$, where $g_{eff}$ is the effective gravity in the lift. Take $g = 10$ m s⁻².",
      "parts": [
        {
          "kind": "mcq",
          "id": "simple-pendulum.p-case-lift-1",
          "question": "With the lift at rest, its period is about",
          "options": [
            {
              "text": "1.0 s",
              "feedback": "2π × 0.316 ≈ 2.0."
            },
            {
              "text": "0.3 s",
              "feedback": "Multiply by 2π."
            },
            {
              "text": "6.3 s",
              "feedback": "√(1/10)."
            },
            {
              "text": "2.0 s",
              "correct": true,
              "feedback": "$2\\pi\\sqrt{0.1}$."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "simple-pendulum.p-case-lift-2",
          "question": "With the lift accelerating upwards at 2.5 m s⁻², the period is about",
          "options": [
            {
              "text": "1.0 s",
              "feedback": "2π√(0.08) ≈ 1.8."
            },
            {
              "text": "2.3 s",
              "feedback": "That's for downward acceleration."
            },
            {
              "text": "2.0 s",
              "feedback": "Acceleration changes $g_{eff}$."
            },
            {
              "text": "1.8 s",
              "correct": true,
              "feedback": "$g_{eff} = 12.5$."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "simple-pendulum.p-case-lift-3",
          "question": "With the lift accelerating downwards at 2.5 m s⁻², the period is about",
          "options": [
            {
              "text": "4.0 s",
              "feedback": "2π√(0.133) ≈ 2.3."
            },
            {
              "text": "2.0 s",
              "feedback": "It changes."
            },
            {
              "text": "1.8 s",
              "feedback": "Lower $g_{eff}$, longer period."
            },
            {
              "text": "2.3 s",
              "correct": true,
              "feedback": "$g_{eff} = 7.5$."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "simple-pendulum.p-case-lift-4",
          "question": "If the lift falls freely, the pendulum",
          "options": [
            {
              "text": "swings with a 1 s period",
              "feedback": "It doesn't swing."
            },
            {
              "text": "keeps a 2 s period",
              "feedback": "$g_{eff}$ is zero."
            },
            {
              "text": "doesn't oscillate at all",
              "correct": true,
              "feedback": "$g_{eff} = 0$: no restoring force."
            },
            {
              "text": "oscillates very fast",
              "feedback": "There's no restoring force."
            }
          ]
        }
      ]
    },
  ],
  // practice-bank:end
};
