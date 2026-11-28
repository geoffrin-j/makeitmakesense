import type { Topic } from "../../schema";
import { ar } from "../shared";

export const alkeneReactions: Topic = {
  id: "alkene-reactions",
  title: "Reactions of alkenes and Markovnikov's rule",
  summary: "HBr adds to propene in one direction, unless a trace of peroxide is present. Then it flips.",
  minutes: 14,
  screens: [
    {
      type: "hook",
      messages: [
        "Shake an alkene with reddish-brown bromine water (or bromine in $\\ce{CCl4}$). The colour disappears instantly.",
      ],
      question: {
        kind: "mcq",
        id: "alkene-reactions.bromine",
        question: "What's happening?",
        options: [
          {
            text: "Bromine adds across the C=C bond, forming a colourless dibromide",
            correct: true,
            feedback: "Yes. This decolourisation is the standard test for unsaturation.",
          },
          { text: "Bromine evaporates", feedback: "The colour disappears because bromine reacts with the double bond." },
          { text: "Bromine substitutes a hydrogen", feedback: "Alkenes react by addition, not substitution, with bromine." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "Alkenes undergo **addition reactions**: the π bond breaks and two new σ bonds form. They add $\\ce{H2}$ (Ni/Pt), halogens ($\\ce{X2}$), hydrogen halides (HX), conc. $\\ce{H2SO4}$ (alkyl hydrogen sulphate) and water (with acid, giving alcohols).",
        "With a symmetrical alkene like ethene, HBr adds only one way. With an unsymmetrical one like propene, two products are possible.",
      ],
    },
    {
      type: "name-it",
      term: "Markovnikov's rule",
      statement:
        "When an unsymmetrical reagent (like HX) adds to an unsymmetrical alkene, the negative part of the reagent goes to the double-bonded carbon that has **fewer** hydrogen atoms. So $\\ce{CH3CH=CH2 + HBr -> CH3CHBrCH3}$ (2-bromopropane). It works because the reaction goes via the more stable (secondary) carbocation.",
    },
    {
      type: "trap",
      messages: ["Now add HBr to propene in the presence of a peroxide (like benzoyl peroxide)."],
      question: {
        kind: "mcq",
        id: "alkene-reactions.peroxide",
        question: "What is the main product?",
        options: [
          {
            text: "1-Bromopropane",
            correct: true,
            feedback: "Yes. Anti-Markovnikov addition (peroxide or Kharash effect): it goes by a free radical mechanism.",
          },
          { text: "2-Bromopropane", feedback: "That's without peroxide. Peroxide switches the mechanism to free radical and reverses the orientation." },
        ],
      },
      after: ["The peroxide effect works only for HBr, not for HCl or HI."],
    },
    {
      type: "chat",
      messages: [
        "**Oxidation:** cold, dilute alkaline $\\ce{KMnO4}$ (**Baeyer's reagent**) adds two –OH groups (a diol), and its purple colour disappears: another test for unsaturation. Acidic $\\ce{KMnO4}$ breaks the double bond, giving acids or ketones.",
        "**Ozonolysis:** $\\ce{O3}$ followed by Zn/water splits the C=C into two carbonyl compounds, which reveals where the double bond was. **Polymerisation:** many ethene molecules join into polythene.",
      ],
    },
    {
      type: "predict",
      messages: ["Ozonolysis of but-2-ene, $\\ce{CH3CH=CHCH3}$, cuts the molecule at the double bond."],
      question: {
        kind: "mcq",
        id: "alkene-reactions.ozonolysis",
        question: "What is formed?",
        options: [
          { text: "Two molecules of ethanal ($\\ce{CH3CHO}$)", correct: true, feedback: "Yes. Each half becomes CH₃CH=O." },
          { text: "Propanal and methanal", feedback: "That would come from but-1-ene (CH₃CH₂CH=CH₂)." },
          { text: "Butanal", feedback: "Ozonolysis splits the chain at the C=C into two pieces." },
        ],
      },
    },
    {
      type: "worked",
      problem: "(a) Predict the product of HBr with 2-methylpropene, $\\ce{(CH3)2C=CH2}$, without and with peroxide. (b) An alkene gives propanone ($\\ce{CH3COCH3}$) and ethanal ($\\ce{CH3CHO}$) on ozonolysis. Identify it.",
      steps: [
        "(a) Markovnikov: Br goes to the double-bonded carbon with fewer H (C2, which has none): **2-bromo-2-methylpropane**, $\\ce{(CH3)3CBr}$, via the stable tertiary carbocation.",
        "With peroxide (anti-Markovnikov, HBr only): Br goes to C1 → **1-bromo-2-methylpropane**, $\\ce{(CH3)2CHCH2Br}$.",
        "(b) Ozonolysis turns each half of C=C into C=O. Join the two carbonyl carbons back with a double bond: $\\ce{(CH3)2C=O}$ + $\\ce{O=CHCH3}$ → $\\ce{(CH3)2C=CHCH3}$.",
        "That's **2-methylbut-2-ene**.",
      ],
      answer: "(a) (CH₃)₃CBr without peroxide; (CH₃)₂CHCH₂Br with peroxide. (b) 2-Methylbut-2-ene.",
    },
    {
      type: "explain-it",
      id: "alkene-reactions.explain-markovnikov",
      prompt: "Explain, using carbocation stability, why HBr adds to propene to give 2-bromopropane.",
      modelAnswer:
        "H⁺ from HBr attacks the double bond first. If it adds to the CH₂ end, a secondary carbocation (CH₃–C⁺H–CH₃) forms; if it adds to the middle carbon, a primary carbocation (CH₃CH₂C⁺H₂) forms. The secondary carbocation is more stable (more alkyl groups, more hyperconjugation), so it forms faster. Br⁻ then attacks it, giving 2-bromopropane, as Markovnikov's rule predicts.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "1-mark",
          kind: "written",
          id: "alkene-reactions.exam-test",
          question: "Name two tests for unsaturation in an organic compound.",
          modelAnswer: "(1) Bromine water / Br₂ in CCl₄ is decolourised. (2) Baeyer's reagent (cold, dilute alkaline KMnO₄) is decolourised.",
        },
        {
          format: "assertion-reason",
          kind: "mcq",
          id: "alkene-reactions.exam-ar-hcl",
          question:
            "**Assertion (A):** The peroxide effect is not observed with HCl.\n**Reason (R):** The H–Cl bond is too strong to be broken by the free radicals formed from the peroxide.",
          options: ar(0, [
            "Correct. Without Cl· radicals, the free radical (anti-Markovnikov) path can't start.",
            "R is the reason for A.",
            "R is true: the H–Cl bond (about 430 kJ mol⁻¹) is stronger than H–Br.",
            "A is true: only HBr shows the peroxide effect.",
          ]),
        },
        {
          format: "short-answer",
          kind: "written",
          id: "alkene-reactions.exam-propene",
          question: "Write the products of propene with HBr (a) without peroxide (b) with peroxide. Name the rule or effect in each case.",
          modelAnswer:
            "(a) CH₃CHBrCH₃, 2-bromopropane (Markovnikov's rule).\n(b) CH₃CH₂CH₂Br, 1-bromopropane (peroxide / Kharash effect, anti-Markovnikov).",
        },
        {
          format: "challenge",
          kind: "mcq",
          id: "alkene-reactions.exam-ozonolysis",
          question: "Ozonolysis of an alkene gives propanone and ethanal. The alkene is:",
          options: [
            { text: "2-Methylbut-2-ene, $\\ce{(CH3)2C=CHCH3}$", correct: true, feedback: "Yes. (CH₃)₂C= → propanone; =CHCH₃ → ethanal." },
            { text: "But-2-ene", feedback: "That gives two ethanal molecules." },
            { text: "2-Methylpropene", feedback: "That gives propanone and methanal." },
            { text: "Pent-2-ene", feedback: "That gives ethanal and propanal." },
          ],
        },
      ],
    },
    {
      type: "cheatsheet",
      definitions: [
        { term: "Markovnikov's rule", meaning: "In addition of HX to an unsymmetrical alkene, X goes to the double-bonded carbon with fewer H atoms." },
        { term: "Peroxide (Kharash) effect", meaning: "Anti-Markovnikov addition of HBr in the presence of peroxide, via free radicals." },
        { term: "Baeyer's reagent", meaning: "Cold, dilute alkaline KMnO₄; converts alkenes to diols and is decolourised." },
        { term: "Ozonolysis", meaning: "Cleavage of C=C by O₃ followed by Zn/H₂O, giving aldehydes and/or ketones." },
      ],
      points: [
        "Additions: H₂ (Ni), X₂, HX, conc. H₂SO₄, H₂O/H⁺.",
        "Br₂ water / Br₂ in CCl₄ decolourised → test for unsaturation.",
        "Propene + HBr → 2-bromopropane; with peroxide → 1-bromopropane.",
        "Peroxide effect only with HBr (not HCl, HI).",
        "Ozonolysis locates the double bond.",
        "Polymerisation: n CH₂=CH₂ → polythene.",
      ],
      mistakes: [
        "Don't apply anti-Markovnikov to HCl or HI; peroxide effect is only for HBr.",
        "Don't forget ozonolysis cuts the C=C bond.",
      ],
      examTips: [
        "For ozonolysis, split the C=C and put =O on each carbon.",
        "Explain Markovnikov with carbocation stability (2° > 1°).",
      ],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "alkene-reactions.p-ar-bromine",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "**Assertion (A):** Ethene decolourises bromine water.\n**Reason (R):** Ethene is a saturated hydrocarbon.",
      "options": [
        {
          "text": "Both A and R are true, and R is the correct explanation of A.",
          "feedback": "R is false."
        },
        {
          "text": "Both A and R are true, but R is not the correct explanation of A.",
          "feedback": "R is false: ethene has a C=C bond, so it is unsaturated."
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
      "id": "alkene-reactions.p-br2",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "What happens when ethene is passed through a solution of bromine in $\\ce{CCl4}$? Write the equation.",
      "modelAnswer": "The red-brown colour of bromine disappears, because bromine adds across the double bond.\nThe product is 1,2-dibromoethane: $\\ce{CH2=CH2 + Br2 -> BrCH2CH2Br}$."
    },
    {
      "id": "alkene-reactions.p-case-tests",
      "kind": "case",
      "marks": 4,
      "level": "easy",
      "passage": "Two common tests show that a hydrocarbon is unsaturated. Bromine water (red-brown) is decolourised by alkenes and alkynes. Baeyer's reagent, cold dilute alkaline $\\ce{KMnO4}$ (purple), is decolourised, giving a brown precipitate of $\\ce{MnO2}$.",
      "parts": [
        {
          "kind": "mcq",
          "id": "alkene-reactions.p-case-tests-1",
          "question": "Which compound decolourises bromine water?",
          "options": [
            {
              "text": "Methane",
              "feedback": "It's saturated."
            },
            {
              "text": "Propene",
              "correct": true,
              "feedback": "It has a C=C bond."
            },
            {
              "text": "Cyclohexane",
              "feedback": "It's saturated."
            },
            {
              "text": "Propane",
              "feedback": "Alkanes are saturated."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "alkene-reactions.p-case-tests-2",
          "question": "Ethene with Baeyer's reagent gives",
          "options": [
            {
              "text": "ethanoic acid",
              "feedback": "Cold, dilute KMnO₄ is mild."
            },
            {
              "text": "ethane-1,2-diol",
              "correct": true,
              "feedback": "Two OH groups add across C=C."
            },
            {
              "text": "no reaction",
              "feedback": "Ethene reacts."
            },
            {
              "text": "ethanol",
              "feedback": "Two OH groups add."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "alkene-reactions.p-case-tests-3",
          "question": "Benzene with bromine water at room temperature",
          "options": [
            {
              "text": "doesn't decolourise it",
              "correct": true,
              "feedback": "Benzene resists addition."
            },
            {
              "text": "decolourises it quickly",
              "feedback": "It's aromatic, not like an alkene."
            },
            {
              "text": "gives a brown precipitate",
              "feedback": "There's no reaction."
            },
            {
              "text": "explodes",
              "feedback": "Nothing happens."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "alkene-reactions.p-case-tests-4",
          "question": "In Baeyer's test, the brown precipitate is",
          "options": [
            {
              "text": "$\\ce{KMnO4}$",
              "feedback": "That's purple and dissolved."
            },
            {
              "text": "$\\ce{Br2}$",
              "feedback": "No bromine is involved."
            },
            {
              "text": "$\\ce{MnO2}$",
              "correct": true,
              "feedback": "Mn goes from +7 to +4."
            },
            {
              "text": "$\\ce{Mn^2+}$",
              "feedback": "That forms in acid and is colourless."
            }
          ]
        }
      ]
    },
    {
      "id": "alkene-reactions.p-ethene-five",
      "kind": "written",
      "marks": 5,
      "level": "easy",
      "question": "Write equations for the reactions of ethene with: (a) hydrogen over nickel, (b) bromine, (c) hydrogen bromide, (d) water with an acid catalyst, (e) cold dilute alkaline $\\ce{KMnO4}$.",
      "modelAnswer": "(a) With hydrogen over nickel, ethene is reduced to ethane: $\\ce{CH2=CH2 + H2 -> CH3CH3}$.\n(b) With bromine, it adds across the double bond to give 1,2-dibromoethane: $\\ce{CH2=CH2 + Br2 -> BrCH2CH2Br}$.\n(c) With hydrogen bromide, ethene gives bromoethane: $\\ce{CH2=CH2 + HBr -> CH3CH2Br}$.\n(d) With water and an acid catalyst, it adds water to give ethanol: $\\ce{CH2=CH2 + H2O -> CH3CH2OH}$.\n(e) With cold dilute alkaline permanganate, two OH groups add to give ethane-1,2-diol, $\\ce{HOCH2CH2OH}$."
    },
    {
      "id": "alkene-reactions.p-peroxide",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "Propene reacts with HBr in the presence of a peroxide to give mainly",
      "options": [
        {
          "text": "propane",
          "feedback": "HBr adds; nothing is reduced."
        },
        {
          "text": "2-bromopropane",
          "feedback": "That's without peroxide."
        },
        {
          "text": "1,2-dibromopropane",
          "feedback": "That needs Br₂."
        },
        {
          "text": "1-bromopropane",
          "correct": true,
          "feedback": "Anti-Markovnikov addition by a free-radical route."
        }
      ]
    },
    {
      "id": "alkene-reactions.p-ar-peroxide",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "**Assertion (A):** Addition of HBr to propene in the presence of a peroxide gives 1-bromopropane.\n**Reason (R):** The peroxide makes the reaction go by a free-radical mechanism.",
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
      "id": "alkene-reactions.p-anti-mark",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "Write the main product when propene reacts with HBr (i) without and (ii) with benzoyl peroxide. Name the rule followed in each case.",
      "modelAnswer": "(i) Without peroxide the main product is 2-bromopropane: the hydrogen goes to the carbon that already has more hydrogens (Markovnikov's rule).\n(ii) With peroxide, the addition follows the anti-Markovnikov rule (the peroxide or Kharasch effect), giving 1-bromopropane."
    },
    {
      "id": "alkene-reactions.p-ozonolysis",
      "kind": "written",
      "marks": 3,
      "level": "average",
      "question": "Write the products of ozonolysis (ozone, then Zn and water) of (i) but-1-ene and (ii) 2-methylpropene. How is ozonolysis useful?",
      "modelAnswer": "(i) Breaking the C=C bond of but-1-ene gives propanal and methanal: $\\ce{CH3CH2CHO + HCHO}$.\n(ii) Breaking the C=C bond of 2-methylpropene gives propanone and methanal: $\\ce{(CH3)2CO + HCHO}$.\nThe carbonyl products show where the double bond was, so ozonolysis helps find the position of a double bond in an unknown alkene."
    },
    {
      "id": "alkene-reactions.p-case-isobutene",
      "kind": "case",
      "marks": 4,
      "level": "average",
      "passage": "2-Methylpropene, $\\ce{(CH3)2C=CH2}$, adds hydrogen bromide. Without peroxide it follows Markovnikov's rule; with a peroxide, HBr adds by a free-radical route the opposite way.",
      "parts": [
        {
          "kind": "mcq",
          "id": "alkene-reactions.p-case-isobutene-1",
          "question": "Without peroxide, the main product is",
          "options": [
            {
              "text": "1-bromo-2-methylpropane",
              "feedback": "That's the peroxide product."
            },
            {
              "text": "2-methylpropane",
              "feedback": "HBr adds; nothing is reduced."
            },
            {
              "text": "1,2-dibromo-2-methylpropane",
              "feedback": "That needs Br₂."
            },
            {
              "text": "2-bromo-2-methylpropane",
              "correct": true,
              "feedback": "H⁺ adds to CH₂, giving the tertiary carbocation."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "alkene-reactions.p-case-isobutene-2",
          "question": "With peroxide, the main product is",
          "options": [
            {
              "text": "no reaction",
              "feedback": "It reacts."
            },
            {
              "text": "1-bromo-2-methylpropane",
              "correct": true,
              "feedback": "Br adds to the CH₂ end."
            },
            {
              "text": "2-methylpropan-2-ol",
              "feedback": "That's from water."
            },
            {
              "text": "2-bromo-2-methylpropane",
              "feedback": "That's without peroxide."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "alkene-reactions.p-case-isobutene-3",
          "question": "The peroxide effect is seen with",
          "options": [
            {
              "text": "HCl, HBr and HI",
              "feedback": "Only HBr shows it."
            },
            {
              "text": "HI only",
              "feedback": "Only HBr."
            },
            {
              "text": "HBr only",
              "correct": true,
              "feedback": "Not with HCl or HI."
            },
            {
              "text": "HCl only",
              "feedback": "The H–Cl bond is too strong."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "alkene-reactions.p-case-isobutene-4",
          "question": "In the radical route, the first species to add to the alkene is",
          "options": [
            {
              "text": "a bromide ion",
              "feedback": "It's a radical."
            },
            {
              "text": "a bromine atom",
              "correct": true,
              "feedback": "Br· adds to give the more stable radical."
            },
            {
              "text": "a proton",
              "feedback": "That's the ionic route."
            },
            {
              "text": "a peroxide",
              "feedback": "The peroxide starts the chain."
            }
          ]
        }
      ]
    },
    {
      "id": "alkene-reactions.p-ozonolysis-id",
      "kind": "written",
      "marks": 5,
      "level": "average",
      "question": "An alkene $\\ce{C5H10}$ gives propanone and ethanal on ozonolysis. (a) Deduce its structure and IUPAC name. (b) Write the ozonolysis equation. (c) Write the main product when it reacts with HBr (no peroxide). (d) Does it show geometrical isomerism?",
      "modelAnswer": "(a) Joining the carbonyl carbons of propanone, $\\ce{(CH3)2C=O}$, and ethanal, $\\ce{CH3CH=O}$, by a double bond gives $\\ce{(CH3)2C=CHCH3}$.\nIts IUPAC name is 2-methylbut-2-ene.\n(b) On ozonolysis, $\\ce{(CH3)2C=CHCH3 + O3}$, then Zn and water, gives $\\ce{(CH3)2CO + CH3CHO}$.\n(c) By Markovnikov's rule, the hydrogen adds to the CH carbon and bromine to the carbon with two methyls, giving 2-bromo-2-methylbutane.\n(d) No: one double-bonded carbon carries two identical methyl groups, so cis and trans forms aren't possible."
    },
    {
      "id": "alkene-reactions.p-only-propanone",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "Which alkene gives only propanone on ozonolysis?",
      "options": [
        {
          "text": "2-Methylpropene",
          "feedback": "That gives propanone and methanal."
        },
        {
          "text": "But-2-ene",
          "feedback": "That gives ethanal."
        },
        {
          "text": "2-Methylbut-2-ene",
          "feedback": "That gives propanone and ethanal."
        },
        {
          "text": "2,3-Dimethylbut-2-ene",
          "correct": true,
          "feedback": "(CH₃)₂C=C(CH₃)₂ splits into two (CH₃)₂CO."
        }
      ]
    },
    {
      "id": "alkene-reactions.p-peroxide-mech",
      "kind": "written",
      "marks": 3,
      "level": "difficult",
      "question": "Explain the peroxide effect in the addition of HBr to propene. Why is it not seen with HCl or HI?",
      "modelAnswer": "The peroxide splits into radicals, which take a hydrogen from HBr to form bromine atoms, starting a free-radical chain.\nA bromine atom adds to the $\\ce{CH2}$ end of propene, giving the more stable secondary radical, which then takes H from HBr to give 1-bromopropane.\nWith HCl the H–Cl bond is too strong to break this way, and with HI the iodine atoms join to form $\\ce{I2}$ instead of adding, so only HBr shows the effect."
    },
    {
      "id": "alkene-reactions.p-case-unknown",
      "kind": "case",
      "marks": 4,
      "level": "difficult",
      "passage": "An unknown hydrocarbon A, $\\ce{C6H12}$, decolourises bromine water. On ozonolysis it gives only one product, propanal. A exists as two geometrical isomers.",
      "parts": [
        {
          "kind": "mcq",
          "id": "alkene-reactions.p-case-unknown-1",
          "question": "The structure of A is",
          "options": [
            {
              "text": "$\\ce{CH2=CHCH2CH2CH2CH3}$",
              "feedback": "That gives methanal and pentanal."
            },
            {
              "text": "$\\ce{CH3CH=CHCH2CH2CH3}$",
              "feedback": "That gives ethanal and butanal."
            },
            {
              "text": "$\\ce{CH3CH2CH=CHCH2CH3}$",
              "correct": true,
              "feedback": "Each half gives CH₃CH₂CHO."
            },
            {
              "text": "$\\ce{(CH3)2C=C(CH3)2}$",
              "feedback": "That gives propanone."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "alkene-reactions.p-case-unknown-2",
          "question": "The IUPAC name of A is",
          "options": [
            {
              "text": "hex-2-ene",
              "feedback": "That gives two different aldehydes."
            },
            {
              "text": "hex-3-ene",
              "correct": true,
              "feedback": "Double bond between C3 and C4."
            },
            {
              "text": "hex-1-ene",
              "feedback": "That gives methanal."
            },
            {
              "text": "2,3-dimethylbut-2-ene",
              "feedback": "That gives propanone."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "alkene-reactions.p-case-unknown-3",
          "question": "Adding HBr to A gives",
          "options": [
            {
              "text": "a mixture of 2- and 3-bromohexane",
              "feedback": "Both ends of C=C are the same."
            },
            {
              "text": "no reaction",
              "feedback": "It adds HBr."
            },
            {
              "text": "only 3-bromohexane",
              "correct": true,
              "feedback": "The molecule is symmetrical."
            },
            {
              "text": "1-bromohexane",
              "feedback": "Bromine adds at C3."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "alkene-reactions.p-case-unknown-4",
          "question": "A shows geometrical isomerism because",
          "options": [
            {
              "text": "it decolourises bromine",
              "feedback": "That shows unsaturation."
            },
            {
              "text": "each double-bonded carbon has an H and an ethyl group",
              "correct": true,
              "feedback": "Two different groups on each carbon."
            },
            {
              "text": "it is symmetrical",
              "feedback": "It's the different groups on each carbon."
            },
            {
              "text": "it has six carbons",
              "feedback": "It's the groups on C=C that matter."
            }
          ]
        }
      ]
    },
    {
      "id": "alkene-reactions.p-hex3ene",
      "kind": "written",
      "marks": 5,
      "level": "difficult",
      "question": "An alkene A ($\\ce{C6H12}$) gives only propanal on ozonolysis. (a) Deduce the structure and name of A. (b) Draw/describe its geometrical isomers. (c) Give the product with HBr. (d) Give the product with cold dilute alkaline $\\ce{KMnO4}$.",
      "modelAnswer": "(a) Joining two propanal units, $\\ce{CH3CH2CH=O}$, at their carbonyl carbons gives $\\ce{CH3CH2CH=CHCH2CH3}$, which is hex-3-ene.\n(b) In cis-hex-3-ene, both ethyl groups are on the same side of the double bond.\nIn trans-hex-3-ene, the ethyl groups are on opposite sides; the trans form is slightly more stable.\n(c) The molecule is symmetrical, so HBr gives a single product, 3-bromohexane.\n(d) Cold dilute alkaline permanganate adds two OH groups across the double bond, giving hexane-3,4-diol."
    },
  ],
  // practice-bank:end
};
