import type { Topic } from "../../schema";

export const magnets: Topic = {
  id: "magnets",
  title: "Magnets and magnetic materials",
  summary: "A scrapyard crane lifts a whole car, then drops it at the flick of a switch. Magnetic poles, induced magnetism, soft iron and steel, and uses of permanent magnets and electromagnets.",
  minutes: 14,
  screens: [
    {
      type: "hook",
      messages: ["A crane in a scrapyard picks up a crushed car with a huge round magnet, swings it over a pile and drops it the moment the driver flicks a switch."],
      question: {
        kind: "mcq",
        id: "magnets.crane",
        question: "Why can the crane drop the car so easily?",
        options: [
          { text: "It's an electromagnet: switching off the current switches off the magnetism", correct: true, feedback: "Yes. An electromagnet is only a magnet while current flows." },
          { text: "The car gets too heavy", feedback: "The weight doesn't change. The magnet is switched off." },
          { text: "The magnet repels the car when it's high up", feedback: "It's switched off, not reversed." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "Every magnet has two **poles**: a **north (N) pole** and a **south (S) pole**. Hang a bar magnet from a thread and its N pole turns to point north.",
        "**Like poles repel** (N–N, S–S). **Unlike poles attract** (N–S). A magnet also **attracts magnetic materials** such as iron, steel, nickel and cobalt, whichever pole is used. Repulsion is the only sure test that something is a magnet, because an unmagnetised piece of iron is attracted by both poles.",
        "**Magnetic materials** (iron, steel, nickel, cobalt) are attracted by magnets and can be magnetised. **Non-magnetic materials** (copper, aluminium, wood, plastic, glass) are not attracted.",
      ],
    },
    {
      type: "name-it",
      term: "Induced magnetism",
      statement: "When a piece of magnetic material is placed near or touching a magnet, it becomes a magnet itself. The end nearest the magnet's N pole becomes an S pole, so it is attracted. This is how a magnet picks up a chain of paper clips.",
    },
    {
      type: "chat",
      messages: [
        "**Soft iron** is easy to magnetise but loses its magnetism as soon as the magnet is taken away: it makes **temporary magnets**. **Steel** is harder to magnetise but keeps its magnetism: it makes **permanent magnets**.",
        "**Uses of permanent magnets:** fridge door seals, compasses, loudspeakers, electric motors and generators, holding cupboard doors shut.\n**Uses of electromagnets** (a coil of wire round a soft-iron core, magnetic only while current flows): scrapyard cranes, door locks, relays, electric bells, MRI scanners. Their strength can be changed and they can be switched off.",
      ],
    },
    {
      type: "trap",
      messages: ["A student brings one end of a metal bar near the N pole of a magnet. The bar is attracted. She says: \"so the bar must be a magnet\"."],
      question: {
        kind: "mcq",
        id: "magnets.test",
        question: "Is she right?",
        options: [
          { text: "No: an unmagnetised iron bar is also attracted. Only repulsion proves it is a magnet", correct: true, feedback: "Yes. Test both ends against the magnet and look for repulsion." },
          { text: "Yes: only magnets are attracted to magnets", feedback: "Magnetic materials such as iron are attracted too." },
          { text: "No: it must be copper", feedback: "Copper isn't attracted at all." },
          { text: "Yes, and its near end is a N pole", feedback: "A N pole would be repelled by the magnet's N pole." },
        ],
      },
    },
    {
      type: "predict",
      question: {
        kind: "mcq",
        id: "magnets.core",
        question: "Which material should be used for the core of an electromagnet in a door lock?",
        options: [
          { text: "Soft iron", correct: true, feedback: "Yes. It magnetises strongly but loses its magnetism when the current stops." },
          { text: "Steel", feedback: "Steel would stay magnetised, so the lock wouldn't release." },
          { text: "Copper", feedback: "Copper is non-magnetic." },
        ],
      },
    },
    {
      type: "explain-it",
      id: "magnets.teach",
      prompt: "Teach it: explain the difference between soft iron and steel as magnetic materials, and say why each is chosen for a different job.",
      modelAnswer:
        "Soft iron is easily magnetised but loses its magnetism quickly when the magnetising field is removed, so it makes a temporary magnet. That's ideal for the core of an electromagnet, such as a scrapyard crane or a relay, which must switch off. Steel is harder to magnetise but keeps its magnetism, so it makes permanent magnets, for example in compasses, loudspeakers and fridge doors.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "mcq",
          kind: "mcq",
          id: "magnets.exam-material",
          question: "Which of these is a magnetic material?",
          options: [
            { text: "Nickel", correct: true, feedback: "Yes. Iron, steel, nickel and cobalt are magnetic." },
            { text: "Copper", feedback: "Copper is non-magnetic." },
            { text: "Aluminium", feedback: "Aluminium is non-magnetic." },
            { text: "Brass", feedback: "Brass is non-magnetic." },
          ],
        },
        {
          format: "structured",
          kind: "written",
          id: "magnets.exam-induced",
          question: "A steel paper clip hangs from the N pole of a magnet, and a second clip hangs from the first. Explain why the second clip is attracted. [2]",
          modelAnswer: "The first clip becomes magnetised by induction (its top becomes S, its bottom N).\nIt is now a magnet itself, so it induces magnetism in the second clip and attracts it.",
        },
      ],
    },
    {
      type: "cheatsheet",
      definitions: [
        { term: "Induced magnetism", meaning: "Magnetism produced in a magnetic material placed near or touching a magnet." },
        { term: "Magnetic material", meaning: "A material attracted by a magnet and able to be magnetised: iron, steel, nickel, cobalt." },
      ],
      points: [
        "Like poles repel; unlike poles attract. Magnets attract unmagnetised magnetic materials.",
        "Soft iron: temporary magnet (easy to magnetise, easily loses it). Steel: permanent magnet.",
        "Permanent magnets: compasses, loudspeakers, motors, fridge seals. Electromagnets: cranes, relays, bells, locks.",
      ],
      mistakes: ["Attraction doesn't prove an object is a magnet; repulsion does.", "Not all metals are magnetic: copper and aluminium aren't."],
      examTips: ["Use the words magnetised and unmagnetised, attraction and repulsion."],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "magnets.p-like",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "Two N poles of magnets are brought close together. What happens?",
      "options": [
        {
          "text": "Nothing",
          "feedback": "Magnetic poles exert forces on each other."
        },
        {
          "text": "They attract",
          "feedback": "Unlike poles attract."
        },
        {
          "text": "They repel",
          "correct": true,
          "feedback": "Yes. Like poles repel."
        },
        {
          "text": "They both become S poles",
          "feedback": "Poles don't change like that."
        }
      ]
    },
    {
      "id": "magnets.p-unlike",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "The N pole of one magnet is brought near the S pole of another. What happens?",
      "options": [
        {
          "text": "They demagnetise",
          "feedback": "They attract."
        },
        {
          "text": "They attract",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "Nothing",
          "feedback": "They attract."
        },
        {
          "text": "They repel",
          "feedback": "Like poles repel; these are unlike."
        }
      ]
    },
    {
      "id": "magnets.p-material",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "Which of these is attracted by a magnet?",
      "options": [
        {
          "text": "An aluminium can",
          "feedback": "Aluminium is non-magnetic."
        },
        {
          "text": "An iron nail",
          "correct": true,
          "feedback": "Yes. Iron is magnetic."
        },
        {
          "text": "A plastic ruler",
          "feedback": "Plastic is non-magnetic."
        },
        {
          "text": "A copper coin",
          "feedback": "Copper is non-magnetic."
        }
      ]
    },
    {
      "id": "magnets.p-nonmag",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "Which of these is a non-magnetic material?",
      "options": [
        {
          "text": "Brass",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "Steel",
          "feedback": "Steel is magnetic."
        },
        {
          "text": "Cobalt",
          "feedback": "Cobalt is magnetic."
        },
        {
          "text": "Nickel",
          "feedback": "Nickel is magnetic."
        }
      ]
    },
    {
      "id": "magnets.p-temporary",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "Which material is used to make a temporary magnet?",
      "options": [
        {
          "text": "Steel",
          "feedback": "Steel makes permanent magnets."
        },
        {
          "text": "Soft iron",
          "correct": true,
          "feedback": "Yes. It loses its magnetism easily."
        },
        {
          "text": "Copper",
          "feedback": "Copper isn't magnetic."
        },
        {
          "text": "Plastic",
          "feedback": "Plastic isn't magnetic."
        }
      ]
    },
    {
      "id": "magnets.p-permanent",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "Why is steel used for permanent magnets?",
      "options": [
        {
          "text": "It is non-magnetic",
          "feedback": "Steel is magnetic."
        },
        {
          "text": "It keeps its magnetism",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "It is a good conductor",
          "feedback": "That's not the reason."
        },
        {
          "text": "It is easy to magnetise and demagnetise",
          "feedback": "That's soft iron."
        }
      ]
    },
    {
      "id": "magnets.p-electromagnet-use",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "Which of these uses an electromagnet?",
      "options": [
        {
          "text": "A glass window",
          "feedback": "No magnet there."
        },
        {
          "text": "A compass needle",
          "feedback": "That's a permanent magnet."
        },
        {
          "text": "A scrapyard crane",
          "correct": true,
          "feedback": "Yes. It can be switched off to drop the load."
        },
        {
          "text": "A fridge door seal",
          "feedback": "That uses a permanent magnet."
        }
      ]
    },
    {
      "id": "magnets.p-def-magnetic",
      "kind": "written",
      "marks": 1,
      "level": "easy",
      "question": "State what is meant by a magnetic material.",
      "modelAnswer": "A material that is attracted by a magnet (and can be magnetised), e.g. iron, steel, nickel or cobalt.",
      "form": "definition"
    },
    {
      "id": "magnets.p-def-induced",
      "kind": "written",
      "marks": 1,
      "level": "easy",
      "question": "State what is meant by induced magnetism.",
      "modelAnswer": "Magnetism produced in a magnetic material when it is placed near or touching a magnet.",
      "form": "definition"
    },
    {
      "id": "magnets.p-short-poles",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "State the rule for the forces between magnetic poles.",
      "modelAnswer": "Like poles repel.\nUnlike poles attract.",
      "form": "short"
    },
    {
      "id": "magnets.p-short-uses",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "Give one use of a permanent magnet and one use of an electromagnet.",
      "modelAnswer": "Permanent magnet: compass (or loudspeaker, motor, fridge door seal).\nElectromagnet: scrapyard crane (or relay, electric bell, door lock).",
      "form": "short"
    },
    {
      "id": "magnets.p-desc-test",
      "kind": "written",
      "marks": 3,
      "level": "easy",
      "question": "Describe how to find out whether a metal bar is a magnet, using a bar magnet.",
      "modelAnswer": "Bring each end of the bar in turn near one pole of the bar magnet.\nIf one end of the bar is repelled, the bar is a magnet.\nIf both ends are only attracted, the bar is a magnetic material but not a magnet.",
      "form": "descriptive"
    },
    {
      "id": "magnets.p-desc-iron-steel",
      "kind": "written",
      "marks": 3,
      "level": "easy",
      "question": "Describe the differences between the magnetic properties of soft iron and steel.",
      "modelAnswer": "Soft iron is easily magnetised; steel is harder to magnetise.\nSoft iron loses its magnetism easily (temporary magnet).\nSteel keeps its magnetism (permanent magnet).",
      "form": "descriptive"
    },
    {
      "id": "magnets.p-prac-materials",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "Describe a simple test to sort a set of objects into magnetic and non-magnetic materials.",
      "modelAnswer": "Bring a magnet close to each object in turn.\nIf the object is attracted it is magnetic; if not, it is non-magnetic.",
      "form": "practical"
    },
    {
      "id": "magnets.p-x-clips",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "A student counts how many paper clips each electromagnet can hold, to compare their strengths. What must stay the same?",
      "options": [
        {
          "text": "Nothing",
          "feedback": "Keep the clips the same."
        },
        {
          "text": "The strength of the magnets",
          "feedback": "That's what is compared."
        },
        {
          "text": "The number of paper clips picked up",
          "feedback": "That's what is measured."
        },
        {
          "text": "The size and type of paper clips",
          "correct": true,
          "feedback": "Yes. A fair test."
        }
      ],
      "form": "practical"
    },
    {
      "id": "magnets.p-st-clips",
      "kind": "case",
      "marks": 4,
      "level": "easy",
      "passage": "A magnet picks up a chain of iron paper clips, each one hanging from the one above.",
      "parts": [
        {
          "kind": "written",
          "id": "magnets.p-st-clips-1",
          "question": "Explain why the clips are attracted to each other.",
          "modelAnswer": "Each clip becomes magnetised by induction.\nSo each clip acts as a magnet and attracts the next.",
          "marks": 2
        },
        {
          "kind": "written",
          "id": "magnets.p-st-clips-2",
          "question": "The magnet is removed. State what happens to the clips if they are made of soft iron.",
          "modelAnswer": "They lose their magnetism and fall apart.",
          "marks": 1
        },
        {
          "kind": "mcq",
          "id": "magnets.p-st-clips-3",
          "question": "Which material keeps its magnetism?",
          "options": [
            {
              "text": "Steel",
              "correct": true,
              "feedback": "Yes."
            },
            {
              "text": "Copper",
              "feedback": "Copper isn't magnetic."
            },
            {
              "text": "Soft iron",
              "feedback": "Soft iron loses it."
            },
            {
              "text": "Wood",
              "feedback": "Wood isn't magnetic."
            }
          ]
        }
      ],
      "form": "structured"
    },
    {
      "id": "magnets.p-st-crane",
      "kind": "case",
      "marks": 4,
      "level": "easy",
      "passage": "A crane in a scrapyard uses a large electromagnet with a soft-iron core.",
      "parts": [
        {
          "kind": "written",
          "id": "magnets.p-st-crane-1",
          "question": "Explain why the core is made of soft iron, not steel.",
          "modelAnswer": "Soft iron loses its magnetism when the current is switched off.\nSo the crane can drop the scrap; steel would stay magnetised.",
          "marks": 2
        },
        {
          "kind": "written",
          "id": "magnets.p-st-crane-2",
          "question": "State one advantage of an electromagnet over a permanent magnet for this job.",
          "modelAnswer": "It can be switched on and off (and its strength can be changed).",
          "marks": 1
        },
        {
          "kind": "mcq",
          "id": "magnets.p-st-crane-3",
          "question": "Which item would the crane NOT pick up?",
          "options": [
            {
              "text": "An iron radiator",
              "feedback": "Iron is magnetic."
            },
            {
              "text": "A steel car door",
              "feedback": "Steel is magnetic."
            },
            {
              "text": "An aluminium window frame",
              "correct": true,
              "feedback": "Yes. Aluminium is non-magnetic."
            },
            {
              "text": "A nickel-plated steel pan",
              "feedback": "Steel and nickel are magnetic."
            }
          ]
        }
      ],
      "form": "structured"
    },
    {
      "id": "magnets.p-repel-test",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "Which observation proves that a metal bar is a permanent magnet?",
      "options": [
        {
          "text": "The bar attracts a magnet",
          "feedback": "Unmagnetised iron also attracts."
        },
        {
          "text": "The bar attracts iron filings when touching a magnet",
          "feedback": "That could be induced magnetism."
        },
        {
          "text": "The bar is made of metal",
          "feedback": "Many metals aren't magnetic."
        },
        {
          "text": "One end of the bar repels the N pole of a magnet",
          "correct": true,
          "feedback": "Yes. Only a magnet can repel."
        }
      ]
    },
    {
      "id": "magnets.p-induced-pole",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "An iron nail touches the N pole of a magnet. What pole is induced at the end of the nail touching the magnet?",
      "options": [
        {
          "text": "No pole",
          "feedback": "Induced magnetism gives it poles."
        },
        {
          "text": "N",
          "feedback": "Then it would be repelled."
        },
        {
          "text": "Both",
          "feedback": "One end is S, the far end is N."
        },
        {
          "text": "S",
          "correct": true,
          "feedback": "Yes. So it is attracted."
        }
      ]
    },
    {
      "id": "magnets.p-far-end",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "An iron nail hangs from the N pole of a magnet. What is induced at the free (lower) end of the nail?",
      "options": [
        {
          "text": "A S pole",
          "feedback": "The end touching the magnet is S."
        },
        {
          "text": "No pole",
          "feedback": "Both ends become poles."
        },
        {
          "text": "A N pole",
          "correct": true,
          "feedback": "Yes. The top is S, the bottom N."
        },
        {
          "text": "A positive charge",
          "feedback": "Magnetism, not charge."
        }
      ]
    },
    {
      "id": "magnets.p-magnetised",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "What is the difference between a magnetised and an unmagnetised piece of steel?",
      "options": [
        {
          "text": "The unmagnetised one isn't attracted to magnets",
          "feedback": "Unmagnetised steel is still attracted."
        },
        {
          "text": "The magnetised one has poles and can repel another magnet",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "The magnetised one is heavier",
          "feedback": "Mass doesn't change."
        },
        {
          "text": "There's no difference",
          "feedback": "Only a magnetised one has poles."
        }
      ]
    },
    {
      "id": "magnets.p-lock",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "An electric door lock uses an electromagnet to hold a steel bolt. Why is a soft-iron core used?",
      "options": [
        {
          "text": "Because it conducts electricity",
          "feedback": "The reason is its temporary magnetism."
        },
        {
          "text": "So it stays magnetised during power cuts",
          "feedback": "Soft iron loses magnetism quickly."
        },
        {
          "text": "So the bolt is released when the current is switched off",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "Because soft iron is non-magnetic",
          "feedback": "Soft iron is magnetic."
        }
      ]
    },
    {
      "id": "magnets.p-fridge",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "Why is a permanent magnet used in a fridge door seal rather than an electromagnet?",
      "options": [
        {
          "text": "It can be switched off",
          "feedback": "That's an electromagnet's advantage."
        },
        {
          "text": "It needs no electricity and holds the door shut all the time",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "It repels the fridge",
          "feedback": "It attracts the steel frame."
        },
        {
          "text": "It is made of soft iron",
          "feedback": "Permanent magnets are steel or other hard magnetic materials."
        }
      ]
    },
    {
      "id": "magnets.p-def-temp",
      "kind": "written",
      "marks": 1,
      "level": "average",
      "question": "State what is meant by a temporary magnet.",
      "modelAnswer": "A magnet that loses its magnetism when the magnetising field (or current) is removed, e.g. soft iron.",
      "form": "definition"
    },
    {
      "id": "magnets.p-short-repel-why",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "Explain why repulsion, not attraction, is the test for a magnet.",
      "modelAnswer": "A magnet attracts unmagnetised magnetic materials as well as opposite poles.\nOnly another magnet (a like pole) can be repelled.",
      "form": "short"
    },
    {
      "id": "magnets.p-short-electromagnet",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "State two advantages of an electromagnet over a permanent magnet.",
      "modelAnswer": "It can be switched on and off.\nIts strength can be changed (by changing the current).",
      "form": "short"
    },
    {
      "id": "magnets.p-desc-induce",
      "kind": "written",
      "marks": 3,
      "level": "average",
      "question": "Explain how a magnet can pick up an iron nail and a second nail hanging below the first.",
      "modelAnswer": "The first nail becomes magnetised by induction when near the magnet (the end nearest a N pole becomes S).\nIt is then attracted to the magnet and itself acts as a magnet.\nIt induces magnetism in the second nail and attracts it.",
      "form": "descriptive"
    },
    {
      "id": "magnets.p-x-fair",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "A student compares two magnets by measuring how far away each can attract a paper clip along a ruler. Which result shows the stronger magnet?",
      "options": [
        {
          "text": "The magnet that attracts it from closer",
          "feedback": "Closer means weaker."
        },
        {
          "text": "The magnet that attracts the clip from further away",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "The longer magnet",
          "feedback": "Length doesn't measure strength."
        },
        {
          "text": "The heavier magnet",
          "feedback": "Mass doesn't measure strength."
        }
      ],
      "form": "practical"
    },
    {
      "id": "magnets.p-x-clips-avg",
      "kind": "numeric",
      "marks": 1,
      "level": "average",
      "question": "An electromagnet picks up 12, 14 and 13 paper clips in three trials. Calculate the mean number of clips.",
      "answer": 13,
      "tolerance": 0.1,
      "explanation": "(12 + 14 + 13) ÷ 3 = 13.",
      "form": "practical"
    },
    {
      "id": "magnets.p-prac-strength",
      "kind": "written",
      "marks": 3,
      "level": "average",
      "question": "Plan an experiment to find out whether the number of turns on an electromagnet affects its strength.",
      "modelAnswer": "Wind coils with different numbers of turns on the same soft-iron core.\nKeep the current the same (check with an ammeter), and use identical paper clips.\nCount how many clips each picks up (repeat and average); more clips means a stronger magnet.",
      "form": "practical"
    },
    {
      "id": "magnets.p-st-relay-core",
      "kind": "case",
      "marks": 4,
      "level": "average",
      "passage": "An electromagnet is made by winding insulated wire round a core and passing a current through it.",
      "parts": [
        {
          "kind": "mcq",
          "id": "magnets.p-st-relay-core-1",
          "question": "Which core makes the strongest temporary electromagnet?",
          "options": [
            {
              "text": "Air",
              "feedback": "An iron core greatly strengthens it."
            },
            {
              "text": "Copper",
              "feedback": "Copper isn't magnetic."
            },
            {
              "text": "Steel",
              "feedback": "Steel would stay magnetised."
            },
            {
              "text": "Soft iron",
              "correct": true,
              "feedback": "Yes."
            }
          ]
        },
        {
          "kind": "written",
          "id": "magnets.p-st-relay-core-2",
          "question": "The current is switched off. Describe what happens to a soft-iron core and to a steel core.",
          "modelAnswer": "The soft-iron core loses its magnetism.\nThe steel core stays magnetised (becomes a permanent magnet).",
          "marks": 2
        },
        {
          "kind": "written",
          "id": "magnets.p-st-relay-core-3",
          "question": "Give one use of an electromagnet.",
          "modelAnswer": "Relay (or scrapyard crane, electric bell, door lock).",
          "marks": 1
        }
      ],
      "form": "structured"
    },
    {
      "id": "magnets.p-suspend",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "A bar magnet is hung by a thread at its middle and allowed to settle. Why does it line up north–south?",
      "options": [
        {
          "text": "The thread twists that way",
          "feedback": "The Earth's field turns it."
        },
        {
          "text": "Air currents push it",
          "feedback": "It's the Earth's field."
        },
        {
          "text": "Its poles are attracted and repelled by the Earth's magnetic field",
          "correct": true,
          "feedback": "Yes. It acts as a compass."
        },
        {
          "text": "Gravity pulls its N pole north",
          "feedback": "It's magnetic, not gravitational."
        }
      ]
    },
    {
      "id": "magnets.p-hammer",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "Hammering or heating a permanent magnet weakens it. What does this suggest about magnetisation?",
      "options": [
        {
          "text": "Magnets lose mass when heated",
          "feedback": "Mass isn't the cause."
        },
        {
          "text": "It depends on the tiny magnetic regions inside being lined up, which shaking or heating can mix up",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "Heat adds electric charge",
          "feedback": "It mixes up the magnetic alignment."
        },
        {
          "text": "Hammering makes the magnet bigger",
          "feedback": "It mixes up the alignment."
        }
      ]
    },
    {
      "id": "magnets.p-two-bars",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "You have two identical-looking bars; one is a magnet and one is soft iron. Using only the two bars, how can you tell which is the magnet?",
      "options": [
        {
          "text": "Touch the end of bar A to the middle of bar B: if they attract strongly, A is the magnet",
          "correct": true,
          "feedback": "Yes. A magnet's poles are at its ends; its middle has little effect."
        },
        {
          "text": "Hold them side by side: they always repel",
          "feedback": "A magnet and iron never repel."
        },
        {
          "text": "It's impossible",
          "feedback": "Use the ends and middle."
        },
        {
          "text": "Weigh them",
          "feedback": "Magnetism doesn't change weight."
        }
      ]
    },
    {
      "id": "magnets.p-nickel-coin",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "Some coins are attracted to magnets and some are not. What does this suggest?",
      "options": [
        {
          "text": "All coins are magnetic",
          "feedback": "Only those with magnetic metals."
        },
        {
          "text": "Small coins are magnetic",
          "feedback": "Size doesn't matter."
        },
        {
          "text": "Some contain magnetic metals such as steel or nickel; others are made of non-magnetic alloys",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "Some coins are charged",
          "feedback": "This is magnetism, not charge."
        }
      ]
    },
    {
      "id": "magnets.p-keeper",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "Steel magnets are often stored in pairs with unlike poles together and iron 'keepers' across the ends. Why?",
      "options": [
        {
          "text": "To keep the field in a closed loop so the magnets stay strongly magnetised",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "To magnetise the keepers permanently",
          "feedback": "The keepers are soft iron."
        },
        {
          "text": "To make them heavier",
          "feedback": "It's about keeping them magnetised."
        },
        {
          "text": "So the poles repel",
          "feedback": "Unlike poles attract."
        }
      ]
    },
    {
      "id": "magnets.p-def-permanent",
      "kind": "written",
      "marks": 1,
      "level": "difficult",
      "question": "State what is meant by a permanent magnet.",
      "modelAnswer": "A magnet that keeps its magnetism, e.g. one made of steel.",
      "form": "definition"
    },
    {
      "id": "magnets.p-def-unmagnetised",
      "kind": "written",
      "marks": 1,
      "level": "difficult",
      "question": "Explain what is meant by an unmagnetised piece of steel.",
      "modelAnswer": "Steel that has no poles (no overall magnetism), although it is attracted by a magnet.",
      "form": "definition"
    },
    {
      "id": "magnets.p-short-chain",
      "kind": "written",
      "marks": 2,
      "level": "difficult",
      "question": "Explain why a chain of soft-iron nails hanging from a magnet falls apart when the magnet is removed, but a chain of steel needles may not.",
      "modelAnswer": "Soft iron loses its induced magnetism when the magnet is removed.\nSteel keeps some magnetism, so the needles stay magnetised and still attract each other.",
      "form": "short"
    },
    {
      "id": "magnets.p-desc-uses",
      "kind": "written",
      "marks": 3,
      "level": "difficult",
      "question": "Explain why a permanent magnet is used in a loudspeaker but an electromagnet is used in a scrapyard crane.",
      "modelAnswer": "A loudspeaker needs a field all the time without using energy, so a permanent magnet is suitable.\nThe crane must release its load, so it needs a magnet that can be switched off.\nAn electromagnet (soft-iron core) loses its magnetism when the current stops.",
      "form": "descriptive"
    },
    {
      "id": "magnets.p-x-heat",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "A student investigates how heating a steel magnet affects its strength. Which method gives fair results?",
      "options": [
        {
          "text": "Measure the length of the magnet",
          "feedback": "Length doesn't measure strength."
        },
        {
          "text": "Count clips picked up before and after heating to different temperatures, using identical clips each time",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "Heat it until it glows and see if it melts",
          "feedback": "That doesn't measure strength."
        },
        {
          "text": "Use different magnets for each temperature",
          "feedback": "Use the same type of magnet and compare."
        }
      ],
      "form": "practical"
    },
    {
      "id": "magnets.p-prac-plan",
      "kind": "written",
      "marks": 4,
      "level": "difficult",
      "question": "Plan an experiment to compare the strengths of three bar magnets.",
      "modelAnswer": "Place each magnet in turn at the end of a ruler and slide an identical paper clip (or compass) towards it along the ruler.\nRecord the distance at which the clip is first attracted (or the compass first deflects).\nKeep the same pole, the same clip and the same arrangement each time; repeat and average.\nThe magnet that attracts from the greatest distance is the strongest.",
      "form": "practical"
    },
    {
      "id": "magnets.p-st-sort",
      "kind": "case",
      "marks": 4,
      "level": "difficult",
      "passage": "A student is given three identical-looking rods: one is a magnet, one is soft iron and one is aluminium.",
      "parts": [
        {
          "kind": "written",
          "id": "magnets.p-st-sort-1",
          "question": "Describe how a bar magnet can be used to identify the aluminium rod.",
          "modelAnswer": "Neither end of the aluminium rod is attracted to the magnet.",
          "marks": 1
        },
        {
          "kind": "written",
          "id": "magnets.p-st-sort-2",
          "question": "Describe how to identify which of the other two rods is the magnet.",
          "modelAnswer": "Bring each end of each rod near a pole of the bar magnet.\nThe rod with an end that is repelled is the magnet; the soft iron is only attracted.",
          "marks": 2
        },
        {
          "kind": "written",
          "id": "magnets.p-st-sort-3",
          "question": "The soft-iron rod is stroked with the magnet. Explain why it doesn't stay magnetised.",
          "modelAnswer": "Soft iron loses its magnetism easily (it is a temporary magnet).",
          "marks": 1
        }
      ],
      "form": "structured"
    },
  ],
  // practice-bank:end
};
