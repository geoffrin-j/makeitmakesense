import type { Topic } from "../../schema";
import { ar } from "../shared";

export const circularDynamics: Topic = {
  id: "circular-dynamics",
  title: "Turning on roads: circular motion",
  summary: "Ghat roads tilt inward on bends. That tilt lets a bus turn without leaning on friction.",
  minutes: 14,
  screens: [
    {
      type: "hook",
      messages: ["A car turns on a flat, level road. To go round a circle it needs a force towards the centre, $mv^2/R$."],
      question: {
        kind: "mcq",
        id: "circular-dynamics.flat",
        question: "On a level road, what provides that force?",
        options: [
          { text: "Static friction between the tyres and the road", correct: true, feedback: "Yes. Gravity and the normal force are vertical. Only friction acts sideways, towards the centre." },
          { text: "The car's engine", feedback: "The engine pushes the car forward along its path, not sideways towards the centre." },
          { text: "Centrifugal force", feedback: "There's no real outward force in the ground frame. Something must pull the car inward: friction." },
        ],
      },
      after: ["Static, not kinetic: the tyres aren't sliding sideways. So $mv^2/R \\le \\mu_s mg$, giving $v_{max} = \\sqrt{\\mu_s R g}$. Mass cancels."],
    },
    {
      type: "predict",
      messages: ["Rain makes the road slippery, so $\\mu_s$ drops to a quarter of its dry value."],
      question: {
        kind: "mcq",
        id: "circular-dynamics.rain",
        question: "What happens to the safe turning speed?",
        options: [
          { text: "It halves", correct: true, feedback: "Yes. $v_{max} \\propto \\sqrt{\\mu_s}$, and $\\sqrt{1/4} = 1/2$." },
          { text: "It becomes a quarter", feedback: "$v_{max} = \\sqrt{\\mu_s Rg}$: a quarter under the square root gives a half." },
          { text: "It doesn't change", feedback: "Less friction means less centripetal force available, so a lower safe speed." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "To rely less on friction, roads are **banked**: tilted inward by an angle $\\theta$. Now the normal force leans towards the centre, and its horizontal part $N\\sin\\theta$ helps turn the car.",
        "At one special speed, that alone is enough and friction isn't needed at all. Tyres wear least at this **optimum speed**.",
      ],
    },
    {
      type: "name-it",
      term: "Banked road",
      statement:
        "On a road of radius $R$ banked at $\\theta$, the optimum speed (no friction needed) and the maximum safe speed with friction $\\mu_s$ are:",
      formula: "v_o = \\sqrt{Rg\\tan\\theta}, \\qquad v_{max} = \\sqrt{Rg\\,\\frac{\\mu_s + \\tan\\theta}{1 - \\mu_s\\tan\\theta}}",
    },
    {
      type: "derivation",
      title: "Maximum speed on a level curve",
      steps: [
        "On a level road only static friction pulls the car towards the centre: $f = \\frac{mv^2}{R}$. Vertically, $N = mg$.",
        "Friction can't exceed $\\mu_s N = \\mu_s mg$, so $\\frac{mv^2}{R} \\le \\mu_s mg$.",
        "So $v^2 \\le \\mu_s Rg$. The mass cancels: every car has the same limit on a given curve.",
      ],
      result: "v_{max} = \\sqrt{\\mu_s R g}",
    },
    {
      type: "derivation",
      title: "Maximum safe speed on a banked road",
      steps: [
        "Road banked at angle $\\theta$. At the maximum speed the car tends to slide outward, so friction $f = \\mu_s N$ acts down the slope.",
        "Vertically: $N\\cos\\theta = mg + f\\sin\\theta$, so $N(\\cos\\theta - \\mu_s\\sin\\theta) = mg$.",
        "Towards the centre: $N\\sin\\theta + f\\cos\\theta = \\frac{mv^2}{R}$, so $N(\\sin\\theta + \\mu_s\\cos\\theta) = \\frac{mv^2}{R}$.",
        "Divide the second by the first, then divide top and bottom by $\\cos\\theta$: $\\frac{v^2}{Rg} = \\frac{\\tan\\theta + \\mu_s}{1 - \\mu_s\\tan\\theta}$.",
        "With no friction ($\\mu_s = 0$) the car can still take the curve at the optimum speed $v_0 = \\sqrt{Rg\\tan\\theta}$, with no wear on the tyres.",
      ],
      result: "v_{max}^2 = \\frac{Rg(\\mu_s + \\tan\\theta)}{1 - \\mu_s\\tan\\theta}",
    },
    {
      type: "predict",
      messages: ["A race track of radius 300 m is banked at 15°, with $\\mu_s = 0.2$. Take $g = 9.8$ m s⁻²."],
      question: {
        kind: "mcq",
        id: "circular-dynamics.track",
        question: "What is the optimum speed?",
        options: [
          { text: "About 28 m/s", correct: true, feedback: "Yes. $\\sqrt{300 \\times 9.8 \\times \\tan 15°} \\approx 28.1$ m/s. The maximum safe speed works out to about 38.1 m/s." },
          { text: "About 54 m/s", feedback: "That's $\\sqrt{Rg}$. Multiply by $\\tan 15° \\approx 0.27$ under the root." },
          { text: "About 38 m/s", feedback: "That's the maximum speed with friction. The optimum speed uses no friction: $\\sqrt{Rg\\tan\\theta}$." },
        ],
      },
    },
    {
      type: "trap",
      messages: ["On a banked curve, a car goes slower than the optimum speed."],
      question: {
        kind: "mcq",
        id: "circular-dynamics.slow",
        question: "Which way does friction act on it?",
        options: [
          {
            text: "Up the slope, away from the centre",
            correct: true,
            feedback: "Yes. Too slow, and the normal force over-supplies the inward pull, so the car tends to slide down the slope. Friction acts up the slope to prevent it.",
          },
          { text: "Down the slope, towards the centre", feedback: "That's when the car goes faster than the optimum speed and tends to slide outward." },
        ],
      },
    },
    {
      type: "worked",
      problem: "A car takes a level curve of radius 50 m. The tyres have $\\mu_s = 0.4$ on a dry road and 0.1 on a wet one. Find the maximum safe speed in each case. ($g = 10$ m s⁻²)",
      steps: [
        "On a level road friction supplies the centripetal force, so $v_{max} = \\sqrt{\\mu_s Rg}$.",
        "Dry: $v_{max} = \\sqrt{0.4 \\times 50 \\times 10} = \\sqrt{200}$ $\\approx 14$ m s⁻¹, about 51 km/h.",
        "Wet: $v_{max} = \\sqrt{0.1 \\times 50 \\times 10} = \\sqrt{50}$ $\\approx 7$ m s⁻¹, about 25 km/h.",
      ],
      answer: "About 51 km/h dry and 25 km/h wet. A quarter of the friction halves the safe speed.",
    },
    {
      type: "explain-it",
      id: "circular-dynamics.explain-banking",
      prompt: "Why are roads and railway tracks banked at curves?",
      modelAnswer:
        "A vehicle on a curve needs a centripetal force $mv^2/R$. On a level road only friction provides it, which limits the safe speed to $\\sqrt{\\mu_s Rg}$ and causes tyre wear. On a banked road, the normal force tilts inward and its horizontal component $N\\sin\\theta$ supplies part (or, at the optimum speed $\\sqrt{Rg\\tan\\theta}$, all) of the centripetal force. This allows higher safe speeds, reduces dependence on friction (useful on wet roads) and reduces wear.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "1-mark",
          kind: "written",
          id: "circular-dynamics.exam-level",
          question: "Write the maximum safe speed of a vehicle on a level circular road of radius $R$.",
          modelAnswer: "$v_{max} = \\sqrt{\\mu_s R g}$, where $\\mu_s$ is the coefficient of static friction.",
        },
        {
          format: "assertion-reason",
          kind: "mcq",
          id: "circular-dynamics.exam-ar-mass",
          question:
            "**Assertion (A):** The maximum safe speed on a level curve is the same for a car and a loaded truck (same tyres and road).\n**Reason (R):** Both the required centripetal force and the maximum friction are proportional to mass.",
          options: ar(0, [
            "Correct.",
            "R explains A: mass cancels in $mv^2/R = \\mu_s mg$.",
            "R is true.",
            "A is true.",
          ]),
        },
        {
          format: "short-answer",
          kind: "written",
          id: "circular-dynamics.exam-track",
          question: "A circular track of radius 300 m is banked at 15°, $\\mu_s = 0.2$. Find (a) the optimum speed (b) the maximum permissible speed. ($g = 9.8$ m s⁻²)",
          modelAnswer:
            "(a) $v_o = \\sqrt{Rg\\tan\\theta} = \\sqrt{300 \\times 9.8 \\times 0.268} \\approx 28.1$ m/s.\n(b) $v_{max}^2 = 2940 \\times \\dfrac{0.2 + 0.268}{1 - 0.2 \\times 0.268} \\approx 1454$, so $v_{max} \\approx 38.1$ m/s.",
        },
        {
          format: "challenge",
          kind: "mcq",
          id: "circular-dynamics.exam-cyclist",
          question: "A cyclist at 18 km/h takes a level turn of radius 3 m. $\\mu_s = 0.1$, $g = 9.8$ m s⁻². Will the cyclist slip?",
          options: [
            { text: "Yes: $v^2/R \\approx 8.3$ m s⁻² is more than $\\mu_s g = 0.98$ m s⁻²", correct: true, feedback: "Yes. $v = 5$ m/s, so $v^2/R = 25/3$. Friction can only supply about 0.98 m s⁻²." },
            { text: "No: 18 km/h is slow", feedback: "Convert: 5 m/s on a 3 m radius needs a lot of sideways force. Compare $v^2$ with $\\mu_s Rg$." },
            { text: "No: the cyclist can lean", feedback: "Leaning helps balance, but on a level road friction still has to supply the inward force." },
            { text: "It depends on the cyclist's mass", feedback: "Mass cancels: compare $v^2/R$ with $\\mu_s g$." },
          ],
        },
      ],
    },
    {
      type: "cheatsheet",
      definitions: [
        { term: "Centripetal force", meaning: "The net force directed towards the centre that keeps a body moving in a circle: $mv^2/r$. It is provided by real forces such as friction, tension or gravity." },
        { term: "Banking of roads", meaning: "Raising the outer edge of a curved road above the inner edge, so that a component of the normal force supplies the centripetal force." },
        { term: "Angle of banking", meaning: "The angle the banked road makes with the horizontal; at the optimum speed $\\tan\\theta = v^2/Rg$ and no friction is needed." },
      ],
      formulas: [
        { tex: "v_{max} = \\sqrt{\\mu_s R g}", note: "Level road: friction provides centripetal force.", units: "m s⁻¹" },
        { tex: "v_{max} = \\sqrt{Rg\\,\\frac{\\mu_s + \\tan\\theta}{1 - \\mu_s\\tan\\theta}}", note: "Banked road with friction.", units: "m s⁻¹" },
        { tex: "v_o = \\sqrt{Rg\\tan\\theta}", note: "Optimum speed on a banked road: no friction needed.", units: "m s⁻¹" },
      ],
      points: [
        "Centripetal force is not a new force: it's provided by friction, tension, gravity or the normal force.",
        "Banking lets the normal force supply part of the centripetal force.",
        "Speed limits on curves come from $\\mu_s$ and the radius.",
      ],
      mistakes: [
        "Don't confuse the optimum speed (no friction) with the maximum speed.",
        "Don't use degrees in $\\tan\\theta$ without a calculator in degree mode.",
      ],
      examTips: [
        "Draw forces on the car, resolve along the radius and vertical.",
        "Don't add a separate 'centripetal force' arrow to the free-body diagram.",
      ],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "circular-dynamics.p-level-turn",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "When a car turns on a level road, the centripetal force is provided by",
      "options": [
        {
          "text": "the engine",
          "feedback": "The engine drives the wheels, but the inward force comes from friction at the road."
        },
        {
          "text": "friction between the tyres and the road",
          "correct": true,
          "feedback": "Static friction points towards the centre of the turn."
        },
        {
          "text": "the normal reaction",
          "feedback": "On a level road the normal force is vertical too."
        },
        {
          "text": "the weight of the car",
          "feedback": "The weight is vertical; it can't point towards the centre on a level road."
        }
      ]
    },
    {
      "id": "circular-dynamics.p-optimum",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "On a road banked at angle $\\theta$ with radius $r$, a car needs no friction at the speed",
      "options": [
        {
          "text": "$\\sqrt{\\mu rg}$",
          "feedback": "That is the maximum speed on a level road."
        },
        {
          "text": "$\\sqrt{rg\\tan\\theta}$",
          "correct": true,
          "feedback": "At this speed the normal force alone supplies the centripetal force."
        },
        {
          "text": "$\\sqrt{rg/\\tan\\theta}$",
          "feedback": "Steeper banking allows higher speed, so tan is on top."
        },
        {
          "text": "$\\sqrt{rg}$",
          "feedback": "The banking angle must appear."
        }
      ]
    },
    {
      "id": "circular-dynamics.p-level-max",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "Find the maximum speed at which a car can take a level turn of radius 100 m if $\\mu_s = 0.4$. Take $g = 10$ m s⁻².",
      "modelAnswer": "On a level road friction provides the centripetal force, so $mv^2/r \\le \\mu_s mg$, giving $v_{max} = \\sqrt{\\mu_s rg}$.\nHere $v_{max} = \\sqrt{0.4 \\times 100 \\times 10} = 20$ m s⁻¹, which is 72 km h⁻¹."
    },
    {
      "id": "circular-dynamics.p-bucket",
      "kind": "written",
      "marks": 2,
      "level": "difficult",
      "question": "A bucket of water is whirled in a vertical circle of radius 1 m. What is the minimum speed at the top so that the water does not fall out? Take $g = 10$ m s⁻².",
      "modelAnswer": "At the top, the weight alone must at least supply the centripetal force: $mg \\le mv^2/r$.\nSo the minimum speed is $v = \\sqrt{gr} = \\sqrt{10} \\approx 3.16$ m s⁻¹."
    },
    {
      "id": "circular-dynamics.p-sources",
      "kind": "written",
      "marks": 3,
      "level": "easy",
      "question": "Centripetal force is not a new kind of force. Name the force that provides it in each case: (a) a stone whirled on a string, (b) the Moon going round the Earth, (c) a car turning on a level road.",
      "modelAnswer": "(a) The tension in the string pulls the stone towards the centre.\n(b) The gravitational pull of the Earth keeps the Moon in its orbit.\n(c) Static friction between the tyres and the road acts towards the centre of the turn."
    },
    {
      "id": "circular-dynamics.p-bank-angle",
      "kind": "written",
      "marks": 3,
      "level": "average",
      "question": "Why are roads banked on curves? Find the banking angle needed for a curve of radius 50 m if cars are to take it at 36 km h⁻¹ without relying on friction. Take $g = 10$ m s⁻².",
      "modelAnswer": "On a banked road the horizontal component of the normal force supplies the centripetal force, so cars need not rely on friction.\nThe speed is 36 km h⁻¹ = 10 m s⁻¹, and the optimum condition is $\\tan\\theta = v^2/rg = 100/500 = 0.2$.\nSo the banking angle is $\\theta = \\tan^{-1}0.2 \\approx 11.3^\\circ$."
    },
    {
      "id": "circular-dynamics.p-bank-min",
      "kind": "written",
      "marks": 3,
      "level": "difficult",
      "question": "A curve of radius 50 m is banked with $\\tan\\theta = 0.5$, and $\\mu_s = 0.2$. Find the minimum speed at which a car can take it without sliding down. Take $g = 10$ m s⁻².",
      "modelAnswer": "At low speed the car tends to slide down the slope, so friction acts up the slope and the minimum speed is $v_{min} = \\sqrt{rg\\dfrac{\\tan\\theta - \\mu_s}{1 + \\mu_s\\tan\\theta}}$.\nSubstituting, $\\dfrac{0.5 - 0.2}{1 + 0.1} = 0.273$, so $v_{min}^2 = 50 \\times 10 \\times 0.273 \\approx 136$.\nTherefore the minimum speed is about 11.7 m s⁻¹."
    },
    {
      "id": "circular-dynamics.p-level-derive",
      "kind": "written",
      "marks": 5,
      "level": "easy",
      "question": "(a) What provides the centripetal force for a car on a level circular road? (b) Derive the maximum safe speed. (c) Find it for a radius of 50 m and $\\mu_s = 0.5$. (d) What happens above this speed? Take $g = 10$ m s⁻².",
      "modelAnswer": "(a) Static friction between the tyres and the road provides the centripetal force.\n(b) Vertically, the normal force balances the weight: $N = mg$, so friction can be at most $\\mu_s mg$.\nThe car stays on the curve only if $mv^2/r \\le \\mu_s mg$, so the maximum safe speed is $v_{max} = \\sqrt{\\mu_s rg}$.\n(c) Substituting the values, $v_{max} = \\sqrt{0.5 \\times 50 \\times 10} \\approx 15.8$ m s⁻¹.\n(d) Above this speed friction cannot supply enough centripetal force, so the car skids outwards."
    },
    {
      "id": "circular-dynamics.p-banked-derive",
      "kind": "written",
      "marks": 5,
      "level": "average",
      "question": "(a) Draw the forces on a car on a smooth banked road and derive its optimum speed. (b) Find it for a radius of 100 m with $\\tan\\theta = 0.4$. Take $g = 10$ m s⁻².",
      "modelAnswer": "(a) On a smooth banked road only two forces act on the car: its weight $mg$ downwards and the normal reaction $N$ perpendicular to the road.\nThe vertical component of the normal force balances the weight: $N\\cos\\theta = mg$.\nThe horizontal component supplies the centripetal force: $N\\sin\\theta = mv^2/r$.\nDividing the two equations gives $\\tan\\theta = v^2/rg$, so the optimum speed is $v_0 = \\sqrt{rg\\tan\\theta}$.\n(b) Substituting the values, $v_0 = \\sqrt{100 \\times 10 \\times 0.4} = 20$ m s⁻¹ (72 km h⁻¹)."
    },
    {
      "id": "circular-dynamics.p-banked-friction",
      "kind": "written",
      "marks": 5,
      "level": "difficult",
      "question": "(a) Derive the maximum safe speed of a car on a road banked at angle $\\theta$ with coefficient of friction $\\mu_s$. (b) Find it for $r = 100$ m, $\\tan\\theta = 0.5$ and $\\mu_s = 0.2$. Take $g = 10$ m s⁻².",
      "modelAnswer": "(a) At the maximum speed the car tends to slide outwards, so friction $f = \\mu_s N$ acts down the slope.\nResolving vertically, the forces balance: $N\\cos\\theta = mg + \\mu_s N\\sin\\theta$, so $N(\\cos\\theta - \\mu_s\\sin\\theta) = mg$.\nResolving horizontally, the net inward force is the centripetal force: $N(\\sin\\theta + \\mu_s\\cos\\theta) = mv^2/r$.\nDividing the second equation by the first gives the maximum speed $v_{max} = \\sqrt{rg\\dfrac{\\mu_s + \\tan\\theta}{1 - \\mu_s\\tan\\theta}}$.\n(b) Here $\\dfrac{0.2 + 0.5}{1 - 0.1} \\approx 0.778$, so $v_{max} = \\sqrt{1000 \\times 0.778} \\approx 27.9$ m s⁻¹."
    },
    {
      "id": "circular-dynamics.p-ar-level",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "**Assertion (A):** A car needs friction to go round a turn on a level road.\n**Reason (R):** On a level road, the normal force provides the centripetal force.",
      "options": [
        {
          "text": "Both A and R are true, and R is the correct explanation of A.",
          "feedback": "R is false, so it can't explain A."
        },
        {
          "text": "Both A and R are true, but R is not the correct explanation of A.",
          "feedback": "R is false. The normal force is vertical; friction provides the centripetal force."
        },
        {
          "text": "A is true, but R is false.",
          "correct": true,
          "feedback": "Correct. A is true, but R is false. The normal force is vertical; friction provides the centripetal force."
        },
        {
          "text": "Both A and R are false.",
          "feedback": "A is true."
        }
      ],
      "form": "assertion-reason"
    },
    {
      "id": "circular-dynamics.p-ar-banked",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "**Assertion (A):** On a banked road, a car can take the turn at one particular speed without any friction.\n**Reason (R):** Banking a road reduces the wear and tear of tyres.",
      "options": [
        {
          "text": "Both A and R are true, and R is the correct explanation of A.",
          "feedback": "R is true, but it doesn't explain A. The reason is that the normal force's horizontal component provides the centripetal force."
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
      "id": "circular-dynamics.p-ar-tangent",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "**Assertion (A):** When the string breaks, a stone being whirled in a circle flies off along the tangent.\n**Reason (R):** A centrifugal force pushes the stone outwards along the radius.",
      "options": [
        {
          "text": "Both A and R are true, and R is the correct explanation of A.",
          "feedback": "R is false."
        },
        {
          "text": "Both A and R are true, but R is not the correct explanation of A.",
          "feedback": "R is false: in the ground frame there is no outward force."
        },
        {
          "text": "A is true, but R is false.",
          "correct": true,
          "feedback": "Correct. A is true: with no force, the stone keeps its tangential velocity. R is false."
        },
        {
          "text": "Both A and R are false.",
          "feedback": "A is true."
        }
      ],
      "form": "assertion-reason"
    },
    {
      "id": "circular-dynamics.p-case-level-turn",
      "kind": "case",
      "marks": 4,
      "level": "easy",
      "passage": "A 1000 kg car takes a level circular turn of radius 50 m at 10 m s⁻¹. Take $g = 10$ m s⁻².",
      "parts": [
        {
          "kind": "mcq",
          "id": "circular-dynamics.p-case-level-turn-1",
          "question": "The centripetal force needed is",
          "options": [
            {
              "text": "500 N",
              "feedback": "$100\\,000/50 = 2000$."
            },
            {
              "text": "200 N",
              "feedback": "Square the speed."
            },
            {
              "text": "2000 N",
              "correct": true,
              "feedback": "$mv^2/r = 1000 \\times 100/50$."
            },
            {
              "text": "10 000 N",
              "feedback": "That's the weight."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "circular-dynamics.p-case-level-turn-2",
          "question": "On a level road this force is provided by",
          "options": [
            {
              "text": "the weight",
              "feedback": "Weight is vertical."
            },
            {
              "text": "the engine",
              "feedback": "The inward force comes from friction."
            },
            {
              "text": "the normal force",
              "feedback": "It's vertical on a level road."
            },
            {
              "text": "friction between the tyres and road",
              "correct": true,
              "feedback": "It acts towards the centre."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "circular-dynamics.p-case-level-turn-3",
          "question": "The least coefficient of friction needed is",
          "options": [
            {
              "text": "0.5",
              "feedback": "Divide the centripetal force by the weight."
            },
            {
              "text": "2",
              "feedback": "2000 ÷ 10 000 = 0.2."
            },
            {
              "text": "0.02",
              "feedback": "The weight is 10 000 N."
            },
            {
              "text": "0.2",
              "correct": true,
              "feedback": "2000 ÷ 10 000."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "circular-dynamics.p-case-level-turn-4",
          "question": "If the speed doubles, the centripetal force needed becomes",
          "options": [
            {
              "text": "2000 N",
              "feedback": "Faster turns need more force."
            },
            {
              "text": "16 000 N",
              "feedback": "Four times, not eight."
            },
            {
              "text": "8000 N",
              "correct": true,
              "feedback": "It goes as $v^2$."
            },
            {
              "text": "4000 N",
              "feedback": "Force ∝ $v^2$, so four times."
            }
          ]
        }
      ]
    },
    {
      "id": "circular-dynamics.p-case-banked",
      "kind": "case",
      "marks": 4,
      "level": "average",
      "passage": "A curve of radius 40 m is banked so that $\\tan\\theta = 0.25$. Take $g = 10$ m s⁻².",
      "parts": [
        {
          "kind": "mcq",
          "id": "circular-dynamics.p-case-banked-1",
          "question": "The speed at which no friction is needed is",
          "options": [
            {
              "text": "100 m s⁻¹",
              "feedback": "Take the square root."
            },
            {
              "text": "10 m s⁻¹",
              "correct": true,
              "feedback": "$\\sqrt{40 \\times 10 \\times 0.25}$."
            },
            {
              "text": "20 m s⁻¹",
              "feedback": "$\\sqrt{100} = 10$."
            },
            {
              "text": "5 m s⁻¹",
              "feedback": "$rg\\tan\\theta = 100$."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "circular-dynamics.p-case-banked-2",
          "question": "At this speed the centripetal force comes from",
          "options": [
            {
              "text": "the weight",
              "feedback": "The weight is vertical."
            },
            {
              "text": "the vertical component of the normal force",
              "feedback": "That balances the weight."
            },
            {
              "text": "friction",
              "feedback": "No friction is needed at this speed."
            },
            {
              "text": "the horizontal component of the normal force",
              "correct": true,
              "feedback": "That's the purpose of banking."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "circular-dynamics.p-case-banked-3",
          "question": "A car going slower than this tends to",
          "options": [
            {
              "text": "roll over",
              "feedback": "It tends to slide down."
            },
            {
              "text": "move in a straight line",
              "feedback": "It tends to slip inwards."
            },
            {
              "text": "slide up the slope",
              "feedback": "That's when going too fast."
            },
            {
              "text": "slide down the slope",
              "correct": true,
              "feedback": "Too much inward push, so friction must act up the slope."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "circular-dynamics.p-case-banked-4",
          "question": "Banking roads helps because it",
          "options": [
            {
              "text": "removes the need for centripetal force",
              "feedback": "Centripetal force is still needed."
            },
            {
              "text": "makes the radius larger",
              "feedback": "The radius stays the same."
            },
            {
              "text": "reduces the need for friction and tyre wear",
              "correct": true,
              "feedback": "The normal force does the job."
            },
            {
              "text": "increases the car's weight",
              "feedback": "Weight doesn't change."
            }
          ]
        }
      ]
    },
    {
      "id": "circular-dynamics.p-case-vertical",
      "kind": "case",
      "marks": 4,
      "level": "difficult",
      "passage": "A 0.5 kg ball on a 1 m string is whirled in a vertical circle. At the top its speed is 4 m s⁻¹. Take $g = 10$ m s⁻².",
      "parts": [
        {
          "kind": "mcq",
          "id": "circular-dynamics.p-case-vertical-1",
          "question": "The tension at the top is",
          "options": [
            {
              "text": "5 N",
              "feedback": "$0.5 \\times 6 = 3$."
            },
            {
              "text": "3 N",
              "correct": true,
              "feedback": "$m(v^2/r - g) = 0.5(16 - 10)$."
            },
            {
              "text": "13 N",
              "feedback": "At the top, gravity helps provide the centripetal force."
            },
            {
              "text": "8 N",
              "feedback": "Subtract $mg$ from $mv^2/r$."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "circular-dynamics.p-case-vertical-2",
          "question": "Its speed at the bottom is about",
          "options": [
            {
              "text": "4 m s⁻¹",
              "feedback": "It speeds up falling 2 m."
            },
            {
              "text": "7.5 m s⁻¹",
              "correct": true,
              "feedback": "$v^2 = 16 + 2 \\times 10 \\times 2 = 56$."
            },
            {
              "text": "10 m s⁻¹",
              "feedback": "$\\sqrt{56} \\approx 7.5$."
            },
            {
              "text": "6 m s⁻¹",
              "feedback": "Use $v^2 = u^2 + 2g(2r)$."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "circular-dynamics.p-case-vertical-3",
          "question": "The tension at the bottom is",
          "options": [
            {
              "text": "5 N",
              "feedback": "The string must also supply the centripetal force."
            },
            {
              "text": "33 N",
              "correct": true,
              "feedback": "$m(g + v^2/r) = 0.5(10 + 56)$."
            },
            {
              "text": "23 N",
              "feedback": "0.5 × 66 = 33."
            },
            {
              "text": "28 N",
              "feedback": "Add $mg$ at the bottom."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "circular-dynamics.p-case-vertical-4",
          "question": "The least speed at the top for the string to stay taut is",
          "options": [
            {
              "text": "zero",
              "feedback": "Below $\\sqrt{gr}$ the string goes slack."
            },
            {
              "text": "10 m s⁻¹",
              "feedback": "Take the square root of $gr$."
            },
            {
              "text": "4 m s⁻¹",
              "feedback": "It can be a little slower than this."
            },
            {
              "text": "about 3.2 m s⁻¹",
              "correct": true,
              "feedback": "$\\sqrt{gr} = \\sqrt{10}$."
            }
          ]
        }
      ]
    },
  ],
  // practice-bank:end
};
