import type { Topic } from "../../schema";
import { ar } from "../shared";

export const commercialAlcohols: Topic = {
  id: "commercial-alcohols",
  title: "Commercially important alcohols: methanol and ethanol",
  summary: "Methanol from carbon monoxide, ethanol from molasses: two industrial alcohols, one deadly to drink and the other made deliberately undrinkable for industry.",
  minutes: 13,
  screens: [
    {
      type: "hook",
      messages: ["Tragedies with illicit liquor happen when it is contaminated with methanol. Doctors treat methanol poisoning by giving the patient diluted ethanol through a drip."],
      question: {
        kind: "mcq",
        id: "commercial-alcohols.poison",
        question: "Why does ethanol help?",
        options: [
          {
            text: "It keeps the enzymes that oxidise alcohols busy, so less methanol becomes toxic methanal and methanoic acid while the kidneys excrete it",
            correct: true,
            feedback: "Yes. The oxidising enzyme is swamped by ethanol, buying time.",
          },
          { text: "Ethanol reacts with methanol to make water", feedback: "They don't react with each other; it's competition for enzymes." },
          { text: "Ethanol is an antidote that destroys methanol", feedback: "It just slows methanol's conversion to toxic products." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "**Methanol**, CH₃OH, was once called **wood spirit** because it was made by destructive distillation of wood. Today it is made by **catalytic hydrogenation of carbon monoxide** at high temperature and pressure over a **ZnO–Cr₂O₃** catalyst: $\\ce{CO + 2H2 ->[ZnO–Cr2O3][high T, p] CH3OH}$.",
        "It is a colourless liquid, boiling point **337 K**, and **highly poisonous**: small amounts cause blindness, large amounts death. It's used as a solvent for paints and varnishes and, mainly, to make **methanal (formaldehyde)**.",
      ],
    },
    {
      type: "name-it",
      term: "Ethanol by fermentation",
      statement:
        "Sugar in **molasses**, sugarcane or fruits like grapes is converted into **glucose and fructose** (both C₆H₁₂O₆) by the enzyme **invertase**. Glucose and fructose are then **fermented** to ethanol and CO₂ by **zymase**, an enzyme in **yeast**: $\\ce{C6H12O6 ->[zymase] 2C2H5OH + 2CO2}$. Fermentation is **anaerobic** (no air). Zymase stops working once the alcohol content passes about **14%**.",
    },
    {
      type: "predict",
      messages: ["During wine making, air gets into the fermentation tank."],
      question: {
        kind: "mcq",
        id: "commercial-alcohols.air",
        question: "What goes wrong?",
        options: [
          { text: "Oxygen oxidises ethanol to ethanoic acid, spoiling the taste", correct: true, feedback: "Yes. That's why fermentation is kept anaerobic." },
          { text: "Fermentation speeds up", feedback: "Air harms the product instead." },
          { text: "Methanol forms", feedback: "The problem is oxidation to vinegar." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "**Ethanol** is a colourless liquid, boiling point **351 K**. It's used as a solvent in the paint industry and to make many carbon compounds. Large amounts are now also made by **hydration of ethene**.",
        "**Denatured alcohol**: commercial alcohol is made unfit to drink by adding **copper sulphate** (for colour) and **pyridine** (a foul-smelling liquid). Methanol is also sometimes added, which is why drinking it is so dangerous.",
        "In the body, ethanol depresses the central nervous system: moderate amounts affect judgement and lower inhibitions; higher amounts cause nausea and loss of consciousness; even higher amounts may affect breathing and can be fatal.",
      ],
    },
    {
      type: "trap",
      messages: ["A student says: \"Yeast can keep fermenting sugar until the drink is 50% alcohol.\""],
      question: {
        kind: "mcq",
        id: "commercial-alcohols.limit",
        question: "Why not?",
        options: [
          {
            text: "Zymase is inhibited once the alcohol content exceeds about 14%; stronger drinks need distillation",
            correct: true,
            feedback: "Yes. Fermentation alone stops around 14%.",
          },
          { text: "Yeast runs out of oxygen", feedback: "Fermentation is anaerobic anyway." },
          { text: "Sugar turns into methanol", feedback: "No." },
        ],
      },
    },
    {
      type: "worked",
      problem: "What mass of ethanol can be obtained by fermenting 360 g of glucose completely? (C₆H₁₂O₆ = 180 g mol⁻¹, C₂H₅OH = 46 g mol⁻¹)",
      steps: [
        "$\\ce{C6H12O6 -> 2C2H5OH + 2CO2}$: 1 mol glucose gives 2 mol ethanol.",
        "Moles of glucose = 360 ÷ 180 = 2.0 mol, so moles of ethanol = 4.0 mol.",
        "Mass of ethanol = 4.0 × 46 $= 184$ g.",
      ],
      answer: "184 g of ethanol (and 4.0 mol, 176 g, of CO₂).",
    },
    {
      type: "explain-it",
      id: "commercial-alcohols.explain",
      prompt: "Describe the commercial preparation of methanol and of ethanol, and explain what is meant by denaturation of alcohol.",
      modelAnswer:
        "Methanol is manufactured by the catalytic hydrogenation of carbon monoxide at high pressure and temperature in the presence of a ZnO–Cr₂O₃ catalyst: CO + 2H₂ → CH₃OH; it was formerly obtained by destructive distillation of wood. Ethanol is obtained commercially by fermentation: sugars in molasses, sugarcane or fruits are converted into glucose and fructose by the enzyme invertase, and these are fermented by zymase, an enzyme in yeast, into ethanol and carbon dioxide under anaerobic conditions; large amounts are also made by the hydration of ethene. Denaturation of alcohol means making commercial ethanol unfit for drinking by adding copper sulphate, which colours it, and pyridine, a foul-smelling liquid.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "1-mark",
          kind: "written",
          id: "commercial-alcohols.exam-catalyst",
          question: "Name the catalyst used in the manufacture of methanol from carbon monoxide.",
          modelAnswer: "ZnO–Cr₂O₃.",
        },
        {
          format: "assertion-reason",
          kind: "mcq",
          id: "commercial-alcohols.exam-ar",
          question:
            "**Assertion (A):** Fermentation of sugar to ethanol is carried out in the absence of air.\n**Reason (R):** Oxygen of air oxidises ethanol to ethanoic acid.",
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
          id: "commercial-alcohols.exam-enzymes",
          question: "Name the two enzymes involved in making ethanol from cane sugar, and the job of each.",
          modelAnswer: "Invertase converts sucrose (cane sugar) into glucose and fructose.\nZymase, found in yeast, ferments glucose and fructose into ethanol and carbon dioxide.",
        },
        {
          format: "challenge",
          kind: "mcq",
          id: "commercial-alcohols.exam-methanol",
          question: "Methanol causes blindness because in the body it is oxidised to",
          options: [
            { text: "methanal and then methanoic acid", correct: true, feedback: "These toxic products cause blindness and death." },
            { text: "ethanol", feedback: "Oxidation doesn't add carbons." },
            { text: "carbon monoxide", feedback: "It's oxidised to methanal and methanoic acid." },
            { text: "methane", feedback: "That's reduction, not oxidation." },
          ],
        },
      ],
    },
    {
      type: "cheatsheet",
      definitions: [{ term: "Denatured alcohol", meaning: "Commercial ethanol made unfit to drink by adding CuSO₄ (colour) and pyridine (smell)." }],
      formulas: [
        { tex: "\\ce{CO + 2H2 ->[ZnO–Cr2O3] CH3OH}", note: "High temperature and pressure." },
        { tex: "\\ce{C6H12O6 ->[zymase] 2C2H5OH + 2CO2}", note: "Fermentation (anaerobic)." },
      ],
      points: [
        "Methanol (wood spirit): bp 337 K; highly poisonous (blindness, death); solvent for paints, varnishes; makes formaldehyde.",
        "Ethanol: invertase (sucrose → glucose + fructose), zymase (→ ethanol + CO₂); stops at ~14%; air oxidises to ethanoic acid.",
        "Ethanol: bp 351 K; solvent; also by hydration of ethene.",
        "Methanol poisoning treated with intravenous dilute ethanol.",
      ],
      mistakes: ["Invertase and zymase do different jobs."],
      examTips: ["For fermentation calculations, 1 glucose → 2 ethanol + 2 CO₂."],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "commercial-alcohols.p-wood-spirit",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "Wood spirit is",
      "options": [
        {
          "text": "ethanol",
          "feedback": "Ethanol is from fermentation."
        },
        {
          "text": "phenol",
          "feedback": "Phenol is carbolic acid."
        },
        {
          "text": "methanol",
          "correct": true,
          "feedback": "Once made by destructive distillation of wood."
        },
        {
          "text": "propanol",
          "feedback": "No."
        }
      ]
    },
    {
      "id": "commercial-alcohols.p-denature",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "What is denatured alcohol? Why is it made?",
      "modelAnswer": "Denatured alcohol is commercial ethanol made unfit for drinking by adding copper sulphate (to colour it) and pyridine (a foul-smelling liquid).\nIt allows ethanol to be sold cheaply for industrial use without being drunk."
    },
    {
      "id": "commercial-alcohols.p-case-fermentation",
      "kind": "case",
      "marks": 4,
      "level": "easy",
      "passage": "In a sugar mill, molasses is diluted and yeast is added. The tank is sealed from air. After several days, the liquid contains about 12% ethanol and CO₂ has bubbled off.",
      "parts": [
        {
          "kind": "mcq",
          "id": "commercial-alcohols.p-case-fermentation-1",
          "question": "The enzyme converting sucrose to glucose and fructose is",
          "options": [
            {
              "text": "zymase",
              "feedback": "Zymase does the fermentation."
            },
            {
              "text": "invertase",
              "correct": true,
              "feedback": "First step."
            },
            {
              "text": "amylase",
              "feedback": "That acts on starch."
            },
            {
              "text": "pepsin",
              "feedback": "A protein-digesting enzyme."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "commercial-alcohols.p-case-fermentation-2",
          "question": "The enzyme converting glucose to ethanol is",
          "options": [
            {
              "text": "maltase",
              "feedback": "Acts on maltose."
            },
            {
              "text": "zymase",
              "correct": true,
              "feedback": "From yeast."
            },
            {
              "text": "invertase",
              "feedback": "That's the first step."
            },
            {
              "text": "lipase",
              "feedback": "Acts on fats."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "commercial-alcohols.p-case-fermentation-3",
          "question": "The tank is sealed from air because",
          "options": [
            {
              "text": "CO₂ must be kept in",
              "feedback": "CO₂ is released."
            },
            {
              "text": "yeast dies in the dark",
              "feedback": "Not the reason."
            },
            {
              "text": "air makes methanol",
              "feedback": "No."
            },
            {
              "text": "oxygen would oxidise ethanol to ethanoic acid",
              "correct": true,
              "feedback": "Anaerobic conditions are needed."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "commercial-alcohols.p-case-fermentation-4",
          "question": "Fermentation stops naturally at about",
          "options": [
            {
              "text": "14% ethanol",
              "correct": true,
              "feedback": "Zymase is inhibited."
            },
            {
              "text": "50% ethanol",
              "feedback": "Much lower."
            },
            {
              "text": "1% ethanol",
              "feedback": "Higher than that."
            },
            {
              "text": "95% ethanol",
              "feedback": "That's the azeotrope from distillation."
            }
          ]
        }
      ]
    },
    {
      "id": "commercial-alcohols.p-ar-methanol",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "**Assertion (A):** Methanol poisoning is treated by giving dilute ethanol intravenously.\n**Reason (R):** Methanol boils at 337 K.",
      "options": [
        {
          "text": "Both A and R are true, and R is the correct explanation of A.",
          "feedback": "R doesn't explain A: ethanol competes for the enzymes that oxidise methanol."
        },
        {
          "text": "Both A and R are true, but R is not the correct explanation of A.",
          "correct": true,
          "feedback": "Correct. Both true, but R is unrelated."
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
      "id": "commercial-alcohols.p-commercial-full",
      "kind": "written",
      "marks": 5,
      "level": "average",
      "question": "Describe the manufacture, properties and uses of methanol and ethanol, and explain the dangers of drinking methanol.",
      "modelAnswer": "Methanol is made by catalytic hydrogenation of carbon monoxide at high temperature and pressure over ZnO–Cr₂O₃; it was once made by destructive distillation of wood.\nIt is a colourless liquid (bp 337 K) used as a solvent for paints and varnishes and to make formaldehyde.\nEthanol is made by fermenting sugars with invertase and zymase from yeast, under anaerobic conditions, and by hydration of ethene.\nIt is a colourless liquid (bp 351 K) used as a solvent and to make many organic compounds; industrial ethanol is denatured with CuSO₄ and pyridine.\nMethanol is highly poisonous: in the body it is oxidised to methanal and then methanoic acid, which can cause blindness and death."
    },
    {
      "id": "commercial-alcohols.p-mass",
      "kind": "written",
      "marks": 2,
      "level": "difficult",
      "question": "What mass of glucose is needed to produce 4.6 g of ethanol by fermentation? (C = 12, H = 1, O = 16)",
      "modelAnswer": "C₆H₁₂O₆ → 2C₂H₅OH + 2CO₂, and 4.6 g of ethanol is 4.6 ÷ 46 = 0.10 mol, needing 0.050 mol of glucose.\nMass of glucose = 0.050 × 180 = 9.0 g."
    },
    {
      "id": "commercial-alcohols.p-case-poison",
      "kind": "case",
      "marks": 4,
      "level": "difficult",
      "passage": "After a batch of illicit liquor contaminated with methanol is drunk, several people lose their sight. Hospitals give the patients intravenous infusions of dilute ethanol while their kidneys clear the methanol.",
      "parts": [
        {
          "kind": "mcq",
          "id": "commercial-alcohols.p-case-poison-1",
          "question": "In the body, methanol is oxidised first to",
          "options": [
            {
              "text": "methane",
              "feedback": "That's reduction."
            },
            {
              "text": "ethanol",
              "feedback": "No carbon is added."
            },
            {
              "text": "methanal (formaldehyde)",
              "correct": true,
              "feedback": "Then to methanoic acid."
            },
            {
              "text": "carbon monoxide",
              "feedback": "No."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "commercial-alcohols.p-case-poison-2",
          "question": "The second oxidation product is",
          "options": [
            {
              "text": "methanol again",
              "feedback": "No."
            },
            {
              "text": "ethanoic acid",
              "feedback": "That's from ethanol."
            },
            {
              "text": "methanoic acid",
              "correct": true,
              "feedback": "Toxic: causes blindness."
            },
            {
              "text": "CO₂ only",
              "feedback": "Methanoic acid builds up."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "commercial-alcohols.p-case-poison-3",
          "question": "Ethanol helps because it",
          "options": [
            {
              "text": "cures blindness",
              "feedback": "It prevents damage, not cures it."
            },
            {
              "text": "neutralises methanoic acid",
              "feedback": "It isn't a base."
            },
            {
              "text": "reacts with methanol",
              "feedback": "They don't react."
            },
            {
              "text": "swamps the enzyme that oxidises methanal to acid, slowing toxic product formation",
              "correct": true,
              "feedback": "Competition for enzymes."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "commercial-alcohols.p-case-poison-4",
          "question": "Commercial alcohol may contain methanol because",
          "options": [
            {
              "text": "fermentation produces lots of methanol",
              "feedback": "Mainly ethanol."
            },
            {
              "text": "methanol is sometimes added to denature it",
              "correct": true,
              "feedback": "Making it unfit to drink."
            },
            {
              "text": "methanol is cheaper to taste",
              "feedback": "No."
            },
            {
              "text": "ethanol turns into methanol on storage",
              "feedback": "No."
            }
          ]
        }
      ]
    },
  ],
  // practice-bank:end
};
