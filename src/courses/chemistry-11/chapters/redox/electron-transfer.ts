import type { Topic } from "../../schema";
import { ar } from "../shared";

export const electronTransfer: Topic = {
  id: "electron-transfer",
  title: "Oxidation and reduction as electron transfer",
  summary: "Drop a zinc strip into blue copper sulphate: the blue fades and copper appears. Electrons have changed hands.",
  minutes: 12,
  screens: [
    {
      type: "hook",
      messages: [
        "Put a zinc rod in blue copper sulphate solution. After an hour, the blue colour fades and reddish copper coats the rod.",
      ],
      question: {
        kind: "mcq",
        id: "electron-transfer.zinc",
        question: "What has happened?",
        options: [
          {
            text: "Zinc atoms gave electrons to copper ions",
            correct: true,
            feedback: "Yes. $\\ce{Zn -> Zn^2+ + 2e-}$ and $\\ce{Cu^2+ + 2e- -> Cu}$. Zinc dissolves; copper deposits.",
          },
          { text: "Copper atoms gave electrons to zinc", feedback: "The copper was present as Cu²⁺ ions; they **gained** electrons to become copper metal." },
          { text: "The zinc just got coated with paint-like copper", feedback: "The zinc rod actually dissolves as Zn²⁺, while Cu²⁺ ions become metal. It's a chemical change." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "Classically, **oxidation** meant adding oxygen (or an electronegative element) or removing hydrogen; **reduction** was the reverse. Burning magnesium is oxidation: $\\ce{2Mg + O2 -> 2MgO}$.",
        "A more general view: in $\\ce{2Na + Cl2 -> 2NaCl}$ no oxygen is involved, but sodium still loses electrons and chlorine gains them.",
      ],
    },
    {
      type: "name-it",
      term: "Redox in terms of electrons",
      statement:
        "**Oxidation** is the loss of electrons; **reduction** is the gain of electrons. They always happen together: a **redox** reaction. The species that accepts electrons is the **oxidising agent** (it gets reduced); the species that donates electrons is the **reducing agent** (it gets oxidised).",
    },
    {
      type: "worked",
      problem: "Magnesium ribbon burns in oxygen: $\\ce{2Mg + O2 -> 2MgO}$. Write the two half-reactions and name the oxidising and reducing agents.",
      steps: [
        "MgO is ionic: $\\ce{Mg^2+}$ and $\\ce{O^2-}$. So each Mg loses two electrons: $\\ce{2Mg -> 2Mg^2+ + 4e-}$. That's **oxidation**.",
        "Each O atom gains two: $\\ce{O2 + 4e- -> 2O^2-}$. That's **reduction**.",
        "Electrons lost (4) = electrons gained (4).",
        "$\\ce{O2}$ takes the electrons, so it's the **oxidising agent**. Mg gives them, so it's the **reducing agent**.",
      ],
      answer: "Oxidation: Mg → Mg²⁺ + 2e⁻. Reduction: O₂ + 4e⁻ → 2O²⁻. Oxidising agent O₂; reducing agent Mg.",
    },
    {
      type: "trap",
      messages: ["$\\ce{Zn(s) + Cu^2+(aq) -> Zn^2+(aq) + Cu(s)}$."],
      question: {
        kind: "mcq",
        id: "electron-transfer.agent",
        question: "Which is the oxidising agent?",
        options: [
          { text: "Zn, because it is oxidised", feedback: "Zinc is oxidised, which makes it the **reducing** agent. The oxidising agent is the one that gets reduced." },
          { text: "$\\ce{Cu^2+}$", correct: true, feedback: "Yes. It accepts electrons (is reduced) and so oxidises zinc." },
          { text: "$\\ce{Zn^2+}$", feedback: "Zn²⁺ is a product. Look at the reactants: which one takes electrons?" },
        ],
      },
    },
    {
      type: "predict",
      messages: ["Now put a copper rod into zinc sulphate solution."],
      question: {
        kind: "mcq",
        id: "electron-transfer.reverse",
        question: "Will copper displace zinc?",
        options: [
          { text: "No reaction", correct: true, feedback: "Yes. Zinc releases electrons more readily than copper, so the reverse doesn't happen." },
          { text: "Yes, zinc deposits", feedback: "Copper holds its electrons more tightly than zinc. Zinc ions can't take them." },
        ],
      },
      after: [
        "Copper in silver nitrate does react: silver deposits and the solution turns blue. So the tendency to lose electrons is Zn > Cu > Ag. This **competitive electron transfer** leads to the electrochemical series.",
      ],
    },
    {
      type: "chat",
      messages: [
        "A memory aid: **OIL RIG**, Oxidation Is Loss, Reduction Is Gain (of electrons).",
        "And the agent is named for what it does to the other substance: the oxidising agent oxidises something else, and is itself reduced.",
      ],
    },
    {
      type: "explain-it",
      id: "electron-transfer.explain-together",
      prompt: "Why must oxidation and reduction always occur together?",
      modelAnswer:
        "Oxidation is the loss of electrons and reduction is the gain of electrons. Electrons can't simply disappear or be created, so any electrons lost by one species must be gained by another. Whenever something is oxidised, something else must be reduced at the same time.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "1-mark",
          kind: "written",
          id: "electron-transfer.exam-define",
          question: "Define oxidation and reduction in terms of electron transfer.",
          modelAnswer: "Oxidation: loss of electrons by a species. Reduction: gain of electrons by a species.",
        },
        {
          format: "assertion-reason",
          kind: "mcq",
          id: "electron-transfer.exam-ar-cu",
          question:
            "**Assertion (A):** A copper rod placed in silver nitrate solution gets coated with silver and the solution turns blue.\n**Reason (R):** Copper loses electrons more readily than silver.",
          options: ar(0, ["Correct.", "R explains A.", "R is true.", "A is true."]),
        },
        {
          format: "short-answer",
          kind: "written",
          id: "electron-transfer.exam-half",
          question: "Split $\\ce{2Na(s) + Cl2(g) -> 2NaCl(s)}$ into oxidation and reduction half-reactions and name the oxidising and reducing agents.",
          modelAnswer:
            "Oxidation: 2Na → 2Na⁺ + 2e⁻. Reduction: Cl₂ + 2e⁻ → 2Cl⁻.\nOxidising agent: Cl₂. Reducing agent: Na.",
        },
        {
          format: "challenge",
          kind: "mcq",
          id: "electron-transfer.exam-order",
          question: "From the experiments with Zn, Cu and Ag, the order of tendency to lose electrons is:",
          options: [
            { text: "Zn > Cu > Ag", correct: true, feedback: "Yes. Zn displaces Cu; Cu displaces Ag." },
            { text: "Ag > Cu > Zn", feedback: "Reversed. Silver is deposited by copper, so silver holds electrons most tightly." },
            { text: "Cu > Zn > Ag", feedback: "Zinc displaces copper, so zinc loses electrons more readily." },
          ],
        },
      ],
    },
    {
      type: "cheatsheet",
      definitions: [
        { term: "Oxidation", meaning: "Loss of electrons (classically: addition of O / electronegative element, or removal of H)." },
        { term: "Reduction", meaning: "Gain of electrons (classically: removal of O, or addition of H / electropositive element)." },
        { term: "Oxidising agent", meaning: "Electron acceptor; itself gets reduced." },
        { term: "Reducing agent", meaning: "Electron donor; itself gets oxidised." },
        { term: "Redox reaction", meaning: "A reaction in which oxidation and reduction occur simultaneously." },
      ],
      points: [
        "Zn + Cu²⁺ → Zn²⁺ + Cu: Zn is the reducing agent, Cu²⁺ the oxidising agent.",
        "Cu does not displace Zn²⁺; Cu displaces Ag⁺.",
        "Tendency to lose electrons: Zn > Cu > Ag.",
        "Each process alone is a half-reaction.",
      ],
      mistakes: [
        "Don't swap the oxidising and reducing agents.",
        "Don't put electrons on the wrong side of a half-reaction.",
      ],
      examTips: [
        "The oxidising agent is reduced; the reducing agent is oxidised. Don't swap them.",
        "Show half-reactions with electrons on the correct side.",
      ],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "electron-transfer.p-loss",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "In terms of electrons, oxidation is",
      "options": [
        {
          "text": "gain of protons",
          "feedback": "It's about electrons."
        },
        {
          "text": "loss of neutrons",
          "feedback": "Neutrons aren't involved."
        },
        {
          "text": "loss of electrons",
          "correct": true,
          "feedback": "Reduction is gain."
        },
        {
          "text": "gain of electrons",
          "feedback": "That's reduction."
        }
      ]
    },
    {
      "id": "electron-transfer.p-ar-nacl",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "**Assertion (A):** In $\\ce{2Na + Cl2 -> 2NaCl}$, sodium is oxidised.\n**Reason (R):** Each sodium atom loses an electron to chlorine.",
      "options": [
        {
          "text": "Both A and R are true, and R is the correct explanation of A.",
          "correct": true,
          "feedback": "Correct."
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
          "text": "A is false, but R is true.",
          "feedback": "A is true."
        }
      ],
      "form": "assertion-reason"
    },
    {
      "id": "electron-transfer.p-zn-cu",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "Define oxidation and reduction in terms of electron transfer. Identify both in $\\ce{Zn + Cu^2+ -> Zn^2+ + Cu}$.",
      "modelAnswer": "Oxidation is the loss of electrons by a species, and reduction is the gain of electrons.\nHere zinc loses two electrons and is oxidised to $\\ce{Zn^2+}$, while $\\ce{Cu^2+}$ gains them and is reduced to copper."
    },
    {
      "id": "electron-transfer.p-case-zn-rod",
      "kind": "case",
      "marks": 4,
      "level": "easy",
      "passage": "A zinc rod is dipped into blue copper sulfate solution. After some time, a reddish-brown coating forms on the rod and the blue colour of the solution fades.",
      "parts": [
        {
          "kind": "mcq",
          "id": "electron-transfer.p-case-zn-rod-1",
          "question": "The reddish-brown coating is",
          "options": [
            {
              "text": "rust",
              "feedback": "There's no iron."
            },
            {
              "text": "copper sulfate",
              "feedback": "That's blue and dissolved."
            },
            {
              "text": "copper metal",
              "correct": true,
              "feedback": "Cu²⁺ is reduced to copper."
            },
            {
              "text": "zinc oxide",
              "feedback": "Zinc oxide is white."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "electron-transfer.p-case-zn-rod-2",
          "question": "The blue colour fades because",
          "options": [
            {
              "text": "Cu²⁺ ions are being removed from the solution",
              "correct": true,
              "feedback": "They become copper metal."
            },
            {
              "text": "sulfate ions are reduced",
              "feedback": "Sulfate is a spectator."
            },
            {
              "text": "the water evaporates",
              "feedback": "Cu²⁺ is used up."
            },
            {
              "text": "zinc ions are blue",
              "feedback": "Zn²⁺ is colourless."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "electron-transfer.p-case-zn-rod-3",
          "question": "In this reaction, zinc is",
          "options": [
            {
              "text": "unchanged",
              "feedback": "It dissolves as Zn²⁺."
            },
            {
              "text": "the oxidising agent",
              "feedback": "Cu²⁺ is the oxidising agent."
            },
            {
              "text": "reduced",
              "feedback": "Zinc loses electrons."
            },
            {
              "text": "oxidised, acting as the reducing agent",
              "correct": true,
              "feedback": "It loses electrons to Cu²⁺."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "electron-transfer.p-case-zn-rod-4",
          "question": "If a copper rod is dipped into zinc sulfate solution",
          "options": [
            {
              "text": "zinc coats the copper",
              "feedback": "Copper is the weaker reducing agent."
            },
            {
              "text": "hydrogen is given off",
              "feedback": "No reaction takes place."
            },
            {
              "text": "the solution turns blue quickly",
              "feedback": "Nothing happens."
            },
            {
              "text": "no reaction occurs",
              "correct": true,
              "feedback": "Copper can't reduce Zn²⁺."
            }
          ]
        }
      ]
    },
    {
      "id": "electron-transfer.p-cuo-h2",
      "kind": "written",
      "marks": 5,
      "level": "easy",
      "question": "(a) Define oxidation and reduction in terms of (i) oxygen and hydrogen, (ii) electrons, (iii) oxidation number. (b) In $\\ce{CuO + H2 -> Cu + H2O}$, identify the substance oxidised, the substance reduced, the oxidising agent and the reducing agent.",
      "modelAnswer": "(a)(i) In the classical view, oxidation is addition of oxygen or removal of hydrogen, and reduction is removal of oxygen or addition of hydrogen.\n(ii) In terms of electrons, oxidation is the loss of electrons and reduction is the gain of electrons.\n(iii) In terms of oxidation number, oxidation is an increase in oxidation number and reduction is a decrease.\n(b) Hydrogen gains oxygen (0 to +1), so it is oxidised and acts as the reducing agent.\nCopper(II) oxide loses oxygen (Cu goes from +2 to 0), so it is reduced and acts as the oxidising agent."
    },
    {
      "id": "electron-transfer.p-ar-ozone",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "**Assertion (A):** Ozone is a strong oxidising agent.\n**Reason (R):** The ozone molecule is bent.",
      "options": [
        {
          "text": "Both A and R are true, and R is the correct explanation of A.",
          "feedback": "R is true, but ozone's oxidising power comes from how easily it gives up an oxygen atom."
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
          "text": "A is false, but R is true.",
          "feedback": "A is true."
        }
      ],
      "form": "assertion-reason"
    },
  ],
  // practice-bank:end
};
