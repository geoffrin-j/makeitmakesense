import type { Topic } from "../../schema";
import { ar } from "../shared";

export const corrosion: Topic = {
  id: "corrosion",
  title: "Corrosion",
  summary: "A rusting iron gate is a tiny galvanic cell: one spot is the anode, another the cathode, and a drop of rainwater is the salt bridge.",
  minutes: 14,
  screens: [
    {
      type: "hook",
      messages: ["An iron nail in dry air stays shiny for months. In a seaside town, iron railings rust within weeks."],
      question: {
        kind: "mcq",
        id: "corrosion.sea",
        question: "Why does moist, salty air speed up rusting?",
        options: [
          {
            text: "Water with dissolved salts is a good electrolyte, completing tiny galvanic cells on the iron",
            correct: true,
            feedback: "Yes. Rusting is electrochemical. Better electrolyte, faster corrosion.",
          },
          { text: "Salt is an oxidising agent that attacks iron directly", feedback: "Salt's role is to make the water conduct; oxygen is the oxidising agent." },
          { text: "Sea air is warmer", feedback: "Temperature isn't the main factor; the electrolyte is." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "**Corrosion** slowly coats metal surfaces with oxides or other salts: rusting of iron, tarnishing of silver, the green coating on copper and bronze. It does enormous damage to buildings, bridges, ships and anything made of metal.",
        "In corrosion, a metal is **oxidised** by losing electrons, usually to oxygen. Rusting of iron needs both **oxygen** and **water**.",
      ],
    },
    {
      type: "name-it",
      term: "Corrosion as an electrochemical process",
      statement:
        "On a rusting iron surface, one spot acts as an **anode**: $\\ce{2Fe(s) -> 2Fe^2+ + 4e-}$ ($E^\\circ_{\\ce{Fe^2+/Fe}} = -0.44$ V). The electrons travel through the metal to another spot, the **cathode**, where oxygen is reduced in the presence of H⁺ (from H₂CO₃ formed by dissolved CO₂): $\\ce{O2 + 4H+ + 4e- -> 2H2O}$ ($E^\\circ$ = 1.23 V). Overall: $\\ce{2Fe + O2 + 4H+ -> 2Fe^2+ + 2H2O}$, $E^\\circ_{\\text{cell}}$ = 1.67 V.",
    },
    {
      type: "chat",
      messages: [
        "The Fe²⁺ ions are then oxidised further by air to Fe³⁺, which comes out as **rust**, hydrated iron(III) oxide, $\\ce{Fe2O3.xH2O}$.",
        "Because rust is porous and flakes off, it doesn't protect the iron underneath, so rusting keeps going deeper. Compare aluminium, whose thin oxide layer clings and protects it.",
      ],
    },
    {
      type: "predict",
      messages: ["$E^\\circ_{\\ce{Zn^2+/Zn}} = -0.76$ V, $E^\\circ_{\\ce{Fe^2+/Fe}} = -0.44$ V. An iron pipe buried underground is connected by a wire to a block of zinc."],
      question: {
        kind: "mcq",
        id: "corrosion.sacrificial",
        question: "What happens?",
        options: [
          {
            text: "Zinc is oxidised instead of iron, so the pipe is protected",
            correct: true,
            feedback: "Yes. Zinc is more easily oxidised, so it becomes the anode and is sacrificed. That's sacrificial protection.",
          },
          { text: "Iron corrodes faster", feedback: "That would happen with a less reactive metal like copper attached." },
          { text: "Nothing changes", feedback: "The two metals form a cell; the more reactive one corrodes." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "Ways to prevent corrosion:",
        "1. **Barrier protection**: cover the surface with paint, oil, grease or a plastic coat so air and water can't reach it.",
        "2. **Sacrificial protection**: coat or connect the iron with a more reactive metal such as zinc or magnesium, which corrodes instead. Coating iron with zinc is **galvanising**, and it protects even after scratching.",
        "3. **Chemicals**: treating the surface with anti-rust chemicals (bisphenol is one example) that stop it reacting.",
      ],
    },
    {
      type: "trap",
      messages: ["A tin-plated iron can (tin E° = −0.14 V) and a galvanised iron bucket (zinc E° = −0.76 V) are both deeply scratched."],
      question: {
        kind: "mcq",
        id: "corrosion.scratch",
        question: "Which rusts faster at the scratch?",
        options: [
          {
            text: "The tin-plated can: iron is more reactive than tin, so the exposed iron becomes the anode",
            correct: true,
            feedback: "Yes. Tin only protects as a barrier. Zinc protects sacrificially even when scratched.",
          },
          { text: "The galvanised bucket", feedback: "Zinc is more reactive than iron, so zinc corrodes instead and the iron is protected." },
          { text: "They rust equally", feedback: "The coating metal's position relative to iron makes all the difference." },
        ],
      },
    },
    {
      type: "explain-it",
      id: "corrosion.explain",
      prompt: "Explain rusting of iron as an electrochemical process, with the reactions at the anode and cathode. Describe two methods of preventing it.",
      modelAnswer:
        "Rusting of iron needs oxygen and water. At one spot on the surface, acting as the anode, iron is oxidised: 2Fe → 2Fe²⁺ + 4e⁻. The electrons move through the metal to another spot, the cathode, where oxygen is reduced in the presence of H⁺ from dissolved carbon dioxide: O₂ + 4H⁺ + 4e⁻ → 2H₂O. The overall reaction is 2Fe + O₂ + 4H⁺ → 2Fe²⁺ + 2H₂O, and the Fe²⁺ is then oxidised by air to rust, Fe₂O₃·xH₂O. It can be prevented by barrier protection (painting or greasing the surface to keep out air and water) and by sacrificial protection (coating or connecting the iron to a more reactive metal such as zinc, which is oxidised instead, as in galvanising).",
    },
    {
      type: "exam",
      questions: [
        {
          format: "1-mark",
          kind: "written",
          id: "corrosion.exam-rust",
          question: "Write the chemical formula of rust.",
          modelAnswer: "Fe₂O₃·xH₂O (hydrated iron(III) oxide).",
        },
        {
          format: "assertion-reason",
          kind: "mcq",
          id: "corrosion.exam-ar-galv",
          question:
            "**Assertion (A):** Galvanised iron does not rust even when its zinc coating is scratched.\n**Reason (R):** Zinc has a higher standard reduction potential than iron.",
          options: ar(2, [
            "R is false: zinc's E° (−0.76 V) is lower than iron's (−0.44 V).",
            "R is false.",
            "Correct. A is true because zinc is more easily oxidised; R states the potentials the wrong way round.",
            "A is true.",
          ]),
        },
        {
          format: "short-answer",
          kind: "written",
          id: "corrosion.exam-ecell",
          question: "Using $E^\\circ_{\\ce{Fe^2+/Fe}} = -0.44$ V and $E^\\circ_{\\ce{O2/H2O}} = +1.23$ V, find E°cell for rusting and say what it shows.",
          modelAnswer: "E°cell = E°(cathode) − E°(anode) = 1.23 − (−0.44) = 1.67 V.\nThe large positive value shows rusting is spontaneous.",
        },
        {
          format: "challenge",
          kind: "mcq",
          id: "corrosion.exam-mg",
          question: "To protect a steel ship's hull from corrosion, blocks of which metal could be attached to it?",
          options: [
            { text: "Magnesium", correct: true, feedback: "Yes. It's more reactive than iron, so it corrodes sacrificially." },
            { text: "Copper", feedback: "Copper is less reactive, so the steel would corrode faster." },
            { text: "Silver", feedback: "Less reactive than iron: it would speed up rusting." },
            { text: "Tin", feedback: "Tin is less reactive than iron; it gives no sacrificial protection." },
          ],
        },
      ],
    },
    {
      type: "cheatsheet",
      definitions: [{ term: "Corrosion", meaning: "The slow oxidation of a metal's surface to oxides or other compounds by its surroundings (air, water)." }],
      formulas: [{ tex: "\\ce{2Fe + O2 + 4H+ -> 2Fe^2+ + 2H2O}", note: "E°cell = 1.67 V; Fe²⁺ → Fe₂O₃·xH₂O (rust)." }],
      points: [
        "Anode: 2Fe → 2Fe²⁺ + 4e⁻ (E° −0.44 V). Cathode: O₂ + 4H⁺ + 4e⁻ → 2H₂O (E° 1.23 V); H⁺ from H₂CO₃.",
        "Needs oxygen and water; salts speed it up.",
        "Prevention: barrier (paint, oil, grease); sacrificial (Zn, Mg; galvanising); anti-rust chemicals.",
        "Tin plating protects only while unbroken; zinc protects even when scratched.",
      ],
      mistakes: ["Galvanising works because zinc's E° is lower (more negative) than iron's.", "Rust is iron(III), not iron(II)."],
      examTips: ["For corrosion questions, write both half-reactions and the overall equation."],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "corrosion.p-rust-formula",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "Rust is",
      "options": [
        {
          "text": "$\\ce{Fe2O3.xH2O}$",
          "correct": true,
          "feedback": "Hydrated iron(III) oxide."
        },
        {
          "text": "$\\ce{Fe(OH)2}$",
          "feedback": "Fe²⁺ is oxidised further to iron(III) in rust."
        },
        {
          "text": "$\\ce{Fe3O4}$",
          "feedback": "That's magnetite, not rust."
        },
        {
          "text": "$\\ce{FeO}$",
          "feedback": "Rust contains iron(III), and water."
        }
      ]
    },
    {
      "id": "corrosion.p-ar-saline",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "**Assertion (A):** Iron corrodes faster in salty water than in pure water.\n**Reason (R):** Dissolved salts make the water a better electrolyte, speeding up the electrochemical process.",
      "options": [
        {
          "text": "Both A and R are true, and R is the correct explanation of A.",
          "correct": true,
          "feedback": "Correct. Corrosion is electrochemical, so a better electrolyte speeds it up."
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
      "id": "corrosion.p-rust-steps",
      "kind": "written",
      "marks": 3,
      "level": "easy",
      "question": "Write the reactions at the anode and the cathode during rusting of iron, and the overall reaction.",
      "modelAnswer": "At the anode iron is oxidised: 2Fe(s) → 2Fe²⁺(aq) + 4e⁻.\nAt the cathode oxygen is reduced: O₂(g) + 4H⁺(aq) + 4e⁻ → 2H₂O(l).\nOverall: 2Fe + O₂ + 4H⁺ → 2Fe²⁺ + 2H₂O; the Fe²⁺ is then oxidised to rust, Fe₂O₃·xH₂O."
    },
    {
      "id": "corrosion.p-case-bridge",
      "kind": "case",
      "marks": 4,
      "level": "easy",
      "passage": "An old iron footbridge over a river rusts badly where its paint has peeled. The repair team removes the rust, coats the bridge with zinc (galvanising) and then paints it.",
      "parts": [
        {
          "kind": "mcq",
          "id": "corrosion.p-case-bridge-1",
          "question": "Rusting needs",
          "options": [
            {
              "text": "only salt",
              "feedback": "Salt speeds rusting but isn't needed."
            },
            {
              "text": "only oxygen",
              "feedback": "Iron doesn't rust in dry air."
            },
            {
              "text": "only water",
              "feedback": "Iron in air-free water hardly rusts."
            },
            {
              "text": "both oxygen and water",
              "correct": true,
              "feedback": "Remove either and rusting stops."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "corrosion.p-case-bridge-2",
          "question": "Painting protects iron by",
          "options": [
            {
              "text": "keeping air and water away from the surface",
              "correct": true,
              "feedback": "Barrier protection."
            },
            {
              "text": "conducting electrons away",
              "feedback": "Paint is a barrier."
            },
            {
              "text": "reacting with oxygen first",
              "feedback": "Paint is a barrier, not a sacrificial metal."
            },
            {
              "text": "raising iron's E°",
              "feedback": "Paint doesn't change E°."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "corrosion.p-case-bridge-3",
          "question": "Zinc protects even where it is scratched because zinc",
          "options": [
            {
              "text": "is less reactive than iron",
              "feedback": "Then iron would corrode first."
            },
            {
              "text": "is heavier than iron",
              "feedback": "Mass isn't relevant."
            },
            {
              "text": "doesn't conduct electricity",
              "feedback": "Zinc is a metal and conducts."
            },
            {
              "text": "is oxidised in preference to iron",
              "correct": true,
              "feedback": "It's more reactive (E° −0.76 V vs −0.44 V)."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "corrosion.p-case-bridge-4",
          "question": "The anode reaction in rusting is",
          "options": [
            {
              "text": "$\\ce{O2 + 4H+ + 4e- -> 2H2O}$",
              "feedback": "That's the cathode."
            },
            {
              "text": "$\\ce{Zn^2+ + 2e- -> Zn}$",
              "feedback": "Zinc isn't being reduced."
            },
            {
              "text": "$\\ce{Fe^2+ + 2e- -> Fe}$",
              "feedback": "That's reduction."
            },
            {
              "text": "$\\ce{Fe -> Fe^2+ + 2e-}$",
              "correct": true,
              "feedback": "Iron is oxidised."
            }
          ]
        }
      ]
    },
    {
      "id": "corrosion.p-corrosion-full",
      "kind": "written",
      "marks": 5,
      "level": "easy",
      "question": "What is corrosion? Explain rusting of iron as an electrochemical process, with the reactions at the anode and cathode, and describe three methods of preventing corrosion.",
      "modelAnswer": "Corrosion is the slow oxidation of a metal surface by its surroundings, forming oxides or other compounds, as in rusting of iron and tarnishing of silver.\nIn rusting, a spot on the iron acts as the anode where iron is oxidised: 2Fe → 2Fe²⁺ + 4e⁻.\nAt another spot, the cathode, oxygen is reduced in the presence of H⁺: O₂ + 4H⁺ + 4e⁻ → 2H₂O, and the Fe²⁺ is later oxidised to rust, Fe₂O₃·xH₂O.\nBarrier protection: covering the surface with paint, oil or grease keeps out air and moisture.\nSacrificial protection: coating or connecting the iron with a more reactive metal such as zinc or magnesium, which corrodes instead; anti-rust chemicals can also be used."
    },
    {
      "id": "corrosion.p-tin-zinc",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "Why does galvanised iron resist rusting even when scratched, while tin-plated iron rusts quickly at a scratch?",
      "modelAnswer": "Zinc (E° −0.76 V) is more easily oxidised than iron (−0.44 V), so at a scratch zinc acts as the anode and corrodes instead of iron.\nTin (E° −0.14 V) is less easily oxidised than iron, so at a scratch iron becomes the anode and rusts faster than it would alone."
    },
    {
      "id": "corrosion.p-ar-mg-block",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "**Assertion (A):** Blocks of magnesium attached to an iron pipe protect it from rusting.\n**Reason (R):** Magnesium has a higher standard reduction potential than iron.",
      "options": [
        {
          "text": "Both A and R are true, and R is the correct explanation of A.",
          "feedback": "R is false: Mg (−2.36 V) is lower than Fe (−0.44 V)."
        },
        {
          "text": "Both A and R are true, but R is not the correct explanation of A.",
          "feedback": "R is false."
        },
        {
          "text": "A is true, but R is false.",
          "correct": true,
          "feedback": "Correct. A is true because Mg is more easily oxidised; R reverses the potentials."
        },
        {
          "text": "A is false, but R is true.",
          "feedback": "A is true."
        }
      ],
      "form": "assertion-reason"
    },
    {
      "id": "corrosion.p-co2-role",
      "kind": "written",
      "marks": 2,
      "level": "difficult",
      "question": "Why does iron rust faster in water containing dissolved carbon dioxide or acid?",
      "modelAnswer": "Dissolved CO₂ forms carbonic acid, H₂CO₃, which supplies H⁺ ions for the cathode reaction O₂ + 4H⁺ + 4e⁻ → 2H₂O.\nMore H⁺ makes this reduction more favourable (and the solution conducts better), so the overall corrosion reaction runs faster."
    },
    {
      "id": "corrosion.p-case-pipes",
      "kind": "case",
      "marks": 4,
      "level": "difficult",
      "passage": "Underground steel water pipes are protected by burying blocks of magnesium nearby and connecting them to the pipe with a wire. The blocks are replaced every few years. E° (V): Mg²⁺/Mg −2.36, Zn²⁺/Zn −0.76, Fe²⁺/Fe −0.44, Sn²⁺/Sn −0.14, Cu²⁺/Cu +0.34.",
      "parts": [
        {
          "kind": "mcq",
          "id": "corrosion.p-case-pipes-1",
          "question": "In this arrangement the magnesium block acts as",
          "options": [
            {
              "text": "a catalyst",
              "feedback": "It's consumed."
            },
            {
              "text": "a barrier coating",
              "feedback": "It's connected by a wire, not a coat."
            },
            {
              "text": "the anode, and is oxidised",
              "correct": true,
              "feedback": "It's more easily oxidised than iron."
            },
            {
              "text": "the cathode",
              "feedback": "The pipe is now the cathode."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "corrosion.p-case-pipes-2",
          "question": "The blocks must be replaced because",
          "options": [
            {
              "text": "iron deposits on them",
              "feedback": "Mg is oxidised; nothing deposits."
            },
            {
              "text": "they stop conducting",
              "feedback": "They dissolve away."
            },
            {
              "text": "they become too heavy",
              "feedback": "They're consumed, not weighted."
            },
            {
              "text": "magnesium is gradually used up by oxidation",
              "correct": true,
              "feedback": "It's sacrificed."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "corrosion.p-case-pipes-3",
          "question": "Which other metal could also be used?",
          "options": [
            {
              "text": "Zinc",
              "correct": true,
              "feedback": "Also below iron in E°."
            },
            {
              "text": "Tin",
              "feedback": "Tin is above iron: the pipe would corrode faster."
            },
            {
              "text": "Copper",
              "feedback": "Copper would speed up the pipe's corrosion."
            },
            {
              "text": "Silver",
              "feedback": "Silver is much less reactive than iron."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "corrosion.p-case-pipes-4",
          "question": "The E°cell between magnesium and iron is",
          "options": [
            {
              "text": "−1.92 V",
              "feedback": "Iron is the cathode here."
            },
            {
              "text": "2.80 V",
              "feedback": "Subtract: cathode (Fe) minus anode (Mg)."
            },
            {
              "text": "1.92 V",
              "correct": true,
              "feedback": "−0.44 − (−2.36)."
            },
            {
              "text": "0.44 V",
              "feedback": "Use both potentials."
            }
          ]
        }
      ]
    },
    {
      "id": "corrosion.p-galv-vs-tin",
      "kind": "written",
      "marks": 5,
      "level": "difficult",
      "question": "Explain, using electrode potentials, why (a) a zinc coating protects iron even when scratched, (b) a tin coating protects iron only while unbroken, and (c) iron rusts faster in contact with copper. E° (V): Zn²⁺/Zn −0.76, Fe²⁺/Fe −0.44, Sn²⁺/Sn −0.14, Cu²⁺/Cu +0.34.",
      "modelAnswer": "Rusting is electrochemical: the metal that is more easily oxidised (lower E°) becomes the anode and corrodes.\n(a) Zinc has a lower E° than iron, so at a scratch zinc is the anode and is oxidised, while iron is the cathode and is protected (sacrificial protection).\n(b) Tin has a higher E° than iron, so it protects only as a barrier; at a scratch iron becomes the anode and rusts.\n(c) Copper has a much higher E° than iron, so iron in contact with copper becomes the anode of a cell and is oxidised faster.\nSo a protective metal must have a lower reduction potential than iron to protect it sacrificially."
    },
  ],
  // practice-bank:end
};
