import type { Topic } from "../../schema";
import { ar } from "../shared";

export const shmCircle: Topic = {
  id: "shm-circle",
  title: "SHM as a shadow of circular motion",
  summary: "Shine a light on a ball going round in a circle. Its shadow on the wall moves in perfect SHM.",
  minutes: 11,
  screens: [
    {
      type: "hook",
      messages: ["A ball on a turntable goes round at a steady speed. A lamp casts its shadow on the wall beside it."],
      question: {
        kind: "mcq",
        id: "shm-circle.shadow",
        question: "How does the shadow move?",
        options: [
          {
            text: "Back and forth, fastest in the middle and momentarily stopping at the ends",
            correct: true,
            feedback: "Yes. That's exactly simple harmonic motion: the projection of uniform circular motion onto a diameter.",
          },
          { text: "Back and forth at a steady speed", feedback: "The ball moves steadily, but its shadow slows near the ends where the ball's motion is mostly towards or away from the wall." },
          { text: "In a circle", feedback: "A shadow on a wall flattens the circle into a straight line." },
        ],
      },
      after: [
        "Here's why. Near the ends of the shadow's path, the ball is moving almost straight towards or away from the wall, so the shadow hardly moves. Through the middle, the ball moves straight across, so the shadow races.",
      ],
    },
    {
      type: "chat",
      messages: [
        "Let the ball move round a circle of radius $A$ at angular speed $\\omega$. At time $t$ its radius makes an angle $\\omega t + \\phi$ with the x-axis.",
        "Its x-coordinate is then $A\\cos(\\omega t + \\phi)$: exactly the SHM equation. The circle's radius is the amplitude, and its angular speed is the angular frequency.",
      ],
    },
    {
      type: "name-it",
      term: "Reference circle",
      statement: "Simple harmonic motion is the projection, on a diameter, of uniform circular motion. The radius of the circle is the amplitude $A$, the particle's angular speed is the angular frequency $\\omega$, and its starting angle is the phase constant $\\phi$.",
      formula: "x(t) = A\\cos(\\omega t + \\phi)",
    },
    {
      type: "visual",
      visual: "shm-circle",
      caption: "Turn the reference particle round the circle. Its shadow on the vertical diameter traces SHM, plotted against time on the right.",
    },
    {
      type: "predict",
      messages: ["The reference particle goes round the circle once in 2.0 s."],
      question: {
        kind: "mcq",
        id: "shm-circle.period",
        question: "What is the period of the shadow's SHM?",
        options: [
          { text: "2.0 s", correct: true, feedback: "Yes. One revolution of the particle is one full oscillation of the shadow." },
          { text: "1.0 s", feedback: "In one revolution the shadow goes from one end to the other and back: one full oscillation, 2.0 s." },
          { text: "4.0 s", feedback: "The shadow completes one oscillation per revolution." },
        ],
      },
    },
    {
      type: "trap",
      question: {
        kind: "mcq",
        id: "shm-circle.speed",
        question: "The reference particle moves at constant speed $v = \\omega A$. What is the shadow's greatest speed?",
        options: [
          { text: "$\\omega A$, at the centre", correct: true, feedback: "Yes. At the centre the particle's velocity is parallel to the diameter, so the shadow gets all of it." },
          { text: "$\\omega A$, at the ends", feedback: "At the ends the particle moves perpendicular to the diameter, so the shadow momentarily stops." },
          { text: "Less than $\\omega A$ everywhere", feedback: "At the centre the whole velocity is along the diameter: the shadow matches it." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "The circle gives velocity too. The ball's velocity $\\omega A$ is along the tangent; its component along the diameter is $-\\omega A\\sin(\\omega t + \\phi)$. That's the shadow's velocity.",
        "And acceleration. The ball's centripetal acceleration $\\omega^2 A$ points to the centre; its component along the diameter is $-\\omega^2 A\\cos(\\omega t + \\phi) = -\\omega^2 x$.",
        "So one picture, a ball going round a circle, gives you all three SHM equations without any calculus.",
      ],
    },
    {
      type: "worked",
      problem: "A particle goes round a circle of radius 0.20 m at 30 revolutions per minute. Find the amplitude, period and maximum speed of its shadow on a diameter.",
      steps: [
        "The circle's radius is the amplitude: $A = 0.20$ m.",
        "30 rev per minute is 0.5 rev per second, so one revolution takes $T = 2$ s.",
        "$\\omega = 2\\pi/T = \\pi$ rad s⁻¹. The shadow's top speed equals the particle's speed: $v_{max} = \\omega A = 0.20\\pi$.",
      ],
      answer: "$A = 0.20$ m, $T = 2$ s, $v_{max} \\approx 0.63$ m s⁻¹.",
    },
    {
      type: "explain-it",
      id: "shm-circle.explain-acc",
      prompt: "Use the reference circle to explain why acceleration in SHM is $-\\omega^2 x$.",
      modelAnswer:
        "The reference particle moves uniformly in a circle, so its only acceleration is centripetal: $\\omega^2 A$, pointing towards the centre. Its component along the diameter is $\\omega^2 A\\cos(\\omega t + \\phi)$ directed back towards the centre, i.e. $-\\omega^2 x$. The shadow's acceleration is this component, so in SHM $a = -\\omega^2 x$: proportional to displacement and always towards the mean position.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "1-mark",
          kind: "written",
          id: "shm-circle.exam-reference",
          question: "What is the reference circle in SHM?",
          modelAnswer: "A circle of radius equal to the amplitude, round which a particle moves uniformly at angular speed $\\omega$; its projection on a diameter performs the SHM.",
        },
        {
          format: "assertion-reason",
          kind: "mcq",
          id: "shm-circle.exam-ar-projection",
          question:
            "**Assertion (A):** The projection of uniform circular motion on a diameter is simple harmonic.\n**Reason (R):** The x-coordinate of a particle in uniform circular motion is $A\\cos(\\omega t + \\phi)$.",
          options: ar(0, [
            "Correct. That's the SHM equation.",
            "R shows the projection follows the SHM equation, so it does explain A.",
            "R is true.",
            "A is true.",
          ]),
        },
        {
          format: "short-answer",
          kind: "written",
          id: "shm-circle.exam-describe",
          question: "A particle goes anticlockwise round a circle of radius 3 cm once every 2 s, starting on the positive x-axis at $t = 0$. Write the SHM of its projection on the x-axis.",
          modelAnswer: "$A = 3$ cm, $\\omega = 2\\pi/2 = \\pi$ rad s⁻¹, starting at $+A$ so $\\phi = 0$:\n$x = 3\\cos(\\pi t)$ cm.",
        },
        {
          format: "challenge",
          kind: "mcq",
          id: "shm-circle.exam-y",
          question: "For the same particle (anticlockwise, starting on the positive x-axis), what is the projection on the y-axis?",
          options: [
            { text: "$y = 3\\sin(\\pi t)$ cm", correct: true, feedback: "Yes. It starts at 0 and moves towards $+y$: a sine, a quarter-cycle behind the x-motion." },
            { text: "$y = 3\\cos(\\pi t)$ cm", feedback: "At $t = 0$ the particle is on the x-axis, so $y = 0$." },
            { text: "$y = -3\\sin(\\pi t)$ cm", feedback: "Anticlockwise from the +x-axis means it moves up first: $+\\sin$." },
            { text: "$y = 0$", feedback: "It moves round the circle, so its y-coordinate varies too." },
          ],
        },
      ],
    },
    {
      type: "cheatsheet",
      definitions: [
        { term: "Reference circle", meaning: "The circle of radius $A$ on which a particle moves uniformly with angular speed $\\omega$; the projection of its motion on any diameter is SHM." },
        { term: "Reference particle", meaning: "The particle in uniform circular motion whose projection on a diameter performs the SHM." },
      ],
      points: [
        "SHM is the projection of uniform circular motion on a diameter.",
        "Circle radius = amplitude; angular speed = $\\omega$; one revolution = one period.",
        "Projection on x gives $A\\cos(\\omega t + \\phi)$; on y gives $A\\sin(\\omega t + \\phi)$.",
        "Centripetal acceleration's component gives $a = -\\omega^2 x$.",
      ],
      mistakes: [
        "Don't think the shadow moves at constant speed.",
        "Don't confuse one revolution with half an oscillation.",
      ],
      examTips: [
        "Draw the reference circle to find the phase at $t = 0$.",
        "Anticlockwise motion is the usual convention.",
      ],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "shm-circle.p-projection",
      "kind": "written",
      "marks": 2,
      "level": "difficult",
      "question": "Show that the projection of uniform circular motion on a diameter is simple harmonic motion.",
      "modelAnswer": "A particle moving round a circle of radius $A$ with angular speed $\\omega$ is at angle $\\omega t + \\phi$ at time $t$, so its projection on the x-axis is $x = A\\cos(\\omega t + \\phi)$.\nThe component of its centripetal acceleration $\\omega^2A$ along the x-axis is $-\\omega^2A\\cos(\\omega t + \\phi) = -\\omega^2x$, which is the defining condition for SHM."
    },
    {
      "id": "shm-circle.p-reference-full",
      "kind": "written",
      "marks": 5,
      "level": "average",
      "question": "(a) What is a reference circle? (b) Use it to derive the displacement, velocity and acceleration of SHM. (c) What does the phase constant mean on the circle?",
      "modelAnswer": "(a) The reference circle has a radius equal to the amplitude $A$, and a reference particle goes round it uniformly with angular speed $\\omega$; the projection of this particle on a diameter performs SHM.\n(b) At time $t$ the reference particle is at angle $\\omega t + \\phi$, so its projection on the x-axis is $x = A\\cos(\\omega t + \\phi)$.\nThe particle's speed is $\\omega A$ along the tangent, and its x-component gives $v = -\\omega A\\sin(\\omega t + \\phi)$.\nIts centripetal acceleration $\\omega^2A$ towards the centre has an x-component $a = -\\omega^2A\\cos(\\omega t + \\phi) = -\\omega^2x$.\n(c) The phase constant $\\phi$ is the angle of the reference particle at $t = 0$, which fixes where on the diameter the motion starts."
    },
    {
      "id": "shm-circle.p-ar-projection",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "**Assertion (A):** The projection of uniform circular motion on a diameter is SHM.\n**Reason (R):** The component of the centripetal acceleration along the diameter is $-\\omega^2x$.",
      "options": [
        {
          "text": "Both A and R are true, and R is the correct explanation of A.",
          "correct": true,
          "feedback": "Correct."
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
  ],
  // practice-bank:end
};
