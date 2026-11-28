import type { Topic } from "../../schema";

export const induction: Topic = {
  id: "induction",
  title: "Electromagnetic induction",
  summary: "A bicycle dynamo lights the lamp only while the wheel turns. How moving a magnet and a wire makes an e.m.f., what makes it bigger, and (Extended) which way it pushes.",
  minutes: 16,
  screens: [
    {
      type: "hook",
      messages: ["A bicycle dynamo has a small magnet that spins inside a coil when the wheel turns. The lamp lights while you ride, and goes out when you stop."],
      question: {
        kind: "mcq",
        id: "induction.dynamo",
        question: "Why does the lamp go out when you stop?",
        options: [
          { text: "The magnet stops moving, so the field through the coil stops changing and no e.m.f. is induced", correct: true, feedback: "Yes. Induction needs movement or a changing field." },
          { text: "The magnet loses its magnetism", feedback: "The magnet keeps its magnetism; it just stops moving." },
          { text: "The coil runs out of electrons", feedback: "There are always free electrons; they need a changing field to push them." },
        ],
      },
    },
    {
      type: "name-it",
      term: "Electromagnetic induction",
      statement: "An e.m.f. is induced in a conductor when it moves across a magnetic field, or when the magnetic field linking it changes. If the conductor is part of a complete circuit, the e.m.f. drives a current.",
    },
    {
      type: "visual",
      visual: "induction-coil",
      caption: "Push the magnet in, hold it still, then pull it out. Then change the speed and the number of turns.",
    },
    {
      type: "chat",
      messages: [
        "**Experiment to demonstrate induction:** connect a coil to a sensitive centre-zero meter (galvanometer). Push a bar magnet into the coil: the needle flicks one way. Hold it still inside: the needle returns to zero. Pull it out: the needle flicks the other way. (Moving a straight wire up and down between the poles of a magnet works too.)",
        "The induced e.m.f. is **bigger** when:\n- the magnet (or wire) moves **faster**\n- the magnet is **stronger**\n- the coil has **more turns**.\nReversing the movement, or using the other pole, **reverses** the e.m.f.",
      ],
    },
    {
      type: "name-it",
      intro: "**Extended:** which way does the induced current flow?",
      term: "Opposing the change",
      statement: "Extended: the direction of an induced e.m.f. (and current) always opposes the change causing it. Push a N pole into a coil and the coil's near end becomes a N pole, repelling the magnet; pull it out and the near end becomes a S pole, attracting it back. You have to do work to move the magnet: that work becomes electrical energy.",
    },
    {
      type: "chat",
      messages: [
        "**Extended: directions for a straight wire.** For a wire moving across a field, the induced current, the field and the motion are all at right angles. Fleming's **right-hand** rule gives the relative directions: **thuMb = Motion** of the wire, **First finger = Field** (N to S), **seCond finger = induced Current**.",
      ],
    },
    {
      type: "trap",
      messages: ["A student holds a strong magnet perfectly still inside a coil connected to a meter. She expects a large reading because the magnet is strong."],
      question: {
        kind: "mcq",
        id: "induction.still",
        question: "What does the meter read?",
        options: [
          { text: "Zero, because the field through the coil isn't changing", correct: true, feedback: "Yes. A strong field alone doesn't induce an e.m.f.; it must change." },
          { text: "A large steady reading", feedback: "That's the trap: there's no change, so no e.m.f." },
          { text: "A small steady reading", feedback: "No change, no e.m.f." },
          { text: "A reading that keeps reversing", feedback: "Nothing is moving." },
        ],
      },
    },
    {
      type: "explain-it",
      id: "induction.teach",
      prompt: "Teach it: describe an experiment to demonstrate electromagnetic induction, and state three ways to increase the induced e.m.f.",
      modelAnswer:
        "Connect a coil of wire to a sensitive centre-zero meter. Push a bar magnet quickly into the coil: the needle deflects, showing an induced e.m.f. Hold the magnet still: the reading returns to zero. Pull the magnet out: the needle deflects the opposite way. The e.m.f. is bigger if the magnet moves faster, if a stronger magnet is used, or if the coil has more turns.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "mcq",
          kind: "mcq",
          id: "induction.exam-factor",
          question: "Which change does NOT increase the e.m.f. induced when a magnet is pushed into a coil?",
          options: [
            { text: "Using a coil of thicker wire with the same number of turns", correct: true, feedback: "Yes. The e.m.f. depends on speed, field strength and number of turns." },
            { text: "Moving the magnet faster", feedback: "That increases the e.m.f." },
            { text: "Using a stronger magnet", feedback: "That increases the e.m.f." },
            { text: "Using more turns", feedback: "That increases the e.m.f." },
          ],
        },
        {
          format: "structured",
          kind: "written",
          id: "induction.exam-lenz",
          question: "**Extended:** a N pole is pushed into a coil connected in a circuit. State the polarity of the end of the coil nearest the magnet and explain why. [2]",
          modelAnswer: "A north pole.\nThe induced current opposes the change causing it, so it repels the approaching N pole.",
        },
      ],
    },
    {
      type: "cheatsheet",
      definitions: [{ term: "Electromagnetic induction", meaning: "An e.m.f. induced in a conductor moving across a magnetic field or linked by a changing field." }],
      points: [
        "No relative movement (no change in field) → no e.m.f.",
        "Bigger e.m.f.: faster movement, stronger magnet, more turns.",
        "Reverse the movement or the pole → the e.m.f. reverses.",
        "Extended: the induced e.m.f. opposes the change causing it. Right-hand rule: thuMb Motion, First finger Field, seCond finger Current.",
      ],
      mistakes: ["A stationary magnet induces nothing.", "Use the right hand for induction (generators), the left hand for motors."],
      examTips: ["Describe the experiment with: coil, sensitive meter, magnet moved in, held still, pulled out."],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "induction.p-what",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "When is an e.m.f. induced in a wire?",
      "options": [
        {
          "text": "When the wire is held still next to a magnet",
          "feedback": "There must be movement or change."
        },
        {
          "text": "When the wire is heated",
          "feedback": "Induction needs a changing field."
        },
        {
          "text": "When the wire moves across a magnetic field (or the field through it changes)",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "Only when a battery is connected",
          "feedback": "Induction needs no battery."
        }
      ]
    },
    {
      "id": "induction.p-still",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "A magnet is held still inside a coil connected to a meter. What does the meter show?",
      "options": [
        {
          "text": "A reading that keeps reversing",
          "feedback": "Nothing is moving."
        },
        {
          "text": "A steady reading",
          "feedback": "Nothing is changing."
        },
        {
          "text": "Zero",
          "correct": true,
          "feedback": "Yes. No change, no e.m.f."
        },
        {
          "text": "A very large reading",
          "feedback": "No change, no e.m.f."
        }
      ]
    },
    {
      "id": "induction.p-bigger",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "Which change gives a bigger induced e.m.f. when a magnet is pushed into a coil?",
      "options": [
        {
          "text": "Using fewer turns",
          "feedback": "More turns give more e.m.f."
        },
        {
          "text": "Pushing the magnet in faster",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "Using a weaker magnet",
          "feedback": "A stronger magnet gives more."
        },
        {
          "text": "Pushing it in more slowly",
          "feedback": "Slower gives less."
        }
      ]
    },
    {
      "id": "induction.p-reverse",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "A magnet pushed into a coil makes a meter deflect to the right. What happens when it is pulled out?",
      "options": [
        {
          "text": "It deflects to the right again",
          "feedback": "Pulling out reverses it."
        },
        {
          "text": "The meter deflects to the left",
          "correct": true,
          "feedback": "Yes. The e.m.f. reverses."
        },
        {
          "text": "It deflects twice as far",
          "feedback": "It reverses."
        },
        {
          "text": "It doesn't move",
          "feedback": "There is movement, so an e.m.f."
        }
      ]
    },
    {
      "id": "induction.p-def-induction",
      "kind": "written",
      "marks": 1,
      "level": "easy",
      "question": "State what is meant by electromagnetic induction.",
      "modelAnswer": "Producing an e.m.f. in a conductor by moving it across a magnetic field (or by changing the field linking it).",
      "form": "definition"
    },
    {
      "id": "induction.p-short-factors",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "State two ways to increase the e.m.f. induced when a magnet is moved into a coil.",
      "modelAnswer": "Move the magnet faster.\nUse a stronger magnet (or more turns on the coil).",
      "form": "short"
    },
    {
      "id": "induction.p-desc-experiment",
      "kind": "written",
      "marks": 3,
      "level": "easy",
      "question": "Describe an experiment to demonstrate electromagnetic induction.",
      "modelAnswer": "Connect a coil of wire to a sensitive (centre-zero) meter.\nPush a bar magnet into the coil: the meter deflects; hold it still: no reading.\nPull the magnet out: the meter deflects the other way.",
      "form": "descriptive"
    },
    {
      "id": "induction.p-x-meter",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "Why is a centre-zero meter used to demonstrate induction?",
      "options": [
        {
          "text": "It can show the e.m.f. in both directions",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "It can't break",
          "feedback": "It shows both directions."
        },
        {
          "text": "It measures resistance",
          "feedback": "It shows the direction and size of the current."
        },
        {
          "text": "It measures large currents",
          "feedback": "Induced currents are small."
        }
      ],
      "form": "practical"
    },
    {
      "id": "induction.p-st-dynamo",
      "kind": "case",
      "marks": 4,
      "level": "easy",
      "passage": "A bicycle dynamo has a magnet that spins inside a coil when the wheel turns. The dynamo lights a lamp.",
      "parts": [
        {
          "kind": "written",
          "id": "induction.p-st-dynamo-1",
          "question": "Explain why the lamp lights only when the wheel is turning.",
          "modelAnswer": "The spinning magnet makes the field through the coil change, inducing an e.m.f.\nWhen the wheel stops, the field stops changing, so no e.m.f. is induced.",
          "marks": 2
        },
        {
          "kind": "written",
          "id": "induction.p-st-dynamo-2",
          "question": "State what happens to the brightness when the cyclist goes faster.",
          "modelAnswer": "It increases (bigger induced e.m.f.).",
          "marks": 1
        },
        {
          "kind": "mcq",
          "id": "induction.p-st-dynamo-3",
          "question": "Which change would also increase the e.m.f.?",
          "options": [
            {
              "text": "A thinner wire with the same turns",
              "feedback": "Turns, speed and field strength matter."
            },
            {
              "text": "A weaker magnet",
              "feedback": "That reduces it."
            },
            {
              "text": "More turns on the coil",
              "correct": true,
              "feedback": "Yes."
            },
            {
              "text": "A bigger lamp",
              "feedback": "That's the load, not the e.m.f."
            }
          ]
        }
      ],
      "form": "structured"
    },
    {
      "id": "induction.p-lenz",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "**Extended:** a N pole is pushed into a coil. What pole is induced at the end of the coil nearest the magnet?",
      "options": [
        {
          "text": "No pole",
          "feedback": "The induced current makes a field."
        },
        {
          "text": "It depends on the speed",
          "feedback": "It's always opposing the change."
        },
        {
          "text": "A N pole, opposing the movement",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "A S pole, attracting the magnet",
          "feedback": "That would help the movement, not oppose it."
        }
      ],
      "extended": true
    },
    {
      "id": "induction.p-lenz-out",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "**Extended:** a N pole is pulled out of a coil. What pole is induced at the end of the coil nearest the magnet?",
      "options": [
        {
          "text": "No pole",
          "feedback": "There is an induced field."
        },
        {
          "text": "A S pole, attracting the magnet back",
          "correct": true,
          "feedback": "Yes. It opposes the change."
        },
        {
          "text": "Both poles",
          "feedback": "One end is S."
        },
        {
          "text": "A N pole",
          "feedback": "That's when it's pushed in."
        }
      ],
      "extended": true
    },
    {
      "id": "induction.p-wire-cut",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "A straight wire is moved parallel to the magnetic field lines. What e.m.f. is induced?",
      "options": [
        {
          "text": "A small e.m.f.",
          "feedback": "Moving along the field induces nothing."
        },
        {
          "text": "A large e.m.f.",
          "feedback": "It must cut across the field."
        },
        {
          "text": "None, because it doesn't cut any field lines",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "An alternating e.m.f.",
          "feedback": "None."
        }
      ]
    },
    {
      "id": "induction.p-rh-rule",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "**Extended:** in Fleming's right-hand rule, what does the second finger show?",
      "options": [
        {
          "text": "The direction of the field",
          "feedback": "That's the first finger."
        },
        {
          "text": "The direction of the induced current",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "The direction of the force",
          "feedback": "That's the left-hand rule."
        },
        {
          "text": "The direction of motion",
          "feedback": "That's the thumb."
        }
      ],
      "extended": true
    },
    {
      "id": "induction.p-def-lenz",
      "kind": "written",
      "marks": 1,
      "level": "average",
      "question": "**Extended:** state the rule for the direction of an induced e.m.f.",
      "modelAnswer": "The induced e.m.f. (and current) is in a direction that opposes the change causing it.",
      "form": "definition",
      "extended": true
    },
    {
      "id": "induction.p-x-faster",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "A student investigates how the speed of a falling magnet through a coil affects the induced e.m.f. How can the speed be increased fairly?",
      "options": [
        {
          "text": "Drop the magnet from greater heights above the coil",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "Throw the magnet sideways",
          "feedback": "It must pass through the coil in the same way."
        },
        {
          "text": "Use a coil with more turns",
          "feedback": "That's another variable."
        },
        {
          "text": "Use a stronger magnet",
          "feedback": "That changes another variable."
        }
      ],
      "form": "practical"
    },
    {
      "id": "induction.p-prac-plan",
      "kind": "written",
      "marks": 3,
      "level": "average",
      "question": "Plan an experiment to investigate how the number of turns on a coil affects the e.m.f. induced when a magnet is pushed into it.",
      "modelAnswer": "Make coils with different numbers of turns, connected in turn to a sensitive meter (or data logger).\nDrop or push the same magnet into each coil in the same way (e.g. from the same height, through a tube).\nRecord the maximum reading for each, repeat and average; plot e.m.f. against number of turns.",
      "form": "practical"
    },
    {
      "id": "induction.p-work",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "**Extended:** why is it harder to push a magnet into a coil when the coil is connected to a lamp than when the coil's circuit is open?",
      "options": [
        {
          "text": "There is no difference",
          "feedback": "With a complete circuit, current flows and opposes."
        },
        {
          "text": "The lamp attracts the magnet",
          "feedback": "The induced field opposes it."
        },
        {
          "text": "The coil gets heavier",
          "feedback": "It's the opposing induced field."
        },
        {
          "text": "The induced current makes a field that opposes the motion, so work must be done",
          "correct": true,
          "feedback": "Yes. That work becomes electrical energy."
        }
      ],
      "extended": true
    },
    {
      "id": "induction.p-drop",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "**Extended:** a magnet falls through a long vertical copper tube connected in a circuit. Why does it fall more slowly than through a plastic tube?",
      "options": [
        {
          "text": "The plastic tube is shorter",
          "feedback": "It's induction."
        },
        {
          "text": "Currents induced in the copper make a field that opposes its motion",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "Copper attracts magnets",
          "feedback": "Copper isn't magnetic."
        },
        {
          "text": "Air resistance is bigger in copper",
          "feedback": "It's induction."
        }
      ],
      "extended": true
    },
    {
      "id": "induction.p-rh-apply",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "**Extended:** a wire moves upwards through a field pointing to the right (into the page is away from you). Using the right-hand rule, which way is the induced current?",
      "options": [
        {
          "text": "Into the page",
          "correct": true,
          "feedback": "Yes. Thumb up (motion), first finger right (field): second finger into the page."
        },
        {
          "text": "Out of the page",
          "feedback": "Check: thumb up, first finger right, second finger into the page."
        },
        {
          "text": "To the left",
          "feedback": "The current is at 90° to both."
        },
        {
          "text": "Downwards",
          "feedback": "The current is at 90° to the motion."
        }
      ],
      "extended": true
    },
    {
      "id": "induction.p-rate",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "A magnet is pushed into a coil slowly and then quickly, through the same distance. Which statement is correct?",
      "options": [
        {
          "text": "The slow push gives a larger e.m.f.",
          "feedback": "Faster change, bigger e.m.f."
        },
        {
          "text": "The quick push gives a larger e.m.f. for a shorter time",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "Both give the same e.m.f.",
          "feedback": "The rate of change matters."
        },
        {
          "text": "The quick push gives no e.m.f.",
          "feedback": "It gives a bigger one."
        }
      ]
    },
    {
      "id": "induction.p-def-rh",
      "kind": "written",
      "marks": 1,
      "level": "difficult",
      "question": "**Extended:** in Fleming's right-hand rule, state what the thumb, first finger and second finger represent.",
      "modelAnswer": "Thumb: motion; first finger: field; second finger: induced current.",
      "form": "definition",
      "extended": true
    },
    {
      "id": "induction.p-short-oppose",
      "kind": "written",
      "marks": 2,
      "level": "difficult",
      "question": "**Extended:** explain, using energy, why the induced current must oppose the change causing it.",
      "modelAnswer": "If it helped the change, the magnet would speed up by itself and energy would be created from nothing.\nBecause it opposes, work must be done to move the magnet, and this work is transferred to electrical energy.",
      "form": "short",
      "extended": true
    },
    {
      "id": "induction.p-x-plot-emf",
      "kind": "plot",
      "marks": 4,
      "level": "difficult",
      "question": "A student drops a magnet through coils with different numbers of turns N and records the peak induced e.m.f. E. Choose suitable scales, plot E against N, draw the line of best fit and find its gradient.",
      "points": [
        [
          50,
          0.21
        ],
        [
          100,
          0.39
        ],
        [
          150,
          0.62
        ],
        [
          200,
          0.8
        ],
        [
          250,
          1.01
        ],
        [
          300,
          1.19
        ]
      ],
      "x": {
        "label": "number of turns",
        "max": 300,
        "step": 50
      },
      "y": {
        "label": "peak e.m.f. / V",
        "max": 1.2,
        "step": 0.2
      },
      "gradientMeaning": "the e.m.f. per turn (V)",
      "explanation": "The straight line through the origin shows E is proportional to N. The gradient, about 0.00397 V per turn, is the e.m.f. induced in each turn.",
      "form": "practical",
      "scaleChoices": {
        "x": [
          25,
          50,
          100
        ],
        "y": [
          0.1,
          0.2,
          0.5
        ],
        "squares": [
          6,
          6
        ]
      },
      "table": [
        [
          "50",
          "0.21"
        ],
        [
          "100",
          "0.39"
        ],
        [
          "150",
          "0.62"
        ],
        [
          "200",
          "0.80"
        ],
        [
          "250",
          "1.01"
        ],
        [
          "300",
          "1.19"
        ]
      ],
      "gradientUnit": "V"
    },
    {
      "id": "induction.p-x-datalog",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "Why is a data logger better than watching a meter when a magnet is dropped through a coil?",
      "options": [
        {
          "text": "The e.m.f. lasts a very short time; a data logger records the whole pulse, including its peak",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "The magnet falls more slowly",
          "feedback": "It records the quick pulse."
        },
        {
          "text": "Data loggers make the e.m.f. bigger",
          "feedback": "They record it, they don't change it."
        },
        {
          "text": "Meters can't measure e.m.f.",
          "feedback": "They can, but the pulse is too quick to read."
        }
      ],
      "form": "practical"
    },
    {
      "id": "induction.p-st-coil",
      "kind": "case",
      "marks": 6,
      "level": "difficult",
      "passage": "**Extended:** a N pole is pushed into a coil connected to a centre-zero meter, and the needle deflects to the right.",
      "parts": [
        {
          "kind": "written",
          "id": "induction.p-st-coil-1",
          "question": "State the pole formed at the near end of the coil while the magnet moves in, and explain why.",
          "modelAnswer": "A N pole.\nThe induced current opposes the change (the approaching N pole), so it repels the magnet.",
          "marks": 2
        },
        {
          "kind": "written",
          "id": "induction.p-st-coil-2",
          "question": "State what the meter shows when the magnet is pulled out, and why.",
          "modelAnswer": "It deflects to the left.\nThe change is reversed, so the induced e.m.f. reverses.",
          "marks": 2
        },
        {
          "kind": "written",
          "id": "induction.p-st-coil-3",
          "question": "Explain, in terms of energy, why it is harder to push the magnet in when the circuit is complete.",
          "modelAnswer": "The induced current's field opposes the motion, so work must be done against it.\nThis work is transferred as electrical energy in the circuit.",
          "marks": 2
        }
      ],
      "form": "structured",
      "extended": true
    },
  ],
  // practice-bank:end
};
