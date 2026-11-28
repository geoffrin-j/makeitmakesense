import type { Topic } from "../../schema";
import { ar } from "../shared";

export const satelliteEnergy: Topic = {
  id: "satellite-energy",
  title: "Energy of an orbiting satellite",
  summary: "Add energy to a satellite and it ends up moving slower. Here's why that isn't a contradiction.",
  minutes: 12,
  screens: [
    {
      type: "hook",
      messages: [
        "ISRO wants to raise a satellite into a higher circular orbit. It fires the thrusters, adding energy.",
        "The satellite settles into the new, higher orbit.",
      ],
      question: {
        kind: "mcq",
        id: "satellite-energy.raise-orbit",
        question: "In the higher orbit, is the satellite moving faster or slower than before?",
        options: [
          {
            text: "Faster, since we added energy",
            feedback:
              "Remember from the last topic: higher orbits are slower, since $v = \\sqrt{GM/r}$. So where did the added energy go?",
          },
          {
            text: "Slower",
            correct: true,
            feedback: "Yes. Energy went in, and the satellite slowed down. Let's untangle that.",
          },
          { text: "The same speed", feedback: "Orbital speed depends on radius: $v = \\sqrt{GM/r}$. Higher means slower." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "Let's write down both energies for a circular orbit of radius $r$.",
        "From the orbit condition, $mv^2 = GMm/r$. So the kinetic energy is $K = \\frac{1}{2}mv^2 = \\frac{GMm}{2r}$.",
        "The potential energy you already know: $U = -\\frac{GMm}{r}$.",
      ],
    },
    {
      type: "predict",
      messages: ["Compare those two."],
      question: {
        kind: "mcq",
        id: "satellite-energy.total-sign",
        question: "What is the total energy $K + U$?",
        options: [
          {
            text: "Positive",
            feedback: "$K$ is $\\frac{GMm}{2r}$ but $U$ is $-\\frac{GMm}{r}$, twice as big. Add them carefully.",
          },
          { text: "Zero", feedback: "They'd cancel only if $K$ and $|U|$ were equal. $|U|$ is twice $K$." },
          {
            text: "Negative",
            correct: true,
            feedback: "Yes. $\\frac{GMm}{2r} - \\frac{GMm}{r} = -\\frac{GMm}{2r}$.",
          },
        ],
      },
    },
    {
      type: "name-it",
      intro: "Three results, all tied together.",
      term: "Energy of an orbiting satellite",
      statement:
        "In a circular orbit of radius $r$: kinetic energy $K = \\frac{GMm}{2r}$, potential energy $U = -\\frac{GMm}{r}$, and total energy $E = -\\frac{GMm}{2r}$. So $E = -K$ and $U = 2E$. The total energy is negative: the satellite is **bound** to the Earth.",
      formula: "E = -\\dfrac{GMm}{2r}",
    },
    {
      type: "derivation",
      title: "Total energy of a satellite",
      steps: [
        "From the orbital speed, $v_o^2 = \\frac{GM_E}{r}$, so KE $= \\tfrac12 mv_o^2 = \\frac{GM_Em}{2r}$.",
        "PE $= -\\frac{GM_Em}{r}$.",
        "Total: $E = \\frac{GM_Em}{2r} - \\frac{GM_Em}{r} = -\\frac{GM_Em}{2r}$. It's negative, so the satellite is bound. Note KE $= -E$ and PE $= 2E$.",
      ],
      result: "E = -\\frac{GM_Em}{2r}",
    },
    {
      type: "chat",
      messages: [
        "Negative total energy means the satellite doesn't have enough energy to escape to infinity, where $E$ would be zero.",
        "That's true for elliptical orbits too: $K$ and $U$ change as the satellite moves, but the total stays the same and stays negative.",
        "If the total reaches zero or above, the object isn't in orbit anymore. It escapes.",
      ],
    },
    {
      type: "trap",
      messages: ["Back to the satellite ISRO raised. Its orbit radius went up, and it slowed down."],
      question: {
        kind: "mcq",
        id: "satellite-energy.higher-total",
        question: "What happened to its total energy?",
        options: [
          {
            text: "It decreased, since the satellite slowed down",
            feedback:
              "Kinetic energy did decrease. But potential energy increased by **twice** as much, so the total went up.",
          },
          {
            text: "It increased",
            correct: true,
            feedback: "Yes. $E = -GMm/2r$ gets less negative as $r$ grows. That's where the thrusters' energy went.",
          },
          {
            text: "It stayed the same, by conservation of energy",
            feedback: "Energy is conserved only if nothing adds any. The thrusters did work on the satellite.",
          },
        ],
      },
      after: [
        "Going up: $U$ rises by $\\frac{GMm}{r_1} - \\frac{GMm}{r_2}$, while $K$ falls by only half that.",
        "So the thrusters supply energy, and more than all of it goes into potential energy.",
      ],
    },
    {
      type: "chat",
      messages: [
        "One more term you'll see in exams: **binding energy**.",
        "It's the energy needed to free the satellite completely, raising its total energy from $-\\frac{GMm}{2r}$ to zero. So it equals $+\\frac{GMm}{2r}$.",
      ],
    },
    {
      type: "worked",
      problem: "A 1000 kg satellite is moved from a circular orbit of radius $2R_E$ to one of radius $3R_E$. How much energy is needed? ($g = 9.8$ m s⁻², $R_E = 6.4 \\times 10^6$ m)",
      steps: [
        "Total energy in orbit: $E = -\\frac{GMm}{2r}$.",
        "$\\Delta E = -\\frac{GMm}{6R_E} + \\frac{GMm}{4R_E} = \\frac{GMm}{12R_E}$.",
        "With $GM = gR_E^2$: $\\Delta E = \\frac{mgR_E}{12} = \\frac{1000 \\times 9.8 \\times 6.4 \\times 10^6}{12}$.",
      ],
      answer: "About $5.2 \\times 10^9$ J.",
    },
    {
      type: "explain-it",
      id: "satellite-energy.explain-negative",
      prompt: "Explain why the total energy of a satellite orbiting the Earth must be negative.",
      modelAnswer:
        "Taking potential energy as zero at infinity, a body with zero or positive total energy can escape to infinity. A satellite stays at a finite distance from the Earth, so it is bound and its total energy must be negative. For a circular orbit, E = K + U = GMm/2r − GMm/r = −GMm/2r.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "1-mark",
          kind: "written",
          id: "satellite-energy.exam-ratio",
          question: "For a satellite in a circular orbit, how are its kinetic energy $K$ and total energy $E$ related?",
          modelAnswer: "$E = -K$. The total energy equals the negative of the kinetic energy.",
        },
        {
          format: "assertion-reason",
          kind: "mcq",
          id: "satellite-energy.exam-ar-negative",
          question:
            "**Assertion (A):** The total energy of a satellite in a circular orbit is negative.\n**Reason (R):** Its potential energy is negative and twice as large in magnitude as its kinetic energy.",
          options: ar(0, [
            "Correct. $K + U = K - 2K = -K$, which is negative.",
            "R does explain A: adding $K$ to $-2K$ gives a negative total.",
            "R is true: $U = -GMm/r$ and $K = GMm/2r$, so $|U| = 2K$.",
            "A is true: $E = -GMm/2r$.",
          ]),
        },
        {
          format: "short-answer",
          kind: "written",
          id: "satellite-energy.exam-free",
          question:
            "A 200 kg satellite orbits the Earth at a height equal to the Earth's radius. How much energy is needed to free it from the Earth's gravity completely? ($g = 9.8$ m s⁻², $R_E = 6.4 \\times 10^6$ m)",
          modelAnswer:
            "Orbit radius $r = 2R_E$. Total energy $E = -\\frac{GMm}{2r} = -\\frac{GMm}{4R_E} = -\\frac{mgR_E}{4}$, using $GM = gR_E^2$.\nEnergy needed $= \\frac{mgR_E}{4} = \\frac{200 \\times 9.8 \\times 6.4 \\times 10^6}{4} \\approx 3.1 \\times 10^9$ J.",
        },
        {
          format: "challenge",
          kind: "mcq",
          id: "satellite-energy.exam-k",
          question:
            "A satellite in a circular orbit has kinetic energy $K$. Its potential energy and total energy are:",
          options: [
            { text: "$U = -K$, $E = 0$", feedback: "If $E$ were zero the satellite would escape. $|U|$ is twice $K$." },
            {
              text: "$U = -2K$, $E = -K$",
              correct: true,
              feedback: "Yes. $U = -GMm/r = -2K$ and $E = K + U = -K$.",
            },
            { text: "$U = -2K$, $E = -3K$", feedback: "Add, don't subtract: $E = K + U = K - 2K$." },
            { text: "$U = -K/2$, $E = K/2$", feedback: "That makes the total positive, so the satellite would escape. $|U| = 2K$." },
          ],
        },
      ],
    },
    {
      type: "cheatsheet",
      definitions: [
        { term: "Total energy of a satellite", meaning: "The sum of its kinetic and potential energies, $-GMm/2r$; it is negative because the satellite is bound to the planet." },
        { term: "Binding energy of a satellite", meaning: "The minimum energy that must be given to a satellite to free it from the planet's gravity: $GMm/2r$." },
      ],
      formulas: [
        { tex: "K = \\frac{GMm}{2r},\\quad V = -\\frac{GMm}{r},\\quad E = -\\frac{GMm}{2r}", note: "Satellite in a circular orbit of radius $r$.", units: "J" },
      ],
      points: [
        "$E = -K$; $V = 2E$.",
        "Negative total energy: the satellite is bound.",
        "Raising an orbit needs energy; KE falls, PE rises.",
        "Binding energy = $GMm/2r$.",
      ],
      mistakes: [
        "Don't forget total energy is negative for a bound orbit.",
        "Don't think a lower orbit means less speed; it's faster.",
      ],
      examTips: [
        "Energy needed to shift orbit = $E_2 - E_1$.",
        "Air drag lowers the orbit and increases speed.",
      ],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "satellite-energy.p-negative",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "The total energy of a satellite in a circular orbit is negative because",
      "options": [
        {
          "text": "its kinetic energy is negative",
          "feedback": "Kinetic energy is never negative."
        },
        {
          "text": "gravity does no work on it",
          "feedback": "That doesn't make the energy negative."
        },
        {
          "text": "it is bound to the Earth",
          "correct": true,
          "feedback": "Energy must be supplied to free it."
        },
        {
          "text": "it is moving towards the Earth",
          "feedback": "In a circular orbit it isn't approaching."
        }
      ]
    },
    {
      "id": "satellite-energy.p-energy-calc",
      "kind": "written",
      "marks": 3,
      "level": "difficult",
      "question": "A 200 kg satellite orbits the Earth at a radius of $8 \\times 10^6$ m. Find its kinetic, potential and total energy. Take $GM_E = 4.0 \\times 10^{14}$ N m² kg⁻¹.",
      "modelAnswer": "The kinetic energy is $K = \\dfrac{GMm}{2r} = \\dfrac{4.0 \\times 10^{14} \\times 200}{2 \\times 8 \\times 10^6} = 5.0 \\times 10^9$ J.\nThe potential energy is $U = -\\dfrac{GMm}{r} = -1.0 \\times 10^{10}$ J.\nThe total energy is $E = K + U = -5.0 \\times 10^9$ J, so $5.0 \\times 10^9$ J is needed to free it completely."
    },
    {
      "id": "satellite-energy.p-energy-derive",
      "kind": "written",
      "marks": 5,
      "level": "average",
      "question": "(a) Derive the kinetic, potential and total energy of a satellite of mass $m$ in a circular orbit of radius $r$. (b) What is its binding energy? (c) When it moves to a higher orbit, what happens to its kinetic, potential and total energy?",
      "modelAnswer": "(a) The orbital speed satisfies $v^2 = GM/r$, so the kinetic energy is $K = \\tfrac12 mv^2 = \\dfrac{GMm}{2r}$.\nThe potential energy is $U = -\\dfrac{GMm}{r}$, so the total energy is $E = K + U = -\\dfrac{GMm}{2r}$.\n(b) The binding energy is the energy needed to free the satellite completely: $\\dfrac{GMm}{2r}$.\n(c) In a higher orbit $r$ is larger, so the kinetic energy decreases and the satellite moves more slowly.\nThe potential energy and the total energy both increase (become less negative), so energy must be supplied to raise the orbit."
    },
    {
      "id": "satellite-energy.p-transfer",
      "kind": "written",
      "marks": 5,
      "level": "difficult",
      "question": "A 1000 kg satellite is moved from a circular orbit of radius 7000 km to one of 14 000 km. Taking $GM_E = 4.0 \\times 10^{14}$ N m² kg⁻¹, find (a) the energy needed, (b) the change in kinetic energy, (c) the change in potential energy, (d) its speed in each orbit.",
      "modelAnswer": "In each orbit the total energy is $E = -GMm/2r$: $E_1 = -\\dfrac{4.0 \\times 10^{17}}{1.4 \\times 10^7} \\approx -2.86 \\times 10^{10}$ J and $E_2 \\approx -1.43 \\times 10^{10}$ J.\n(a) So the energy needed is $E_2 - E_1 \\approx 1.43 \\times 10^{10}$ J.\n(b) The kinetic energy equals $-E$, so it falls by $1.43 \\times 10^{10}$ J.\n(c) The potential energy is $2E$, so it rises by $2.86 \\times 10^{10}$ J.\n(d) The speeds are $v = \\sqrt{GM/r}$: about 7.6 km s⁻¹ in the lower orbit and 5.3 km s⁻¹ in the higher orbit."
    },
    {
      "id": "satellite-energy.p-ar-weightless",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "**Assertion (A):** An astronaut in an orbiting satellite feels weightless.\n**Reason (R):** The astronaut and the satellite are both in free fall towards the Earth.",
      "options": [
        {
          "text": "Both A and R are true, and R is the correct explanation of A.",
          "correct": true,
          "feedback": "Correct. Nothing presses on the astronaut."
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
      "id": "satellite-energy.p-ar-raise",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "**Assertion (A):** Raising a satellite to a higher circular orbit increases its kinetic energy.\n**Reason (R):** The orbital speed of a satellite is larger in a higher orbit.",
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
          "feedback": "A is false: higher orbits are slower."
        },
        {
          "text": "Both A and R are false.",
          "correct": true,
          "feedback": "Correct. Both are false: $v = \\sqrt{GM/r}$ falls as $r$ grows."
        }
      ],
      "form": "assertion-reason"
    },
    {
      "id": "satellite-energy.p-case-sat-energy",
      "kind": "case",
      "marks": 4,
      "level": "difficult",
      "passage": "A 200 kg satellite orbits the Earth in a circle of radius $r = 8 \\times 10^6$ m. Take $GM_E = 4.0 \\times 10^{14}$ N m² kg⁻¹.",
      "parts": [
        {
          "kind": "mcq",
          "id": "satellite-energy.p-case-sat-energy-1",
          "question": "Its orbital speed is about",
          "options": [
            {
              "text": "7.1 km s⁻¹",
              "correct": true,
              "feedback": "$\\sqrt{4 \\times 10^{14}/8 \\times 10^6} = \\sqrt{5 \\times 10^7}$."
            },
            {
              "text": "3.1 km s⁻¹",
              "feedback": "That's the geostationary speed."
            },
            {
              "text": "11.2 km s⁻¹",
              "feedback": "That's escape speed from the surface."
            },
            {
              "text": "50 km s⁻¹",
              "feedback": "Take the square root."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "satellite-energy.p-case-sat-energy-2",
          "question": "Its kinetic energy is",
          "options": [
            {
              "text": "$-5.0 \\times 10^9$ J",
              "feedback": "Kinetic energy is positive."
            },
            {
              "text": "$1.0 \\times 10^{10}$ J",
              "feedback": "Divide by $2r$."
            },
            {
              "text": "$5.0 \\times 10^9$ J",
              "correct": true,
              "feedback": "$GMm/2r$."
            },
            {
              "text": "$2.5 \\times 10^9$ J",
              "feedback": "$8 \\times 10^{16}/1.6 \\times 10^7 = 5 \\times 10^9$."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "satellite-energy.p-case-sat-energy-3",
          "question": "Its potential energy is",
          "options": [
            {
              "text": "$-2.0 \\times 10^{10}$ J",
              "feedback": "$8 \\times 10^{16}/8 \\times 10^6$."
            },
            {
              "text": "$-5.0 \\times 10^9$ J",
              "feedback": "That's the total energy."
            },
            {
              "text": "$1.0 \\times 10^{10}$ J",
              "feedback": "It's negative."
            },
            {
              "text": "$-1.0 \\times 10^{10}$ J",
              "correct": true,
              "feedback": "$-GMm/r$, twice the kinetic energy and negative."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "satellite-energy.p-case-sat-energy-4",
          "question": "The energy needed to free it from the Earth completely is",
          "options": [
            {
              "text": "$1.0 \\times 10^{10}$ J",
              "feedback": "It already has some kinetic energy."
            },
            {
              "text": "$5.0 \\times 10^9$ J",
              "correct": true,
              "feedback": "Its binding energy, $-E$."
            },
            {
              "text": "0",
              "feedback": "It's bound."
            },
            {
              "text": "$1.5 \\times 10^{10}$ J",
              "feedback": "Binding energy = $GMm/2r$."
            }
          ]
        }
      ]
    },
  ],
  // practice-bank:end
};
