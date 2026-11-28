import type { Topic } from "../../schema";
import { ar } from "../shared";

export const viscosity: Topic = {
  id: "viscosity",
  title: "Viscosity and Stokes' law",
  summary: "Honey pours slowly, raindrops don't hit like bullets. Both come down to a fluid's internal friction.",
  minutes: 14,
  screens: [
    {
      type: "hook",
      messages: ["Raindrops fall from clouds a kilometre or more up. Without air, a drop from 1 km would hit the ground at about 140 m/s."],
      question: {
        kind: "mcq",
        id: "viscosity.raindrop",
        question: "Why don't raindrops hurt like bullets?",
        options: [
          {
            text: "Air drag grows with speed until it balances gravity, so the drops fall at a steady, modest speed",
            correct: true,
            feedback: "Yes. The drop speeds up until the drag (plus buoyancy) equals its weight, then falls at a constant terminal velocity.",
          },
          { text: "They evaporate on the way and get lighter", feedback: "Some evaporate, but the main effect is drag. It grows with speed until it cancels the weight." },
          { text: "Clouds are actually low, so they don't fall far", feedback: "Clouds are often 1–2 km up. It's drag that limits the speed." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "Put oil between two glass plates and slide the top one. The oil touching each plate moves with it, so the layers in between slide over one another, each a bit faster than the one below.",
        "Each layer drags on its neighbours. This internal friction is **viscosity**. To keep the top plate moving steadily, you must keep pushing."
      ],
    },
    {
      type: "name-it",
      term: "Coefficient of viscosity",
      statement:
        "The ratio of shearing stress to the rate of shear strain ($v/l$, for plates a distance $l$ apart moving at relative speed $v$). Unit: Pa s, also called poiseuille (Pl); dimensions $[ML^{-1}T^{-1}]$. Water at 20 °C: about $1.0 \\times 10^{-3}$ Pa s; blood (37 °C) 2.7 × 10⁻³; glycerine 0.83.",
      formula: "\\eta = \\frac{F/A}{v/l}",
    },
    {
      type: "predict",
      messages: ["A plate of area 0.10 m² slides at a steady 0.10 m/s over an oil film 0.50 mm thick. It takes a force of 0.050 N."],
      question: {
        kind: "mcq",
        id: "viscosity.plate",
        question: "What is the oil's viscosity?",
        options: [
          { text: "$2.5 \\times 10^{-3}$ Pa s", correct: true, feedback: "Yes. Stress $= 0.050/0.10 = 0.50$ Pa; strain rate $= 0.10/(5.0 \\times 10^{-4}) = 200$ s⁻¹; $\\eta = 0.50/200$." },
          { text: "$2.5 \\times 10^{-1}$ Pa s", feedback: "Convert 0.50 mm to $5.0 \\times 10^{-4}$ m before working out $v/l$." },
          { text: "0.50 Pa s", feedback: "0.50 Pa is the shear stress. Divide it by the strain rate $v/l$." },
        ],
      },
    },
    {
      type: "trap",
      messages: ["You heat a pan of oil, and separately you heat the air in a sealed room."],
      question: {
        kind: "mcq",
        id: "viscosity.temperature",
        question: "What happens to their viscosities?",
        options: [
          {
            text: "The oil's falls; the air's rises",
            correct: true,
            feedback: "Yes. Liquids get runnier when hot; gases get slightly more viscous, because faster molecules carry momentum between layers more.",
          },
          { text: "Both fall", feedback: "True for liquids. Gases behave the other way: their viscosity rises with temperature." },
          { text: "Both rise", feedback: "Hot oil pours more easily, so a liquid's viscosity falls with temperature." },
        ],
      },
    },
    {
      type: "name-it",
      term: "Stokes' law and terminal velocity",
      statement:
        "A sphere of radius $a$ moving at speed $v$ through a fluid of viscosity $\\eta$ feels a drag $F = 6\\pi\\eta a v$. Falling, it speeds up until drag plus buoyancy balance its weight, then falls at the terminal velocity $v_t$ ($\\rho$ = sphere's density, $\\sigma$ = fluid's).",
      formula: "F = 6\\pi\\eta a v, \\qquad v_t = \\frac{2a^2(\\rho - \\sigma)g}{9\\eta}",
    },
    {
      type: "derivation",
      title: "Terminal velocity",
      steps: [
        "A sphere of radius $a$ and density $\\rho$ falls through a liquid of density $\\sigma$ and viscosity $\\eta$.",
        "Forces: weight $\\tfrac43\\pi a^3\\rho g$ down; buoyancy $\\tfrac43\\pi a^3\\sigma g$ up; Stokes' drag $6\\pi\\eta av$ up.",
        "As it speeds up the drag grows, until the forces balance and it falls at a steady terminal velocity: $6\\pi\\eta av_t + \\tfrac43\\pi a^3\\sigma g = \\tfrac43\\pi a^3\\rho g$.",
        "So $6\\pi\\eta av_t = \\tfrac43\\pi a^3(\\rho - \\sigma)g$. Divide by $6\\pi\\eta a$.",
      ],
      result: "v_t = \\frac{2a^2(\\rho - \\sigma)g}{9\\eta}",
    },
    {
      type: "predict",
      messages: ["Two raindrops fall through the same air. One has twice the radius of the other."],
      question: {
        kind: "mcq",
        id: "viscosity.big-drop",
        question: "How do their terminal velocities compare?",
        options: [
          { text: "The big drop falls 4 times faster", correct: true, feedback: "Yes. $v_t \\propto a^2$. Weight grows as $a^3$ but drag only as $a$." },
          { text: "Twice as fast", feedback: "Weight $\\propto a^3$, drag $\\propto a\\,v$, so $v_t \\propto a^2$." },
          { text: "The same: everything falls at the same rate", feedback: "That's true in a vacuum. In air, drag matters, and big drops win." },
        ],
      },
    },
    {
      type: "worked",
      problem: "Estimate the terminal velocity of a tiny raindrop of radius 0.10 mm falling through air. ($\\eta_{air} = 1.8 \\times 10^{-5}$ Pa s, $\\rho_{water} = 1000$ kg m⁻³; ignore the air's density)",
      steps: [
        "$v_t = \\frac{2a^2(\\rho - \\sigma)g}{9\\eta}$, with $\\sigma \\approx 0$.",
        "$= \\frac{2 \\times (1.0 \\times 10^{-4})^2 \\times 1000 \\times 9.8}{9 \\times 1.8 \\times 10^{-5}}$ $= \\frac{1.96 \\times 10^{-4}}{1.62 \\times 10^{-4}}$.",
        "$v_t \\approx 1.2$ m s⁻¹.",
      ],
      answer: "About 1.2 m s⁻¹: a gentle drizzle, nothing like 140 m s⁻¹.",
    },
    {
      type: "explain-it",
      id: "viscosity.explain-terminal",
      prompt: "Explain why a steel ball dropped into a tall jar of glycerine soon falls at a constant speed.",
      modelAnswer:
        "At first the ball accelerates because its weight is larger than the upward buoyant force. As it speeds up, the viscous drag $6\\pi\\eta a v$ grows in proportion to its speed. When drag plus buoyancy equal the weight, the net force is zero, so there's no more acceleration. From then on the ball falls at a constant terminal velocity.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "1-mark",
          kind: "written",
          id: "viscosity.exam-dimensions",
          question: "Write the SI unit and dimensional formula of the coefficient of viscosity.",
          modelAnswer: "Pa s (N s m⁻², poiseuille); $[ML^{-1}T^{-1}]$.",
        },
        {
          format: "assertion-reason",
          kind: "mcq",
          id: "viscosity.exam-ar-heat",
          question:
            "**Assertion (A):** The viscosity of a liquid decreases when it is heated.\n**Reason (R):** The viscosity of a gas increases when it is heated.",
          options: ar(1, [
            "Both are true, but a fact about gases can't explain a fact about liquids.",
            "Correct. Both are true, but they're separate facts.",
            "R is true too: gases get more viscous when hot.",
            "A is true: hot oil and hot honey flow more easily.",
          ]),
        },
        {
          format: "short-answer",
          kind: "written",
          id: "viscosity.exam-glycerine",
          question:
            "Find the terminal velocity of a steel ball of radius 1.0 mm falling through glycerine. ($\\rho_{steel} = 7.8 \\times 10^3$ kg m⁻³, $\\sigma_{glycerine} = 1.26 \\times 10^3$ kg m⁻³, $\\eta = 0.83$ Pa s, $g = 9.8$ m s⁻²)",
          modelAnswer:
            "$v_t = 2a^2(\\rho - \\sigma)g/(9\\eta)$\n$= 2 \\times (10^{-3})^2 \\times 6540 \\times 9.8/(9 \\times 0.83)$\n$\\approx 1.7 \\times 10^{-2}$ m s⁻¹, about 1.7 cm s⁻¹.",
        },
        {
          format: "challenge",
          kind: "mcq",
          id: "viscosity.exam-merge",
          question: "Two identical raindrops, each falling at terminal velocity $v$, merge into one drop. Its terminal velocity is:",
          options: [
            { text: "$2^{2/3}v \\approx 1.59v$", correct: true, feedback: "Yes. Volume doubles, so radius × $2^{1/3}$; $v_t \\propto a^2$ gives $2^{2/3}$." },
            { text: "$2v$", feedback: "The volume doubles, not the radius. Radius grows by $2^{1/3}$." },
            { text: "$4v$", feedback: "That would need the radius to double, which needs 8 drops." },
            { text: "$v$", feedback: "A bigger drop falls faster: $v_t \\propto a^2$." },
          ],
        },
      ],
    },
    {
      type: "cheatsheet",
      definitions: [
        { term: "Viscosity", meaning: "Internal friction between fluid layers." },
      ],
      formulas: [
        { tex: "\\eta = \\frac{F/A}{v/l}", note: "Coefficient of viscosity; unit Pa s, $[ML^{-1}T^{-1}]$.", units: "Pa s (poiseuille), $[ML^{-1}T^{-1}]$" },
        { tex: "F = 6\\pi\\eta a v", note: "Stokes' law.", units: "N" },
        { tex: "v_t = \\frac{2a^2(\\rho - \\sigma)g}{9\\eta}", note: "Terminal velocity of a sphere.", units: "m s⁻¹" },
      ],
      points: [
        "Liquids: viscosity falls on heating. Gases: rises.",
        "$v_t \\propto a^2$: big raindrops fall faster.",
        "Water ≈ $10^{-3}$ Pa s; glycerine 0.83 Pa s.",
      ],
      mistakes: [
        "Don't say heating increases a liquid's viscosity.",
        "Don't think terminal velocity ∝ radius; it's radius squared.",
      ],
      examTips: [
        "At terminal velocity: weight = drag + buoyancy.",
        "Merging $n$ equal drops: radius × $n^{1/3}$, so $v_t$ × $n^{2/3}$.",
      ],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "viscosity.p-heating",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "When a liquid is heated, its viscosity",
      "options": [
        {
          "text": "becomes zero",
          "feedback": "It decreases, not to zero."
        },
        {
          "text": "decreases",
          "correct": true,
          "feedback": "Warm honey flows more easily."
        },
        {
          "text": "stays the same",
          "feedback": "It changes with temperature."
        },
        {
          "text": "increases",
          "feedback": "That's true for gases, not liquids."
        }
      ]
    },
    {
      "id": "viscosity.p-define",
      "kind": "written",
      "marks": 3,
      "level": "easy",
      "question": "What is viscosity? Define the coefficient of viscosity and give its SI unit. How does viscosity change with temperature for liquids and for gases?",
      "modelAnswer": "Viscosity is the internal friction of a fluid that opposes relative motion between its layers.\nThe coefficient of viscosity is the shearing stress divided by the rate of shear strain (the velocity gradient), $\\eta = \\dfrac{F/A}{v/l}$; its SI unit is the poiseuille (Pa s).\nThe viscosity of a liquid decreases on heating, while the viscosity of a gas increases."
    },
    {
      "id": "viscosity.p-terminal-ball",
      "kind": "written",
      "marks": 3,
      "level": "difficult",
      "question": "A steel ball of radius 1 mm and density 8000 kg m⁻³ falls through glycerine of density 1260 kg m⁻³ and viscosity 0.83 Pa s. Find its terminal velocity. Take $g = 9.8$ m s⁻².",
      "modelAnswer": "At terminal velocity the weight is balanced by buoyancy and Stokes' drag, which gives $v_t = \\dfrac{2r^2(\\rho - \\sigma)g}{9\\eta}$.\nSubstituting the values gives $v_t = \\dfrac{2 \\times (10^{-3})^2 \\times (8000 - 1260) \\times 9.8}{9 \\times 0.83}$.\nSo the ball sinks at a steady terminal velocity of about 0.018 m s⁻¹, i.e. 1.8 cm s⁻¹."
    },
    {
      "id": "viscosity.p-terminal-derive",
      "kind": "written",
      "marks": 5,
      "level": "difficult",
      "question": "(a) State Stokes' law. (b) Derive the terminal velocity of a small sphere falling through a viscous fluid. (c) Find the terminal velocity of a raindrop of radius 0.1 mm falling through air (viscosity $1.8 \\times 10^{-5}$ Pa s; neglect buoyancy). Take $g = 10$ m s⁻².",
      "modelAnswer": "(a) Stokes' law: the viscous drag on a small sphere of radius $r$ moving slowly at speed $v$ through a fluid is $F = 6\\pi\\eta rv$.\n(b) As the sphere speeds up, the drag grows, until weight = buoyancy + drag: $\\tfrac43\\pi r^3\\rho g = \\tfrac43\\pi r^3\\sigma g + 6\\pi\\eta rv_t$.\nSolving gives the terminal velocity $v_t = \\dfrac{2r^2(\\rho - \\sigma)g}{9\\eta}$, after which the sphere falls at constant speed.\n(c) For the raindrop, $v_t = \\dfrac{2 \\times (10^{-4})^2 \\times 1000 \\times 10}{9 \\times 1.8 \\times 10^{-5}} \\approx 1.2$ m s⁻¹.\nSo small raindrops fall gently instead of hitting us at the hundreds of m s⁻¹ they would reach in free fall."
    },
    {
      "id": "viscosity.p-ar-terminal",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "**Assertion (A):** A small steel ball dropped in glycerine soon falls at a constant speed.\n**Reason (R):** The viscous drag grows with speed until the net force on the ball is zero.",
      "options": [
        {
          "text": "Both A and R are true, and R is the correct explanation of A.",
          "correct": true,
          "feedback": "Correct. That constant speed is the terminal velocity."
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
      "id": "viscosity.p-case-terminal",
      "kind": "case",
      "marks": 4,
      "level": "average",
      "passage": "A small sphere falling through a viscous fluid feels a drag $F = 6\\pi\\eta rv$ (Stokes' law). It speeds up until weight = buoyancy + drag, and then falls at its terminal velocity $v_t = \\dfrac{2r^2(\\rho - \\sigma)g}{9\\eta}$.",
      "parts": [
        {
          "kind": "mcq",
          "id": "viscosity.p-case-terminal-1",
          "question": "Doubling the radius changes the terminal velocity by a factor of",
          "options": [
            {
              "text": "1/2",
              "feedback": "Bigger spheres fall faster."
            },
            {
              "text": "8",
              "feedback": "Not $r^3$."
            },
            {
              "text": "4",
              "correct": true,
              "feedback": "$v_t \\propto r^2$."
            },
            {
              "text": "2",
              "feedback": "It goes as $r^2$."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "viscosity.p-case-terminal-2",
          "question": "In a more viscous liquid the terminal velocity is",
          "options": [
            {
              "text": "smaller",
              "correct": true,
              "feedback": "$v_t \\propto 1/\\eta$."
            },
            {
              "text": "the same",
              "feedback": "It depends on $\\eta$."
            },
            {
              "text": "larger",
              "feedback": "More viscous, more drag."
            },
            {
              "text": "zero",
              "feedback": "The sphere still falls."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "viscosity.p-case-terminal-3",
          "question": "At terminal velocity, the net force on the sphere is",
          "options": [
            {
              "text": "its weight",
              "feedback": "Drag and buoyancy balance it."
            },
            {
              "text": "upwards",
              "feedback": "It isn't slowing down."
            },
            {
              "text": "increasing",
              "feedback": "It's constant."
            },
            {
              "text": "zero",
              "correct": true,
              "feedback": "So it falls at constant speed."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "viscosity.p-case-terminal-4",
          "question": "Small raindrops fall slowly mainly because",
          "options": [
            {
              "text": "they are lighter than air",
              "feedback": "Water is much denser."
            },
            {
              "text": "air drag gives them a small terminal velocity",
              "correct": true,
              "feedback": "About 1 m s⁻¹ for tiny drops."
            },
            {
              "text": "air pushes them up harder than gravity",
              "feedback": "Drag balances gravity at terminal velocity."
            },
            {
              "text": "gravity is weak for them",
              "feedback": "$g$ is the same."
            }
          ]
        }
      ]
    },
  ],
  // practice-bank:end
};
