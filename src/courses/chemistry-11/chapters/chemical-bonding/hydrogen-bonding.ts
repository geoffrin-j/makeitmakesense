import type { Topic } from "../../schema";
import { ar } from "../shared";

export const hydrogenBonding: Topic = {
  id: "hydrogen-bonding",
  title: "Hydrogen bonding",
  summary: "Water should be a gas at room temperature. A special attraction between molecules keeps it liquid.",
  minutes: 11,
  screens: [
    {
      type: "hook",
      messages: [
        "Water ($\\ce{H2O}$, molar mass 18) boils at 100 °C. Hydrogen sulphide ($\\ce{H2S}$, molar mass 34, the rotten-egg gas) boils at about −60 °C.",
        "Heavier molecules usually boil at higher temperatures. Here it's the other way round.",
      ],
      question: {
        kind: "mcq",
        id: "hydrogen-bonding.water",
        question: "Why does water boil so high?",
        options: [
          {
            text: "Strong attractions between water molecules have to be overcome",
            correct: true,
            feedback: "Yes. Water molecules hold on to each other through hydrogen bonds.",
          },
          { text: "Boiling breaks the O–H bonds inside each molecule", feedback: "Steam is still $\\ce{H2O}$. Boiling separates molecules; it doesn't break them apart." },
          { text: "Water is an ionic compound", feedback: "Water is covalent. The extra attraction is between its polar molecules." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "When hydrogen is bonded to a very electronegative atom (F, O or N), the bond is so polar that H carries a strong δ+.",
        "That bare-ish hydrogen is attracted to a lone pair on an F, O or N atom of a **neighbouring** molecule. It's written with a dotted line: $\\ce{H-F}\\cdots\\ce{H-F}$.",
      ],
    },
    {
      type: "name-it",
      term: "Hydrogen bond",
      statement:
        "A hydrogen bond is the attractive force that binds the hydrogen atom of one molecule (already bonded to F, O or N) to the electronegative atom (F, O or N) of another molecule. It is much weaker than a covalent bond, but stronger than ordinary attractions between molecules.",
    },
    {
      type: "predict",
      messages: ["Hydrogen bonds need H attached to F, O or N, and a lone pair on F, O or N nearby."],
      question: {
        kind: "mcq",
        id: "hydrogen-bonding.which",
        question: "Which of these forms hydrogen bonds between its molecules?",
        options: [
          { text: "$\\ce{CH4}$", feedback: "Carbon isn't electronegative enough, and has no lone pair." },
          { text: "$\\ce{NH3}$", correct: true, feedback: "Yes. N–H bonds are very polar and N has a lone pair." },
          { text: "$\\ce{HCl}$", feedback: "Chlorine is electronegative but large; it doesn't form significant hydrogen bonds. Only F, O, N count." },
          { text: "$\\ce{H2S}$", feedback: "Sulphur isn't electronegative enough. That's why $\\ce{H2S}$ is a gas." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "**Intermolecular** hydrogen bonds form between different molecules: water, HF, alcohols. They raise boiling points and solubility.",
        "**Intramolecular** hydrogen bonds form inside one molecule, e.g. **o-nitrophenol**, where the O–H sits right next to the $\\ce{NO2}$ group. Since its molecules don't bind to each other as much, it's more volatile than p-nitrophenol.",
      ],
    },
    {
      type: "trap",
      messages: ["Hydrogen bonding depends on the physical state."],
      question: {
        kind: "mcq",
        id: "hydrogen-bonding.state",
        question: "In which state is hydrogen bonding strongest?",
        options: [
          { text: "Gas", feedback: "In a gas, molecules are far apart and hardly interact." },
          { text: "Liquid", feedback: "Liquids have hydrogen bonds, but they keep breaking and re-forming as molecules move." },
          { text: "Solid", correct: true, feedback: "Yes. Molecules are held in fixed positions, so hydrogen bonding is maximum." },
        ],
      },
      after: ["In ice, hydrogen bonds hold the molecules in an open cage-like arrangement. That's why ice is less dense than water, and floats."],
    },
    {
      type: "worked",
      problem: "Explain the order of boiling points: $\\ce{H2O}$ (100 °C) > HF (20 °C) > $\\ce{NH3}$ (−33 °C).",
      steps: [
        "All three form intermolecular hydrogen bonds, which is why they all boil far higher than $\\ce{CH4}$ (−162 °C).",
        "F is the most electronegative, so a single H···F bond is the strongest. But each HF molecule has only one H to donate, so it forms chains.",
        "Each $\\ce{H2O}$ has two H atoms and two lone pairs, so it can form up to four hydrogen bonds: a 3D network that takes more energy to break.",
        "N is the least electronegative of the three and has just one lone pair, so $\\ce{NH3}$'s hydrogen bonds are the weakest.",
      ],
      answer: "Water wins on the **number** of hydrogen bonds; HF has the strongest **individual** bonds; ammonia's are weakest.",
    },
    {
      type: "explain-it",
      id: "hydrogen-bonding.explain-hf",
      prompt: "HF (molar mass 20) has a much higher boiling point than HCl (molar mass 36.5). Explain.",
      modelAnswer:
        "Fluorine is very small and highly electronegative, so the H–F bond is very polar and HF molecules form strong intermolecular hydrogen bonds (H–F···H–F). Extra energy is needed to break these attractions before HF can boil. Chlorine is larger and less electronegative, so HCl does not form significant hydrogen bonds and boils at a lower temperature despite its higher molar mass.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "1-mark",
          kind: "written",
          id: "hydrogen-bonding.exam-types",
          question: "Name the two types of hydrogen bond, with one example of each.",
          modelAnswer: "Intermolecular: between water molecules (or HF, alcohols). Intramolecular: in o-nitrophenol.",
        },
        {
          format: "assertion-reason",
          kind: "mcq",
          id: "hydrogen-bonding.exam-ar-nitrophenol",
          question:
            "**Assertion (A):** o-Nitrophenol is more volatile than p-nitrophenol.\n**Reason (R):** o-Nitrophenol has intramolecular hydrogen bonding, while p-nitrophenol has intermolecular hydrogen bonding.",
          options: ar(0, [
            "Correct. Intramolecular H-bonds don't hold separate molecules together, so o-nitrophenol escapes more easily.",
            "R is the explanation of A.",
            "R is true: in the ortho isomer the groups are close enough to bond within the molecule.",
            "A is true: o-nitrophenol is steam volatile.",
          ]),
        },
        {
          format: "short-answer",
          kind: "written",
          id: "hydrogen-bonding.exam-cause",
          question: "What are the conditions needed for hydrogen bonding?",
          modelAnswer:
            "(1) Hydrogen must be covalently bonded to a small, highly electronegative atom (F, O or N), making it strongly δ+.\n(2) A small, highly electronegative atom with a lone pair (F, O or N) must be present on a neighbouring molecule (or within the same molecule) to attract it.",
        },
        {
          format: "challenge",
          kind: "mcq",
          id: "hydrogen-bonding.exam-boiling",
          question: "Which order of boiling points is correct?",
          options: [
            { text: "$\\ce{H2O} > \\ce{H2S}$", correct: true, feedback: "Yes. Water's hydrogen bonds outweigh $\\ce{H2S}$'s larger mass." },
            { text: "$\\ce{H2S} > \\ce{H2O}$", feedback: "Mass alone would predict this, but hydrogen bonding in water wins." },
            { text: "$\\ce{H2O} = \\ce{H2S}$", feedback: "They differ by about 160 °C." },
          ],
        },
      ],
    },
    {
      type: "cheatsheet",
      definitions: [
        {
          term: "Hydrogen bond",
          meaning: "The attractive force between a hydrogen atom bonded to F, O or N in one molecule and an F, O or N atom of another (or the same) molecule.",
        },
        { term: "Intermolecular H-bond", meaning: "Between two different molecules of the same or different compounds (water, HF, alcohols)." },
        { term: "Intramolecular H-bond", meaning: "Within the same molecule (o-nitrophenol)." },
      ],
      points: [
        "Needs H attached to F, O or N, and a lone pair on F, O or N nearby.",
        "Shown with a dotted line: H–F···H–F.",
        "Much weaker than a covalent bond; stronger than ordinary intermolecular forces.",
        "Strength: solid > liquid > gas.",
        "Effects: high boiling points of $\\ce{H2O}$, HF, $\\ce{NH3}$; ice floats (open structure).",
        "o-Nitrophenol (intramolecular) is more volatile than p-nitrophenol (intermolecular).",
      ],
      mistakes: [
        "Don't say C–H forms hydrogen bonds.",
        "Don't confuse intramolecular H-bonding (o-nitrophenol) with intermolecular.",
      ],
      examTips: [
        "In 'why does X boil higher' answers, name hydrogen bonding and say it is **intermolecular**.",
        "Boiling breaks hydrogen bonds between molecules, not covalent bonds within them.",
      ],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "hydrogen-bonding.p-strongest",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "Hydrogen bonding is strongest in",
      "options": [
        {
          "text": "$\\ce{CH4}$",
          "feedback": "C–H bonds aren't polar enough."
        },
        {
          "text": "$\\ce{HCl}$",
          "feedback": "Cl is too large and less electronegative."
        },
        {
          "text": "$\\ce{HF}$",
          "correct": true,
          "feedback": "F is the most electronegative atom."
        },
        {
          "text": "$\\ce{H2S}$",
          "feedback": "S doesn't form significant H-bonds."
        }
      ]
    },
    {
      "id": "hydrogen-bonding.p-case-hbond",
      "kind": "case",
      "marks": 4,
      "level": "easy",
      "passage": "A hydrogen bond is an attraction between a hydrogen atom bonded to a highly electronegative atom (F, O or N) and a lone pair on another such atom. It is much weaker than a covalent bond but strongly affects physical properties.",
      "parts": [
        {
          "kind": "mcq",
          "id": "hydrogen-bonding.p-case-hbond-1",
          "question": "A hydrogen bond forms when hydrogen is bonded to",
          "options": [
            {
              "text": "any atom",
              "feedback": "Only highly electronegative atoms."
            },
            {
              "text": "a metal",
              "feedback": "It needs F, O or N."
            },
            {
              "text": "carbon",
              "feedback": "C–H isn't polar enough."
            },
            {
              "text": "F, O or N",
              "correct": true,
              "feedback": "Small, very electronegative atoms."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "hydrogen-bonding.p-case-hbond-2",
          "question": "HF has a much higher boiling point than HCl because",
          "options": [
            {
              "text": "HF has a larger molar mass",
              "feedback": "HCl is heavier."
            },
            {
              "text": "HCl is ionic",
              "feedback": "HCl is covalent."
            },
            {
              "text": "HF molecules are linked by hydrogen bonds",
              "correct": true,
              "feedback": "Extra energy is needed to break them."
            },
            {
              "text": "HF molecules are larger",
              "feedback": "They're smaller."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "hydrogen-bonding.p-case-hbond-3",
          "question": "Ice floats on water because",
          "options": [
            {
              "text": "water molecules are heavier in ice",
              "feedback": "The structure is more open."
            },
            {
              "text": "hydrogen bonds hold its molecules in an open structure",
              "correct": true,
              "feedback": "So ice is less dense than water."
            },
            {
              "text": "ice has trapped air",
              "feedback": "It's the open hydrogen-bonded structure."
            },
            {
              "text": "ice is a different substance",
              "feedback": "It's the same substance."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "hydrogen-bonding.p-case-hbond-4",
          "question": "A hydrogen bond within the same molecule is called",
          "options": [
            {
              "text": "covalent",
              "feedback": "It's a weak attraction."
            },
            {
              "text": "intermolecular",
              "feedback": "That's between molecules."
            },
            {
              "text": "intramolecular",
              "correct": true,
              "feedback": "Within one molecule."
            },
            {
              "text": "ionic",
              "feedback": "It's still a hydrogen bond."
            }
          ]
        }
      ]
    },
    {
      "id": "hydrogen-bonding.p-hb-full",
      "kind": "written",
      "marks": 5,
      "level": "average",
      "question": "(a) What is a hydrogen bond, and what are its two types? (b) Explain why HF boils at a much higher temperature than HCl. (c) Why does ethanol boil far higher than its isomer dimethyl ether? (d) Why are lower alcohols soluble in water?",
      "modelAnswer": "(a) A hydrogen bond is an attraction between a hydrogen atom bonded to a highly electronegative atom (F, O, N) and a lone pair on another such atom.\nIt is intermolecular when it joins different molecules, and intramolecular when it forms within one molecule.\n(b) HF molecules are linked by strong hydrogen bonds, which must be broken on boiling; HCl has only weak dipole–dipole forces.\n(c) Ethanol has an O–H group and forms hydrogen bonds between molecules, while dimethyl ether has no O–H and cannot.\n(d) Lower alcohols form hydrogen bonds with water molecules, so they mix with water."
    },
    {
      "id": "hydrogen-bonding.p-ar-strength",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "**Assertion (A):** Hydrogen bonds are stronger than covalent bonds.\n**Reason (R):** A hydrogen bond is a strong dipole–dipole attraction involving H bonded to F, O or N.",
      "options": [
        {
          "text": "Both A and R are true, and R is the correct explanation of A.",
          "feedback": "A is false."
        },
        {
          "text": "Both A and R are true, but R is not the correct explanation of A.",
          "feedback": "A is false."
        },
        {
          "text": "A is true, but R is false.",
          "feedback": "A is false: hydrogen bonds are much weaker than covalent bonds."
        },
        {
          "text": "A is false, but R is true.",
          "correct": true,
          "feedback": "Correct. A is false, but R is true."
        }
      ],
      "form": "assertion-reason"
    },
  ],
  // practice-bank:end
};
