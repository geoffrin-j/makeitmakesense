import type { Topic } from "../../schema";
import { ar } from "../shared";

export const power: Topic = {
  id: "power",
  title: "Power",
  summary: "Running up the stairs and walking up do the same work. Your legs know the difference: power.",
  minutes: 10,
  screens: [
    {
      type: "hook",
      messages: ["You climb three floors once by walking slowly, once by running."],
      question: {
        kind: "mcq",
        id: "power.stairs",
        question: "Compared with walking, running up does:",
        options: [
          { text: "The same work, but faster, so more power", correct: true, feedback: "Yes. Work against gravity is $mgh$ either way. Power is how fast you do it." },
          { text: "More work", feedback: "You lift the same mass through the same height: same work. It's the rate that differs." },
          { text: "Less work, because it's over sooner", feedback: "Time doesn't change the work $mgh$; it changes the power." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "Either way you lift the same weight through the same height, so the work is the same. What changes is how quickly it's done. That rate is **power**.",
      ],
    },
    {
      type: "name-it",
      term: "Power",
      statement:
        "Power is the rate of doing work. Average power $= W/t$; instantaneous power $P = dW/dt$. Since $dW = \\vec F\\cdot d\\vec r$, power also equals force dotted with velocity. SI unit: watt (1 W = 1 J s⁻¹). 1 horsepower (hp) = 746 W.",
      formula: "P = \\frac{dW}{dt} = \\vec F\\cdot\\vec v",
    },
    {
      type: "derivation",
      title: "Power as force × velocity",
      steps: [
        "Power is the rate of doing work: $P = \\frac{dW}{dt}$.",
        "In a short time $dt$ a force does work $dW = \\vec F\\cdot d\\vec r$.",
        "So $P = \\vec F\\cdot\\frac{d\\vec r}{dt} = \\vec F\\cdot\\vec v$.",
      ],
      result: "P = \\vec F\\cdot\\vec v = Fv\\cos\\theta",
    },
    {
      type: "predict",
      messages: ["An elevator (with passengers) has mass 1800 kg and moves up at a steady 2 m/s against 4000 N of friction. $g = 10$ m s⁻²."],
      question: {
        kind: "mcq",
        id: "power.elevator",
        question: "What is the minimum power the motor must deliver?",
        options: [
          { text: "44 kW (about 59 hp)", correct: true, feedback: "Yes. Force needed $= 18000 + 4000 = 22000$ N. $P = Fv = 44000$ W." },
          { text: "36 kW", feedback: "That's only lifting the weight. The motor must also overcome 4000 N of friction." },
          { text: "22 kW", feedback: "That's the force in kN. Multiply by the speed, 2 m/s." },
        ],
      },
    },
    {
      type: "trap",
      messages: ["The electricity bill is in \"units\", that is, kilowatt hours."],
      question: {
        kind: "mcq",
        id: "power.kwh",
        question: "Is the kilowatt hour a unit of power?",
        options: [
          { text: "No, it's a unit of energy", correct: true, feedback: "Yes. kW × h = power × time = energy. 1 kWh $= 3.6 \\times 10^6$ J." },
          { text: "Yes, it has kilowatt in it", feedback: "Kilowatts times hours gives energy, not power. You pay for energy used." },
        ],
      },
    },
    {
      type: "worked",
      problem: "A pump lifts 600 kg of water into a tank 10 m above it in 2 minutes. What is its output power? ($g = 10$ m s⁻²)",
      steps: [
        "Work done = gain in potential energy: $mgh = 600 \\times 10 \\times 10 = 60\\,000$ J.",
        "Time: 2 min $= 120$ s.",
        "$P = W/t = 60\\,000/120$. In horsepower: $500/746 \\approx 0.67$ hp.",
      ],
      answer: "500 W, about 0.67 hp.",
    },
    {
      type: "explain-it",
      id: "power.explain-fv",
      prompt: "Show that the instantaneous power delivered by a force is $\\vec F\\cdot\\vec v$.",
      modelAnswer:
        "In a tiny time $dt$, the force does work $dW = \\vec F\\cdot d\\vec r$, where $d\\vec r$ is the displacement. Power is $P = dW/dt = \\vec F\\cdot d\\vec r/dt$. Since $d\\vec r/dt = \\vec v$, the instantaneous power is $P = \\vec F\\cdot\\vec v$.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "1-mark",
          kind: "written",
          id: "power.exam-hp",
          question: "How many watts are there in one horsepower?",
          modelAnswer: "1 hp = 746 W.",
        },
        {
          format: "assertion-reason",
          kind: "mcq",
          id: "power.exam-ar-scalar",
          question:
            "**Assertion (A):** Power is a scalar quantity.\n**Reason (R):** Power is the dot product of two vectors, force and velocity.",
          options: ar(0, ["Correct.", "R explains A: a dot product is a scalar.", "R is true.", "A is true."]),
        },
        {
          format: "short-answer",
          kind: "written",
          id: "power.exam-pump",
          question: "A pump lifts 600 kg of water to a height of 25 m in 1 minute. Find its power output. ($g = 10$ m s⁻²)",
          modelAnswer: "Work $= mgh = 600 \\times 10 \\times 25 = 1.5 \\times 10^5$ J. Power $= 1.5 \\times 10^5/60 = 2500$ W = 2.5 kW.",
        },
        {
          format: "challenge",
          kind: "mcq",
          id: "power.exam-bill",
          question: "A 1.5 kW geyser runs 2 hours a day for 30 days. At ₹6 per unit, what does it cost?",
          options: [
            { text: "₹540", correct: true, feedback: "Yes. $1.5 \\times 2 \\times 30 = 90$ kWh; $90 \\times 6 = 540$, so ₹540." },
            { text: "₹18", feedback: "That's one day. Multiply by 30 days." },
            { text: "₹1080", feedback: "Check: 1.5 kW × 2 h = 3 kWh a day." },
            { text: "₹54", feedback: "Total energy is 90 kWh, not 9." },
          ],
        },
      ],
    },
    {
      type: "cheatsheet",
      definitions: [
        { term: "Power", meaning: "Rate of doing work; unit watt (W = J s⁻¹). 1 hp = 746 W." },
      ],
      formulas: [
        { tex: "P = \\frac{dW}{dt} = \\vec F\\cdot\\vec v", note: "Instantaneous power.", units: "W = J s⁻¹" },
        { tex: "P_{av} = \\frac{W}{t}", note: "Average power.", units: "W" },
      ],
      points: [
        "Electricity bills use kilowatt-hours (energy), not kW.",
        "Lifting at constant speed: $P = mgv$ (plus any friction).",
      ],
      mistakes: [
        "Don't confuse kW (power) with kWh (energy).",
        "Don't forget 1 hp = 746 W.",
        "Don't ignore counterweights and friction in lift problems.",
      ],
      examTips: [
        "Convert kWh ↔ J: 1 kWh = 3.6 × 10⁶ J.",
        "Include counterweight and friction in lift (elevator) problems.",
      ],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "power.p-define",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "The SI unit of power is the",
      "options": [
        {
          "text": "joule second",
          "feedback": "Power is joules per second, not joules × seconds."
        },
        {
          "text": "watt",
          "correct": true,
          "feedback": "1 W = 1 J s⁻¹."
        },
        {
          "text": "newton metre",
          "feedback": "That is a unit of work or torque."
        },
        {
          "text": "joule",
          "feedback": "That is the unit of work and energy."
        }
      ]
    },
    {
      "id": "power.p-p-fv",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "The instantaneous power delivered by a force $\\vec F$ acting on a body moving with velocity $\\vec v$ is",
      "options": [
        {
          "text": "$P = \\vec F \\times \\vec v$",
          "feedback": "Power is a scalar, so it is a dot product."
        },
        {
          "text": "$P = \\vec F \\cdot \\vec v$",
          "correct": true,
          "feedback": "Power is the rate of doing work: $\\vec F \\cdot d\\vec r/dt$."
        },
        {
          "text": "$P = Fv^2$",
          "feedback": "Power is $Fv\\cos\\theta$."
        },
        {
          "text": "$P = F/v$",
          "feedback": "Check units: N ÷ (m s⁻¹) isn't watts."
        }
      ]
    },
    {
      "id": "power.p-motor-lift",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "A motor lifts a 100 kg load through 20 m in 10 s at steady speed. Find the work done and the power. Take $g = 10$ m s⁻².",
      "modelAnswer": "The work done against gravity is $mgh = 100 \\times 10 \\times 20 = 20\\,000$ J.\nThe power is the work done per second, $20\\,000/10 = 2000$ W, which is 2 kW."
    },
    {
      "id": "power.p-car-resist",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "A car moves at a steady 20 m s⁻¹ against a total resistance of 1500 N. What power does its engine deliver?",
      "modelAnswer": "At steady speed the engine's driving force equals the resistance, 1500 N.\nSo the power delivered is $P = Fv = 1500 \\times 20 = 30\\,000$ W, which is 30 kW."
    },
    {
      "id": "power.p-stairs",
      "kind": "written",
      "marks": 3,
      "level": "easy",
      "question": "A 60 kg boy runs up a staircase 15 m high in 20 s. Find the work he does, his power in watts, and his power in horsepower (1 hp = 746 W). Take $g = 10$ m s⁻².",
      "modelAnswer": "The work done against gravity is $mgh = 60 \\times 10 \\times 15 = 9000$ J.\nHis power is the work done per second, $9000/20 = 450$ W.\nIn horsepower this is $450/746 \\approx 0.6$ hp."
    },
    {
      "id": "power.p-pump",
      "kind": "written",
      "marks": 3,
      "level": "difficult",
      "question": "A pump raises 600 kg of water per minute through a height of 25 m. Find the useful power. If the pump is only 50% efficient, what power does it take in? Take $g = 10$ m s⁻².",
      "modelAnswer": "Each minute the pump does work $mgh = 600 \\times 10 \\times 25 = 150\\,000$ J on the water.\nSo the useful power is $150\\,000/60 = 2500$ W.\nAt 50% efficiency the input power must be twice this, 5000 W, which is 5 kW."
    },
    {
      "id": "power.p-power-full",
      "kind": "written",
      "marks": 5,
      "level": "easy",
      "question": "(a) Define average power and instantaneous power. (b) Show that $P = Fv$ for a force along the velocity. (c) What is a kilowatt hour? (d) How much energy does a 2 kW heater use in 3 hours, in kWh and in joules?",
      "modelAnswer": "(a) Average power is the total work done divided by the total time taken, $W/t$.\nInstantaneous power is the rate of doing work at an instant, $P = dW/dt$.\n(b) Since $dW = F\\,dx$, $P = F\\,dx/dt = Fv$ when the force is along the velocity.\n(c) A kilowatt hour is the energy used in one hour at a power of 1 kW, which is $3.6 \\times 10^6$ J.\n(d) The heater uses $2 \\times 3 = 6$ kWh, which is $6 \\times 3.6 \\times 10^6 = 2.16 \\times 10^7$ J."
    },
    {
      "id": "power.p-car-slope",
      "kind": "written",
      "marks": 5,
      "level": "difficult",
      "question": "A 1200 kg car climbs a slope that rises 1 m for every 20 m along the road, at a steady 15 m s⁻¹. The resistance to motion is 600 N. Find (a) the component of the weight along the slope, (b) the engine's driving force, (c) its power. (d) With the same power and resistance, how fast could it go on a level road? Take $g = 10$ m s⁻².",
      "modelAnswer": "(a) The component of the weight along the slope is $mg\\sin\\theta = 1200 \\times 10 \\times \\tfrac{1}{20} = 600$ N.\n(b) At steady speed the driving force balances both the weight component and the resistance.\nSo the driving force is $600 + 600 = 1200$ N.\n(c) The power is $P = Fv = 1200 \\times 15 = 18\\,000$ W, which is 18 kW.\n(d) On a level road only the 600 N resistance acts, so the top speed would be $18\\,000/600 = 30$ m s⁻¹."
    },
    {
      "id": "power.p-ar-kwh",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "**Assertion (A):** The kilowatt hour is a unit of energy.\n**Reason (R):** One kilowatt hour equals 1000 J.",
      "options": [
        {
          "text": "Both A and R are true, and R is the correct explanation of A.",
          "feedback": "R is false, so it can't explain A."
        },
        {
          "text": "Both A and R are true, but R is not the correct explanation of A.",
          "feedback": "R is false. 1 kWh = 1000 W × 3600 s = $3.6 \\times 10^6$ J."
        },
        {
          "text": "A is true, but R is false.",
          "correct": true,
          "feedback": "Correct. A is true, but R is false. 1 kWh = 1000 W × 3600 s = $3.6 \\times 10^6$ J."
        },
        {
          "text": "Both A and R are false.",
          "feedback": "A is true."
        }
      ],
      "form": "assertion-reason"
    },
    {
      "id": "power.p-ar-hill",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "**Assertion (A):** A car climbing a hill at a steady speed needs more power than on a level road at the same speed.\n**Reason (R):** The power needed depends only on the speed, not on the force.",
      "options": [
        {
          "text": "Both A and R are true, and R is the correct explanation of A.",
          "feedback": "R is false, so it can't explain A."
        },
        {
          "text": "Both A and R are true, but R is not the correct explanation of A.",
          "feedback": "R is false. Power is $Fv$: a larger force at the same speed needs more power."
        },
        {
          "text": "A is true, but R is false.",
          "correct": true,
          "feedback": "Correct. A is true, but R is false. Power is $Fv$: a larger force at the same speed needs more power."
        },
        {
          "text": "Both A and R are false.",
          "feedback": "A is true."
        }
      ],
      "form": "assertion-reason"
    },
    {
      "id": "power.p-case-lift-motor",
      "kind": "case",
      "marks": 4,
      "level": "easy",
      "passage": "An electric motor lifts a 500 kg lift through 10 m in 20 s at a steady speed. Take $g = 10$ m s⁻².",
      "parts": [
        {
          "kind": "mcq",
          "id": "power.p-case-lift-motor-1",
          "question": "The work done against gravity is",
          "options": [
            {
              "text": "5000 J",
              "feedback": "Multiply by $g = 10$."
            },
            {
              "text": "50 000 J",
              "correct": true,
              "feedback": "$mgh = 500 \\times 10 \\times 10$."
            },
            {
              "text": "100 000 J",
              "feedback": "500 × 10 × 10 = 50 000."
            },
            {
              "text": "250 J",
              "feedback": "Multiply all three."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "power.p-case-lift-motor-2",
          "question": "The useful power is",
          "options": [
            {
              "text": "500 W",
              "feedback": "50 000 ÷ 20 = 2500."
            },
            {
              "text": "2500 W",
              "correct": true,
              "feedback": "50 000 ÷ 20."
            },
            {
              "text": "1 000 000 W",
              "feedback": "Divide by the time."
            },
            {
              "text": "50 000 W",
              "feedback": "Divide by 20 s."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "power.p-case-lift-motor-3",
          "question": "In kilowatts this is",
          "options": [
            {
              "text": "0.25 kW",
              "feedback": "2500 ÷ 1000 = 2.5."
            },
            {
              "text": "2.5 kW",
              "correct": true,
              "feedback": "2500 ÷ 1000."
            },
            {
              "text": "25 kW",
              "feedback": "2500 W = 2.5 kW."
            },
            {
              "text": "2500 kW",
              "feedback": "Divide by 1000."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "power.p-case-lift-motor-4",
          "question": "If the motor is 50% efficient, its input power is",
          "options": [
            {
              "text": "50 kW",
              "feedback": "2.5 ÷ 0.5 = 5."
            },
            {
              "text": "5 kW",
              "correct": true,
              "feedback": "Twice the useful power."
            },
            {
              "text": "2.5 kW",
              "feedback": "Only half the input is useful."
            },
            {
              "text": "1.25 kW",
              "feedback": "Input is more than output."
            }
          ]
        }
      ]
    },
    {
      "id": "power.p-case-dot-power",
      "kind": "case",
      "marks": 4,
      "level": "difficult",
      "passage": "A force $\\vec F = 2\\hat i + 3\\hat j$ N acts on a particle moving with velocity $\\vec v = 4\\hat i - \\hat j$ m s⁻¹.",
      "parts": [
        {
          "kind": "mcq",
          "id": "power.p-case-dot-power-1",
          "question": "The power delivered by the force is",
          "options": [
            {
              "text": "8 W",
              "feedback": "Add the y-terms too."
            },
            {
              "text": "−5 W",
              "feedback": "8 − 3 = +5."
            },
            {
              "text": "11 W",
              "feedback": "The y-components give $-3$, not $+3$."
            },
            {
              "text": "5 W",
              "correct": true,
              "feedback": "$8 - 3$."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "power.p-case-dot-power-2",
          "question": "The work it does in 10 s, if both stay constant, is",
          "options": [
            {
              "text": "110 J",
              "feedback": "Use the power 5 W."
            },
            {
              "text": "0.5 J",
              "feedback": "Power × time."
            },
            {
              "text": "5 J",
              "feedback": "Multiply by 10 s."
            },
            {
              "text": "50 J",
              "correct": true,
              "feedback": "5 W × 10 s."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "power.p-case-dot-power-3",
          "question": "The angle between $\\vec F$ and $\\vec v$ is about",
          "options": [
            {
              "text": "110°",
              "feedback": "The dot product is positive, so θ < 90°."
            },
            {
              "text": "90°",
              "feedback": "The dot product isn't zero."
            },
            {
              "text": "20°",
              "feedback": "cos θ is about 0.34."
            },
            {
              "text": "70°",
              "correct": true,
              "feedback": "$\\cos\\theta = 5/(\\sqrt{13}\\sqrt{17}) \\approx 0.34$."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "power.p-case-dot-power-4",
          "question": "The force is",
          "options": [
            {
              "text": "slowing the particle down",
              "feedback": "That needs negative power."
            },
            {
              "text": "speeding the particle up",
              "correct": true,
              "feedback": "Positive power increases kinetic energy."
            },
            {
              "text": "not changing its speed",
              "feedback": "Only if $\\vec F \\perp \\vec v$."
            },
            {
              "text": "doing no work",
              "feedback": "The power is 5 W."
            }
          ]
        }
      ]
    },
  ],
  // practice-bank:end
};
