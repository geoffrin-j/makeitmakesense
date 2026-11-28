import type { Topic } from "../../schema";
import { ar } from "../shared";

export const elasticApplications: Topic = {
  id: "elastic-applications",
  title: "Elasticity at work: ropes, beams and pillars",
  summary: "Why are girders shaped like the letter I? Why is a crane rope braided from thin wires? Elasticity answers both.",
  minutes: 12,
  screens: [
    {
      type: "hook",
      messages: ["Look at a railway track or a steel girder in a metro station: in cross-section it's shaped like the letter I."],
      question: {
        kind: "mcq",
        id: "elastic-applications.i-beam",
        question: "Why that shape?",
        options: [
          {
            text: "It resists bending well while using much less metal than a solid block",
            correct: true,
            feedback: "Yes. Depth is what fights bending. The I keeps the depth and wide flanges but removes metal from the middle, saving weight and cost.",
          },
          { text: "It's easier to roll in the factory", feedback: "Manufacturing isn't the reason. The I-shape gives the most bending stiffness for the least metal." },
          { text: "It looks good", feedback: "Engineers chose it for strength per kilogram, not looks." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "When a beam bends, its top is squeezed and its bottom stretched, while the middle hardly changes. So metal does the most good at the top and bottom, which is exactly where the I puts it.",
      ],
    },
    {
      type: "name-it",
      term: "Sag of a loaded beam",
      statement:
        "A beam of length $l$, breadth $b$ and depth $d$, supported near its ends and loaded by $W$ at the centre, sags by $\\delta$. To reduce sag: use a large $Y$, keep the span short, and above all increase the depth.",
      formula: "\\delta = \\frac{W l^3}{4 b d^3 Y}",
    },
    {
      type: "predict",
      messages: ["You double the depth $d$ of a beam, keeping everything else the same."],
      question: {
        kind: "mcq",
        id: "elastic-applications.depth",
        question: "What happens to the sag?",
        options: [
          { text: "It becomes $\\frac{1}{8}$", correct: true, feedback: "Yes. $\\delta \\propto 1/d^3$, so doubling the depth cuts the sag by $2^3 = 8$." },
          { text: "It halves", feedback: "That's what doubling the breadth does: $\\delta \\propto 1/b$. Depth enters as $d^3$." },
          { text: "It becomes $\\frac{1}{4}$", feedback: "Depth enters cubed, not squared." },
        ],
      },
      after: ["But a very deep, thin bar can twist sideways under a load that's slightly off-centre. That's **buckling**. The I-section's flanges prevent it."],
    },
    {
      type: "trap",
      messages: ["A wooden plank 20 cm wide and 2 cm thick bridges a drain. You can lay it flat, or stand it on its edge."],
      question: {
        kind: "mcq",
        id: "elastic-applications.plank",
        question: "Which way sags less, and by how much?",
        options: [
          {
            text: "On its edge, by a factor of 100",
            correct: true,
            feedback: "Yes. Flat: $b d^3 = 20 \\times 2^3 = 160$. On edge: $2 \\times 20^3 = 16\\,000$. The sag is 100 times smaller.",
          },
          { text: "Flat, because it's more stable", feedback: "Flat is more stable against tipping, but its depth is only 2 cm. Sag goes as $1/(bd^3)$." },
          { text: "Both the same: it's the same plank", feedback: "Same material and size, but depth and breadth swap, and depth counts cubed." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "Now a crane meant to lift 10 tonnes. Its steel rope must never be stretched past the elastic limit, or it would stay permanently longer.",
        "So the area must satisfy $A \\ge Mg/\\sigma_y$. For mild steel, $\\sigma_y \\approx 300 \\times 10^6$ Pa.",
      ],
    },
    {
      type: "predict",
      question: {
        kind: "mcq",
        id: "elastic-applications.crane",
        question: "What minimum radius does the 10-tonne rope need ($g = 9.8$ m s⁻²)?",
        options: [
          {
            text: "About 1 cm",
            correct: true,
            feedback: "Yes. $A \\ge 10^4 \\times 9.8/(3 \\times 10^8) = 3.3 \\times 10^{-4}$ m², so $r \\approx 1.0$ cm. With a safety factor of 10 on the load, about 3 cm.",
          },
          { text: "About 1 mm", feedback: "Check: $A = 3.3 \\times 10^{-4}$ m² gives $r = \\sqrt{A/\\pi} \\approx 0.01$ m." },
          { text: "About 10 cm", feedback: "That's far thicker than needed. Work out $A = Mg/\\sigma_y$ first." },
        ],
      },
      after: ["A solid 3 cm steel rod would be stiff as a pole. So crane ropes are braided from many thin wires, like a plait, which makes them flexible, easy to make, and strong."],
    },
    {
      type: "worked",
      problem: "A beam sags 2 mm under a load at its centre. It is replaced by one of the same material and breadth, but twice as long and twice as deep. What is the new sag under the same load?",
      steps: [
        "$\\delta = \\frac{Wl^3}{4bd^3Y}$, so $\\delta \\propto \\frac{l^3}{d^3}$ when $W$, $b$ and $Y$ are fixed.",
        "Doubling $l$ multiplies the sag by $2^3 = 8$. Doubling $d$ divides it by $2^3 = 8$.",
        "The two effects cancel exactly.",
      ],
      answer: "Still 2 mm. Depth is as powerful as length, which is why deep beams are used for long spans.",
    },
    {
      type: "explain-it",
      id: "elastic-applications.explain-pillar",
      prompt: "Why does a pillar with broad, spread-out ends carry more load than one with rounded ends?",
      modelAnswer:
        "With rounded ends, the load presses on a small contact area, so the stress there is very large and the pillar can also tip or buckle more easily. Broad, distributed ends spread the load over a larger area, keeping the stress lower and holding the pillar steady, so it can carry a larger load before failing.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "1-mark",
          kind: "written",
          id: "elastic-applications.exam-rope",
          question: "Why are crane ropes made of many thin wires twisted together instead of one thick wire?",
          modelAnswer: "For flexibility, ease of manufacture and strength; a single thick wire of the same strength would be practically a rigid rod.",
        },
        {
          format: "assertion-reason",
          kind: "mcq",
          id: "elastic-applications.exam-ar-depth",
          question:
            "**Assertion (A):** To reduce the bending of a beam, increasing its depth is more effective than increasing its breadth.\n**Reason (R):** The sag of a beam is proportional to $1/(bd^3)$.",
          options: ar(0, [
            "Correct. Depth enters cubed, breadth only to the first power.",
            "R is exactly why depth wins, so it does explain A.",
            "R is true: $\\delta = Wl^3/(4bd^3Y)$.",
            "A is true: that's why beams are deep rather than wide.",
          ]),
        },
        {
          format: "short-answer",
          kind: "written",
          id: "elastic-applications.exam-crane-5t",
          question: "A crane is to lift 5.0 tonnes. Find the minimum radius of its steel rope if the yield strength is $3.0 \\times 10^8$ Pa. ($g = 9.8$ m s⁻²)",
          modelAnswer:
            "$A \\ge Mg/\\sigma_y$ $= (5000 \\times 9.8)/(3.0 \\times 10^8)$ $= 1.6 \\times 10^{-4}$ m².\n$r = \\sqrt{A/\\pi} \\approx 7.2 \\times 10^{-3}$ m, about 0.7 cm (larger in practice, for a safety margin).",
        },
        {
          format: "challenge",
          kind: "mcq",
          id: "elastic-applications.exam-span",
          question: "A bridge beam's span is doubled, keeping the same cross-section and the same central load. Its sag becomes:",
          options: [
            { text: "8 times", correct: true, feedback: "Yes. $\\delta \\propto l^3$: $2^3 = 8$. Short spans matter." },
            { text: "2 times", feedback: "The span enters as $l^3$." },
            { text: "4 times", feedback: "Cubed, not squared." },
            { text: "Half", feedback: "A longer beam bends more, not less." },
          ],
        },
      ],
    },
    {
      type: "cheatsheet",
      definitions: [
        { term: "Bending (sag) of a beam", meaning: "The downward deflection $\\delta$ at the middle of a beam supported at its ends and loaded at the centre." },
        { term: "Yield strength", meaning: "The maximum stress a material can bear without permanent (plastic) deformation." },
      ],
      formulas: [
        { tex: "\\delta = \\frac{Wl^3}{4bd^3Y}", note: "Sag of a beam loaded at the centre.", units: "m" },
        { tex: "A \\ge \\frac{Mg}{\\sigma_y}", note: "Minimum rope area for load $Mg$.", units: "m²" },
      ],
      points: [
        "Depth reduces sag most ($\\propto d^{-3}$); breadth only $\\propto b^{-1}$; span $\\propto l^3$.",
        "I-section: depth and stiffness with less metal; resists buckling.",
        "Crane ropes are braided from thin wires for flexibility.",
        "Pillars with distributed ends carry more load than rounded ones.",
      ],
      mistakes: [
        "Don't think a wider beam beats a deeper one; depth enters cubed.",
        "Don't design a rope right at the yield strength; add a safety factor.",
      ],
      examTips: [
        "Add a safety factor to rope calculations.",
        "Explain the I-beam with $\\delta \\propto 1/(bd^3)$.",
      ],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "elastic-applications.p-rope-size",
      "kind": "written",
      "marks": 2,
      "level": "difficult",
      "question": "A steel rope must lift a 5000 kg load. The yield strength of the steel is $2.5 \\times 10^8$ Pa. Find the least radius of the rope. Take $g = 10$ m s⁻².",
      "modelAnswer": "The stress must stay below the yield strength, so the area must be at least $A = \\dfrac{mg}{\\sigma_y} = \\dfrac{5 \\times 10^4}{2.5 \\times 10^8} = 2 \\times 10^{-4}$ m².\nSo the radius must be at least $r = \\sqrt{A/\\pi} \\approx 8 \\times 10^{-3}$ m, about 0.8 cm (in practice a much thicker rope is used for safety)."
    },
    {
      "id": "elastic-applications.p-beam-sag",
      "kind": "written",
      "marks": 3,
      "level": "difficult",
      "question": "The sag of a beam loaded at its centre is $\\delta = \\dfrac{Wl^3}{4bd^3Y}$. How does the sag change if (a) the depth is doubled, (b) the breadth is doubled, (c) the length is doubled? What does this tell engineers?",
      "modelAnswer": "(a) Sag is proportional to $1/d^3$, so doubling the depth reduces it to one-eighth.\n(b) Sag is proportional to $1/b$, so doubling the breadth only halves it; (c) sag is proportional to $l^3$, so doubling the length makes it eight times larger.\nSo beams are made deep rather than wide (like I-sections) and long spans need extra support."
    },
    {
      "id": "elastic-applications.p-mountain",
      "kind": "written",
      "marks": 5,
      "level": "difficult",
      "question": "The rock at the base of a mountain flows (deforms plastically) when the stress exceeds about $3 \\times 10^8$ Pa. The density of rock is about 3000 kg m⁻³. (a) Estimate the greatest possible height of a mountain on Earth. (b) Explain why. (c) Give two other examples of elasticity in design.",
      "modelAnswer": "(a) A column of rock of height $h$ presses on its base with a stress $h\\rho g$.\nThis must stay below the flow limit, so $h\\rho g \\le 3 \\times 10^8$ Pa.\nTherefore $h \\le \\dfrac{3 \\times 10^8}{3000 \\times 10} = 10^4$ m, about 10 km; this is why no mountain on Earth is much higher than Mount Everest (8.8 km).\n(b) A taller mountain would make the rock at its base flow and sink, lowering the mountain.\n(c) Crane ropes are made thick enough that the stress stays well below the yield strength, and bridge girders use I-sections to resist bending with less material."
    },
    {
      "id": "elastic-applications.p-ar-ibeam",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "**Assertion (A):** Girders for bridges are made with an I-shaped cross-section.\n**Reason (R):** Increasing the breadth of a beam reduces its bending more than increasing its depth.",
      "options": [
        {
          "text": "Both A and R are true, and R is the correct explanation of A.",
          "feedback": "R is false, so it can't explain A."
        },
        {
          "text": "Both A and R are true, but R is not the correct explanation of A.",
          "feedback": "R is false. Depth matters far more: sag goes as $1/d^3$ but only $1/b$."
        },
        {
          "text": "A is true, but R is false.",
          "correct": true,
          "feedback": "Correct. A is true, but R is false. Depth matters far more: sag goes as $1/d^3$ but only $1/b$."
        },
        {
          "text": "Both A and R are false.",
          "feedback": "A is true."
        }
      ],
      "form": "assertion-reason"
    },
    {
      "id": "elastic-applications.p-case-beam",
      "kind": "case",
      "marks": 4,
      "level": "difficult",
      "passage": "The sag of a beam supported at its ends and loaded at the centre is $\\delta = \\dfrac{Wl^3}{4bd^3Y}$, where $l$ is the length, $b$ the breadth and $d$ the depth.",
      "parts": [
        {
          "kind": "mcq",
          "id": "elastic-applications.p-case-beam-1",
          "question": "Doubling the depth changes the sag by a factor of",
          "options": [
            {
              "text": "1/2",
              "feedback": "Depth is cubed."
            },
            {
              "text": "8",
              "feedback": "Deeper beams sag less."
            },
            {
              "text": "1/4",
              "feedback": "It's $d^3$."
            },
            {
              "text": "1/8",
              "correct": true,
              "feedback": "$\\delta \\propto 1/d^3$."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "elastic-applications.p-case-beam-2",
          "question": "Doubling the breadth changes the sag by a factor of",
          "options": [
            {
              "text": "2",
              "feedback": "Wider beams sag less."
            },
            {
              "text": "1/4",
              "feedback": "$\\delta \\propto 1/b$."
            },
            {
              "text": "1/2",
              "correct": true,
              "feedback": "$\\delta \\propto 1/b$."
            },
            {
              "text": "1/8",
              "feedback": "Breadth isn't cubed."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "elastic-applications.p-case-beam-3",
          "question": "Doubling the length changes the sag by a factor of",
          "options": [
            {
              "text": "4",
              "feedback": "It's $l^3$."
            },
            {
              "text": "8",
              "correct": true,
              "feedback": "$\\delta \\propto l^3$."
            },
            {
              "text": "2",
              "feedback": "Length is cubed."
            },
            {
              "text": "1/8",
              "feedback": "Longer beams sag more."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "elastic-applications.p-case-beam-4",
          "question": "For the same amount of material, the best beam is",
          "options": [
            {
              "text": "as long as possible",
              "feedback": "Longer beams sag much more."
            },
            {
              "text": "a solid square",
              "feedback": "Moving material to the top and bottom is better."
            },
            {
              "text": "wide and thin",
              "feedback": "Breadth helps much less than depth."
            },
            {
              "text": "deep and narrow, like an I-section",
              "correct": true,
              "feedback": "Depth reduces sag the most."
            }
          ]
        }
      ]
    },
  ],
  // practice-bank:end
};
