import type { Topic } from "../../schema";
import { ar } from "../shared";

export const shmVelocity: Topic = {
  id: "shm-velocity",
  title: "Velocity and acceleration in SHM",
  summary: "On a swing you feel lightest at the top and fastest at the bottom. SHM's velocity and acceleration are always out of step.",
  minutes: 12,
  screens: [
    {
      type: "hook",
      messages: ["A mass on a spring is at the very end of its swing, momentarily at rest."],
      question: {
        kind: "mcq",
        id: "shm-velocity.extreme",
        question: "What is its acceleration there?",
        options: [
          {
            text: "Maximum, pointing back towards the middle",
            correct: true,
            feedback: "Yes. Velocity is zero, but the spring is stretched most, so the restoring force (and acceleration) is largest.",
          },
          { text: "Zero, since it's at rest", feedback: "At rest only for an instant. The spring is pulling hardest right then." },
          { text: "Maximum, pointing outward", feedback: "The spring pulls it back towards the equilibrium position." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "Think of a swing. At each end you stop for an instant; at the bottom you're fastest. Velocity is zero where displacement is largest.",
        "Acceleration does the opposite. At the ends the pull back is strongest; at the middle nothing pulls you either way, so acceleration is zero there.",
      ],
    },
    {
      type: "name-it",
      term: "Velocity and acceleration in SHM",
      statement:
        "Differentiate $x = A\\cos(\\omega t + \\phi)$. Velocity is greatest ($\\omega A$) at the mean position and zero at the extremes; acceleration is greatest ($\\omega^2 A$) at the extremes and zero at the mean position. Acceleration is always proportional to displacement and opposite to it.",
      formula: "v = -\\omega A\\sin(\\omega t + \\phi), \\qquad a = -\\omega^2 x",
    },
    {
      type: "derivation",
      title: "Velocity and acceleration from $x = A\\cos(\\omega t + \\phi)$",
      steps: [
        "Velocity is the rate of change of displacement: $v = \\frac{dx}{dt} = -\\omega A\\sin(\\omega t + \\phi)$.",
        "Acceleration is the rate of change of velocity: $a = \\frac{dv}{dt} = -\\omega^2 A\\cos(\\omega t + \\phi)$.",
        "The bracket $A\\cos(\\omega t + \\phi)$ is $x$ itself, so $a = -\\omega^2 x$.",
        "For speed at a position: $\\sin^2 = 1 - \\cos^2 = 1 - x^2/A^2$. Substitute into $v$: $v = \\pm\\omega\\sqrt{A^2 - x^2}$.",
      ],
      result: "\\begin{gathered}v = \\pm\\omega\\sqrt{A^2 - x^2} \\\\ a = -\\omega^2 x\\end{gathered}",
    },
    {
      type: "predict",
      messages: ["A particle moves as $x = 0.05\\cos(10t)$ m."],
      question: {
        kind: "mcq",
        id: "shm-velocity.max",
        question: "What are its maximum speed and maximum acceleration?",
        options: [
          { text: "0.5 m/s and 5 m/s²", correct: true, feedback: "Yes. $\\omega A = 10 \\times 0.05$; $\\omega^2 A = 100 \\times 0.05$." },
          { text: "0.05 m/s and 0.5 m/s²", feedback: "Multiply by $\\omega$ once for speed, twice for acceleration." },
          { text: "5 m/s and 0.5 m/s²", feedback: "Speed $\\omega A = 0.5$; acceleration $\\omega^2 A = 5$." },
        ],
      },
    },
    {
      type: "worked",
      problem: "For the same particle, $x = 0.05\\cos(10t)$ m, find the speed and acceleration when $x = 0.03$ m.",
      steps: [
        "Read off $A = 0.05$ m and $\\omega = 10$ rad s⁻¹. We know the position, not the time, so use $v = \\omega\\sqrt{A^2 - x^2}$.",
        "$v = 10\\sqrt{0.0025 - 0.0009}$ $= 10\\sqrt{0.0016}$ $= 10 \\times 0.04$.",
        "$a = -\\omega^2 x$ $= -100 \\times 0.03$. The minus sign means it points towards the centre.",
      ],
      answer: "Speed 0.4 m s⁻¹; acceleration 3 m s⁻² towards the mean position.",
    },
    {
      type: "trap",
      messages: ["Halfway between the centre and the end, at $x = A/2$."],
      question: {
        kind: "mcq",
        id: "shm-velocity.half",
        question: "What fraction of its maximum speed does the particle have?",
        options: [
          { text: "About 87%", correct: true, feedback: "Yes. $v = \\omega\\sqrt{A^2 - A^2/4} = \\frac{\\sqrt 3}{2}\\omega A$. It's still moving fast halfway out." },
          { text: "50%", feedback: "Speed isn't linear in $x$: $v = \\omega\\sqrt{A^2 - x^2}$." },
          { text: "25%", feedback: "Work out $\\sqrt{A^2 - (A/2)^2} = (\\sqrt3/2)A$." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "Sketch the three graphs one above another. $x$ is a cosine; $v$ is the same wave shifted a quarter-cycle earlier; $a$ is $x$ turned upside down.",
        "So velocity leads displacement by $\\pi/2$, and acceleration is $\\pi$ out of phase with displacement. Exams often ask for exactly these phase differences.",
      ],
    },
    {
      type: "explain-it",
      id: "shm-velocity.explain-phase",
      prompt: "Describe the phase relationships between displacement, velocity and acceleration in SHM.",
      modelAnswer:
        "With $x = A\\cos(\\omega t + \\phi)$, velocity $v = -\\omega A\\sin(\\omega t + \\phi) = \\omega A\\cos(\\omega t + \\phi + \\pi/2)$ leads displacement by $\\pi/2$. Acceleration $a = -\\omega^2 A\\cos(\\omega t + \\phi)$ is $\\pi$ out of phase with displacement (and $\\pi/2$ ahead of velocity). So when displacement is maximum, velocity is zero and acceleration is maximum in the opposite direction.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "1-mark",
          kind: "written",
          id: "shm-velocity.exam-where",
          question: "At what position in SHM is (a) velocity maximum, (b) acceleration maximum?",
          modelAnswer: "(a) At the mean position. (b) At the extreme positions.",
        },
        {
          format: "assertion-reason",
          kind: "mcq",
          id: "shm-velocity.exam-ar-sign",
          question:
            "**Assertion (A):** In SHM, acceleration is always directed towards the mean position.\n**Reason (R):** In SHM, $a = -\\omega^2 x$.",
          options: ar(0, [
            "Correct. The minus sign means $a$ is always opposite to $x$, i.e. towards the centre.",
            "R gives exactly that direction, so it does explain A.",
            "R is true.",
            "A is true.",
          ]),
        },
        {
          format: "short-answer",
          kind: "written",
          id: "shm-velocity.exam-calc",
          question: "A body moves as $x = 5\\cos(2\\pi t + \\pi/4)$ m. Find its displacement, speed and acceleration at $t = 1.5$ s.",
          modelAnswer:
            "Phase $= 3\\pi + \\pi/4$.\n$x = 5\\cos(3\\pi + \\pi/4) = -5(0.707) \\approx -3.5$ m.\n$v = -10\\pi\\sin(3\\pi + \\pi/4) = 10\\pi(0.707) \\approx 22$ m s⁻¹ (speed).\n$a = -\\omega^2 x = -4\\pi^2(-3.5) \\approx 140$ m s⁻².",
        },
        {
          format: "challenge",
          kind: "mcq",
          id: "shm-velocity.exam-two-points",
          question: "In an SHM, the speeds at $x = 3$ cm and $x = 4$ cm are 8 cm/s and 6 cm/s. What is the amplitude?",
          options: [
            { text: "5 cm", correct: true, feedback: "Yes. $64 = \\omega^2(A^2 - 9)$, $36 = \\omega^2(A^2 - 16)$; dividing gives $A^2 = 25$." },
            { text: "7 cm", feedback: "Use $v^2 = \\omega^2(A^2 - x^2)$ at both points and divide to cancel $\\omega$." },
            { text: "3.5 cm", feedback: "The amplitude must exceed both 3 and 4 cm." },
            { text: "4 cm", feedback: "At $x = 4$ cm it's still moving, so $A > 4$ cm." },
          ],
        },
      ],
    },
    {
      type: "cheatsheet",
      definitions: [
        { term: "Velocity in SHM", meaning: "The rate of change of displacement, $v = -\\omega A\\sin(\\omega t + \\phi)$; maximum ($\\omega A$) at the mean position, zero at the extremes." },
        { term: "Acceleration in SHM", meaning: "$a = -\\omega^2 x$: proportional to the displacement and always directed towards the mean position." },
      ],
      formulas: [
        { tex: "v = -\\omega A\\sin(\\omega t + \\phi),\\quad |v| = \\omega\\sqrt{A^2 - x^2}", note: "Velocity.", units: "m s⁻¹" },
        { tex: "a = -\\omega^2 x", note: "Acceleration.", units: "m s⁻²" },
      ],
      points: [
        "$v_{max} = \\omega A$ at the mean position; $a_{max} = \\omega^2 A$ at the extremes.",
        "Velocity leads displacement by $\\pi/2$; acceleration is opposite to displacement.",
        "At $x = A/2$, speed is $\\frac{\\sqrt 3}{2}v_{max}$.",
      ],
      mistakes: [
        "Don't put maximum speed at the extremes; it's at the centre.",
        "Don't think acceleration is zero at the extremes; it's maximum there.",
      ],
      examTips: [
        "Two speeds at two positions: divide $v^2 = \\omega^2(A^2 - x^2)$ equations.",
        "Keep signs in velocity and acceleration.",
      ],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "shm-velocity.p-max-speed",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "In simple harmonic motion, the speed of the particle is greatest",
      "options": [
        {
          "text": "at the extreme positions",
          "feedback": "The particle is momentarily at rest at the extremes."
        },
        {
          "text": "at the mean position",
          "correct": true,
          "feedback": "All the energy is kinetic there."
        },
        {
          "text": "halfway between the mean and an extreme",
          "feedback": "Speed keeps rising all the way to the mean position."
        },
        {
          "text": "everywhere the same",
          "feedback": "The speed changes throughout the motion."
        }
      ]
    },
    {
      "id": "shm-velocity.p-phase-a-x",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "In SHM, the phase difference between displacement and acceleration is",
      "options": [
        {
          "text": "$2\\pi$",
          "feedback": "That's the same as zero."
        },
        {
          "text": "0",
          "feedback": "Acceleration points towards the mean position."
        },
        {
          "text": "$\\pi$",
          "correct": true,
          "feedback": "$a = -\\omega^2x$: always opposite."
        },
        {
          "text": "$\\pi/2$",
          "feedback": "That's between displacement and velocity."
        }
      ]
    },
    {
      "id": "shm-velocity.p-vmax-amax",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "A particle performs SHM with amplitude 0.05 m and angular frequency 10 rad s⁻¹. Find its greatest speed and greatest acceleration.",
      "modelAnswer": "The greatest speed, at the mean position, is $v_{max} = \\omega A = 10 \\times 0.05 = 0.5$ m s⁻¹.\nThe greatest acceleration, at the extremes, is $a_{max} = \\omega^2A = 100 \\times 0.05 = 5$ m s⁻²."
    },
    {
      "id": "shm-velocity.p-v-of-x",
      "kind": "written",
      "marks": 3,
      "level": "average",
      "question": "Starting from $x = A\\cos\\omega t$, show that the speed of a particle in SHM at displacement $x$ is $v = \\omega\\sqrt{A^2 - x^2}$.",
      "modelAnswer": "Differentiating the displacement gives the velocity $v = dx/dt = -A\\omega\\sin\\omega t$.\nUsing $\\sin^2\\omega t = 1 - \\cos^2\\omega t = 1 - x^2/A^2$, the speed is $|v| = A\\omega\\sqrt{1 - x^2/A^2}$.\nSo $v = \\omega\\sqrt{A^2 - x^2}$, which is greatest at $x = 0$ and zero at $x = \\pm A$."
    },
    {
      "id": "shm-velocity.p-v-a-full",
      "kind": "written",
      "marks": 5,
      "level": "average",
      "question": "For $x = A\\cos(\\omega t + \\phi)$: (a) derive the velocity and acceleration as functions of time, (b) give their greatest values and where they occur, (c) state the phase relations between displacement, velocity and acceleration.",
      "modelAnswer": "(a) Differentiating the displacement gives the velocity $v = -A\\omega\\sin(\\omega t + \\phi)$.\nDifferentiating again gives the acceleration $a = -A\\omega^2\\cos(\\omega t + \\phi) = -\\omega^2x$.\n(b) The greatest speed is $\\omega A$, at the mean position, where the acceleration is zero.\nThe greatest acceleration is $\\omega^2A$, at the extreme positions, where the velocity is zero.\n(c) The velocity leads the displacement by $\\pi/2$, and the acceleration is opposite in phase (by $\\pi$) to the displacement."
    },
    {
      "id": "shm-velocity.p-two-points",
      "kind": "written",
      "marks": 5,
      "level": "difficult",
      "question": "A particle in SHM has a speed of 8 cm s⁻¹ when it is 3 cm from the mean position, and 6 cm s⁻¹ when it is 4 cm from it. Find (a) the angular frequency, (b) the amplitude, (c) the period, (d) the greatest speed and acceleration.",
      "modelAnswer": "In SHM $v^2 = \\omega^2(A^2 - x^2)$, so $64 = \\omega^2(A^2 - 9)$ and $36 = \\omega^2(A^2 - 16)$.\n(a) Subtracting the second equation from the first gives $28 = 7\\omega^2$, so the angular frequency is $\\omega = 2$ rad s⁻¹.\n(b) Then $A^2 - 9 = 64/4 = 16$, so the amplitude is $A = 5$ cm.\n(c) The period is $T = 2\\pi/\\omega = \\pi \\approx 3.14$ s.\n(d) The greatest speed is $\\omega A = 10$ cm s⁻¹, and the greatest acceleration is $\\omega^2A = 20$ cm s⁻²."
    },
    {
      "id": "shm-velocity.p-ar-max-speed",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "**Assertion (A):** In SHM, the speed is greatest at the mean position.\n**Reason (R):** At the mean position all the energy is kinetic.",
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
    {
      "id": "shm-velocity.p-case-cos",
      "kind": "case",
      "marks": 4,
      "level": "average",
      "passage": "A particle moves with $x = 0.1\\cos(10t)$, where $x$ is in metres and $t$ in seconds.",
      "parts": [
        {
          "kind": "mcq",
          "id": "shm-velocity.p-case-cos-1",
          "question": "Its greatest speed is",
          "options": [
            {
              "text": "10 m s⁻¹",
              "feedback": "Use A = 0.1."
            },
            {
              "text": "100 m s⁻¹",
              "feedback": "10 × 0.1 = 1."
            },
            {
              "text": "0.1 m s⁻¹",
              "feedback": "Multiply by ω."
            },
            {
              "text": "1 m s⁻¹",
              "correct": true,
              "feedback": "ωA = 10 × 0.1."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "shm-velocity.p-case-cos-2",
          "question": "Its greatest acceleration is",
          "options": [
            {
              "text": "100 m s⁻²",
              "feedback": "100 × 0.1 = 10."
            },
            {
              "text": "0.1 m s⁻²",
              "feedback": "ω²A = 10."
            },
            {
              "text": "10 m s⁻²",
              "correct": true,
              "feedback": "ω²A."
            },
            {
              "text": "1 m s⁻²",
              "feedback": "Use ω²."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "shm-velocity.p-case-cos-3",
          "question": "Its speed at $x = 0.06$ m is",
          "options": [
            {
              "text": "0.8 m s⁻¹",
              "correct": true,
              "feedback": "$10\\sqrt{0.01 - 0.0036}$."
            },
            {
              "text": "1 m s⁻¹",
              "feedback": "That's at the mean position."
            },
            {
              "text": "0.6 m s⁻¹",
              "feedback": "Use $\\omega\\sqrt{A^2 - x^2}$."
            },
            {
              "text": "0.4 m s⁻¹",
              "feedback": "√0.0064 = 0.08."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "shm-velocity.p-case-cos-4",
          "question": "Its acceleration at $x = 0.06$ m is",
          "options": [
            {
              "text": "−10 m s⁻²",
              "feedback": "That's at the extreme."
            },
            {
              "text": "+6 m s⁻²",
              "feedback": "It points towards the mean position."
            },
            {
              "text": "−6 m s⁻²",
              "correct": true,
              "feedback": "−ω²x."
            },
            {
              "text": "0",
              "feedback": "Only at x = 0."
            }
          ]
        }
      ]
    },
  ],
  // practice-bank:end
};
