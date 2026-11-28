import type { Topic } from "../../schema";

export const parallelCircuits: Topic = {
  id: "parallel-circuits",
  title: "Parallel circuits",
  summary: "When one light in your house blows, the others stay on. Currents, resistance and (Extended) calculations for parallel circuits, and why house lights are wired in parallel.",
  minutes: 18,
  screens: [
    {
      type: "hook",
      messages: ["The kitchen light blows, but the lights in every other room stay on, as bright as before."],
      question: {
        kind: "mcq",
        id: "parallel-circuits.house",
        question: "How are the house lights connected?",
        options: [
          { text: "In parallel: each light has its own path to the supply", correct: true, feedback: "Yes. A break in one branch doesn't affect the others." },
          { text: "In series", feedback: "In series one failure would put them all out." },
          { text: "Each to its own power station", feedback: "They share the supply, in parallel." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "In a **parallel circuit** the current splits into separate **branches** and joins up again. Each branch is connected directly across the supply.",
        "**The current from the source is larger than the current in each branch.** For two identical lamps in parallel, each gets the full supply p.d. and its own current, so the supply provides twice as much current as for one lamp.",
      ],
    },
    {
      type: "visual",
      visual: "series-parallel",
      caption: "Switch to Parallel. Compare the currents, then break the second lamp.",
    },
    {
      type: "chat",
      messages: [
        "**Combined resistance:** two resistors in parallel have a combined resistance **less than either resistor on its own**, because the current has two paths instead of one.",
        "**Advantages of connecting lamps in parallel in a lighting circuit:**\n- each lamp gets the full mains p.d., so it is fully bright\n- each lamp can be switched on and off separately\n- if one lamp fails, the others stay on.",
      ],
    },
    {
      type: "name-it",
      intro: "**Extended:** three rules for calculations.",
      term: "Junctions, branches and parallel resistance",
      statement: "Extended: (a) the sum of the currents entering a junction equals the sum of the currents leaving it, because charge is conserved (it can't pile up or vanish). (b) The p.d. across each branch of a parallel arrangement is the same. (c) For two resistors in parallel, 1/R = 1/R₁ + 1/R₂.",
      formula: "\\frac{1}{R} = \\frac{1}{R_1} + \\frac{1}{R_2}",
    },
    {
      type: "worked",
      problem: "**Extended:** a 6.0 Ω and a 3.0 Ω resistor are connected in parallel to a 6.0 V supply. Calculate the current in each resistor, the total current, and the combined resistance.",
      steps: ["Each has the full 6.0 V across it.", "I₁ = 6.0 ÷ 6.0 = 1.0 A; I₂ = 6.0 ÷ 3.0 = 2.0 A.", "Total current = 1.0 + 2.0 = 3.0 A.", "1/R = 1/6.0 + 1/3.0 = 0.5, so R = 2.0 Ω (check: 6.0 ÷ 3.0 A = 2.0 Ω)."],
      answer: "1.0 A, 2.0 A; 3.0 A; 2.0 Ω",
    },
    {
      type: "trap",
      messages: ["**Extended:** a student calculates the combined resistance of 4 Ω and 4 Ω in parallel as 1/4 + 1/4 = 0.5 Ω."],
      question: {
        kind: "mcq",
        id: "parallel-circuits.trap-flip",
        question: "What is the combined resistance?",
        options: [
          { text: "2 Ω", correct: true, feedback: "Yes. 1/R = 0.5, so R = 1 ÷ 0.5 = 2 Ω. Remember to flip at the end." },
          { text: "0.5 Ω", feedback: "That's 1/R; take the reciprocal." },
          { text: "8 Ω", feedback: "That's series." },
          { text: "4 Ω", feedback: "In parallel it's less than either resistor." },
        ],
      },
    },
    {
      type: "explain-it",
      id: "parallel-circuits.teach",
      prompt: "Teach it: explain why connecting a second resistor in parallel with the first increases the current from the supply.",
      modelAnswer:
        "The second resistor is a new path for the current, with the full supply p.d. across it, so it takes its own current while the first resistor's current stays the same. The current from the supply is the sum of the branch currents, so it increases. This means the combined resistance of the two in parallel is less than either one on its own.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "mcq",
          kind: "mcq",
          id: "parallel-circuits.exam-junction",
          question: "**Extended:** 0.8 A enters a junction. One branch leaving it carries 0.3 A. What is the current in the other branch?",
          options: [
            { text: "0.5 A", correct: true, feedback: "Yes. Current in = current out." },
            { text: "1.1 A", feedback: "The currents out add up to the current in." },
            { text: "0.3 A", feedback: "Only if the branches were identical." },
            { text: "0.8 A", feedback: "The 0.8 A is shared between the branches." },
          ],
        },
        {
          format: "structured",
          kind: "written",
          id: "parallel-circuits.exam-advantages",
          question: "State two advantages of connecting lamps in parallel in a house lighting circuit. [2]",
          modelAnswer: "Each lamp can be switched on and off independently.\nIf one lamp fails the others still work (and each gets the full supply p.d.).",
        },
        {
          format: "structured",
          kind: "written",
          id: "parallel-circuits.exam-calc",
          question: "**Extended:** calculate the combined resistance of a 12 Ω and a 4.0 Ω resistor in parallel. [2]",
          modelAnswer: "1/R = 1/12 + 1/4.0 = 0.333.\nR = 3.0 Ω.",
        },
      ],
    },
    {
      type: "cheatsheet",
      formulas: [{ tex: "\\frac{1}{R} = \\frac{1}{R_1} + \\frac{1}{R_2}", note: "Extended: two resistors in parallel." }],
      points: [
        "Parallel: current from the source > current in each branch.",
        "Combined resistance in parallel < either resistor.",
        "Lamps in parallel: full p.d. each, separate switching, others stay on if one fails.",
        "Extended: current in = current out at a junction (charge is conserved); same p.d. across each branch.",
      ],
      mistakes: ["After adding 1/R₁ + 1/R₂, take the reciprocal.", "Branches in parallel have the same p.d., not the same current (unless identical)."],
      examTips: ["Check: the parallel answer must be smaller than the smallest resistor."],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "parallel-circuits.p-branch-current",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "In a parallel circuit, how does the current from the source compare with the current in each branch?",
      "options": [
        {
          "text": "It is smaller",
          "feedback": "The branch currents add up to it."
        },
        {
          "text": "It is larger than the current in each branch",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "It is the same",
          "feedback": "It's the sum of the branch currents."
        },
        {
          "text": "It is zero",
          "feedback": "Current flows from the source."
        }
      ]
    },
    {
      "id": "parallel-circuits.p-r-less",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "Two resistors are connected in parallel. How does their combined resistance compare with each resistor on its own?",
      "options": [
        {
          "text": "It is less than either",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "It is more than either",
          "feedback": "That's series."
        },
        {
          "text": "It is the sum",
          "feedback": "That's series."
        },
        {
          "text": "It is equal to the larger one",
          "feedback": "It's less than either."
        }
      ]
    },
    {
      "id": "parallel-circuits.p-house",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "Why are house lights connected in parallel?",
      "options": [
        {
          "text": "So one switch controls all of them",
          "feedback": "That's not the reason."
        },
        {
          "text": "So less current flows from the supply",
          "feedback": "More current flows in parallel."
        },
        {
          "text": "So they share the voltage",
          "feedback": "In parallel each gets the full voltage."
        },
        {
          "text": "Each can be switched on and off independently",
          "correct": true,
          "feedback": "Yes."
        }
      ]
    },
    {
      "id": "parallel-circuits.p-one-fails",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "In a parallel circuit of three lamps, one lamp fails. What happens to the others?",
      "options": [
        {
          "text": "They get much brighter",
          "feedback": "Their brightness doesn't change."
        },
        {
          "text": "They all go out",
          "feedback": "That's series."
        },
        {
          "text": "They get dimmer",
          "feedback": "Each still gets the full p.d."
        },
        {
          "text": "They stay lit at the same brightness",
          "correct": true,
          "feedback": "Yes."
        }
      ]
    },
    {
      "id": "parallel-circuits.p-short-advantages",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "State two advantages of connecting lamps in parallel in a lighting circuit.",
      "modelAnswer": "Each lamp can be switched on and off independently.\nIf one lamp fails the others stay on (each gets the full p.d.).",
      "form": "short"
    },
    {
      "id": "parallel-circuits.p-desc-compare",
      "kind": "written",
      "marks": 3,
      "level": "easy",
      "question": "Compare what happens to two identical lamps connected (a) in series and (b) in parallel to the same battery.",
      "modelAnswer": "In series the lamps share the p.d., so each is dimmer; one breaking turns both off.\nIn parallel each lamp gets the full p.d., so each is brighter.\nIn parallel one breaking leaves the other on.",
      "form": "descriptive"
    },
    {
      "id": "parallel-circuits.p-x-junction",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "How should a student check that the currents in two branches add up to the current from the supply?",
      "options": [
        {
          "text": "Measure the resistance of each lamp",
          "feedback": "Measure the currents directly."
        },
        {
          "text": "Use one voltmeter across the supply",
          "feedback": "That measures p.d., not current."
        },
        {
          "text": "Put ammeters in each branch and in the main circuit, and compare the readings",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "Count the lamps",
          "feedback": "Measure the currents."
        }
      ],
      "form": "practical"
    },
    {
      "id": "parallel-circuits.p-x-branches",
      "kind": "numeric",
      "marks": 2,
      "level": "easy",
      "question": "In a parallel circuit, the branch currents are 0.25 A and 0.40 A. What does the ammeter in the main circuit read?",
      "answer": 0.65,
      "tolerance": 0.005,
      "explanation": "The supply current is the sum of the branch currents: 0.25 + 0.40 = 0.65 A.",
      "form": "practical",
      "unit": "A"
    },
    {
      "id": "parallel-circuits.p-d-par",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "In the circuit shown, the lamps are identical and A2 reads 0.20 A. What does A1 read?",
      "options": [
        {
          "text": "0.40 A",
          "correct": true,
          "feedback": "Yes. Two identical branches of 0.20 A each."
        },
        {
          "text": "0.10 A",
          "feedback": "The supply current is bigger, not smaller."
        },
        {
          "text": "0.20 A",
          "feedback": "A1 measures the total from the cell."
        },
        {
          "text": "0.80 A",
          "feedback": "0.20 + 0.20 = 0.40 A."
        }
      ],
      "figure": {
        "alt": "A parallel circuit: a cell and a main ammeter A1, with two lamps in separate branches; ammeter A2 is in the branch with lamp L1, and lamp L2 is in the other branch.",
        "panels": [
          {
            "type": "scene",
            "w": 260,
            "h": 213,
            "items": [
              {
                "line": [
                  25,
                  45,
                  77.0,
                  45
                ]
              },
              {
                "line": [
                  113.0,
                  45,
                  147.0,
                  45
                ]
              },
              {
                "line": [
                  183.0,
                  45,
                  235,
                  45
                ]
              },
              {
                "line": [
                  77.0,
                  45,
                  86.0,
                  45
                ]
              },
              {
                "line": [
                  104.0,
                  45,
                  113.0,
                  45
                ]
              },
              {
                "circle": [
                  95.0,
                  45,
                  9
                ]
              },
              {
                "line": [
                  88.6,
                  38.6,
                  101.4,
                  51.4
                ]
              },
              {
                "line": [
                  88.6,
                  51.4,
                  101.4,
                  38.6
                ]
              },
              {
                "text": "L1",
                "at": [
                  95.0,
                  73
                ],
                "anchor": "middle",
                "small": true
              },
              {
                "line": [
                  147.0,
                  45,
                  155.0,
                  45
                ]
              },
              {
                "line": [
                  175.0,
                  45,
                  183.0,
                  45
                ]
              },
              {
                "circle": [
                  165.0,
                  45,
                  10
                ]
              },
              {
                "text": "A",
                "at": [
                  165.0,
                  50
                ],
                "anchor": "middle",
                "small": true
              },
              {
                "text": "A2",
                "at": [
                  165.0,
                  73
                ],
                "anchor": "middle",
                "small": true
              },
              {
                "line": [
                  25,
                  93,
                  112.0,
                  93
                ]
              },
              {
                "line": [
                  148.0,
                  93,
                  235,
                  93
                ]
              },
              {
                "line": [
                  112.0,
                  93,
                  121.0,
                  93
                ]
              },
              {
                "line": [
                  139.0,
                  93,
                  148.0,
                  93
                ]
              },
              {
                "circle": [
                  130.0,
                  93,
                  9
                ]
              },
              {
                "line": [
                  123.6,
                  86.6,
                  136.4,
                  99.4
                ]
              },
              {
                "line": [
                  123.6,
                  99.4,
                  136.4,
                  86.6
                ]
              },
              {
                "text": "L2",
                "at": [
                  130.0,
                  121
                ],
                "anchor": "middle",
                "small": true
              },
              {
                "line": [
                  25,
                  183,
                  112.0,
                  183
                ]
              },
              {
                "line": [
                  148.0,
                  183,
                  235,
                  183
                ]
              },
              {
                "line": [
                  112.0,
                  183,
                  126.0,
                  183
                ]
              },
              {
                "line": [
                  134.0,
                  183,
                  148.0,
                  183
                ]
              },
              {
                "line": [
                  126.0,
                  169,
                  126.0,
                  197
                ]
              },
              {
                "line": [
                  134.0,
                  176,
                  134.0,
                  190
                ]
              },
              {
                "line": [
                  135.0,
                  176,
                  135.0,
                  190
                ]
              },
              {
                "line": [
                  133.0,
                  176,
                  133.0,
                  190
                ]
              },
              {
                "line": [
                  25,
                  93,
                  25,
                  120.0
                ]
              },
              {
                "line": [
                  25,
                  156.0,
                  25,
                  183
                ]
              },
              {
                "line": [
                  25,
                  120.0,
                  25,
                  128.0
                ]
              },
              {
                "line": [
                  25,
                  148.0,
                  25,
                  156.0
                ]
              },
              {
                "circle": [
                  25,
                  138.0,
                  10
                ]
              },
              {
                "text": "A",
                "at": [
                  25,
                  143.0
                ],
                "anchor": "middle",
                "small": true
              },
              {
                "text": "A1",
                "at": [
                  45,
                  142.0
                ],
                "anchor": "start",
                "small": true
              },
              {
                "line": [
                  25,
                  45,
                  25,
                  93
                ]
              },
              {
                "line": [
                  235,
                  45,
                  235,
                  183
                ]
              },
              {
                "circle": [
                  25,
                  93,
                  2.5
                ],
                "fill": "solid"
              },
              {
                "circle": [
                  235,
                  93,
                  2.5
                ],
                "fill": "solid"
              }
            ]
          }
        ]
      },
      "form": "diagram"
    },
    {
      "id": "parallel-circuits.p-st-lamps",
      "kind": "case",
      "marks": 4,
      "level": "easy",
      "passage": "Two identical lamps are connected in parallel to a 6.0 V battery. Each lamp takes a current of 0.50 A.",
      "parts": [
        {
          "kind": "written",
          "id": "parallel-circuits.p-st-lamps-1",
          "question": "State the p.d. across each lamp.",
          "modelAnswer": "6.0 V.",
          "marks": 1
        },
        {
          "kind": "written",
          "id": "parallel-circuits.p-st-lamps-2",
          "question": "Calculate the current from the battery.",
          "modelAnswer": "0.50 + 0.50 = 1.0 A.",
          "marks": 1,
          "calc": {
            "answers": [
              {
                "label": "Current from the battery",
                "value": 1.0,
                "unit": "A"
              }
            ]
          }
        },
        {
          "kind": "written",
          "id": "parallel-circuits.p-st-lamps-3",
          "question": "One lamp is removed. State what happens to the brightness of the other lamp.",
          "modelAnswer": "It stays the same.",
          "marks": 1
        },
        {
          "kind": "mcq",
          "id": "parallel-circuits.p-st-lamps-4",
          "question": "How does the combined resistance of the two lamps compare with one lamp?",
          "options": [
            {
              "text": "It is less",
              "correct": true,
              "feedback": "Yes. Half, for identical lamps."
            },
            {
              "text": "It is double",
              "feedback": "That's series."
            },
            {
              "text": "It is more",
              "feedback": "Parallel resistance is less."
            },
            {
              "text": "It is the same",
              "feedback": "It's less."
            }
          ]
        }
      ],
      "form": "structured"
    },
    {
      "id": "parallel-circuits.p-same-pd",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "**Extended:** a 6.0 V battery is connected to three lamps in parallel. What is the p.d. across each lamp?",
      "options": [
        {
          "text": "3.0 V",
          "feedback": "Each branch gets 6.0 V."
        },
        {
          "text": "18 V",
          "feedback": "The p.d. doesn't add in parallel."
        },
        {
          "text": "2.0 V",
          "feedback": "That's series sharing."
        },
        {
          "text": "6.0 V",
          "correct": true,
          "feedback": "Yes. Each branch has the full p.d."
        }
      ],
      "extended": true
    },
    {
      "id": "parallel-circuits.p-junction",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "**Extended:** 1.2 A enters a junction and splits into two branches. One branch carries 0.5 A. What is the current in the other?",
      "options": [
        {
          "text": "1.7 A",
          "feedback": "Subtract, don't add."
        },
        {
          "text": "0.7 A",
          "correct": true,
          "feedback": "Yes. Current in = current out."
        },
        {
          "text": "1.2 A",
          "feedback": "It's shared."
        },
        {
          "text": "0.5 A",
          "feedback": "Only if the branches were identical."
        }
      ],
      "extended": true
    },
    {
      "id": "parallel-circuits.p-two-equal",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "**Extended:** two 10 Ω resistors are connected in parallel. What is their combined resistance?",
      "options": [
        {
          "text": "10 Ω",
          "feedback": "In parallel it's less."
        },
        {
          "text": "5 Ω",
          "correct": true,
          "feedback": "Yes. Half, for two equal resistors."
        },
        {
          "text": "0.2 Ω",
          "feedback": "That's 1/R; flip it."
        },
        {
          "text": "20 Ω",
          "feedback": "That's series."
        }
      ],
      "extended": true
    },
    {
      "id": "parallel-circuits.p-add-branch",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "A third lamp is added in parallel with two others on the same battery. What happens to the current from the battery?",
      "options": [
        {
          "text": "It decreases",
          "feedback": "Adding a parallel path lowers the total resistance."
        },
        {
          "text": "It becomes zero",
          "feedback": "It increases."
        },
        {
          "text": "It increases",
          "correct": true,
          "feedback": "Yes. A new path takes its own current."
        },
        {
          "text": "It stays the same",
          "feedback": "The new branch takes extra current."
        }
      ]
    },
    {
      "id": "parallel-circuits.p-conservation",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "**Extended:** why is the current into a junction equal to the current out?",
      "options": [
        {
          "text": "Current is used up in the junction",
          "feedback": "Current isn't used up."
        },
        {
          "text": "Energy is conserved",
          "feedback": "This is about charge."
        },
        {
          "text": "Charge is conserved: it can't build up or disappear at the junction",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "Wires have no resistance",
          "feedback": "It's about conservation of charge."
        }
      ],
      "extended": true
    },
    {
      "id": "parallel-circuits.p-def-junction",
      "kind": "written",
      "marks": 1,
      "level": "average",
      "question": "**Extended:** state the rule for the currents at a junction.",
      "modelAnswer": "The sum of the currents entering a junction equals the sum of the currents leaving it.",
      "form": "definition",
      "extended": true
    },
    {
      "id": "parallel-circuits.p-short-why-less",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "Explain why connecting two resistors in parallel gives a smaller resistance than either one alone.",
      "modelAnswer": "There are two paths for the current instead of one.\nSo a larger total current flows for the same p.d., which means the combined resistance is smaller.",
      "form": "short"
    },
    {
      "id": "parallel-circuits.p-calc-par-r",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "**Extended:** calculate the combined resistance of a 6.0 Ω and a 3.0 Ω resistor connected in parallel.",
      "modelAnswer": "1/R = 1/6.0 + 1/3.0 = 0.50.\nR = 2.0 Ω.",
      "form": "calculation",
      "extended": true,
      "calc": {
        "answers": [
          {
            "label": "Combined resistance",
            "value": 2.0,
            "unit": "Ω"
          }
        ],
        "method": [
          {
            "text": "Uses 1/R = 1/6.0 + 1/3.0 = 0.50",
            "eq": "parallelr",
            "value": 0.5
          }
        ]
      }
    },
    {
      "id": "parallel-circuits.p-calc-branch",
      "kind": "written",
      "marks": 3,
      "level": "average",
      "question": "**Extended:** a 12 V supply is connected to a 6.0 Ω and a 12 Ω resistor in parallel. Calculate the current in each resistor and the current from the supply.",
      "modelAnswer": "I in 6.0 Ω = 12 ÷ 6.0 = 2.0 A.\nI in 12 Ω = 12 ÷ 12 = 1.0 A.\nSupply current = 2.0 + 1.0 = 3.0 A.",
      "form": "calculation",
      "extended": true,
      "calc": {
        "answers": [
          {
            "label": "Current in 6.0 Ω",
            "value": 2.0,
            "unit": "A"
          },
          {
            "label": "Current in 12 Ω",
            "value": 1.0,
            "unit": "A"
          },
          {
            "label": "Current from the supply",
            "value": 3.0,
            "unit": "A",
            "ecf": "a1 + a2"
          }
        ]
      }
    },
    {
      "id": "parallel-circuits.p-desc-house",
      "kind": "written",
      "marks": 3,
      "level": "average",
      "question": "Explain why the lights in a house are connected in parallel rather than in series.",
      "modelAnswer": "In parallel each light gets the full mains p.d., so it works at its normal brightness.\nEach light can be switched on and off independently.\nIf one light fails, the others still work.",
      "form": "descriptive"
    },
    {
      "id": "parallel-circuits.p-x-par-pd",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "**Extended:** a student measures the p.d. across each of two branches in parallel. What should she find?",
      "options": [
        {
          "text": "The bigger resistor has the smaller p.d.",
          "feedback": "In parallel they're equal."
        },
        {
          "text": "Zero across each",
          "feedback": "Each has the supply p.d."
        },
        {
          "text": "The same p.d. across each branch",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "The p.d.s add up to the supply",
          "feedback": "That's series."
        }
      ],
      "extended": true,
      "form": "practical"
    },
    {
      "id": "parallel-circuits.p-d-par-r",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "**Extended:** in the circuit shown, what does the ammeter read?",
      "options": [
        {
          "text": "3.0 A",
          "correct": true,
          "feedback": "Yes. 2.0 A + 1.0 A."
        },
        {
          "text": "1.0 A",
          "feedback": "That's only the 12 Ω branch."
        },
        {
          "text": "0.67 A",
          "feedback": "That uses the series total, 18 Ω."
        },
        {
          "text": "2.0 A",
          "feedback": "That's only the 6.0 Ω branch."
        }
      ],
      "figure": {
        "alt": "A 12 V supply connected to a 6.0 Ω resistor and a 12 Ω resistor in parallel, with an ammeter in the main circuit.",
        "panels": [
          {
            "type": "scene",
            "w": 260,
            "h": 213,
            "items": [
              {
                "line": [
                  25,
                  45,
                  112.0,
                  45
                ]
              },
              {
                "line": [
                  148.0,
                  45,
                  235,
                  45
                ]
              },
              {
                "line": [
                  112.0,
                  45,
                  118.0,
                  45
                ]
              },
              {
                "line": [
                  142.0,
                  45,
                  148.0,
                  45
                ]
              },
              {
                "poly": [
                  [
                    118.0,
                    40
                  ],
                  [
                    142.0,
                    40
                  ],
                  [
                    142.0,
                    50
                  ],
                  [
                    118.0,
                    50
                  ]
                ],
                "closed": true
              },
              {
                "text": "6.0 Ω",
                "at": [
                  130.0,
                  73
                ],
                "anchor": "middle",
                "small": true
              },
              {
                "line": [
                  25,
                  93,
                  112.0,
                  93
                ]
              },
              {
                "line": [
                  148.0,
                  93,
                  235,
                  93
                ]
              },
              {
                "line": [
                  112.0,
                  93,
                  118.0,
                  93
                ]
              },
              {
                "line": [
                  142.0,
                  93,
                  148.0,
                  93
                ]
              },
              {
                "poly": [
                  [
                    118.0,
                    88
                  ],
                  [
                    142.0,
                    88
                  ],
                  [
                    142.0,
                    98
                  ],
                  [
                    118.0,
                    98
                  ]
                ],
                "closed": true
              },
              {
                "text": "12 Ω",
                "at": [
                  130.0,
                  121
                ],
                "anchor": "middle",
                "small": true
              },
              {
                "line": [
                  25,
                  183,
                  112.0,
                  183
                ]
              },
              {
                "line": [
                  148.0,
                  183,
                  235,
                  183
                ]
              },
              {
                "line": [
                  112.0,
                  183,
                  120.0,
                  183
                ]
              },
              {
                "line": [
                  140.0,
                  183,
                  148.0,
                  183
                ]
              },
              {
                "line": [
                  120.0,
                  169,
                  120.0,
                  197
                ]
              },
              {
                "line": [
                  126.0,
                  176,
                  126.0,
                  190
                ]
              },
              {
                "line": [
                  127.0,
                  176,
                  127.0,
                  190
                ]
              },
              {
                "line": [
                  127.0,
                  183,
                  133.0,
                  183
                ],
                "dashed": true
              },
              {
                "line": [
                  134.0,
                  169,
                  134.0,
                  197
                ]
              },
              {
                "line": [
                  140.0,
                  176,
                  140.0,
                  190
                ]
              },
              {
                "line": [
                  141.0,
                  176,
                  141.0,
                  190
                ]
              },
              {
                "text": "12 V",
                "at": [
                  130.0,
                  211
                ],
                "anchor": "middle",
                "small": true
              },
              {
                "line": [
                  25,
                  93,
                  25,
                  120.0
                ]
              },
              {
                "line": [
                  25,
                  156.0,
                  25,
                  183
                ]
              },
              {
                "line": [
                  25,
                  120.0,
                  25,
                  128.0
                ]
              },
              {
                "line": [
                  25,
                  148.0,
                  25,
                  156.0
                ]
              },
              {
                "circle": [
                  25,
                  138.0,
                  10
                ]
              },
              {
                "text": "A",
                "at": [
                  25,
                  143.0
                ],
                "anchor": "middle",
                "small": true
              },
              {
                "text": "A",
                "at": [
                  45,
                  142.0
                ],
                "anchor": "start",
                "small": true
              },
              {
                "line": [
                  25,
                  45,
                  25,
                  93
                ]
              },
              {
                "line": [
                  235,
                  45,
                  235,
                  183
                ]
              },
              {
                "circle": [
                  25,
                  93,
                  2.5
                ],
                "fill": "solid"
              },
              {
                "circle": [
                  235,
                  93,
                  2.5
                ],
                "fill": "solid"
              }
            ]
          }
        ]
      },
      "extended": true,
      "form": "diagram"
    },
    {
      "id": "parallel-circuits.p-st-par-calc",
      "kind": "case",
      "marks": 6,
      "level": "average",
      "passage": "**Extended:** a 6.0 V battery is connected to a 3.0 Ω and a 6.0 Ω resistor in parallel.",
      "parts": [
        {
          "kind": "written",
          "id": "parallel-circuits.p-st-par-calc-1",
          "question": "State the p.d. across the 3.0 Ω resistor.",
          "modelAnswer": "6.0 V.",
          "marks": 1
        },
        {
          "kind": "written",
          "id": "parallel-circuits.p-st-par-calc-2",
          "question": "Calculate the current in each resistor.",
          "modelAnswer": "3.0 Ω: 6.0 ÷ 3.0 = 2.0 A.\n6.0 Ω: 6.0 ÷ 6.0 = 1.0 A.",
          "marks": 2,
          "calc": {
            "answers": [
              {
                "label": "Current in 3.0 Ω",
                "value": 2.0,
                "unit": "A"
              },
              {
                "label": "Current in 6.0 Ω",
                "value": 1.0,
                "unit": "A"
              }
            ]
          }
        },
        {
          "kind": "written",
          "id": "parallel-circuits.p-st-par-calc-3",
          "question": "Calculate the current from the battery.",
          "modelAnswer": "2.0 + 1.0 = 3.0 A.",
          "marks": 1,
          "calc": {
            "answers": [
              {
                "label": "Current from the battery",
                "value": 3.0,
                "unit": "A",
                "ecf": "p2 + 1"
              }
            ]
          }
        },
        {
          "kind": "written",
          "id": "parallel-circuits.p-st-par-calc-4",
          "question": "Calculate the combined resistance.",
          "modelAnswer": "1/R = 1/3.0 + 1/6.0 = 0.50.\nR = 2.0 Ω.",
          "marks": 2,
          "calc": {
            "answers": [
              {
                "label": "Combined resistance",
                "value": 2.0,
                "unit": "Ω"
              }
            ],
            "method": [
              {
                "text": "Uses 1/R = 1/3.0 + 1/6.0 = 0.50",
                "eq": "parallelr",
                "value": 0.5
              }
            ]
          }
        }
      ],
      "form": "structured",
      "extended": true
    },
    {
      "id": "parallel-circuits.p-three-equal",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "**Extended:** three 12 Ω resistors are connected in parallel. What is their combined resistance?",
      "options": [
        {
          "text": "36 Ω",
          "feedback": "That's series."
        },
        {
          "text": "0.25 Ω",
          "feedback": "That's 1/R; flip it."
        },
        {
          "text": "4 Ω",
          "correct": true,
          "feedback": "Yes. 1/R = 3/12."
        },
        {
          "text": "12 Ω",
          "feedback": "In parallel it's less."
        }
      ],
      "extended": true
    },
    {
      "id": "parallel-circuits.p-big-small",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "**Extended:** a 100 Ω and a 1 Ω resistor are in parallel. What is the combined resistance closest to?",
      "options": [
        {
          "text": "About 100 Ω",
          "feedback": "It's less than 1 Ω."
        },
        {
          "text": "About 50 Ω",
          "feedback": "It's less than either."
        },
        {
          "text": "101 Ω",
          "feedback": "That's series."
        },
        {
          "text": "Just under 1 Ω",
          "correct": true,
          "feedback": "Yes. Always less than the smallest."
        }
      ],
      "extended": true
    },
    {
      "id": "parallel-circuits.p-branch-ratio",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "**Extended:** two resistors in parallel carry 0.6 A and 0.2 A. Which statement is correct?",
      "options": [
        {
          "text": "The resistor carrying 0.6 A has the larger resistance",
          "feedback": "Larger current means smaller resistance."
        },
        {
          "text": "They have equal resistance",
          "feedback": "Different currents, same p.d."
        },
        {
          "text": "The p.d. across the 0.6 A branch is three times bigger",
          "feedback": "The p.d. is the same."
        },
        {
          "text": "The resistor carrying 0.2 A has three times the resistance",
          "correct": true,
          "feedback": "Yes. Same p.d., so R is inversely proportional to I."
        }
      ],
      "extended": true
    },
    {
      "id": "parallel-circuits.p-mixed",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "**Extended:** two 4 Ω resistors in parallel are connected in series with a 3 Ω resistor. What is the total resistance?",
      "options": [
        {
          "text": "11 Ω",
          "feedback": "The parallel pair is 2 Ω."
        },
        {
          "text": "1.7 Ω",
          "feedback": "The 3 Ω is in series."
        },
        {
          "text": "7 Ω",
          "feedback": "The parallel pair is 2 Ω, not 4 Ω."
        },
        {
          "text": "5 Ω",
          "correct": true,
          "feedback": "Yes. 2 Ω + 3 Ω."
        }
      ],
      "extended": true
    },
    {
      "id": "parallel-circuits.p-switch-branch",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "Two lamps are in parallel with a cell; each branch has its own switch. One switch is opened. What happens to the current from the cell?",
      "options": [
        {
          "text": "It decreases",
          "correct": true,
          "feedback": "Yes. Only one branch now carries current."
        },
        {
          "text": "It stays the same",
          "feedback": "One branch's current has gone."
        },
        {
          "text": "It increases",
          "feedback": "One path is removed."
        },
        {
          "text": "It becomes zero",
          "feedback": "The other branch still works."
        }
      ]
    },
    {
      "id": "parallel-circuits.p-def-par-pd",
      "kind": "written",
      "marks": 1,
      "level": "difficult",
      "question": "**Extended:** state the rule for the p.d. across resistors connected in parallel.",
      "modelAnswer": "The p.d. across each branch is the same (equal to the p.d. across the whole arrangement).",
      "form": "definition",
      "extended": true
    },
    {
      "id": "parallel-circuits.p-short-junction-explain",
      "kind": "written",
      "marks": 2,
      "level": "difficult",
      "question": "**Extended:** explain why the sum of the currents into a junction equals the sum of the currents out.",
      "modelAnswer": "Current is a flow of charge, and charge is conserved.\nCharge can't build up at or vanish from the junction, so what flows in must flow out.",
      "form": "short",
      "extended": true
    },
    {
      "id": "parallel-circuits.p-calc-mixed",
      "kind": "written",
      "marks": 3,
      "level": "difficult",
      "question": "**Extended:** a 4.0 Ω resistor is connected in series with a parallel pair of 6.0 Ω and 3.0 Ω resistors, across a 12 V supply. Calculate the total resistance and the current from the supply.",
      "modelAnswer": "Parallel pair: 1/R = 1/6.0 + 1/3.0 = 0.50, so R = 2.0 Ω.\nTotal R = 4.0 + 2.0 = 6.0 Ω.\nI = 12 ÷ 6.0 = 2.0 A.",
      "form": "calculation",
      "extended": true,
      "calc": {
        "answers": [
          {
            "label": "Total resistance",
            "value": 6.0,
            "unit": "Ω"
          },
          {
            "label": "Current",
            "value": 2.0,
            "unit": "A",
            "ecf": "12 / a1"
          }
        ],
        "method": [
          {
            "text": "Parallel pair: 1/R = 1/6.0 + 1/3.0, so 2.0 Ω",
            "eq": "parallelr",
            "value": 2.0
          }
        ]
      }
    },
    {
      "id": "parallel-circuits.p-calc-branch-r",
      "kind": "written",
      "marks": 3,
      "level": "difficult",
      "question": "**Extended:** a 6.0 V battery supplies 1.5 A to two resistors in parallel. One of them is 6.0 Ω. Calculate the current in the other resistor and its resistance.",
      "modelAnswer": "Current in the 6.0 Ω resistor = 6.0 ÷ 6.0 = 1.0 A.\nCurrent in the other = 1.5 − 1.0 = 0.50 A.\nR = 6.0 ÷ 0.50 = 12 Ω.",
      "form": "calculation",
      "extended": true,
      "calc": {
        "answers": [
          {
            "label": "Current in the other resistor",
            "value": 0.5,
            "unit": "A"
          },
          {
            "label": "Resistance",
            "value": 12.0,
            "unit": "Ω",
            "ecf": "6 / a1"
          }
        ],
        "method": [
          {
            "text": "Current in the 6.0 Ω resistor = 6.0 ÷ 6.0 = 1.0 A",
            "sub": "6/6",
            "value": 1.0
          }
        ]
      }
    },
    {
      "id": "parallel-circuits.p-desc-par-rules",
      "kind": "written",
      "marks": 3,
      "level": "difficult",
      "question": "**Extended:** state the rules for current, p.d. and resistance in a parallel circuit with two resistors.",
      "modelAnswer": "Current: the supply current equals the sum of the branch currents.\nP.d.: the p.d. across each branch is the same.\nResistance: 1/R = 1/R₁ + 1/R₂, so the combined resistance is less than either.",
      "form": "descriptive",
      "extended": true
    },
    {
      "id": "parallel-circuits.p-x-par-r-num",
      "kind": "numeric",
      "marks": 2,
      "level": "difficult",
      "question": "**Extended:** calculate the combined resistance of a 47 Ω and a 22 Ω resistor in parallel, to 2 significant figures.",
      "answer": 15,
      "tolerance": 0.2,
      "explanation": "1/R = 1/47 + 1/22 = 0.0667, so R = 15 Ω.",
      "form": "practical",
      "unit": "Ω",
      "units": [
        "ohm",
        "ohms"
      ],
      "sigFigs": [
        2,
        2
      ],
      "extended": true
    },
    {
      "id": "parallel-circuits.p-prac-verify",
      "kind": "written",
      "marks": 3,
      "level": "difficult",
      "question": "**Extended:** plan an experiment to check that the combined resistance of two resistors in parallel obeys 1/R = 1/R₁ + 1/R₂.",
      "modelAnswer": "Measure each resistor's resistance separately using an ammeter and voltmeter (R = V ÷ I).\nConnect them in parallel and measure the total current and the p.d. across the pair to find the combined R.\nCompare with the value calculated from 1/R = 1/R₁ + 1/R₂ (repeat for different pairs).",
      "form": "practical",
      "extended": true
    },
    {
      "id": "parallel-circuits.p-d-par-a1",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "**Extended:** in the circuit shown, L1 and L2 are different lamps. A1 reads 0.50 A and A2 reads 0.20 A. What is the current in L2?",
      "options": [
        {
          "text": "0.20 A",
          "feedback": "The lamps are different."
        },
        {
          "text": "0.50 A",
          "feedback": "That's the total."
        },
        {
          "text": "0.30 A",
          "correct": true,
          "feedback": "Yes. 0.50 − 0.20."
        },
        {
          "text": "0.70 A",
          "feedback": "Subtract, don't add."
        }
      ],
      "figure": {
        "alt": "A parallel circuit: a cell and a main ammeter A1, with two lamps in separate branches; ammeter A2 is in the branch with lamp L1, and lamp L2 is in the other branch.",
        "panels": [
          {
            "type": "scene",
            "w": 260,
            "h": 213,
            "items": [
              {
                "line": [
                  25,
                  45,
                  77.0,
                  45
                ]
              },
              {
                "line": [
                  113.0,
                  45,
                  147.0,
                  45
                ]
              },
              {
                "line": [
                  183.0,
                  45,
                  235,
                  45
                ]
              },
              {
                "line": [
                  77.0,
                  45,
                  86.0,
                  45
                ]
              },
              {
                "line": [
                  104.0,
                  45,
                  113.0,
                  45
                ]
              },
              {
                "circle": [
                  95.0,
                  45,
                  9
                ]
              },
              {
                "line": [
                  88.6,
                  38.6,
                  101.4,
                  51.4
                ]
              },
              {
                "line": [
                  88.6,
                  51.4,
                  101.4,
                  38.6
                ]
              },
              {
                "text": "L1",
                "at": [
                  95.0,
                  73
                ],
                "anchor": "middle",
                "small": true
              },
              {
                "line": [
                  147.0,
                  45,
                  155.0,
                  45
                ]
              },
              {
                "line": [
                  175.0,
                  45,
                  183.0,
                  45
                ]
              },
              {
                "circle": [
                  165.0,
                  45,
                  10
                ]
              },
              {
                "text": "A",
                "at": [
                  165.0,
                  50
                ],
                "anchor": "middle",
                "small": true
              },
              {
                "text": "A2",
                "at": [
                  165.0,
                  73
                ],
                "anchor": "middle",
                "small": true
              },
              {
                "line": [
                  25,
                  93,
                  112.0,
                  93
                ]
              },
              {
                "line": [
                  148.0,
                  93,
                  235,
                  93
                ]
              },
              {
                "line": [
                  112.0,
                  93,
                  121.0,
                  93
                ]
              },
              {
                "line": [
                  139.0,
                  93,
                  148.0,
                  93
                ]
              },
              {
                "circle": [
                  130.0,
                  93,
                  9
                ]
              },
              {
                "line": [
                  123.6,
                  86.6,
                  136.4,
                  99.4
                ]
              },
              {
                "line": [
                  123.6,
                  99.4,
                  136.4,
                  86.6
                ]
              },
              {
                "text": "L2",
                "at": [
                  130.0,
                  121
                ],
                "anchor": "middle",
                "small": true
              },
              {
                "line": [
                  25,
                  183,
                  112.0,
                  183
                ]
              },
              {
                "line": [
                  148.0,
                  183,
                  235,
                  183
                ]
              },
              {
                "line": [
                  112.0,
                  183,
                  126.0,
                  183
                ]
              },
              {
                "line": [
                  134.0,
                  183,
                  148.0,
                  183
                ]
              },
              {
                "line": [
                  126.0,
                  169,
                  126.0,
                  197
                ]
              },
              {
                "line": [
                  134.0,
                  176,
                  134.0,
                  190
                ]
              },
              {
                "line": [
                  135.0,
                  176,
                  135.0,
                  190
                ]
              },
              {
                "line": [
                  133.0,
                  176,
                  133.0,
                  190
                ]
              },
              {
                "line": [
                  25,
                  93,
                  25,
                  120.0
                ]
              },
              {
                "line": [
                  25,
                  156.0,
                  25,
                  183
                ]
              },
              {
                "line": [
                  25,
                  120.0,
                  25,
                  128.0
                ]
              },
              {
                "line": [
                  25,
                  148.0,
                  25,
                  156.0
                ]
              },
              {
                "circle": [
                  25,
                  138.0,
                  10
                ]
              },
              {
                "text": "A",
                "at": [
                  25,
                  143.0
                ],
                "anchor": "middle",
                "small": true
              },
              {
                "text": "A1",
                "at": [
                  45,
                  142.0
                ],
                "anchor": "start",
                "small": true
              },
              {
                "line": [
                  25,
                  45,
                  25,
                  93
                ]
              },
              {
                "line": [
                  235,
                  45,
                  235,
                  183
                ]
              },
              {
                "circle": [
                  25,
                  93,
                  2.5
                ],
                "fill": "solid"
              },
              {
                "circle": [
                  235,
                  93,
                  2.5
                ],
                "fill": "solid"
              }
            ]
          }
        ]
      },
      "extended": true,
      "form": "diagram"
    },
    {
      "id": "parallel-circuits.p-st-mixed",
      "kind": "case",
      "marks": 6,
      "level": "difficult",
      "passage": "**Extended:** a 12 V battery is connected to a 2.0 Ω resistor in series with a parallel pair of two 4.0 Ω resistors.",
      "parts": [
        {
          "kind": "written",
          "id": "parallel-circuits.p-st-mixed-1",
          "question": "Calculate the resistance of the parallel pair.",
          "modelAnswer": "2.0 Ω.",
          "marks": 1,
          "calc": {
            "answers": [
              {
                "label": "Resistance of the pair",
                "value": 2.0,
                "unit": "Ω"
              }
            ]
          }
        },
        {
          "kind": "written",
          "id": "parallel-circuits.p-st-mixed-2",
          "question": "Calculate the total resistance and the current from the battery.",
          "modelAnswer": "Total R = 2.0 + 2.0 = 4.0 Ω.\nI = 12 ÷ 4.0 = 3.0 A.",
          "marks": 2,
          "calc": {
            "answers": [
              {
                "label": "Total resistance",
                "value": 4.0,
                "unit": "Ω",
                "ecf": "p1 + 2"
              },
              {
                "label": "Current",
                "value": 3.0,
                "unit": "A",
                "ecf": "12 / a1"
              }
            ]
          }
        },
        {
          "kind": "written",
          "id": "parallel-circuits.p-st-mixed-3",
          "question": "Calculate the p.d. across the parallel pair and the current in each 4.0 Ω resistor.",
          "modelAnswer": "p.d. = 3.0 × 2.0 = 6.0 V.\nCurrent in each = 6.0 ÷ 4.0 = 1.5 A.",
          "marks": 2,
          "calc": {
            "answers": [
              {
                "label": "p.d. across the pair",
                "value": 6.0,
                "unit": "V",
                "ecf": "p2 * p1"
              },
              {
                "label": "Current in each 4.0 Ω",
                "value": 1.5,
                "unit": "A",
                "ecf": "a1 / 4"
              }
            ]
          }
        },
        {
          "kind": "mcq",
          "id": "parallel-circuits.p-st-mixed-4",
          "question": "Which rule shows that the currents in the two branches add to the battery current?",
          "options": [
            {
              "text": "P.d.s in series add up",
              "feedback": "That's about p.d."
            },
            {
              "text": "R = V ÷ I",
              "feedback": "That's resistance."
            },
            {
              "text": "P = IV",
              "feedback": "That's power."
            },
            {
              "text": "Current in = current out at a junction",
              "correct": true,
              "feedback": "Yes."
            }
          ]
        }
      ],
      "form": "structured",
      "extended": true
    },
  ],
  // practice-bank:end
};
