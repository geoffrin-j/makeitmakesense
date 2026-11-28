import type { Topic } from "../../schema";
import { ar } from "../shared";

export const acceleration: Topic = {
  id: "acceleration",
  title: "Acceleration and its sign",
  summary: "A ball at the top of its flight has zero velocity. Its acceleration is anything but zero.",
  minutes: 12,
  screens: [
    {
      type: "hook",
      messages: [
        "Drop a stone from a terrace. Galileo wondered how to describe how its velocity changes: per metre fallen, or per second?",
      ],
      question: {
        kind: "mcq",
        id: "acceleration.galileo",
        question: "For a falling stone, which stays the same throughout the fall?",
        options: [
          {
            text: "The change in velocity every second",
            correct: true,
            feedback: "Yes. It gains about 9.8 m/s every second. Per metre fallen, the gain gets smaller as it speeds up.",
          },
          { text: "The change in velocity every metre", feedback: "Galileo found the opposite: per metre, the gain in velocity shrinks as the stone speeds up. Per second, it's constant." },
          { text: "Its velocity", feedback: "Its velocity keeps growing as it falls. Something about the change is constant, though." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "Galileo found it: a falling stone gains about 9.8 m/s of velocity every second, whichever second you look at. So the useful measure is how fast velocity changes **per unit time**.",
      ],
    },
    {
      type: "name-it",
      term: "Acceleration",
      statement:
        "Average acceleration is the change in velocity divided by the time taken. Instantaneous acceleration is its limit as $\\Delta t \\to 0$: the **slope of the v–t graph**. SI unit: m s⁻².",
      formula: "\\bar a = \\frac{v_2 - v_1}{t_2 - t_1}, \\qquad a = \\frac{dv}{dt}",
    },
    {
      type: "chat",
      messages: [
        "On an x–t graph, positive acceleration makes the curve bend **upward**, negative bends it **downward**, and zero acceleration gives a straight line. Signs depend on which way you call positive. Choose upward as positive, and gravity's acceleration is $-9.8$ m s⁻².",
      ],
    },
    {
      type: "trap",
      messages: ["You throw a ball straight up. At the very top, it stops for an instant."],
      question: {
        kind: "mcq",
        id: "acceleration.top",
        question: "What is its acceleration at that instant?",
        options: [
          { text: "Zero, because it has stopped", feedback: "Zero velocity, not zero acceleration. If acceleration were zero there, the ball would stay hanging in the air." },
          { text: "9.8 m s⁻², downward", correct: true, feedback: "Yes. Gravity keeps acting. The velocity is zero but is changing from upward to downward." },
          { text: "It depends on how hard you threw it", feedback: "The throw only decides how high it goes. At the top, as everywhere in flight, acceleration is $g$ downward." },
        ],
      },
    },
    {
      type: "predict",
      messages: ["Take upward as positive. A stone is falling, so its acceleration is $-9.8$ m s⁻²."],
      question: {
        kind: "mcq",
        id: "acceleration.negative",
        question: "Is the falling stone slowing down?",
        options: [
          {
            text: "No, it's speeding up",
            correct: true,
            feedback: "Yes. Velocity and acceleration are both downward (both negative), so its speed grows.",
          },
          { text: "Yes, negative acceleration means slowing down", feedback: "Only if the velocity points the other way. Here both are negative (downward), so it speeds up." },
        ],
      },
      after: [
        "The rule: **same direction** as velocity → speeding up. **Opposite** to velocity → slowing down. The sign alone tells you nothing.",
      ],
    },
    {
      type: "worked",
      problem: "A car moving at 72 km/h brakes and stops in 4 s. Find its average acceleration.",
      steps: [
        "Convert to SI: 72 km/h $= 72 \\times \\frac{1000}{3600}$ $= 20$ m s⁻¹.",
        "$\\bar a = \\frac{v_2 - v_1}{t_2 - t_1} = \\frac{0 - 20}{4}$.",
        "The minus sign means the acceleration is opposite to the velocity: the car is slowing down.",
      ],
      answer: "$-5$ m s⁻²: 5 m s⁻² opposite to the motion.",
    },
    {
      type: "explain-it",
      id: "acceleration.explain-positive",
      prompt: "\"A particle with positive acceleration must be speeding up.\" True or false? Explain with an example.",
      modelAnswer:
        "False. Whether a particle speeds up depends on whether its acceleration is in the same direction as its velocity, not on the sign. Take downward as positive and throw a ball upward. Its velocity is negative (upward) while its acceleration $g$ is positive (downward), so it slows down even though its acceleration is positive.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "1-mark",
          kind: "written",
          id: "acceleration.exam-slope",
          question: "What does the slope of a velocity–time graph represent?",
          modelAnswer: "Acceleration.",
        },
        {
          format: "assertion-reason",
          kind: "mcq",
          id: "acceleration.exam-ar-zero-v",
          question:
            "**Assertion (A):** A body can have zero velocity and non-zero acceleration at the same instant.\n**Reason (R):** Acceleration depends on the rate at which velocity is changing, not on the value of the velocity.",
          options: ar(0, [
            "Correct. At the top of a vertical throw, $v = 0$ but it's changing, so $a = g$.",
            "R is the explanation: zero velocity can still be changing.",
            "R is true: $a = dv/dt$.",
            "A is true: think of a ball at its highest point.",
          ]),
        },
        {
          format: "short-answer",
          kind: "written",
          id: "acceleration.exam-true-false",
          question:
            "For one-dimensional motion, state true or false with a reason: (a) zero speed at an instant may have non-zero acceleration; (b) zero speed may have non-zero velocity; (c) constant speed must have zero acceleration; (d) positive acceleration must mean speeding up.",
          modelAnswer:
            "(a) True: a ball at its highest point. (b) False: speed is the magnitude of velocity, so zero speed means zero velocity. (c) True: in one dimension, constant speed means velocity can't change (reversing would need the speed to pass through zero). (d) False: it depends on the direction of velocity; with downward positive, a ball thrown up has positive acceleration but slows down.",
        },
        {
          format: "challenge",
          kind: "mcq",
          id: "acceleration.exam-derivative",
          question: "The velocity of a particle is $v = 3t^2 - 12$ m/s. What is its acceleration when it is momentarily at rest?",
          options: [
            { text: "12 m s⁻²", correct: true, feedback: "Yes. $v = 0$ at $t = 2$ s; $a = dv/dt = 6t = 12$ m s⁻²." },
            { text: "0", feedback: "Zero velocity doesn't mean zero acceleration. Find $t$ from $v = 0$, then use $a = 6t$." },
            { text: "6 m s⁻²", feedback: "$a = 6t$; at the moment of rest, $t = 2$ s." },
            { text: "−12 m s⁻²", feedback: "Check the sign: $a = 6t$ is positive for $t > 0$." },
          ],
        },
      ],
    },
    {
      type: "cheatsheet",
      definitions: [
        { term: "Acceleration", meaning: "Rate of change of velocity: $a = dv/dt$; slope of the v–t graph." },
      ],
      formulas: [
        { tex: "a = \\frac{dv}{dt} = \\frac{d^2x}{dt^2}", note: "Instantaneous acceleration; unit m s⁻².", units: "m s⁻², $[LT^{-2}]$" },
      ],
      points: [
        "Sign of $a$ shows its direction, not whether the object speeds up.",
        "Speeding up: $v$ and $a$ have the same sign. Slowing down: opposite signs.",
        "An object can have zero velocity and non-zero acceleration (top of a vertical throw).",
        "Uniform acceleration: v–t graph is a straight line.",
      ],
      mistakes: [
        "Don't assume negative acceleration means slowing down; compare signs of $v$ and $a$.",
        "Don't think $v = 0$ means $a = 0$ (top of a throw).",
        "Don't call acceleration 'velocity per second' without units: m s⁻².",
      ],
      examTips: [
        "Don't call negative acceleration 'deceleration' unless the body is actually slowing.",
        "Show both $v$ and $a$ signs when explaining speeding up/slowing down.",
      ],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "acceleration.p-zero-v-accel",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "A ball is thrown straight up. At the highest point of its path,",
      "options": [
        {
          "text": "Its acceleration is upwards.",
          "feedback": "Gravity always pulls downwards."
        },
        {
          "text": "Both its velocity and acceleration are zero.",
          "feedback": "If the acceleration were zero there, the ball would stay at the top for ever."
        },
        {
          "text": "Its velocity is not zero but its acceleration is zero.",
          "feedback": "At the top the velocity is momentarily zero, and $g$ still acts."
        },
        {
          "text": "Its velocity is zero but its acceleration is $g$ downwards.",
          "correct": true,
          "feedback": "Gravity keeps acting even at the top."
        }
      ]
    },
    {
      "id": "acceleration.p-slowing-positive",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "A body's speed decreases while its acceleration is positive. This means",
      "options": [
        {
          "text": "it is at rest",
          "feedback": "A body at rest with an acceleration would start moving, not slow down."
        },
        {
          "text": "this is impossible",
          "feedback": "It is possible when velocity and acceleration point opposite ways."
        },
        {
          "text": "it is moving in the positive direction",
          "feedback": "Then a positive acceleration would increase its speed."
        },
        {
          "text": "it is moving in the negative direction",
          "correct": true,
          "feedback": "A positive acceleration opposite to a negative velocity reduces the speed."
        }
      ]
    },
    {
      "id": "acceleration.p-train-start",
      "kind": "written",
      "marks": 3,
      "level": "easy",
      "question": "A train starts from rest and reaches 72 km h⁻¹ in 50 s with uniform acceleration. Find its acceleration and the distance covered.",
      "modelAnswer": "First convert the final speed into SI units: $72$ km h⁻¹ $= 72 \\times \\tfrac{5}{18} = 20$ m s⁻¹.\nThe acceleration is the change in velocity per second: $a = 20/50 = 0.4$ m s⁻².\nThe distance covered from rest is $s = \\tfrac12 at^2 = \\tfrac12 \\times 0.4 \\times 50^2 = 500$ m."
    },
    {
      "id": "acceleration.p-ar-top",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "**Assertion (A):** A body can have zero velocity and still be accelerating.\n**Reason (R):** At the highest point of a vertical throw, the velocity is zero but the acceleration is $g$.",
      "options": [
        {
          "text": "Both A and R are true, and R is the correct explanation of A.",
          "correct": true,
          "feedback": "Correct. The vertical throw is an example that shows why A is true."
        },
        {
          "text": "Both A and R are true, but R is not the correct explanation of A.",
          "feedback": "R is the example that explains A."
        },
        {
          "text": "A is true, but R is false.",
          "feedback": "R is true: $g$ acts throughout."
        },
        {
          "text": "Both A and R are false.",
          "feedback": "Both are true."
        }
      ],
      "form": "assertion-reason"
    },
    {
      "id": "acceleration.p-ar-constant-speed",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "**Assertion (A):** A body moving along a straight line at constant speed can have a non-zero acceleration.\n**Reason (R):** Acceleration is the rate of change of speed.",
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
          "feedback": "A is false: on a straight line, constant speed means constant velocity, so $a = 0$."
        },
        {
          "text": "Both A and R are false.",
          "correct": true,
          "feedback": "Correct. Both are false: acceleration is the rate of change of velocity, and on a straight line at constant speed it is zero."
        }
      ],
      "form": "assertion-reason"
    },
  ],
  // practice-bank:end
};
