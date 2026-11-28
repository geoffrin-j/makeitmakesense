import type { Topic } from "../../schema";
import { ar } from "../shared";

export const torqueAngularMomentum: Topic = {
  id: "torque-angular-momentum",
  title: "Torque and angular momentum",
  summary: "Push a door near its hinges and it barely moves. Push at the handle and it swings. Same force, different turning effect.",
  minutes: 13,
  screens: [
    {
      type: "hook",
      messages: ["You push a heavy door with the same force, first near the hinges, then at the handle."],
      question: {
        kind: "mcq",
        id: "torque-angular-momentum.door",
        question: "Why does pushing at the handle work so much better?",
        options: [
          {
            text: "The turning effect depends on the force and its distance from the hinge",
            correct: true,
            feedback: "Yes. Same force, bigger lever arm, bigger turning effect. That turning effect is torque.",
          },
          { text: "The door is lighter at the handle end", feedback: "The door's mass doesn't change. What changes is how far from the axis you push." },
          { text: "It doesn't; it just feels that way", feedback: "Try it: near the hinges you'd need a much larger force to get the same swing." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "So the turning effect of a force depends on two things: how hard you push, and how far from the hinge you push. Double either, and the door turns twice as readily.",
        "Direction matters too: only the part of the force at right angles to the door turns it. The quantity that captures all of this has a name.",
      ],
    },
    {
      type: "name-it",
      term: "Torque (moment of force)",
      statement:
        "The torque of a force $\\vec F$ acting at position $\\vec r$ (from the axis or origin) is $\\vec\\tau = \\vec r\\times\\vec F$. Its magnitude is $rF\\sin\\theta = r_\\perp F$, where $r_\\perp$ is the perpendicular distance from the axis to the force's line of action (the lever arm). Unit: N m.",
      formula: "\\vec\\tau = \\vec r \\times \\vec F, \\qquad \\tau = r F\\sin\\theta",
    },
    {
      type: "trap",
      messages: ["You push the door at the handle, but directly towards the hinges, along the door's plane."],
      question: {
        kind: "mcq",
        id: "torque-angular-momentum.along",
        question: "What happens?",
        options: [
          { text: "Nothing turns: the torque is zero", correct: true, feedback: "Yes. The force's line of action passes through the axis ($\\theta = 0$), so the lever arm is zero." },
          { text: "It swings, because you're pushing at the handle", feedback: "Where you push matters, but so does direction. Along the door, $\\sin\\theta = 0$." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "In straight-line motion, force changes momentum: $\\vec F = d\\vec p/dt$. Rotation has a matching pair.",
        "Torque is the turning version of force. Its partner is the turning version of momentum: how much 'spin' a body carries about a point. A spinning top has it; so does a planet going round the Sun.",
      ],
    },
    {
      type: "name-it",
      term: "Angular momentum",
      statement:
        "The angular momentum of a particle about a point is $\\vec l = \\vec r\\times\\vec p$, with magnitude $rp\\sin\\theta$. Its rate of change equals the torque, just as $d\\vec p/dt = \\vec F$. For a system, $d\\vec L/dt = \\vec\\tau_{ext}$.",
      formula: "\\frac{d\\vec l}{dt} = \\vec\\tau",
    },
    {
      type: "derivation",
      title: "Torque is the rate of change of angular momentum",
      steps: [
        "$\\vec l = \\vec r\\times\\vec p$. Differentiate, keeping the order: $\\frac{d\\vec l}{dt} = \\frac{d\\vec r}{dt}\\times\\vec p + \\vec r\\times\\frac{d\\vec p}{dt}$.",
        "$\\frac{d\\vec r}{dt} = \\vec v$ and $\\vec p = m\\vec v$, so the first term is $\\vec v\\times m\\vec v = 0$ (parallel vectors).",
        "$\\frac{d\\vec p}{dt} = \\vec F$, so the second term is $\\vec r\\times\\vec F = \\vec\\tau$.",
        "For a system of particles the internal torques cancel in pairs, leaving $\\frac{d\\vec L}{dt} = \\vec\\tau_{ext}$.",
      ],
      result: "\\vec\\tau = \\frac{d\\vec l}{dt}",
    },
    {
      type: "predict",
      messages: ["A particle moves in a straight line at constant velocity, not passing through a point O."],
      question: {
        kind: "mcq",
        id: "torque-angular-momentum.straight",
        question: "Its angular momentum about O:",
        options: [
          {
            text: "Stays constant",
            correct: true,
            feedback: "Yes. $l = mv\\,r\\sin\\theta = mv\\,d$, where $d$ (the perpendicular distance from O to the line) never changes. Its direction stays fixed too.",
          },
          { text: "Keeps changing, as $r$ changes", feedback: "$r$ changes, but $r\\sin\\theta$ is the fixed perpendicular distance from O to the line." },
          { text: "Is zero; it isn't rotating", feedback: "A particle needn't go round to have angular momentum about a point; it just needs a lever arm." },
        ],
      },
    },
    {
      type: "worked",
      problem: "You push a door with 20 N at the handle, 0.8 m from the hinge line. Find the torque when you push (a) at right angles to the door, (b) at 60° to the door, (c) along the door towards the hinge.",
      steps: [
        "$\\tau = rF\\sin\\theta$, where $\\theta$ is the angle between the door (along $\\vec r$) and the force.",
        "(a) $\\theta = 90°$: $\\tau = 0.8 \\times 20 \\times 1 = 16$ N m.",
        "(b) $\\theta = 60°$: $\\tau = 0.8 \\times 20 \\times 0.866 \\approx 13.9$ N m.",
        "(c) $\\theta = 0°$: $\\tau = 0$. The door doesn't turn at all.",
      ],
      answer: "16 N m; about 13.9 N m; 0.",
    },
    {
      type: "explain-it",
      id: "torque-angular-momentum.explain-derive",
      prompt: "Show that $d\\vec l/dt = \\vec\\tau$ for a single particle.",
      modelAnswer:
        "$\\vec l = \\vec r\\times\\vec p$. Differentiate: $d\\vec l/dt$ $= (d\\vec r/dt)\\times\\vec p + \\vec r\\times(d\\vec p/dt)$ $= \\vec v\\times m\\vec v + \\vec r\\times\\vec F$. The first term is zero because a vector crossed with a parallel vector is zero. So $d\\vec l/dt = \\vec r\\times\\vec F = \\vec\\tau$.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "1-mark",
          kind: "written",
          id: "torque-angular-momentum.exam-unit",
          question: "Give the SI units of torque and of angular momentum.",
          modelAnswer: "Torque: N m. Angular momentum: kg m² s⁻¹ (= J s).",
        },
        {
          format: "assertion-reason",
          kind: "mcq",
          id: "torque-angular-momentum.exam-ar-handle",
          question:
            "**Assertion (A):** Door handles are fixed far from the hinges.\n**Reason (R):** For a given force, torque increases with the perpendicular distance from the axis.",
          options: ar(0, ["Correct.", "R explains A: bigger lever arm, bigger torque.", "R is true: $\\tau = r_\\perp F$.", "A is true."]),
        },
        {
          format: "short-answer",
          kind: "written",
          id: "torque-angular-momentum.exam-compute",
          question: "Find the torque about the origin of $\\vec F = 7\\hat i + 3\\hat j - 5\\hat k$ acting at $\\vec r = \\hat i - \\hat j + \\hat k$.",
          modelAnswer:
            "$\\vec\\tau = \\vec r\\times\\vec F$, using the determinant:\n$\\tau_x = (-1)(-5) - (1)(3) = 2$\n$\\tau_y = -[(1)(-5) - (1)(7)] = 12$\n$\\tau_z = (1)(3) - (-1)(7) = 10$\nSo $\\vec\\tau = 2\\hat i + 12\\hat j + 10\\hat k$ N m.",
        },
        {
          format: "challenge",
          kind: "mcq",
          id: "torque-angular-momentum.exam-spanner",
          question: "A 20 N force acts at the end of a 0.3 m spanner, at 30° to the spanner. What is the torque on the nut?",
          options: [
            { text: "3 N m", correct: true, feedback: "Yes. $\\tau = rF\\sin\\theta = 0.3 \\times 20 \\times 0.5 = 3$ N m." },
            { text: "6 N m", feedback: "That's for a perpendicular push. At 30°, multiply by $\\sin 30° = 0.5$." },
            { text: "5.2 N m", feedback: "That uses $\\cos 30°$. Torque uses the sine of the angle between $\\vec r$ and $\\vec F$." },
            { text: "0.3 N m", feedback: "Multiply all three: $r$, $F$ and $\\sin\\theta$." },
          ],
        },
      ],
    },
    {
      type: "cheatsheet",
      definitions: [
        { term: "Torque", meaning: "Turning effect of a force: $\\vec\\tau = \\vec r\\times\\vec F$, magnitude $rF\\sin\\theta$." },
        { term: "Angular momentum", meaning: "$\\vec l = \\vec r\\times\\vec p$." },
      ],
      formulas: [
        { tex: "\\vec\\tau = \\frac{d\\vec L}{dt}", note: "Rotational form of Newton's second law.", units: "$\\tau$: N m (not joule); $L$: kg m² s⁻¹ = J s" },
      ],
      points: [
        "Torque is largest when the force is perpendicular to the lever arm.",
        "Torque and work have the same dimensions but torque is a vector.",
        "Force through the axis gives zero torque.",
      ],
      mistakes: [
        "Don't use the full distance when the force isn't perpendicular; use $r\\sin\\theta$.",
        "Don't write torque in joules, though it has the same dimensions as work.",
        "Don't forget the direction (right-hand rule).",
      ],
      examTips: [
        "Use the perpendicular distance (moment arm).",
        "Derive $\\tau = dL/dt$ by differentiating $\\vec r\\times\\vec p$.",
      ],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "torque-angular-momentum.p-define-torque",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "The SI unit of torque is",
      "options": [
        {
          "text": "N m⁻¹",
          "feedback": "Torque multiplies by distance."
        },
        {
          "text": "N",
          "feedback": "That is force."
        },
        {
          "text": "J s",
          "feedback": "That's the unit of angular momentum."
        },
        {
          "text": "N m",
          "correct": true,
          "feedback": "Force × perpendicular distance."
        }
      ]
    },
    {
      "id": "torque-angular-momentum.p-spanner",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "A 50 N force is applied at right angles to the end of a 0.3 m spanner. Find the torque. Why is a longer spanner easier to use?",
      "modelAnswer": "The torque is the force times its perpendicular distance from the axis: $\\tau = rF = 0.3 \\times 50 = 15$ N m.\nA longer spanner increases $r$, so the same torque can be produced with a smaller force."
    },
    {
      "id": "torque-angular-momentum.p-tau-vector",
      "kind": "written",
      "marks": 2,
      "level": "difficult",
      "question": "A force $\\vec F = 3\\hat i + \\hat j$ N acts at a point with position vector $\\vec r = \\hat i + 2\\hat j$ m. Find the torque about the origin.",
      "modelAnswer": "The torque is the cross product of the position vector and the force: $\\vec\\tau = \\vec r \\times \\vec F$.\nOnly the $\\hat k$ term survives: $\\vec\\tau = (1 \\times 1 - 2 \\times 3)\\hat k = -5\\hat k$ N m."
    },
    {
      "id": "torque-angular-momentum.p-tau-dldt",
      "kind": "written",
      "marks": 3,
      "level": "average",
      "question": "Show that the torque on a particle equals the rate of change of its angular momentum, $\\vec\\tau = d\\vec l/dt$.",
      "modelAnswer": "The angular momentum of the particle is $\\vec l = \\vec r \\times \\vec p$.\nDifferentiating with the product rule gives $\\dfrac{d\\vec l}{dt} = \\dfrac{d\\vec r}{dt} \\times \\vec p + \\vec r \\times \\dfrac{d\\vec p}{dt} = \\vec v \\times m\\vec v + \\vec r \\times \\vec F$.\nThe first term is zero because $\\vec v$ is parallel to itself, so $d\\vec l/dt = \\vec r \\times \\vec F = \\vec\\tau$."
    },
    {
      "id": "torque-angular-momentum.p-full",
      "kind": "written",
      "marks": 5,
      "level": "easy",
      "question": "(a) Define torque and angular momentum as vectors, with their units. (b) State the relation between them. (c) A 20 N force acts at right angles to a door, 0.8 m from the hinges. Find the torque.",
      "modelAnswer": "(a) The torque of a force about a point is $\\vec\\tau = \\vec r \\times \\vec F$, with magnitude $rF\\sin\\theta$; its unit is N m.\nThe angular momentum of a particle about a point is $\\vec l = \\vec r \\times \\vec p$, with magnitude $rp\\sin\\theta$; its unit is kg m² s⁻¹.\n(b) The net torque equals the rate of change of angular momentum: $\\vec\\tau = d\\vec L/dt$.\nSo if no net external torque acts, the angular momentum stays constant.\n(c) The torque on the door is $\\tau = rF = 0.8 \\times 20 = 16$ N m, about the hinge line."
    },
    {
      "id": "torque-angular-momentum.p-ar-handle",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "**Assertion (A):** A door handle is fixed far from the hinges.\n**Reason (R):** Torque does not depend on where the force is applied.",
      "options": [
        {
          "text": "Both A and R are true, and R is the correct explanation of A.",
          "feedback": "R is false, so it can't explain A."
        },
        {
          "text": "Both A and R are true, but R is not the correct explanation of A.",
          "feedback": "R is false. Torque grows with the perpendicular distance from the axis."
        },
        {
          "text": "A is true, but R is false.",
          "correct": true,
          "feedback": "Correct. A is true, but R is false. Torque grows with the perpendicular distance from the axis."
        },
        {
          "text": "Both A and R are false.",
          "feedback": "A is true."
        }
      ],
      "form": "assertion-reason"
    },
    {
      "id": "torque-angular-momentum.p-ar-radial",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "**Assertion (A):** A force acting along the line joining its point of application to the axis produces no torque.\n**Reason (R):** Torque is $rF\\sin\\theta$, and $\\theta = 0$ for such a force.",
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
      "id": "torque-angular-momentum.p-case-spanner",
      "kind": "case",
      "marks": 4,
      "level": "easy",
      "passage": "A mechanic loosens a nut with a spanner. The turning effect (torque) depends on the force and its perpendicular distance from the axis of the nut.",
      "parts": [
        {
          "kind": "mcq",
          "id": "torque-angular-momentum.p-case-spanner-1",
          "question": "A 40 N force at right angles, 0.25 m from the nut, gives a torque of",
          "options": [
            {
              "text": "0.1 N m",
              "feedback": "40 × 0.25 = 10."
            },
            {
              "text": "40 N m",
              "feedback": "Multiply by 0.25 m."
            },
            {
              "text": "160 N m",
              "feedback": "Multiply, don't divide."
            },
            {
              "text": "10 N m",
              "correct": true,
              "feedback": "40 × 0.25."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "torque-angular-momentum.p-case-spanner-2",
          "question": "With a spanner twice as long, the same torque needs a force of",
          "options": [
            {
              "text": "10 N",
              "feedback": "Half of 40 N."
            },
            {
              "text": "80 N",
              "feedback": "A longer spanner needs less force."
            },
            {
              "text": "40 N",
              "feedback": "The distance has doubled."
            },
            {
              "text": "20 N",
              "correct": true,
              "feedback": "Double the distance, half the force."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "torque-angular-momentum.p-case-spanner-3",
          "question": "A force pushing straight along the spanner towards the nut gives",
          "options": [
            {
              "text": "negative torque",
              "feedback": "It gives none."
            },
            {
              "text": "the largest torque",
              "feedback": "It has no perpendicular distance."
            },
            {
              "text": "half the torque",
              "feedback": "$\\sin 0^\\circ = 0$."
            },
            {
              "text": "no torque",
              "correct": true,
              "feedback": "Its line passes through the axis."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "torque-angular-momentum.p-case-spanner-4",
          "question": "Torque is best written as",
          "options": [
            {
              "text": "$\\vec\\tau = \\vec r \\times \\vec F$",
              "correct": true,
              "feedback": "A vector perpendicular to $\\vec r$ and $\\vec F$."
            },
            {
              "text": "$\\tau = F/r$",
              "feedback": "It grows with $r$."
            },
            {
              "text": "$\\tau = mr^2$",
              "feedback": "That's moment of inertia."
            },
            {
              "text": "$\\tau = \\vec r \\cdot \\vec F$",
              "feedback": "Torque is a cross product."
            }
          ]
        }
      ]
    },
  ],
  // practice-bank:end
};
