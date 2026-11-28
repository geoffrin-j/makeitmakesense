import type { Topic } from "../../schema";
import { ar } from "../shared";

export const kinematicEquations: Topic = {
  id: "kinematic-equations",
  title: "Equations of motion",
  summary: "Double your speed and your braking distance doesn't double. It quadruples.",
  minutes: 13,
  screens: [
    {
      type: "hook",
      messages: [
        "A bike at 30 km/h brakes hard and stops in 5 m. The same rider, same brakes, now at 60 km/h.",
      ],
      question: {
        kind: "mcq",
        id: "kinematic-equations.double",
        question: "How far does it take to stop now?",
        options: [
          { text: "10 m", feedback: "That's the intuitive answer, and it's dangerously wrong. Twice the speed means four times the kinetic energy to remove." },
          { text: "20 m", correct: true, feedback: "Yes, four times as far. Let's see where the square comes from." },
          { text: "5 m", feedback: "Same brakes, more speed: it must take longer to stop." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "With constant acceleration $a$, velocity grows in a straight line: $v = v_0 + at$.",
        "Displacement is the area under that v–t line: a rectangle $v_0 t$ plus a triangle $\\frac{1}{2}(v - v_0)t = \\frac{1}{2}at^2$.",
        "Eliminate $t$ between the two and you get a third equation, with no time in it at all.",
      ],
    },
    {
      type: "name-it",
      term: "Kinematic equations (constant acceleration)",
      statement:
        "They link initial velocity $v_0$, final velocity $v$, acceleration $a$, time $t$ and displacement $x$. If the object starts at $x_0$, replace $x$ by $x - x_0$. Also, the average velocity is $(v_0 + v)/2$.",
      formula: "v = v_0 + at, \\quad x = v_0 t + \\tfrac{1}{2}at^2, \\quad v^2 = v_0^2 + 2ax",
    },
    {
      type: "derivation",
      title: "The three equations from the velocity–time graph",
      steps: [
        "With constant acceleration the v–t graph is a straight line, from $u$ at $t = 0$ to $v$ at time $t$.",
        "Its slope is the acceleration: $a = \\frac{v - u}{t}$, so $v = u + at$.",
        "The area under it is the displacement: a rectangle $ut$ plus a triangle $\\tfrac12 t(v - u)$. Since $v - u = at$, $s = ut + \\tfrac12 at^2$.",
        "The same area is average velocity × time: $s = \\frac{v + u}{2}\\,t$. Put $t = \\frac{v - u}{a}$: $s = \\frac{(v + u)(v - u)}{2a} = \\frac{v^2 - u^2}{2a}$.",
      ],
      result: "\\begin{gathered}v = u + at \\\\ s = ut + \\tfrac12 at^2 \\\\ v^2 = u^2 + 2as\\end{gathered}",
    },
    {
      type: "derivation",
      title: "Stopping distance",
      steps: [
        "Braking gives a steady deceleration of size $a$, and the vehicle ends at rest: $v = 0$.",
        "$v^2 = u^2 + 2as$ with acceleration $-a$: $0 = u^2 - 2a\\,d_s$.",
        "So $d_s = \\frac{u^2}{2a}$. Double the speed and the stopping distance becomes four times as long.",
      ],
      result: "d_s = \\frac{u^2}{2a}",
    },
    {
      type: "predict",
      messages: ["A car at 126 km/h (35 m/s) is brought to rest in 200 m with uniform retardation."],
      question: {
        kind: "mcq",
        id: "kinematic-equations.retardation",
        question: "What is its acceleration?",
        options: [
          { text: "About −3.06 m s⁻²", correct: true, feedback: "Yes. $0 = 35^2 + 2a(200)$ gives $a = -1225/400 \\approx -3.06$ m s⁻². It takes $35/3.06 \\approx 11.4$ s to stop." },
          { text: "−0.175 m s⁻²", feedback: "That's 35 ÷ 200. Use $v^2 = v_0^2 + 2ax$: the speed is squared." },
          { text: "−39.7 m s⁻²", feedback: "Check your units: convert 126 km/h to 35 m/s first." },
        ],
      },
      after: [
        "From $0 = v_0^2 + 2ax$, the stopping distance is $v_0^2 / 2|a|$. Twice the speed, four times the distance. That's why school zones have such low speed limits.",
      ],
    },
    {
      type: "trap",
      messages: ["An auto's acceleration keeps changing as the driver presses and releases the accelerator."],
      question: {
        kind: "mcq",
        id: "kinematic-equations.constant-only",
        question: "Can you use $x = v_0 t + \\frac{1}{2}at^2$ for its whole trip?",
        options: [
          {
            text: "No, these equations only hold when acceleration is constant",
            correct: true,
            feedback: "Yes. For changing acceleration you go back to the definitions $v = dx/dt$ and $a = dv/dt$ and use calculus.",
          },
          { text: "Yes, if you use the average acceleration", feedback: "Using an average in $\\frac{1}{2}at^2$ generally gives the wrong distance. The equations assume $a$ never changes." },
        ],
      },
      after: ["Every quantity in the equations has a sign. Choose a positive direction first, then put in values with the right signs."],
    },
    {
      type: "worked",
      problem: "A motorcycle starts from rest and accelerates at 2 m s⁻² for 10 s. Then it brakes at 5 m s⁻². How far does it go while speeding up, and how far while braking?",
      steps: [
        "Speeding up: $v = v_0 + at = 0 + 2 \\times 10 = 20$ m s⁻¹.",
        "$x = v_0t + \\tfrac12 at^2 = \\tfrac12 \\times 2 \\times 10^2 = 100$ m.",
        "Braking from 20 m s⁻¹ with $a = -5$ m s⁻²: there's no time given, so use $v^2 = v_0^2 + 2ax$. $0 = 400 - 10x$, so $x = 40$ m.",
      ],
      answer: "100 m speeding up; 40 m braking.",
    },
    {
      type: "explain-it",
      id: "kinematic-equations.explain-derive",
      prompt: "Use the v–t graph to derive $x = v_0 t + \\frac{1}{2}at^2$ for uniformly accelerated motion.",
      modelAnswer:
        "For constant acceleration the v–t graph is a straight line from $v_0$ at $t = 0$ to $v = v_0 + at$ at time $t$. The displacement is the area under it: a rectangle of height $v_0$ and width $t$ (area $v_0 t$), plus a triangle of base $t$ and height $v - v_0 = at$ (area $\\frac{1}{2}at \\cdot t$). So $x = v_0 t + \\frac{1}{2}at^2$.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "1-mark",
          kind: "written",
          id: "kinematic-equations.exam-no-t",
          question: "Write the equation of motion that does not involve time.",
          modelAnswer: "$v^2 = v_0^2 + 2ax$ (or $v^2 = v_0^2 + 2a(x - x_0)$).",
        },
        {
          format: "assertion-reason",
          kind: "mcq",
          id: "kinematic-equations.exam-ar-stopping",
          question:
            "**Assertion (A):** Doubling a vehicle's speed makes its stopping distance four times larger (same braking).\n**Reason (R):** Stopping distance $= v_0^2 / 2|a|$.",
          options: ar(0, [
            "Correct.",
            "R explains A: distance ∝ $v_0^2$.",
            "R is true: from $0 = v_0^2 + 2ax$.",
            "A is true.",
          ]),
        },
        {
          format: "short-answer",
          kind: "written",
          id: "kinematic-equations.exam-car",
          question: "A car moving at 126 km h⁻¹ stops in 200 m. Find the retardation (assumed uniform) and the time taken to stop.",
          modelAnswer:
            "$v_0 = 126 \\times 5/18 = 35$ m/s. $0 = 35^2 + 2a(200)$, so $a = -3.06$ m s⁻² (retardation 3.06 m s⁻²).\nTime: $0 = 35 + (-3.06)t$, so $t \\approx 11.4$ s.",
        },
        {
          format: "challenge",
          kind: "mcq",
          id: "kinematic-equations.exam-fifth-second",
          question: "A car starts from rest with acceleration 2 m s⁻². How far does it travel during the 5th second?",
          options: [
            { text: "9 m", correct: true, feedback: "Yes. In 5 s: 25 m. In 4 s: 16 m. The 5th second alone: 25 − 16 = 9 m." },
            { text: "25 m", feedback: "That's the distance in the first 5 s. The 5th second is just the last one." },
            { text: "10 m", feedback: "That's its speed at 5 s, in m/s. Subtract the distance at 4 s from the distance at 5 s." },
            { text: "16 m", feedback: "That's the distance in the first 4 s." },
          ],
        },
      ],
    },
    {
      type: "cheatsheet",
      definitions: [
        { term: "Uniformly accelerated motion", meaning: "Motion in which the velocity changes by equal amounts in equal intervals of time, i.e. the acceleration is constant." },
        { term: "Displacement", meaning: "The change in position of an object: the straight-line distance from start to finish with its direction." },
        { term: "Acceleration", meaning: "The rate of change of velocity with time. Unit m s⁻²." },
      ],
      formulas: [
        { tex: "v = u + at", note: "Velocity after time $t$.", units: "m s⁻¹" },
        { tex: "s = ut + \\tfrac{1}{2}at^2", note: "Displacement after time $t$.", units: "m" },
        { tex: "v^2 = u^2 + 2as", note: "Velocity–displacement relation (no $t$).", units: "m² s⁻²" },
        { tex: "s_{n} = u + \\tfrac{a}{2}(2n - 1)", note: "Distance in the $n$th second.", units: "m (in the $n$th second)" },
      ],
      points: [
        "Valid only for constant acceleration in a straight line.",
        "Choose a positive direction and keep signs consistent for $u$, $v$, $a$, $s$.",
        "Pick the equation that omits the quantity you neither know nor need.",
      ],
      mistakes: [
        "Don't use these equations when acceleration changes.",
        "Don't mix sign conventions within one problem.",
        "Don't confuse distance in $t$ seconds with distance in the $t$th second.",
      ],
      examTips: [
        "List knowns and unknowns first.",
        "Derivations (graphical or calculus) of these equations are common 3-mark questions.",
      ],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "kinematic-equations.p-nth-second",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "A body starts from rest with a uniform acceleration of 2 m s⁻². How far does it travel in the 3rd second?",
      "options": [
        {
          "text": "6 m",
          "feedback": "Use $s_n = u + \\tfrac{a}{2}(2n - 1)$ with $n = 3$."
        },
        {
          "text": "5 m",
          "correct": true,
          "feedback": "$s_n = u + \\tfrac{a}{2}(2n - 1) = 0 + 1 \\times 5 = 5$ m."
        },
        {
          "text": "9 m",
          "feedback": "9 m is the total distance in 3 seconds. Subtract the 4 m covered in the first 2 seconds."
        },
        {
          "text": "4 m",
          "feedback": "4 m is the distance in the first 2 seconds."
        }
      ]
    },
    {
      "id": "kinematic-equations.p-brake",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "A car moving at 20 m s⁻¹ brakes uniformly and stops in 4 s. Find its deceleration and the distance it covers while braking.",
      "modelAnswer": "Using $v = u + at$: $0 = 20 + 4a$, so the acceleration is $-5$ m s⁻² and the deceleration is 5 m s⁻².\nThe distance covered while braking is the average speed times the time: $\\tfrac12 \\times 20 \\times 4 = 40$ m."
    },
    {
      "id": "kinematic-equations.p-derive-v2",
      "kind": "written",
      "marks": 2,
      "level": "difficult",
      "question": "Starting from $v = u + at$ and $s = ut + \\tfrac12 at^2$, derive $v^2 = u^2 + 2as$.",
      "modelAnswer": "From the first equation, $t = (v - u)/a$; substitute this into the second equation.\nThen $s = \\dfrac{u(v - u)}{a} + \\dfrac{(v - u)^2}{2a}$, which simplifies to $2as = v^2 - u^2$, i.e. $v^2 = u^2 + 2as$."
    },
    {
      "id": "kinematic-equations.p-three-eqs",
      "kind": "written",
      "marks": 3,
      "level": "easy",
      "question": "Write the three equations of uniformly accelerated motion and say what each one connects.",
      "modelAnswer": "$v = u + at$ connects final velocity with time (no displacement in it).\n$s = ut + \\tfrac12 at^2$ connects displacement with time (no final velocity in it).\n$v^2 = u^2 + 2as$ connects velocity with displacement (no time in it)."
    },
    {
      "id": "kinematic-equations.p-stopping",
      "kind": "written",
      "marks": 3,
      "level": "average",
      "question": "A car moves at 15 m s⁻¹. The driver sees an obstacle, reacts after 0.4 s, and then brakes at 5 m s⁻². Find the total stopping distance.",
      "modelAnswer": "During the reaction time the car keeps its speed: $15 \\times 0.4 = 6$ m.\nBraking distance $= u^2/2a = 15^2/(2 \\times 5) = 22.5$ m.\nTotal stopping distance $= 6 + 22.5 = 28.5$ m."
    },
    {
      "id": "kinematic-equations.p-graph-derive-s",
      "kind": "written",
      "marks": 3,
      "level": "difficult",
      "question": "Using a velocity–time graph, derive $s = ut + \\tfrac12 at^2$ for uniformly accelerated motion.",
      "modelAnswer": "For uniform acceleration the v–t graph is a straight line from $u$ at $t = 0$ to $v = u + at$ at time $t$.\nThe displacement equals the area under it: a rectangle $u \\times t$ plus a triangle $\\tfrac12 \\times t \\times (v - u)$.\nSince $v - u = at$, the area is $ut + \\tfrac12 at^2$, so $s = ut + \\tfrac12 at^2$."
    },
    {
      "id": "kinematic-equations.p-derive-all-graph",
      "kind": "written",
      "marks": 5,
      "level": "easy",
      "question": "Using a velocity–time graph, derive the three equations of motion for a body moving with uniform acceleration $a$ and initial velocity $u$.",
      "modelAnswer": "For uniform acceleration the v–t graph is a straight line starting at $u$ and reaching $v$ at time $t$.\nIts slope is the acceleration: $a = (v - u)/t$, which gives the first equation $v = u + at$.\nThe displacement is the area under the line: a rectangle $ut$ plus a triangle $\\tfrac12 t(v - u)$.\nUsing $v - u = at$, this area gives the second equation $s = ut + \\tfrac12 at^2$.\nThe area can also be written as a trapezium $s = \\tfrac12(u + v)t$ with $t = (v - u)/a$.\nMultiplying out gives $2as = v^2 - u^2$, the third equation $v^2 = u^2 + 2as$."
    },
    {
      "id": "kinematic-equations.p-case-brake",
      "kind": "case",
      "marks": 4,
      "level": "average",
      "passage": "A car moving at 72 km h⁻¹ on a straight road brakes with a steady deceleration of 5 m s⁻² until it stops.",
      "parts": [
        {
          "kind": "mcq",
          "id": "kinematic-equations.p-case-brake-1",
          "question": "How long does it take to stop?",
          "options": [
            {
              "text": "14.4 s",
              "feedback": "First convert 72 km h⁻¹ to 20 m s⁻¹."
            },
            {
              "text": "4 s",
              "correct": true,
              "feedback": "20 m s⁻¹ ÷ 5 m s⁻²."
            },
            {
              "text": "8 s",
              "feedback": "20 ÷ 5 = 4."
            },
            {
              "text": "2 s",
              "feedback": "Use $t = u/a$ with $u = 20$ m s⁻¹."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "kinematic-equations.p-case-brake-2",
          "question": "How far does it travel while braking?",
          "options": [
            {
              "text": "80 m",
              "feedback": "Don't forget the 2 in $2a$."
            },
            {
              "text": "20 m",
              "feedback": "Use $u^2/2a$."
            },
            {
              "text": "40 m",
              "correct": true,
              "feedback": "$u^2/2a = 400/10$."
            },
            {
              "text": "100 m",
              "feedback": "$400/10 = 40$."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "kinematic-equations.p-case-brake-3",
          "question": "Its speed 2 s after braking starts is",
          "options": [
            {
              "text": "0",
              "feedback": "It needs 4 s to stop."
            },
            {
              "text": "5 m s⁻¹",
              "feedback": "Subtract 10, not 15."
            },
            {
              "text": "10 m s⁻¹",
              "correct": true,
              "feedback": "20 − 5 × 2."
            },
            {
              "text": "15 m s⁻¹",
              "feedback": "It loses 5 m s⁻¹ each second."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "kinematic-equations.p-case-brake-4",
          "question": "If the car had been moving twice as fast, its braking distance would be",
          "options": [
            {
              "text": "80 m",
              "feedback": "Braking distance goes as speed squared."
            },
            {
              "text": "160 m",
              "correct": true,
              "feedback": "Distance ∝ $u^2$, so four times."
            },
            {
              "text": "40 m",
              "feedback": "Faster cars need longer to stop."
            },
            {
              "text": "320 m",
              "feedback": "Four times, not eight."
            }
          ]
        }
      ]
    },
  ],
  // practice-bank:end
};
