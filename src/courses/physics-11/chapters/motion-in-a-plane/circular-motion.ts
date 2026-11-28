import type { Topic } from "../../schema";
import { ar } from "../shared";

export const circularMotion: Topic = {
  id: "circular-motion",
  title: "Uniform circular motion",
  summary: "An auto goes round a roundabout at a steady 20 km/h. Its speedometer never moves, yet it's accelerating.",
  minutes: 13,
  screens: [
    {
      type: "hook",
      messages: ["An autorickshaw circles a roundabout. The speedometer stays fixed at 20 km/h the whole way round."],
      question: {
        kind: "mcq",
        id: "circular-motion.accelerating",
        question: "Is the auto accelerating?",
        options: [
          {
            text: "Yes, because the direction of its velocity keeps changing",
            correct: true,
            feedback: "Yes. Velocity is a vector. A change of direction is a change in velocity, and that's acceleration.",
          },
          { text: "No, its speed is constant", feedback: "Constant speed, but not constant velocity: the direction changes every moment. That needs acceleration." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "Velocity is always along the tangent, so it's perpendicular to the radius. As the auto goes round, the velocity arrow turns with it.",
        "Look at the change in velocity $\\Delta\\vec v$ over a tiny time. It always points **towards the centre** of the circle.",
      ],
    },
    {
      type: "visual",
      visual: "circular-motion",
      caption: "Move the object round the circle. Velocity stays along the tangent; acceleration always points to the centre.",
    },
    {
      type: "name-it",
      term: "Centripetal acceleration",
      statement:
        "For motion in a circle of radius $R$ at constant speed $v$, the acceleration has magnitude $v^2/R$ and always points **towards the centre** (\"centripetal\" means centre-seeking). With angular speed $\\omega$ ($v = \\omega R$), period $T$ and frequency $\\nu$:",
      formula: "a_c = \\frac{v^2}{R} = \\omega^2 R = 4\\pi^2\\nu^2 R, \\qquad \\omega = \\frac{2\\pi}{T} = 2\\pi\\nu",
    },
    {
      type: "derivation",
      title: "$v = r\\omega$ and centripetal acceleration $v^2/r$",
      steps: [
        "In time $\\Delta t$ the radius turns through $\\Delta\\theta$, and the particle moves along an arc $\\Delta s = r\\,\\Delta\\theta$ (angle = arc ÷ radius).",
        "Divide by $\\Delta t$ and let $\\Delta t \\to 0$: $v = r\\omega$.",
        "The velocity vectors at the two points both have length $v$ and also turn through $\\Delta\\theta$. So the triangle of velocities is similar to the triangle of position vectors: $\\frac{|\\Delta\\vec v|}{v} = \\frac{|\\Delta\\vec r|}{r}$.",
        "Divide by $\\Delta t$ and let $\\Delta t \\to 0$: $a = \\frac{v}{r}\\times v = \\frac{v^2}{r}$, pointing towards the centre. With $v = r\\omega$, $a = \\omega^2 r$.",
      ],
      result: "\\begin{gathered}v = r\\omega \\\\ a_c = \\frac{v^2}{r} = \\omega^2 r\\end{gathered}",
    },
    {
      type: "trap",
      question: {
        kind: "mcq",
        id: "circular-motion.constant-vector",
        question: "In uniform circular motion, is the centripetal acceleration a constant vector?",
        options: [
          {
            text: "No: its magnitude is constant, but its direction keeps changing",
            correct: true,
            feedback: "Yes. It always points to the centre, and \"towards the centre\" is a different direction at every point on the circle.",
          },
          { text: "Yes, because $v^2/R$ is constant", feedback: "Only its magnitude is constant. A vector is constant only if its direction is constant too." },
        ],
      },
    },
    {
      type: "predict",
      messages: ["An insect in a circular groove of radius 12 cm goes round steadily, making 7 revolutions in 100 s."],
      question: {
        kind: "mcq",
        id: "circular-motion.insect",
        question: "What is its angular speed?",
        options: [
          { text: "About 0.44 rad/s", correct: true, feedback: "Yes. $\\omega = 2\\pi \\times 7/100 \\approx 0.44$ rad/s. Then $v = \\omega R \\approx 5.3$ cm/s and $a = \\omega^2 R \\approx 2.3$ cm s⁻²." },
          { text: "0.07 rad/s", feedback: "That's revolutions per second. Each revolution is $2\\pi$ radians." },
          { text: "About 5.3 rad/s", feedback: "That's the linear speed in cm/s ($v = \\omega R$). Angular speed is $2\\pi\\nu$." },
        ],
      },
    },
    {
      type: "predict",
      messages: ["A jet makes a horizontal loop of radius 1.00 km at a steady 900 km/h (250 m/s)."],
      question: {
        kind: "mcq",
        id: "circular-motion.jet",
        question: "How does its centripetal acceleration compare with $g$?",
        options: [
          { text: "About 6.4 $g$", correct: true, feedback: "Yes. $a = 250^2/1000 = 62.5$ m s⁻², and $62.5/9.8 \\approx 6.4$. The pilot feels that." },
          { text: "About 0.9 $g$", feedback: "Convert 900 km/h to 250 m/s and 1.00 km to 1000 m first." },
          { text: "About 62.5 $g$", feedback: "62.5 is the acceleration in m s⁻². Divide by 9.8 m s⁻² to compare with $g$." },
        ],
      },
    },
    {
      type: "worked",
      problem: "A stone tied to an 80 cm string is whirled in a horizontal circle at a steady speed, making 14 revolutions in 25 s. Find its acceleration.",
      steps: [
        "Frequency $\\nu = 14/25 = 0.56$ revolutions per second.",
        "$\\omega = 2\\pi\\nu = 2 \\times 3.14 \\times 0.56$ $\\approx 3.52$ rad s⁻¹.",
        "$a_c = \\omega^2 R = (3.52)^2 \\times 0.80$ $\\approx 9.9$ m s⁻², directed along the string towards the centre.",
      ],
      answer: "About 9.9 m s⁻² towards the centre, almost exactly $g$.",
    },
    {
      type: "explain-it",
      id: "circular-motion.explain-accelerated",
      prompt: "Explain why uniform circular motion is accelerated motion even though the speed is constant. Where does the acceleration point?",
      modelAnswer:
        "Velocity is a vector with both magnitude and direction. In circular motion the velocity is always along the tangent, so its direction changes continuously as the object goes round, even though its magnitude (speed) stays the same. A changing velocity means acceleration. The change in velocity, and so the acceleration, points towards the centre of the circle, with magnitude $v^2/R$.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "1-mark",
          kind: "written",
          id: "circular-motion.exam-direction",
          question: "What is the direction of the acceleration of a body in uniform circular motion?",
          modelAnswer: "Along the radius, towards the centre of the circle.",
        },
        {
          format: "assertion-reason",
          kind: "mcq",
          id: "circular-motion.exam-ar-accelerated",
          question:
            "**Assertion (A):** Uniform circular motion is accelerated motion.\n**Reason (R):** In uniform circular motion, the direction of velocity changes continuously.",
          options: ar(0, [
            "Correct.",
            "R explains A: changing direction means changing velocity.",
            "R is true.",
            "A is true.",
          ]),
        },
        {
          format: "short-answer",
          kind: "written",
          id: "circular-motion.exam-stone",
          question:
            "A stone tied to an 80 cm string is whirled in a horizontal circle at constant speed, making 14 revolutions in 25 s. Find the magnitude and direction of its acceleration.",
          modelAnswer:
            "$\\nu = 14/25$ s⁻¹; $\\omega = 2\\pi\\nu = 2\\pi \\times 14/25 \\approx 3.52$ rad/s.\n$a = \\omega^2 R = (3.52)^2 \\times 0.80 \\approx 9.9$ m s⁻², directed along the string towards the centre.",
        },
        {
          format: "challenge",
          kind: "mcq",
          id: "circular-motion.exam-scale",
          question: "In uniform circular motion, the speed is doubled and the radius is halved. The centripetal acceleration becomes:",
          options: [
            { text: "8 times", correct: true, feedback: "Yes. $a = v^2/R$: $v^2$ goes up 4 times and dividing by half doubles it again." },
            { text: "4 times", feedback: "That accounts for doubling $v$. Halving $R$ doubles it again." },
            { text: "2 times", feedback: "$v$ is squared: doubling $v$ alone gives 4 times." },
            { text: "Unchanged", feedback: "Both changes increase $v^2/R$." },
          ],
        },
      ],
    },
    {
      type: "cheatsheet",
      definitions: [
        { term: "Centripetal acceleration", meaning: "Acceleration of uniform circular motion, directed towards the centre." },
      ],
      formulas: [
        { tex: "a_c = \\frac{v^2}{R} = \\omega^2 R", note: "Centripetal acceleration.", units: "m s⁻²" },
        { tex: "v = \\omega R,\\quad \\omega = \\frac{2\\pi}{T} = 2\\pi\\nu", note: "Linear and angular speed.", units: "$v$: m s⁻¹; $\\omega$: rad s⁻¹" },
      ],
      points: [
        "Uniform circular motion: constant speed, changing velocity, so it's accelerated.",
        "$\\vec a_c$ is always perpendicular to $\\vec v$.",
        "Direction of $\\vec a_c$ changes continuously, so it's not a constant vector.",
      ],
      mistakes: [
        "Don't say uniform circular motion has no acceleration.",
        "Don't use rpm directly in $v = \\omega r$; convert to rad s⁻¹.",
        "Don't draw centripetal acceleration along the velocity.",
      ],
      examTips: [
        "Convert rpm to rad s⁻¹: multiply by $2\\pi/60$.",
        "Derive $v^2/R$ using similar triangles in a 3-mark answer.",
      ],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "circular-motion.p-ucm-accel",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "For a body in uniform circular motion, the acceleration is",
      "options": [
        {
          "text": "along the velocity",
          "feedback": "An acceleration along the velocity would change the speed."
        },
        {
          "text": "away from the centre",
          "feedback": "It points inwards, towards the centre."
        },
        {
          "text": "towards the centre, of magnitude $v^2/r$",
          "correct": true,
          "feedback": "The direction of the velocity keeps changing, which needs an inward (centripetal) acceleration."
        },
        {
          "text": "zero, because the speed is constant",
          "feedback": "Constant speed, but the direction changes, so velocity changes."
        }
      ]
    },
    {
      "id": "circular-motion.p-minute-hand",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "The angular speed of the minute hand of a clock is",
      "options": [
        {
          "text": "$1.45 \\times 10^{-4}$ rad s⁻¹",
          "feedback": "That is the hour hand: $2\\pi/43\\,200$."
        },
        {
          "text": "$6.28$ rad s⁻¹",
          "feedback": "That would be one turn per second."
        },
        {
          "text": "$0.105$ rad s⁻¹",
          "feedback": "That is the second hand: $2\\pi/60$."
        },
        {
          "text": "$1.75 \\times 10^{-3}$ rad s⁻¹",
          "correct": true,
          "feedback": "$2\\pi$ rad in 3600 s."
        }
      ]
    },
    {
      "id": "circular-motion.p-fan-tip",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "The tip of a fan blade is 0.5 m from the axis and the fan turns at 600 revolutions per minute. Find its angular speed and the linear speed of the tip.",
      "modelAnswer": "600 rpm is 10 revolutions per second, so the angular speed is $\\omega = 2\\pi \\times 10 = 20\\pi \\approx 62.8$ rad s⁻¹.\nThe linear speed of the tip is $v = \\omega r = 62.8 \\times 0.5 \\approx 31.4$ m s⁻¹."
    },
    {
      "id": "circular-motion.p-centripetal-car",
      "kind": "written",
      "marks": 3,
      "level": "easy",
      "question": "What is centripetal acceleration? Write its formula in terms of $v$ and in terms of $\\omega$. Find it for a car moving at 10 m s⁻¹ round a curve of radius 20 m.",
      "modelAnswer": "Centripetal acceleration is the acceleration of a body in circular motion, always directed towards the centre.\nIts magnitude is $a = v^2/r = \\omega^2 r$.\nFor the car, $a = 10^2/20 = 5$ m s⁻², directed towards the centre of the curve."
    },
    {
      "id": "circular-motion.p-whirl-stone",
      "kind": "written",
      "marks": 3,
      "level": "difficult",
      "question": "A stone tied to a 1.0 m string is whirled in a horizontal circle at a steady 30 revolutions per minute. Find its angular speed, linear speed and centripetal acceleration.",
      "modelAnswer": "30 revolutions per minute is 0.5 revolution per second, so the angular speed is $\\omega = 2\\pi \\times 0.5 = \\pi \\approx 3.14$ rad s⁻¹.\nThe linear speed of the stone is $v = \\omega r = \\pi \\times 1.0 \\approx 3.14$ m s⁻¹.\nThe centripetal acceleration is $\\omega^2 r = \\pi^2 \\approx 9.87$ m s⁻², directed towards the centre."
    },
    {
      "id": "circular-motion.p-ucm-terms",
      "kind": "written",
      "marks": 5,
      "level": "easy",
      "question": "(a) Define angular velocity, time period and frequency for uniform circular motion. (b) Show how linear speed and angular speed are related. (c) A fan turns at 1200 rpm. Find its angular speed and time period.",
      "modelAnswer": "Angular velocity is the rate of change of angular displacement, $\\omega = d\\theta/dt$, in rad s⁻¹.\nThe time period is the time for one complete revolution, and the frequency is the number of revolutions per second, $\\nu = 1/T$.\nIn time $\\Delta t$ the body turns through $\\Delta\\theta$ and moves an arc $r\\Delta\\theta$, so the linear speed is $v = r\\omega$.\nFor the fan, 1200 rpm is 20 revolutions per second, so the angular speed is $2\\pi \\times 20 = 40\\pi \\approx 126$ rad s⁻¹.\nIts time period is $1/20 = 0.05$ s."
    },
    {
      "id": "circular-motion.p-speeding-up",
      "kind": "written",
      "marks": 5,
      "level": "difficult",
      "question": "A car moves on a circular track of radius 50 m. At one instant its speed is 10 m s⁻¹ and increasing at 2 m s⁻². Find (a) the centripetal acceleration, (b) the tangential acceleration, (c) the magnitude and direction of the net acceleration. (d) What would the acceleration be if the speed were constant?",
      "modelAnswer": "(a) The centripetal acceleration is $v^2/r = 100/50 = 2$ m s⁻², directed towards the centre.\n(b) The tangential acceleration is the rate of increase of speed, 2 m s⁻², along the direction of motion.\n(c) These two are perpendicular, so the net acceleration is $\\sqrt{2^2 + 2^2} \\approx 2.83$ m s⁻².\nIt points at 45° between the direction of motion and the line towards the centre.\n(d) With constant speed there is no tangential part, so the acceleration would be only 2 m s⁻² towards the centre."
    },
    {
      "id": "circular-motion.p-ar-ucm",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "**Assertion (A):** In uniform circular motion, the speed of the body stays constant.\n**Reason (R):** In uniform circular motion, the velocity of the body stays constant.",
      "options": [
        {
          "text": "Both A and R are true, and R is the correct explanation of A.",
          "feedback": "R is false."
        },
        {
          "text": "Both A and R are true, but R is not the correct explanation of A.",
          "feedback": "R is false: the direction of the velocity keeps changing."
        },
        {
          "text": "A is true, but R is false.",
          "correct": true,
          "feedback": "Correct. The speed is constant but the velocity, which includes direction, is not."
        },
        {
          "text": "Both A and R are false.",
          "feedback": "A is true."
        }
      ],
      "form": "assertion-reason"
    },
    {
      "id": "circular-motion.p-ar-work",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "**Assertion (A):** The centripetal force on a body in uniform circular motion does positive work on it.\n**Reason (R):** The centripetal force acts along the direction of the velocity.",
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
          "feedback": "A is false: the force is perpendicular to the velocity, so it does no work."
        },
        {
          "text": "Both A and R are false.",
          "correct": true,
          "feedback": "Correct. The force points to the centre, perpendicular to the velocity, so it does no work."
        }
      ],
      "form": "assertion-reason"
    },
    {
      "id": "circular-motion.p-case-whirl",
      "kind": "case",
      "marks": 4,
      "level": "easy",
      "passage": "A stone tied to a 2 m string is whirled in a horizontal circle at a steady 30 revolutions per minute.",
      "parts": [
        {
          "kind": "mcq",
          "id": "circular-motion.p-case-whirl-1",
          "question": "Its time period is",
          "options": [
            {
              "text": "1 s",
              "feedback": "It makes half a turn per second."
            },
            {
              "text": "0.5 s",
              "feedback": "That would be 120 rpm."
            },
            {
              "text": "2 s",
              "correct": true,
              "feedback": "60 s ÷ 30."
            },
            {
              "text": "30 s",
              "feedback": "30 is the number of turns per minute."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "circular-motion.p-case-whirl-2",
          "question": "Its angular speed is",
          "options": [
            {
              "text": "$2\\pi$ rad s⁻¹",
              "feedback": "That would be one turn per second."
            },
            {
              "text": "$\\pi$ rad s⁻¹",
              "correct": true,
              "feedback": "$2\\pi/T = 2\\pi/2$."
            },
            {
              "text": "$30$ rad s⁻¹",
              "feedback": "Convert rpm to rad s⁻¹."
            },
            {
              "text": "$\\pi/2$ rad s⁻¹",
              "feedback": "$\\omega = 2\\pi/T$ with $T = 2$ s."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "circular-motion.p-case-whirl-3",
          "question": "Its linear speed is about",
          "options": [
            {
              "text": "3.14 m s⁻¹",
              "feedback": "Multiply by the 2 m radius."
            },
            {
              "text": "12.6 m s⁻¹",
              "feedback": "$\\pi \\times 2 = 6.28$."
            },
            {
              "text": "1.57 m s⁻¹",
              "feedback": "Use $v = \\omega r$."
            },
            {
              "text": "6.28 m s⁻¹",
              "correct": true,
              "feedback": "$v = \\omega r = 2\\pi$."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "circular-motion.p-case-whirl-4",
          "question": "Its centripetal acceleration is about",
          "options": [
            {
              "text": "zero",
              "feedback": "The direction keeps changing, so there is an acceleration."
            },
            {
              "text": "19.7 m s⁻² towards the centre",
              "correct": true,
              "feedback": "$\\omega^2 r = 2\\pi^2$."
            },
            {
              "text": "19.7 m s⁻² away from the centre",
              "feedback": "Centripetal means towards the centre."
            },
            {
              "text": "6.28 m s⁻² towards the centre",
              "feedback": "Use $\\omega^2r$, not $\\omega r$."
            }
          ]
        }
      ]
    },
    {
      "id": "circular-motion.p-case-speeding",
      "kind": "case",
      "marks": 4,
      "level": "difficult",
      "passage": "A car moves on a circular track of radius 50 m. At one instant its speed is 10 m s⁻¹ and increasing at 1.5 m s⁻².",
      "parts": [
        {
          "kind": "mcq",
          "id": "circular-motion.p-case-speeding-1",
          "question": "Its centripetal acceleration is",
          "options": [
            {
              "text": "1.5 m s⁻²",
              "feedback": "That is the tangential acceleration."
            },
            {
              "text": "2 m s⁻²",
              "correct": true,
              "feedback": "$v^2/r = 100/50$."
            },
            {
              "text": "0.2 m s⁻²",
              "feedback": "Square the speed."
            },
            {
              "text": "5 m s⁻²",
              "feedback": "$100/50 = 2$."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "circular-motion.p-case-speeding-2",
          "question": "Its tangential acceleration is",
          "options": [
            {
              "text": "3.5 m s⁻²",
              "feedback": "Don't add the parts directly."
            },
            {
              "text": "1.5 m s⁻²",
              "correct": true,
              "feedback": "The rate of increase of speed."
            },
            {
              "text": "zero",
              "feedback": "The speed is increasing."
            },
            {
              "text": "2 m s⁻²",
              "feedback": "That is the centripetal part."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "circular-motion.p-case-speeding-3",
          "question": "The magnitude of its total acceleration is",
          "options": [
            {
              "text": "3.5 m s⁻²",
              "feedback": "The parts are perpendicular; use Pythagoras."
            },
            {
              "text": "0.5 m s⁻²",
              "feedback": "Don't subtract."
            },
            {
              "text": "2.5 m s⁻²",
              "correct": true,
              "feedback": "$\\sqrt{2^2 + 1.5^2}$."
            },
            {
              "text": "2 m s⁻²",
              "feedback": "Include the tangential part."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "circular-motion.p-case-speeding-4",
          "question": "The total acceleration makes this angle with the radius (towards the centre):",
          "options": [
            {
              "text": "about 53°",
              "feedback": "That is the angle with the direction of motion."
            },
            {
              "text": "0°",
              "feedback": "Only uniform motion has a purely radial acceleration."
            },
            {
              "text": "about 37°",
              "correct": true,
              "feedback": "$\\tan^{-1}(1.5/2)$."
            },
            {
              "text": "90°",
              "feedback": "That would mean no centripetal part."
            }
          ]
        }
      ]
    },
  ],
  // practice-bank:end
};
