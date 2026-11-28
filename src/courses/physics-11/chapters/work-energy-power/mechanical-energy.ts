import type { Topic } from "../../schema";
import { ar } from "../shared";

export const mechanicalEnergy: Topic = {
  id: "mechanical-energy",
  title: "Potential energy and conservation of mechanical energy",
  summary: "A swing trades height for speed and back again. Without friction, it would never stop.",
  minutes: 14,
  screens: [
    {
      type: "hook",
      messages: ["On a playground swing, you're slowest at the highest point and fastest at the bottom. Ignore air and friction."],
      question: {
        kind: "mcq",
        id: "mechanical-energy.swing",
        question: "Where does the extra speed at the bottom come from?",
        options: [
          { text: "Energy stored by your height turns into energy of motion", correct: true, feedback: "Yes. Height stores energy (potential energy); falling converts it to kinetic energy, and climbing converts it back." },
          { text: "The chains push you", feedback: "The chains' tension is always perpendicular to your motion, so it does no work. Gravity is what speeds you up." },
          { text: "You create it by leaning", feedback: "Pumping adds a little energy, but even without it the swing speeds up on the way down: gravity converts height to speed." },
        ],
      },
    },
    {
      type: "name-it",
      term: "Potential energy and conservative forces",
      statement:
        "A force is **conservative** if the work it does depends only on the start and end points, not on the path (equivalently, zero work round any closed path). Gravity and spring forces are conservative; friction is not. For such a force, a **potential energy** $V$ can be defined, with $F = -dV/dx$. Near the Earth: $V = mgh$.",
    },
    {
      type: "chat",
      messages: [
        "Work done by a conservative force = $-\\Delta V$. By the work–energy theorem it's also $\\Delta K$. So $\\Delta K + \\Delta V = 0$.",
        "That means $K + V$ never changes, as long as only conservative forces do work.",
      ],
    },
    {
      type: "name-it",
      term: "Conservation of mechanical energy",
      statement:
        "If only conservative forces do work on a body, its total mechanical energy, kinetic plus potential, stays constant.",
      formula: "K + V = \\text{constant}, \\qquad \\tfrac{1}{2}mv^2 + mgh = \\text{constant}",
    },
    {
      type: "derivation",
      title: "Energy is conserved for a freely falling body",
      steps: [
        "A ball of mass $m$ falls from rest from height $h$. Look at three points: A at the top, B after falling $x$, C at the ground.",
        "At A: PE $= mgh$, KE $= 0$. Total $= mgh$.",
        "At B: PE $= mg(h - x)$. From $v^2 = 2gx$, KE $= \\tfrac12 m(2gx) = mgx$. Total $= mgh$.",
        "At C: PE $= 0$. From $v^2 = 2gh$, KE $= mgh$. Total $= mgh$.",
        "The total is the same everywhere: when only gravity does work, mechanical energy is conserved.",
      ],
      result: "K + U = mgh",
    },
    {
      type: "visual",
      visual: "energy-bars",
      caption: "Slide the 2 kg block down the smooth slope. Potential energy turns into kinetic energy; the total stays 100 J.",
    },
    {
      type: "predict",
      messages: ["A ball is dropped from 5 m. Ignore air; $g = 10$ m s⁻²."],
      question: {
        kind: "mcq",
        id: "mechanical-energy.drop",
        question: "How fast is it moving just before it hits the ground?",
        options: [
          { text: "10 m/s", correct: true, feedback: "Yes. $mgh = \\frac{1}{2}mv^2$ gives $v = \\sqrt{2gh} = 10$ m/s. Mass cancels." },
          { text: "50 m/s", feedback: "That's $gh$. Use $v = \\sqrt{2gh}$." },
          { text: "It depends on its mass", feedback: "$m$ appears on both sides of $mgh = \\frac{1}{2}mv^2$ and cancels." },
        ],
      },
    },
    {
      type: "trap",
      messages: ["A box slides down a rough ramp. It reaches the bottom slower than $\\sqrt{2gh}$."],
      question: {
        kind: "mcq",
        id: "mechanical-energy.friction",
        question: "Has energy been destroyed?",
        options: [
          {
            text: "No; friction turned some mechanical energy into heat",
            correct: true,
            feedback: "Yes. Mechanical energy isn't conserved with friction, but total energy is. The lost K + V shows up as heat and sound.",
          },
          { text: "Yes, friction destroys energy", feedback: "Energy is never destroyed. Friction converts mechanical energy into heat." },
        ],
      },
    },
    {
      type: "predict",
      messages: [
        "A bob on a string of length $L$ is given just enough speed $v_0$ at the bottom to reach the top of a vertical circle, where the string just goes slack (so $v_C^2 = gL$ there).",
      ],
      question: {
        kind: "mcq",
        id: "mechanical-energy.loop",
        question: "What is $v_0$?",
        options: [
          { text: "$\\sqrt{5gL}$", correct: true, feedback: "Yes. $\\frac{1}{2}mv_0^2 = \\frac{1}{2}m(gL) + mg(2L)$, so $v_0^2 = 5gL$." },
          { text: "$\\sqrt{4gL}$", feedback: "That assumes it stops at the top. It still needs $v_C^2 = gL$ there to keep the string taut." },
          { text: "$\\sqrt{gL}$", feedback: "That's the speed at the top. It must also climb a height $2L$." },
        ],
      },
    },
    {
      type: "worked",
      problem: "A 2 kg block is released from rest 5 m up a smooth curved slide. How fast is it moving when it is 1.8 m above the ground? ($g = 10$ m s⁻²)",
      steps: [
        "Smooth slide: only gravity does work (the normal force is perpendicular to the motion), so $K + V$ is constant.",
        "Start: $K = 0$, $V = mg \\times 5$. At 1.8 m: $K = \\tfrac12 mv^2$, $V = mg \\times 1.8$.",
        "$\\tfrac12 mv^2 = mg(5 - 1.8)$, so $v^2 = 2 \\times 10 \\times 3.2 = 64$. The mass cancels, and the shape of the slide doesn't matter.",
      ],
      answer: "8 m s⁻¹.",
    },
    {
      type: "explain-it",
      id: "mechanical-energy.explain-conserve",
      prompt: "Prove that mechanical energy is conserved for a body falling freely under gravity.",
      modelAnswer:
        "Let the body fall from rest at height $H$. At the top: $K = 0$, $V = mgH$, total $= mgH$. After falling a distance $x$ (height $H - x$): $v^2 = 2gx$, so $K = mgx$ and $V = mg(H - x)$; total $= mgH$. At the ground: $v^2 = 2gH$, $K = mgH$, $V = 0$; total $= mgH$. The sum K + V is the same at every point, so mechanical energy is conserved.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "1-mark",
          kind: "written",
          id: "mechanical-energy.exam-conservative",
          question: "Define a conservative force. Give one example of a non-conservative force.",
          modelAnswer: "A force whose work depends only on the initial and final positions, not the path (zero work around a closed path). Non-conservative: friction (or air resistance).",
        },
        {
          format: "assertion-reason",
          kind: "mcq",
          id: "mechanical-energy.exam-ar-tension",
          question:
            "**Assertion (A):** For a pendulum bob swinging in a vertical circle, the string's tension does no work.\n**Reason (R):** Tension is always perpendicular to the bob's velocity.",
          options: ar(0, ["Correct.", "R explains A.", "R is true: tension acts along the radius.", "A is true."]),
        },
        {
          format: "short-answer",
          kind: "written",
          id: "mechanical-energy.exam-ratio",
          question: "For the bob that just completes a vertical circle (string of length $L$), find the speed at the horizontal position B, and the ratio $K_B/K_C$, where C is the top.",
          modelAnswer:
            "At C, $v_C^2 = gL$. Energy from B (height $L$) to C (height $2L$): $\\frac{1}{2}mv_B^2 = \\frac{1}{2}m(gL) + mgL$, so $v_B = \\sqrt{3gL}$.\n$K_B/K_C = v_B^2/v_C^2 = 3gL/gL = 3$.",
        },
        {
          format: "challenge",
          kind: "mcq",
          id: "mechanical-energy.exam-incline",
          question: "Two identical balls start from the same height: one slides down a smooth steep slope, the other down a smooth gentle slope. Compare their speeds at the bottom.",
          options: [
            { text: "Equal", correct: true, feedback: "Yes. Both lose the same $mgh$ and the normal force does no work. Only the time taken differs." },
            { text: "The steep one is faster", feedback: "It gets there sooner, but with the same speed: $v = \\sqrt{2gh}$." },
            { text: "The gentle one is faster", feedback: "Same height drop, no friction: same final speed." },
            { text: "It depends on their masses", feedback: "Identical balls, and anyway mass cancels in $\\sqrt{2gh}$." },
          ],
        },
      ],
    },
    {
      type: "cheatsheet",
      definitions: [
        { term: "Conservative force", meaning: "Work done depends only on start and end points (zero round the closed path); e.g. gravity, spring force." },
        { term: "Potential energy", meaning: "Energy of position, defined for conservative forces: $F = -dV/dx$." },
      ],
      formulas: [
        { tex: "V = mgh", note: "Gravitational PE near Earth's surface.", units: "J" },
        { tex: "K + V = \\text{constant}", note: "Conservation of mechanical energy (only conservative forces).", units: "J" },
      ],
      points: [
        "Friction is non-conservative: mechanical energy turns into heat.",
        "Pendulum: KE max at bottom, PE max at the ends.",
        "Speed at the bottom of a frictionless slope $= \\sqrt{2gh}$, whatever its shape.",
      ],
      mistakes: [
        "Don't apply conservation of mechanical energy with friction acting.",
        "Don't forget to state the zero level of PE.",
        "Don't think speed at the bottom depends on the slope's shape (frictionless).",
      ],
      examTips: [
        "Write energy at two points and equate.",
        "State the zero of PE you've chosen.",
      ],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "mechanical-energy.p-conservative",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "Which of these is a conservative force?",
      "options": [
        {
          "text": "Gravitational force",
          "correct": true,
          "feedback": "Its work doesn't depend on the path, so energy can be stored as potential energy."
        },
        {
          "text": "Air resistance",
          "feedback": "Air drag is non-conservative."
        },
        {
          "text": "Kinetic friction",
          "feedback": "Friction depends on the path and turns energy into heat; it is non-conservative."
        },
        {
          "text": "Viscous force",
          "feedback": "Viscous drag is non-conservative."
        }
      ]
    },
    {
      "id": "mechanical-energy.p-drop-5",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "Using conservation of energy, find the speed of a ball dropped from a height of 5 m just before it hits the ground. Take $g = 10$ m s⁻².",
      "modelAnswer": "The potential energy lost becomes kinetic energy: $mgh = \\tfrac12 mv^2$.\nSo the speed just before impact is $v = \\sqrt{2gh} = \\sqrt{2 \\times 10 \\times 5} = 10$ m s⁻¹."
    },
    {
      "id": "mechanical-energy.p-pendulum-60",
      "kind": "written",
      "marks": 2,
      "level": "difficult",
      "question": "A pendulum of length 1 m is released from rest at 60° to the vertical. Find the speed of the bob at the lowest point. Take $g = 10$ m s⁻².",
      "modelAnswer": "The bob falls through a height $h = L(1 - \\cos 60^\\circ) = 0.5$ m on its way to the lowest point.\nSo its speed there is $v = \\sqrt{2gh} = \\sqrt{10} \\approx 3.16$ m s⁻¹."
    },
    {
      "id": "mechanical-energy.p-ke-pe",
      "kind": "written",
      "marks": 3,
      "level": "easy",
      "question": "Define kinetic energy and gravitational potential energy, with a formula and an example of each.",
      "modelAnswer": "Kinetic energy is the energy a body has because of its motion, $K = \\tfrac12 mv^2$; a moving car has kinetic energy.\nGravitational potential energy is the energy a body has because of its height, $U = mgh$ near the Earth's surface.\nWater stored in a dam has potential energy, which turns into kinetic energy as it flows down."
    },
    {
      "id": "mechanical-energy.p-incline-slide",
      "kind": "written",
      "marks": 3,
      "level": "average",
      "question": "A 2 kg block slides 5 m from rest down a smooth incline of 30°. Find the height it falls, its speed at the bottom and its kinetic energy there. Take $g = 10$ m s⁻².",
      "modelAnswer": "The block falls through a height $h = 5\\sin 30^\\circ = 2.5$ m.\nOn a smooth incline mechanical energy is conserved, so the speed at the bottom is $v = \\sqrt{2gh} = \\sqrt{50} \\approx 7.07$ m s⁻¹.\nIts kinetic energy there equals the potential energy lost, $mgh = 2 \\times 10 \\times 2.5 = 50$ J."
    },
    {
      "id": "mechanical-energy.p-loop",
      "kind": "written",
      "marks": 3,
      "level": "difficult",
      "question": "A small ball is released from rest at height $h$ on a smooth track that ends in a vertical loop of radius $R$. Find the least $h$ for the ball to go round the loop.",
      "modelAnswer": "At the top of the loop the ball needs at least enough speed for gravity alone to give the centripetal force: $mg = mv^2/R$, so $v^2 = gR$.\nConserving energy from the start to the top of the loop (height $2R$): $mgh = mg(2R) + \\tfrac12 m(gR)$.\nSo the least height is $h = 2.5R$."
    },
    {
      "id": "mechanical-energy.p-free-fall-proof",
      "kind": "written",
      "marks": 5,
      "level": "easy",
      "question": "Show that the total mechanical energy of a freely falling body stays constant. Consider the body at the top (height $H$), after falling a distance $x$, and just before reaching the ground.",
      "modelAnswer": "At the top the body is at rest, so its energy is all potential: $E = mgH$.\nAfter falling a distance $x$, its speed satisfies $v^2 = 2gx$, so its kinetic energy is $mgx$.\nIts potential energy there is $mg(H - x)$, so the total is $mgx + mg(H - x) = mgH$.\nJust before the ground, $v^2 = 2gH$, so all the energy is kinetic: $\\tfrac12 mv^2 = mgH$.\nSo the total mechanical energy is $mgH$ at every point: potential energy simply changes into kinetic energy."
    },
    {
      "id": "mechanical-energy.p-roller-coaster",
      "kind": "written",
      "marks": 5,
      "level": "average",
      "question": "A 500 kg roller-coaster car starts from rest at a height of 20 m on a smooth track. Find (a) its speed at a height of 5 m, (b) its speed at ground level, (c) whether it can climb a 25 m hill, (d) its speed at ground level if 20% of the energy is lost to friction. Take $g = 10$ m s⁻².",
      "modelAnswer": "(a) Falling from 20 m to 5 m, it loses 15 m of height, so its speed is $\\sqrt{2 \\times 10 \\times 15} \\approx 17.3$ m s⁻¹.\n(b) At ground level it has fallen 20 m, so its speed is $\\sqrt{2 \\times 10 \\times 20} = 20$ m s⁻¹.\n(c) It cannot climb a 25 m hill, because its total energy only allows it to reach 20 m.\n(d) Its starting energy is $mgh = 500 \\times 10 \\times 20 = 100\\,000$ J, and 80% of this, 80 000 J, becomes kinetic energy.\nSo $\\tfrac12 \\times 500 \\times v^2 = 80\\,000$, giving a speed of about 17.9 m s⁻¹."
    },
    {
      "id": "mechanical-energy.p-vertical-circle",
      "kind": "written",
      "marks": 5,
      "level": "difficult",
      "question": "A 0.5 kg stone on a 1 m string is whirled in a vertical circle. Find (a) the least speed at the top for the string to stay taut, (b) the least speed at the bottom for it to complete the circle, (c) the tension at the bottom at this speed. Take $g = 10$ m s⁻².",
      "modelAnswer": "(a) At the top, the string just stays taut when gravity alone supplies the centripetal force: $mg = mv_{top}^2/R$.\nSo the least speed at the top is $v_{top} = \\sqrt{gR} = \\sqrt{10} \\approx 3.16$ m s⁻¹.\n(b) Conserving energy between the bottom and the top, which is $2R$ higher: $v_{bottom}^2 = v_{top}^2 + 4gR = 5gR$.\nSo the least speed at the bottom is $\\sqrt{5gR} = \\sqrt{50} \\approx 7.07$ m s⁻¹.\n(c) At the bottom the tension is $T = m(g + v^2/R) = 0.5 \\times (10 + 50) = 30$ N, six times the weight."
    },
    {
      "id": "mechanical-energy.p-ar-conservative",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "**Assertion (A):** Gravity is a conservative force.\n**Reason (R):** The work done by gravity depends only on the starting and finishing points, not on the path.",
      "options": [
        {
          "text": "Both A and R are true, and R is the correct explanation of A.",
          "correct": true,
          "feedback": "Correct. That is what conservative means."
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
      "id": "mechanical-energy.p-ar-friction",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "**Assertion (A):** The total mechanical energy of a body stays constant even when friction acts on it.\n**Reason (R):** Friction is a conservative force.",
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
          "feedback": "A is false: friction turns mechanical energy into heat."
        },
        {
          "text": "Both A and R are false.",
          "correct": true,
          "feedback": "Correct. Both are false: friction is non-conservative, so mechanical energy is lost."
        }
      ],
      "form": "assertion-reason"
    },
    {
      "id": "mechanical-energy.p-case-drop",
      "kind": "case",
      "marks": 4,
      "level": "easy",
      "passage": "A 2 kg ball is dropped from a height of 20 m. Ignore air resistance and take $g = 10$ m s⁻².",
      "parts": [
        {
          "kind": "mcq",
          "id": "mechanical-energy.p-case-drop-1",
          "question": "Its potential energy at the top is",
          "options": [
            {
              "text": "0",
              "feedback": "It's at a height."
            },
            {
              "text": "200 J",
              "feedback": "2 × 10 × 20 = 400."
            },
            {
              "text": "40 J",
              "feedback": "Multiply by $g$."
            },
            {
              "text": "400 J",
              "correct": true,
              "feedback": "$mgh = 2 \\times 10 \\times 20$."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "mechanical-energy.p-case-drop-2",
          "question": "Its kinetic energy just before hitting the ground is",
          "options": [
            {
              "text": "200 J",
              "feedback": "No energy is lost."
            },
            {
              "text": "800 J",
              "feedback": "Energy is conserved, not doubled."
            },
            {
              "text": "0",
              "feedback": "It's moving fast."
            },
            {
              "text": "400 J",
              "correct": true,
              "feedback": "All the potential energy becomes kinetic."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "mechanical-energy.p-case-drop-3",
          "question": "Its speed just before hitting the ground is",
          "options": [
            {
              "text": "400 m s⁻¹",
              "feedback": "Take the square root."
            },
            {
              "text": "10 m s⁻¹",
              "feedback": "$\\sqrt{2 \\times 10 \\times 20} = 20$."
            },
            {
              "text": "200 m s⁻¹",
              "feedback": "Use $\\tfrac12 mv^2 = 400$."
            },
            {
              "text": "20 m s⁻¹",
              "correct": true,
              "feedback": "$\\sqrt{2gh} = \\sqrt{400}$."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "mechanical-energy.p-case-drop-4",
          "question": "At 10 m above the ground, its kinetic energy is",
          "options": [
            {
              "text": "400 J",
              "feedback": "That's at the ground."
            },
            {
              "text": "0",
              "feedback": "It's moving."
            },
            {
              "text": "200 J",
              "correct": true,
              "feedback": "It has lost half its potential energy."
            },
            {
              "text": "100 J",
              "feedback": "Half of 400 J."
            }
          ]
        }
      ]
    },
    {
      "id": "mechanical-energy.p-case-pendulum",
      "kind": "case",
      "marks": 4,
      "level": "difficult",
      "passage": "A 0.5 kg bob on a 2 m string is pulled aside until the string is horizontal, then released from rest. Take $g = 10$ m s⁻².",
      "parts": [
        {
          "kind": "mcq",
          "id": "mechanical-energy.p-case-pendulum-1",
          "question": "Its speed at the lowest point is about",
          "options": [
            {
              "text": "4.5 m s⁻¹",
              "feedback": "It falls the full 2 m."
            },
            {
              "text": "2 m s⁻¹",
              "feedback": "Use $v = \\sqrt{2gh}$."
            },
            {
              "text": "6.3 m s⁻¹",
              "correct": true,
              "feedback": "$\\sqrt{2gL} = \\sqrt{40}$."
            },
            {
              "text": "20 m s⁻¹",
              "feedback": "Take the square root of 40."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "mechanical-energy.p-case-pendulum-2",
          "question": "Its kinetic energy at the lowest point is",
          "options": [
            {
              "text": "10 J",
              "correct": true,
              "feedback": "$mgL = 0.5 \\times 10 \\times 2$."
            },
            {
              "text": "40 J",
              "feedback": "That's $v^2$."
            },
            {
              "text": "5 J",
              "feedback": "$0.5 \\times 10 \\times 2 = 10$."
            },
            {
              "text": "20 J",
              "feedback": "Use $m = 0.5$ kg."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "mechanical-energy.p-case-pendulum-3",
          "question": "The tension at the lowest point is",
          "options": [
            {
              "text": "20 N",
              "feedback": "$0.5 \\times 30 = 15$."
            },
            {
              "text": "5 N",
              "feedback": "That's just its weight; it also needs centripetal force."
            },
            {
              "text": "15 N",
              "correct": true,
              "feedback": "$m(g + v^2/L) = 0.5(10 + 20)$, three times its weight."
            },
            {
              "text": "10 N",
              "feedback": "Add $mv^2/L = 10$ N to $mg = 5$ N."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "mechanical-energy.p-case-pendulum-4",
          "question": "Its speed when the string makes 60° with the vertical is about",
          "options": [
            {
              "text": "3.2 m s⁻¹",
              "feedback": "The drop is 1 m: $v = \\sqrt{2 \\times 10 \\times 1}$."
            },
            {
              "text": "0",
              "feedback": "It's moving."
            },
            {
              "text": "4.5 m s⁻¹",
              "correct": true,
              "feedback": "It has fallen $L\\cos 60^\\circ = 1$ m, so $v = \\sqrt{20}$."
            },
            {
              "text": "6.3 m s⁻¹",
              "feedback": "It hasn't reached the bottom yet."
            }
          ]
        }
      ]
    },
  ],
  // practice-bank:end
};
