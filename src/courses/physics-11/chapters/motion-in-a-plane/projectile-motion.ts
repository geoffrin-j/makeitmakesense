import type { Topic } from "../../schema";
import { ar } from "../shared";

export const projectileMotion: Topic = {
  id: "projectile-motion",
  title: "Projectile motion",
  summary: "At the top of a lofted cricket shot, the ball isn't stopped. Part of its velocity never changes at all.",
  minutes: 13,
  screens: [
    {
      type: "hook",
      messages: ["A batter lofts the ball towards long-on. It climbs, levels off at the top, then drops into the stands. Ignore air resistance."],
      question: {
        kind: "mcq",
        id: "projectile-motion.top",
        question: "At the highest point, what is the ball's velocity?",
        options: [
          {
            text: "Horizontal, equal to its starting horizontal velocity",
            correct: true,
            feedback: "Yes. Only the vertical part drops to zero. The horizontal part never changed during the flight.",
          },
          { text: "Zero", feedback: "If it were zero, the ball would drop straight down from the top. It keeps moving forward, so the horizontal part is still there." },
          { text: "Half its starting velocity", feedback: "The horizontal part stays exactly the same. Only the vertical part reaches zero." },
        ],
      },
    },
    {
      type: "name-it",
      term: "Projectile motion",
      statement:
        "A **projectile** is an object in flight after being thrown. Neglecting air, its motion is two independent motions together: **horizontal** with constant velocity ($a_x = 0$), and **vertical** free fall ($a_y = -g$). Launched at speed $v_0$ and angle $\\theta_0$:",
      formula: "x = (v_0\\cos\\theta_0)\\,t, \\qquad y = (v_0\\sin\\theta_0)\\,t - \\tfrac{1}{2}gt^2",
    },
    {
      type: "derivation",
      title: "The path of a projectile is a parabola",
      steps: [
        "Launch with speed $u$ at angle $\\theta$ to the horizontal. There's no horizontal acceleration; vertically it's $-g$.",
        "Horizontally: $x = (u\\cos\\theta)t$, so $t = \\frac{x}{u\\cos\\theta}$.",
        "Vertically: $y = (u\\sin\\theta)t - \\tfrac12 gt^2$. Substitute $t$:",
        "$y = (\\tan\\theta)\\,x - \\frac{g}{2u^2\\cos^2\\theta}\\,x^2$. This has the form $y = ax - bx^2$ with constants $a$ and $b$: a parabola.",
      ],
      result: "y = x\\tan\\theta - \\frac{g x^2}{2u^2\\cos^2\\theta}",
    },
    {
      type: "chat",
      messages: [
        "The velocity components: $v_x = v_0\\cos\\theta_0$ stays fixed, while $v_y = v_0\\sin\\theta_0 - gt$ falls steadily, through zero at the top, then negative.",
        "Remove $t$ using $t = x/(v_0\\cos\\theta_0)$ and you get $y = (\\tan\\theta_0)x - \\dfrac{g}{2(v_0\\cos\\theta_0)^2}x^2$. That's $y = ax - bx^2$: a **parabola**.",
      ],
    },
    {
      type: "visual",
      visual: "projectile",
      caption: "Change the launch angle (launch speed 20 m/s, g = 9.8 m s⁻²). Compare the range, height and flight time.",
    },
    {
      type: "predict",
      messages: ["A hiker on a cliff 490 m high throws a stone horizontally at 15 m/s. Take $g = 9.8$ m s⁻²."],
      question: {
        kind: "mcq",
        id: "projectile-motion.cliff",
        question: "How long does it take to reach the ground?",
        options: [
          { text: "10 s", correct: true, feedback: "Yes. Vertically it starts from rest: $490 = \\frac{1}{2}(9.8)t^2$, so $t = 10$ s. The 15 m/s doesn't matter for the time." },
          { text: "32.7 s", feedback: "That's 490 ÷ 15, treating the drop as horizontal motion. The fall time comes only from the vertical motion." },
          { text: "100 s", feedback: "$t^2 = 100$, so $t = 10$ s." },
        ],
      },
      after: [
        "At impact, $v_x = 15$ m/s and $v_y = -98$ m/s. Speed $= \\sqrt{15^2 + 98^2} \\approx 99$ m/s.",
      ],
    },
    {
      type: "trap",
      question: {
        kind: "mcq",
        id: "projectile-motion.accel-top",
        question: "What is the acceleration of the cricket ball at its highest point?",
        options: [
          { text: "$g$, vertically downward", correct: true, feedback: "Yes. Gravity acts the whole time. The acceleration is $g$ downward at every point, including the top." },
          { text: "Zero, because vertical velocity is zero there", feedback: "Zero vertical velocity, not zero acceleration. $v_y$ is changing from positive to negative." },
          { text: "Horizontal, along the velocity", feedback: "Nothing acts horizontally (no air). The only acceleration is $g$, straight down." },
        ],
      },
    },
    {
      type: "worked",
      problem: "A ball is thrown at 20 m s⁻¹, 30° above the horizontal. Where is it, and how is it moving, 1 s later? ($g = 10$ m s⁻²)",
      steps: [
        "Components: $v_{0x} = 20\\cos 30° \\approx 17.3$ m s⁻¹, $v_{0y} = 20\\sin 30° = 10$ m s⁻¹.",
        "Position: $x = 17.3 \\times 1 = 17.3$ m; $y = 10 \\times 1 - \\tfrac12 \\times 10 \\times 1^2 = 5$ m.",
        "Velocity: $v_x$ is still 17.3 m s⁻¹; $v_y = 10 - 10 \\times 1 = 0$.",
      ],
      answer: "17.3 m out and 5 m up, moving horizontally at 17.3 m s⁻¹: it's at the top of its path.",
    },
    {
      type: "explain-it",
      id: "projectile-motion.explain-parabola",
      prompt: "Show that the path of a projectile is a parabola.",
      modelAnswer:
        "Horizontally, $x = (v_0\\cos\\theta_0)t$, so $t = x/(v_0\\cos\\theta_0)$. Vertically, $y = (v_0\\sin\\theta_0)t - \\frac{1}{2}gt^2$. Substituting for $t$: $y = (\\tan\\theta_0)x - \\dfrac{g}{2v_0^2\\cos^2\\theta_0}x^2$. Since $g$, $v_0$ and $\\theta_0$ are constants, this is of the form $y = ax - bx^2$, the equation of a parabola.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "1-mark",
          kind: "written",
          id: "projectile-motion.exam-top",
          question: "What are the velocity and acceleration of a projectile at its highest point?",
          modelAnswer: "Velocity is horizontal, $v_0\\cos\\theta_0$; acceleration is $g$ vertically downward.",
        },
        {
          format: "assertion-reason",
          kind: "mcq",
          id: "projectile-motion.exam-ar-horizontal",
          question:
            "**Assertion (A):** The horizontal component of a projectile's velocity stays constant (air resistance neglected).\n**Reason (R):** There is no acceleration in the horizontal direction.",
          options: ar(0, [
            "Correct.",
            "R explains A: no horizontal acceleration, so $v_x$ can't change.",
            "R is true: gravity acts only vertically.",
            "A is true.",
          ]),
        },
        {
          format: "short-answer",
          kind: "written",
          id: "projectile-motion.exam-cliff",
          question: "A stone is thrown horizontally at 15 m s⁻¹ from a cliff 490 m high. Find the time to reach the ground and the speed with which it hits. ($g = 9.8$ m s⁻²)",
          modelAnswer:
            "Vertical: $490 = \\frac{1}{2}(9.8)t^2$, so $t = 10$ s.\n$v_x = 15$ m/s, $v_y = 9.8 \\times 10 = 98$ m/s (downward). Speed $= \\sqrt{15^2 + 98^2} \\approx 99$ m/s.",
        },
        {
          format: "challenge",
          kind: "mcq",
          id: "projectile-motion.exam-table",
          question: "A ball rolls off a table 1.25 m high at 2 m/s. How far from the table's edge does it land? ($g = 10$ m s⁻²)",
          options: [
            { text: "1 m", correct: true, feedback: "Yes. Fall time: $1.25 = 5t^2$, so $t = 0.5$ s. Horizontal distance $= 2 \\times 0.5 = 1$ m." },
            { text: "2.5 m", feedback: "That's 2 × 1.25. Find the fall time first from the height." },
            { text: "0.5 m", feedback: "0.5 is the time in seconds. Multiply by the horizontal speed." },
            { text: "0.25 m", feedback: "Find $t$ from $h = \\frac{1}{2}gt^2$, then use $x = v_x t$." },
          ],
        },
      ],
    },
    {
      type: "cheatsheet",
      definitions: [
        { term: "Projectile", meaning: "A body thrown into the air that then moves under gravity alone (air resistance neglected)." },
        { term: "Trajectory", meaning: "The path followed by a projectile; for a projectile it is a parabola." },
      ],
      formulas: [
        { tex: "x = (v_0\\cos\\theta)t,\\quad y = (v_0\\sin\\theta)t - \\tfrac{1}{2}gt^2", note: "Position at time $t$." },
        { tex: "y = x\\tan\\theta - \\frac{g x^2}{2v_0^2\\cos^2\\theta}", note: "Trajectory: a parabola." },
      ],
      points: [
        "Horizontal velocity stays constant; vertical motion has $a = -g$.",
        "At the top, velocity is horizontal ($v_0\\cos\\theta$), acceleration is still $g$.",
        "A ball dropped and one thrown horizontally from the same height land together.",
      ],
      mistakes: [
        "Don't put $g$ in the horizontal equation.",
        "Don't say velocity is zero at the top; only its vertical part is.",
        "Don't forget $\\cos^2\\theta$ in the trajectory equation.",
      ],
      examTips: [
        "Resolve the initial velocity first.",
        "Prove the path is a parabola by eliminating $t$.",
      ],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "projectile-motion.p-top-velocity",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "A ball is projected with speed $v_0$ at angle $\\theta$ above the horizontal. At the highest point, its velocity is",
      "options": [
        {
          "text": "$v_0$",
          "feedback": "The speed at the top is less than $v_0$, because the vertical component has gone."
        },
        {
          "text": "$v_0\\cos\\theta$, horizontal",
          "correct": true,
          "feedback": "Only the vertical component becomes zero; the horizontal component never changes."
        },
        {
          "text": "$v_0\\sin\\theta$, vertical",
          "feedback": "The vertical component is zero at the top, not $v_0\\sin\\theta$."
        },
        {
          "text": "zero",
          "feedback": "Only the vertical component is zero at the top. The ball is still moving sideways."
        }
      ]
    },
    {
      "id": "projectile-motion.p-horizontal-throw",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "A ball is thrown horizontally at 5 m s⁻¹ from a height of 20 m. Find the time it takes to land and how far from the base it lands. Take $g = 10$ m s⁻².",
      "modelAnswer": "The vertical motion starts from rest, so the time is $t = \\sqrt{2h/g} = \\sqrt{40/10} = 2$ s.\nThe horizontal velocity stays constant, so the ball lands $5 \\times 2 = 10$ m from the base."
    },
    {
      "id": "projectile-motion.p-parabola",
      "kind": "written",
      "marks": 2,
      "level": "difficult",
      "question": "Show that the path of a projectile launched with speed $v_0$ at angle $\\theta$ is a parabola.",
      "modelAnswer": "The coordinates at time $t$ are $x = (v_0\\cos\\theta)t$ and $y = (v_0\\sin\\theta)t - \\tfrac12 gt^2$; eliminate $t$ using $t = x/(v_0\\cos\\theta)$.\nThis gives $y = x\\tan\\theta - \\dfrac{g}{2v_0^2\\cos^2\\theta}x^2$, of the form $y = ax - bx^2$, which is the equation of a parabola."
    },
    {
      "id": "projectile-motion.p-cliff",
      "kind": "written",
      "marks": 3,
      "level": "average",
      "question": "A stone is thrown horizontally at 15 m s⁻¹ from the top of an 80 m cliff. Find (a) the time to reach the ground, (b) how far from the foot of the cliff it lands, (c) its speed on landing. Take $g = 10$ m s⁻².",
      "modelAnswer": "(a) The vertical fall starts from rest, so the time is $t = \\sqrt{2 \\times 80/10} = 4$ s.\n(b) The horizontal distance covered at constant velocity is $15 \\times 4 = 60$ m.\n(c) The vertical velocity on landing is $10 \\times 4 = 40$ m s⁻¹, so the speed is $\\sqrt{15^2 + 40^2} \\approx 42.7$ m s⁻¹."
    },
    {
      "id": "projectile-motion.p-velocity-any-t",
      "kind": "written",
      "marks": 5,
      "level": "average",
      "question": "A projectile is launched with speed $u$ at angle $\\theta$. (a) Write its horizontal and vertical velocity at time $t$. (b) Find its speed and direction at time $t$. (c) Show that its path is a parabola.",
      "modelAnswer": "(a) The horizontal velocity stays constant at $v_x = u\\cos\\theta$, because no horizontal force acts.\nThe vertical velocity at time $t$ is $v_y = u\\sin\\theta - gt$, since gravity decelerates the upward motion.\n(b) The speed is $v = \\sqrt{v_x^2 + v_y^2}$, at angle $\\tan^{-1}(v_y/v_x)$ to the horizontal.\n(c) The positions are $x = (u\\cos\\theta)t$ and $y = (u\\sin\\theta)t - \\tfrac12 gt^2$.\nEliminating $t$ gives $y = x\\tan\\theta - \\dfrac{gx^2}{2u^2\\cos^2\\theta}$, a parabola."
    },
    {
      "id": "projectile-motion.p-plane-drop",
      "kind": "written",
      "marks": 5,
      "level": "difficult",
      "question": "An aircraft flies horizontally at 100 m s⁻¹ at a height of 500 m and releases a food packet. Find (a) the time the packet takes to land, (b) how far ahead of the release point it lands, (c) where the aircraft is when it lands, (d) the packet's velocity on landing, (e) the shape of its path as seen from the aircraft. Take $g = 10$ m s⁻².",
      "modelAnswer": "(a) The packet starts with no vertical velocity, so it takes $t = \\sqrt{2 \\times 500/10} = 10$ s to land.\n(b) It keeps the aircraft's horizontal velocity, so it lands $100 \\times 10 = 1000$ m ahead of the release point.\n(c) The aircraft also moves 1000 m in that time, so it is directly above the packet when it lands.\n(d) On landing the vertical velocity is $10 \\times 10 = 100$ m s⁻¹, so the velocity is $100\\sqrt 2 \\approx 141$ m s⁻¹ at 45° below the horizontal.\n(e) Seen from the aircraft, the packet falls straight down, because both share the same horizontal velocity."
    },
    {
      "id": "projectile-motion.p-ar-horizontal",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "**Assertion (A):** Ignoring air resistance, the horizontal velocity of a projectile stays constant.\n**Reason (R):** The vertical acceleration of a projectile is $g$.",
      "options": [
        {
          "text": "Both A and R are true, and R is the correct explanation of A.",
          "feedback": "R is true, but it doesn't explain A. The horizontal velocity is constant because no horizontal force acts."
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
      "id": "projectile-motion.p-ar-top-perp",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "**Assertion (A):** At the highest point of its path, a projectile's velocity is perpendicular to its acceleration.\n**Reason (R):** At the highest point, the velocity of a projectile is zero.",
      "options": [
        {
          "text": "Both A and R are true, and R is the correct explanation of A.",
          "feedback": "R is false."
        },
        {
          "text": "Both A and R are true, but R is not the correct explanation of A.",
          "feedback": "R is false: the horizontal velocity remains."
        },
        {
          "text": "A is true, but R is false.",
          "correct": true,
          "feedback": "Correct. The velocity is horizontal and $g$ is vertical, but the velocity isn't zero."
        },
        {
          "text": "Both A and R are false.",
          "feedback": "A is true."
        }
      ],
      "form": "assertion-reason"
    },
    {
      "id": "projectile-motion.p-case-cliff",
      "kind": "case",
      "marks": 4,
      "level": "average",
      "passage": "A stone is thrown horizontally at 20 m s⁻¹ from the top of a 45 m high cliff. Take $g = 10$ m s⁻² and ignore air resistance.",
      "parts": [
        {
          "kind": "mcq",
          "id": "projectile-motion.p-case-cliff-1",
          "question": "It reaches the ground after",
          "options": [
            {
              "text": "9 s",
              "feedback": "Take the square root."
            },
            {
              "text": "3 s",
              "correct": true,
              "feedback": "$\\sqrt{2 \\times 45/10}$."
            },
            {
              "text": "4.5 s",
              "feedback": "Use $h = \\tfrac12 gt^2$."
            },
            {
              "text": "2.25 s",
              "feedback": "The horizontal speed doesn't affect the fall time."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "projectile-motion.p-case-cliff-2",
          "question": "It lands this far from the foot of the cliff:",
          "options": [
            {
              "text": "45 m",
              "feedback": "That's the height."
            },
            {
              "text": "90 m",
              "feedback": "Use the 3 s fall time."
            },
            {
              "text": "60 m",
              "correct": true,
              "feedback": "20 × 3."
            },
            {
              "text": "30 m",
              "feedback": "20 m s⁻¹ for 3 s."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "projectile-motion.p-case-cliff-3",
          "question": "Its vertical velocity on landing is",
          "options": [
            {
              "text": "zero",
              "feedback": "It is falling fast when it lands."
            },
            {
              "text": "45 m s⁻¹",
              "feedback": "Use $v = gt$."
            },
            {
              "text": "20 m s⁻¹",
              "feedback": "That's the horizontal velocity."
            },
            {
              "text": "30 m s⁻¹",
              "correct": true,
              "feedback": "$gt = 30$."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "projectile-motion.p-case-cliff-4",
          "question": "Its speed on landing is about",
          "options": [
            {
              "text": "36 m s⁻¹",
              "correct": true,
              "feedback": "$\\sqrt{20^2 + 30^2}$."
            },
            {
              "text": "50 m s⁻¹",
              "feedback": "Combine the components with Pythagoras."
            },
            {
              "text": "30 m s⁻¹",
              "feedback": "Include the horizontal 20 m s⁻¹."
            },
            {
              "text": "20 m s⁻¹",
              "feedback": "It has gained vertical speed."
            }
          ]
        }
      ]
    },
  ],
  // practice-bank:end
};
