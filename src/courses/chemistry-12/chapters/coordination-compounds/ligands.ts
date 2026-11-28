import type { Topic } from "../../schema";
import { ar } from "../shared";

export const ligands: Topic = {
  id: "ligands",
  title: "Ligands: unidentate, chelating and ambidentate",
  summary: "Some ligands grip a metal with one hand, some with two or six. The more hands, the harder it is to let go.",
  minutes: 12,
  screens: [
    {
      type: "hook",
      messages: [
        "A doctor treats a child with lead poisoning by giving EDTA. EDTA wraps round a Pb²⁺ ion and the body flushes the complex out.",
      ],
      question: {
        kind: "mcq",
        id: "ligands.edta",
        question: "Why does one EDTA ion hold a metal ion so firmly?",
        options: [
          {
            text: "It bonds to the metal through six donor atoms at once",
            correct: true,
            feedback: "Yes. EDTA⁴⁻ binds through two N and four O atoms, wrapping round the metal like a claw. Breaking free would mean breaking all six bonds.",
          },
          { text: "It carries a large negative charge only", feedback: "Charge helps, but the key is that one EDTA bonds through six donor atoms at the same time." },
          { text: "It reacts with lead to form a precipitate", feedback: "It forms a soluble complex, which is why it can be flushed out." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "The ions or molecules bonded to the central metal are **ligands**. Each one has at least one **donor atom** with a lone pair that it shares with the metal.",
        "$\\ce{Cl-}$, $\\ce{H2O}$ and $\\ce{NH3}$ bond through one donor atom. Ethane-1,2-diamine, $\\ce{H2NCH2CH2NH2}$ (written **en**), bonds through both its N atoms; oxalate, $\\ce{C2O4^2-}$ (ox), through two O atoms.",
      ],
    },
    {
      type: "name-it",
      term: "Denticity",
      statement:
        "The number of donor atoms through which one ligand binds is its **denticity**. **Unidentate**: one ($\\ce{Cl-}$, $\\ce{H2O}$, $\\ce{NH3}$). **Didentate**: two (en, oxalate). **Polydentate**: several ($\\ce{N(CH2CH2NH2)3}$; EDTA⁴⁻ is **hexadentate**). A di- or polydentate ligand using two or more donor atoms on one metal ion is a **chelating** ligand, and the complex a **chelate**.",
    },
    {
      type: "predict",
      question: {
        kind: "mcq",
        id: "ligands.chelate-stable",
        question: "Compare $\\ce{[Ni(en)3]^2+}$ with $\\ce{[Ni(NH3)6]^2+}$. Both have six Ni–N bonds. Which is more stable?",
        options: [
          {
            text: "The en complex",
            correct: true,
            feedback: "Yes. Chelate complexes are more stable than similar complexes of unidentate ligands. If one end of an en lets go, the other end still holds it close, so it quickly bonds again.",
          },
          { text: "The ammonia complex: six separate ligands", feedback: "Six separate ligands can each drift away. A chelating ligand stays attached by its other end." },
          { text: "Equally stable: both have six Ni–N bonds", feedback: "The bonds are similar, but chelation makes the complex more stable." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "Some ligands have two **different** donor atoms but use only one at a time. Nitrite can bind through N ($\\ce{-NO2}$, nitrito-N) or through O ($\\ce{-ONO}$, nitrito-O). Thiocyanate can bind through S ($\\ce{-SCN}$) or N ($\\ce{-NCS}$).",
      ],
    },
    {
      type: "name-it",
      term: "Ambidentate ligand",
      statement: "A ligand with two different donor atoms, either of which can bind to the metal, but only one at a time. Examples: $\\ce{NO2-}$ and $\\ce{SCN-}$.",
    },
    {
      type: "trap",
      messages: ["Oxalate, $\\ce{C2O4^2-}$, has two donor atoms, both oxygen. Thiocyanate, $\\ce{SCN-}$, has two different possible donor atoms: S at one end, N at the other."],
      question: {
        kind: "mcq",
        id: "ligands.ambi-vs-di",
        question: "Which is ambidentate?",
        options: [
          { text: "$\\ce{SCN-}$", correct: true, feedback: "Yes. It binds through S or through N, but only one at a time." },
          { text: "$\\ce{C2O4^2-}$", feedback: "Oxalate binds through two O atoms at the same time: it is didentate (chelating), not ambidentate." },
          { text: "en", feedback: "en binds through both N atoms at once: didentate." },
          { text: "EDTA⁴⁻", feedback: "EDTA uses six donor atoms at once: hexadentate." },
        ],
      },
    },
    {
      type: "worked",
      problem: "Find the coordination number of the metal in (a) $\\ce{[Co(en)2Cl2]^+}$, (b) $\\ce{[Fe(C2O4)3]^3-}$, (c) $\\ce{[Ca(EDTA)]^2-}$.",
      steps: [
        "Count donor atoms, not ligands. (a) Two en give 2 × 2 = 4, plus 2 Cl⁻: **6**.",
        "(b) Three oxalates, each didentate: 3 × 2 = **6**.",
        "(c) One EDTA⁴⁻, hexadentate: **6**.",
      ],
      answer: "All three have coordination number 6.",
    },
    {
      type: "explain-it",
      id: "ligands.explain-chelate",
      prompt: "What is a chelating ligand? Why are chelate complexes more stable than similar complexes with unidentate ligands?",
      modelAnswer:
        "A chelating ligand is a di- or polydentate ligand that binds to the same metal ion through two or more donor atoms at once, forming a ring, for example en or EDTA. Chelate complexes are more stable because the ligand is held by several bonds: if one donor atom lets go, the ligand is still attached by the others and quickly re-bonds, so the ligand is much harder to remove than separate unidentate ligands.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "1-mark",
          kind: "written",
          id: "ligands.exam-ambi",
          question: "What is an ambidentate ligand? Give one example.",
          modelAnswer: "A ligand with two different donor atoms, either of which (but only one at a time) can bind to the metal, e.g. NO₂⁻ (through N or O) or SCN⁻ (through S or N).",
        },
        {
          format: "assertion-reason",
          kind: "mcq",
          id: "ligands.exam-ar-en",
          question:
            "**Assertion (A):** Ethane-1,2-diamine is a chelating ligand.\n**Reason (R):** Ethane-1,2-diamine can bind to a metal ion through either one of its nitrogen atoms, but not both.",
          options: ar(2, [
            "R is false: en binds through both N atoms at once.",
            "R is false.",
            "Correct. A is true; R is false: en uses both N atoms together, which is what makes it chelating.",
            "A is true: en forms a five-membered ring with the metal.",
          ]),
        },
        {
          format: "short-answer",
          kind: "written",
          id: "ligands.exam-denticity",
          question: "Classify each ligand by denticity: (a) $\\ce{H2O}$, (b) $\\ce{C2O4^2-}$, (c) EDTA⁴⁻. Name the donor atoms in (c).",
          modelAnswer: "(a) Unidentate. (b) Didentate (through two O atoms).\n(c) Hexadentate: it binds through two nitrogen atoms and four oxygen atoms.",
        },
        {
          format: "challenge",
          kind: "mcq",
          id: "ligands.exam-cn",
          question: "The coordination number of Cr in $\\ce{K[Cr(H2O)2(C2O4)2]}$ is:",
          options: [
            { text: "6", correct: true, feedback: "Yes. 2 water (1 each) + 2 oxalate (2 each) = 6." },
            { text: "4", feedback: "That counts ligands. Oxalate is didentate: count donor atoms." },
            { text: "8", feedback: "Water is unidentate, so 2 + 4 = 6." },
            { text: "3", feedback: "That's the oxidation state of Cr (+3), not the coordination number." },
          ],
        },
      ],
    },
    {
      type: "cheatsheet",
      definitions: [
        { term: "Ligand", meaning: "An ion or molecule bonded to the central atom/ion in a coordination entity through a donor atom's lone pair." },
        { term: "Denticity", meaning: "The number of donor atoms through which a ligand binds to the central atom." },
        { term: "Chelating ligand", meaning: "A di- or polydentate ligand that binds to the same metal ion through two or more donor atoms at once; the complex is a chelate." },
        { term: "Ambidentate ligand", meaning: "A ligand with two different donor atoms, either of which can bind (one at a time), e.g. NO₂⁻, SCN⁻." },
      ],
      points: [
        "Unidentate: Cl⁻, H₂O, NH₃. Didentate: en ($\\ce{H2NCH2CH2NH2}$), oxalate. Polydentate: $\\ce{N(CH2CH2NH2)3}$; EDTA⁴⁻ is hexadentate (2 N + 4 O).",
        "Chelate complexes are more stable than similar complexes of unidentate ligands.",
        "Coordination number counts donor atoms (σ bonds), not ligands.",
      ],
      mistakes: [
        "Don't call oxalate or en ambidentate: they are didentate.",
        "Don't count ligands for the coordination number when some are didentate.",
      ],
      examTips: ["Name the donor atoms when describing EDTA or an ambidentate ligand."],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "ligands.p-didentate",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "Which of these is a didentate ligand?",
      "options": [
        {
          "text": "Ammonia",
          "feedback": "NH₃ has one donor atom: unidentate."
        },
        {
          "text": "EDTA⁴⁻",
          "feedback": "EDTA is hexadentate: six donor atoms."
        },
        {
          "text": "Ethane-1,2-diamine (en)",
          "correct": true,
          "feedback": "It binds through both of its nitrogen atoms."
        },
        {
          "text": "Chloride ion",
          "feedback": "Cl⁻ is unidentate."
        }
      ]
    },
    {
      "id": "ligands.p-ar-edta",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "**Assertion (A):** EDTA⁴⁻ is a hexadentate ligand.\n**Reason (R):** EDTA⁴⁻ can bind to a metal ion through two nitrogen and four oxygen atoms.",
      "options": [
        {
          "text": "Both A and R are true, and R is the correct explanation of A.",
          "correct": true,
          "feedback": "Correct. Six donor atoms make it hexadentate."
        },
        {
          "text": "Both A and R are true, but R is not the correct explanation of A.",
          "feedback": "R explains why it's called hexadentate."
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
      "id": "ligands.p-denticity-types",
      "kind": "written",
      "marks": 3,
      "level": "easy",
      "question": "Define unidentate, didentate and ambidentate ligands, with one example of each.",
      "modelAnswer": "A unidentate ligand binds to the metal through one donor atom, e.g. NH₃ or Cl⁻.\nA didentate ligand binds through two donor atoms at the same time, e.g. ethane-1,2-diamine (en) or oxalate.\nAn ambidentate ligand has two different donor atoms, either of which can bind (one at a time), e.g. NO₂⁻ (through N or O) or SCN⁻."
    },
    {
      "id": "ligands.p-chelate-stable",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "What is a chelate? Why are chelate complexes more stable than similar complexes with unidentate ligands?",
      "modelAnswer": "A chelate is a complex in which a di- or polydentate ligand binds the same metal ion through two or more donor atoms, forming a ring, e.g. [Ni(en)₃]²⁺.\nIt is more stable because the ligand is held by several bonds: if one donor atom lets go, the ligand is still attached and quickly re-bonds."
    },
    {
      "id": "ligands.p-case-edta",
      "kind": "case",
      "marks": 4,
      "level": "average",
      "passage": "EDTA⁴⁻ wraps round a metal ion, binding through two nitrogen and four oxygen atoms. With Ca²⁺ it forms $\\ce{[Ca(EDTA)]^2-}$. Ethane-1,2-diamine (en) binds through two nitrogen atoms, as in $\\ce{[Co(en)3]^3+}$. Complexes like these, with ring-forming ligands, are called chelates.",
      "parts": [
        {
          "kind": "mcq",
          "id": "ligands.p-case-edta-1",
          "question": "The coordination number of Ca in $\\ce{[Ca(EDTA)]^2-}$ is",
          "options": [
            {
              "text": "1",
              "feedback": "Count donor atoms, not ligands."
            },
            {
              "text": "6",
              "correct": true,
              "feedback": "One hexadentate ligand."
            },
            {
              "text": "4",
              "feedback": "EDTA uses six donor atoms."
            },
            {
              "text": "2",
              "feedback": "That's the charge on Ca²⁺."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "ligands.p-case-edta-2",
          "question": "The coordination number of Co in $\\ce{[Co(en)3]^3+}$ is",
          "options": [
            {
              "text": "9",
              "feedback": "en has two donor atoms, not three."
            },
            {
              "text": "6",
              "correct": true,
              "feedback": "Three didentate ligands."
            },
            {
              "text": "4",
              "feedback": "Three en give six donor atoms."
            },
            {
              "text": "3",
              "feedback": "Count donor atoms: 3 × 2."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "ligands.p-case-edta-3",
          "question": "Compared with $\\ce{[Co(NH3)6]^3+}$, the en complex is",
          "options": [
            {
              "text": "less stable, because it has fewer ligands",
              "feedback": "Fewer ligands, but each holds on at two points."
            },
            {
              "text": "unstable in water",
              "feedback": "Chelates are especially stable."
            },
            {
              "text": "equally stable",
              "feedback": "Chelation adds stability."
            },
            {
              "text": "more stable, because it is a chelate",
              "correct": true,
              "feedback": "Chelate complexes are more stable."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "ligands.p-case-edta-4",
          "question": "The charge on $\\ce{[Ca(EDTA)]^2-}$ arises because",
          "options": [
            {
              "text": "EDTA is neutral",
              "feedback": "EDTA⁴⁻ carries −4."
            },
            {
              "text": "calcium is −2",
              "feedback": "Calcium is +2."
            },
            {
              "text": "+2 for Ca and −4 for EDTA give −2",
              "correct": true,
              "feedback": "x + charges = +2 − 4."
            },
            {
              "text": "two electrons are added",
              "feedback": "It's just the sum of the charges."
            }
          ]
        }
      ]
    },
    {
      "id": "ligands.p-full-ligands",
      "kind": "written",
      "marks": 5,
      "level": "difficult",
      "question": "Explain the terms denticity, chelate and ambidentate ligand with examples. Find the coordination number of the metal in $\\ce{K[Cr(H2O)2(C2O4)2]}$ and in $\\ce{[Ca(EDTA)]^2-}$.",
      "modelAnswer": "Denticity is the number of donor atoms through which a ligand binds: NH₃ is unidentate, en and oxalate are didentate, and EDTA⁴⁻ is hexadentate.\nA chelate is a complex in which a di- or polydentate ligand binds one metal ion through two or more donor atoms, forming a ring; chelates are more stable than similar complexes of unidentate ligands.\nAn ambidentate ligand has two different donor atoms but binds through only one at a time, e.g. NO₂⁻ (N or O) and SCN⁻ (S or N).\nIn K[Cr(H₂O)₂(C₂O₄)₂], two water (1 each) and two oxalate (2 each) give a coordination number of 6.\nIn [Ca(EDTA)]²⁻, one hexadentate EDTA gives a coordination number of 6."
    },
  ],
  // practice-bank:end
};
