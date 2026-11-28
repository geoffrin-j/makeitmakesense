import type { Topic } from "../../schema";
import { ar } from "../shared";

export const acidReactions: Topic = {
  id: "acid-reactions",
  title: "Reactions of carboxylic acids",
  summary: "Break O–H and you get salts; replace –OH and you get acid chlorides, anhydrides, esters and amides; attack the –COOH group itself and you reduce or decarboxylate; or substitute the α-carbon (HVZ).",
  minutes: 20,
  screens: [
    {
      type: "hook",
      messages: ["Ethanoic acid heated with ethanol and a few drops of conc. H₂SO₄ gives a fruity smell. Heated with PCl₅, it gives fumes of HCl and a pungent liquid."],
      question: {
        kind: "mcq",
        id: "acid-reactions.which",
        question: "Which bond breaks in these two reactions?",
        options: [
          {
            text: "The C–OH bond: the –OH is replaced by –OC₂H₅ (an ester) or –Cl (an acid chloride)",
            correct: true,
            feedback: "Yes. These are reactions of the –COOH group in which –OH is replaced.",
          },
          { text: "The O–H bond only", feedback: "That gives salts. Here the whole –OH is replaced." },
          { text: "A C–C bond", feedback: "The carbon chain stays intact." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "**O–H cleavage**: with metals (Na) → salts + H₂; with alkalis (NaOH) → salts + water; with carbonates and **hydrogencarbonates** → salts + CO₂ (test for –COOH).",
        "**C–OH cleavage**: (1) **anhydrides**: heat with a strong dehydrating agent such as P₂O₅ or conc. H₂SO₄: $\\ce{2CH3COOH -> (CH3CO)2O + H2O}$. (2) **esterification**: with alcohols and conc. H₂SO₄ or dry HCl (reversible; remove water or use excess alcohol). (3) **acid chlorides**: with PCl₅, PCl₃ or **SOCl₂** (preferred, gaseous by-products). (4) **amides**: with NH₃ the ammonium salt forms first, which on heating loses water to give the amide.",
      ],
    },
    {
      type: "name-it",
      term: "Reactions of the –COOH group",
      statement:
        "**Reduction**: LiAlH₄ (or diborane) reduces RCOOH to the primary alcohol RCH₂OH; diborane doesn't reduce esters, nitro or halo groups. **Decarboxylation**: sodium salts of carboxylic acids heated with **soda lime** (NaOH + CaO, 3:1) lose CO₂ to give hydrocarbons with **one fewer carbon**: $\\ce{RCOONa ->[NaOH/CaO] RH}$ $\\ce{+ Na2CO3}$ (on heating). **Kolbe electrolysis** of aqueous sodium or potassium carboxylates also decarboxylates, giving alkanes with twice the alkyl group (2RCOO⁻ → R–R).",
    },
    {
      type: "predict",
      messages: ["Sodium propanoate is heated with soda lime."],
      question: {
        kind: "mcq",
        id: "acid-reactions.sodalime",
        question: "The gas formed is",
        options: [
          { text: "ethane", correct: true, feedback: "Yes. CH₃CH₂COONa loses CO₂: one carbon fewer." },
          { text: "propane", feedback: "Decarboxylation removes a carbon." },
          { text: "butane", feedback: "That's from Kolbe electrolysis (2 × C₂H₅)." },
        ],
      },
    },
    {
      type: "name-it",
      term: "Hell–Volhard–Zelinsky (HVZ) reaction",
      statement:
        "Carboxylic acids with an **α-hydrogen** are halogenated at the **α-position** by **chlorine or bromine with a little red phosphorus**, giving α-halocarboxylic acids: $\\ce{RCH2COOH ->[X2/red P]}$ $\\ce{RCH(X)COOH}$ (after adding water). **Ring substitution**: aromatic acids undergo electrophilic substitution; –COOH is **deactivating and meta-directing**: benzoic acid gives m-nitrobenzoic acid with conc. HNO₃/H₂SO₄. They **don't** undergo Friedel–Crafts reactions, because –COOH deactivates the ring and the catalyst (AlCl₃, a Lewis acid) binds to the –COOH group.",
    },
    {
      type: "trap",
      messages: ["A student tries the HVZ reaction on 2,2-dimethylpropanoic acid, (CH₃)₃CCOOH."],
      question: {
        kind: "mcq",
        id: "acid-reactions.hvz",
        question: "What happens?",
        options: [
          {
            text: "No α-halogenation: the α-carbon has no hydrogen",
            correct: true,
            feedback: "Yes. HVZ needs an α-hydrogen.",
          },
          { text: "It gives the α-bromo acid", feedback: "The α-carbon is quaternary: no H to replace." },
          { text: "The ring is brominated", feedback: "There's no ring." },
        ],
      },
    },
    {
      type: "worked",
      problem: "Give the main organic product: (a) CH₃COOH + SOCl₂; (b) CH₃COOH + NH₃, then heat; (c) CH₃CH₂COOH + Br₂/red P, then H₂O; (d) C₆H₅COOH + LiAlH₄, then H₃O⁺.",
      steps: [
        "(a) Ethanoyl chloride, CH₃COCl (with SO₂ and HCl).",
        "(b) Ammonium ethanoate first, then ethanamide, CH₃CONH₂.",
        "(c) HVZ: 2-bromopropanoic acid, CH₃CHBrCOOH.",
        "(d) Reduction: phenylmethanol (benzyl alcohol), C₆H₅CH₂OH.",
      ],
      answer: "CH₃COCl; CH₃CONH₂; CH₃CHBrCOOH; C₆H₅CH₂OH.",
    },
    {
      type: "explain-it",
      id: "acid-reactions.explain",
      prompt: "Describe, with equations, (a) esterification, (b) decarboxylation with soda lime, (c) the Hell–Volhard–Zelinsky reaction. Why doesn't benzoic acid undergo Friedel–Crafts reactions?",
      modelAnswer:
        "(a) Esterification: a carboxylic acid is heated with an alcohol in the presence of concentrated sulphuric acid or dry HCl, forming an ester and water in a reversible reaction: CH₃COOH + C₂H₅OH ⇌ CH₃COOC₂H₅ + H₂O; water is removed to drive it forward. (b) Decarboxylation: the sodium salt of a carboxylic acid heated with soda lime (NaOH and CaO in a 3:1 ratio) loses carbon dioxide to give a hydrocarbon with one fewer carbon: CH₃COONa + NaOH → CH₄ + Na₂CO₃. (c) Hell–Volhard–Zelinsky reaction: a carboxylic acid with an α-hydrogen, treated with chlorine or bromine in the presence of a little red phosphorus, gives an α-halocarboxylic acid: CH₃COOH → ClCH₂COOH. Benzoic acid doesn't undergo Friedel–Crafts reactions because the –COOH group deactivates the ring and the Lewis acid catalyst AlCl₃ gets bonded to the carboxyl group.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "1-mark",
          kind: "written",
          id: "acid-reactions.exam-sodalime",
          question: "What is soda lime?",
          modelAnswer: "A mixture of sodium hydroxide and calcium oxide in the ratio 3:1.",
        },
        {
          format: "assertion-reason",
          kind: "mcq",
          id: "acid-reactions.exam-ar",
          question:
            "**Assertion (A):** Thionyl chloride is the preferred reagent for converting carboxylic acids into acid chlorides.\n**Reason (R):** The by-products SO₂ and HCl are gases and escape.",
          options: ar(0, [
            "Correct.",
            "R explains A.",
            "R is true.",
            "A is true.",
          ]),
        },
        {
          format: "short-answer",
          kind: "written",
          id: "acid-reactions.exam-amide",
          question: "How is ethanamide prepared from ethanoic acid?",
          modelAnswer: "Ethanoic acid reacts with ammonia to give ammonium ethanoate, CH₃COONH₄.\nOn strong heating, ammonium ethanoate loses water to give ethanamide, CH₃CONH₂.",
        },
        {
          format: "challenge",
          kind: "mcq",
          id: "acid-reactions.exam-nitration",
          question: "Nitration of benzoic acid gives mainly",
          options: [
            { text: "3-nitrobenzoic acid", correct: true, feedback: "–COOH is meta-directing." },
            { text: "2-nitrobenzoic acid", feedback: "Not ortho." },
            { text: "4-nitrobenzoic acid", feedback: "Not para." },
            { text: "nitrobenzene", feedback: "The –COOH stays." },
          ],
        },
      ],
    },
    {
      type: "cheatsheet",
      definitions: [
        { term: "Decarboxylation", meaning: "Loss of CO₂: RCOONa + NaOH/CaO (heat) → RH + Na₂CO₃." },
        { term: "HVZ reaction", meaning: "RCH₂COOH + X₂/red P → RCH(X)COOH (α-halogenation)." },
      ],
      points: [
        "O–H cleavage: Na → H₂; NaOH → salt; NaHCO₃ → CO₂ (test).",
        "C–OH cleavage: P₂O₅/heat → anhydride; ROH + H⁺ → ester (reversible); PCl₅/PCl₃/SOCl₂ → RCOCl; NH₃ → RCOONH₄ → (heat) RCONH₂.",
        "LiAlH₄ or B₂H₆ → RCH₂OH. Soda lime → RH (one C fewer). Kolbe electrolysis → R–R.",
        "–COOH: deactivating, meta-directing; no Friedel–Crafts (AlCl₃ binds –COOH).",
      ],
      mistakes: ["HVZ needs an α-hydrogen.", "Decarboxylation removes one carbon; Kolbe electrolysis doubles the alkyl group."],
      examTips: ["Classify each reaction by which bond breaks: O–H, C–OH, or the whole –COOH."],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "acid-reactions.p-decarb",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "What is decarboxylation? Give an example.",
      "modelAnswer": "Decarboxylation is the removal of carbon dioxide from a carboxylic acid or its salt.\nSodium ethanoate heated with soda lime gives methane: CH₃COONa + NaOH → CH₄ + Na₂CO₃."
    },
    {
      "id": "acid-reactions.p-case-ester",
      "kind": "case",
      "marks": 4,
      "level": "easy",
      "passage": "In a school lab, ethanoic acid is warmed with ethanol and a few drops of conc. H₂SO₄. A fruity smell develops. The reaction is reversible.",
      "parts": [
        {
          "kind": "mcq",
          "id": "acid-reactions.p-case-ester-1",
          "question": "The fruity compound is",
          "options": [
            {
              "text": "ethanoyl chloride",
              "feedback": "Needs PCl₅/SOCl₂."
            },
            {
              "text": "ethanal",
              "feedback": "No oxidation."
            },
            {
              "text": "ethyl ethanoate",
              "correct": true,
              "feedback": "An ester."
            },
            {
              "text": "ethoxyethane",
              "feedback": "That's an ether."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "acid-reactions.p-case-ester-2",
          "question": "Conc. H₂SO₄ acts as",
          "options": [
            {
              "text": "a catalyst (and dehydrating agent)",
              "correct": true,
              "feedback": "Speeds up and removes water."
            },
            {
              "text": "a base",
              "feedback": "It's an acid."
            },
            {
              "text": "a reactant",
              "feedback": "Not consumed."
            },
            {
              "text": "an oxidant here",
              "feedback": "Not its role here."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "acid-reactions.p-case-ester-3",
          "question": "To get more ester you can",
          "options": [
            {
              "text": "add water",
              "feedback": "That pushes it back."
            },
            {
              "text": "cool the mixture to 0 °C only",
              "feedback": "Slows it."
            },
            {
              "text": "add NaOH",
              "feedback": "That hydrolyses the ester."
            },
            {
              "text": "remove water or use excess alcohol",
              "correct": true,
              "feedback": "Shift the equilibrium."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "acid-reactions.p-case-ester-4",
          "question": "The bond broken in the acid is",
          "options": [
            {
              "text": "C–H",
              "feedback": "No."
            },
            {
              "text": "C–C",
              "feedback": "No."
            },
            {
              "text": "C–OH",
              "correct": true,
              "feedback": "–OH replaced by –OC₂H₅."
            },
            {
              "text": "C=O",
              "feedback": "No."
            }
          ]
        }
      ]
    },
    {
      "id": "acid-reactions.p-acid-rxn-full",
      "kind": "written",
      "marks": 5,
      "level": "easy",
      "question": "Write equations for the reactions of ethanoic acid with (a) Na, (b) NaHCO₃, (c) PCl₅, (d) ethanol (H⁺), and (e) LiAlH₄.",
      "modelAnswer": "(a) 2CH₃COOH + 2Na → 2CH₃COONa + H₂.\n(b) CH₃COOH + NaHCO₃ → CH₃COONa + H₂O + CO₂.\n(c) CH₃COOH + PCl₅ → CH₃COCl + POCl₃ + HCl.\n(d) CH₃COOH + C₂H₅OH ⇌ CH₃COOC₂H₅ + H₂O (with conc. H₂SO₄).\n(e) CH₃COOH is reduced by LiAlH₄ (then H₂O) to ethanol, CH₃CH₂OH."
    },
    {
      "id": "acid-reactions.p-hvz",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "The Hell–Volhard–Zelinsky reaction introduces a halogen at",
      "options": [
        {
          "text": "the benzene ring",
          "feedback": "No."
        },
        {
          "text": "the carboxyl oxygen",
          "feedback": "No."
        },
        {
          "text": "the β-carbon",
          "feedback": "α-carbon."
        },
        {
          "text": "the α-carbon of a carboxylic acid",
          "correct": true,
          "feedback": "Using X₂ and red P."
        }
      ]
    },
    {
      "id": "acid-reactions.p-no-fc",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "Why doesn't benzoic acid undergo Friedel–Crafts reactions?",
      "modelAnswer": "The –COOH group withdraws electrons and deactivates the ring.\nAlso, the Lewis acid catalyst AlCl₃ bonds to the carboxyl group, so it can't generate the electrophile."
    },
    {
      "id": "acid-reactions.p-case-derivatives",
      "kind": "case",
      "marks": 4,
      "level": "average",
      "passage": "Ethanoic acid can be converted into several derivatives. A student tries PCl₅, P₂O₅ with heat, NH₃ followed by strong heating, and soda lime with the sodium salt.",
      "parts": [
        {
          "kind": "mcq",
          "id": "acid-reactions.p-case-derivatives-1",
          "question": "PCl₅ gives",
          "options": [
            {
              "text": "ethanoic anhydride",
              "feedback": "That's P₂O₅."
            },
            {
              "text": "ethanamide",
              "feedback": "That's NH₃ then heat."
            },
            {
              "text": "ethanoyl chloride",
              "correct": true,
              "feedback": "–OH → –Cl."
            },
            {
              "text": "methane",
              "feedback": "That's soda lime."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "acid-reactions.p-case-derivatives-2",
          "question": "P₂O₅ with heat gives",
          "options": [
            {
              "text": "ethanoic anhydride",
              "correct": true,
              "feedback": "Dehydration of two molecules."
            },
            {
              "text": "ethanoyl chloride",
              "feedback": "No."
            },
            {
              "text": "ethanal",
              "feedback": "No."
            },
            {
              "text": "ethene",
              "feedback": "No."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "acid-reactions.p-case-derivatives-3",
          "question": "NH₃ then strong heating gives",
          "options": [
            {
              "text": "ethanol",
              "feedback": "No."
            },
            {
              "text": "ethylamine",
              "feedback": "No reduction."
            },
            {
              "text": "ethanamide",
              "correct": true,
              "feedback": "Via ammonium ethanoate."
            },
            {
              "text": "ethanenitrile only",
              "feedback": "Stronger dehydration would be needed."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "acid-reactions.p-case-derivatives-4",
          "question": "Sodium ethanoate with soda lime gives",
          "options": [
            {
              "text": "ethane",
              "feedback": "One carbon fewer: methane."
            },
            {
              "text": "propane",
              "feedback": "No."
            },
            {
              "text": "ethanol",
              "feedback": "No."
            },
            {
              "text": "methane",
              "correct": true,
              "feedback": "Decarboxylation."
            }
          ]
        }
      ]
    },
    {
      "id": "acid-reactions.p-hvz-full",
      "kind": "written",
      "marks": 5,
      "level": "average",
      "question": "Explain the Hell–Volhard–Zelinsky reaction, the decarboxylation of carboxylic acids, and the reduction of acids, and say why –COOH is meta-directing.",
      "modelAnswer": "HVZ: a carboxylic acid with an α-hydrogen, treated with Cl₂ or Br₂ and a little red phosphorus, gives an α-halo acid, e.g. CH₃COOH → ClCH₂COOH.\nDecarboxylation: the sodium salt heated with soda lime loses CO₂, giving a hydrocarbon with one fewer carbon, e.g. CH₃COONa → CH₄.\nKolbe electrolysis of the salts also decarboxylates, giving R–R.\nReduction: LiAlH₄ or diborane reduces RCOOH to the primary alcohol RCH₂OH.\n–COOH withdraws electrons by resonance and induction, reducing electron density most at ortho and para positions, so electrophiles attack the meta position."
    },
    {
      "id": "acid-reactions.p-ar-diborane",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "**Assertion (A):** Diborane reduces a carboxylic acid group but not an ester group present in the same molecule.\n**Reason (R):** Diborane is a stronger reducing agent than LiAlH₄ in all cases.",
      "options": [
        {
          "text": "Both A and R are true, and R is the correct explanation of A.",
          "feedback": "R is false."
        },
        {
          "text": "Both A and R are true, but R is not the correct explanation of A.",
          "feedback": "R is false."
        },
        {
          "text": "A is true, but R is false.",
          "correct": true,
          "feedback": "Correct. A is true (diborane is selective); R is false."
        },
        {
          "text": "A is false, but R is true.",
          "feedback": "A is true."
        }
      ],
      "form": "assertion-reason"
    },
    {
      "id": "acid-reactions.p-kolbe-el",
      "kind": "written",
      "marks": 2,
      "level": "difficult",
      "question": "Compare the products of decarboxylating sodium propanoate (a) with soda lime and (b) by Kolbe electrolysis.",
      "modelAnswer": "(a) With soda lime, CO₂ is lost and ethane (one fewer carbon) forms.\n(b) Kolbe electrolysis joins two ethyl groups, giving butane, with CO₂ released at the anode."
    },
    {
      "id": "acid-reactions.p-case-hvz",
      "kind": "case",
      "marks": 4,
      "level": "difficult",
      "passage": "Propanoic acid is treated with Br₂ and a little red phosphorus, then water. The product is boiled with aqueous NaOH, then acidified.",
      "parts": [
        {
          "kind": "mcq",
          "id": "acid-reactions.p-case-hvz-1",
          "question": "The first product is",
          "options": [
            {
              "text": "propanoyl bromide only",
              "feedback": "Water converts it back to the acid."
            },
            {
              "text": "2-bromopropanoic acid",
              "correct": true,
              "feedback": "α-Bromination (HVZ)."
            },
            {
              "text": "3-bromopropanoic acid",
              "feedback": "HVZ is at α."
            },
            {
              "text": "bromoethane",
              "feedback": "No decarboxylation."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "acid-reactions.p-case-hvz-2",
          "question": "After NaOH and acidification, the product is",
          "options": [
            {
              "text": "ethanol",
              "feedback": "No."
            },
            {
              "text": "2-hydroxypropanoic acid (lactic acid)",
              "correct": true,
              "feedback": "OH replaces Br."
            },
            {
              "text": "propanoic acid",
              "feedback": "Br is replaced by OH."
            },
            {
              "text": "propenoic acid",
              "feedback": "Substitution, not elimination, in aqueous NaOH."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "acid-reactions.p-case-hvz-3",
          "question": "HVZ fails with",
          "options": [
            {
              "text": "butanoic acid",
              "feedback": "Has α-H."
            },
            {
              "text": "ethanoic acid",
              "feedback": "Has α-H."
            },
            {
              "text": "propanoic acid",
              "feedback": "Has α-H."
            },
            {
              "text": "2,2-dimethylpropanoic acid",
              "correct": true,
              "feedback": "No α-H."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "acid-reactions.p-case-hvz-4",
          "question": "The role of red phosphorus is to",
          "options": [
            {
              "text": "oxidise the acid",
              "feedback": "No."
            },
            {
              "text": "act as solvent",
              "feedback": "No."
            },
            {
              "text": "neutralise HBr",
              "feedback": "No."
            },
            {
              "text": "form PBr₃, which converts the acid to the acyl bromide",
              "correct": true,
              "feedback": "The acyl bromide enolises and brominates."
            }
          ]
        }
      ]
    },
  ],
  // practice-bank:end
};
