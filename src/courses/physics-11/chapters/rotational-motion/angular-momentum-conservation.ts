import type { Topic } from "../../schema";
import { ar } from "../shared";

export const angularMomentumConservation: Topic = {
  id: "angular-momentum-conservation",
  title: "Conservation of angular momentum",
  summary: "A Kathak dancer spinning in a chakkar pulls her arms in and whirls faster. Nobody pushed her.",
  minutes: 12,
  screens: [
    {
      type: "hook",
      messages: ["You sit on a spinning swivel chair with your arms stretched out, feet off the floor. Then you fold your arms in tight."],
      question: {
        kind: "mcq",
        id: "angular-momentum-conservation.chair",
        question: "What happens to your spin?",
        options: [
          { text: "You spin faster", correct: true, feedback: "Yes. Pulling mass in reduces your moment of inertia, so $\\omega$ goes up to keep $I\\omega$ the same." },
          { text: "You slow down", feedback: "That's what happens when you stretch your arms out again. Folding them in speeds you up." },
          { text: "Nothing changes", feedback: "Try it! Your angular speed changes noticeably." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "A spinning body keeps spinning unless a torque acts, just as a moving body keeps moving unless a force acts. But the amount of spin depends on how the mass is spread out. Pull the mass inwards and the same amount of spin means turning faster.",
      ],
    },
    {
      type: "name-it",
      term: "Conservation of angular momentum",
      statement:
        "For rotation about a fixed axis, angular momentum is $L = I\\omega$, and $dL/dt = \\tau_{ext}$. If the net external torque is zero, $L$ stays constant:",
      formula: "I_1\\omega_1 = I_2\\omega_2",
    },
    {
      type: "derivation",
      title: "Conservation of angular momentum",
      steps: [
        "$\\tau_{ext} = \\frac{dL}{dt}$. If the external torque is zero, $\\frac{dL}{dt} = 0$, so $L$ stays constant.",
        "About a fixed axis $L = I\\omega$, so $I_1\\omega_1 = I_2\\omega_2$.",
        "Pull your arms in on a spinning stool: $I$ falls, so $\\omega$ rises.",
      ],
      result: "I_1\\omega_1 = I_2\\omega_2",
    },
    {
      type: "visual",
      visual: "skater-spin",
      caption: "Pull the arms in or stretch them out. The angular momentum stays fixed, so the spin rate changes.",
    },
    {
      type: "predict",
      messages: ["A dancer spins at 2 rev/s with arms out. Pulling them in cuts her moment of inertia to half."],
      question: {
        kind: "mcq",
        id: "angular-momentum-conservation.dancer",
        question: "How fast does she spin now?",
        options: [
          { text: "4 rev/s", correct: true, feedback: "Yes. $I\\omega$ constant: half the $I$, twice the $\\omega$." },
          { text: "1 rev/s", feedback: "That's the other way round. Smaller $I$ needs a larger $\\omega$." },
          { text: "2 rev/s", feedback: "Her $I$ changed and no external torque acts, so $\\omega$ must change." },
        ],
      },
    },
    {
      type: "trap",
      question: {
        kind: "mcq",
        id: "angular-momentum-conservation.ke",
        question: "Is her rotational kinetic energy also conserved when she pulls her arms in?",
        options: [
          {
            text: "No, it increases",
            correct: true,
            feedback: "Yes. $K = L^2/2I$: with $L$ fixed and $I$ halved, $K$ doubles. The extra energy comes from her muscles doing work pulling her arms in.",
          },
          { text: "Yes, like angular momentum", feedback: "Only $L$ is conserved. $K = L^2/2I$ rises as $I$ falls; her muscles supply the energy." },
        ],
      },
    },
    {
      type: "worked",
      problem: "A turntable with $I = 0.4$ kg m² spins freely at 10 rad s⁻¹. A 2 kg lump of clay is dropped onto it 0.2 m from the axis and sticks. Find the new angular speed.",
      steps: [
        "No external torque about the axis, so $L = I\\omega$ is conserved.",
        "Before: $L = 0.4 \\times 10 = 4$ kg m² s⁻¹.",
        "After: $I = 0.4 + 2 \\times 0.2^2 = 0.48$ kg m², so $\\omega = 4/0.48$.",
      ],
      answer: "About 8.3 rad s⁻¹. Adding mass away from the axis slows the spin.",
    },
    {
      type: "explain-it",
      id: "angular-momentum-conservation.explain-diver",
      prompt: "Explain how a diver uses the conservation of angular momentum to do several somersaults before entering the water.",
      modelAnswer:
        "After leaving the board, no external torque acts on the diver about the centre of mass (gravity acts at the CM), so angular momentum $I\\omega$ stays constant. By tucking the arms and legs in, the diver reduces the moment of inertia, so the angular speed increases and several somersaults fit into the fall. Before entering the water the diver stretches out again, increasing $I$ and reducing $\\omega$ for a clean entry.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "1-mark",
          kind: "written",
          id: "angular-momentum-conservation.exam-state",
          question: "State the law of conservation of angular momentum.",
          modelAnswer: "If the net external torque on a system is zero, its total angular momentum remains constant.",
        },
        {
          format: "assertion-reason",
          kind: "mcq",
          id: "angular-momentum-conservation.exam-ar-skater",
          question:
            "**Assertion (A):** A skater spins faster on pulling the arms in.\n**Reason (R):** With no external torque, $I\\omega$ stays constant, so $\\omega$ increases when $I$ decreases.",
          options: ar(0, ["Correct.", "R explains A.", "R is true.", "A is true."]),
        },
        {
          format: "short-answer",
          kind: "written",
          id: "angular-momentum-conservation.exam-disc",
          question: "A disc ($I = 0.2$ kg m²) spins freely at 10 rad/s. A ring ($I = 0.05$ kg m²) at rest is dropped on it, coaxially, and they turn together. Find the final angular speed.",
          modelAnswer: "No external torque: $0.2 \\times 10 = (0.2 + 0.05)\\,\\omega$, so $\\omega = 2/0.25 = 8$ rad/s.",
        },
        {
          format: "challenge",
          kind: "mcq",
          id: "angular-momentum-conservation.exam-earth",
          question: "If the Earth shrank to half its radius with the same mass (a uniform sphere), how long would a day be?",
          options: [
            { text: "6 hours", correct: true, feedback: "Yes. $I \\propto R^2$ drops to a quarter, so $\\omega$ quadruples and the day is 24/4 = 6 h." },
            { text: "12 hours", feedback: "$I \\propto R^2$, so halving $R$ divides $I$ by 4, not 2." },
            { text: "48 hours", feedback: "Smaller $I$ means faster spin, so a shorter day." },
            { text: "96 hours", feedback: "The Earth would spin faster, not slower." },
          ],
        },
      ],
    },
    {
      type: "cheatsheet",
      definitions: [
        { term: "Law of conservation of angular momentum", meaning: "If the net external torque on a system is zero, its total angular momentum stays constant: $I\\omega$ = constant." },
      ],
      formulas: [
        { tex: "L = I\\omega = \\text{constant}\\quad(\\tau_{ext} = 0)", note: "Conservation of angular momentum.", units: "kg m² s⁻¹" },
      ],
      points: [
        "Pull arms in → $I$ falls → $\\omega$ rises (skater, diver).",
        "KE changes when $I$ changes: $K = L^2/2I$ (the person does work).",
        "Planets sweep equal areas in equal times: angular momentum conservation.",
      ],
      mistakes: [
        "Don't assume KE is conserved when $I$ changes.",
        "Don't apply conservation when there's an external torque.",
      ],
      examTips: [
        "Write $I_1\\omega_1 = I_2\\omega_2$ and solve.",
        "Say why external torque is zero.",
      ],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "angular-momentum-conservation.p-skater",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "A spinning ice skater pulls her arms in. Her angular speed",
      "options": [
        {
          "text": "becomes zero",
          "feedback": "No external torque acts, so she keeps spinning."
        },
        {
          "text": "decreases",
          "feedback": "Pulling the arms in reduces $I$, so $\\omega$ must increase to keep $L$ constant."
        },
        {
          "text": "increases",
          "correct": true,
          "feedback": "$I$ falls and $L = I\\omega$ stays constant, so $\\omega$ rises."
        },
        {
          "text": "stays the same",
          "feedback": "Angular momentum stays the same, not angular speed."
        }
      ]
    },
    {
      "id": "angular-momentum-conservation.p-earth-shrink",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "If the Earth shrank to half its radius with no change in mass, the length of a day would become",
      "options": [
        {
          "text": "12 hours",
          "feedback": "$I$ depends on $R^2$, not $R$."
        },
        {
          "text": "24 hours",
          "feedback": "Angular momentum is conserved, so $\\omega$ changes."
        },
        {
          "text": "6 hours",
          "correct": true,
          "feedback": "$I \\propto R^2$ becomes a quarter, so $\\omega$ becomes four times."
        },
        {
          "text": "48 hours",
          "feedback": "Shrinking makes it spin faster."
        }
      ]
    },
    {
      "id": "angular-momentum-conservation.p-two-discs",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "A disc of moment of inertia 0.2 kg m² spins at 10 rad s⁻¹. An identical disc at rest is dropped onto it along the same axis, and they spin together. Find the new angular speed and the change in kinetic energy.",
      "modelAnswer": "Angular momentum is conserved: $0.2 \\times 10 = 0.4\\,\\omega$, so the discs spin together at $\\omega = 5$ rad s⁻¹.\nThe kinetic energy falls from $\\tfrac12 \\times 0.2 \\times 100 = 10$ J to $\\tfrac12 \\times 0.4 \\times 25 = 5$ J; half is lost to friction between the discs."
    },
    {
      "id": "angular-momentum-conservation.p-l-equals-i-omega",
      "kind": "written",
      "marks": 2,
      "level": "difficult",
      "question": "Show that the angular momentum of a rigid body rotating about a fixed axis is $L = I\\omega$.",
      "modelAnswer": "Each particle moves in a circle of radius $r_i$ with speed $v_i = \\omega r_i$, so its angular momentum about the axis is $m_iv_ir_i = m_ir_i^2\\omega$.\nAdding over all the particles gives $L = (\\sum m_ir_i^2)\\,\\omega = I\\omega$."
    },
    {
      "id": "angular-momentum-conservation.p-skater-calc",
      "kind": "written",
      "marks": 3,
      "level": "average",
      "question": "A skater spins at 2 revolutions per second with a moment of inertia of 4 kg m². She pulls her arms in, reducing it to 1.6 kg m². Find her new rate of spin. Where does the extra kinetic energy come from?",
      "modelAnswer": "No external torque acts, so her angular momentum is conserved: $4 \\times 2 = 1.6\\,\\nu$.\nSo she now spins at $\\nu = 5$ revolutions per second.\nHer kinetic energy increases because she does work with her muscles to pull her arms inwards."
    },
    {
      "id": "angular-momentum-conservation.p-turntable",
      "kind": "written",
      "marks": 3,
      "level": "difficult",
      "question": "A turntable is a uniform disc of mass 120 kg and radius 2 m, spinning freely at 1 rad s⁻¹. A 60 kg person stands at its rim and then walks to the centre. Find the new angular speed.",
      "modelAnswer": "At the start, the disc has $I = \\tfrac12 \\times 120 \\times 2^2 = 240$ kg m², and the person at the rim adds $60 \\times 2^2 = 240$ kg m², giving 480 kg m².\nAt the centre the person adds almost nothing, so the moment of inertia falls to 240 kg m².\nAngular momentum is conserved: $480 \\times 1 = 240\\,\\omega$, so the new angular speed is 2 rad s⁻¹."
    },
    {
      "id": "angular-momentum-conservation.p-law-full",
      "kind": "written",
      "marks": 5,
      "level": "average",
      "question": "(a) State the law of conservation of angular momentum and derive it from $\\tau = dL/dt$. (b) Explain how a diver uses it. (c) A person on a rotating stool holds dumbbells out, with $I = 6$ kg m² and $\\omega = 1$ rad s⁻¹. Pulling them in reduces $I$ to 2 kg m². Find the new $\\omega$ and the change in kinetic energy.",
      "modelAnswer": "(a) If no net external torque acts on a system, its total angular momentum stays constant.\nSince $\\tau = dL/dt$, $\\tau = 0$ means $dL/dt = 0$, so $L$ is constant.\n(b) A diver tucks in the arms and legs to reduce $I$ and so spins faster, then straightens out to slow the spin before entering the water.\n(c) Angular momentum is conserved: $6 \\times 1 = 2\\,\\omega$, so the new angular speed is 3 rad s⁻¹.\nThe kinetic energy rises from $\\tfrac12 \\times 6 \\times 1 = 3$ J to $\\tfrac12 \\times 2 \\times 9 = 9$ J; the extra 6 J comes from the work done by the person's arms."
    },
    {
      "id": "angular-momentum-conservation.p-clay-disc",
      "kind": "written",
      "marks": 5,
      "level": "difficult",
      "question": "A disc of mass 1 kg and radius 0.2 m is free to turn about its fixed axis and is at rest. A 20 g lump of clay moving at 10 m s⁻¹ along a tangent strikes the rim and sticks. Find (a) the angular momentum brought in, (b) the new moment of inertia, (c) the final angular speed, (d) the kinetic energy lost. (e) Why is linear momentum not conserved here?",
      "modelAnswer": "(a) About the axis, the clay's angular momentum is $mvR = 0.02 \\times 10 \\times 0.2 = 0.04$ kg m² s⁻¹.\n(b) The disc has $I = \\tfrac12 \\times 1 \\times 0.2^2 = 0.02$ kg m², and the clay at the rim adds $0.02 \\times 0.2^2 = 0.0008$ kg m², giving 0.0208 kg m².\n(c) Angular momentum about the axis is conserved, so $\\omega = 0.04/0.0208 \\approx 1.92$ rad s⁻¹.\n(d) The kinetic energy falls from $\\tfrac12 \\times 0.02 \\times 10^2 = 1$ J to $\\tfrac12 \\times 0.0208 \\times 1.92^2 \\approx 0.04$ J, so about 0.96 J is lost.\n(e) The fixed axle pushes on the disc during the impact, an external force, but it exerts no torque about the axis, so only angular momentum is conserved."
    },
    {
      "id": "angular-momentum-conservation.p-ar-skater",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "**Assertion (A):** A spinning skater spins faster when she pulls her arms in.\n**Reason (R):** With no external torque, $I\\omega$ stays constant, and pulling the arms in reduces $I$.",
      "options": [
        {
          "text": "Both A and R are true, and R is the correct explanation of A.",
          "correct": true,
          "feedback": "Correct."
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
      "id": "angular-momentum-conservation.p-ar-kepler",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "**Assertion (A):** A planet moves faster when it is closer to the Sun.\n**Reason (R):** The Sun's gravitational pull on a planet is the same at every point of its orbit.",
      "options": [
        {
          "text": "Both A and R are true, and R is the correct explanation of A.",
          "feedback": "R is false, so it can't explain A."
        },
        {
          "text": "Both A and R are true, but R is not the correct explanation of A.",
          "feedback": "R is false. The pull is stronger when the planet is closer."
        },
        {
          "text": "A is true, but R is false.",
          "correct": true,
          "feedback": "Correct. A is true, but R is false. The pull is stronger when the planet is closer."
        },
        {
          "text": "Both A and R are false.",
          "feedback": "A is true."
        }
      ],
      "form": "assertion-reason"
    },
    {
      "id": "angular-momentum-conservation.p-case-stool",
      "kind": "case",
      "marks": 4,
      "level": "average",
      "passage": "A student sits on a freely turning stool holding dumbbells at arm's length. The moment of inertia is 6 kg m² and the stool turns at 1 rad s⁻¹. She pulls the dumbbells in, reducing the moment of inertia to 2 kg m².",
      "parts": [
        {
          "kind": "mcq",
          "id": "angular-momentum-conservation.p-case-stool-1",
          "question": "Her angular momentum before is",
          "options": [
            {
              "text": "12 kg m² s⁻¹",
              "feedback": "6 × 1 = 6."
            },
            {
              "text": "6 kg m² s⁻¹",
              "correct": true,
              "feedback": "$I\\omega = 6 \\times 1$."
            },
            {
              "text": "3 kg m² s⁻¹",
              "feedback": "$I\\omega$, no ½."
            },
            {
              "text": "2 kg m² s⁻¹",
              "feedback": "Use the starting moment of inertia."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "angular-momentum-conservation.p-case-stool-2",
          "question": "Her new angular speed is",
          "options": [
            {
              "text": "1/3 rad s⁻¹",
              "feedback": "She speeds up."
            },
            {
              "text": "3 rad s⁻¹",
              "correct": true,
              "feedback": "6 ÷ 2."
            },
            {
              "text": "1 rad s⁻¹",
              "feedback": "Smaller $I$, faster spin."
            },
            {
              "text": "12 rad s⁻¹",
              "feedback": "6 ÷ 2 = 3."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "angular-momentum-conservation.p-case-stool-3",
          "question": "Her rotational kinetic energy changes from",
          "options": [
            {
              "text": "6 J to 18 J",
              "feedback": "Use the $\\tfrac12$."
            },
            {
              "text": "3 J to 3 J",
              "feedback": "Kinetic energy isn't conserved here."
            },
            {
              "text": "3 J to 9 J",
              "correct": true,
              "feedback": "$\\tfrac12 \\times 6 \\times 1$ to $\\tfrac12 \\times 2 \\times 9$."
            },
            {
              "text": "9 J to 3 J",
              "feedback": "It increases."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "angular-momentum-conservation.p-case-stool-4",
          "question": "The extra energy comes from",
          "options": [
            {
              "text": "an external torque",
              "feedback": "No external torque acts."
            },
            {
              "text": "the stool's friction",
              "feedback": "The stool turns freely."
            },
            {
              "text": "the work her arms do pulling the dumbbells in",
              "correct": true,
              "feedback": "Internal work changes the kinetic energy."
            },
            {
              "text": "nowhere: energy isn't conserved",
              "feedback": "Energy is conserved; her muscles do work."
            }
          ]
        }
      ]
    },
  ],
  // practice-bank:end
};
