import type { Topic } from "../../schema";
import { ar } from "../shared";

export const kineticPressure: Topic = {
  id: "kinetic-pressure",
  title: "Pressure from molecular collisions",
  summary: "Air pressure is countless molecules drumming on every surface, about 10²⁷ hits per square metre every second.",
  minutes: 13,
  screens: [
    {
      type: "hook",
      messages: ["Hail clattering on a tin roof pushes it down. Gas molecules hit the walls of their container in the same way, only far more often."],
      question: {
        kind: "mcq",
        id: "kinetic-pressure.hail",
        question: "What determines how hard the gas pushes on a wall?",
        options: [
          {
            text: "How many molecules hit per second and how much momentum each one delivers",
            correct: true,
            feedback: "Yes. Pressure is the rate of momentum delivered per unit area: more molecules, or faster ones, mean more pressure.",
          },
          { text: "Only the number of molecules", feedback: "Speed matters too: faster molecules hit more often and harder." },
          { text: "The weight of the gas pressing down", feedback: "Gas pushes equally on the side walls and ceiling too. It's collisions, not weight." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "The model: huge numbers of tiny molecules in random motion, colliding elastically with each other and the walls, with no forces between collisions.",
        "One molecule hits a wall at velocity component $v_x$ and bounces back with $-v_x$. Its momentum changes by $2mv_x$, and the wall gets that much.",
        "In time $\\Delta t$, the molecules that reach area $A$ are within $v_x\\Delta t$ of it and moving towards it: $\\frac{1}{2}nAv_x\\Delta t$ of them.",
      ],
    },
    {
      type: "name-it",
      term: "Pressure of an ideal gas",
      statement:
        "Momentum per second per unit area gives $P = nm\\overline{v_x^2}$. With no preferred direction, $\\overline{v_x^2} = \\frac{1}{3}\\overline{v^2}$. So pressure depends on the number density, the molecular mass and the mean square speed ($\\rho = nm$ is the gas density).",
      formula: "P = \\tfrac{1}{3}\\,n m\\,\\overline{v^2} = \\tfrac{1}{3}\\,\\rho\\,\\overline{v^2}",
    },
    {
      type: "derivation",
      title: "Pressure of an ideal gas",
      steps: [
        "A molecule of mass $m$ with x-velocity $v_x$ hits a wall of area $A$ and bounces back elastically. Momentum given to the wall: $2mv_x$.",
        "In time $\\Delta t$, molecules within $v_x\\Delta t$ of the wall can reach it: $nAv_x\\Delta t$ of them ($n$ per unit volume). Only half are moving towards the wall, so $\\tfrac12 nAv_x\\Delta t$ hit it.",
        "Momentum given to the wall: $2mv_x \\times \\tfrac12 nAv_x\\Delta t = nmAv_x^2\\,\\Delta t$. Force $=$ this $\\div\\,\\Delta t$; pressure $=$ force $\\div A = nmv_x^2$.",
        "Molecules have different speeds, so use the average $\\overline{v_x^2}$. Motion is random, so $\\overline{v_x^2} = \\overline{v_y^2} = \\overline{v_z^2} = \\tfrac13\\overline{v^2}$.",
      ],
      result: "P = \\tfrac13\\,nm\\,\\overline{v^2}",
    },
    {
      type: "visual",
      visual: "gas-box",
      caption: "Raise the temperature. The molecules move faster, so each hit on the wall is harder and hits come more often: pressure rises.",
    },
    {
      type: "predict",
      question: {
        kind: "mcq",
        id: "kinetic-pressure.double-speed",
        question: "The number density stays fixed, but the molecules' rms speed doubles. What happens to the pressure?",
        options: [
          { text: "It becomes 4 times as large", correct: true, feedback: "Yes. $P \\propto \\overline{v^2}$. Faster molecules hit harder and more often: two factors of 2." },
          { text: "It doubles", feedback: "Speed counts twice: each hit is harder, and there are more hits per second." },
          { text: "It's unchanged", feedback: "Faster molecules deliver more momentum per second." },
        ],
      },
    },
    {
      type: "trap",
      question: {
        kind: "mcq",
        id: "kinetic-pressure.shape",
        question: "The derivation used a cube-shaped box. Does the result $P = \\frac{1}{3}nm\\overline{v^2}$ only hold for cubes?",
        options: [
          {
            text: "No: the box's size and shape drop out, and Pascal's law makes pressure the same everywhere",
            correct: true,
            feedback: "Yes. Neither $A$ nor $\\Delta t$ appears in the result; any small patch of any wall gives the same answer.",
          },
          { text: "Yes: other shapes need a different factor", feedback: "The area and box size cancel out. The result applies to any container." },
          { text: "Only if collisions between molecules are ignored", feedback: "Collisions between molecules don't change the result on average, and the shape doesn't matter either." },
        ],
      },
    },
    {
      type: "worked",
      problem: "Oxygen at 0 °C and $1.01 \\times 10^5$ Pa has a density of 1.43 kg m⁻³. Find the rms speed of its molecules.",
      steps: [
        "From $P = \\tfrac13\\rho\\overline{v^2}$: $\\overline{v^2} = \\frac{3P}{\\rho}$.",
        "$\\overline{v^2} = \\frac{3 \\times 1.01 \\times 10^5}{1.43}$ $\\approx 2.12 \\times 10^5$ m² s⁻².",
        "$v_{rms} = \\sqrt{2.12 \\times 10^5}$.",
      ],
      answer: "About 460 m s⁻¹, faster than sound in air.",
    },
    {
      type: "explain-it",
      id: "kinetic-pressure.explain-third",
      prompt: "Where does the factor $\\frac{1}{3}$ in $P = \\frac{1}{3}nm\\overline{v^2}$ come from?",
      modelAnswer:
        "A wall perpendicular to $x$ only feels the $x$-component of velocity, giving $P = nm\\overline{v_x^2}$. Since $v^2 = v_x^2 + v_y^2 + v_z^2$ and the motion is random with no preferred direction, the three averages are equal, so $\\overline{v_x^2} = \\frac{1}{3}\\overline{v^2}$. That gives the factor $\\frac{1}{3}$.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "1-mark",
          kind: "written",
          id: "kinetic-pressure.exam-assumptions",
          question: "State any two assumptions of the kinetic theory of an ideal gas.",
          modelAnswer: "Molecules are in random motion and their size is negligible compared with the distances between them; collisions are perfectly elastic; there are no forces between molecules except during collisions.",
        },
        {
          format: "assertion-reason",
          kind: "mcq",
          id: "kinetic-pressure.exam-ar-elastic",
          question:
            "**Assertion (A):** In kinetic theory, molecule–wall collisions are taken as elastic.\n**Reason (R):** A molecule rebounding from a wall with the same speed transfers momentum $2mv_x$ to it.",
          options: ar(1, [
            "Both are true, but R is a consequence of the elastic assumption, not the reason for making it.",
            "Correct. Both are true; R follows from A rather than explaining why we assume it.",
            "R is true: the $x$-momentum reverses.",
            "A is true: kinetic energy is conserved in the model.",
          ]),
        },
        {
          format: "short-answer",
          kind: "written",
          id: "kinetic-pressure.exam-derive",
          question: "Derive $P = \\frac{1}{3}nm\\overline{v^2}$ for an ideal gas.",
          modelAnswer:
            "A molecule with $x$-velocity $v_x$ rebounding from a wall gives it momentum $2mv_x$.\nIn time $\\Delta t$, molecules within $v_x\\Delta t$ moving towards area $A$ hit it: $\\frac{1}{2}nAv_x\\Delta t$ of them.\nMomentum delivered $= (2mv_x)(\\frac{1}{2}nAv_x\\Delta t) = nmAv_x^2\\Delta t$, so $P = nmv_x^2$; averaging, $P = nm\\overline{v_x^2}$.\nIsotropy: $\\overline{v_x^2} = \\frac{1}{3}\\overline{v^2}$, so $P = \\frac{1}{3}nm\\overline{v^2}$.",
        },
        {
          format: "challenge",
          kind: "mcq",
          id: "kinetic-pressure.exam-vrms",
          question: "Nitrogen at STP has density 1.25 kg m⁻³ and pressure $1.01 \\times 10^5$ Pa. Its rms speed is about:",
          options: [
            { text: "490 m s⁻¹", correct: true, feedback: "Yes. $v_{rms} = \\sqrt{3P/\\rho} = \\sqrt{3 \\times 1.01 \\times 10^5/1.25}$." },
            { text: "280 m s⁻¹", feedback: "That's $\\sqrt{P/\\rho}$. Include the factor 3." },
            { text: "$2.4 \\times 10^5$ m s⁻¹", feedback: "That's $v^2$. Take the square root." },
            { text: "50 m s⁻¹", feedback: "Molecular speeds are hundreds of m/s, similar to the speed of sound." },
          ],
        },
      ],
    },
    {
      type: "cheatsheet",
      definitions: [
        { term: "Pressure of a gas (kinetic theory)", meaning: "The average force per unit area on the walls due to the momentum transferred by molecules colliding with them." },
        { term: "Mean square speed ($\\overline{v^2}$)", meaning: "The average of the squares of the speeds of all the molecules of a gas." },
      ],
      formulas: [
        { tex: "P = \\tfrac{1}{3}nm\\overline{v^2} = \\tfrac{1}{3}\\rho\\overline{v^2}", note: "Pressure of an ideal gas.", units: "Pa" },
      ],
      points: [
        "Assumptions: point molecules, random motion, elastic collisions, no forces between collisions.",
        "Momentum change per wall collision: $2mv_x$.",
        "$\\frac{1}{3}$ comes from $\\overline{v_x^2} = \\frac{1}{3}\\overline{v^2}$ (isotropy).",
        "The container's shape doesn't matter.",
      ],
      mistakes: [
        "Don't forget the $\\frac{1}{3}$ from averaging over three directions.",
        "Don't think pressure comes from the gas's weight.",
      ],
      examTips: [
        "Derivation is a frequent 5-mark question: show $\\frac{1}{2}nAv_x\\Delta t$ molecules hitting area $A$.",
        "$v_{rms} = \\sqrt{3P/\\rho}$.",
      ],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "kinetic-pressure.p-one-assumption",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "Which is an assumption of the kinetic theory of an ideal gas?",
      "options": [
        {
          "text": "Molecules are large compared with the gaps between them.",
          "feedback": "They're assumed to be point-like."
        },
        {
          "text": "Molecules attract each other strongly.",
          "feedback": "Kinetic theory assumes no forces except in collisions."
        },
        {
          "text": "All molecules move at the same speed.",
          "feedback": "Their speeds are spread out."
        },
        {
          "text": "Collisions between molecules and with the walls are perfectly elastic.",
          "correct": true,
          "feedback": "That's a kinetic-theory assumption."
        }
      ]
    },
    {
      "id": "kinetic-pressure.p-p-formula",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "Write the kinetic theory expression for the pressure of an ideal gas and explain each symbol.",
      "modelAnswer": "The pressure of an ideal gas is $P = \\tfrac13 nm\\overline{v^2} = \\tfrac13\\rho\\overline{v^2}$.\nHere $n$ is the number of molecules per unit volume, $m$ the mass of a molecule, $\\rho = nm$ the density, and $\\overline{v^2}$ the mean square speed of the molecules."
    },
    {
      "id": "kinetic-pressure.p-assumptions",
      "kind": "written",
      "marks": 3,
      "level": "easy",
      "question": "State any three assumptions of the kinetic theory of an ideal gas.",
      "modelAnswer": "A gas is made of a very large number of tiny molecules whose size is negligible compared with the distances between them.\nThe molecules move randomly in all directions, and their collisions with each other and the walls are perfectly elastic.\nNo forces act between molecules except during collisions, and the collisions last a negligibly short time."
    },
    {
      "id": "kinetic-pressure.p-derive",
      "kind": "written",
      "marks": 5,
      "level": "average",
      "question": "Using kinetic theory, derive the expression $P = \\tfrac13 nm\\overline{v^2}$ for the pressure of an ideal gas.",
      "modelAnswer": "Consider a molecule of mass $m$ with velocity component $v_x$ hitting a wall perpendicular to the x-axis; it bounces back elastically, so its momentum changes by $2mv_x$.\nIn time $\\Delta t$, the molecules that reach an area $A$ of the wall are those within a distance $v_x\\Delta t$ of it, i.e. $\\tfrac12 nAv_x\\Delta t$ of them (half are moving towards the wall).\nThe total momentum given to the wall is $2mv_x \\times \\tfrac12 nAv_x\\Delta t = nmv_x^2A\\Delta t$, so the pressure is $P = nm\\overline{v_x^2}$.\nThe motion is random, so the mean squares along the three axes are equal: $\\overline{v_x^2} = \\tfrac13\\overline{v^2}$.\nSo the pressure is $P = \\tfrac13 nm\\overline{v^2}$."
    },
    {
      "id": "kinetic-pressure.p-ar-pressure",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "**Assertion (A):** A gas exerts pressure on the walls of its container.\n**Reason (R):** Gas molecules have negligible size compared with the distances between them.",
      "options": [
        {
          "text": "Both A and R are true, and R is the correct explanation of A.",
          "feedback": "R is true, but it doesn't explain A. Pressure comes from momentum transferred in wall collisions."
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
      "id": "kinetic-pressure.p-ar-third",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "**Assertion (A):** The pressure of a gas is $P = \\tfrac13\\rho\\overline{v^2}$.\n**Reason (R):** Because motion is random, $\\overline{v_x^2} = \\tfrac13\\overline{v^2}$.",
      "options": [
        {
          "text": "Both A and R are true, and R is the correct explanation of A.",
          "correct": true,
          "feedback": "Correct. That's where the ⅓ comes from."
        },
        {
          "text": "Both A and R are true, but R is not the correct explanation of A.",
          "feedback": "R explains the ⅓ in A."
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
      "id": "kinetic-pressure.p-case-pressure-ke",
      "kind": "case",
      "marks": 4,
      "level": "difficult",
      "passage": "Kinetic theory gives $P = \\tfrac13 nm\\overline{v^2}$, where $n$ is the number of molecules per unit volume and $m$ the mass of one molecule. Combined with $P = nk_BT$, this gives $\\tfrac12 m\\overline{v^2} = \\tfrac32 k_BT$.",
      "parts": [
        {
          "kind": "mcq",
          "id": "kinetic-pressure.p-case-pressure-ke-1",
          "question": "In terms of density, $P$ equals",
          "options": [
            {
              "text": "$\\tfrac12\\rho\\overline{v^2}$",
              "feedback": "It's ⅓."
            },
            {
              "text": "$\\rho\\overline{v^2}$",
              "feedback": "Keep the ⅓."
            },
            {
              "text": "$\\tfrac13\\rho\\bar v$",
              "feedback": "Square the speed."
            },
            {
              "text": "$\\tfrac13\\rho\\overline{v^2}$",
              "correct": true,
              "feedback": "$\\rho = nm$."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "kinetic-pressure.p-case-pressure-ke-2",
          "question": "The total translational kinetic energy per unit volume of a gas equals",
          "options": [
            {
              "text": "$3P$",
              "feedback": "It's 3/2 P."
            },
            {
              "text": "$\\tfrac32 P$",
              "correct": true,
              "feedback": "$\\tfrac12 nm\\overline{v^2} = \\tfrac32 P$."
            },
            {
              "text": "$\\tfrac23 P$",
              "feedback": "Upside down."
            },
            {
              "text": "$P$",
              "feedback": "It's 3/2 P."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "kinetic-pressure.p-case-pressure-ke-3",
          "question": "If the rms speed of the molecules doubles at constant density, the pressure",
          "options": [
            {
              "text": "is unchanged",
              "feedback": "It depends on speed."
            },
            {
              "text": "halves",
              "feedback": "It increases."
            },
            {
              "text": "doubles",
              "feedback": "It goes as speed squared."
            },
            {
              "text": "becomes four times",
              "correct": true,
              "feedback": "$P \\propto \\overline{v^2}$."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "kinetic-pressure.p-case-pressure-ke-4",
          "question": "The factor ⅓ comes from",
          "options": [
            {
              "text": "the molecules having three atoms",
              "feedback": "It's about directions."
            },
            {
              "text": "half the molecules moving towards the wall",
              "feedback": "That gives a different factor, already included."
            },
            {
              "text": "elastic collisions",
              "feedback": "That gives the 2 in 2mv."
            },
            {
              "text": "motion being equally likely in all three directions",
              "correct": true,
              "feedback": "$\\overline{v_x^2} = \\tfrac13\\overline{v^2}$."
            }
          ]
        }
      ]
    },
  ],
  // practice-bank:end
};
