import type { Topic } from "../../schema";
import { ar } from "../shared";

export const vantHoffFactor: Topic = {
  id: "vant-hoff-factor",
  title: "Abnormal molar masses: the van 't Hoff factor",
  summary: "Salt lowers the freezing point of water twice as much as sugar does, mole for mole. Count the particles, not the formula units.",
  minutes: 18,
  screens: [
    {
      type: "hook",
      messages: ["0.1 mol of glucose in 1 kg of water lowers the freezing point by 0.186 K. 0.1 mol of NaCl in 1 kg of water lowers it by nearly 0.372 K."],
      question: {
        kind: "mcq",
        id: "vant-hoff-factor.nacl",
        question: "Why does NaCl have almost double the effect?",
        options: [
          {
            text: "Each NaCl gives two particles in water, Na⁺ and Cl⁻, so there are twice as many solute particles",
            correct: true,
            feedback: "Yes. Colligative properties count particles. 0.1 mol NaCl gives almost 0.2 mol of ions.",
          },
          { text: "NaCl is heavier than glucose", feedback: "Glucose (180) is heavier than NaCl (58.5). Mass doesn't matter; particle count does." },
          { text: "NaCl reacts with water", feedback: "It doesn't react; it dissociates into ions." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "If you used the NaCl result to find its molar mass, assuming it didn't dissociate, you'd get about 29 g mol⁻¹ instead of 58.5. A molar mass from a colligative property that's lower or higher than the real one is called an **abnormal molar mass**.",
        "It's **lower** when the solute **dissociates** (more particles). It's **higher** when the solute **associates** (fewer particles). Ethanoic acid in benzene pairs up into hydrogen-bonded **dimers**, $\\ce{2CH3COOH <=> (CH3COOH)2}$, so it seems to have about double its real molar mass.",
      ],
    },
    {
      type: "name-it",
      term: "van 't Hoff factor (i)",
      statement:
        "The **van 't Hoff factor** $i$ measures how far a solute's particle count differs from its formula units. $i$ = normal molar mass ÷ abnormal molar mass. Equally, $i$ = observed colligative property ÷ calculated colligative property, or total moles of particles after association or dissociation ÷ moles of particles before. For dissociation $i > 1$; for association $i < 1$; for a non-electrolyte $i = 1$.",
    },
    {
      type: "chat",
      messages: [
        "Including $i$ corrects every colligative equation: relative lowering $= i\\,\\dfrac{n_2}{n_1}$, $\\Delta T_b = i K_b m$, $\\Delta T_f = i K_f m$, and $\\pi = i\\,CRT$.",
        "For complete dissociation, $i$ equals the number of ions: NaCl and KCl give 2, $\\ce{K2SO4}$ and $\\ce{MgCl2}$ give 3. Real values are a bit lower except at infinite dilution, because ions attract each other and partly behave as pairs. For 0.1 m NaCl, $i$ is about 1.87.",
      ],
    },
    {
      type: "predict",
      messages: ["Equimolal (0.1 m) aqueous solutions of urea, KCl and $\\ce{K2SO4}$."],
      question: {
        kind: "mcq",
        id: "vant-hoff-factor.order",
        question: "Which has the lowest freezing point?",
        options: [
          { text: "$\\ce{K2SO4}$ (i ≈ 3)", correct: true, feedback: "Yes. Most particles, largest $\\Delta T_f$, lowest freezing point." },
          { text: "Urea (i = 1)", feedback: "Urea doesn't dissociate: smallest depression, so the highest freezing point." },
          { text: "KCl (i ≈ 2)", feedback: "K₂SO₄ gives three ions per formula unit, more than KCl's two." },
        ],
      },
    },
    {
      type: "derivation",
      title: "Degree of dissociation and association from i",
      steps: [
        "Dissociation: 1 formula unit gives $n$ ions. If a fraction $\\alpha$ dissociates, 1 mol gives $(1 - \\alpha) + n\\alpha$ mol of particles.",
        "So $i = 1 + (n - 1)\\alpha$, giving $\\alpha = \\dfrac{i - 1}{n - 1}$.",
        "Association: $n$ molecules join into one. If a fraction $\\alpha$ associates, 1 mol gives $(1 - \\alpha) + \\dfrac{\\alpha}{n}$ mol.",
        "So $i = 1 - \\alpha\\left(1 - \\dfrac{1}{n}\\right)$, giving $\\alpha = \\dfrac{1 - i}{1 - 1/n}$. For dimers ($n = 2$), $\\alpha = 2(1 - i)$.",
      ],
      result: "\\alpha_{\\text{diss}} = \\dfrac{i - 1}{n - 1}, \\quad \\alpha_{\\text{assoc}} = \\dfrac{1 - i}{1 - 1/n}",
    },
    {
      type: "worked",
      problem: "3.05 g of benzoic acid ($\\ce{C6H5COOH}$, M = 122 g mol⁻¹) in 50 g of benzene lowers the freezing point by 1.40 K. $K_f$ for benzene = 5.12 K kg mol⁻¹. Benzoic acid forms dimers in benzene. Find its abnormal molar mass, $i$, and the percentage that associates.",
      steps: [
        "Abnormal molar mass $= \\dfrac{1000 \\times 5.12 \\times 3.05}{1.40 \\times 50}$ $= \\dfrac{15\\,616}{70}$ $\\approx 223$ g mol⁻¹.",
        "$i = \\dfrac{122}{223}$ $= 0.547$.",
        "Dimers, $n = 2$: $\\alpha = 2(1 - i) = 2 \\times 0.453$ $= 0.906$.",
      ],
      answer: "Abnormal molar mass ≈ 223 g mol⁻¹, $i$ ≈ 0.55, and about 91% of the acid is associated into dimers.",
    },
    {
      type: "trap",
      messages: ["A student finds that a 0.01 m solution of a salt AB₂ has $i$ = 2.6 and says \"so it's 2.6 ÷ 3 = 87% dissociated\"."],
      question: {
        kind: "mcq",
        id: "vant-hoff-factor.alpha",
        question: "What is the correct degree of dissociation?",
        options: [
          { text: "80%: $\\alpha = (2.6 - 1)/(3 - 1)$", correct: true, feedback: "Yes. Undissociated units still count as one particle each, so use $(i - 1)/(n - 1)$." },
          { text: "87%, as the student said", feedback: "i/n ignores the undissociated formula units, which also count as particles." },
          { text: "160%", feedback: "You've forgotten to divide by $n - 1 = 2$." },
        ],
      },
    },
    {
      type: "explain-it",
      id: "vant-hoff-factor.explain",
      prompt: "What is the van 't Hoff factor? Explain why ethanoic acid shows a higher molar mass in benzene and NaCl a lower molar mass in water than expected.",
      modelAnswer:
        "The van 't Hoff factor i is the ratio of the normal molar mass to the abnormal molar mass found from a colligative property, which equals the ratio of the observed to the calculated colligative property, or of the moles of particles after association or dissociation to the moles before. Colligative properties depend on the number of particles. In benzene, ethanoic acid molecules form hydrogen-bonded dimers, halving the number of particles, so the colligative property is smaller and the molar mass appears about double (i < 1). In water NaCl dissociates into Na⁺ and Cl⁻ ions, nearly doubling the particles, so the colligative property is larger and the molar mass appears about half (i > 1).",
    },
    {
      type: "exam",
      questions: [
        {
          format: "1-mark",
          kind: "written",
          id: "vant-hoff-factor.exam-i",
          question: "What is the value of the van 't Hoff factor for $\\ce{K3[Fe(CN)6]}$, assuming complete dissociation?",
          modelAnswer: "i = 4: it gives 3 K⁺ ions and one [Fe(CN)₆]³⁻ ion.",
        },
        {
          format: "assertion-reason",
          kind: "mcq",
          id: "vant-hoff-factor.exam-ar",
          question:
            "**Assertion (A):** The molar mass of ethanoic acid found from depression of freezing point in benzene is about 120 g mol⁻¹.\n**Reason (R):** Ethanoic acid dissociates into ions in benzene.",
          options: ar(2, [
            "R is false: it associates (forms dimers), it doesn't ionise in benzene.",
            "R is false.",
            "Correct. A is true (double 60), but the reason is dimerisation, not dissociation.",
            "A is true.",
          ]),
        },
        {
          format: "short-answer",
          kind: "written",
          id: "vant-hoff-factor.exam-calc",
          question: "Find the depression of freezing point of a 0.050 m aqueous solution of $\\ce{CaCl2}$, assuming complete dissociation. ($K_f$ = 1.86 K kg mol⁻¹)",
          modelAnswer: "CaCl₂ gives Ca²⁺ + 2Cl⁻, so i = 3.\nΔTf = i Kf m = 3 × 1.86 × 0.050 = 0.28 K.",
        },
        {
          format: "challenge",
          kind: "mcq",
          id: "vant-hoff-factor.exam-pi",
          question: "Which 0.1 M aqueous solution has the highest osmotic pressure at 300 K?",
          options: [
            { text: "$\\ce{Al2(SO4)3}$", correct: true, feedback: "Yes. It gives 5 ions per formula unit: highest i." },
            { text: "$\\ce{Na2SO4}$", feedback: "3 ions; Al₂(SO₄)₃ gives 5." },
            { text: "Glucose", feedback: "No dissociation: i = 1, the lowest." },
            { text: "NaCl", feedback: "Only 2 ions per formula unit." },
          ],
        },
      ],
    },
    {
      type: "cheatsheet",
      definitions: [
        { term: "Abnormal molar mass", meaning: "A molar mass found from a colligative property that is lower or higher than the true value, because the solute dissociates or associates." },
        { term: "van 't Hoff factor (i)", meaning: "Normal molar mass ÷ abnormal molar mass = observed ÷ calculated colligative property." },
      ],
      formulas: [
        { tex: "\\Delta T_b = i K_b m,\\ \\ \\Delta T_f = i K_f m", note: "Modified for association or dissociation." },
        { tex: "\\pi = i\\,CRT", note: "Also relative lowering = i n₂/n₁." },
        { tex: "\\alpha = \\dfrac{i - 1}{n - 1}", note: "Degree of dissociation (n ions)." },
        { tex: "\\alpha = \\dfrac{1 - i}{1 - 1/n}", note: "Degree of association (n molecules join)." },
      ],
      points: [
        "Dissociation: i > 1, molar mass appears lower (NaCl, KCl ≈ 2; K₂SO₄, CaCl₂ ≈ 3).",
        "Association: i < 1, molar mass appears higher (ethanoic or benzoic acid dimers in benzene, i ≈ 0.5).",
        "Real i is a little below the ideal value because ions attract each other.",
      ],
      mistakes: ["Don't take α = i/n; undissociated units still count.", "Dissociation in water, association in non-polar solvents like benzene."],
      examTips: ["Write the dissociation or association equation first and count the particles."],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "vant-hoff-factor.p-i-na2so4",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "Assuming complete dissociation, the van 't Hoff factor of $\\ce{Na2SO4}$ is",
      "options": [
        {
          "text": "2",
          "feedback": "There are two Na⁺ ions plus the sulphate ion."
        },
        {
          "text": "3",
          "correct": true,
          "feedback": "2 Na⁺ + SO₄²⁻: three ions."
        },
        {
          "text": "7",
          "feedback": "Count ions, not atoms."
        },
        {
          "text": "1",
          "feedback": "That's for a non-electrolyte."
        }
      ]
    },
    {
      "id": "vant-hoff-factor.p-define-i",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "Define the van 't Hoff factor. What is its value for a solute that associates in solution?",
      "modelAnswer": "The van 't Hoff factor is the ratio of the normal molar mass of a solute to its abnormal molar mass from a colligative property.\nFor a solute that associates in solution, i is less than 1."
    },
    {
      "id": "vant-hoff-factor.p-ar-acetic",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "**Assertion (A):** The van 't Hoff factor of ethanoic acid in benzene is less than 1.\n**Reason (R):** Ethanoic acid ionises in benzene.",
      "options": [
        {
          "text": "Both A and R are true, and R is the correct explanation of A.",
          "feedback": "R is false: it forms dimers in benzene, it doesn't ionise."
        },
        {
          "text": "Both A and R are true, but R is not the correct explanation of A.",
          "feedback": "R is false."
        },
        {
          "text": "A is true, but R is false.",
          "correct": true,
          "feedback": "Correct. A is true (association), R is false."
        },
        {
          "text": "A is false, but R is true.",
          "feedback": "A is true."
        }
      ],
      "form": "assertion-reason"
    },
    {
      "id": "vant-hoff-factor.p-i-from-dtf",
      "kind": "written",
      "marks": 3,
      "level": "average",
      "question": "A 0.020 m aqueous solution of a salt AB freezes at −0.0707 °C. Find the van 't Hoff factor and the degree of dissociation. ($K_f$ = 1.86 K kg mol⁻¹)",
      "modelAnswer": "Calculated ΔTf without dissociation = 1.86 × 0.020 = 0.0372 K.\ni = observed ÷ calculated = 0.0707 ÷ 0.0372 = 1.90.\nFor AB, n = 2, so α = (i − 1)/(n − 1) = 0.90, that is 90% dissociated."
    },
    {
      "id": "vant-hoff-factor.p-case-dimer",
      "kind": "case",
      "marks": 4,
      "level": "average",
      "passage": "A student finds the molar mass of ethanoic acid ($\\ce{CH3COOH}$, M = 60 g mol⁻¹) by freezing point depression twice: in water, she gets about 58 g mol⁻¹; in benzene, she gets about 118 g mol⁻¹.",
      "parts": [
        {
          "kind": "mcq",
          "id": "vant-hoff-factor.p-case-dimer-1",
          "question": "In benzene, the high molar mass is because ethanoic acid",
          "options": [
            {
              "text": "reacts with benzene",
              "feedback": "No reaction occurs."
            },
            {
              "text": "is volatile",
              "feedback": "That isn't what doubles the molar mass."
            },
            {
              "text": "ionises completely",
              "feedback": "Ionising would lower the apparent molar mass."
            },
            {
              "text": "forms hydrogen-bonded dimers",
              "correct": true,
              "feedback": "Two molecules act as one particle."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "vant-hoff-factor.p-case-dimer-2",
          "question": "The van 't Hoff factor in benzene is about",
          "options": [
            {
              "text": "1.97",
              "feedback": "That's 118 ÷ 60; i = normal ÷ abnormal."
            },
            {
              "text": "2.00",
              "feedback": "i < 1 for association."
            },
            {
              "text": "0.51",
              "correct": true,
              "feedback": "60 ÷ 118."
            },
            {
              "text": "1.00",
              "feedback": "That's for no association."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "vant-hoff-factor.p-case-dimer-3",
          "question": "The apparent molar mass in water is slightly below 60 because ethanoic acid",
          "options": [
            {
              "text": "is insoluble in water",
              "feedback": "It is completely miscible."
            },
            {
              "text": "evaporates from the solution",
              "feedback": "That isn't assumed in the method."
            },
            {
              "text": "ionises slightly in water",
              "correct": true,
              "feedback": "A few molecules give H₃O⁺ and CH₃COO⁻, adding particles."
            },
            {
              "text": "dimerises in water",
              "feedback": "Dimers would raise the apparent molar mass."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "vant-hoff-factor.p-case-dimer-4",
          "question": "If 98% of the acid were dimerised in benzene, the value of i would be",
          "options": [
            {
              "text": "1.49",
              "feedback": "Association gives i below 1."
            },
            {
              "text": "0.98",
              "feedback": "i = 1 − α(1 − 1/n) = 1 − 0.98 × 0.5."
            },
            {
              "text": "0.51",
              "correct": true,
              "feedback": "i = 1 − α/2 = 1 − 0.49."
            },
            {
              "text": "0.02",
              "feedback": "Undimerised molecules and dimers both count as particles."
            }
          ]
        }
      ]
    },
    {
      "id": "vant-hoff-factor.p-vh-full",
      "kind": "written",
      "marks": 5,
      "level": "average",
      "question": "What is meant by an abnormal molar mass? Define the van 't Hoff factor and write the modified expressions for ΔTb, ΔTf and π. A 0.10 m aqueous solution of $\\ce{MgCl2}$ freezes at −0.558 °C; find $i$ and comment ($K_f$ = 1.86 K kg mol⁻¹).",
      "modelAnswer": "An abnormal molar mass is a molar mass found from a colligative property that is higher or lower than the true value because the solute associates or dissociates.\nThe van 't Hoff factor i is normal molar mass ÷ abnormal molar mass, or observed ÷ calculated colligative property.\nModified expressions: ΔTb = i Kb m, ΔTf = i Kf m and π = i CRT.\nCalculated ΔTf = 1.86 × 0.10 = 0.186 K, so i = 0.558 ÷ 0.186 = 3.0.\nSo MgCl₂ is completely dissociated into Mg²⁺ and 2Cl⁻ in this solution."
    },
    {
      "id": "vant-hoff-factor.p-alpha-ab2",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "A salt $\\ce{AB2}$ has a van 't Hoff factor of 2.5 in a dilute aqueous solution. Its degree of dissociation is",
      "options": [
        {
          "text": "50%",
          "feedback": "Use n = 3 ions for AB₂."
        },
        {
          "text": "100%",
          "feedback": "Complete dissociation would give i = 3."
        },
        {
          "text": "75%",
          "correct": true,
          "feedback": "α = (2.5 − 1)/(3 − 1) = 0.75."
        },
        {
          "text": "83%",
          "feedback": "That's 2.5/3; undissociated units count too, so use (i − 1)/(n − 1)."
        }
      ]
    },
    {
      "id": "vant-hoff-factor.p-ar-nacl-i",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "**Assertion (A):** The van 't Hoff factor of 0.1 m aqueous NaCl is slightly less than 2.\n**Reason (R):** NaCl is a covalent compound that does not ionise.",
      "options": [
        {
          "text": "Both A and R are true, and R is the correct explanation of A.",
          "feedback": "R is false: NaCl is ionic."
        },
        {
          "text": "Both A and R are true, but R is not the correct explanation of A.",
          "feedback": "R is false."
        },
        {
          "text": "A is true, but R is false.",
          "correct": true,
          "feedback": "Correct. A is true (ion pairing lowers i to about 1.87), but R is false."
        },
        {
          "text": "A is false, but R is true.",
          "feedback": "A is true."
        }
      ],
      "form": "assertion-reason"
    },
    {
      "id": "vant-hoff-factor.p-k4-dtf",
      "kind": "written",
      "marks": 2,
      "level": "difficult",
      "question": "Find the freezing point of a 0.010 m aqueous solution of $\\ce{K4[Fe(CN)6]}$, assuming complete dissociation. ($K_f$ = 1.86 K kg mol⁻¹)",
      "modelAnswer": "K₄[Fe(CN)₆] gives 4 K⁺ and one [Fe(CN)₆]⁴⁻, so i = 5.\nΔTf = 5 × 1.86 × 0.010 = 0.093 K, so the freezing point is −0.093 °C (273.06 K)."
    },
    {
      "id": "vant-hoff-factor.p-acetic-assoc",
      "kind": "written",
      "marks": 3,
      "level": "difficult",
      "question": "0.60 g of ethanoic acid (M = 60 g mol⁻¹) in 20 g of benzene lowers its freezing point by 1.40 K. Find the van 't Hoff factor and the percentage of the acid that is dimerised. ($K_f$ = 5.12 K kg mol⁻¹)",
      "modelAnswer": "Observed molar mass = 1000 Kf w₂/(ΔTf w₁) = (1000 × 5.12 × 0.60) ÷ (1.40 × 20) = 110 g mol⁻¹.\ni = normal ÷ observed molar mass = 60 ÷ 110 = 0.547.\nFor dimers, α = 2(1 − i) = 0.906, so about 91% of the acid is dimerised."
    },
    {
      "id": "vant-hoff-factor.p-case-salts",
      "kind": "case",
      "marks": 4,
      "level": "difficult",
      "passage": "The freezing points of four 0.010 m aqueous solutions were measured: urea −0.0186 °C, KCl −0.0365 °C, $\\ce{K2SO4}$ −0.0532 °C and an unknown salt X −0.0730 °C. For water $K_f$ = 1.86 K kg mol⁻¹.",
      "parts": [
        {
          "kind": "mcq",
          "id": "vant-hoff-factor.p-case-salts-1",
          "question": "The van 't Hoff factor of KCl here is about",
          "options": [
            {
              "text": "1.00",
              "feedback": "That's urea's value."
            },
            {
              "text": "0.51",
              "feedback": "Divide observed by calculated, not the reverse."
            },
            {
              "text": "2.00",
              "feedback": "Real values are a little below the ideal 2."
            },
            {
              "text": "1.96",
              "correct": true,
              "feedback": "0.0365 ÷ 0.0186."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "vant-hoff-factor.p-case-salts-2",
          "question": "The value of $i$ for $\\ce{K2SO4}$ is a little below 3 because",
          "options": [
            {
              "text": "the freezing point was measured wrongly",
              "feedback": "It's a real effect at this concentration."
            },
            {
              "text": "K₂SO₄ associates into dimers",
              "feedback": "Ionic salts don't dimerise in water like ethanoic acid in benzene."
            },
            {
              "text": "K₂SO₄ is a non-electrolyte",
              "feedback": "It's a strong electrolyte."
            },
            {
              "text": "some ions attract each other and behave as ion pairs",
              "correct": true,
              "feedback": "Interionic attraction reduces the effective number of particles."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "vant-hoff-factor.p-case-salts-3",
          "question": "Salt X most likely gives, per formula unit,",
          "options": [
            {
              "text": "6 ions",
              "feedback": "That would give about 0.11 °C."
            },
            {
              "text": "4 ions",
              "correct": true,
              "feedback": "i ≈ 0.0730 ÷ 0.0186 = 3.9."
            },
            {
              "text": "3 ions",
              "feedback": "That would give about 0.055 °C."
            },
            {
              "text": "2 ions",
              "feedback": "That would give about 0.037 °C."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "vant-hoff-factor.p-case-salts-4",
          "question": "A possible formula for X is",
          "options": [
            {
              "text": "NaCl",
              "feedback": "Two ions."
            },
            {
              "text": "$\\ce{Al2(SO4)3}$",
              "feedback": "Five ions."
            },
            {
              "text": "$\\ce{K3[Fe(CN)6]}$",
              "correct": true,
              "feedback": "3 K⁺ + [Fe(CN)₆]³⁻: four ions."
            },
            {
              "text": "$\\ce{MgSO4}$",
              "feedback": "Two ions."
            }
          ]
        }
      ]
    },
    {
      "id": "vant-hoff-factor.p-vh-dissoc-calc",
      "kind": "written",
      "marks": 5,
      "level": "difficult",
      "question": "Explain why electrolytes give abnormal colligative properties. Derive the relation between the van 't Hoff factor and the degree of dissociation for a solute that gives $n$ ions. A 0.050 m aqueous solution of $\\ce{CaCl2}$ freezes at −0.250 °C; find $i$ and the degree of dissociation ($K_f$ = 1.86 K kg mol⁻¹).",
      "modelAnswer": "Colligative properties depend on the number of particles; an electrolyte dissociates into ions, giving more particles than formula units, so the effect is larger than calculated and the molar mass appears lower.\nIf one formula unit gives n ions and a fraction α dissociates, one mole gives (1 − α) + nα moles of particles.\nSo i = 1 + (n − 1)α, which gives α = (i − 1)/(n − 1).\nCalculated ΔTf = 1.86 × 0.050 = 0.093 K, so i = 0.250 ÷ 0.093 = 2.69.\nFor CaCl₂, n = 3, so α = (2.69 − 1)/2 = 0.84, that is about 84% dissociated."
    },
  ],
  // practice-bank:end
};
