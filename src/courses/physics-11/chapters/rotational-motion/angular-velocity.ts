import type { Topic } from "../../schema";
import { ar } from "../shared";

export const angularVelocity: Topic = {
  id: "angular-velocity",
  title: "Angular velocity and rotational kinematics",
  summary: "On a spinning giant wheel, every seat turns at the same rate, but the outer seats travel much faster.",
  minutes: 13,
  screens: [
    {
      type: "hook",
      messages: ["A ceiling fan spins steadily. Compare a point near the hub with a point at the tip of a blade."],
      question: {
        kind: "mcq",
        id: "angular-velocity.fan",
        question: "Which statement is true?",
        options: [
          {
            text: "Both turn through the same angle each second, but the tip moves faster",
            correct: true,
            feedback: "Yes. Same angular velocity for every point; linear speed grows with distance from the axis.",
          },
          { text: "Both move at the same speed", feedback: "The tip covers a much bigger circle in the same time, so it moves faster." },
          { text: "The hub point turns through a bigger angle", feedback: "It's a rigid body: every point turns through the same angle in the same time." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "In a turning body every point sweeps the same angle in the same time, but points farther out travel round bigger circles. So the angle per second belongs to the whole body; the speed belongs to each point.",
      ],
    },
    {
      type: "name-it",
      term: "Angular velocity",
      statement:
        "For rotation about a fixed axis, every particle moves in a circle centred on the axis and turns through the same angle $\\theta$. The angular velocity is $\\omega = d\\theta/dt$ (rad s⁻¹), a vector along the axis (right-hand rule). A particle at distance $r$ from the axis has linear speed:",
      formula: "v = \\omega r, \\qquad \\vec v = \\vec\\omega \\times \\vec r",
    },
    {
      type: "chat",
      messages: [
        "Angular acceleration is $\\alpha = d\\omega/dt$ (rad s⁻²). For constant $\\alpha$, the equations look exactly like linear ones with $x \\to \\theta$, $v \\to \\omega$, $a \\to \\alpha$: $\\omega = \\omega_0 + \\alpha t$, $\\theta = \\omega_0 t + \\frac{1}{2}\\alpha t^2$, $\\omega^2 = \\omega_0^2 + 2\\alpha\\theta$.",
      ],
    },
    {
      type: "predict",
      messages: ["A motor wheel speeds up uniformly from 1200 rpm to 3120 rpm in 16 s."],
      question: {
        kind: "mcq",
        id: "angular-velocity.motor",
        question: "What is its angular acceleration?",
        options: [
          { text: "$4\\pi$ rad s⁻²", correct: true, feedback: "Yes. $\\omega_0 = 40\\pi$, $\\omega = 104\\pi$ rad/s. $\\alpha = 64\\pi/16 = 4\\pi$ rad s⁻²." },
          { text: "120 rad s⁻²", feedback: "That's (3120 − 1200)/16 in rpm per second. Convert rpm to rad/s: × 2π/60." },
          { text: "2 rev s⁻²", feedback: "Close in rev, but the change is 32 rev/s over 16 s = 2 rev s⁻² = $4\\pi$ rad s⁻²; give it in rad s⁻²." },
        ],
      },
      after: ["Revolutions in that time: $\\theta = \\omega_0 t + \\frac{1}{2}\\alpha t^2 = 640\\pi + 512\\pi = 1152\\pi$ rad = 576 revolutions."],
    },
    {
      type: "trap",
      messages: ["A disc rotates about its axis at a steady $\\omega$."],
      question: {
        kind: "mcq",
        id: "angular-velocity.axis",
        question: "What is the speed of a particle exactly on the axis?",
        options: [
          { text: "Zero", correct: true, feedback: "Yes. $v = \\omega r$ with $r = 0$. Points on the axis stay at rest." },
          { text: "$\\omega$", feedback: "$\\omega$ is an angular speed, in rad/s. The linear speed is $\\omega r$, and $r = 0$." },
        ],
      },
    },
    {
      type: "worked",
      problem: "A wheel starts from rest with a steady angular acceleration of 2 rad s⁻². After 5 s, find its angular speed, the angle it has turned, and the speed of a point 0.5 m from the axis.",
      steps: [
        "$\\omega = \\omega_0 + \\alpha t = 0 + 2 \\times 5 = 10$ rad s⁻¹.",
        "$\\theta = \\omega_0 t + \\tfrac12\\alpha t^2 = \\tfrac12 \\times 2 \\times 25 = 25$ rad, about 4 revolutions.",
        "$v = \\omega r = 10 \\times 0.5$.",
      ],
      answer: "10 rad s⁻¹; 25 rad; 5 m s⁻¹.",
    },
    {
      type: "explain-it",
      id: "angular-velocity.explain-same",
      prompt: "Why do all particles of a rigid body rotating about a fixed axis have the same angular velocity but different linear velocities?",
      modelAnswer:
        "In a rigid body the distances between particles don't change, so when the body turns, every particle's radius line turns through the same angle in the same time: the angular velocity $\\omega$ is the same for all. But each particle moves on a circle of its own radius $r$, so in that time it covers an arc $r\\theta$. Its linear speed $v = \\omega r$ therefore grows with distance from the axis, and is zero on the axis.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "1-mark",
          kind: "written",
          id: "angular-velocity.exam-relation",
          question: "Write the relation between linear velocity and angular velocity in vector form.",
          modelAnswer: "$\\vec v = \\vec\\omega\\times\\vec r$ (magnitude $v = \\omega r$ for a particle at distance $r$ from the axis).",
        },
        {
          format: "assertion-reason",
          kind: "mcq",
          id: "angular-velocity.exam-ar-analogy",
          question:
            "**Assertion (A):** The equations of rotational motion with constant $\\alpha$ have the same form as those of linear motion with constant $a$.\n**Reason (R):** $\\omega = d\\theta/dt$ and $\\alpha = d\\omega/dt$ are defined just like $v = dx/dt$ and $a = dv/dt$.",
          options: ar(0, ["Correct.", "R explains A: same definitions, same mathematics.", "R is true.", "A is true."]),
        },
        {
          format: "short-answer",
          kind: "written",
          id: "angular-velocity.exam-motor",
          question: "A motor wheel goes uniformly from 1200 rpm to 3120 rpm in 16 s. Find (a) its angular acceleration (b) the revolutions made.",
          modelAnswer:
            "(a) $\\omega_0 = 2\\pi \\times 1200/60 = 40\\pi$ rad/s; $\\omega = 104\\pi$ rad/s. $\\alpha = (104\\pi - 40\\pi)/16 = 4\\pi$ rad s⁻².\n(b) $\\theta = 40\\pi(16) + \\frac{1}{2}(4\\pi)(16)^2 = 1152\\pi$ rad $= 576$ revolutions.",
        },
        {
          format: "challenge",
          kind: "mcq",
          id: "angular-velocity.exam-stop",
          question: "A wheel at 10 rad/s slows uniformly to rest in 5 s. How many radians does it turn while stopping?",
          options: [
            { text: "25 rad", correct: true, feedback: "Yes. Average $\\omega$ = 5 rad/s for 5 s, or $\\omega_0^2 = 2|\\alpha|\\theta$ with $\\alpha = -2$ rad s⁻²." },
            { text: "50 rad", feedback: "That uses 10 rad/s for the whole time. It's slowing down: average is 5 rad/s." },
            { text: "2 rad", feedback: "That's the angular deceleration in rad s⁻²." },
            { text: "12.5 rad", feedback: "Average angular velocity is (10 + 0)/2 = 5 rad/s; times 5 s." },
          ],
        },
      ],
    },
    {
      type: "cheatsheet",
      definitions: [
        { term: "Angular displacement", meaning: "The angle through which a particle or body turns about the axis of rotation. Unit rad." },
        { term: "Angular velocity", meaning: "The rate of change of angular displacement, $\\omega = d\\theta/dt$; directed along the axis by the right-hand rule. Unit rad s⁻¹." },
        { term: "Angular acceleration", meaning: "The rate of change of angular velocity, $\\alpha = d\\omega/dt$. Unit rad s⁻²." },
      ],
      formulas: [
        { tex: "v = \\omega r,\\quad \\omega = \\frac{d\\theta}{dt},\\quad \\alpha = \\frac{d\\omega}{dt}", note: "Linear–angular relations.", units: "$\\omega$: rad s⁻¹; $\\alpha$: rad s⁻²" },
        { tex: "\\omega = \\omega_0 + \\alpha t,\\quad \\theta = \\omega_0 t + \\tfrac{1}{2}\\alpha t^2,\\quad \\omega^2 = \\omega_0^2 + 2\\alpha\\theta", note: "Constant angular acceleration." },
      ],
      points: [
        "Every point of a rigid body has the same $\\omega$; linear speed grows with distance from the axis.",
        "$\\vec\\omega$ points along the axis (right-hand rule).",
      ],
      mistakes: [
        "Don't forget to convert revolutions to radians.",
        "Don't say all points of a rotating body have the same linear speed; same $\\omega$, different $v$.",
      ],
      examTips: [
        "Convert rev to rad ($\\times 2\\pi$) and rpm to rad s⁻¹ ($\\times 2\\pi/60$).",
        "Number of revolutions = $\\theta/2\\pi$.",
      ],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "angular-velocity.p-v-omega",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "The linear speed $v$ of a point at distance $r$ from the axis of a body turning with angular speed $\\omega$ is",
      "options": [
        {
          "text": "$v = \\omega r^2$",
          "feedback": "It's proportional to $r$, not $r^2$."
        },
        {
          "text": "$v = \\omega/r$",
          "feedback": "Speed grows with distance from the axis."
        },
        {
          "text": "$v = \\omega r$",
          "correct": true,
          "feedback": "Points farther from the axis move faster."
        },
        {
          "text": "$v = r/\\omega$",
          "feedback": "Faster spinning means faster points."
        }
      ]
    },
    {
      "id": "angular-velocity.p-wheel-120",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "A wheel of radius 0.5 m turns at 120 revolutions per minute. Find its angular speed and the speed of a point on its rim.",
      "modelAnswer": "120 rpm is 2 revolutions per second, so the angular speed is $\\omega = 2\\pi \\times 2 = 4\\pi \\approx 12.6$ rad s⁻¹.\nThe speed of a point on the rim is $v = \\omega r = 12.6 \\times 0.5 \\approx 6.28$ m s⁻¹."
    },
    {
      "id": "angular-velocity.p-kinematics",
      "kind": "written",
      "marks": 3,
      "level": "easy",
      "question": "Write the three equations of rotational motion with constant angular acceleration. A wheel starts from rest with $\\alpha = 2$ rad s⁻². Find its angular speed and the angle turned after 5 s.",
      "modelAnswer": "The equations are $\\omega = \\omega_0 + \\alpha t$, $\\theta = \\omega_0t + \\tfrac12\\alpha t^2$ and $\\omega^2 = \\omega_0^2 + 2\\alpha\\theta$.\nAfter 5 s from rest, the angular speed is $\\omega = 2 \\times 5 = 10$ rad s⁻¹.\nThe angle turned is $\\theta = \\tfrac12 \\times 2 \\times 5^2 = 25$ rad."
    },
    {
      "id": "angular-velocity.p-wheel-stop",
      "kind": "written",
      "marks": 5,
      "level": "average",
      "question": "A wheel of radius 0.4 m turning at 600 rpm is brought to rest uniformly in 20 s. Find (a) its initial angular speed, (b) the angular acceleration, (c) the number of revolutions before it stops, (d) the initial speed of a point on the rim, (e) its angular speed after 10 s.",
      "modelAnswer": "(a) 600 rpm is 10 revolutions per second, so the initial angular speed is $\\omega_0 = 20\\pi \\approx 62.8$ rad s⁻¹.\n(b) The angular acceleration is $\\alpha = (0 - 62.8)/20 \\approx -3.14$ rad s⁻².\n(c) The average rate is 5 revolutions per second for 20 s, so it makes 100 revolutions before stopping.\n(d) The initial speed of a point on the rim is $v = \\omega_0 r = 62.8 \\times 0.4 \\approx 25.1$ m s⁻¹.\n(e) After 10 s, the angular speed is $\\omega = 62.8 - 3.14 \\times 10 \\approx 31.4$ rad s⁻¹, half the starting value."
    },
    {
      "id": "angular-velocity.p-ar-same-omega",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "**Assertion (A):** All points of a rigid body rotating about a fixed axis have the same angular velocity.\n**Reason (R):** All points of a rigid body rotating about a fixed axis have the same linear speed.",
      "options": [
        {
          "text": "Both A and R are true, and R is the correct explanation of A.",
          "feedback": "R is false."
        },
        {
          "text": "Both A and R are true, but R is not the correct explanation of A.",
          "feedback": "R is false: $v = \\omega r$ grows with $r$."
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
      "id": "angular-velocity.p-case-wheel",
      "kind": "case",
      "marks": 4,
      "level": "easy",
      "passage": "A wheel of radius 0.5 m starts from rest and speeds up with a constant angular acceleration of 2 rad s⁻² for 5 s.",
      "parts": [
        {
          "kind": "mcq",
          "id": "angular-velocity.p-case-wheel-1",
          "question": "Its angular speed after 5 s is",
          "options": [
            {
              "text": "5 rad s⁻¹",
              "feedback": "Multiply by 2."
            },
            {
              "text": "2 rad s⁻¹",
              "feedback": "That's $\\alpha$."
            },
            {
              "text": "25 rad s⁻¹",
              "feedback": "That's the angle turned."
            },
            {
              "text": "10 rad s⁻¹",
              "correct": true,
              "feedback": "$\\alpha t = 2 \\times 5$."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "angular-velocity.p-case-wheel-2",
          "question": "The angle it turns through in 5 s is",
          "options": [
            {
              "text": "50 rad",
              "feedback": "Don't forget the $\\tfrac12$."
            },
            {
              "text": "10 rad",
              "feedback": "Use $\\tfrac12\\alpha t^2$."
            },
            {
              "text": "5 rad",
              "feedback": "$t^2 = 25$."
            },
            {
              "text": "25 rad",
              "correct": true,
              "feedback": "$\\tfrac12 \\times 2 \\times 25$."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "angular-velocity.p-case-wheel-3",
          "question": "The linear speed of a point on its rim after 5 s is",
          "options": [
            {
              "text": "20 m s⁻¹",
              "feedback": "Multiply, don't divide."
            },
            {
              "text": "10 m s⁻¹",
              "feedback": "Multiply by the radius."
            },
            {
              "text": "2.5 m s⁻¹",
              "feedback": "10 × 0.5 = 5."
            },
            {
              "text": "5 m s⁻¹",
              "correct": true,
              "feedback": "$\\omega r = 10 \\times 0.5$."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "angular-velocity.p-case-wheel-4",
          "question": "A point halfway between the axle and the rim has",
          "options": [
            {
              "text": "half the angular speed",
              "feedback": "All points share the same $\\omega$."
            },
            {
              "text": "double the linear speed",
              "feedback": "Smaller $r$, smaller $v$."
            },
            {
              "text": "the same angular speed but half the linear speed",
              "correct": true,
              "feedback": "$\\omega$ is shared; $v = \\omega r$."
            },
            {
              "text": "the same linear speed",
              "feedback": "$v$ depends on $r$."
            }
          ]
        }
      ]
    },
  ],
  // practice-bank:end
};
