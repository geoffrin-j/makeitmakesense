import type { Topic } from "../../schema";
import { ar } from "../shared";

export const namingComplexes: Topic = {
  id: "naming-complexes",
  title: "Naming coordination compounds",
  summary: "Cation first, ligands alphabetically, then the metal with its oxidation state. In an anion, cobalt becomes cobaltate.",
  minutes: 15,
  screens: [
    {
      type: "hook",
      messages: ["$\\ce{[Co(NH3)6]Cl3}$ and $\\ce{K3[Co(CN)6]}$ both contain cobalt(III)."],
      question: {
        kind: "mcq",
        id: "naming-complexes.ate",
        question: "Why is cobalt called 'cobalt' in the first name but 'cobaltate' in the second?",
        options: [
          {
            text: "In the second, the complex is an anion, so the metal's name ends in -ate",
            correct: true,
            feedback: "Yes: hexaamminecobalt(III) chloride, but potassium hexacyanidocobaltate(III). -ate marks a negative complex, just as in sulfate or nitrate.",
          },
          { text: "Because cyanide is a different ligand from ammonia", feedback: "The ligand doesn't decide it; the charge on the complex does." },
          { text: "Because cobalt has a different oxidation state", feedback: "It's Co(III) in both. The complex's charge decides the -ate." },
        ],
      },
    },
    {
      type: "name-it",
      term: "IUPAC naming rules",
      statement:
        "(i) Name the **cation first**, then the anion, whether the complex is the cation or the anion. (ii) Name the **ligands in alphabetical order before the metal**. (iii) **Anionic ligands end in -o** (2004 IUPAC: -ido): chlorido, cyanido, hydroxido, oxalato, nitrito-N. **Neutral ligands keep their names**, except **aqua** (H₂O), **ammine** (NH₃), **carbonyl** (CO) and **nitrosyl** (NO). (iv) Show numbers with di, tri, tetra…; for ligands whose names already contain a number (like ethane-1,2-diamine), use **bis, tris, tetrakis** with the name in parentheses. (v) Give the metal's **oxidation state in Roman numerals**. (vi) In a complex **anion**, the metal ends in **-ate**; some use Latin roots: ferrate (Fe), cuprate (Cu), argentate (Ag), aurate (Au). A neutral complex is named like a cation.",
    },
    {
      type: "predict",
      question: {
        kind: "mcq",
        id: "naming-complexes.alpha",
        question: "In naming, multiplying prefixes are ignored when ordering. Which comes first: 'tetraammine' or 'dichlorido'?",
        options: [
          { text: "Tetraammine: 'a' (ammine) comes before 'c' (chlorido)", correct: true, feedback: "Yes: tetraamminedichlorido… Alphabetise by the ligand name, not the prefix." },
          { text: "Dichlorido: 'd' comes before 't'", feedback: "Prefixes like di and tetra don't count for alphabetical order. Compare ammine and chlorido." },
          { text: "Anionic ligands always come first", feedback: "Charge doesn't matter: just alphabetical order of the ligand names." },
        ],
      },
    },
    {
      type: "worked",
      problem: "Name $\\ce{[CrCl2(NH3)4]NO3}$.",
      steps: [
        "Charge on the entity: nitrate is 1−, so the complex is +1, a cation; name it first.",
        "Oxidation state of Cr: x + 2(−1) + 4(0) = +1, so x = +3.",
        "Ligands alphabetically: ammine (×4: tetraammine), then chlorido (×2: dichlorido). Then the metal: chromium(III). Then the anion: nitrate.",
      ],
      answer: "Tetraamminedichloridochromium(III) nitrate.",
    },
    {
      type: "trap",
      messages: ["$\\ce{K2[NiCl4]}$."],
      question: {
        kind: "mcq",
        id: "naming-complexes.nickelate",
        question: "Which name is correct?",
        options: [
          { text: "Potassium tetrachloridonickelate(II)", correct: true, feedback: "Yes. The complex is an anion (2 K⁺ outside), so nickel → nickelate; x − 4 = −2 gives Ni(II)." },
          { text: "Potassium tetrachloridonickel(II)", feedback: "The complex is an anion, so the metal's name ends in -ate." },
          { text: "Dipotassium tetrachloridonickelate(II)", feedback: "The number of counter ions isn't stated in the name; the charges fix it." },
          { text: "Potassium tetrachloridonickelate(IV)", feedback: "x + 4(−1) = −2, so x = +2." },
        ],
      },
    },
    {
      type: "worked",
      problem: "Name (a) $\\ce{[Co(en)3]Cl3}$ and (b) $\\ce{K4[Fe(CN)6]}$.",
      steps: [
        "(a) en is neutral and its name, ethane-1,2-diamine, contains a number, so use tris( ). Co: x = +3. Tris(ethane-1,2-diamine)cobalt(III) chloride.",
        "(b) Entity charge −4, so iron: x − 6 = −4, x = +2. Anion, so Latin root: ferrate. Potassium hexacyanidoferrate(II).",
      ],
      answer: "(a) Tris(ethane-1,2-diamine)cobalt(III) chloride; (b) potassium hexacyanidoferrate(II).",
    },
    {
      type: "explain-it",
      id: "naming-complexes.explain-bis",
      prompt: "When do we use bis, tris and tetrakis instead of di, tri and tetra in naming a complex?",
      modelAnswer:
        "Di, tri and tetra are used for simple ligands. When a ligand's name already contains a numerical prefix or is complicated, such as ethane-1,2-diamine or triphenylphosphine, we use bis, tris and tetrakis and put the ligand's name in parentheses, to avoid confusion. For example, [NiCl₂(PPh₃)₂] is dichloridobis(triphenylphosphine)nickel(II), and [Co(en)₃]³⁺ is tris(ethane-1,2-diamine)cobalt(III).",
    },
    {
      type: "exam",
      questions: [
        {
          format: "1-mark",
          kind: "written",
          id: "naming-complexes.exam-name1",
          question: "Write the IUPAC name of $\\ce{[Ni(CO)4]}$.",
          modelAnswer: "Tetracarbonylnickel(0).",
        },
        {
          format: "assertion-reason",
          kind: "mcq",
          id: "naming-complexes.exam-ar-ammine",
          question:
            "**Assertion (A):** NH₃ as a ligand is named 'ammine' in the name of a complex.\n**Reason (R):** Names of all neutral ligands are changed when they act as ligands.",
          options: ar(2, [
            "R is false: most neutral ligands keep their names; only aqua, ammine, carbonyl and nitrosyl are special.",
            "R is false.",
            "Correct. A is true; R is false: neutral ligands keep their names except H₂O, NH₃, CO and NO.",
            "A is true.",
          ]),
        },
        {
          format: "short-answer",
          kind: "written",
          id: "naming-complexes.exam-names",
          question: "Write IUPAC names of (a) $\\ce{[Co(NH3)5(H2O)]Cl3}$, (b) $\\ce{Na3[Cr(C2O4)3]}$, (c) $\\ce{[Pt(NH3)2Cl2]}$.",
          modelAnswer:
            "(a) Pentaammineaquacobalt(III) chloride.\n(b) Sodium trioxalatochromate(III).\n(c) Diamminedichloridoplatinum(II).",
        },
        {
          format: "challenge",
          kind: "mcq",
          id: "naming-complexes.exam-formula-from-name",
          question: "The formula of potassium tetrahydroxidozincate(II) is:",
          options: [
            { text: "$\\ce{K2[Zn(OH)4]}$", correct: true, feedback: "Yes. +2 + 4(−1) = −2, balanced by two K⁺." },
            { text: "$\\ce{K[Zn(OH)4]}$", feedback: "The entity is −2: it needs two K⁺." },
            { text: "$\\ce{K4[Zn(OH)4]}$", feedback: "Zn²⁺ cancels two of the four OH⁻ charges: the entity is −2." },
            { text: "$\\ce{[Zn(OH)4]K2}$", feedback: "The cation is written first." },
          ],
        },
      ],
    },
    {
      type: "cheatsheet",
      points: [
        "Cation named first; ligands alphabetically (ignore di/tri/bis) before the metal; then the oxidation state in Roman numerals.",
        "Anionic ligands: -o / -ido (chlorido, cyanido, hydroxido, oxalato, nitrito-N, thiocyanato-S). Neutral: aqua, ammine, carbonyl, nitrosyl; others keep their names (ethane-1,2-diamine).",
        "bis, tris, tetrakis for ligands with numbers in their names, in parentheses.",
        "Complex anion: metal + -ate; ferrate, cuprate, argentate, aurate, plumbate, stannate.",
        "Examples: $\\ce{[Ag(NH3)2][Ag(CN)2]}$ is diamminesilver(I) dicyanidoargentate(I); $\\ce{[Ni(CO)4]}$ is tetracarbonylnickel(0).",
      ],
      mistakes: [
        "Don't write 'amine' for NH₃: it is ammine (double m).",
        "Don't state the number of counter ions in the name.",
        "Don't forget -ate for an anionic complex.",
      ],
      examTips: ["Find the complex's charge and the metal's oxidation state first; then build the name in order."],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "naming-complexes.p-ammine",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "In the name of a complex, the ligand NH₃ is called",
      "options": [
        {
          "text": "amido",
          "feedback": "Amido is NH₂⁻, not NH₃."
        },
        {
          "text": "amine",
          "feedback": "Amines are organic compounds; the ligand is ammine."
        },
        {
          "text": "ammine",
          "correct": true,
          "feedback": "With a double m."
        },
        {
          "text": "ammonia",
          "feedback": "The ligand has the special name ammine."
        }
      ]
    },
    {
      "id": "naming-complexes.p-two-names",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "Write the IUPAC names of $\\ce{[Co(NH3)6]Cl3}$ and $\\ce{K2[PtCl6]}$.",
      "modelAnswer": "[Co(NH₃)₆]Cl₃ is hexaamminecobalt(III) chloride.\nK₂[PtCl₆] is potassium hexachloridoplatinate(IV), since x − 6 = −2 gives Pt(IV) and the complex is an anion."
    },
    {
      "id": "naming-complexes.p-case-names",
      "kind": "case",
      "marks": 4,
      "level": "easy",
      "passage": "In IUPAC names of complexes, the cation is named first, ligands are named alphabetically before the metal, anionic ligands end in -o (-ido), and the oxidation state of the metal is shown in Roman numerals. In a complex anion, the metal's name ends in -ate.",
      "parts": [
        {
          "kind": "mcq",
          "id": "naming-complexes.p-case-names-1",
          "question": "The name of $\\ce{[Cr(H2O)6]Cl3}$ is",
          "options": [
            {
              "text": "hexaaquachromate(III) chloride",
              "feedback": "The complex is a cation, so no -ate."
            },
            {
              "text": "hexaaquachromium(III) chloride",
              "correct": true,
              "feedback": "Six aqua ligands, Cr(III), chloride counter ions."
            },
            {
              "text": "chromium(III) hexaaqua chloride",
              "feedback": "Ligands come before the metal."
            },
            {
              "text": "hexawaterchromium(III) chloride",
              "feedback": "H₂O as a ligand is called aqua."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "naming-complexes.p-case-names-2",
          "question": "In $\\ce{K3[Cr(CN)6]}$, chromium is named",
          "options": [
            {
              "text": "chromate(VI)",
              "feedback": "x − 6 = −3, so x = +3."
            },
            {
              "text": "chromium(VI)",
              "feedback": "Check the charge: Cr is +3, and -ate is needed."
            },
            {
              "text": "chromium(III)",
              "feedback": "The complex is an anion, so -ate is needed."
            },
            {
              "text": "chromate(III)",
              "correct": true,
              "feedback": "The complex is an anion; x − 6 = −3 gives +3."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "naming-complexes.p-case-names-3",
          "question": "The ligand Cl⁻ in a name is called",
          "options": [
            {
              "text": "chloride",
              "feedback": "Chloride is used for the counter ion, not the ligand."
            },
            {
              "text": "chlorido",
              "correct": true,
              "feedback": "Anionic ligands end in -o (2004: -ido)."
            },
            {
              "text": "chlorine",
              "feedback": "That's the element."
            },
            {
              "text": "chloro-ammine",
              "feedback": "That's not a ligand name."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "naming-complexes.p-case-names-4",
          "question": "The name of $\\ce{Na2[Zn(OH)4]}$ is",
          "options": [
            {
              "text": "sodium tetrahydroxidozinc(II)",
              "feedback": "The complex is an anion: zincate."
            },
            {
              "text": "sodium tetrahydroxidozincate(II)",
              "correct": true,
              "feedback": "Anion, so zincate; x − 4 = −2 gives Zn(II)."
            },
            {
              "text": "tetrahydroxidozincate(II) sodium",
              "feedback": "The cation is named first."
            },
            {
              "text": "disodium tetrahydroxidozinc(II)",
              "feedback": "Counter-ion numbers aren't named, and the anion needs -ate."
            }
          ]
        }
      ]
    },
    {
      "id": "naming-complexes.p-full-names",
      "kind": "written",
      "marks": 5,
      "level": "easy",
      "question": "Write the IUPAC names of (a) $\\ce{[Co(NH3)5Cl]Cl2}$, (b) $\\ce{K3[Cr(CN)6]}$, (c) $\\ce{[Ni(NH3)6]Cl2}$, (d) $\\ce{[Pt(NH3)4]Cl2}$, (e) $\\ce{Na2[Zn(OH)4]}$.",
      "modelAnswer": "(a) Pentaamminechloridocobalt(III) chloride.\n(b) Potassium hexacyanidochromate(III).\n(c) Hexaamminenickel(II) chloride.\n(d) Tetraammineplatinum(II) chloride.\n(e) Sodium tetrahydroxidozincate(II)."
    },
    {
      "id": "naming-complexes.p-name-two-avg",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "Write the IUPAC names of $\\ce{[Co(NH3)4(H2O)Cl]SO4}$ and $\\ce{Na[Ag(CN)2]}$.",
      "modelAnswer": "[Co(NH₃)₄(H₂O)Cl]SO₄ is tetraammineaquachloridocobalt(III) sulfate (x − 1 = +2 gives Co(III)).\nNa[Ag(CN)₂] is sodium dicyanidoargentate(I)."
    },
    {
      "id": "naming-complexes.p-nitrito-name",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "The IUPAC name of $\\ce{[Co(NH3)4Cl(NO2)]Cl}$ is",
      "options": [
        {
          "text": "tetraamminechloridonitrito-N-cobalt(II) chloride",
          "feedback": "Two anionic ligands: x − 1 − 1 = +1, so x = +3."
        },
        {
          "text": "tetraamminechloridonitrito-N-cobalt(III) chloride",
          "correct": true,
          "feedback": "Ligands alphabetically; x − 2 = +1 gives Co(III)."
        },
        {
          "text": "tetraamminechloridonitrito-N-cobaltate(III) chloride",
          "feedback": "The complex is a cation: no -ate."
        },
        {
          "text": "chloridonitrito-N-tetraamminecobalt(III) chloride",
          "feedback": "Ammine comes first alphabetically."
        }
      ]
    },
    {
      "id": "naming-complexes.p-formulas-from-names",
      "kind": "written",
      "marks": 3,
      "level": "difficult",
      "question": "Write the formulas of (a) pentaamminenitrito-O-cobalt(III) chloride, (b) potassium hexacyanidoferrate(III), (c) dichloridobis(ethane-1,2-diamine)platinum(IV) bromide.",
      "modelAnswer": "(a) Co³⁺ with five NH₃ and one ONO⁻ gives a +2 entity: [Co(NH₃)₅(ONO)]Cl₂.\n(b) Fe³⁺ with six CN⁻ gives a −3 entity: K₃[Fe(CN)₆].\n(c) Pt⁴⁺ with two Cl⁻ and two neutral en gives a +2 entity: [PtCl₂(en)₂]Br₂."
    },
    {
      "id": "naming-complexes.p-full-name-formula",
      "kind": "written",
      "marks": 5,
      "level": "difficult",
      "question": "Write (a) the formula of tetraamminediaquachromium(III) sulfate, (b) the formula of potassium tetracyanidozincate(II), (c) the name of $\\ce{[Pt(NH3)4][PtCl4]}$, (d) the name of $\\ce{[CrCl2(en)2]Cl}$, (e) the name of $\\ce{[Fe(H2O)6]2(SO4)3}$.",
      "modelAnswer": "(a) Cr³⁺ with four NH₃ and two H₂O gives a +3 entity, so two of them balance three sulfates: [Cr(H₂O)₂(NH₃)₄]₂(SO₄)₃.\n(b) Zn²⁺ with four CN⁻ gives a −2 entity, balanced by two K⁺: K₂[Zn(CN)₄].\n(c) [Pt(NH₃)₄][PtCl₄] is tetraammineplatinum(II) tetrachloridoplatinate(II).\n(d) [CrCl₂(en)₂]Cl is dichloridobis(ethane-1,2-diamine)chromium(III) chloride.\n(e) [Fe(H₂O)₆]₂(SO₄)₃ is hexaaquairon(III) sulfate."
    },
  ],
  // practice-bank:end
};
