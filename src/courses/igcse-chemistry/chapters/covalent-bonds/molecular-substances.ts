import type { Topic } from "../../schema";

export const molecularSubstances: Topic = {
  id: "molecular-substances",
  title: "Properties of simple molecular substances",
  summary: "Water boils at 100 °C, but salt doesn't melt until 801 °C, though both have strong bonds. Why simple molecular substances have low melting points and don't conduct.",
  minutes: 12,
  screens: [
    {
      type: "hook",
      messages: ["The covalent bonds inside a water molecule are very strong. Yet water boils at only 100 °C."],
      question: {
        kind: "mcq",
        id: "molecular-substances.boil",
        question: "When water boils, what is overcome?",
        options: [
          { text: "The weak forces between the molecules, not the covalent bonds inside them", correct: true, feedback: "Yes. Steam is still H₂O molecules; they've just moved apart." },
          { text: "The covalent bonds between H and O", feedback: "If those broke, you'd get hydrogen and oxygen, not steam." },
          { text: "Ionic bonds", feedback: "Water is covalent." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "Substances made of **simple molecules** (water, methane, carbon dioxide, chlorine) have **low melting points and boiling points**: many are liquids or gases at room temperature. They also have **poor electrical conductivity**.",
      ],
    },
    {
      type: "name-it",
      term: "Intermolecular forces",
      statement: "Extended: simple molecular substances have weak intermolecular forces between their molecules. Little energy is needed to overcome these, so melting and boiling points are low. The strong covalent bonds within the molecules are not broken.",
    },
    {
      type: "predict",
      question: {
        kind: "mcq",
        id: "molecular-substances.conduct",
        question: "Why doesn't liquid water (when pure) or ethanol conduct electricity well?",
        options: [
          { text: "Their molecules have no overall charge, and there are no free electrons or ions", correct: true, feedback: "Yes. Nothing charged can move to carry a current." },
          { text: "They are too cold", feedback: "Temperature isn't the reason; there are no mobile charged particles." },
          { text: "Their covalent bonds are too weak", feedback: "The bonds are strong; the molecules are just uncharged." },
        ],
      },
    },
    {
      type: "trap",
      messages: ["**Extended:** a student writes: \"methane has a low boiling point because its covalent bonds are weak.\""],
      question: {
        kind: "mcq",
        id: "molecular-substances.weak",
        question: "Correct the explanation.",
        options: [
          { text: "The intermolecular forces between methane molecules are weak; the covalent bonds are strong and don't break", correct: true, feedback: "Yes. This is the most common mistake in this topic." },
          { text: "Methane is ionic", feedback: "It's covalent." },
          { text: "Methane molecules are very heavy", feedback: "They are light; the forces between them are weak." },
          { text: "Nothing is wrong", feedback: "Boiling doesn't break covalent bonds." },
        ],
      },
    },
    {
      type: "explain-it",
      id: "molecular-substances.teach",
      prompt: "Teach it: compare the melting points and electrical conductivity of sodium chloride and chlorine, and explain the differences.",
      modelAnswer:
        "Sodium chloride has a high melting point: it is a giant ionic lattice with strong electrostatic attractions between many ions, needing a lot of energy to overcome. Chlorine has a very low melting point: it is made of simple Cl₂ molecules with weak intermolecular forces, which need little energy to overcome (the covalent bonds don't break). Sodium chloride conducts when molten or dissolved, because its ions can move; chlorine doesn't conduct in any state, because its molecules have no charge and there are no free ions or electrons.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "mcq",
          kind: "mcq",
          id: "molecular-substances.exam-which",
          question: "A substance melts at −23 °C and does not conduct electricity in any state. What is it likely to be?",
          options: [
            { text: "A simple molecular substance", correct: true, feedback: "Yes." },
            { text: "An ionic compound", feedback: "Ionic compounds have high melting points and conduct when molten." },
            { text: "A metal", feedback: "Metals conduct." },
            { text: "A giant covalent structure", feedback: "Those have very high melting points." },
          ],
        },
        {
          format: "structured",
          kind: "written",
          id: "molecular-substances.exam-properties",
          question: "Describe two properties of simple molecular compounds. [2]",
          modelAnswer: "They have low melting points and boiling points.\nThey have poor electrical conductivity (they don't conduct).",
        },
        {
          format: "structured",
          kind: "written",
          id: "molecular-substances.exam-explain",
          question: "**Extended:** explain why carbon dioxide is a gas at room temperature. [2]",
          modelAnswer: "There are weak intermolecular forces between carbon dioxide molecules.\nVery little energy is needed to overcome them, so its boiling point is below room temperature.",
        },
      ],
    },
    {
      type: "cheatsheet",
      definitions: [{ term: "Intermolecular forces", meaning: "Extended: weak forces of attraction between molecules." }],
      points: [
        "Simple molecular substances: low melting and boiling points; poor electrical conductivity.",
        "Extended: low melting/boiling points because the intermolecular forces are weak (covalent bonds are not broken).",
        "Extended: no conduction because molecules are uncharged: no free ions or electrons.",
      ],
      mistakes: [
        "Don't say covalent bonds break when a molecular substance melts or boils.",
      ],
      examTips: [
        "Always say \"weak intermolecular forces\" (or forces between molecules), never \"weak covalent bonds\".",
      ],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "molecular-substances.p-low",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "Which property is typical of simple molecular substances?",
      "options": [
        {
          "text": "Conducts when molten",
          "feedback": "They have no ions."
        },
        {
          "text": "Low melting point",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "Conducts when solid",
          "feedback": "They don't conduct."
        },
        {
          "text": "Very high melting point",
          "feedback": "That's giant structures."
        }
      ]
    },
    {
      "id": "molecular-substances.p-gas",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "Which substance is simple molecular?",
      "options": [
        {
          "text": "Copper",
          "feedback": "Metallic."
        },
        {
          "text": "Sodium chloride",
          "feedback": "Ionic."
        },
        {
          "text": "Methane, CH₄",
          "correct": true,
          "feedback": "Yes. Small separate molecules."
        },
        {
          "text": "Diamond",
          "feedback": "Giant covalent."
        }
      ]
    },
    {
      "id": "molecular-substances.p-short-props",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "State two properties of simple molecular substances.",
      "modelAnswer": "Low melting points and boiling points.\nPoor electrical conductivity (they don't conduct).",
      "form": "short"
    },
    {
      "id": "molecular-substances.p-desc-states",
      "kind": "written",
      "marks": 3,
      "level": "easy",
      "question": "Water, methane and chlorine are simple molecular substances. Describe their melting points, boiling points and electrical conductivity, and state their physical states at room temperature.",
      "modelAnswer": "They have low melting points and boiling points.\nThey are poor conductors of electricity.\nAt room temperature water is a liquid; methane and chlorine are gases.",
      "form": "descriptive"
    },
    {
      "id": "molecular-substances.p-prac-conduct",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "Describe how you could show that pure ethanol, a simple molecular liquid, does not conduct electricity.",
      "modelAnswer": "Put two electrodes into the ethanol in a circuit with a power supply and a lamp (or ammeter).\nThe lamp does not light (no current), so ethanol does not conduct.",
      "form": "practical"
    },
    {
      "id": "molecular-substances.p-st-table",
      "kind": "case",
      "marks": 6,
      "level": "easy",
      "passage": "The table shows the properties of four substances.\n\n| substance | melting point / °C | conducts when solid | conducts when molten |\n|---|---|---|---|\n| A | −182 | no | no |\n| B | 801 | no | yes |\n| C | 1083 | yes | yes |\n| D | 0 | no | no |",
      "parts": [
        {
          "kind": "grid",
          "id": "molecular-substances.p-st-table-1",
          "question": "Tick (✓) the type of structure of each substance.",
          "columns": [
            "Simple molecular",
            "Ionic",
            "Metallic"
          ],
          "rows": [
            {
              "label": "A",
              "answer": [
                0
              ]
            },
            {
              "label": "B",
              "answer": [
                1
              ]
            },
            {
              "label": "C",
              "answer": [
                2
              ]
            },
            {
              "label": "D",
              "answer": [
                0
              ]
            }
          ],
          "explanation": "A and D: low melting points, never conduct (simple molecular). B: conducts only when molten (ionic). C: conducts when solid (metal).",
          "marks": 4
        },
        {
          "kind": "written",
          "id": "molecular-substances.p-st-table-2",
          "question": "Substance D is water. Explain why it has a low melting point.",
          "modelAnswer": "It is made of simple molecules with weak forces between them, which need little energy to overcome.",
          "marks": 1
        },
        {
          "kind": "written",
          "id": "molecular-substances.p-st-table-3",
          "question": "Explain why A does not conduct electricity in any state.",
          "modelAnswer": "Its molecules have no charge, and there are no free ions or electrons.",
          "marks": 1
        }
      ],
      "form": "structured"
    },
    {
      "id": "molecular-substances.p-boil",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "**Extended:** what happens to the molecules when liquid bromine, Br₂, boils?",
      "options": [
        {
          "text": "The weak intermolecular forces are overcome and the molecules separate",
          "correct": true,
          "feedback": "Yes. Br₂ molecules stay intact."
        },
        {
          "text": "The molecules become ions",
          "feedback": "Boiling doesn't make ions."
        },
        {
          "text": "The Br–Br covalent bonds break",
          "feedback": "Then bromine atoms would form."
        },
        {
          "text": "Electrons become delocalised",
          "feedback": "That doesn't happen."
        }
      ],
      "extended": true
    },
    {
      "id": "molecular-substances.p-conduct",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "**Extended:** why do simple molecular substances not conduct electricity?",
      "options": [
        {
          "text": "Their molecules have no overall charge and there are no free electrons",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "Their ions are fixed",
          "feedback": "They don't contain ions."
        },
        {
          "text": "They are always gases",
          "feedback": "Many are liquids or solids."
        },
        {
          "text": "Their covalent bonds are weak",
          "feedback": "Covalent bonds are strong; charge carriers are missing."
        }
      ],
      "extended": true
    },
    {
      "id": "molecular-substances.p-def-imf",
      "kind": "written",
      "marks": 1,
      "level": "average",
      "question": "**Extended:** state what is meant by intermolecular forces.",
      "modelAnswer": "Weak forces of attraction between molecules.",
      "form": "definition",
      "extended": true
    },
    {
      "id": "molecular-substances.p-short-weak",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "**Extended:** a student writes: 'methane boils at −162 °C because its covalent bonds are weak'. Correct the statement.",
      "modelAnswer": "The covalent bonds within methane molecules are strong and don't break when it boils.\nMethane boils at a low temperature because the intermolecular forces between molecules are weak.",
      "form": "short",
      "extended": true
    },
    {
      "id": "molecular-substances.p-desc-explain",
      "kind": "written",
      "marks": 3,
      "level": "average",
      "question": "**Extended:** explain, in terms of structure and bonding, why chlorine is a gas at room temperature and does not conduct electricity.",
      "modelAnswer": "Chlorine is made of simple Cl₂ molecules with weak intermolecular forces between them.\nLittle energy is needed to overcome these forces, so its boiling point is below room temperature.\nThe molecules have no overall charge and there are no free electrons or ions, so it does not conduct.",
      "form": "descriptive",
      "extended": true
    },
    {
      "id": "molecular-substances.p-x-mp",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "A student measures the melting point of a white solid as 80 °C. What does this suggest?",
      "options": [
        {
          "text": "It is giant covalent",
          "feedback": "Those melt at very high temperatures."
        },
        {
          "text": "It is ionic",
          "feedback": "Ionic compounds melt at hundreds of °C."
        },
        {
          "text": "It is a simple molecular substance",
          "correct": true,
          "feedback": "Yes. Low melting point."
        },
        {
          "text": "It is a metal",
          "feedback": "Metals are rarely white solids that melt so low."
        }
      ],
      "form": "practical"
    },
    {
      "id": "molecular-substances.p-st-methane",
      "kind": "case",
      "marks": 5,
      "level": "average",
      "passage": "**Extended:** methane, CH₄, melts at −182 °C. Diamond, also made of carbon atoms joined by covalent bonds, does not melt below 3500 °C.",
      "parts": [
        {
          "kind": "written",
          "id": "molecular-substances.p-st-methane-1",
          "question": "Explain why methane has a low melting point.",
          "modelAnswer": "Methane is made of simple molecules with weak intermolecular forces.\nLittle energy is needed to overcome them (the covalent bonds don't break).",
          "marks": 2
        },
        {
          "kind": "written",
          "id": "molecular-substances.p-st-methane-2",
          "question": "Explain why diamond has a very high melting point.",
          "modelAnswer": "Diamond is a giant covalent structure; melting means breaking many strong covalent bonds.\nThis needs a lot of energy.",
          "marks": 2
        },
        {
          "kind": "mcq",
          "id": "molecular-substances.p-st-methane-3",
          "question": "What is overcome when methane melts?",
          "options": [
            {
              "text": "C–H covalent bonds",
              "feedback": "They stay intact."
            },
            {
              "text": "Weak intermolecular forces",
              "correct": true,
              "feedback": "Yes."
            },
            {
              "text": "Metallic bonds",
              "feedback": "Methane is covalent."
            },
            {
              "text": "Ionic bonds",
              "feedback": "Methane is covalent."
            }
          ]
        }
      ],
      "form": "structured",
      "extended": true
    },
    {
      "id": "molecular-substances.p-mass",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "**Extended:** chlorine (Cl₂) boils at −34 °C and bromine (Br₂) at 59 °C. What is the best explanation?",
      "options": [
        {
          "text": "Bromine has delocalised electrons",
          "feedback": "It doesn't."
        },
        {
          "text": "Bromine is ionic",
          "feedback": "Both are covalent."
        },
        {
          "text": "The intermolecular forces between Br₂ molecules are stronger",
          "correct": true,
          "feedback": "Yes. Larger molecules have stronger intermolecular forces."
        },
        {
          "text": "The Br–Br bond is stronger",
          "feedback": "Boiling doesn't break covalent bonds."
        }
      ],
      "extended": true
    },
    {
      "id": "molecular-substances.p-solution",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "Sugar dissolves in water, but the solution does not conduct. Why?",
      "options": [
        {
          "text": "Sugar is made of uncharged molecules, so no ions are formed",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "Water stops all conduction",
          "feedback": "Salt solution conducts."
        },
        {
          "text": "Sugar's covalent bonds break in water",
          "feedback": "They don't; molecules just spread out."
        },
        {
          "text": "Sugar forms ions that don't move",
          "feedback": "Sugar forms no ions."
        }
      ]
    },
    {
      "id": "molecular-substances.p-def-simple",
      "kind": "written",
      "marks": 1,
      "level": "difficult",
      "question": "State what is meant by a simple molecular substance.",
      "modelAnswer": "A substance made of small, separate molecules (with weak forces between them).",
      "form": "definition"
    },
    {
      "id": "molecular-substances.p-short-water",
      "kind": "written",
      "marks": 2,
      "level": "difficult",
      "question": "**Extended:** when water is boiled, steam is produced and not hydrogen and oxygen. Explain why.",
      "modelAnswer": "Boiling only overcomes the weak intermolecular forces between water molecules.\nThe strong covalent bonds within the molecules are not broken, so the molecules stay as H₂O.",
      "form": "short",
      "extended": true
    },
    {
      "id": "molecular-substances.p-desc-compare",
      "kind": "written",
      "marks": 4,
      "level": "difficult",
      "question": "**Extended:** sodium chloride melts at 801 °C; hydrogen chloride melts at −114 °C. Explain this difference in terms of structure and bonding.",
      "modelAnswer": "Sodium chloride has a giant ionic lattice with strong electrostatic attractions between oppositely charged ions.\nA lot of energy is needed to overcome these many strong attractions, so its melting point is high.\nHydrogen chloride is made of simple molecules with weak intermolecular forces between them.\nLittle energy is needed to overcome these, and the covalent bonds don't break, so its melting point is low.",
      "form": "descriptive",
      "extended": true
    },
    {
      "id": "molecular-substances.p-x-identify",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "A colourless liquid boils at 78 °C and does not conduct. A student wants to confirm it is a pure simple molecular substance. What should they do?",
      "options": [
        {
          "text": "Freeze it and test the solid's conductivity",
          "feedback": "Simple molecular solids don't conduct anyway."
        },
        {
          "text": "Test its conductivity again when hot",
          "feedback": "That won't show purity."
        },
        {
          "text": "Measure its boiling point accurately and check it boils at one fixed temperature",
          "correct": true,
          "feedback": "Yes. A pure substance has a sharp, fixed boiling point."
        },
        {
          "text": "Add salt and test conductivity",
          "feedback": "That tests the salt."
        }
      ],
      "form": "practical"
    },
    {
      "id": "molecular-substances.p-st-data",
      "kind": "case",
      "marks": 5,
      "level": "difficult",
      "passage": "**Extended:** the table gives the boiling points of some simple molecular substances.\n\n| substance | formula | boiling point / °C |\n|---|---|---|\n| methane | CH₄ | −162 |\n| ammonia | NH₃ | −33 |\n| water | H₂O | 100 |",
      "parts": [
        {
          "kind": "written",
          "id": "molecular-substances.p-st-data-1",
          "question": "State which substances are gases at 25 °C.",
          "modelAnswer": "Methane and ammonia.",
          "marks": 1
        },
        {
          "kind": "written",
          "id": "molecular-substances.p-st-data-2",
          "question": "Explain why all three have relatively low boiling points.",
          "modelAnswer": "They are made of simple molecules.\nOnly weak intermolecular forces must be overcome to boil them (no covalent bonds break).",
          "marks": 2
        },
        {
          "kind": "written",
          "id": "molecular-substances.p-st-data-3",
          "question": "Suggest what the data show about the intermolecular forces in water compared with methane.",
          "modelAnswer": "The intermolecular forces in water are stronger than those in methane.",
          "marks": 1
        },
        {
          "kind": "mcq",
          "id": "molecular-substances.p-st-data-4",
          "question": "Why does none of them conduct electricity as a liquid?",
          "options": [
            {
              "text": "They are too cold",
              "feedback": "Temperature isn't the reason."
            },
            {
              "text": "Their ions are fixed",
              "feedback": "They have no ions."
            },
            {
              "text": "Their covalent bonds are too strong",
              "feedback": "Bond strength isn't the reason."
            },
            {
              "text": "Their molecules are uncharged; no free ions or electrons",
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
