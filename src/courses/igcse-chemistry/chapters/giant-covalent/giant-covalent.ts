import type { Topic } from "../../schema";

export const giantCovalent: Topic = {
  id: "giant-covalent",
  title: "Diamond, graphite and silicon(IV) oxide",
  summary: "Diamond cuts glass; graphite leaves marks on paper. Both are pure carbon. Giant covalent structures and their uses, and (Extended) silicon(IV) oxide.",
  minutes: 15,
  screens: [
    {
      type: "hook",
      messages: ["A diamond and the graphite in a pencil are both made only of carbon atoms. Diamond is the hardest natural substance; graphite is soft and slippery."],
      question: {
        kind: "mcq",
        id: "giant-covalent.carbon",
        question: "How can the same element behave so differently?",
        options: [
          { text: "The carbon atoms are bonded together in different structures", correct: true, feedback: "Yes. Structure decides properties." },
          { text: "Graphite contains other elements", feedback: "Pure graphite is only carbon." },
          { text: "Diamond's atoms are bigger", feedback: "The atoms are the same; the bonding arrangement differs." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "A **giant covalent structure** is a huge network of atoms all joined by covalent bonds. There are no separate molecules, so melting means breaking many strong covalent bonds: very high melting points.",
        "**Diamond:** each carbon atom is covalently bonded to **four** others in a rigid 3D tetrahedral network. Very hard, very high melting point, doesn't conduct electricity (no free electrons). Use: **cutting tools** (drill tips, glass cutters).",
      ],
    },
    {
      type: "visual",
      visual: "giant-structures",
      caption: "Compare diamond and graphite. Notice how many bonds each carbon atom makes, and the free electrons in graphite.",
    },
    {
      type: "name-it",
      term: "Graphite",
      statement: "In graphite, each carbon atom is covalently bonded to three others, forming flat layers of hexagons. The layers are held together by weak forces, so they slide over each other. Each carbon atom has one delocalised electron that is free to move along the layers, so graphite conducts electricity.",
    },
    {
      type: "predict",
      question: {
        kind: "mcq",
        id: "giant-covalent.lubricant",
        question: "Why is graphite used as a lubricant?",
        options: [
          { text: "Its layers slide over each other easily, because the forces between them are weak", correct: true, feedback: "Yes." },
          { text: "It conducts electricity", feedback: "That's why it's used in electrodes." },
          { text: "It is very hard", feedback: "Graphite is soft." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "Graphite is used as a **lubricant** (layers slide) and as an **electrode** (delocalised electrons conduct; very high melting point, so it survives hot conditions such as electrolysis).",
        "**Extended: silicon(IV) oxide, SiO₂** (sand, quartz) is also giant covalent: each silicon atom is bonded to four oxygen atoms, and each oxygen to two silicon atoms, in a 3D network like diamond. So, like diamond, it is hard, has a very high melting point and doesn't conduct electricity.",
      ],
    },
    {
      type: "trap",
      messages: ["A student says: \"graphite is soft, so it must have a low melting point.\""],
      question: {
        kind: "mcq",
        id: "giant-covalent.melting",
        question: "Is that right?",
        options: [
          { text: "No: melting graphite means breaking the strong covalent bonds within the layers, so its melting point is very high", correct: true, feedback: "Yes. Softness comes from the layers sliding, not from weak bonds within them." },
          { text: "Yes: soft substances always melt easily", feedback: "Graphite is soft but melts at over 3600 °C." },
          { text: "Yes: graphite is a simple molecule", feedback: "It's a giant covalent structure." },
          { text: "No: graphite is ionic", feedback: "It's covalent." },
        ],
      },
    },
    {
      type: "explain-it",
      id: "giant-covalent.teach",
      prompt: "Teach it: explain why diamond is used in cutting tools and graphite is used as an electrode, using their structures.",
      modelAnswer:
        "In diamond each carbon atom forms four strong covalent bonds to other carbon atoms in a rigid three-dimensional network, so it is extremely hard and has a very high melting point: ideal for cutting tools. In graphite each carbon atom forms three covalent bonds, making flat layers; the fourth electron from each atom is delocalised and free to move along the layers, so graphite conducts electricity. It also has a very high melting point, so it is used for electrodes.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "mcq",
          kind: "mcq",
          id: "giant-covalent.exam-bonds",
          question: "In diamond, how many other carbon atoms is each carbon atom bonded to?",
          options: [
            { text: "4", correct: true, feedback: "Yes." },
            { text: "3", feedback: "That's graphite." },
            { text: "2", feedback: "Each carbon makes four bonds in diamond." },
            { text: "6", feedback: "Carbon makes four bonds." },
          ],
        },
        {
          format: "structured",
          kind: "written",
          id: "giant-covalent.exam-conduct",
          question: "Explain why graphite conducts electricity but diamond does not. [2]",
          modelAnswer: "In graphite, each carbon atom has one delocalised electron, free to move along the layers and carry charge.\nIn diamond, all four outer electrons of each carbon atom are used in covalent bonds, so there are no free electrons.",
        },
        {
          format: "structured",
          kind: "written",
          id: "giant-covalent.exam-sio2",
          question: "**Extended:** describe the structure of silicon(IV) oxide and explain why it has a very high melting point. [3]",
          modelAnswer: "It is a giant covalent structure: each Si atom is bonded to four O atoms and each O atom to two Si atoms.\nThe atoms form a 3D network of strong covalent bonds.\nA lot of energy is needed to break the many strong covalent bonds, so the melting point is very high.",
        },
      ],
    },
    {
      type: "cheatsheet",
      definitions: [{ term: "Giant covalent structure", meaning: "A huge 3D (or layered) network of atoms joined by covalent bonds." }],
      points: [
        "Diamond: each C bonded to 4 others; rigid 3D network; very hard; very high melting point; no conduction. Use: cutting tools.",
        "Graphite: each C bonded to 3 others in layers; weak forces between layers (slide: lubricant); one delocalised electron per C (conducts: electrodes).",
        "Extended: SiO₂: each Si bonded to 4 O, each O to 2 Si; 3D network like diamond: hard, very high melting point, doesn't conduct.",
      ],
      mistakes: [
        "Don't say graphite's layers are held by covalent bonds: the forces between layers are weak.",
        "Don't say giant covalent substances have intermolecular forces: they have no separate molecules.",
      ],
      examTips: [
        "Link each use to a property and each property to the structure.",
      ],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "giant-covalent.p-diamond-bonds",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "In diamond, how many other carbon atoms is each carbon atom covalently bonded to?",
      "options": [
        {
          "text": "3",
          "feedback": "That's graphite."
        },
        {
          "text": "1",
          "feedback": "Each carbon bonds to four others."
        },
        {
          "text": "4",
          "correct": true,
          "feedback": "Yes. A rigid 3D network."
        },
        {
          "text": "2",
          "feedback": "Carbon makes four bonds."
        }
      ]
    },
    {
      "id": "giant-covalent.p-graphite-bonds",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "In graphite, how many other carbon atoms is each carbon atom covalently bonded to?",
      "options": [
        {
          "text": "3",
          "correct": true,
          "feedback": "Yes. Forming flat layers."
        },
        {
          "text": "6",
          "feedback": "Three."
        },
        {
          "text": "2",
          "feedback": "Three, in hexagonal layers."
        },
        {
          "text": "4",
          "feedback": "That's diamond."
        }
      ]
    },
    {
      "id": "giant-covalent.p-cutting",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "Why is diamond used in cutting tools?",
      "options": [
        {
          "text": "It conducts electricity",
          "feedback": "It doesn't."
        },
        {
          "text": "It has a low melting point",
          "feedback": "Its melting point is very high."
        },
        {
          "text": "Its layers slide",
          "feedback": "That's graphite."
        },
        {
          "text": "It is very hard",
          "correct": true,
          "feedback": "Yes."
        }
      ]
    },
    {
      "id": "giant-covalent.p-lubricant",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "Why is graphite used as a lubricant?",
      "options": [
        {
          "text": "Its layers can slide over each other",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "It is a metal",
          "feedback": "It's carbon, a non-metal."
        },
        {
          "text": "It is very hard",
          "feedback": "Graphite is soft."
        },
        {
          "text": "It has a low melting point",
          "feedback": "Its melting point is very high."
        }
      ]
    },
    {
      "id": "giant-covalent.p-electrode",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "Which property makes graphite useful for electrodes?",
      "options": [
        {
          "text": "It is very hard",
          "feedback": "Graphite is soft."
        },
        {
          "text": "It conducts electricity",
          "correct": true,
          "feedback": "Yes. It has delocalised electrons."
        },
        {
          "text": "It dissolves in water",
          "feedback": "It doesn't."
        },
        {
          "text": "It is transparent",
          "feedback": "It's black."
        }
      ]
    },
    {
      "id": "giant-covalent.p-giant",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "Which is a giant covalent structure?",
      "options": [
        {
          "text": "Water",
          "feedback": "Simple molecular."
        },
        {
          "text": "Sodium chloride",
          "feedback": "Giant ionic."
        },
        {
          "text": "Diamond",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "Carbon dioxide",
          "feedback": "Simple molecular."
        }
      ]
    },
    {
      "id": "giant-covalent.p-def-giant",
      "kind": "written",
      "marks": 1,
      "level": "easy",
      "question": "State what is meant by a giant covalent structure.",
      "modelAnswer": "A huge network of atoms all joined together by covalent bonds (no separate molecules).",
      "form": "definition"
    },
    {
      "id": "giant-covalent.p-short-diamond",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "Describe the structure of diamond.",
      "modelAnswer": "Each carbon atom is covalently bonded to four other carbon atoms.\nThis forms a giant, rigid three-dimensional network.",
      "form": "short"
    },
    {
      "id": "giant-covalent.p-short-graphite-use",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "Give one use of graphite and the property it depends on.",
      "modelAnswer": "Graphite is used as a lubricant, because its layers slide over each other easily.\n(Or: as electrodes, because it conducts electricity and has a high melting point.)",
      "form": "short"
    },
    {
      "id": "giant-covalent.p-desc-compare",
      "kind": "written",
      "marks": 3,
      "level": "easy",
      "question": "Compare the structures of diamond and graphite.",
      "modelAnswer": "Both are giant covalent structures made only of carbon atoms.\nIn diamond each carbon is bonded to four others in a 3D network.\nIn graphite each carbon is bonded to three others in flat layers, with weak forces between the layers.",
      "form": "descriptive"
    },
    {
      "id": "giant-covalent.p-desc-uses",
      "kind": "written",
      "marks": 3,
      "level": "easy",
      "question": "Describe one use each of diamond and graphite, and explain each use using a property.",
      "modelAnswer": "Diamond is used in cutting tools (drill tips) because it is very hard.\nGraphite is used as a lubricant because its layers slide over each other.\nGraphite is used as electrodes because it conducts electricity (and has a high melting point).",
      "form": "descriptive"
    },
    {
      "id": "giant-covalent.p-x-test",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "A student tests a black solid that marks paper. It conducts electricity and doesn't melt in a Bunsen flame. What is it likely to be?",
      "options": [
        {
          "text": "Sodium chloride",
          "feedback": "That's white and doesn't conduct when solid."
        },
        {
          "text": "Graphite",
          "correct": true,
          "feedback": "Yes. Soft, conducts, very high melting point."
        },
        {
          "text": "Sulfur",
          "feedback": "Sulfur is yellow and melts easily."
        },
        {
          "text": "Diamond",
          "feedback": "Diamond doesn't conduct or mark paper."
        }
      ],
      "form": "practical"
    },
    {
      "id": "giant-covalent.p-d-graphite",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "The diagram shows the structure of a form of carbon. Which is it?",
      "options": [
        {
          "text": "A metal",
          "feedback": "There are no ions or electron sea here."
        },
        {
          "text": "Diamond",
          "feedback": "Diamond is a 3D network, not layers."
        },
        {
          "text": "Methane",
          "feedback": "That's a small molecule."
        },
        {
          "text": "Graphite",
          "correct": true,
          "feedback": "Yes. Flat layers with weak forces between them."
        }
      ],
      "figure": {
        "alt": "Two flat layers of carbon atoms seen edge-on, each drawn as a zigzag chain of joined atoms, with dashed lines between the layers labelled 'weak forces'.",
        "panels": [
          {
            "type": "scene",
            "w": 180,
            "h": 105,
            "items": [
              {
                "poly": [
                  [
                    15,
                    20
                  ],
                  [
                    43,
                    34
                  ],
                  [
                    71,
                    20
                  ],
                  [
                    99,
                    34
                  ],
                  [
                    127,
                    20
                  ],
                  [
                    155,
                    34
                  ]
                ]
              },
              {
                "circle": [
                  15,
                  20,
                  4
                ],
                "fill": "solid"
              },
              {
                "circle": [
                  43,
                  34,
                  4
                ],
                "fill": "solid"
              },
              {
                "circle": [
                  71,
                  20,
                  4
                ],
                "fill": "solid"
              },
              {
                "circle": [
                  99,
                  34,
                  4
                ],
                "fill": "solid"
              },
              {
                "circle": [
                  127,
                  20,
                  4
                ],
                "fill": "solid"
              },
              {
                "circle": [
                  155,
                  34,
                  4
                ],
                "fill": "solid"
              },
              {
                "poly": [
                  [
                    15,
                    75
                  ],
                  [
                    43,
                    89
                  ],
                  [
                    71,
                    75
                  ],
                  [
                    99,
                    89
                  ],
                  [
                    127,
                    75
                  ],
                  [
                    155,
                    89
                  ]
                ]
              },
              {
                "circle": [
                  15,
                  75,
                  4
                ],
                "fill": "solid"
              },
              {
                "circle": [
                  43,
                  89,
                  4
                ],
                "fill": "solid"
              },
              {
                "circle": [
                  71,
                  75,
                  4
                ],
                "fill": "solid"
              },
              {
                "circle": [
                  99,
                  89,
                  4
                ],
                "fill": "solid"
              },
              {
                "circle": [
                  127,
                  75,
                  4
                ],
                "fill": "solid"
              },
              {
                "circle": [
                  155,
                  89,
                  4
                ],
                "fill": "solid"
              },
              {
                "line": [
                  29,
                  40,
                  29,
                  70
                ],
                "dashed": true
              },
              {
                "line": [
                  155,
                  40,
                  155,
                  70
                ],
                "dashed": true
              },
              {
                "text": "layer",
                "at": [
                  165,
                  24
                ],
                "anchor": "end"
              },
              {
                "text": "weak forces",
                "at": [
                  92,
                  60
                ],
                "anchor": "middle"
              }
            ]
          }
        ]
      },
      "form": "diagram"
    },
    {
      "id": "giant-covalent.p-st-carbon",
      "kind": "case",
      "marks": 6,
      "level": "easy",
      "passage": "Diamond and graphite are both made only of carbon atoms.",
      "parts": [
        {
          "kind": "grid",
          "id": "giant-covalent.p-st-carbon-1",
          "question": "Tick (✓) the substance that each statement describes.",
          "columns": [
            "Diamond",
            "Graphite"
          ],
          "rows": [
            {
              "label": "Each C bonded to 4 others",
              "answer": [
                0
              ]
            },
            {
              "label": "Conducts electricity",
              "answer": [
                1
              ]
            },
            {
              "label": "Used as a lubricant",
              "answer": [
                1
              ]
            },
            {
              "label": "Used in cutting tools",
              "answer": [
                0
              ]
            }
          ],
          "explanation": "Diamond: 4 bonds, very hard (cutting tools). Graphite: 3 bonds, layers slide (lubricant), delocalised electrons (conducts).",
          "marks": 4
        },
        {
          "kind": "written",
          "id": "giant-covalent.p-st-carbon-2",
          "question": "Explain why graphite is soft.",
          "modelAnswer": "The layers are held together by weak forces, so they slide over each other.",
          "marks": 1
        },
        {
          "kind": "written",
          "id": "giant-covalent.p-st-carbon-3",
          "question": "Explain why both have very high melting points.",
          "modelAnswer": "Melting needs many strong covalent bonds to be broken, which takes a lot of energy.",
          "marks": 1
        }
      ],
      "form": "structured"
    },
    {
      "id": "giant-covalent.p-delocal",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "Why does graphite conduct electricity?",
      "options": [
        {
          "text": "Each carbon atom has one delocalised electron that can move along the layers",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "It contains ions that move",
          "feedback": "Graphite has no ions."
        },
        {
          "text": "It is a metal",
          "feedback": "Carbon is a non-metal."
        },
        {
          "text": "Its layers slide",
          "feedback": "That explains softness."
        }
      ]
    },
    {
      "id": "giant-covalent.p-no-conduct",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "Why doesn't diamond conduct electricity?",
      "options": [
        {
          "text": "It is too hard",
          "feedback": "Hardness doesn't affect conduction."
        },
        {
          "text": "All its outer electrons are used in covalent bonds; none are free",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "It has ions fixed in place",
          "feedback": "It has no ions."
        },
        {
          "text": "Its bonds are weak",
          "feedback": "Its bonds are strong."
        }
      ]
    },
    {
      "id": "giant-covalent.p-mp",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "Why does diamond have a very high melting point?",
      "options": [
        {
          "text": "Many strong covalent bonds must be broken",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "Its ions attract strongly",
          "feedback": "It's not ionic."
        },
        {
          "text": "Its delocalised electrons hold it",
          "feedback": "Diamond has none."
        },
        {
          "text": "It has strong intermolecular forces",
          "feedback": "It has no separate molecules."
        }
      ]
    },
    {
      "id": "giant-covalent.p-sio2",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "**Extended:** in silicon(IV) oxide, how many oxygen atoms is each silicon atom bonded to?",
      "options": [
        {
          "text": "4",
          "correct": true,
          "feedback": "Yes. And each O to 2 Si."
        },
        {
          "text": "2",
          "feedback": "Each O bonds to 2 Si; each Si to 4 O."
        },
        {
          "text": "3",
          "feedback": "It's 4, like carbon in diamond."
        },
        {
          "text": "1",
          "feedback": "Si forms four bonds."
        }
      ],
      "extended": true
    },
    {
      "id": "giant-covalent.p-sio2-props",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "**Extended:** silicon(IV) oxide has a structure similar to diamond. Which property does it have?",
      "options": [
        {
          "text": "A very high melting point",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "Low boiling point",
          "feedback": "It's a giant structure."
        },
        {
          "text": "Conducts electricity",
          "feedback": "No free electrons."
        },
        {
          "text": "Soft and slippery",
          "feedback": "That's graphite."
        }
      ],
      "extended": true
    },
    {
      "id": "giant-covalent.p-soft-high",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "Graphite is soft but has a very high melting point. Why?",
      "options": [
        {
          "text": "Its covalent bonds are weak",
          "feedback": "They're strong."
        },
        {
          "text": "Weak forces between layers let them slide, but strong covalent bonds within layers must break to melt it",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "It is a simple molecule",
          "feedback": "It's a giant structure."
        },
        {
          "text": "It contains water",
          "feedback": "Pure graphite is only carbon."
        }
      ]
    },
    {
      "id": "giant-covalent.p-def-delocal",
      "kind": "written",
      "marks": 1,
      "level": "average",
      "question": "State what is meant by a delocalised electron in graphite.",
      "modelAnswer": "An electron that is not held in a bond and is free to move along the layers.",
      "form": "definition"
    },
    {
      "id": "giant-covalent.p-short-conduct",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "Explain why graphite conducts electricity but diamond does not.",
      "modelAnswer": "In graphite each carbon atom forms only three bonds, so one outer electron per atom is delocalised and free to move along the layers.\nIn diamond all four outer electrons of each carbon are used in bonds, so none are free.",
      "form": "short"
    },
    {
      "id": "giant-covalent.p-short-sio2",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "**Extended:** describe the structure of silicon(IV) oxide.",
      "modelAnswer": "A giant covalent structure in which each silicon atom is bonded to four oxygen atoms\nand each oxygen atom is bonded to two silicon atoms.",
      "form": "short",
      "extended": true
    },
    {
      "id": "giant-covalent.p-desc-electrode",
      "kind": "written",
      "marks": 3,
      "level": "average",
      "question": "Explain, using its structure, why graphite is used for electrodes in electrolysis.",
      "modelAnswer": "Graphite has one delocalised electron per carbon atom, free to move along the layers.\nSo it conducts electricity.\nIt also has a very high melting point (many strong covalent bonds), so it survives hot conditions.",
      "form": "descriptive"
    },
    {
      "id": "giant-covalent.p-desc-sio2",
      "kind": "written",
      "marks": 3,
      "level": "average",
      "question": "**Extended:** explain why silicon(IV) oxide is hard, has a very high melting point and does not conduct electricity.",
      "modelAnswer": "It is a giant covalent structure: a 3D network of strong covalent bonds between Si and O atoms.\nMany strong bonds must be broken to melt it or change its shape, so it is hard with a very high melting point.\nAll outer electrons are used in bonds and there are no ions, so it does not conduct.",
      "form": "descriptive",
      "extended": true
    },
    {
      "id": "giant-covalent.p-prac-pencil",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "Describe how a student could show that the 'lead' in a pencil (graphite) conducts electricity.",
      "modelAnswer": "Connect a pencil lead in a circuit with a battery and a lamp (or ammeter).\nIf the lamp lights (or a current is shown), graphite conducts.",
      "form": "practical"
    },
    {
      "id": "giant-covalent.p-d-diamond",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "The diagram shows part of a giant structure of carbon atoms. Which property does this substance have?",
      "options": [
        {
          "text": "Conducts electricity",
          "feedback": "No delocalised electrons."
        },
        {
          "text": "Soft and slippery",
          "feedback": "That's graphite."
        },
        {
          "text": "Low melting point",
          "feedback": "Many strong bonds."
        },
        {
          "text": "Very hard",
          "correct": true,
          "feedback": "Yes. That's diamond: each C bonded to four others."
        }
      ],
      "figure": {
        "alt": "Part of a giant structure: a central carbon atom joined by four lines to four other carbon atoms arranged around it, each of which is joined to further atoms.",
        "panels": [
          {
            "type": "scene",
            "w": 180,
            "h": 120,
            "items": [
              {
                "circle": [
                  90,
                  60,
                  7
                ],
                "fill": "solid"
              },
              {
                "line": [
                  90,
                  60,
                  90,
                  18
                ]
              },
              {
                "circle": [
                  90,
                  18,
                  7
                ],
                "fill": "solid"
              },
              {
                "line": [
                  90,
                  60,
                  48,
                  88
                ]
              },
              {
                "circle": [
                  48,
                  88,
                  7
                ],
                "fill": "solid"
              },
              {
                "line": [
                  90,
                  60,
                  132,
                  88
                ]
              },
              {
                "circle": [
                  132,
                  88,
                  7
                ],
                "fill": "solid"
              },
              {
                "line": [
                  90,
                  60,
                  90,
                  96
                ]
              },
              {
                "circle": [
                  90,
                  96,
                  7
                ],
                "fill": "solid"
              },
              {
                "line": [
                  60,
                  8,
                  90,
                  18
                ],
                "thin": true
              },
              {
                "line": [
                  120,
                  8,
                  90,
                  18
                ],
                "thin": true
              },
              {
                "line": [
                  20,
                  100,
                  48,
                  88
                ],
                "thin": true
              },
              {
                "line": [
                  60,
                  112,
                  48,
                  88
                ],
                "thin": true
              },
              {
                "line": [
                  150,
                  108,
                  132,
                  88
                ],
                "thin": true
              },
              {
                "line": [
                  160,
                  76,
                  132,
                  88
                ],
                "thin": true
              }
            ]
          }
        ]
      },
      "form": "diagram"
    },
    {
      "id": "giant-covalent.p-st-sio2",
      "kind": "case",
      "marks": 5,
      "level": "average",
      "passage": "**Extended:** sand is mostly silicon(IV) oxide, SiO₂. It melts at about 1700 °C.",
      "parts": [
        {
          "kind": "written",
          "id": "giant-covalent.p-st-sio2-1",
          "question": "Describe the bonding in silicon(IV) oxide.",
          "modelAnswer": "Each silicon atom is covalently bonded to four oxygen atoms.\nEach oxygen atom is covalently bonded to two silicon atoms (a giant 3D network).",
          "marks": 2
        },
        {
          "kind": "written",
          "id": "giant-covalent.p-st-sio2-2",
          "question": "Explain why its melting point is so high.",
          "modelAnswer": "Melting means breaking many strong covalent bonds.\nThis needs a lot of energy.",
          "marks": 2
        },
        {
          "kind": "mcq",
          "id": "giant-covalent.p-st-sio2-3",
          "question": "Which substance has a structure most like silicon(IV) oxide?",
          "options": [
            {
              "text": "Carbon dioxide",
              "feedback": "CO₂ is simple molecular."
            },
            {
              "text": "Graphite",
              "feedback": "Graphite is layered."
            },
            {
              "text": "Sodium chloride",
              "feedback": "That's ionic."
            },
            {
              "text": "Diamond",
              "correct": true,
              "feedback": "Yes. Both are 3D giant covalent networks."
            }
          ]
        }
      ],
      "form": "structured",
      "extended": true
    },
    {
      "id": "giant-covalent.p-co2-sio2",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "**Extended:** carbon dioxide is a gas but silicon(IV) oxide melts at about 1700 °C. Why?",
      "options": [
        {
          "text": "SiO₂ is ionic",
          "feedback": "It's covalent."
        },
        {
          "text": "CO₂ has weaker covalent bonds",
          "feedback": "Its bonds are strong; it has weak intermolecular forces."
        },
        {
          "text": "CO₂ is simple molecular; SiO₂ is giant covalent",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "SiO₂ has delocalised electrons",
          "feedback": "It doesn't."
        }
      ],
      "extended": true
    },
    {
      "id": "giant-covalent.p-graphite-layers",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "What holds the layers of graphite together?",
      "options": [
        {
          "text": "Metallic bonds",
          "feedback": "Graphite isn't a metal."
        },
        {
          "text": "Ionic bonds",
          "feedback": "Graphite has no ions."
        },
        {
          "text": "Strong covalent bonds",
          "feedback": "Those are within the layers."
        },
        {
          "text": "Weak forces between the layers",
          "correct": true,
          "feedback": "Yes."
        }
      ]
    },
    {
      "id": "giant-covalent.p-ratio",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "**Extended:** why is the formula of silicon(IV) oxide SiO₂ even though each Si is bonded to four O atoms?",
      "options": [
        {
          "text": "Silicon has two outer electrons",
          "feedback": "Silicon has four."
        },
        {
          "text": "Each O atom is shared between two Si atoms, so the ratio is 1 Si : 2 O",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "Only two of the bonds are real",
          "feedback": "All four are covalent bonds."
        },
        {
          "text": "It is made of SiO₂ molecules",
          "feedback": "It's a giant structure, with no molecules."
        }
      ],
      "extended": true
    },
    {
      "id": "giant-covalent.p-pencil",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "Why does graphite leave a mark on paper?",
      "options": [
        {
          "text": "It reacts with paper",
          "feedback": "No reaction."
        },
        {
          "text": "It melts on the paper",
          "feedback": "Its melting point is very high."
        },
        {
          "text": "Its covalent bonds break",
          "feedback": "The strong bonds within layers stay."
        },
        {
          "text": "Layers break off easily because the forces between them are weak",
          "correct": true,
          "feedback": "Yes."
        }
      ]
    },
    {
      "id": "giant-covalent.p-electrons-count",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "In graphite, how many of each carbon atom's four outer electrons are used in covalent bonds?",
      "options": [
        {
          "text": "4",
          "feedback": "That's diamond."
        },
        {
          "text": "2",
          "feedback": "Each C bonds to three others."
        },
        {
          "text": "3",
          "correct": true,
          "feedback": "Yes. The fourth is delocalised."
        },
        {
          "text": "1",
          "feedback": "Three bonds use three electrons."
        }
      ]
    },
    {
      "id": "giant-covalent.p-classify",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "A substance does not conduct, is insoluble in water and does not melt below 1500 °C. Which is it most likely to be?",
      "options": [
        {
          "text": "Graphite",
          "feedback": "Graphite conducts."
        },
        {
          "text": "Sodium chloride",
          "feedback": "It melts at 801 °C and dissolves in water."
        },
        {
          "text": "Iodine",
          "feedback": "Iodine is simple molecular."
        },
        {
          "text": "Silicon(IV) oxide",
          "correct": true,
          "feedback": "Yes. Giant covalent."
        }
      ]
    },
    {
      "id": "giant-covalent.p-def-graphite",
      "kind": "written",
      "marks": 1,
      "level": "difficult",
      "question": "Explain why graphite is described as a giant covalent structure even though it is made of layers.",
      "modelAnswer": "Within each layer, a huge number of carbon atoms are joined by strong covalent bonds (no separate molecules).",
      "form": "definition"
    },
    {
      "id": "giant-covalent.p-short-soft",
      "kind": "written",
      "marks": 2,
      "level": "difficult",
      "question": "Graphite is soft, but its melting point is above 3600 °C. Explain both properties.",
      "modelAnswer": "It is soft because the forces between the layers are weak, so the layers slide over each other.\nIts melting point is high because melting needs the many strong covalent bonds within the layers to be broken.",
      "form": "short"
    },
    {
      "id": "giant-covalent.p-short-diamond-sio2",
      "kind": "written",
      "marks": 2,
      "level": "difficult",
      "question": "**Extended:** state two similarities between the structures of diamond and silicon(IV) oxide.",
      "modelAnswer": "Both are giant covalent structures (3D networks of strong covalent bonds).\nIn both, each atom of carbon/silicon is bonded to four other atoms (in a tetrahedral arrangement).",
      "form": "short",
      "extended": true
    },
    {
      "id": "giant-covalent.p-desc-explain-uses",
      "kind": "written",
      "marks": 4,
      "level": "difficult",
      "question": "Explain, in terms of structure and bonding, why diamond is used in drill tips and graphite is used as a lubricant.",
      "modelAnswer": "In diamond each carbon is covalently bonded to four others in a rigid 3D network.\nMany strong bonds must be broken to scratch or deform it, so it is extremely hard: suitable for drill tips.\nIn graphite each carbon is bonded to three others in flat layers with weak forces between the layers.\nThe layers slide over each other easily, so graphite is slippery: suitable as a lubricant.",
      "form": "descriptive"
    },
    {
      "id": "giant-covalent.p-desc-three",
      "kind": "written",
      "marks": 3,
      "level": "difficult",
      "question": "**Extended:** diamond, graphite and silicon(IV) oxide are all giant covalent. Explain why only graphite conducts electricity.",
      "modelAnswer": "In diamond and silicon(IV) oxide, all outer electrons are used in covalent bonds, so none are free to move.\nIn graphite each carbon forms only three bonds, leaving one delocalised electron per atom.\nThese electrons move along the layers and carry charge.",
      "form": "descriptive",
      "extended": true
    },
    {
      "id": "giant-covalent.p-prac-compare",
      "kind": "written",
      "marks": 3,
      "level": "difficult",
      "question": "Describe experiments a student could do to show the differences between samples of graphite and sand (silicon(IV) oxide), giving the expected results.",
      "modelAnswer": "Test each in a circuit with a battery and lamp: graphite conducts (lamp lights); sand doesn't.\nRub each on paper: graphite leaves a mark (soft, layers slide); sand doesn't.\nHeat each strongly in a Bunsen flame: neither melts, showing both have very high melting points.",
      "form": "practical"
    },
    {
      "id": "giant-covalent.p-d-weak",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "In the diagram, what do the dashed lines between the two layers represent?",
      "options": [
        {
          "text": "Weak forces that let the layers slide",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "Ionic bonds",
          "feedback": "Graphite isn't ionic."
        },
        {
          "text": "Delocalised electrons",
          "feedback": "Those move within the layers."
        },
        {
          "text": "Strong covalent bonds",
          "feedback": "Those are within the layers."
        }
      ],
      "figure": {
        "alt": "Two flat layers of carbon atoms seen edge-on, each drawn as a zigzag chain of joined atoms, with dashed lines between the layers labelled 'weak forces'.",
        "panels": [
          {
            "type": "scene",
            "w": 180,
            "h": 105,
            "items": [
              {
                "poly": [
                  [
                    15,
                    20
                  ],
                  [
                    43,
                    34
                  ],
                  [
                    71,
                    20
                  ],
                  [
                    99,
                    34
                  ],
                  [
                    127,
                    20
                  ],
                  [
                    155,
                    34
                  ]
                ]
              },
              {
                "circle": [
                  15,
                  20,
                  4
                ],
                "fill": "solid"
              },
              {
                "circle": [
                  43,
                  34,
                  4
                ],
                "fill": "solid"
              },
              {
                "circle": [
                  71,
                  20,
                  4
                ],
                "fill": "solid"
              },
              {
                "circle": [
                  99,
                  34,
                  4
                ],
                "fill": "solid"
              },
              {
                "circle": [
                  127,
                  20,
                  4
                ],
                "fill": "solid"
              },
              {
                "circle": [
                  155,
                  34,
                  4
                ],
                "fill": "solid"
              },
              {
                "poly": [
                  [
                    15,
                    75
                  ],
                  [
                    43,
                    89
                  ],
                  [
                    71,
                    75
                  ],
                  [
                    99,
                    89
                  ],
                  [
                    127,
                    75
                  ],
                  [
                    155,
                    89
                  ]
                ]
              },
              {
                "circle": [
                  15,
                  75,
                  4
                ],
                "fill": "solid"
              },
              {
                "circle": [
                  43,
                  89,
                  4
                ],
                "fill": "solid"
              },
              {
                "circle": [
                  71,
                  75,
                  4
                ],
                "fill": "solid"
              },
              {
                "circle": [
                  99,
                  89,
                  4
                ],
                "fill": "solid"
              },
              {
                "circle": [
                  127,
                  75,
                  4
                ],
                "fill": "solid"
              },
              {
                "circle": [
                  155,
                  89,
                  4
                ],
                "fill": "solid"
              },
              {
                "line": [
                  29,
                  40,
                  29,
                  70
                ],
                "dashed": true
              },
              {
                "line": [
                  155,
                  40,
                  155,
                  70
                ],
                "dashed": true
              },
              {
                "text": "layer",
                "at": [
                  165,
                  24
                ],
                "anchor": "end"
              },
              {
                "text": "weak forces",
                "at": [
                  92,
                  60
                ],
                "anchor": "middle"
              }
            ]
          }
        ]
      },
      "form": "diagram"
    },
    {
      "id": "giant-covalent.p-st-forms",
      "kind": "case",
      "marks": 6,
      "level": "difficult",
      "passage": "**Extended:** the table compares three substances.\n\n| substance | melting point / °C | conducts when solid |\n|---|---|---|\n| diamond | above 3500 | no |\n| graphite | above 3600 | yes |\n| silicon(IV) oxide | 1710 | no |",
      "parts": [
        {
          "kind": "written",
          "id": "giant-covalent.p-st-forms-1",
          "question": "Explain why all three have very high melting points.",
          "modelAnswer": "They are giant covalent structures.\nMelting needs many strong covalent bonds to be broken, needing a lot of energy.",
          "marks": 2
        },
        {
          "kind": "written",
          "id": "giant-covalent.p-st-forms-2",
          "question": "Explain why graphite conducts but diamond does not.",
          "modelAnswer": "In graphite each C forms three bonds, leaving one delocalised electron free to move along the layers.\nIn diamond all four outer electrons are in bonds, so no electrons are free.",
          "marks": 2
        },
        {
          "kind": "mcq",
          "id": "giant-covalent.p-st-forms-3",
          "question": "In silicon(IV) oxide, each oxygen atom is bonded to how many silicon atoms?",
          "options": [
            {
              "text": "1",
              "feedback": "Each O bridges two Si atoms."
            },
            {
              "text": "2",
              "correct": true,
              "feedback": "Yes."
            },
            {
              "text": "3",
              "feedback": "Two."
            },
            {
              "text": "4",
              "feedback": "Each Si bonds to 4 O."
            }
          ]
        },
        {
          "kind": "written",
          "id": "giant-covalent.p-st-forms-4",
          "question": "Suggest a use of diamond that depends on its hardness.",
          "modelAnswer": "Cutting tools (drill tips, glass cutters).",
          "marks": 1
        }
      ],
      "form": "structured",
      "extended": true
    },
  ],
  // practice-bank:end
};
