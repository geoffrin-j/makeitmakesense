import type { Topic } from "../../schema";
import { ar } from "../shared";

export const pressure: Topic = {
  id: "pressure",
  title: "Pressure and Pascal's law",
  summary: "A woman in stilettos can dent a floor that an elephant walks on safely. It's all about area.",
  minutes: 12,
  screens: [
    {
      type: "hook",
      messages: ["You cut a tomato with a sharp knife, then with a blunt one, pushing just as hard each time."],
      question: {
        kind: "mcq",
        id: "pressure.knife",
        question: "Why does the sharp knife cut so much more easily?",
        options: [
          {
            text: "The same force acts on a much smaller area, so the pressure is much larger",
            correct: true,
            feedback: "Yes. A sharp edge is very thin, so your push is concentrated. That large force per unit area breaks the skin.",
          },
          { text: "A sharp knife applies more force", feedback: "You pushed just as hard. What changed is the area the force is spread over." },
          { text: "A sharp knife has less friction", feedback: "Friction isn't the main story. The thin edge concentrates the same force on a tiny area." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "Force alone doesn't decide how much damage a push does. What matters is how concentrated it is: a sharp edge puts the whole push onto a tiny area.",
      ],
    },
    {
      type: "name-it",
      term: "Pressure",
      statement:
        "The normal force per unit area. Its SI unit is the pascal (1 Pa = 1 N m⁻²); also 1 atm $= 1.01 \\times 10^5$ Pa and 1 bar $= 10^5$ Pa. Pressure is a **scalar**: it has no direction of its own.",
      formula: "P = \\frac{F}{A}",
    },
    {
      type: "predict",
      messages: [
        "A 45 kg woman stands on one stiletto heel of area 1.0 cm². A 4000 kg elephant stands on four feet, each 0.10 m². Take $g = 10$ m s⁻².",
      ],
      question: {
        kind: "mcq",
        id: "pressure.stiletto",
        question: "Who presses harder on the floor?",
        options: [
          {
            text: "The woman, about 45 times harder",
            correct: true,
            feedback: "Yes. Heel: $450/10^{-4} = 4.5 \\times 10^6$ Pa. Elephant: $40\\,000/0.40 = 1.0 \\times 10^5$ Pa. That's why stilettos are banned on some wooden floors.",
          },
          { text: "The elephant: it's far heavier", feedback: "It's far heavier, but its weight spreads over 0.40 m². The heel puts 450 N on just $10^{-4}$ m²." },
          { text: "They're about equal", feedback: "Work out $F/A$ for each: $4.5 \\times 10^6$ Pa against $1.0 \\times 10^5$ Pa." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "Now a fluid at rest. It can't hold a sideways (shear) force, so the force it exerts on any surface is always **normal** to that surface.",
        "Picture a tiny wedge of water inside a tank. For it to stay still, the pushes on its faces must balance, which works only if the pressure on each face is the same."
      ],
    },
    {
      type: "name-it",
      term: "Pascal's law",
      statement:
        "In a fluid at rest, the pressure is the same at all points at the same height, and it acts equally in all directions.",
    },
    {
      type: "trap",
      messages: ["Water in a tank presses on a vertical side wall."],
      question: {
        kind: "mcq",
        id: "pressure.wall",
        question: "In which direction does the water push on the wall?",
        options: [
          { text: "Perpendicular to the wall, outwards", correct: true, feedback: "Yes. A fluid at rest can only push normally on a surface, whatever way the surface faces." },
          { text: "Straight down, because of gravity", feedback: "Gravity sets how big the pressure is, but the force on a surface from a still fluid is always normal to it." },
          { text: "Along the wall, upwards", feedback: "That would be a shear force. A fluid at rest can't exert one." },
        ],
      },
    },
    {
      type: "worked",
      problem: "A 2.0 kg brick measures 20 cm × 10 cm × 5 cm. Find the least and greatest pressure it can exert on the floor. ($g = 10$ m s⁻²)",
      steps: [
        "Its weight is the same whichever face is down: $mg = 20$ N.",
        "Least pressure on the biggest face, $0.20 \\times 0.10 = 0.020$ m²: $P = 20/0.020 = 1000$ Pa.",
        "Greatest on the smallest face, $0.10 \\times 0.05 = 0.005$ m²: $P = 20/0.005 = 4000$ Pa.",
      ],
      answer: "1000 Pa lying flat; 4000 Pa standing on its end.",
    },
    {
      type: "explain-it",
      id: "pressure.explain-level",
      prompt: "Explain why the pressure is the same at all points on a horizontal level in a liquid at rest.",
      modelAnswer:
        "Imagine a horizontal bar-shaped piece of the liquid. Its weight acts downward and is balanced vertically, so horizontally only the pressure forces on its two end faces act. Since the liquid is at rest, these must balance; the faces have equal area, so the pressures must be equal. If they weren't, there would be a net force and the liquid would flow.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "1-mark",
          kind: "written",
          id: "pressure.exam-atm",
          question: "Express 1 atmosphere and 1 bar in pascal.",
          modelAnswer: "1 atm $= 1.01 \\times 10^5$ Pa; 1 bar $= 10^5$ Pa.",
        },
        {
          format: "assertion-reason",
          kind: "mcq",
          id: "pressure.exam-ar-knife",
          question:
            "**Assertion (A):** A sharp knife cuts better than a blunt one.\n**Reason (R):** For the same force, a smaller area gives a greater pressure.",
          options: ar(0, [
            "Correct. The sharp edge's tiny area makes the pressure large.",
            "R is exactly why sharpness helps, so it does explain A.",
            "R is true: $P = F/A$.",
            "A is true: everyday experience.",
          ]),
        },
        {
          format: "short-answer",
          kind: "written",
          id: "pressure.exam-camel",
          question: "Why do camels have broad, flat feet, and why do sleepers under railway tracks help? Use the idea of pressure.",
          modelAnswer:
            "Both increase the area over which a weight acts, so the pressure on the ground ($P = F/A$) is reduced. A camel's broad feet keep it from sinking into soft sand; sleepers spread a train's weight over a large area so the track doesn't sink into the ground.",
        },
        {
          format: "challenge",
          kind: "mcq",
          id: "pressure.exam-brick",
          question: "A brick measuring 20 cm × 10 cm × 5 cm rests on a table. What is (largest possible pressure)/(smallest possible pressure) on the table?",
          options: [
            { text: "4", correct: true, feedback: "Yes. Same weight; largest face 200 cm², smallest 50 cm². $P \\propto 1/A$: $200/50 = 4$." },
            { text: "2", feedback: "Compare the largest face (20 × 10) with the smallest (10 × 5)." },
            { text: "1", feedback: "The weight is the same, but the contact area changes with the face." },
            { text: "8", feedback: "Areas are 200, 100 and 50 cm². The ratio of extremes is 4." },
          ],
        },
      ],
    },
    {
      type: "cheatsheet",
      definitions: [
        { term: "Pressure", meaning: "Normal force per unit area; a scalar; unit Pa." },
        { term: "Pascal's law", meaning: "In a fluid at rest, pressure is the same at the same height and acts equally in all directions." },
      ],
      formulas: [
        { tex: "P = \\frac{F}{A}", note: "1 atm $= 1.01 \\times 10^5$ Pa; 1 bar $= 10^5$ Pa.", units: "Pa = N m⁻²" },
      ],
      points: [
        "A fluid at rest pushes normal to any surface.",
        "Small area, large pressure: knives, needles, stilettos. Large area, small pressure: sleepers, camel feet.",
      ],
      mistakes: [
        "Don't treat pressure as a vector.",
        "Don't use the total area when the force acts on a small part.",
        "Don't forget to convert cm² to m² ($10^{-4}$).",
      ],
      examTips: [
        "Prove equal pressure along a horizontal line with a bar-shaped fluid element.",
        "Pressure has no direction; the force it produces is normal to the surface.",
      ],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "pressure.p-unit",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "The SI unit of pressure is the",
      "options": [
        {
          "text": "atmosphere",
          "feedback": "The atmosphere is a practical unit, not the SI unit."
        },
        {
          "text": "pascal (N m⁻²)",
          "correct": true,
          "feedback": "Pressure is force per unit area."
        },
        {
          "text": "joule",
          "feedback": "The joule is the unit of energy."
        },
        {
          "text": "newton",
          "feedback": "The newton is the unit of force."
        }
      ]
    },
    {
      "id": "pressure.p-pressure-full",
      "kind": "written",
      "marks": 5,
      "level": "easy",
      "question": "(a) Define pressure and give its SI unit. (b) What is atmospheric pressure, and what is its value at sea level? (c) Distinguish between absolute pressure and gauge pressure. (d) Derive $P = P_a + \\rho gh$ for a liquid.",
      "modelAnswer": "(a) Pressure is the normal force per unit area, $P = F/A$; its SI unit is the pascal (N m⁻²).\n(b) Atmospheric pressure is the pressure exerted by the weight of the air above us; at sea level it is about $1.01 \\times 10^5$ Pa (1 atm).\n(c) Absolute pressure is the total pressure, while gauge pressure is the pressure above atmospheric pressure, $P - P_a$.\n(d) Consider a column of liquid of cross-section $A$ and height $h$ below the surface; the forces on it must balance vertically.\nThe pressure force at its base equals the pressure force at the top plus its weight: $PA = P_aA + \\rho Ahg$, which gives $P = P_a + \\rho gh$."
    },
  ],
  // practice-bank:end
};
