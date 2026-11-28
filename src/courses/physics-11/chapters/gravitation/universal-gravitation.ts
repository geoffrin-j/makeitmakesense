import type { Topic } from "../../schema";
import { ar } from "../shared";

export const universalGravitation: Topic = {
  id: "universal-gravitation",
  title: "Newton's law of gravitation",
  summary: "A falling mango pulls the Earth up exactly as hard as the Earth pulls it down.",
  minutes: 12,
  screens: [
    {
      type: "hook",
      messages: [
        "A ripe mango drops from a tree. The Earth pulls it down.",
        "Now the strange question.",
      ],
      question: {
        kind: "mcq",
        id: "universal-gravitation.mango-pulls-earth",
        question: "Does the mango pull the Earth?",
        options: [
          {
            text: "No, only the Earth pulls the mango",
            feedback:
              "Forces always come in pairs (Newton's third law). If the Earth pulls the mango, the mango pulls the Earth.",
          },
          {
            text: "Yes, but with a much smaller force",
            feedback:
              "It feels that way because the Earth doesn't budge. But third-law pairs are always equal in size.",
          },
          {
            text: "Yes, with exactly the same size of force",
            correct: true,
            feedback: "Yes. Equal and opposite, like every third-law pair.",
          },
        ],
      },
      after: [
        "Same force on both. So why does the mango fall and the Earth stay put?",
        "Acceleration is force divided by mass. The Earth is about $10^{25}$ times heavier, so its acceleration is far too tiny to notice.",
      ],
    },
    {
      type: "predict",
      messages: [
        "Newton's big claim was that this pull isn't special to the Earth. **Every** mass pulls every other mass.",
        "You and a friend sit 1 m apart on a bench.",
      ],
      question: {
        kind: "mcq",
        id: "universal-gravitation.bench-friends",
        question: "Do you two pull each other by gravity?",
        options: [
          {
            text: "No, gravity only acts between huge things like planets",
            feedback: "Newton's law says every pair of masses attracts. Big masses just make it noticeable.",
          },
          {
            text: "Yes, but far too weakly to notice",
            correct: true,
            feedback: "Right. For two 60 kg people 1 m apart, it's about $2 \\times 10^{-7}$ N, less than the weight of a grain of sand.",
          },
          {
            text: "Yes, and you'd slide together if the bench were smooth enough",
            feedback:
              "In principle yes, but the force is about $2 \\times 10^{-7}$ N. Even a tiny bit of friction or air wins easily.",
          },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "So what decides how strong the pull is? Two things. **The masses.** Double either mass and the pull doubles. So the pull depends on the product $m_1 m_2$.",
        "**The distance.** Double the distance between their centres and the pull drops to a quarter. Triple it, a ninth. That's an **inverse square** law.",
      ],
    },
    {
      type: "name-it",
      intro: "Put the masses and the distance together and you get one of the most famous laws in physics.",
      term: "Newton's law of universal gravitation",
      statement:
        "Every body in the universe attracts every other body with a force directly proportional to the product of their masses and inversely proportional to the square of the distance between them. $G$ is the universal gravitational constant, $6.67 \\times 10^{-11}$ N m² kg⁻².",
      formula: "F = G\\,\\dfrac{m_1 m_2}{r^2}",
    },
    {
      type: "trap",
      messages: ["Two balls attract each other with a force $F$."],
      question: {
        kind: "mcq",
        id: "universal-gravitation.double-both",
        question: "If both masses are doubled **and** the distance between them is doubled, the new force is:",
        options: [
          { text: "$F$", correct: true, feedback: "Yes. The masses give $\\times 4$, the distance gives $\\div 4$. They cancel." },
          {
            text: "$2F$",
            feedback: "Doubling **both** masses multiplies the product $m_1 m_2$ by 4, not 2. And distance divides by $2^2 = 4$.",
          },
          {
            text: "$4F$",
            feedback: "You've counted the masses ($\\times 4$) but forgotten the distance. Doubling $r$ divides by $2^2 = 4$.",
          },
          {
            text: "$F/2$",
            feedback: "Distance is squared: doubling it divides by 4, and the two doubled masses multiply by 4.",
          },
        ],
      },
      after: [
        "The trick for every question like this: write $F \\propto m_1 m_2 / r^2$ and change one piece at a time.",
      ],
    },
    {
      type: "chat",
      messages: [
        "$G$ is tiny, which is why you don't feel your friend's pull. It was first measured by Henry Cavendish in 1798, using lead spheres and a very thin twisted wire.",
        "One more useful fact: a uniform sphere pulls things outside it **as if all its mass were at its centre**. That's why $r$ for the Earth is measured from its centre, not its surface.",
      ],
    },
    {
      type: "worked",
      problem: "Find the gravitational pull between the Earth ($6.0 \\times 10^{24}$ kg) and the Moon ($7.4 \\times 10^{22}$ kg), $3.84 \\times 10^8$ m apart.",
      steps: [
        "$F = \\frac{Gm_1m_2}{r^2}$ $= \\frac{6.67 \\times 10^{-11} \\times 6.0 \\times 10^{24} \\times 7.4 \\times 10^{22}}{(3.84 \\times 10^8)^2}$.",
        "Top: $6.67 \\times 6.0 \\times 7.4 \\approx 296$, and $10^{-11 + 24 + 22} = 10^{35}$, so $2.96 \\times 10^{37}$.",
        "Bottom: $(3.84 \\times 10^8)^2 \\approx 1.47 \\times 10^{17}$. Divide.",
      ],
      answer: "About $2.0 \\times 10^{20}$ N. Huge, because the masses are huge, even though $G$ is tiny.",
    },
    {
      type: "explain-it",
      id: "universal-gravitation.explain-friend",
      prompt:
        "Your cousin says, \"If everything attracts everything, why don't I get pulled towards the person sitting next to me?\" Explain.",
      modelAnswer:
        "You do attract each other, but the force is tiny because G is very small and people have small masses. For two people a metre apart it's about 10⁻⁷ N, far less than friction from the seat. The Earth's pull is noticeable only because the Earth's mass is enormous.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "1-mark",
          kind: "written",
          id: "universal-gravitation.exam-unit-g",
          question: "Write the SI unit of the universal gravitational constant $G$.",
          modelAnswer: "N m² kg⁻² (newton metre squared per kilogram squared).",
        },
        {
          format: "assertion-reason",
          kind: "mcq",
          id: "universal-gravitation.exam-ar-equal",
          question:
            "**Assertion (A):** The Earth pulls a falling stone with the same size of force as the stone pulls the Earth.\n**Reason (R):** The gravitational forces between two bodies form an action–reaction pair.",
          options: ar(0, [
            "Correct. Being a third-law pair is exactly why the forces are equal.",
            "R is the explanation here. Third-law pairs are always equal and opposite.",
            "R is true: the two gravitational forces are an action–reaction pair.",
            "A is true. The stone's acceleration is bigger only because its mass is smaller, not because the force is.",
          ]),
        },
        {
          format: "short-answer",
          kind: "written",
          id: "universal-gravitation.exam-two-spheres",
          question:
            "Two spheres of mass 50 kg each have their centres 0.5 m apart. Find the gravitational force between them. ($G = 6.67 \\times 10^{-11}$ N m² kg⁻²)",
          modelAnswer:
            "$F$ $= Gm_1m_2/r^2$ $= (6.67 \\times 10^{-11} \\times 50 \\times 50) / (0.5)^2$ $= 6.67 \\times 10^{-7}$ N.",
        },
        {
          format: "challenge",
          kind: "mcq",
          id: "universal-gravitation.exam-ninth",
          question:
            "The gravitational force between two point masses is $F$ when they are a distance $r$ apart. At what distance will it be $F/9$?",
          options: [
            { text: "$9r$", feedback: "That would give $F/81$. The force depends on $1/r^2$." },
            { text: "$3r$", correct: true, feedback: "Yes. $3^2 = 9$." },
            { text: "$r/3$", feedback: "Moving closer makes the force bigger, not smaller." },
            { text: "$\\sqrt{3}\\,r$", feedback: "That gives $F/3$. You need $r^2$ to grow 9 times." },
          ],
        },
      ],
    },
    {
      type: "cheatsheet",
      definitions: [
        { term: "Newton's law of gravitation", meaning: "Every two masses attract with a force proportional to the product of the masses and inversely proportional to the square of their separation." },
      ],
      formulas: [
        { tex: "F = \\frac{G m_1 m_2}{r^2}", note: "$G = 6.67 \\times 10^{-11}$ N m² kg⁻².", units: "$G$: N m² kg⁻², $[M^{-1}L^3T^{-2}]$" },
      ],
      points: [
        "Gravitational forces obey the third law and add as vectors.",
        "A uniform spherical shell attracts outside points as if its mass were at its centre; zero force inside.",
        "Cavendish measured $G$ with a torsion balance.",
      ],
      mistakes: [
        "Don't measure $r$ from the surfaces; use centre to centre.",
        "Don't confuse $G$ with $g$.",
        "Don't think gravity needs a medium or is blocked by objects.",
      ],
      examTips: [
        "Distance is centre to centre.",
        "Use superposition for several masses.",
      ],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "universal-gravitation.p-g-const",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "The value of the universal gravitational constant $G$ is",
      "options": [
        {
          "text": "$9.8$ m s⁻²",
          "feedback": "That is $g$, not $G$."
        },
        {
          "text": "$6.67 \\times 10^{-11}$ N m² kg⁻²",
          "correct": true,
          "feedback": "It's tiny, which is why gravity between everyday objects is unnoticeable."
        },
        {
          "text": "$6.02 \\times 10^{23}$",
          "feedback": "That is Avogadro's number."
        },
        {
          "text": "$6.67 \\times 10^{-11}$ N kg⁻²",
          "feedback": "Check the units: $Fr^2/m^2$."
        }
      ]
    },
    {
      "id": "universal-gravitation.p-double-r",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "If the distance between two masses is doubled, the gravitational force between them becomes",
      "options": [
        {
          "text": "one-half",
          "feedback": "The force depends on $1/r^2$, not $1/r$."
        },
        {
          "text": "unchanged",
          "feedback": "The force depends on the distance between them."
        },
        {
          "text": "double",
          "feedback": "Moving them apart weakens the force."
        },
        {
          "text": "one-quarter",
          "correct": true,
          "feedback": "Inverse-square law, $1/2^2$."
        }
      ]
    },
    {
      "id": "universal-gravitation.p-state",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "State Newton's law of universal gravitation and write it as a formula.",
      "modelAnswer": "Every particle attracts every other particle with a force proportional to the product of their masses and inversely proportional to the square of the distance between them.\nIn symbols, $F = \\dfrac{Gm_1m_2}{r^2}$, where $G$ is the universal gravitational constant."
    },
    {
      "id": "universal-gravitation.p-two-spheres",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "Find the gravitational force between two 10 kg spheres whose centres are 0.5 m apart. Why don't we notice such forces?",
      "modelAnswer": "Using the law of gravitation, $F = \\dfrac{6.67 \\times 10^{-11} \\times 10 \\times 10}{0.5^2} \\approx 2.7 \\times 10^{-8}$ N.\nThis force is far too small to notice, because $G$ is tiny; gravity is noticeable only when one body is as massive as a planet."
    },
    {
      "id": "universal-gravitation.p-null-point",
      "kind": "written",
      "marks": 3,
      "level": "average",
      "question": "Masses of 1 kg and 4 kg are 3 m apart. Where on the line between them is the net gravitational force on a small test mass zero?",
      "modelAnswer": "Let the point be $x$ from the 1 kg mass, so it is $3 - x$ from the 4 kg mass; the two pulls must be equal there.\nSo $\\dfrac{G \\times 1}{x^2} = \\dfrac{G \\times 4}{(3 - x)^2}$, which gives $3 - x = 2x$.\nTherefore the point is 1 m from the 1 kg mass (2 m from the 4 kg mass)."
    },
    {
      "id": "universal-gravitation.p-law-full",
      "kind": "written",
      "marks": 5,
      "level": "easy",
      "question": "(a) State Newton's law of gravitation and write it in vector form. (b) Define $G$. (c) Give three properties of the gravitational force. (d) An apple and the Earth pull each other equally. Why does the apple fall towards the Earth and not the other way round?",
      "modelAnswer": "(a) Every particle attracts every other with a force proportional to the product of their masses and inversely proportional to the square of their separation; in vector form, $\\vec F_{12} = -\\dfrac{Gm_1m_2}{r^2}\\hat r_{12}$.\n(b) $G$ is the force between two 1 kg point masses 1 m apart, $6.67 \\times 10^{-11}$ N m² kg⁻².\n(c) Gravity is always attractive, and it acts along the line joining the two masses.\nIt does not depend on the medium between them, and the two forces form an action–reaction pair.\n(d) The forces are equal, but the Earth's mass is enormous, so its acceleration is negligible while the apple's is $g$."
    },
    {
      "id": "universal-gravitation.p-ar-apple",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "**Assertion (A):** An apple falls towards the Earth, but the Earth's motion towards the apple is not noticed.\n**Reason (R):** The Earth pulls the apple harder than the apple pulls the Earth.",
      "options": [
        {
          "text": "Both A and R are true, and R is the correct explanation of A.",
          "feedback": "R is false, so it can't explain A."
        },
        {
          "text": "Both A and R are true, but R is not the correct explanation of A.",
          "feedback": "R is false. The forces are equal (third law); the Earth's huge mass makes its acceleration tiny."
        },
        {
          "text": "A is true, but R is false.",
          "correct": true,
          "feedback": "Correct. A is true, but R is false. The forces are equal (third law); the Earth's huge mass makes its acceleration tiny."
        },
        {
          "text": "Both A and R are false.",
          "feedback": "A is true."
        }
      ],
      "form": "assertion-reason"
    },
    {
      "id": "universal-gravitation.p-case-law",
      "kind": "case",
      "marks": 4,
      "level": "easy",
      "passage": "Newton's law of gravitation says every two masses attract each other with a force proportional to the product of their masses and inversely proportional to the square of the distance between them: $F = Gm_1m_2/r^2$.",
      "parts": [
        {
          "kind": "mcq",
          "id": "universal-gravitation.p-case-law-1",
          "question": "If the distance between two masses is halved, the force becomes",
          "options": [
            {
              "text": "unchanged",
              "feedback": "It depends on distance."
            },
            {
              "text": "4 times as large",
              "correct": true,
              "feedback": "$1/(1/2)^2 = 4$."
            },
            {
              "text": "half as large",
              "feedback": "Closer means stronger."
            },
            {
              "text": "2 times as large",
              "feedback": "Inverse square, not inverse."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "universal-gravitation.p-case-law-2",
          "question": "If one mass is doubled, the force becomes",
          "options": [
            {
              "text": "unchanged",
              "feedback": "It depends on the masses."
            },
            {
              "text": "2 times as large",
              "correct": true,
              "feedback": "$F \\propto m_1m_2$."
            },
            {
              "text": "half as large",
              "feedback": "More mass, more force."
            },
            {
              "text": "4 times as large",
              "feedback": "Only one mass doubled."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "universal-gravitation.p-case-law-3",
          "question": "The gravitational force between two bodies is always",
          "options": [
            {
              "text": "repulsive",
              "feedback": "Gravity never pushes."
            },
            {
              "text": "attractive",
              "correct": true,
              "feedback": "Gravity only pulls."
            },
            {
              "text": "zero for small bodies",
              "feedback": "It's tiny, not zero."
            },
            {
              "text": "dependent on the medium between them",
              "feedback": "Gravity doesn't depend on the medium."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "universal-gravitation.p-case-law-4",
          "question": "Two 1 kg masses 1 m apart attract each other with a force equal to",
          "options": [
            {
              "text": "$G$, about $6.7 \\times 10^{-11}$ N",
              "correct": true,
              "feedback": "That's how $G$ is defined."
            },
            {
              "text": "zero",
              "feedback": "It's tiny but not zero."
            },
            {
              "text": "9.8 N",
              "feedback": "That's the weight of 1 kg."
            },
            {
              "text": "1 N",
              "feedback": "Gravity between small masses is tiny."
            }
          ]
        }
      ]
    },
  ],
  // practice-bank:end
};
