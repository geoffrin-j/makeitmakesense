import type { Topic } from "../../schema";
import { ar } from "../shared";

export const resonanceHyperconjugation: Topic = {
  id: "resonance-hyperconjugation",
  title: "Resonance effect, hyperconjugation and reaction types",
  summary: "Electrons spread across double bonds and lone pairs, and even C–H bonds join in. That explains why some carbocations last longer.",
  minutes: 13,
  screens: [
    {
      type: "hook",
      messages: [
        "Benzene's six C–C bonds are all 139 pm, between a single (154 pm) and a double bond (134 pm). You met this as resonance in Chemical Bonding.",
        "Now attach an –OH group to benzene (phenol). The lone pairs on oxygen sit right next to the ring's π electrons.",
      ],
      question: {
        kind: "mcq",
        id: "resonance-hyperconjugation.phenol",
        question: "What happens to the ring?",
        options: [
          {
            text: "Oxygen's lone pair is shared into the ring, making it more electron-rich",
            correct: true,
            feedback: "Yes. That's a +R (resonance) effect, strongest at the ortho and para positions.",
          },
          { text: "Oxygen pulls electrons out of the ring", feedback: "By induction O does pull a little, but its lone-pair donation into the ring (+R) dominates." },
          { text: "Nothing: the groups don't interact", feedback: "Lone pairs next to a π system interact strongly through resonance." },
        ],
      },
    },
    {
      type: "name-it",
      term: "Resonance (mesomeric) effect",
      statement:
        "The polarity produced in a molecule by the interaction of π electrons with a lone pair or another π bond in conjugation. **+R groups** donate electrons into the system: –OH, –OR, –NH₂, –NHR, halogens, –OCOR. **−R groups** withdraw electrons from it: –NO₂, –CN, –CHO, >C=O, –COOH, –COOR.",
    },
    {
      type: "predict",
      question: {
        kind: "mcq",
        id: "resonance-hyperconjugation.plus-r",
        question: "Which group donates electrons into a benzene ring by resonance (+R)?",
        options: [
          { text: "–OH", correct: true, feedback: "Yes. Oxygen's lone pair joins the ring's π system, pushing electron density into the ring." },
          { text: "–NO₂", feedback: "The nitro group pulls π electrons out of the ring: it's −R." },
          { text: "–CHO", feedback: "The C=O of an aldehyde withdraws π electrons from the ring: −R." },
          { text: "–CN", feedback: "The C≡N triple bond withdraws electrons from the ring: −R." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "Rules for drawing resonance structures: atoms stay in the same positions, and the number of unpaired electrons doesn't change. More covalent bonds, complete octets, less charge separation and negative charge on the more electronegative atom make a structure contribute more.",
      ],
    },
    {
      type: "chat",
      messages: [
        "**Hyperconjugation** is the delocalisation of σ electrons from a C–H bond on the carbon next to (α to) a double bond or a carbocation's empty p orbital. It's also called 'no-bond resonance'.",
        "The more α-hydrogens, the more hyperconjugation and the greater the stability: $\\ce{(CH3)3C+}$ (9 α-H) > $\\ce{(CH3)2CH+}$ (6) > $\\ce{CH3CH2+}$ (3) > $\\ce{CH3+}$ (0).",
      ],
    },
    {
      type: "trap",
      messages: ["Count the α-hydrogens in the tert-butyl cation, $\\ce{(CH3)3C+}$."],
      question: {
        kind: "mcq",
        id: "resonance-hyperconjugation.alpha",
        question: "How many are there?",
        options: [
          { text: "9", correct: true, feedback: "Yes. Three CH₃ groups, each with three H, all on carbons next to C⁺." },
          { text: "3", feedback: "Each of the three methyl groups has three H: 3 × 3 = 9." },
          { text: "0", feedback: "The C⁺ itself has no H, but the neighbouring (α) carbons do." },
        ],
      },
    },
    {
      type: "predict",
      messages: [
        "Organic reactions fall into four types: **substitution** (one group replaces another), **addition** (atoms add across a multiple bond), **elimination** (atoms removed to form a multiple bond) and **rearrangement** (atoms reorganise).",
        "$\\ce{CH3CH2Br + KOH(alc) -> CH2=CH2 + KBr + H2O}$.",
      ],
      question: {
        kind: "mcq",
        id: "resonance-hyperconjugation.type",
        question: "Which type is this?",
        options: [
          { text: "Elimination", correct: true, feedback: "Yes. H and Br are removed from neighbouring carbons, forming a C=C bond." },
          { text: "Substitution", feedback: "Br isn't replaced by OH here; a double bond forms instead." },
          { text: "Addition", feedback: "Addition makes a multiple bond disappear. Here one is created." },
        ],
      },
    },
    {
      type: "worked",
      problem: "Name the type of each reaction: (a) $\\ce{CH4 + Cl2 ->[h\\nu] CH3Cl + HCl}$, (b) $\\ce{CH2=CH2 + Br2 -> CH2BrCH2Br}$, (c) $\\ce{CH3CH2OH ->[conc. H2SO4][443 K] CH2=CH2 + H2O}$.",
      steps: [
        "(a) A Cl atom takes the place of an H atom: **substitution**.",
        "(b) Two Br atoms add across the double bond, which becomes single: **addition**.",
        "(c) H and OH are removed from neighbouring carbons, forming a double bond: **elimination** (dehydration).",
      ],
      answer: "(a) Substitution; (b) addition; (c) elimination. Look at what happens to the multiple bonds: none involved, one used up, or one created.",
    },
    {
      type: "explain-it",
      id: "resonance-hyperconjugation.explain-hyper",
      prompt: "Use hyperconjugation to explain why a tertiary carbocation is more stable than a primary one.",
      modelAnswer:
        "In hyperconjugation, the σ electrons of C–H bonds on carbons next to the positive carbon partly delocalise into its empty p orbital, spreading out the positive charge. A tertiary carbocation like (CH₃)₃C⁺ has 9 such α-hydrogens, while a primary one like CH₃CH₂⁺ has only 3. More hyperconjugative structures mean more delocalisation and greater stability.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "1-mark",
          kind: "written",
          id: "resonance-hyperconjugation.exam-define",
          question: "Define hyperconjugation.",
          modelAnswer: "The delocalisation of σ electrons of a C–H bond of an alkyl group attached directly to an unsaturated system or to an atom with an unshared p orbital.",
        },
        {
          format: "assertion-reason",
          kind: "mcq",
          id: "resonance-hyperconjugation.exam-ar-tert",
          question:
            "**Assertion (A):** The tert-butyl cation is more stable than the ethyl cation.\n**Reason (R):** The tert-butyl cation has more α-hydrogens available for hyperconjugation.",
          options: ar(0, ["Correct.", "R explains A.", "R is true (9 vs 3).", "A is true."]),
        },
        {
          format: "short-answer",
          kind: "written",
          id: "resonance-hyperconjugation.exam-r",
          question: "Classify each group as +R or −R: –OH, –NO₂, –NH₂, –CHO.",
          modelAnswer: "+R (electron donating): –OH, –NH₂. −R (electron withdrawing): –NO₂, –CHO.",
        },
        {
          format: "challenge",
          kind: "mcq",
          id: "resonance-hyperconjugation.exam-addition",
          question: "$\\ce{CH2=CH2 + Br2 -> BrCH2-CH2Br}$ is an example of:",
          options: [
            { text: "Addition", correct: true, feedback: "Yes. Br₂ adds across the C=C double bond." },
            { text: "Substitution", feedback: "No group is replaced; atoms are added." },
            { text: "Elimination", feedback: "A double bond disappears here: the opposite of elimination." },
            { text: "Rearrangement", feedback: "New atoms are added from Br₂, not just rearranged." },
          ],
        },
      ],
    },
    {
      type: "cheatsheet",
      definitions: [
        { term: "Resonance (R) effect", meaning: "Polarity produced by interaction of π electrons with lone pairs or other π bonds in conjugation." },
        { term: "Hyperconjugation", meaning: "Delocalisation of C–H σ electrons into an adjacent π system or empty p orbital ('no-bond resonance')." },
      ],
      points: [
        "+R: –OH, –OR, –NH₂, –NHR, –X, –OCOR (increase electron density at o/p positions).",
        "−R: –NO₂, –CN, –CHO, >C=O, –COOH, –COOR.",
        "α-H count: (CH₃)₃C⁺ 9 > (CH₃)₂CH⁺ 6 > CH₃CH₂⁺ 3 > CH₃⁺ 0.",
        "Reaction types: substitution, addition, elimination, rearrangement.",
        "Resonance structures: same atom positions; same number of unpaired electrons.",
      ],
      mistakes: [
        "Don't count H on the carbocation carbon itself for hyperconjugation; count α-hydrogens.",
        "Don't forget halogens are −I but +R.",
      ],
      examTips: [
        "Halogens are −I but +R: name both when explaining their behaviour.",
        "Count α-hydrogens on carbons directly attached to C⁺ (or to the C=C).",
      ],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "resonance-hyperconjugation.p-ethyl-cation",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "How many C–H bonds can take part in hyperconjugation in the ethyl cation, $\\ce{CH3CH2+}$?",
      "options": [
        {
          "text": "0",
          "feedback": "There are three α-hydrogens."
        },
        {
          "text": "2",
          "feedback": "The CH₂⁺ hydrogens don't count."
        },
        {
          "text": "3",
          "correct": true,
          "feedback": "The three C–H bonds on the carbon next to C⁺."
        },
        {
          "text": "5",
          "feedback": "Only α-hydrogens count."
        }
      ]
    },
    {
      "id": "resonance-hyperconjugation.p-ar-structures",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "**Assertion (A):** Resonance structures differ only in the positions of electrons, not of atoms.\n**Reason (R):** Resonance makes a molecule more stable.",
      "options": [
        {
          "text": "Both A and R are true, and R is the correct explanation of A.",
          "feedback": "R is true, but it is a separate fact about resonance; it doesn't explain the rule in A."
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
      "id": "resonance-hyperconjugation.p-acetate",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "Write the two resonance structures of the acetate ion. What do they tell you about its two C–O bonds?",
      "modelAnswer": "In one structure the double bond is to the first oxygen and the negative charge on the second; in the other the positions are swapped: $\\ce{CH3-C(=O)-O-}$ and $\\ce{CH3-C(-O^-)=O}$.\nThe real ion is a hybrid of the two, so both C–O bonds are identical, with a length between a single and a double bond."
    },
    {
      "id": "resonance-hyperconjugation.p-propene",
      "kind": "written",
      "marks": 3,
      "level": "average",
      "question": "What is hyperconjugation? Use it to explain why propene is more stable than ethene.",
      "modelAnswer": "Hyperconjugation is the delocalisation of σ electrons of a C–H bond on a carbon next to a double bond (or a positive carbon) into the neighbouring π system.\nIn propene, the three C–H bonds of the methyl group can each overlap with the π bond, spreading the electrons out.\nEthene has no such alkyl hydrogens, so propene has extra stabilisation and is the more stable alkene."
    },
    {
      "id": "resonance-hyperconjugation.p-case-benzene",
      "kind": "case",
      "marks": 4,
      "level": "average",
      "passage": "In benzene, all six carbon–carbon bonds are 139 pm long. A typical C–C single bond is 154 pm and a C=C double bond is 134 pm. Benzene is written as a hybrid of two Kekulé structures.",
      "parts": [
        {
          "kind": "mcq",
          "id": "resonance-hyperconjugation.p-case-benzene-1",
          "question": "The equal bond lengths in benzene are explained by",
          "options": [
            {
              "text": "hydrogen bonding",
              "feedback": "It's resonance."
            },
            {
              "text": "resonance",
              "correct": true,
              "feedback": "The π electrons are delocalised over the ring."
            },
            {
              "text": "the inductive effect",
              "feedback": "It's resonance."
            },
            {
              "text": "hyperconjugation",
              "feedback": "That involves σ C–H bonds."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "resonance-hyperconjugation.p-case-benzene-2",
          "question": "The C–C bonds in benzene are",
          "options": [
            {
              "text": "pure double bonds",
              "feedback": "Those would be 134 pm."
            },
            {
              "text": "between single and double bonds in length",
              "correct": true,
              "feedback": "139 pm lies between 134 and 154."
            },
            {
              "text": "alternately long and short",
              "feedback": "They're all equal."
            },
            {
              "text": "pure single bonds",
              "feedback": "Those would be 154 pm."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "resonance-hyperconjugation.p-case-benzene-3",
          "question": "The two Kekulé structures differ in",
          "options": [
            {
              "text": "the positions of the carbon atoms",
              "feedback": "Atoms don't move in resonance."
            },
            {
              "text": "the positions of the double bonds",
              "correct": true,
              "feedback": "Atoms stay put; electrons move."
            },
            {
              "text": "the molecular formula",
              "feedback": "Both are C₆H₆."
            },
            {
              "text": "the number of hydrogens",
              "feedback": "Both have six."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "resonance-hyperconjugation.p-case-benzene-4",
          "question": "Compared with either Kekulé structure, the real molecule is",
          "options": [
            {
              "text": "equally stable",
              "feedback": "It's more stable."
            },
            {
              "text": "less stable",
              "feedback": "Resonance stabilises."
            },
            {
              "text": "impossible",
              "feedback": "It's the real structure."
            },
            {
              "text": "more stable",
              "correct": true,
              "feedback": "The difference is the resonance energy."
            }
          ]
        }
      ]
    },
    {
      "id": "resonance-hyperconjugation.p-rules",
      "kind": "written",
      "marks": 5,
      "level": "average",
      "question": "(a) What is resonance? (b) State three rules for writing resonance structures. (c) What is resonance energy? Use benzene as your example.",
      "modelAnswer": "(a) Resonance is when a molecule can't be shown by one structure, and its real structure is a hybrid of two or more contributing structures.\n(b) Contributing structures must have the same positions of atoms and differ only in the positions of π electrons and lone pairs.\nThey must have the same number of unpaired electrons, and structures with less separation of charge contribute more.\nThe more equivalent structures there are, as in the two Kekulé structures of benzene, the greater the stabilisation.\n(c) Resonance energy is the difference between the energy of the most stable contributing structure and the real hybrid; for benzene it is about 150 kJ mol⁻¹."
    },
    {
      "id": "resonance-hyperconjugation.p-isopropyl",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "How many hyperconjugation structures (α-hydrogens) are there in the isopropyl cation, $\\ce{(CH3)2CH+}$?",
      "options": [
        {
          "text": "3",
          "feedback": "There are two methyl groups."
        },
        {
          "text": "6",
          "correct": true,
          "feedback": "Two methyls with three hydrogens each."
        },
        {
          "text": "7",
          "feedback": "The hydrogen on C⁺ doesn't count."
        },
        {
          "text": "9",
          "feedback": "That's the tert-butyl cation."
        }
      ]
    },
    {
      "id": "resonance-hyperconjugation.p-ar-phenol",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "**Assertion (A):** The C–O bond in phenol is shorter than the C–O bond in ethanol.\n**Reason (R):** In phenol, a lone pair on oxygen is delocalised into the ring, giving the C–O bond partial double-bond character.",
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
      "id": "resonance-hyperconjugation.p-vinyl-cl",
      "kind": "written",
      "marks": 2,
      "level": "difficult",
      "question": "Why is the C–Cl bond in chloroethene ($\\ce{CH2=CHCl}$) shorter and stronger than in chloroethane?",
      "modelAnswer": "In chloroethene, a lone pair on chlorine is delocalised into the C=C π bond by resonance, giving the C–Cl bond partial double-bond character.\nThe carbon is also sp² hybridised, with more s character than the sp³ carbon of chloroethane, which shortens the bond further."
    },
    {
      "id": "resonance-hyperconjugation.p-aniline",
      "kind": "written",
      "marks": 3,
      "level": "difficult",
      "question": "Explain why aniline ($\\ce{C6H5NH2}$) is a much weaker base than methylamine ($\\ce{CH3NH2}$).",
      "modelAnswer": "A base acts by donating the lone pair on its nitrogen atom to a proton.\nIn aniline, the lone pair on nitrogen is delocalised into the benzene ring by resonance, so it is less available to accept a proton.\nIn methylamine the lone pair stays on nitrogen, and the +I effect of the methyl group makes it even more available, so methylamine is the stronger base."
    },
    {
      "id": "resonance-hyperconjugation.p-alkene-order",
      "kind": "written",
      "marks": 3,
      "level": "difficult",
      "question": "Using hyperconjugation, arrange ethene, propene and 2-methylpropene in order of increasing stability. Explain your order.",
      "modelAnswer": "Ethene has no α-hydrogens, propene has three and 2-methylpropene has six.\nEach α-hydrogen gives one hyperconjugation structure, spreading the π electrons and stabilising the alkene.\nSo the order of increasing stability is ethene < propene < 2-methylpropene."
    },
    {
      "id": "resonance-hyperconjugation.p-case-hyper",
      "kind": "case",
      "marks": 4,
      "level": "difficult",
      "passage": "Hyperconjugation is the delocalisation of electrons from a C–H σ bond on the carbon next to a positive carbon or a double bond. It is sometimes called no-bond resonance, because in one of the structures that bond is drawn as broken.",
      "parts": [
        {
          "kind": "mcq",
          "id": "resonance-hyperconjugation.p-case-hyper-1",
          "question": "Hyperconjugation needs",
          "options": [
            {
              "text": "a lone pair",
              "feedback": "That's resonance with a lone pair."
            },
            {
              "text": "a ring",
              "feedback": "It works in chains too."
            },
            {
              "text": "an α-hydrogen next to the π system or positive carbon",
              "correct": true,
              "feedback": "Its C–H σ bond overlaps with the p orbital."
            },
            {
              "text": "a halogen",
              "feedback": "It needs α-hydrogens."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "resonance-hyperconjugation.p-case-hyper-2",
          "question": "In propene, the number of hyperconjugation structures from the methyl group is",
          "options": [
            {
              "text": "1",
              "feedback": "Each of the three C–H bonds contributes."
            },
            {
              "text": "3",
              "correct": true,
              "feedback": "One for each methyl C–H."
            },
            {
              "text": "0",
              "feedback": "The methyl has three α-hydrogens."
            },
            {
              "text": "6",
              "feedback": "There's only one methyl group."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "resonance-hyperconjugation.p-case-hyper-3",
          "question": "Hyperconjugation makes the methyl group of toluene",
          "options": [
            {
              "text": "inert",
              "feedback": "It releases electrons."
            },
            {
              "text": "electron-releasing to the ring",
              "correct": true,
              "feedback": "It activates the ring."
            },
            {
              "text": "electron-withdrawing",
              "feedback": "It pushes electrons into the ring."
            },
            {
              "text": "acidic",
              "feedback": "It releases electrons."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "resonance-hyperconjugation.p-case-hyper-4",
          "question": "Hyperconjugation is a",
          "options": [
            {
              "text": "type of hydrogen bond",
              "feedback": "It's σ–π delocalisation."
            },
            {
              "text": "temporary effect",
              "feedback": "That's the electromeric effect."
            },
            {
              "text": "permanent effect",
              "correct": true,
              "feedback": "It's present all the time, like resonance."
            },
            {
              "text": "effect only seen with reagents",
              "feedback": "That's the electromeric effect."
            }
          ]
        }
      ]
    },
    {
      "id": "resonance-hyperconjugation.p-acidity",
      "kind": "written",
      "marks": 5,
      "level": "difficult",
      "question": "Using resonance, explain why acetic acid is more acidic than phenol, and phenol is more acidic than ethanol.",
      "modelAnswer": "The acidity depends on how stable the anion is after the O–H proton is lost.\nIn the ethoxide ion there is no resonance, and the +I effect of the ethyl group concentrates the negative charge on oxygen, so ethanol is the weakest acid.\nIn the phenoxide ion, the negative charge is delocalised into the benzene ring, stabilising it, so phenol is more acidic than ethanol.\nIn the acetate ion, the charge is shared equally between two electronegative oxygen atoms in two equivalent resonance structures.\nThis spreads the charge more effectively than in phenoxide, where the charge partly sits on less electronegative carbons, so acetic acid is the strongest of the three."
    },
  ],
  // practice-bank:end
};
