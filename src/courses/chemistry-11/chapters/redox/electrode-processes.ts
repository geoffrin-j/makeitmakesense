import type { Topic } from "../../schema";
import { ar } from "../shared";

export const electrodeProcesses: Topic = {
  id: "electrode-processes",
  title: "Redox reactions and electrode processes",
  summary: "Separate zinc and copper into two beakers, connect them with a wire, and the redox reaction lights a bulb.",
  minutes: 14,
  screens: [
    {
      type: "hook",
      messages: [
        "Zinc in copper sulphate just gets warm. But put zinc in $\\ce{ZnSO4}$ in one beaker and copper in $\\ce{CuSO4}$ in another, then join the metals with a wire.",
        "A voltmeter between them reads about 1.1 V.",
      ],
      question: {
        kind: "mcq",
        id: "electrode-processes.daniell",
        question: "Where does the electricity come from?",
        options: [
          {
            text: "Electrons from zinc travel through the wire to reduce Cu²⁺",
            correct: true,
            feedback: "Yes. The same redox reaction, but the electrons are forced through the wire, doing useful work.",
          },
          { text: "From the voltmeter's battery", feedback: "The voltmeter only measures. The energy comes from the redox reaction." },
          { text: "From the copper sulphate turning into zinc sulphate directly", feedback: "The solutions don't mix. Electrons travel through the wire instead." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "This is the **Daniell cell**: $\\ce{Zn | Zn^2+ || Cu^2+ | Cu}$. Zinc is oxidised at the **anode**; $\\ce{Cu^2+}$ is reduced at the **cathode**.",
        "A **salt bridge** (a U-tube with KCl or $\\ce{NH4NO3}$ in agar) connects the two solutions. It completes the circuit and keeps both solutions electrically neutral.",
      ],
    },
    {
      type: "name-it",
      term: "Standard electrode potential (E°)",
      statement:
        "The potential of an electrode when all species are at unit concentration (1 M), gases at 1 bar, at 298 K, measured against the **standard hydrogen electrode** (assigned 0.00 V). By convention, E° values are reduction potentials. A more positive E° means a stronger oxidising agent; a more negative E° means a stronger reducing agent.",
      formula: "E^\\ominus_{\\text{cell}} = E^\\ominus_{\\text{cathode}} - E^\\ominus_{\\text{anode}}",
    },
    {
      type: "visual",
      visual: "electrode-series",
      caption: "Pick any two electrodes. The one with the lower E° becomes the anode (oxidised); the higher one is the cathode.",
    },
    {
      type: "predict",
      messages: ["F₂/F⁻ has the highest E° in the table (+2.87 V); Li⁺/Li has the lowest (−3.05 V)."],
      question: {
        kind: "mcq",
        id: "electrode-processes.strongest",
        question: "Which is the strongest reducing agent?",
        options: [
          { text: "Li", correct: true, feedback: "Yes. Most negative E°: lithium gives up electrons most readily." },
          { text: "F₂", feedback: "F₂ is the strongest **oxidising** agent (it accepts electrons)." },
          { text: "F⁻", feedback: "F⁻ is a very weak reducing agent: F₂ holds electrons too tightly to give them back." },
        ],
      },
    },
    {
      type: "trap",
      messages: ["Cu²⁺/Cu: +0.34 V. Ag⁺/Ag: +0.80 V. Zn²⁺/Zn: −0.76 V."],
      question: {
        kind: "mcq",
        id: "electrode-processes.vessel",
        question: "Can copper sulphate solution be safely stored in a silver vessel?",
        options: [
          {
            text: "Yes: silver can't reduce Cu²⁺",
            correct: true,
            feedback: "Yes. Ag has the higher E°, so it won't give electrons to Cu²⁺. (A zinc vessel, though, would dissolve.)",
          },
          { text: "No: silver will dissolve", feedback: "Silver is a weaker reducing agent than copper (higher E°), so no reaction." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "Reading the series: the higher (more positive) E°, the stronger the **oxidised** form is as an oxidising agent. The lower (more negative) E°, the stronger the **metal** is as a reducing agent.",
        "So any metal with a negative E° (below hydrogen) can release $\\ce{H2}$ from dilute acids: zinc can, copper can't.",
      ],
    },
    {
      type: "worked",
      problem: "Using E° values (Zn²⁺/Zn −0.76 V, Cu²⁺/Cu +0.34 V, Ag⁺/Ag +0.80 V), find the standard emf of (a) the Daniell cell and (b) a zinc–silver cell, and write the cell for (b).",
      steps: [
        "The electrode with the lower E° is the anode (oxidised); the higher is the cathode (reduced). Zn is the anode in both.",
        "(a) $E^\\ominus_{cell}$ = E°(cathode) − E°(anode) = 0.34 − (−0.76) = 1.10 V.",
        "(b) $E^\\ominus_{cell}$ = 0.80 − (−0.76) = 1.56 V.",
        "Cell (b): $\\ce{Zn | Zn^2+ || Ag+ | Ag}$, anode on the left. Overall: $\\ce{Zn + 2Ag+ -> Zn^2+ + 2Ag}$.",
      ],
      answer: "(a) 1.10 V; (b) 1.56 V. Don't multiply E° by 2 when balancing electrons: it's a property of the electrode, not the amount.",
    },
    {
      type: "explain-it",
      id: "electrode-processes.explain-bridge",
      prompt: "What are the two functions of a salt bridge in a galvanic cell?",
      modelAnswer:
        "(1) It completes the electrical circuit by allowing ions to move between the two half-cells without mixing the solutions. (2) It keeps both solutions electrically neutral: as Zn²⁺ builds up at the anode and Cu²⁺ is used up at the cathode, ions from the salt bridge move in to balance the charges, so the reaction can continue.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "1-mark",
          kind: "written",
          id: "electrode-processes.exam-she",
          question: "What is the standard electrode potential of the standard hydrogen electrode?",
          modelAnswer: "0.00 V (by convention, at all temperatures).",
        },
        {
          format: "assertion-reason",
          kind: "mcq",
          id: "electrode-processes.exam-ar-f2",
          question:
            "**Assertion (A):** Fluorine is the strongest oxidising agent.\n**Reason (R):** F₂/F⁻ has the highest positive standard reduction potential (+2.87 V).",
          options: ar(0, ["Correct.", "R explains A.", "R is true.", "A is true."]),
        },
        {
          format: "short-answer",
          kind: "written",
          id: "electrode-processes.exam-zn-ag",
          question: "Calculate E°cell for the cell made from Zn²⁺/Zn (−0.76 V) and Ag⁺/Ag (+0.80 V). Write the cell representation.",
          modelAnswer:
            "Cathode: Ag (higher E°); anode: Zn.\nE°cell = 0.80 − (−0.76) = 1.56 V.\nZn | Zn²⁺ || Ag⁺ | Ag.",
        },
        {
          format: "challenge",
          kind: "mcq",
          id: "electrode-processes.exam-h2",
          question: "Which metal will liberate hydrogen gas from dilute HCl?",
          options: [
            { text: "Zn", correct: true, feedback: "Yes. Zn has a negative E° (−0.76 V), so it can reduce H⁺." },
            { text: "Cu", feedback: "Cu has positive E° (+0.34 V): it can't reduce H⁺." },
            { text: "Ag", feedback: "Ag (+0.80 V) is below hydrogen in reducing power." },
            { text: "Au", feedback: "Gold (+1.40 V) doesn't react with dilute acids." },
          ],
        },
      ],
    },
    {
      type: "cheatsheet",
      definitions: [
        { term: "Galvanic (Daniell) cell", meaning: "A device in which a redox reaction produces electricity; Zn | Zn²⁺ || Cu²⁺ | Cu gives 1.1 V." },
        { term: "Anode / cathode", meaning: "Electrode where oxidation / reduction occurs." },
        { term: "Salt bridge", meaning: "Inverted U-tube with an electrolyte in gel; completes the circuit and maintains neutrality." },
        { term: "Standard electrode potential", meaning: "Electrode potential at 1 M, 1 bar and 298 K, relative to SHE (0.00 V)." },
      ],
      formulas: [
        { tex: "E^\\ominus_{\\text{cell}} = E^\\ominus_{\\text{cathode}} - E^\\ominus_{\\text{anode}}", note: "Positive E°cell → spontaneous cell reaction.", units: "V" },
      ],
      points: [
        "E° values (V): F₂ +2.87, Au³⁺ +1.40, Cl₂ +1.36, Ag⁺ +0.80, Cu²⁺ +0.34, H⁺ 0.00, Pb²⁺ −0.13, Fe²⁺ −0.44, Zn²⁺ −0.76, Al³⁺ −1.66, Mg²⁺ −2.36, Na⁺ −2.71, Li⁺ −3.05.",
        "Higher E° → stronger oxidising agent. Lower E° → stronger reducing agent.",
        "Metals with negative E° displace H₂ from dilute acids.",
        "Cell notation: anode on the left, cathode on the right, || for the salt bridge.",
      ],
      mistakes: [
        "Don't multiply $E^\\ominus$ by the number of electrons.",
      ],
      examTips: [
        "Electrons flow through the wire from anode to cathode.",
        "Don't multiply E° values when balancing electrons; they don't depend on the amount.",
      ],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "electrode-processes.p-ar-fluorine",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "**Assertion (A):** Fluorine is the strongest oxidising agent among the halogens.\n**Reason (R):** Fluorine is a gas at room temperature.",
      "options": [
        {
          "text": "Both A and R are true, and R is the correct explanation of A.",
          "feedback": "R is true, but the reason is fluorine's very high standard reduction potential."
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
    {
      "id": "electrode-processes.p-daniell",
      "kind": "written",
      "marks": 3,
      "level": "easy",
      "question": "Describe the Daniell cell, naming the anode, the cathode and the role of the salt bridge.",
      "modelAnswer": "The Daniell cell has a zinc rod in zinc sulfate solution and a copper rod in copper sulfate solution, joined by a wire and a salt bridge.\nZinc is the anode, where oxidation happens ($\\ce{Zn -> Zn^2+ + 2e-}$), and copper is the cathode, where $\\ce{Cu^2+}$ is reduced to copper.\nThe salt bridge completes the circuit and keeps both solutions electrically neutral by letting ions move."
    },
    {
      "id": "electrode-processes.p-daniell-full",
      "kind": "written",
      "marks": 5,
      "level": "easy",
      "question": "For the Daniell cell: (a) write the half-reactions at each electrode, (b) state the direction of electron flow, (c) explain the role of the salt bridge, (d) write the overall cell reaction and its standard emf. ($E^\\circ$: $\\ce{Zn^2+}$/Zn = −0.76 V, $\\ce{Cu^2+}$/Cu = +0.34 V)",
      "modelAnswer": "(a) At the anode zinc is oxidised, $\\ce{Zn -> Zn^2+ + 2e-}$; at the cathode copper ions are reduced, $\\ce{Cu^2+ + 2e- -> Cu}$.\n(b) Electrons flow through the outer wire from the zinc electrode to the copper electrode.\n(c) The salt bridge lets ions move between the two solutions, completing the circuit and stopping charge from building up.\n(d) Adding the half-reactions gives the cell reaction $\\ce{Zn + Cu^2+ -> Zn^2+ + Cu}$.\nThe standard emf is $E^\\circ_{cell} = E^\\circ_{cathode} - E^\\circ_{anode} = 0.34 - (-0.76) = 1.10$ V."
    },
    {
      "id": "electrode-processes.p-zn-vessel",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "Can copper sulfate solution be stored in a zinc vessel? Explain. ($E^\\circ$: $\\ce{Zn^2+}$/Zn = −0.76 V, $\\ce{Cu^2+}$/Cu = +0.34 V)",
      "modelAnswer": "No. Zinc has a much lower reduction potential than copper, so it is a stronger reducing agent and reduces $\\ce{Cu^2+}$ ions.\nThe reaction $\\ce{Zn + Cu^2+ -> Zn^2+ + Cu}$ would happen, slowly dissolving the vessel and depositing copper."
    },
    {
      "id": "electrode-processes.p-series",
      "kind": "written",
      "marks": 3,
      "level": "average",
      "question": "Given $E^\\circ$: $\\ce{Ag+}$/Ag = +0.80, $\\ce{Cu^2+}$/Cu = +0.34, $\\ce{Zn^2+}$/Zn = −0.76 and $\\ce{Mg^2+}$/Mg = −2.37 V. Which is the strongest reducing agent, which the strongest oxidising agent, and which metals can displace hydrogen from dilute acid?",
      "modelAnswer": "Magnesium has the most negative reduction potential, so it loses electrons most easily and is the strongest reducing agent.\nSilver ion has the most positive reduction potential, so $\\ce{Ag+}$ is the strongest oxidising agent of these.\nMetals with negative potentials, zinc and magnesium, can displace hydrogen from dilute acids; copper and silver can't."
    },
    {
      "id": "electrode-processes.p-case-series",
      "kind": "case",
      "marks": 4,
      "level": "average",
      "passage": "Standard reduction potentials ($E^\\circ$, V): $\\ce{F2}$/$\\ce{F-}$ +2.87, $\\ce{Ag+}$/Ag +0.80, $\\ce{Cu^2+}$/Cu +0.34, $\\ce{H+}$/$\\ce{H2}$ 0.00, $\\ce{Fe^2+}$/Fe −0.44, $\\ce{Na+}$/Na −2.71.",
      "parts": [
        {
          "kind": "mcq",
          "id": "electrode-processes.p-case-series-1",
          "question": "The strongest oxidising agent here is",
          "options": [
            {
              "text": "$\\ce{F2}$",
              "correct": true,
              "feedback": "Highest E°."
            },
            {
              "text": "$\\ce{Ag+}$",
              "feedback": "F₂ is higher."
            },
            {
              "text": "$\\ce{H+}$",
              "feedback": "F₂ is far higher."
            },
            {
              "text": "$\\ce{Na+}$",
              "feedback": "It's the hardest to reduce."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "electrode-processes.p-case-series-2",
          "question": "The strongest reducing agent here is",
          "options": [
            {
              "text": "Ag",
              "feedback": "Silver is a poor reducing agent."
            },
            {
              "text": "Na",
              "correct": true,
              "feedback": "Lowest E°: it gives up electrons most easily."
            },
            {
              "text": "Cu",
              "feedback": "Na is far stronger."
            },
            {
              "text": "$\\ce{F-}$",
              "feedback": "Fluoride is a very weak reducing agent."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "electrode-processes.p-case-series-3",
          "question": "Will iron displace copper from copper sulfate solution?",
          "options": [
            {
              "text": "No",
              "feedback": "Fe (−0.44) is below Cu (+0.34)."
            },
            {
              "text": "Yes",
              "correct": true,
              "feedback": "Fe has the lower E°."
            },
            {
              "text": "Only when heated",
              "feedback": "It happens at room temperature."
            },
            {
              "text": "Only in alkali",
              "feedback": "It happens in solution."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "electrode-processes.p-case-series-4",
          "question": "The emf of a cell made from Fe and Ag electrodes is",
          "options": [
            {
              "text": "1.24 V",
              "correct": true,
              "feedback": "0.80 − (−0.44)."
            },
            {
              "text": "0.80 V",
              "feedback": "Include the iron electrode."
            },
            {
              "text": "0.36 V",
              "feedback": "Subtract the anode value: 0.80 − (−0.44)."
            },
            {
              "text": "−1.24 V",
              "feedback": "A working cell has positive emf."
            }
          ]
        }
      ]
    },
    {
      "id": "electrode-processes.p-feasible",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "Using $E^\\circ$: $\\ce{Fe^2+}$/Fe = −0.44 V, $\\ce{Cu^2+}$/Cu = +0.34 V, $\\ce{Ag+}$/Ag = +0.80 V, which reaction is feasible?",
      "options": [
        {
          "text": "$\\ce{Ag + Cu^2+ -> Ag+ + Cu}$",
          "feedback": "Ag can't reduce Cu²⁺."
        },
        {
          "text": "$\\ce{Fe + Cu^2+ -> Fe^2+ + Cu}$",
          "correct": true,
          "feedback": "Fe has the lower E°."
        },
        {
          "text": "$\\ce{2Ag + Fe^2+ -> 2Ag+ + Fe}$",
          "feedback": "Silver is a poorer reducing agent."
        },
        {
          "text": "$\\ce{Cu + Fe^2+ -> Cu^2+ + Fe}$",
          "feedback": "Cu can't reduce Fe²⁺."
        }
      ]
    },
    {
      "id": "electrode-processes.p-ar-she",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "**Assertion (A):** The standard hydrogen electrode is given an electrode potential of zero.\n**Reason (R):** Hydrogen is the most reactive element.",
      "options": [
        {
          "text": "Both A and R are true, and R is the correct explanation of A.",
          "feedback": "R is false."
        },
        {
          "text": "Both A and R are true, but R is not the correct explanation of A.",
          "feedback": "R is false: zero is a chosen reference, and hydrogen isn't the most reactive element."
        },
        {
          "text": "A is true, but R is false.",
          "correct": true,
          "feedback": "Correct. A is true, but R is false."
        },
        {
          "text": "A is false, but R is true.",
          "feedback": "A is true."
        }
      ],
      "form": "assertion-reason"
    },
    {
      "id": "electrode-processes.p-mg-ag",
      "kind": "written",
      "marks": 2,
      "level": "difficult",
      "question": "Find the standard emf of a cell made from magnesium and silver electrodes. ($E^\\circ$: $\\ce{Mg^2+}$/Mg = −2.37 V, $\\ce{Ag+}$/Ag = +0.80 V) Which electrode is the anode?",
      "modelAnswer": "Magnesium has the lower reduction potential, so it is oxidised and acts as the anode, while silver is the cathode.\nThe emf is the cathode potential minus the anode potential, $0.80 - (-2.37)$, so the cell gives 3.17 V."
    },
    {
      "id": "electrode-processes.p-case-cell",
      "kind": "case",
      "marks": 4,
      "level": "difficult",
      "passage": "A cell is made with a nickel rod in 1 M $\\ce{Ni^2+}$ and a silver rod in 1 M $\\ce{Ag+}$, joined by a salt bridge of potassium nitrate. $E^\\circ$: $\\ce{Ni^2+}$/Ni = −0.25 V, $\\ce{Ag+}$/Ag = +0.80 V.",
      "parts": [
        {
          "kind": "mcq",
          "id": "electrode-processes.p-case-cell-1",
          "question": "The anode is",
          "options": [
            {
              "text": "the salt bridge",
              "feedback": "The anode is an electrode."
            },
            {
              "text": "the nickel rod",
              "correct": true,
              "feedback": "It has the lower E°, so it's oxidised."
            },
            {
              "text": "the silver rod",
              "feedback": "Silver ions are reduced there."
            },
            {
              "text": "either one",
              "feedback": "Nickel is the anode."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "electrode-processes.p-case-cell-2",
          "question": "The standard emf of the cell is",
          "options": [
            {
              "text": "0.55 V",
              "feedback": "Subtract the anode value: 0.80 − (−0.25)."
            },
            {
              "text": "0.80 V",
              "feedback": "Include the nickel electrode."
            },
            {
              "text": "−1.05 V",
              "feedback": "A working cell has positive emf."
            },
            {
              "text": "1.05 V",
              "correct": true,
              "feedback": "0.80 − (−0.25)."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "electrode-processes.p-case-cell-3",
          "question": "The balanced cell reaction is",
          "options": [
            {
              "text": "$\\ce{2Ag + Ni^2+ -> 2Ag+ + Ni}$",
              "feedback": "That's the reverse."
            },
            {
              "text": "$\\ce{Ni + 2Ag+ -> Ni^2+ + 2Ag}$",
              "correct": true,
              "feedback": "Two Ag⁺ for each Ni."
            },
            {
              "text": "$\\ce{Ni^2+ + Ag -> Ni + Ag+}$",
              "feedback": "Nickel is oxidised, not reduced."
            },
            {
              "text": "$\\ce{Ni + Ag+ -> Ni^2+ + Ag}$",
              "feedback": "Electrons don't balance."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "electrode-processes.p-case-cell-4",
          "question": "In the salt bridge, the nitrate ions move towards",
          "options": [
            {
              "text": "the wire",
              "feedback": "Ions move through the bridge."
            },
            {
              "text": "the silver half-cell",
              "feedback": "That side is losing positive ions."
            },
            {
              "text": "neither",
              "feedback": "Ions must move."
            },
            {
              "text": "the nickel half-cell",
              "correct": true,
              "feedback": "They balance the extra Ni²⁺ forming there."
            }
          ]
        }
      ]
    },
    {
      "id": "electrode-processes.p-ecs-uses",
      "kind": "written",
      "marks": 5,
      "level": "difficult",
      "question": "What is the electrochemical series? Give four uses of it, with an example for each.",
      "modelAnswer": "The electrochemical series is a list of electrodes in order of their standard reduction potentials, measured against the standard hydrogen electrode.\nIt compares oxidising and reducing power: species with high E° (such as $\\ce{F2}$) are strong oxidising agents, and metals with low E° (such as Li) are strong reducing agents.\nIt predicts displacement: a metal with a lower E° displaces one with a higher E° from its salt, so zinc displaces copper.\nIt shows which metals give hydrogen with dilute acids: those with negative E°, such as zinc and iron, do, while copper and silver don't.\nIt gives the emf of a cell from $E^\\circ_{cathode} - E^\\circ_{anode}$, for example 1.10 V for the Daniell cell."
    },
  ],
  // practice-bank:end
};
