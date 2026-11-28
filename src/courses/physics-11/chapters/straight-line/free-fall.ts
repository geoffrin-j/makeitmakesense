import type { Topic } from "../../schema";
import { ar } from "../shared";

export const freeFall: Topic = {
  id: "free-fall",
  title: "Free fall",
  summary: "A ball thrown up from a rooftop. How long until it lands? There's a way to answer without splitting the trip.",
  minutes: 13,
  screens: [
    {
      type: "hook",
      messages: [
        "From a terrace, drop a cricket ball and a heavy iron ball at the same moment. Ignore air resistance.",
      ],
      question: {
        kind: "mcq",
        id: "free-fall.heavy-light",
        question: "Which reaches the ground first?",
        options: [
          { text: "They land together", correct: true, feedback: "Yes. Without air, every object falls with the same acceleration, $g \\approx 9.8$ m s⁻²." },
          { text: "The iron ball", feedback: "Gravity pulls it harder, but it's also harder to speed up. The two effects cancel exactly." },
          { text: "The cricket ball", feedback: "Being lighter doesn't help it fall faster. Without air, both have the same acceleration." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "Galileo's argument: a heavy ball is pulled harder by gravity, but it also has more inertia. The two effects cancel exactly.",
        "So, without air, every falling body near the Earth has the same acceleration, $g \\approx 9.8$ m s⁻², downward. Free fall is just constant-acceleration motion.",
      ],
    },
    {
      type: "name-it",
      term: "Free fall",
      statement:
        "Motion under gravity alone, with air resistance neglected. Near the Earth's surface it is uniformly accelerated motion with $a = -g = -9.8$ m s⁻² (taking upward as positive). Starting from rest:",
      formula: "v = -gt, \\quad y = -\\tfrac{1}{2}gt^2, \\quad v^2 = -2gy",
    },
    {
      type: "predict",
      messages: ["A ball is thrown straight up at 20 m/s from a rooftop 25 m above the ground. Take $g = 10$ m s⁻²."],
      question: {
        kind: "mcq",
        id: "free-fall.rise",
        question: "How high above the roof does it rise?",
        options: [
          { text: "20 m", correct: true, feedback: "Yes. At the top $v = 0$: $0 = 20^2 - 2(10)h$, so $h = 20$ m." },
          { text: "40 m", feedback: "Check: $h = v_0^2 / 2g = 400 / 20 = 20$ m." },
          { text: "45 m", feedback: "That's its height above the ground (25 + 20). The question asks above the roof." },
        ],
      },
    },
    {
      type: "trap",
      question: {
        kind: "mcq",
        id: "free-fall.total-time",
        question: "How long after the throw does it hit the ground?",
        options: [
          { text: "4 s", feedback: "That's how long to rise and fall back to roof level. It still has 25 m more to fall." },
          { text: "5 s", correct: true, feedback: "Yes. With up positive: $-25 = 20t - 5t^2$, so $5t^2 - 20t - 25 = 0$, giving $t = 5$ s." },
          { text: "2 s", feedback: "That's only the time to reach the top." },
        ],
      },
      after: [
        "You could split the trip into \"up\" and \"down\", but you don't need to. Acceleration is constant the whole time, so one equation with the right signs covers the entire flight.",
      ],
    },
    {
      type: "chat",
      messages: [
        "Galileo spotted a pattern. Starting from rest, the distances fallen in successive equal time intervals are in the ratio **1 : 3 : 5 : 7 : …**",
        "That's because total distance grows as $t^2$: 1, 4, 9, 16… Subtract neighbours and you get the odd numbers.",
      ],
    },
    {
      type: "visual",
      visual: "free-fall-ladder",
      caption: "A ball dropped from rest, shown once every second. The gaps grow in the ratio 1 : 3 : 5 : 7.",
    },
    {
      type: "predict",
      messages: [
        "Reaction-time trick: a friend drops a ruler between your fingers and you catch it. It falls 21.0 cm before you react.",
      ],
      question: {
        kind: "mcq",
        id: "free-fall.reaction",
        question: "What's your reaction time? ($g = 9.8$ m s⁻²)",
        options: [
          { text: "About 0.21 s", correct: true, feedback: "Yes. $d = \\frac{1}{2}gt^2$, so $t = \\sqrt{2d/g} = \\sqrt{0.42/9.8} \\approx 0.21$ s." },
          { text: "About 0.021 s", feedback: "Remember the square root: $t = \\sqrt{2d/g}$, with $d$ in metres (0.21 m)." },
          { text: "About 2.1 s", feedback: "Convert 21.0 cm to 0.21 m first." },
        ],
      },
    },
    {
      type: "worked",
      problem: "A stone is dropped from the top of a 45 m building. How long does it take to reach the ground, and how fast is it moving then? ($g = 10$ m s⁻²)",
      steps: [
        "Take downward as positive this time, so $a = +10$ m s⁻². It starts from rest: $v_0 = 0$.",
        "$h = \\tfrac12 gt^2$: $45 = 5t^2$, so $t^2 = 9$ and $t = 3$ s.",
        "$v = gt = 10 \\times 3$. (Check: $v^2 = 2gh = 900$, $v = 30$ m s⁻¹.)",
      ],
      answer: "3 s; 30 m s⁻¹ (108 km/h).",
    },
    {
      type: "explain-it",
      id: "free-fall.explain-odd",
      prompt: "Show that for a body falling from rest, the distances covered in successive equal time intervals are in the ratio 1 : 3 : 5 : 7.",
      modelAnswer:
        "From rest, distance fallen in time $t$ is $\\frac{1}{2}gt^2$. After intervals $\\tau, 2\\tau, 3\\tau, 4\\tau$, the total distances are proportional to $1, 4, 9, 16$. The distance in each interval is the difference: $1 - 0 = 1$, $4 - 1 = 3$, $9 - 4 = 5$, $16 - 9 = 7$. So the ratio is 1 : 3 : 5 : 7, the odd numbers.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "1-mark",
          kind: "written",
          id: "free-fall.exam-top",
          question: "What are the velocity and acceleration of a ball at the highest point of its vertical flight?",
          modelAnswer: "Velocity is zero; acceleration is $g$ (9.8 m s⁻²) vertically downward.",
        },
        {
          format: "assertion-reason",
          kind: "mcq",
          id: "free-fall.exam-ar-odd",
          question:
            "**Assertion (A):** A body falling from rest covers distances in the ratio 1 : 3 : 5 in successive equal intervals of time.\n**Reason (R):** For a body falling from rest, the distance covered is proportional to the square of the time.",
          options: ar(0, [
            "Correct.",
            "R explains A: differences of 1, 4, 9 give 1, 3, 5.",
            "R is true: $y = \\frac{1}{2}gt^2$.",
            "A is true: Galileo's law of odd numbers.",
          ]),
        },
        {
          format: "short-answer",
          kind: "written",
          id: "free-fall.exam-29",
          question: "A ball is thrown up with speed 29.4 m s⁻¹. Find the maximum height and the time after which it returns to the thrower's hand. ($g = 9.8$ m s⁻²)",
          modelAnswer:
            "Height: $h = v_0^2/2g = 29.4^2 / 19.6 = 44.1$ m.\nTime up: $t = v_0/g = 3$ s; time down is the same, so it returns after 6 s.",
        },
        {
          format: "challenge",
          kind: "mcq",
          id: "free-fall.exam-last-second",
          question: "A stone dropped from rest falls 45 m to the ground. How far does it fall in the last second? ($g = 10$ m s⁻²)",
          options: [
            { text: "25 m", correct: true, feedback: "Yes. Total time: $45 = 5t^2$, so 3 s. In the first 2 s it falls 20 m; the last second covers 45 − 20 = 25 m." },
            { text: "15 m", feedback: "That's the distance in the first 3 s divided by 3. In the last second it's moving fastest." },
            { text: "5 m", feedback: "That's the first second's distance." },
            { text: "30 m", feedback: "That's the speed at 3 s, in m/s. Subtract the distance fallen in 2 s from 45 m." },
          ],
        },
      ],
    },
    {
      type: "cheatsheet",
      definitions: [
        { term: "Free fall", meaning: "Motion under gravity alone, with acceleration $g \\approx 9.8$ m s⁻² downward (air resistance ignored)." },
      ],
      formulas: [
        { tex: "t = \\sqrt{\\frac{2h}{g}},\\quad v = \\sqrt{2gh}", note: "Dropped from height $h$.", units: "$t$: s; $v$: m s⁻¹" },
        { tex: "H = \\frac{u^2}{2g},\\quad t_{up} = \\frac{u}{g}", note: "Thrown up with speed $u$.", units: "$H$: m; $t$: s" },
      ],
      points: [
        "Mass doesn't affect free-fall motion.",
        "Time up = time down; speed on return = launch speed.",
        "At the top, $v = 0$ but $a = g$ (downward).",
        "Galileo: distances in successive equal intervals from rest are in ratio 1 : 3 : 5 : 7…",
      ],
      mistakes: [
        "Don't take $g$ as positive upward and negative downward in the same problem.",
        "Don't say acceleration is zero at the highest point.",
        "Don't think heavier objects fall faster (without air resistance).",
      ],
      examTips: [
        "Take up as positive and $a = -g$ throughout, including the downward part.",
        "Don't split the motion into two parts unless asked.",
      ],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "free-fall.p-two-balls",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "From the same height and at the same moment, ball A is dropped and ball B is thrown horizontally. Ignoring air resistance, which reaches the ground first?",
      "options": [
        {
          "text": "A",
          "feedback": "B's horizontal speed does not change its vertical motion."
        },
        {
          "text": "It depends on their masses",
          "feedback": "In free fall, every body has the same acceleration $g$."
        },
        {
          "text": "B",
          "feedback": "Throwing B sideways adds no downward speed."
        },
        {
          "text": "Both together",
          "correct": true,
          "feedback": "Both start with zero vertical velocity and fall with the same $g$."
        }
      ]
    },
    {
      "id": "free-fall.p-drop-45",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "A stone is dropped from a height of 45 m. Find the time it takes to reach the ground and its speed just before impact. Take $g = 10$ m s⁻².",
      "modelAnswer": "Using $h = \\tfrac12 gt^2$, the time to fall is $t = \\sqrt{2h/g} = \\sqrt{90/10} = 3$ s.\nThe speed just before it hits the ground is $v = gt = 10 \\times 3 = 30$ m s⁻¹."
    },
    {
      "id": "free-fall.p-throw-up-20",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "A ball is thrown vertically upward at 20 m s⁻¹. Find the maximum height it reaches and the time it takes to return to the thrower. Take $g = 10$ m s⁻².",
      "modelAnswer": "Maximum height $H = u^2/2g = 400/20 = 20$ m.\nTime to the top is $u/g = 2$ s, so the ball returns after $2 \\times 2 = 4$ s."
    },
    {
      "id": "free-fall.p-odd-ratio",
      "kind": "written",
      "marks": 2,
      "level": "difficult",
      "question": "Show that for a body falling freely from rest, the distances covered in successive equal time intervals are in the ratio 1 : 3 : 5 : …",
      "modelAnswer": "Distance fallen in the first $n$ intervals of length $\\tau$ is $\\tfrac12 g(n\\tau)^2$, so the distance in the $n$th interval is $\\tfrac12 g\\tau^2[n^2 - (n-1)^2]$.\nThis equals $\\tfrac12 g\\tau^2(2n - 1)$, which for $n = 1, 2, 3$ is in the ratio $1 : 3 : 5$."
    },
    {
      "id": "free-fall.p-tower-throw",
      "kind": "written",
      "marks": 3,
      "level": "average",
      "question": "A ball is thrown upward at 10 m s⁻¹ from the top of a 15 m tall tower. Find (a) the time it takes to reach the ground, (b) its speed on reaching the ground, (c) its greatest height above the ground. Take $g = 10$ m s⁻².",
      "modelAnswer": "Taking up as positive: $-15 = 10t - 5t^2$, so $t^2 - 2t - 3 = 0$, giving $t = 3$ s.\nVelocity on reaching the ground $v = 10 - 10 \\times 3 = -20$ m s⁻¹, so the speed is 20 m s⁻¹.\nRise above the tower $= u^2/2g = 5$ m, so the greatest height is $15 + 5 = 20$ m above the ground."
    },
    {
      "id": "free-fall.p-meet-stones",
      "kind": "written",
      "marks": 3,
      "level": "difficult",
      "question": "Stone A is dropped from the top of an 80 m tower. At the same instant stone B is thrown upward from the foot of the tower at 40 m s⁻¹ along the same vertical line. When and where do they meet? Take $g = 10$ m s⁻².",
      "modelAnswer": "Both stones have the same acceleration $g$, so relative to each other they move at a constant 40 m s⁻¹.\nThey close the 80 m gap in $80/40 = 2$ s.\nIn 2 s, A falls $\\tfrac12 \\times 10 \\times 2^2 = 20$ m, so they meet 60 m above the ground."
    },
    {
      "id": "free-fall.p-bridge",
      "kind": "written",
      "marks": 5,
      "level": "easy",
      "question": "(a) What is free fall? (b) A stone dropped from a bridge hits the water 2 s later. Find the height of the bridge and the stone's speed at impact. (c) How far does it fall in the last second? (d) Would a heavier stone take less time? Take $g = 10$ m s⁻².",
      "modelAnswer": "(a) Free fall is motion under gravity alone, with air resistance neglected; the acceleration is $g$ downwards.\n(b) The height of the bridge is $h = \\tfrac12 gt^2 = \\tfrac12 \\times 10 \\times 2^2 = 20$ m.\nThe speed of the stone when it hits the water is $v = gt = 10 \\times 2 = 20$ m s⁻¹.\n(c) In the first second it falls 5 m, so in the last second it falls $20 - 5 = 15$ m.\n(d) No. In free fall all bodies have the same acceleration, whatever their mass."
    },
    {
      "id": "free-fall.p-balloon-packet",
      "kind": "written",
      "marks": 5,
      "level": "average",
      "question": "A balloon rises at a steady 10 m s⁻¹. When it is 75 m above the ground, a packet is released from it. Find (a) the packet's initial velocity, (b) the time it takes to reach the ground, (c) its speed on reaching the ground, (d) its greatest height above the ground. Take $g = 10$ m s⁻².",
      "modelAnswer": "(a) The packet shares the balloon's velocity, 10 m s⁻¹ upwards, at the moment of release.\n(b) Taking up as positive: $-75 = 10t - 5t^2$, so $t^2 - 2t - 15 = 0$, giving $t = 5$ s.\n(c) Velocity at the ground $v = 10 - 10 \\times 5 = -40$ m s⁻¹, so the speed is 40 m s⁻¹.\n(d) It first rises a further $u^2/2g = 100/20 = 5$ m.\nSo the greatest height reached is $75 + 5 = 80$ m above the ground."
    },
    {
      "id": "free-fall.p-rocket",
      "kind": "written",
      "marks": 5,
      "level": "difficult",
      "question": "A rocket is fired vertically upward with an acceleration of 10 m s⁻². Its fuel runs out after 10 s and it then moves under gravity alone. Find (a) its speed and height at burnout, (b) the maximum height reached, (c) the total time from launch until it hits the ground. Take $g = 10$ m s⁻².",
      "modelAnswer": "(a) At burnout $v = at = 10 \\times 10 = 100$ m s⁻¹ and $h = \\tfrac12 at^2 = 500$ m.\nAfter burnout it rises a further $v^2/2g = 100^2/20 = 500$ m, taking $v/g = 10$ s.\n(b) So the maximum height is $500 + 500 = 1000$ m.\nFalling from rest through 1000 m takes $t = \\sqrt{2h/g} = \\sqrt{200} \\approx 14.1$ s.\n(c) Total time $= 10 + 10 + 14.1 \\approx 34.1$ s."
    },
    {
      "id": "free-fall.p-ar-vacuum",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "**Assertion (A):** In a vacuum, a heavy and a light body dropped together reach the ground together.\n**Reason (R):** A heavier body is pulled by a smaller gravitational force.",
      "options": [
        {
          "text": "Both A and R are true, and R is the correct explanation of A.",
          "feedback": "R is false, so it can't explain A."
        },
        {
          "text": "Both A and R are true, but R is not the correct explanation of A.",
          "feedback": "R is false. The force is larger on a heavier body, but so is its mass, so the acceleration is the same."
        },
        {
          "text": "A is true, but R is false.",
          "correct": true,
          "feedback": "Correct. A is true, but R is false. The force is larger on a heavier body, but so is its mass, so the acceleration is the same."
        },
        {
          "text": "Both A and R are false.",
          "feedback": "A is true."
        }
      ],
      "form": "assertion-reason"
    },
    {
      "id": "free-fall.p-ar-round-trip",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "**Assertion (A):** A ball thrown up that returns to the thrower's hand has zero average velocity for the trip.\n**Reason (R):** At the top of its path, the ball's velocity is zero.",
      "options": [
        {
          "text": "Both A and R are true, and R is the correct explanation of A.",
          "feedback": "R is true, but it doesn't explain A. Zero average velocity comes from zero displacement."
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
      "id": "free-fall.p-case-bridge",
      "kind": "case",
      "marks": 4,
      "level": "easy",
      "passage": "A stone is dropped from rest off a bridge and hits the water 3 s later. Ignore air resistance and take $g = 10$ m s⁻².",
      "parts": [
        {
          "kind": "mcq",
          "id": "free-fall.p-case-bridge-1",
          "question": "Its speed just before hitting the water is",
          "options": [
            {
              "text": "45 m s⁻¹",
              "feedback": "45 is the height in metres."
            },
            {
              "text": "10 m s⁻¹",
              "feedback": "That is the speed after 1 s."
            },
            {
              "text": "15 m s⁻¹",
              "feedback": "Use $v = gt$."
            },
            {
              "text": "30 m s⁻¹",
              "correct": true,
              "feedback": "$v = gt = 10 \\times 3$."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "free-fall.p-case-bridge-2",
          "question": "The height of the bridge above the water is",
          "options": [
            {
              "text": "15 m",
              "feedback": "Square the time."
            },
            {
              "text": "90 m",
              "feedback": "Don't forget the $\\tfrac12$."
            },
            {
              "text": "30 m",
              "feedback": "Use $h = \\tfrac12 gt^2$."
            },
            {
              "text": "45 m",
              "correct": true,
              "feedback": "$\\tfrac12 gt^2 = 5 \\times 9$."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "free-fall.p-case-bridge-3",
          "question": "How far does it fall in the first second?",
          "options": [
            {
              "text": "15 m",
              "feedback": "That is the distance in the second second."
            },
            {
              "text": "10 m",
              "feedback": "Its average speed in the first second is only 5 m s⁻¹."
            },
            {
              "text": "5 m",
              "correct": true,
              "feedback": "$\\tfrac12 \\times 10 \\times 1^2$."
            },
            {
              "text": "1 m",
              "feedback": "Use $\\tfrac12 gt^2$."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "free-fall.p-case-bridge-4",
          "question": "Its acceleration halfway down is",
          "options": [
            {
              "text": "zero",
              "feedback": "Gravity acts all the way down."
            },
            {
              "text": "20 m s⁻² downwards",
              "feedback": "It stays at $g$."
            },
            {
              "text": "5 m s⁻² downwards",
              "feedback": "It doesn't change during the fall."
            },
            {
              "text": "10 m s⁻² downwards",
              "correct": true,
              "feedback": "In free fall the acceleration is $g$ throughout."
            }
          ]
        }
      ]
    },
    {
      "id": "free-fall.p-case-tower",
      "kind": "case",
      "marks": 4,
      "level": "difficult",
      "passage": "A ball is thrown vertically upward at 15 m s⁻¹ from the top of a 20 m tall tower and later lands at its foot. Take $g = 10$ m s⁻² and ignore air resistance.",
      "parts": [
        {
          "kind": "mcq",
          "id": "free-fall.p-case-tower-1",
          "question": "It takes to reach its highest point",
          "options": [
            {
              "text": "2 s",
              "feedback": "Use $t = u/g$."
            },
            {
              "text": "1.5 s",
              "correct": true,
              "feedback": "15 ÷ 10."
            },
            {
              "text": "0.75 s",
              "feedback": "15 ÷ 10 = 1.5."
            },
            {
              "text": "3 s",
              "feedback": "That is the time to come back to the top of the tower."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "free-fall.p-case-tower-2",
          "question": "Its greatest height above the ground is",
          "options": [
            {
              "text": "11.25 m",
              "feedback": "That's above the tower; add the 20 m."
            },
            {
              "text": "20 m",
              "feedback": "It rises above the tower first."
            },
            {
              "text": "31.25 m",
              "correct": true,
              "feedback": "$20 + 15^2/20 = 20 + 11.25$."
            },
            {
              "text": "42.5 m",
              "feedback": "Rise is $u^2/2g = 11.25$ m."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "free-fall.p-case-tower-3",
          "question": "It reaches the ground after",
          "options": [
            {
              "text": "3 s",
              "feedback": "At 3 s it is back at tower height; it still has 20 m to fall."
            },
            {
              "text": "5 s",
              "feedback": "Check: $15 \\times 4 - 5 \\times 16 = -20$."
            },
            {
              "text": "2 s",
              "feedback": "Solve $5t^2 - 15t - 20 = 0$."
            },
            {
              "text": "4 s",
              "correct": true,
              "feedback": "$-20 = 15t - 5t^2$ gives $t = 4$ s."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "free-fall.p-case-tower-4",
          "question": "Its speed on reaching the ground is",
          "options": [
            {
              "text": "20 m s⁻¹",
              "feedback": "Use $v = u - gt$ with $t = 4$ s."
            },
            {
              "text": "25 m s⁻¹",
              "correct": true,
              "feedback": "15 − 10 × 4 = −25 m s⁻¹."
            },
            {
              "text": "40 m s⁻¹",
              "feedback": "Include the initial upward velocity."
            },
            {
              "text": "15 m s⁻¹",
              "feedback": "That's its speed passing the tower top on the way down."
            }
          ]
        }
      ]
    },
  ],
  // practice-bank:end
};
