import type { Topic } from "../../schema";
import { ar } from "../shared";

export const capillarity: Topic = {
  id: "capillarity",
  title: "Angle of contact and capillary rise",
  summary: "Oil climbs a diya's cotton wick, water beads on a lotus leaf, and mercury sinks in a thin tube. One angle explains all three.",
  minutes: 13,
  screens: [
    {
      type: "hook",
      messages: ["In a diya, the oil sits in the clay lamp, yet the flame burns at the top of the cotton wick."],
      question: {
        kind: "mcq",
        id: "capillarity.wick",
        question: "How does the oil get up to the flame?",
        options: [
          {
            text: "It climbs the narrow gaps between the cotton fibres, pulled by surface tension",
            correct: true,
            feedback: "Yes. The fibres form tiny tubes that the oil wets, and surface tension draws it upward against gravity.",
          },
          { text: "The flame's heat sucks it up", feedback: "The wick soaks up oil even before you light it. Surface tension does the lifting." },
          { text: "Air pressure pushes it up", feedback: "Air presses equally on the oil in the lamp and in the wick. The rise comes from surface tension in narrow gaps." },
        ],
      },
    },
    {
      type: "name-it",
      term: "Angle of contact",
      statement:
        "The angle $\\theta$ between the tangent to the liquid surface at the point of contact and the solid surface, measured inside the liquid. Acute ($\\theta < 90°$): the liquid wets the solid (water on glass, kerosene on almost anything). Obtuse: it doesn't (water on a lotus leaf or wax, mercury on glass).",
      formula: "S_{la}\\cos\\theta + S_{sl} = S_{sa}",
    },
    {
      type: "chat",
      messages: [
        "Soaps and detergents are **wetting agents**: they make $\\theta$ small so water spreads into fabric. Waterproofing sprays do the opposite, making $\\theta$ large.",
        "In a narrow glass tube, water wets the walls and forms a concave meniscus. The pressure just under that curved surface is lower than atmospheric, so water is pushed up the tube until the column's weight balances it.",
      ],
    },
    {
      type: "name-it",
      term: "Capillary rise",
      statement:
        "Height $h$ to which a liquid rises in a tube of radius $a$. The narrower the tube, the higher the rise. If $\\theta$ is obtuse ($\\cos\\theta < 0$), $h$ is negative: the liquid is depressed, as mercury is in glass.",
      formula: "h = \\frac{2S\\cos\\theta}{\\rho g a}",
    },
    {
      type: "derivation",
      title: "Capillary rise",
      steps: [
        "Water rises to height $h$ in a tube of radius $a$. Its surface is curved and meets the glass at contact angle $\\theta$.",
        "The curved surface is part of a sphere of radius $r = a/\\cos\\theta$. Just below it, the pressure is lower than the air above by $\\frac{2S}{r} = \\frac{2S\\cos\\theta}{a}$.",
        "At the level of the flat water outside, the pressure is atmospheric, $P_a$, both outside and inside the tube. Inside, that's the pressure under the curved surface plus the column: $P_a - \\frac{2S\\cos\\theta}{a} + h\\rho g = P_a$.",
        "So $h\\rho g = \\frac{2S\\cos\\theta}{a}$.",
      ],
      result: "h = \\frac{2S\\cos\\theta}{\\rho g a}",
    },
    {
      type: "predict",
      question: {
        kind: "mcq",
        id: "capillarity.rise",
        question: "A clean glass tube of radius 0.50 mm stands in water ($S = 0.073$ N m⁻¹, $\\theta \\approx 0$, $g = 9.8$ m s⁻²). How high does the water rise?",
        options: [
          { text: "About 3.0 cm", correct: true, feedback: "Yes. $h = 2 \\times 0.073/(1000 \\times 9.8 \\times 5.0 \\times 10^{-4}) \\approx 0.030$ m." },
          { text: "About 3.0 mm", feedback: "Check the radius: 0.50 mm $= 5.0 \\times 10^{-4}$ m." },
          { text: "About 30 cm", feedback: "That would need a tube ten times narrower." },
        ],
      },
    },
    {
      type: "trap",
      messages: ["You dip the same glass tube in mercury instead of water."],
      question: {
        kind: "mcq",
        id: "capillarity.mercury",
        question: "What does the mercury do in the tube?",
        options: [
          {
            text: "It stands lower inside the tube than outside, with a convex surface",
            correct: true,
            feedback: "Yes. Mercury doesn't wet glass: $\\theta$ is obtuse, $\\cos\\theta < 0$, so $h$ is negative.",
          },
          { text: "It rises, but less than water because it's denser", feedback: "It doesn't rise at all. With an obtuse contact angle the level drops." },
          { text: "It stays level with the outside", feedback: "Surface tension still acts, but it pulls the mercury down, not up." },
        ],
      },
    },
    {
      type: "worked",
      problem: "How narrow must a glass tube be for water to rise 15 cm in it? ($S = 0.073$ N m⁻¹, $\\theta \\approx 0$, $\\rho = 1000$ kg m⁻³, $g = 9.8$ m s⁻²)",
      steps: [
        "Rearrange $h = \\frac{2S\\cos\\theta}{\\rho g a}$ for the radius: $a = \\frac{2S\\cos\\theta}{\\rho g h}$.",
        "$a = \\frac{2 \\times 0.073 \\times 1}{1000 \\times 9.8 \\times 0.15}$ $= \\frac{0.146}{1470}$.",
        "$a \\approx 1.0 \\times 10^{-4}$ m.",
      ],
      answer: "A radius of about 0.1 mm, as fine as the gaps between cotton fibres in a wick.",
    },
    {
      type: "explain-it",
      id: "capillarity.explain-narrow",
      prompt: "Why does water rise higher in a narrower capillary tube?",
      modelAnswer:
        "The upward pull comes from surface tension acting along the circumference of the meniscus, which is proportional to the radius $a$. The weight of the raised column is proportional to its cross-sectional area, $\\pi a^2$, times $h$. Balancing $2\\pi a S\\cos\\theta = \\pi a^2 h\\rho g$ gives $h \\propto 1/a$. Halving the radius halves the pull but quarters the weight of each centimetre of column, so the column must be twice as tall to balance.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "1-mark",
          kind: "written",
          id: "capillarity.exam-detergent",
          question: "Why are detergents added to water for washing clothes?",
          modelAnswer: "They reduce the angle of contact (act as wetting agents), so water spreads into and penetrates the fabric.",
        },
        {
          format: "assertion-reason",
          kind: "mcq",
          id: "capillarity.exam-ar-wet",
          question:
            "**Assertion (A):** Water wets glass but mercury does not.\n**Reason (R):** The angle of contact of water with glass is acute, while that of mercury with glass is obtuse.",
          options: ar(0, [
            "Correct. Acute contact angle means wetting; obtuse means not.",
            "R describes exactly what wetting means, so it does explain A.",
            "R is true: about 0° for water and about 140° for mercury.",
            "A is true: water spreads on clean glass, mercury beads up.",
          ]),
        },
        {
          format: "short-answer",
          kind: "written",
          id: "capillarity.exam-other-liquid",
          question:
            "Water ($S = 0.073$ N m⁻¹, $\\rho = 1000$ kg m⁻³) rises 4.0 cm in a capillary tube. How high will a liquid with $S = 0.025$ N m⁻¹ and $\\rho = 800$ kg m⁻³ rise in the same tube? (Take $\\theta \\approx 0$ for both.)",
          modelAnswer:
            "$h \\propto S/\\rho$ for the same tube.\n$h_2 = 4.0 \\times (0.025/0.073) \\times (1000/800)$ $\\approx 1.7$ cm.",
        },
        {
          format: "challenge",
          kind: "mcq",
          id: "capillarity.exam-short-tube",
          question: "Water would rise 6 cm in a capillary tube, but the tube sticks out of the water by only 4 cm. What happens?",
          options: [
            {
              text: "Water rises to the top and stops; the meniscus becomes flatter (larger radius of curvature)",
              correct: true,
              feedback: "Yes. It doesn't overflow. The meniscus adjusts so that $2S/R = h\\rho g$ for $h = 4$ cm.",
            },
            { text: "Water overflows from the top like a fountain", feedback: "That would be perpetual motion. The meniscus just flattens." },
            { text: "Water doesn't rise at all", feedback: "It rises to the top: there's enough pull for 6 cm." },
            { text: "Water rises 4 cm and then drains back down", feedback: "It stays at the top, with a flatter meniscus." },
          ],
        },
      ],
    },
    {
      type: "cheatsheet",
      definitions: [
        { term: "Angle of contact", meaning: "Angle between the liquid surface and the solid, measured inside the liquid." },
      ],
      formulas: [
        { tex: "h = \\frac{2S\\cos\\theta}{\\rho g a}", note: "Capillary rise in a tube of radius $a$.", units: "m" },
        { tex: "S_{la}\\cos\\theta + S_{sl} = S_{sa}", note: "Balance at the contact line." },
      ],
      points: [
        "Acute $\\theta$: liquid wets (water on glass) and rises. Obtuse: doesn't wet (mercury), falls.",
        "Narrower tube → higher rise ($h \\propto 1/a$).",
        "Detergents lower $\\theta$; waterproofing raises it.",
        "Tube shorter than $h$: no overflow; the meniscus flattens.",
      ],
      mistakes: [
        "Don't expect water to overflow from a short capillary.",
        "Don't forget $\\cos\\theta < 0$ for mercury.",
      ],
      examTips: [
        "Use radius, not diameter, in $h$.",
        "Mention the sign of $\\cos\\theta$ for mercury.",
      ],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "capillarity.p-mercury",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "Mercury falls in a glass capillary tube because",
      "options": [
        {
          "text": "its angle of contact with glass is obtuse",
          "correct": true,
          "feedback": "Cohesion beats adhesion, giving a convex meniscus."
        },
        {
          "text": "it has no surface tension",
          "feedback": "Mercury has a large surface tension."
        },
        {
          "text": "it is very dense",
          "feedback": "Density affects how far, not whether it falls."
        },
        {
          "text": "glass repels all liquids",
          "feedback": "Water rises in glass."
        }
      ]
    },
    {
      "id": "capillarity.p-rise-calc",
      "kind": "written",
      "marks": 3,
      "level": "average",
      "question": "How high does water rise in a clean glass capillary of radius 0.5 mm? Take $S = 0.072$ N m⁻¹, the angle of contact as zero, $\\rho = 1000$ kg m⁻³ and $g = 10$ m s⁻². How high would it rise in a tube of half the radius?",
      "modelAnswer": "The height of capillary rise is $h = \\dfrac{2S\\cos\\theta}{r\\rho g}$, with $\\cos\\theta = 1$ for clean glass.\nSo $h = \\dfrac{2 \\times 0.072}{0.5 \\times 10^{-3} \\times 1000 \\times 10} \\approx 0.029$ m, about 2.9 cm.\nThe rise is inversely proportional to the radius, so in a tube of half the radius it doubles to about 5.8 cm."
    },
    {
      "id": "capillarity.p-rise-derive",
      "kind": "written",
      "marks": 5,
      "level": "difficult",
      "question": "(a) Derive an expression for the height to which a liquid rises in a capillary tube. (b) Explain why mercury is depressed in glass. (c) What happens if the tube is shorter than this height?",
      "modelAnswer": "(a) Surface tension acts along the circle of contact of length $2\\pi r$, at angle $\\theta$ to the wall, so its upward component is $2\\pi rS\\cos\\theta$.\nThis supports the weight of the liquid column raised, $\\pi r^2h\\rho g$ (neglecting the small meniscus).\nEquating gives the capillary rise $h = \\dfrac{2S\\cos\\theta}{r\\rho g}$, which is larger in narrower tubes.\n(b) For mercury in glass the angle of contact is obtuse, so $\\cos\\theta$ is negative and $h$ is negative: the level falls.\n(c) If the tube is too short, the liquid does not overflow: it rises to the top and the meniscus flattens (its radius of curvature grows) until the forces balance."
    },
    {
      "id": "capillarity.p-ar-narrow",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "**Assertion (A):** Water rises higher in a wider capillary tube.\n**Reason (R):** The height of capillary rise is directly proportional to the radius of the tube.",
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
          "feedback": "A is false: narrower tubes give a greater rise."
        },
        {
          "text": "Both A and R are false.",
          "correct": true,
          "feedback": "Correct. Both are false: $h = 2S\\cos\\theta/r\\rho g$, so $h \\propto 1/r$."
        }
      ],
      "form": "assertion-reason"
    },
    {
      "id": "capillarity.p-case-capillary",
      "kind": "case",
      "marks": 4,
      "level": "difficult",
      "passage": "Water rises in a narrow glass tube by $h = \\dfrac{2S\\cos\\theta}{r\\rho g}$. Take $S = 0.072$ N m⁻¹, $\\theta = 0$, $\\rho = 1000$ kg m⁻³ and $g = 10$ m s⁻².",
      "parts": [
        {
          "kind": "mcq",
          "id": "capillarity.p-case-capillary-1",
          "question": "In a tube of radius 0.5 mm, water rises about",
          "options": [
            {
              "text": "0.29 cm",
              "feedback": "$0.144/5 = 0.029$ m."
            },
            {
              "text": "2.9 cm",
              "correct": true,
              "feedback": "$0.144/(0.0005 \\times 10^4)$."
            },
            {
              "text": "29 cm",
              "feedback": "Check the powers of ten."
            },
            {
              "text": "1.4 cm",
              "feedback": "Use $2S$."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "capillarity.p-case-capillary-2",
          "question": "In a tube of half that radius, it rises",
          "options": [
            {
              "text": "half as high",
              "feedback": "Narrower tubes give higher rise."
            },
            {
              "text": "the same",
              "feedback": "It depends on r."
            },
            {
              "text": "twice as high",
              "correct": true,
              "feedback": "$h \\propto 1/r$."
            },
            {
              "text": "four times as high",
              "feedback": "It's $1/r$, not $1/r^2$."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "capillarity.p-case-capillary-3",
          "question": "If the water is warmer (lower surface tension), it rises",
          "options": [
            {
              "text": "not at all",
              "feedback": "It still rises, just less."
            },
            {
              "text": "the same",
              "feedback": "It depends on S."
            },
            {
              "text": "less high",
              "correct": true,
              "feedback": "$h \\propto S$."
            },
            {
              "text": "higher",
              "feedback": "Lower S, lower rise."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "capillarity.p-case-capillary-4",
          "question": "If the tube is shorter than $h$, the water",
          "options": [
            {
              "text": "overflows like a fountain",
              "feedback": "It can't overflow."
            },
            {
              "text": "doesn't rise at all",
              "feedback": "It rises to the top."
            },
            {
              "text": "boils",
              "feedback": "No heating is involved."
            },
            {
              "text": "rises to the top and its meniscus flattens; it doesn't overflow",
              "correct": true,
              "feedback": "The radius of curvature adjusts."
            }
          ]
        }
      ]
    },
  ],
  // practice-bank:end
};
