import type { Topic } from "../../schema";
import { ar } from "../shared";

export const surfaceTension: Topic = {
  id: "surface-tension",
  title: "Surface tension, drops and bubbles",
  summary: "A steel needle can rest on water, and small drops are perfect spheres. A liquid's surface acts like a stretched skin.",
  minutes: 14,
  screens: [
    {
      type: "hook",
      messages: ["Lay a dry steel needle gently on still water. Steel is about 8 times denser than water."],
      question: {
        kind: "mcq",
        id: "surface-tension.needle",
        question: "What happens?",
        options: [
          {
            text: "It can rest on the surface, which dips slightly under it",
            correct: true,
            feedback: "Yes. The surface behaves like a stretched skin. Pond skaters walk on it the same way.",
          },
          { text: "It sinks at once: it's denser than water", feedback: "Push it under and it sinks. Laid gently, the surface holds it up." },
          { text: "It floats because of buoyancy, like a ship", feedback: "A needle displaces too little water to float that way. The surface itself supports it." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "A molecule deep inside a liquid is pulled equally on all sides by its neighbours. A molecule at the surface has neighbours only on one side.",
        "So surface molecules have extra energy compared with those inside. Making more surface takes work, which is why a liquid keeps its surface area as small as it can.",
      ],
    },
    {
      type: "name-it",
      term: "Surface tension",
      statement:
        "The force per unit length acting in the plane of a liquid surface, along any line drawn in it. It equals the surface energy per unit area. Unit N m⁻¹ (= J m⁻²). Water at 20 °C: 0.073 N m⁻¹; mercury: 0.44 N m⁻¹. It falls as temperature rises.",
      formula: "S = \\frac{F}{l} = \\frac{\\text{surface energy}}{\\text{area}}",
    },
    {
      type: "trap",
      messages: ["A soap film is stretched across a wire frame with a sliding wire 5.0 cm long. The soap solution's surface tension is 0.030 N m⁻¹."],
      question: {
        kind: "mcq",
        id: "surface-tension.film",
        question: "What force holds the slider in place?",
        options: [
          { text: "$3.0 \\times 10^{-3}$ N", correct: true, feedback: "Yes. A film has two surfaces, front and back: $F = 2Sl = 2 \\times 0.030 \\times 0.050$." },
          { text: "$1.5 \\times 10^{-3}$ N", feedback: "That counts one surface. A soap film has two, so $F = 2Sl$." },
          { text: "0.60 N", feedback: "That's $S/l$. The force is surface tension times length, twice over for two surfaces: $F = 2Sl$." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "For a given volume, a sphere has the least surface area. So small drops, where gravity hardly matters, are spherical.",
        "A curved surface also means a pressure difference: the pressure inside a drop is higher than outside. A soap bubble has two surfaces, so its excess is twice as large.",
      ],
    },
    {
      type: "name-it",
      term: "Excess pressure in drops and bubbles",
      statement:
        "Inside a liquid drop or an air bubble in a liquid (one surface): $2S/r$. Inside a soap bubble in air (two surfaces): $4S/r$. In general, the concave side is at the higher pressure.",
      formula: "P_i - P_o = \\frac{2S}{r} \;(\\text{drop}), \\qquad P_i - P_o = \\frac{4S}{r} \;(\\text{soap bubble})",
    },
    {
      type: "derivation",
      title: "Excess pressure inside a drop and a bubble",
      steps: [
        "A drop of radius $r$ has pressure $P_i$ inside and $P_o$ outside. Imagine it grows slightly, to $r + \\Delta r$.",
        "Work done by the excess pressure: force × distance $= (P_i - P_o)\\,4\\pi r^2\\,\\Delta r$.",
        "Extra surface energy: $S \\times$ extra area $= S\\left[4\\pi(r + \\Delta r)^2 - 4\\pi r^2\\right] \\approx 8\\pi r\\,\\Delta r\\,S$.",
        "These are equal: $(P_i - P_o)\\,4\\pi r^2\\Delta r = 8\\pi r\\,\\Delta r\\,S$, so $P_i - P_o = \\frac{2S}{r}$.",
        "A soap bubble has two surfaces (inside and outside the film), so its excess pressure is twice as large: $\\frac{4S}{r}$.",
      ],
      result: "\\begin{gathered}P_i - P_o = \\frac{2S}{r}\\ (\\text{drop}) \\\\ P_i - P_o = \\frac{4S}{r}\\ (\\text{bubble})\\end{gathered}",
    },
    {
      type: "predict",
      messages: ["A small soap bubble and a large soap bubble are joined by a tube with a tap. You open the tap."],
      question: {
        kind: "mcq",
        id: "surface-tension.two-bubbles",
        question: "What happens?",
        options: [
          {
            text: "The small bubble shrinks and the large one grows",
            correct: true,
            feedback: "Yes. Excess pressure $4S/r$ is larger for the small bubble, so air flows from small to large. Surprising, but true.",
          },
          { text: "They become equal in size", feedback: "Air flows from higher to lower pressure, and the small bubble has the higher pressure. It keeps shrinking." },
          { text: "The large bubble shrinks into the small one", feedback: "The large bubble has the lower excess pressure ($\\propto 1/r$), so air flows into it." },
        ],
      },
    },
    {
      type: "worked",
      problem: "Find the excess pressure inside (a) a soap bubble of radius 1.0 cm ($S = 0.030$ N m⁻¹) and (b) a water drop of radius 1.0 mm ($S = 0.073$ N m⁻¹).",
      steps: [
        "(a) A soap bubble has two surfaces: $\\frac{4S}{r} = \\frac{4 \\times 0.030}{0.010}$ $= 12$ Pa.",
        "(b) A drop has one surface: $\\frac{2S}{r} = \\frac{2 \\times 0.073}{0.0010}$ $= 146$ Pa.",
        "The smaller the radius, the larger the excess pressure.",
      ],
      answer: "12 Pa in the bubble; about 150 Pa in the drop.",
    },
    {
      type: "explain-it",
      id: "surface-tension.explain-sphere",
      prompt: "Why are small raindrops and mercury droplets spherical?",
      modelAnswer:
        "The surface of a liquid has extra energy proportional to its area, so a liquid settles into the shape with the least surface area for its volume, which is a sphere. For small drops, gravity and air resistance are too weak compared with surface tension to distort that shape, so they stay spherical.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "1-mark",
          kind: "written",
          id: "surface-tension.exam-units",
          question: "Write the SI unit and dimensional formula of surface tension.",
          modelAnswer: "N m⁻¹ (or J m⁻²); $[MT^{-2}]$.",
        },
        {
          format: "assertion-reason",
          kind: "mcq",
          id: "surface-tension.exam-ar-bubble",
          question:
            "**Assertion (A):** The pressure inside a soap bubble is greater than the pressure outside it.\n**Reason (R):** For a curved liquid surface, the pressure on the concave side is greater than on the convex side.",
          options: ar(0, [
            "Correct. The inside of the bubble is the concave side.",
            "R is the general rule that A applies, so it does explain it.",
            "R is true: excess pressure is on the concave side.",
            "A is true: by $4S/r$.",
          ]),
        },
        {
          format: "short-answer",
          kind: "written",
          id: "surface-tension.exam-excess",
          question:
            "Find the excess pressure inside (a) a water drop of radius 1.0 mm ($S = 0.073$ N m⁻¹), (b) a soap bubble of radius 1.0 cm ($S = 0.025$ N m⁻¹).",
          modelAnswer:
            "(a) $2S/r = 2 \\times 0.073/10^{-3}$ $= 146$ Pa.\n(b) $4S/r = 4 \\times 0.025/10^{-2}$ $= 10$ Pa.",
        },
        {
          format: "challenge",
          kind: "mcq",
          id: "surface-tension.exam-split",
          question: "A water drop of radius 1.0 mm is sprayed into 1000 equal droplets. How much work is needed? ($S = 0.073$ N m⁻¹)",
          options: [
            {
              text: "About $8.3 \\times 10^{-6}$ J",
              correct: true,
              feedback: "Yes. Each droplet has $r = R/10$; total area becomes $1000 \\times 4\\pi(R/10)^2 = 10 \\times 4\\pi R^2$. Extra area $= 9 \\times 4\\pi R^2 = 1.13 \\times 10^{-4}$ m²; $W = S\\Delta A$.",
            },
            { text: "About $9.2 \\times 10^{-7}$ J", feedback: "That's the energy of the original surface. The new area is 10 times as large, so the increase is 9 times." },
            { text: "About $8.3 \\times 10^{-3}$ J", feedback: "Check the units: $R = 10^{-3}$ m, so $4\\pi R^2 \\approx 1.26 \\times 10^{-5}$ m²." },
            { text: "Zero, since the volume is unchanged", feedback: "The volume is the same, but the surface area grows tenfold. That costs energy." },
          ],
        },
      ],
    },
    {
      type: "cheatsheet",
      definitions: [
        { term: "Surface tension", meaning: "Force per unit length in a liquid surface = surface energy per unit area; unit N m⁻¹." },
      ],
      formulas: [
        { tex: "S = \\frac{F}{l}\\quad(\\text{film: } F = 2Sl)", note: "A film has two surfaces.", units: "N m⁻¹ = J m⁻², $[MT^{-2}]$" },
        { tex: "P_i - P_o = \\frac{2S}{r}\\ (\\text{drop}),\\quad \\frac{4S}{r}\\ (\\text{soap bubble})", note: "Excess pressure.", units: "Pa" },
      ],
      points: [
        "Liquids minimise surface area, so small drops are spherical.",
        "Smaller bubble has higher excess pressure.",
        "Surface tension falls with temperature; water ≈ 0.073 N m⁻¹.",
      ],
      mistakes: [
        "Don't use $2S/r$ for a soap bubble; it has two surfaces, $4S/r$.",
        "Don't forget the factor 2 for a film's force.",
        "Don't think bigger bubbles have higher excess pressure.",
      ],
      examTips: [
        "Work to make a film or spray drops = $S \\times$ increase in area (count both sides of a film).",
        "Concave side is at higher pressure.",
      ],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "surface-tension.p-needle",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "A dry steel needle can float on water because",
      "options": [
        {
          "text": "of buoyancy alone",
          "feedback": "A steel needle would sink without surface tension."
        },
        {
          "text": "surface tension makes the surface act like a stretched film",
          "correct": true,
          "feedback": "The film supports the light needle."
        },
        {
          "text": "steel is less dense than water",
          "feedback": "Steel is much denser; it floats only because of surface tension."
        },
        {
          "text": "of viscosity",
          "feedback": "Viscosity resists flow; it doesn't hold the needle up."
        }
      ]
    },
    {
      "id": "surface-tension.p-drop-pressure",
      "kind": "written",
      "marks": 2,
      "level": "difficult",
      "question": "Find the excess pressure inside a water drop of radius 1 mm. Take the surface tension of water as 0.072 N m⁻¹. Why is the excess pressure inside a soap bubble $4S/r$ instead?",
      "modelAnswer": "For a drop, the excess pressure inside is $\\Delta P = 2S/r = 2 \\times 0.072/0.001 = 144$ Pa.\nA soap bubble is a thin film with two surfaces, inside and outside, so the excess pressure is doubled to $4S/r$."
    },
    {
      "id": "surface-tension.p-st-full",
      "kind": "written",
      "marks": 5,
      "level": "easy",
      "question": "(a) Define surface tension and give its SI unit. (b) Explain its origin in terms of molecular forces. (c) Show that surface energy per unit area equals surface tension. (d) What is the angle of contact? (e) Why do detergents help in washing?",
      "modelAnswer": "(a) Surface tension is the force per unit length acting along the surface of a liquid, at right angles to a line drawn in it; its SI unit is N m⁻¹.\n(b) A molecule inside the liquid is pulled equally in all directions, but a molecule at the surface is pulled inwards, so the surface behaves like a stretched membrane.\n(c) Stretching a film by area $\\Delta A$ against surface tension needs work $S\\,\\Delta A$, so the surface energy per unit area equals $S$.\n(d) The angle of contact is the angle between the liquid surface and the solid surface, measured inside the liquid, where they meet.\n(e) Detergents lower the surface tension of water, so it can wet greasy cloth and get into its small gaps."
    },
    {
      "id": "surface-tension.p-ar-detergent",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "**Assertion (A):** Detergents help in washing greasy clothes.\n**Reason (R):** Detergents increase the surface tension of water.",
      "options": [
        {
          "text": "Both A and R are true, and R is the correct explanation of A.",
          "feedback": "R is false."
        },
        {
          "text": "Both A and R are true, but R is not the correct explanation of A.",
          "feedback": "R is false: they lower it."
        },
        {
          "text": "A is true, but R is false.",
          "correct": true,
          "feedback": "Correct. A is true, but detergents lower the surface tension."
        },
        {
          "text": "Both A and R are false.",
          "feedback": "A is true."
        }
      ],
      "form": "assertion-reason"
    },
    {
      "id": "surface-tension.p-case-st",
      "kind": "case",
      "marks": 4,
      "level": "difficult",
      "passage": "Surface tension $S$ makes a liquid surface behave like a stretched film. The excess pressure inside a drop is $2S/r$, and inside a soap bubble, which has two surfaces, it is $4S/r$.",
      "parts": [
        {
          "kind": "mcq",
          "id": "surface-tension.p-case-st-1",
          "question": "The excess pressure inside a water drop of radius 1 mm ($S = 0.07$ N m⁻¹) is",
          "options": [
            {
              "text": "280 Pa",
              "feedback": "A drop has one surface: $2S/r$."
            },
            {
              "text": "0.14 Pa",
              "feedback": "Convert 1 mm to 0.001 m."
            },
            {
              "text": "70 Pa",
              "feedback": "Use $2S/r$."
            },
            {
              "text": "140 Pa",
              "correct": true,
              "feedback": "2 × 0.07 ÷ 0.001."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "surface-tension.p-case-st-2",
          "question": "For a soap bubble of the same radius and surface tension, it is",
          "options": [
            {
              "text": "140 Pa",
              "feedback": "A bubble has two surfaces."
            },
            {
              "text": "280 Pa",
              "correct": true,
              "feedback": "Two surfaces: $4S/r$."
            },
            {
              "text": "70 Pa",
              "feedback": "It's double the drop."
            },
            {
              "text": "560 Pa",
              "feedback": "$4 \\times 0.07/0.001 = 280$."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "surface-tension.p-case-st-3",
          "question": "The pressure inside a smaller bubble is",
          "options": [
            {
              "text": "the same",
              "feedback": "It depends on r."
            },
            {
              "text": "smaller",
              "feedback": "Smaller radius, larger excess pressure."
            },
            {
              "text": "greater",
              "correct": true,
              "feedback": "$\\propto 1/r$."
            },
            {
              "text": "zero",
              "feedback": "It's above atmospheric."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "surface-tension.p-case-st-4",
          "question": "The work needed to increase the surface area of a film by $\\Delta A$ is",
          "options": [
            {
              "text": "$S^2\\Delta A$",
              "feedback": "It's linear in S."
            },
            {
              "text": "zero",
              "feedback": "Energy is needed to make new surface."
            },
            {
              "text": "$\\Delta A/S$",
              "feedback": "Multiply by S."
            },
            {
              "text": "$S\\,\\Delta A$",
              "correct": true,
              "feedback": "Surface energy per unit area equals S."
            }
          ]
        }
      ]
    },
  ],
  // practice-bank:end
};
