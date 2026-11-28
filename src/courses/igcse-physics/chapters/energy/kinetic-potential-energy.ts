import type { Topic } from "../../schema";

export const kineticPotentialEnergy: Topic = {
  id: "kinetic-potential-energy",
  title: "Kinetic and gravitational potential energy",
  summary: "Extended. Double a car's speed and its stopping distance roughly quadruples. The square in ½mv² is why.",
  minutes: 15,
  screens: [
    {
      type: "hook",
      messages: ["Car A travels at 10 m/s. Identical car B travels at 20 m/s."],
      question: {
        kind: "mcq",
        id: "kinetic-potential-energy.double",
        question: "How does B's kinetic energy compare with A's?",
        options: [
          { text: "Four times as much", correct: true, feedback: "Yes. Kinetic energy depends on speed squared: (2)² = 4. That's why speed is so dangerous." },
          { text: "Twice as much", feedback: "Kinetic energy isn't proportional to speed: it's proportional to speed squared." },
          { text: "The same, because the cars are identical", feedback: "Same mass, but more speed means more kinetic energy." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "The energy in a moving object's kinetic store depends on its mass and, much more strongly, its speed: $E_k = \\tfrac{1}{2}mv^2$, in joules (J), with $m$ in kg and $v$ in m/s.",
        "Lifting an object raises the energy in its gravitational potential store. The **change** is $\\Delta E_p = mg\\Delta h$: mass × gravitational field strength × change in height.",
      ],
    },
    {
      type: "name-it",
      term: "Kinetic and gravitational potential energy",
      intro: "Extended",
      statement: "Kinetic energy depends on mass and speed squared. The change in gravitational potential energy depends on mass, g and the change in height.",
      formula: "E_k = \\tfrac{1}{2}mv^2 \\qquad \\Delta E_p = mg\\Delta h",
    },
    {
      type: "visual",
      visual: "energy-bars",
      caption: "A block slides down a smooth slope. GPE falls and KE rises; the total stays the same.",
    },
    {
      type: "predict",
      question: {
        kind: "mcq",
        id: "kinetic-potential-energy.ball",
        question: "A 0.50 kg ball is dropped from a 5.0 m high window. Ignore air resistance; $g$ = 9.8 N/kg. How fast is it moving just before it hits the ground?",
        options: [
          { text: "9.9 m/s", correct: true, feedback: "Yes. ΔEp = 0.50 × 9.8 × 5.0 = 24.5 J = ½ × 0.50 × v², so v² = 98 and v ≈ 9.9 m/s." },
          { text: "98 m/s", feedback: "That's v². Take the square root." },
          { text: "49 m/s", feedback: "That's 9.8 × 5.0, which isn't a speed. Set mgΔh equal to ½mv² and solve for v." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "Notice the mass cancelled: $mg\\Delta h = \\tfrac{1}{2}mv^2$ gives $v = \\sqrt{2g\\Delta h}$. Every object dropped from 5.0 m lands at the same speed (with no air resistance), just as free fall predicts.",
        "**Multi-stage problems:** a roller coaster, a pole vaulter, a hydroelectric dam. At each stage, write what's in each store; the total stays the same, minus anything wasted by friction or air resistance.",
      ],
    },
    {
      type: "trap",
      question: {
        kind: "mcq",
        id: "kinetic-potential-energy.skier",
        question: "A 60 kg skier starts from rest and slides 20 m down (vertically) to the bottom of a slope. At the bottom she's going 16 m/s. Was energy conserved within her kinetic and GPE stores?",
        options: [
          { text: "No: about 4100 J was transferred by friction and air resistance", correct: true, feedback: "Yes. ΔEp = 60 × 9.8 × 20 = 11 760 J; Ek = ½ × 60 × 16² = 7680 J. The missing ≈ 4100 J heated the snow and air. Total energy is still conserved." },
          { text: "Yes: all the GPE became KE", feedback: "Compare: 11 760 J of GPE lost, only 7680 J of KE gained. The difference went into heating." },
        ],
      },
    },
    {
      type: "worked",
      problem: "A 450 kg roller coaster car is pulled up to a height of 32 m and released from rest. It reaches the bottom of the first drop (height 2.0 m) at 23 m/s. Find (a) the loss of GPE, (b) the KE at the bottom, (c) the energy wasted.",
      steps: [
        "(a) Δh = 32 − 2.0 = 30 m. $\\Delta E_p = 450 \\times 9.8 \\times 30$ $= 132\\,300$ J ≈ 132 kJ.",
        "(b) $E_k = \\tfrac{1}{2} \\times 450 \\times 23^2$ $= 119\\,025$ J ≈ 119 kJ.",
        "(c) Wasted = 132 300 − 119 025 ≈ 13 000 J, transferred to thermal stores by friction and air resistance.",
      ],
      answer: "(a) ≈ 132 kJ; (b) ≈ 119 kJ; (c) ≈ 13 kJ wasted as heating.",
    },
    {
      type: "explain-it",
      id: "kinetic-potential-energy.teach",
      prompt: "Teach it: explain how to find the speed of a ball dropped from a height using energy, and why the answer doesn't depend on the ball's mass.",
      modelAnswer:
        "As the ball falls, energy is transferred from its gravitational potential store to its kinetic store. Ignoring air resistance, the loss of gravitational potential energy mgΔh equals the gain in kinetic energy ½mv². Setting mgΔh = ½mv² and cancelling the mass m gives v² = 2gΔh, so v = √(2gΔh). The mass cancels because a heavier ball loses more GPE but also needs more energy to reach the same speed.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "mcq",
          kind: "mcq",
          id: "kinetic-potential-energy.exam-ek",
          question: "A 2.0 kg trolley moves at 3.0 m/s. What is its kinetic energy?",
          options: [
            { text: "9.0 J", correct: true, feedback: "Yes. ½ × 2.0 × 3.0² = 9.0 J." },
            { text: "6.0 J", feedback: "That's mv (momentum, in kg m/s). Use ½mv²." },
            { text: "18 J", feedback: "That's mv². Don't forget the ½." },
            { text: "3.0 J", feedback: "That's ½mv. Square the speed." },
          ],
        },
        {
          format: "short-answer",
          kind: "written",
          id: "kinetic-potential-energy.exam-lift",
          question: "A crane lifts a 250 kg load through a height of 18 m. Calculate the gain in gravitational potential energy. ($g$ = 9.8 N/kg) [2]",
          modelAnswer: "ΔEp = mgΔh = 250 × 9.8 × 18.\nΔEp = 44 100 J ≈ 4.4 × 10⁴ J.",
        },
        {
          format: "structured",
          kind: "written",
          id: "kinetic-potential-energy.exam-diver",
          question:
            "A 55 kg diver steps off a 10 m platform. Ignore air resistance. (a) Calculate the loss of GPE when she reaches the water. (b) Calculate her speed as she enters the water. [4]",
          modelAnswer:
            "(a) ΔEp = mgΔh = 55 × 9.8 × 10.\nΔEp = 5390 J ≈ 5400 J.\n(b) Gain in KE = loss of GPE, so ½ × 55 × v² = 5390.\nv² = 196, so v = 14 m/s.",
        },
      ],
    },
    {
      type: "cheatsheet",
      definitions: [
        { term: "Kinetic energy", meaning: "Energy in the kinetic store of a moving object: ½ × mass × speed²." },
        { term: "Gravitational potential energy", meaning: "Energy in the gravitational potential store of an object because of its height in a gravitational field; its change is mgΔh." },
      ],
      formulas: [
        { tex: "E_k = \\tfrac{1}{2}mv^2", note: "Doubling v quadruples Ek (Extended).", units: "J" },
        { tex: "\\Delta E_p = mg\\Delta h", note: "Change in GPE (Extended).", units: "J" },
        { tex: "v = \\sqrt{2g\\Delta h}", note: "Speed after falling Δh from rest, no air resistance." },
      ],
      points: [
        "Falling: GPE → KE. Rising: KE → GPE.",
        "Real situations: some energy is wasted as heating (friction, air resistance).",
        "Multi-stage problems: track the energy store by store; the total is conserved.",
      ],
      mistakes: [
        "Don't forget to square the speed, or to include the ½.",
        "Don't use the total height when only the change in height matters.",
        "Don't forget the square root when finding v.",
      ],
      examTips: [
        "\"Show that\" questions: write the equation, substitute every number, and give more significant figures than asked.",
        "Use g = 9.8 N/kg unless the question says otherwise.",
      ],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "kinetic-potential-energy.p-ke",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "A 4.0 kg bowling ball rolls at 5.0 m/s. What is its kinetic energy?",
      "options": [
        {
          "text": "50 J",
          "correct": true,
          "feedback": "Yes. ½ × 4.0 × 5.0² = 50 J."
        },
        {
          "text": "100 J",
          "feedback": "That's mv². Remember the ½."
        },
        {
          "text": "10 J",
          "feedback": "That's ½mv: square the speed."
        },
        {
          "text": "20 J",
          "feedback": "That's mv, the momentum (in kg m/s)."
        }
      ],
      "extended": true
    },
    {
      "id": "kinetic-potential-energy.p-short-square",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "Road safety campaigns say that a small increase in speed greatly increases the damage in a crash. Use the equation for kinetic energy to explain why.",
      "modelAnswer": "Kinetic energy = ½mv², so it depends on the square of the speed.\nDoubling the speed gives four times the kinetic energy, which must be transferred in the crash, causing much more damage.",
      "form": "short",
      "extended": true
    },
    {
      "id": "kinetic-potential-energy.p-calc-gpe",
      "kind": "written",
      "marks": 3,
      "level": "average",
      "question": "A 60 kg hiker climbs a hill 12 m higher than her starting point. Calculate the gain in her gravitational potential energy. ($g$ = 9.8 N/kg)",
      "modelAnswer": "The gain in GPE is found with ΔEp = mgΔh.\nSubstituting, ΔEp = 60 × 9.8 × 12.\nSo her gravitational potential energy increases by 7056 J (about 7.1 kJ).",
      "form": "calculation",
      "extended": true,
      "calc": {
        "answers": [
          {
            "label": "Gain in GPE",
            "value": 7056.0,
            "unit": "J"
          }
        ],
        "method": [
          {
            "text": "Uses ΔEp = mgΔh",
            "eq": "gpe"
          },
          {
            "text": "Substitutes: 60 × 9.8 × 12",
            "sub": [
              "60*9.8*12",
              "60*12*9.8",
              "9.8*60*12",
              "9.8*12*60",
              "12*60*9.8",
              "12*9.8*60"
            ]
          }
        ]
      }
    },
    {
      "id": "kinetic-potential-energy.p-st-coaster",
      "kind": "case",
      "marks": 7,
      "level": "average",
      "passage": "A roller-coaster car of mass 500 kg is at rest at the top of a slope, 20 m above the lowest point of the track. Ignore friction at first. ($g$ = 9.8 N/kg)",
      "parts": [
        {
          "kind": "written",
          "id": "kinetic-potential-energy.p-st-coaster-1",
          "question": "Calculate the gravitational potential energy the car loses as it reaches the lowest point.",
          "modelAnswer": "ΔEp = mgΔh = 500 × 9.8 × 20.\nSo the car loses 98 000 J of gravitational potential energy.",
          "marks": 2,
          "calc": {
            "answers": [
              {
                "label": "GPE lost",
                "value": 98000.0,
                "unit": "J"
              }
            ],
            "method": [
              {
                "text": "Uses ΔEp = mgΔh: 500 × 9.8 × 20",
                "eq": "gpe",
                "sub": [
                  "500*9.8*20",
                  "500*20*9.8",
                  "9.8*500*20",
                  "9.8*20*500",
                  "20*500*9.8",
                  "20*9.8*500"
                ]
              }
            ]
          }
        },
        {
          "kind": "written",
          "id": "kinetic-potential-energy.p-st-coaster-2",
          "question": "Calculate the speed of the car at the lowest point, ignoring friction.",
          "modelAnswer": "The loss of GPE becomes kinetic energy, so ½ × 500 × v² = 98 000.\nRearranging gives v² = 98 000 ÷ 250 = 392.\nSo the speed at the lowest point is about 19.8 m/s.",
          "marks": 3,
          "calc": {
            "answers": [
              {
                "label": "Speed at the lowest point",
                "value": 19.799,
                "unit": "m/s",
                "ecf": "Math.sqrt(p1 / 250)"
              }
            ],
            "method": [
              {
                "text": "GPE lost = KE gained: ½ × 500 × v² = 98 000",
                "eq": "ke"
              },
              {
                "text": "v² = 98 000 ÷ 250 = 392",
                "value": 392.0,
                "ecf": "p1 / 250"
              }
            ]
          }
        },
        {
          "kind": "written",
          "id": "kinetic-potential-energy.p-st-coaster-3",
          "question": "In reality the car reaches the bottom at 18 m/s. Calculate the energy wasted.",
          "modelAnswer": "Actual KE = ½ × 500 × 18² = 81 000 J.\nSo the energy wasted is 98 000 − 81 000 = 17 000 J.",
          "marks": 2,
          "calc": {
            "answers": [
              {
                "label": "Energy wasted",
                "value": 17000.0,
                "unit": "J",
                "ecf": "p1 - 81000"
              }
            ],
            "method": [
              {
                "text": "Actual KE = ½ × 500 × 18² = 81 000 J",
                "eq": "ke",
                "value": 81000.0
              }
            ]
          }
        }
      ],
      "form": "structured",
      "extended": true
    },
    {
      "id": "kinetic-potential-energy.p-drop-speed",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "A 2.0 kg melon falls from a table 1.8 m high. Ignoring air resistance, how fast is it moving just before it hits the floor? ($g$ = 9.8 N/kg)",
      "options": [
        {
          "text": "18 m/s",
          "feedback": "That's g × h, which isn't a speed."
        },
        {
          "text": "35 m/s",
          "feedback": "That's v²: take the square root."
        },
        {
          "text": "5.9 m/s",
          "correct": true,
          "feedback": "Yes. mgh = ½mv², so v = √(2 × 9.8 × 1.8) = √35.3 ≈ 5.9 m/s."
        },
        {
          "text": "4.2 m/s",
          "feedback": "Use v = √(2gh): don't forget the factor of 2."
        }
      ],
      "extended": true
    },
    {
      "id": "kinetic-potential-energy.p-short-pole-vault",
      "kind": "written",
      "marks": 3,
      "level": "difficult",
      "question": "Explain why a pole vaulter needs a fast run-up to clear a high bar.",
      "modelAnswer": "During the vault, energy in her kinetic store is transferred (via the elastic store of the bent pole) to her gravitational potential store.\nThe height she can reach depends on how much energy she has to transfer, and kinetic energy = ½mv² rises steeply with speed.\nA faster run-up gives her much more kinetic energy, so she can gain more gravitational potential energy and rise higher.",
      "form": "short",
      "extended": true
    },
    {
      "id": "kinetic-potential-energy.p-calc-ski",
      "kind": "written",
      "marks": 4,
      "level": "difficult",
      "question": "A 65 kg ski jumper starts from rest and descends a vertical height of 40 m down the ramp. 25% of the energy is wasted by friction and air resistance. Calculate her speed at the bottom of the ramp. ($g$ = 9.8 N/kg)",
      "modelAnswer": "Loss of GPE = mgΔh = 65 × 9.8 × 40 = 25 480 J.\nUseful energy to her kinetic store = 75% of 25 480 = 19 110 J.\nThen ½ × 65 × v² = 19 110, so v² = 588.\nSo her speed at the bottom of the ramp is about 24 m/s.",
      "form": "calculation",
      "extended": true,
      "calc": {
        "answers": [
          {
            "label": "Speed at the bottom",
            "value": 24.2487,
            "unit": "m/s"
          }
        ],
        "method": [
          {
            "text": "GPE lost = 65 × 9.8 × 40 = 25 480 J",
            "eq": "gpe",
            "value": 25480.0
          },
          {
            "text": "75% of it goes to her kinetic store: 19 110 J",
            "value": 19110.0
          },
          {
            "text": "½ × 65 × v² = 19 110, so v² = 588",
            "eq": "ke",
            "value": 588.0
          }
        ]
      }
    },
    {
      "id": "kinetic-potential-energy.p-calc-braking",
      "kind": "written",
      "marks": 4,
      "level": "difficult",
      "question": "A 1200 kg car travelling at 20 m/s brakes to a stop. The average braking force is 6000 N. Using energy, calculate the braking distance.",
      "modelAnswer": "Kinetic energy of the car = ½ × 1200 × 20² = 240 000 J.\nAll of this is transferred by the work done by the braking force.\nWork done = F × d, so 6000 × d = 240 000.\nSo the braking distance is 40 m.",
      "form": "calculation",
      "extended": true,
      "calc": {
        "answers": [
          {
            "label": "Braking distance",
            "value": 40.0,
            "unit": "m"
          }
        ],
        "method": [
          {
            "text": "KE = ½ × 1200 × 20² = 240 000 J",
            "eq": "ke",
            "value": 240000.0
          },
          {
            "text": "Work done by the brakes equals the KE lost: F × d",
            "eq": "work"
          },
          {
            "text": "6000 × d = 240 000",
            "sub": [
              "240000/6000",
              "6000*|240000"
            ]
          }
        ]
      }
    },
    {
      "id": "kinetic-potential-energy.p-desc-vaulter",
      "kind": "written",
      "marks": 5,
      "level": "difficult",
      "question": "Describe the energy transfers that take place during a pole vault, from the run-up to landing on the mat.",
      "modelAnswer": "During the run-up, energy from the athlete's chemical store is transferred to her kinetic store.\nWhen the pole is planted and bends, energy is transferred from her kinetic store to the elastic store of the pole.\nAs the pole straightens, energy is transferred from the elastic store (and her remaining kinetic store) to her gravitational potential store as she rises.\nAs she falls from the bar, gravitational potential energy is transferred back to her kinetic store.\nOn landing, the mat squashes and stops her, transferring the kinetic energy to the elastic store of the mat and finally by heating and sound to the surroundings.",
      "form": "descriptive",
      "extended": true
    },
    {
      "id": "kinetic-potential-energy.p-st-swing",
      "kind": "case",
      "marks": 8,
      "level": "difficult",
      "passage": "A 30 kg child on a swing is pulled back so she is 1.2 m above her lowest position, then released from rest. ($g$ = 9.8 N/kg)",
      "parts": [
        {
          "kind": "written",
          "id": "kinetic-potential-energy.p-st-swing-1",
          "question": "Calculate the gravitational potential energy she loses as she swings to the lowest point.",
          "modelAnswer": "ΔEp = mgΔh = 30 × 9.8 × 1.2.\nSo she loses 352.8 J (about 350 J) of gravitational potential energy.",
          "marks": 2,
          "calc": {
            "answers": [
              {
                "label": "GPE lost",
                "value": 352.8,
                "unit": "J"
              }
            ],
            "method": [
              {
                "text": "Uses ΔEp = mgΔh: 30 × 9.8 × 1.2",
                "eq": "gpe",
                "sub": [
                  "30*9.8*1.2",
                  "30*1.2*9.8",
                  "9.8*30*1.2",
                  "9.8*1.2*30",
                  "1.2*30*9.8",
                  "1.2*9.8*30"
                ]
              }
            ]
          }
        },
        {
          "kind": "written",
          "id": "kinetic-potential-energy.p-st-swing-2",
          "question": "Calculate her maximum speed, ignoring air resistance and friction.",
          "modelAnswer": "½ × 30 × v² = 352.8, so v² = 23.5.\nSo her maximum speed is about 4.8 m/s.",
          "marks": 2,
          "calc": {
            "answers": [
              {
                "label": "Maximum speed",
                "value": 4.84974,
                "unit": "m/s",
                "ecf": "Math.sqrt(p1 / 15)"
              }
            ],
            "method": [
              {
                "text": "½ × 30 × v² = 352.8, so v² = 23.5",
                "eq": "ke",
                "value": 23.52,
                "ecf": "p1 / 15"
              }
            ]
          }
        },
        {
          "kind": "written",
          "id": "kinetic-potential-energy.p-st-swing-3",
          "question": "Her actual speed at the lowest point is 4.5 m/s. Calculate the percentage of the energy wasted.",
          "modelAnswer": "Actual KE = ½ × 30 × 4.5² = 303.75 J.\nEnergy wasted = 352.8 − 303.75 = 49 J.\nPercentage wasted = 49 ÷ 352.8 × 100 = 14%.",
          "marks": 3,
          "calc": {
            "answers": [
              {
                "label": "Percentage wasted",
                "value": 13.9031,
                "unit": "%",
                "ecf": "(p1 - 303.75) / p1 * 100"
              }
            ],
            "method": [
              {
                "text": "Actual KE = ½ × 30 × 4.5² = 304 J",
                "eq": "ke",
                "value": 303.75
              },
              {
                "text": "Energy wasted = 352.8 − 304 = 49 J",
                "value": 49.05,
                "ecf": "p1 - 303.75"
              }
            ]
          }
        },
        {
          "kind": "written",
          "id": "kinetic-potential-energy.p-st-swing-4",
          "question": "State what has happened to the wasted energy.",
          "modelAnswer": "It has been transferred by heating to the surroundings, through air resistance and friction at the pivot.",
          "marks": 1
        }
      ],
      "form": "structured",
      "extended": true
    },
    {
      "id": "kinetic-potential-energy.p-m-ke",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "What is the kinetic energy of a 2.0 kg ball moving at 3.0 m/s?",
      "options": [
        {
          "text": "9.0 J",
          "correct": true,
          "feedback": "Yes. ½ × 2.0 × 3.0²."
        },
        {
          "text": "6.0 J",
          "feedback": "That's mv."
        },
        {
          "text": "3.0 J",
          "feedback": "Square the speed."
        },
        {
          "text": "18 J",
          "feedback": "Don't forget the ½."
        }
      ],
      "extended": true
    },
    {
      "id": "kinetic-potential-energy.p-m-gpe",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "A 2.0 kg book is lifted 5.0 m. What is its gain in gravitational potential energy? ($g$ = 9.8 N/kg)",
      "options": [
        {
          "text": "10 J",
          "feedback": "Include g = 9.8 N/kg."
        },
        {
          "text": "98 J",
          "correct": true,
          "feedback": "Yes. mgΔh = 2.0 × 9.8 × 5.0."
        },
        {
          "text": "49 J",
          "feedback": "Multiply all three: 2.0 × 9.8 × 5.0."
        },
        {
          "text": "16.8 J",
          "feedback": "Multiply, don't add."
        }
      ],
      "extended": true
    },
    {
      "id": "kinetic-potential-energy.p-m-double-v",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "A runner doubles her speed. What happens to her kinetic energy?",
      "options": [
        {
          "text": "It stays the same",
          "feedback": "KE depends on speed."
        },
        {
          "text": "It becomes four times as large",
          "correct": true,
          "feedback": "Yes. KE depends on speed squared."
        },
        {
          "text": "It doubles",
          "feedback": "KE ∝ v², so doubling v quadruples KE."
        },
        {
          "text": "It halves",
          "feedback": "Faster means more KE."
        }
      ],
      "extended": true
    },
    {
      "id": "kinetic-potential-energy.p-m-speed-h",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "A ball falls 5.0 m from rest. Ignoring air resistance, what is its speed at the bottom? ($g$ = 9.8 N/kg)",
      "options": [
        {
          "text": "98 m/s",
          "feedback": "That's v²."
        },
        {
          "text": "49 m/s",
          "feedback": "That's g × h."
        },
        {
          "text": "9.9 m/s",
          "correct": true,
          "feedback": "Yes. v = √(2 × 9.8 × 5.0) = √98."
        },
        {
          "text": "7.0 m/s",
          "feedback": "Remember the factor of 2: v² = 2gh."
        }
      ],
      "extended": true
    },
    {
      "id": "kinetic-potential-energy.p-m-ke-car",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "What is the kinetic energy of a 1000 kg car at 20 m/s?",
      "options": [
        {
          "text": "200 kJ",
          "correct": true,
          "feedback": "Yes. ½ × 1000 × 400 = 200 000 J."
        },
        {
          "text": "400 kJ",
          "feedback": "Don't forget the ½."
        },
        {
          "text": "20 kJ",
          "feedback": "Square the speed: 20² = 400."
        },
        {
          "text": "10 kJ",
          "feedback": "Square the speed, and use the full mass."
        }
      ],
      "extended": true
    },
    {
      "id": "kinetic-potential-energy.p-m-skier",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "A 60 kg skier descends 30 m (vertically) and reaches the bottom with 14 000 J of kinetic energy. How much energy was wasted? ($g$ = 9.8 N/kg)",
      "options": [
        {
          "text": "About 3600 J",
          "correct": true,
          "feedback": "Yes. GPE lost = 60 × 9.8 × 30 = 17 640 J; 17 640 − 14 000 ≈ 3600 J."
        },
        {
          "text": "Zero",
          "feedback": "Friction and air resistance waste some energy."
        },
        {
          "text": "14 000 J",
          "feedback": "That's the useful KE."
        },
        {
          "text": "17 640 J",
          "feedback": "That's the GPE lost; subtract the KE gained."
        }
      ],
      "extended": true
    },
    {
      "id": "kinetic-potential-energy.p-d-gpe-panels",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "Which graph shows how the gravitational potential energy of a ball changes with its height above the ground?",
      "options": [
        {
          "text": "(d)",
          "feedback": "GPE is proportional to height, so the line is straight."
        },
        {
          "text": "(b)",
          "feedback": "GPE increases with height."
        },
        {
          "text": "(c)",
          "feedback": "GPE gets larger, not smaller, with height."
        },
        {
          "text": "(a)",
          "correct": true,
          "feedback": "Yes. ΔEp = mgΔh, so GPE is proportional to height: a straight line through the origin."
        }
      ],
      "figure": {
        "alt": "Four graphs of gravitational potential energy against height. (a) a straight line from the origin sloping up. (b) a horizontal line. (c) a straight line sloping down. (d) a curve from the origin getting steeper.",
        "panels": [
          {
            "type": "graph",
            "x": {
              "label": "h",
              "max": 10
            },
            "y": {
              "label": "Ep",
              "max": 10
            },
            "lines": [
              {
                "points": [
                  [
                    0,
                    0
                  ],
                  [
                    10,
                    8
                  ]
                ]
              }
            ]
          },
          {
            "type": "graph",
            "x": {
              "label": "h",
              "max": 10
            },
            "y": {
              "label": "Ep",
              "max": 10
            },
            "lines": [
              {
                "points": [
                  [
                    0,
                    5
                  ],
                  [
                    10,
                    5
                  ]
                ]
              }
            ]
          },
          {
            "type": "graph",
            "x": {
              "label": "h",
              "max": 10
            },
            "y": {
              "label": "Ep",
              "max": 10
            },
            "lines": [
              {
                "points": [
                  [
                    0,
                    8
                  ],
                  [
                    10,
                    1
                  ]
                ]
              }
            ]
          },
          {
            "type": "graph",
            "x": {
              "label": "h",
              "max": 10
            },
            "y": {
              "label": "Ep",
              "max": 10
            },
            "lines": [
              {
                "points": [
                  [
                    0,
                    0
                  ],
                  [
                    5,
                    2
                  ],
                  [
                    8,
                    5
                  ],
                  [
                    10,
                    8
                  ]
                ],
                "smooth": true
              }
            ]
          }
        ]
      },
      "form": "diagram"
    },
    {
      "id": "kinetic-potential-energy.p-d-sketch-ke",
      "kind": "sketch",
      "marks": 3,
      "level": "average",
      "question": "A ball is dropped from rest. Ignoring air resistance, sketch its kinetic energy against time for the first 2 s.",
      "x": {
        "label": "time / s",
        "max": 2,
        "ticks": [
          0,
          1,
          2
        ]
      },
      "y": {
        "label": "kinetic energy",
        "max": 20
      },
      "segments": [
        {
          "from": 0,
          "to": 2,
          "shape": "rise-steepening",
          "label": "Kinetic energy increases more and more quickly"
        }
      ],
      "model": [
        [
          0,
          0
        ],
        [
          0.5,
          1.2
        ],
        [
          1,
          4.8
        ],
        [
          1.5,
          10.8
        ],
        [
          2,
          19
        ]
      ],
      "explanation": "The speed increases steadily (v = gt), and KE = ½mv², so KE rises with the square of time: a curve getting steeper.",
      "form": "diagram",
      "through": [
        {
          "x": 0,
          "y": 0,
          "tolX": 0.1,
          "tolY": 1.5,
          "label": "Starts at zero"
        }
      ],
      "modelSmooth": true,
      "extended": true
    },
  ],
  // practice-bank:end
};
