import type { Topic } from "../../schema";
import { ar } from "../shared";

export const chemicalPeriodicity: Topic = {
  id: "chemical-periodicity",
  title: "Valence, oxides and anomalous behaviour",
  summary: "Sodium's oxide makes a base, chlorine's makes an acid. The periodic table predicts which is which.",
  minutes: 13,
  screens: [
    {
      type: "hook",
      messages: [
        "Dissolve sodium oxide in water: $\\ce{Na2O + H2O -> 2NaOH}$, a strong base.",
        "Dissolve dichlorine heptoxide: $\\ce{Cl2O7 + H2O -> 2HClO4}$, a strong acid.",
      ],
      question: {
        kind: "mcq",
        id: "chemical-periodicity.oxides",
        question: "Going across period 3 from Na to Cl, the oxides change from:",
        options: [
          { text: "Basic, through amphoteric, to acidic", correct: true, feedback: "Yes. $\\ce{Na2O}$ basic, $\\ce{Al2O3}$ amphoteric, $\\ce{Cl2O7}$ acidic." },
          { text: "Acidic to basic", feedback: "Reversed. Metals on the left give basic oxides; non-metals on the right give acidic ones." },
          { text: "All basic", feedback: "The hook already shows $\\ce{Cl2O7}$ gives an acid." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "**Amphoteric** oxides like $\\ce{Al2O3}$ and $\\ce{As2O3}$ act as acids with bases and as bases with acids. **Neutral** oxides like CO, NO and $\\ce{N2O}$ are neither.",
        "Reactivity is highest at both ends of a period: alkali metals (easily lose an electron) and halogens (easily gain one). It's lowest in the middle.",
      ],
    },
    {
      type: "chat",
      messages: [
        "**Valence** of main group elements: usually the number of outer electrons (groups 1–14), or 8 minus that number (groups 15–17): Na 1, Mg 2, Al 3, Si 4, N 3, O 2, Cl 1. **Oxidation state** is the charge an atom gets based on electronegativity. In $\\ce{OF2}$, fluorine is more electronegative, so O is +2. In $\\ce{Na2O}$, O is −2.",
      ],
    },
    {
      type: "predict",
      messages: ["Magnesium (valence 2) combines with nitrogen (valence 3)."],
      question: {
        kind: "mcq",
        id: "chemical-periodicity.formula",
        question: "What's the formula of the compound?",
        options: [
          { text: "$\\ce{Mg3N2}$", correct: true, feedback: "Yes. Cross the valencies: 3 Mg × 2 = 6 = 2 N × 3." },
          { text: "$\\ce{Mg2N3}$", feedback: "That gives 2 × 2 = 4 against 3 × 3 = 9. Swap: Mg takes N's valency as its subscript." },
          { text: "$\\ce{MgN}$", feedback: "Mg gives 2 and N needs 3. You need 3 Mg for every 2 N." },
        ],
      },
    },
    {
      type: "name-it",
      intro: "The first element of each group often breaks the pattern.",
      term: "Anomalous behaviour of second-period elements",
      statement:
        "Li, Be and B to F differ from the rest of their groups because of their **small size**, **large charge/radius ratio**, **high electronegativity**, and only **four valence orbitals** (2s, 2p). Their maximum covalency is 4, and they readily form $p\\pi$–$p\\pi$ multiple bonds (C=C, C≡C, N≡N, C=O).",
    },
    {
      type: "trap",
      messages: ["Aluminium forms $\\ce{[AlF6]^3-}$. Boron, just above it, forms $\\ce{[BF4]-}$ but never $\\ce{[BF6]^3-}$."],
      question: {
        kind: "mcq",
        id: "chemical-periodicity.boron",
        question: "Why can't boron bond to six fluorines?",
        options: [
          { text: "Boron is too reactive", feedback: "Reactivity isn't the issue. It's how many orbitals boron has available." },
          {
            text: "Boron has only four valence orbitals (2s, 2p), so its maximum covalency is 4",
            correct: true,
            feedback: "Yes. Aluminium has 3s, 3p and 3d orbitals available, so it can reach 6.",
          },
          { text: "Fluorine atoms are too large", feedback: "Fluorine is tiny. The limit comes from boron's orbitals." },
        ],
      },
      after: [
        "Li and Be also resemble the element diagonally below them: Li behaves like Mg, and Be like Al. This is the **diagonal relationship**: similar size and charge/radius ratio ($\\ce{Li+}$ 76 pm, $\\ce{Mg^2+}$ 72 pm).",
      ],
    },
    {
      type: "worked",
      problem: "Using valence, predict the formulas of the compounds formed between (a) aluminium and oxygen, (b) silicon and chlorine, (c) calcium and phosphorus.",
      steps: [
        "Valences: Al 3 (group 13), O 2 (8 − 6), Si 4 (group 14), Cl 1 (8 − 7), Ca 2 (group 2), P 3 (8 − 5).",
        "Cross the valences, then simplify: (a) Al³ O² → $\\ce{Al2O3}$.",
        "(b) Si⁴ Cl¹ → $\\ce{SiCl4}$.",
        "(c) Ca² P³ → $\\ce{Ca3P2}$.",
      ],
      answer: "(a) $\\ce{Al2O3}$; (b) $\\ce{SiCl4}$; (c) $\\ce{Ca3P2}$.",
    },
    {
      type: "explain-it",
      id: "chemical-periodicity.explain-anomalous",
      prompt: "Give the reasons why the first member of each s- and p-block group behaves differently from the rest of its group.",
      modelAnswer:
        "The first member (Li, Be, B, C, N, O, F) has a very small size, a large charge/radius ratio and high electronegativity. It also has only four valence orbitals (2s and 2p), so its maximum covalency is 4, while later members can use d orbitals to expand. And it can form pπ–pπ multiple bonds with itself and other period 2 elements much more readily.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "1-mark",
          kind: "written",
          id: "chemical-periodicity.exam-basic",
          question: "Show by a chemical equation that $\\ce{Na2O}$ is a basic oxide.",
          modelAnswer: "$\\ce{Na2O + H2O -> 2NaOH}$. The product, NaOH, is a strong base (turns red litmus blue).",
        },
        {
          format: "assertion-reason",
          kind: "mcq",
          id: "chemical-periodicity.exam-ar-diagonal",
          question:
            "**Assertion (A):** Lithium shows a diagonal relationship with magnesium.\n**Reason (R):** $\\ce{Li+}$ and $\\ce{Mg^2+}$ have similar sizes and charge/radius ratios.",
          options: ar(0, [
            "Correct. Similar size and charge/radius ratio give similar properties.",
            "R is the explanation of A.",
            "R is true: 76 pm vs 72 pm.",
            "A is true: e.g. both form nitrides directly and their carbonates decompose on heating.",
          ]),
        },
        {
          format: "short-answer",
          kind: "written",
          id: "chemical-periodicity.exam-formulas",
          question: "Predict the formulas of the compounds formed by (a) calcium and nitrogen, (b) aluminium and chlorine.",
          modelAnswer: "(a) Ca (valence 2), N (valence 3): $\\ce{Ca3N2}$.\n(b) Al (valence 3), Cl (valence 1): $\\ce{AlCl3}$.",
        },
        {
          format: "challenge",
          kind: "mcq",
          id: "chemical-periodicity.exam-amphoteric",
          question: "Which oxide is amphoteric?",
          options: [
            { text: "$\\ce{Na2O}$", feedback: "Strongly basic: it forms NaOH." },
            { text: "$\\ce{Al2O3}$", correct: true, feedback: "Yes. It reacts with both acids and bases." },
            { text: "$\\ce{SO3}$", feedback: "Acidic: it forms sulphuric acid." },
            { text: "$\\ce{Cl2O7}$", feedback: "Strongly acidic: it forms perchloric acid." },
          ],
        },
      ],
    },
    {
      type: "cheatsheet",
      definitions: [
        { term: "Valence", meaning: "The combining capacity of an element: usually the number of valence electrons, or 8 minus that number." },
        { term: "Oxidation state", meaning: "The charge acquired by an atom in a compound, based on the electronegativities of the atoms bonded to it." },
        { term: "Amphoteric oxide", meaning: "An oxide that reacts with both acids and bases ($\\ce{Al2O3}$, $\\ce{As2O3}$)." },
        { term: "Diagonal relationship", meaning: "Similarity between Li and Mg, and between Be and Al, which lie diagonally in the table." },
      ],
      points: [
        "Oxides across a period: basic ($\\ce{Na2O}$) → amphoteric ($\\ce{Al2O3}$) → acidic ($\\ce{Cl2O7}$). Neutral: CO, NO, $\\ce{N2O}$.",
        "$\\ce{Na2O + H2O -> 2NaOH}$; $\\ce{Cl2O7 + H2O -> 2HClO4}$.",
        "Reactivity highest at the ends of a period (alkali metals, halogens).",
        "Valence by group: 1, 2, 3, 4, then 3 or 5, 2 or 6, 1 or 7.",
        "Second-period anomalies: small size, high charge/radius ratio, high electronegativity, only 4 valence orbitals (max covalency 4), pπ–pπ bonding.",
        "B forms $\\ce{[BF4]-}$ only; Al forms $\\ce{[AlF6]^3-}$.",
      ],
      mistakes: [
        "Don't forget the diagonal relationship (Li–Mg, Be–Al).",
      ],
      examTips: [
        "Oxidation state and covalency can differ: in $\\ce{[AlCl(H2O)5]^2+}$, Al has oxidation state +3 but covalency 6.",
        "For acidic/basic oxide questions, write the reaction with water and name the product.",
      ],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "chemical-periodicity.p-case-oxides",
      "kind": "case",
      "marks": 4,
      "level": "easy",
      "passage": "Across Period 3, elements change from metals to non-metals. Their oxides change too: $\\ce{Na2O}$ and $\\ce{MgO}$ are basic, $\\ce{Al2O3}$ is amphoteric, and $\\ce{SiO2}$, $\\ce{P4O10}$, $\\ce{SO3}$ and $\\ce{Cl2O7}$ are acidic.",
      "parts": [
        {
          "kind": "mcq",
          "id": "chemical-periodicity.p-case-oxides-1",
          "question": "$\\ce{Na2O}$ dissolves in water to give",
          "options": [
            {
              "text": "a neutral solution",
              "feedback": "It forms NaOH."
            },
            {
              "text": "an acidic solution",
              "feedback": "It's a metal oxide."
            },
            {
              "text": "no reaction",
              "feedback": "It reacts to form NaOH."
            },
            {
              "text": "a basic solution (NaOH)",
              "correct": true,
              "feedback": "Metal oxides are basic."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "chemical-periodicity.p-case-oxides-2",
          "question": "An oxide that reacts with both acids and bases is",
          "options": [
            {
              "text": "$\\ce{Al2O3}$",
              "correct": true,
              "feedback": "Amphoteric."
            },
            {
              "text": "$\\ce{MgO}$",
              "feedback": "Basic only."
            },
            {
              "text": "$\\ce{Na2O}$",
              "feedback": "Basic only."
            },
            {
              "text": "$\\ce{SO3}$",
              "feedback": "Acidic only."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "chemical-periodicity.p-case-oxides-3",
          "question": "Across Period 3, metallic character",
          "options": [
            {
              "text": "increases",
              "feedback": "It falls across a period."
            },
            {
              "text": "stays the same",
              "feedback": "It changes."
            },
            {
              "text": "decreases",
              "correct": true,
              "feedback": "Atoms hold electrons more tightly."
            },
            {
              "text": "first decreases then increases",
              "feedback": "It keeps decreasing."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "chemical-periodicity.p-case-oxides-4",
          "question": "The most acidic of these oxides is",
          "options": [
            {
              "text": "$\\ce{Al2O3}$",
              "feedback": "Amphoteric."
            },
            {
              "text": "$\\ce{P4O10}$",
              "feedback": "Less acidic than Cl₂O₇."
            },
            {
              "text": "$\\ce{Cl2O7}$",
              "correct": true,
              "feedback": "Furthest right, highest oxidation state."
            },
            {
              "text": "$\\ce{SiO2}$",
              "feedback": "Weakly acidic."
            }
          ]
        }
      ]
    },
    {
      "id": "chemical-periodicity.p-amphoteric",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "Which of these oxides is amphoteric?",
      "options": [
        {
          "text": "$\\ce{CaO}$",
          "feedback": "Basic."
        },
        {
          "text": "$\\ce{SO2}$",
          "feedback": "Acidic."
        },
        {
          "text": "$\\ce{Na2O}$",
          "feedback": "Basic."
        },
        {
          "text": "$\\ce{Al2O3}$",
          "correct": true,
          "feedback": "Reacts with both acids and bases."
        }
      ]
    },
    {
      "id": "chemical-periodicity.p-diagonal",
      "kind": "written",
      "marks": 3,
      "level": "average",
      "question": "What is the diagonal relationship? Give two pairs of elements that show it and the reason for it.",
      "modelAnswer": "The diagonal relationship is the similarity in properties between some elements of period 2 and the element diagonally below and to the right in period 3.\nExamples are lithium and magnesium, and beryllium and aluminium.\nIt arises because these pairs have similar charge-to-radius ratios (similar polarising power) and similar electronegativities."
    },
    {
      "id": "chemical-periodicity.p-ar-ncl5",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "**Assertion (A):** Nitrogen forms $\\ce{NCl3}$ but not $\\ce{NCl5}$, while phosphorus forms both.\n**Reason (R):** Nitrogen has no d orbitals in its valence shell, so it can't expand its octet.",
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
      "id": "chemical-periodicity.p-oxide-reactions",
      "kind": "written",
      "marks": 3,
      "level": "difficult",
      "question": "Write equations to show that $\\ce{Na2O}$ is basic, $\\ce{Cl2O7}$ is acidic and $\\ce{Al2O3}$ is amphoteric.",
      "modelAnswer": "Sodium oxide reacts with water to form a base: $\\ce{Na2O + H2O -> 2NaOH}$.\nDichlorine heptoxide reacts with water to form an acid: $\\ce{Cl2O7 + H2O -> 2HClO4}$.\nAluminium oxide reacts with both acids and bases: $\\ce{Al2O3 + 6HCl -> 2AlCl3 + 3H2O}$ and $\\ce{Al2O3 + 2NaOH + 3H2O -> 2Na[Al(OH)4]}$."
    },
    {
      "id": "chemical-periodicity.p-case-valence",
      "kind": "case",
      "marks": 4,
      "level": "difficult",
      "passage": "The valence of an element is usually the number of valence electrons (groups 1, 2, 13, 14) or 8 minus that number (groups 15–17). This predicts the formulas of compounds.",
      "parts": [
        {
          "kind": "mcq",
          "id": "chemical-periodicity.p-case-valence-1",
          "question": "The formula of the compound of a group 2 metal M with a group 17 element X is",
          "options": [
            {
              "text": "$\\ce{MX}$",
              "feedback": "The charges must balance."
            },
            {
              "text": "$\\ce{MX2}$",
              "correct": true,
              "feedback": "M is +2, X is −1."
            },
            {
              "text": "$\\ce{M2X}$",
              "feedback": "M forms 2+, X forms 1−."
            },
            {
              "text": "$\\ce{MX3}$",
              "feedback": "That's for a group 13 metal."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "chemical-periodicity.p-case-valence-2",
          "question": "The formula of aluminium oxide is",
          "options": [
            {
              "text": "$\\ce{AlO}$",
              "feedback": "Charges must balance."
            },
            {
              "text": "$\\ce{Al3O2}$",
              "feedback": "Swap the charges: Al₂O₃."
            },
            {
              "text": "$\\ce{Al2O3}$",
              "correct": true,
              "feedback": "Al³⁺ and O²⁻."
            },
            {
              "text": "$\\ce{AlO2}$",
              "feedback": "Use Al³⁺ and O²⁻."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "chemical-periodicity.p-case-valence-3",
          "question": "Silicon (group 14) forms a hydride with formula",
          "options": [
            {
              "text": "$\\ce{SiH2}$",
              "feedback": "Silicon's valence is 4."
            },
            {
              "text": "$\\ce{SiH}$",
              "feedback": "Valence 4."
            },
            {
              "text": "$\\ce{Si2H}$",
              "feedback": "SiH₄."
            },
            {
              "text": "$\\ce{SiH4}$",
              "correct": true,
              "feedback": "Valence 4."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "chemical-periodicity.p-case-valence-4",
          "question": "Phosphorus (group 15) forms a hydride with formula",
          "options": [
            {
              "text": "$\\ce{PH2}$",
              "feedback": "Valence 3."
            },
            {
              "text": "$\\ce{PH}$",
              "feedback": "Valence 3."
            },
            {
              "text": "$\\ce{PH5}$",
              "feedback": "In hydrides it shows valence 3."
            },
            {
              "text": "$\\ce{PH3}$",
              "correct": true,
              "feedback": "Valence 8 − 5 = 3."
            }
          ]
        }
      ]
    },
    {
      "id": "chemical-periodicity.p-anomalous",
      "kind": "written",
      "marks": 5,
      "level": "difficult",
      "question": "Elements of the second period often behave differently from the rest of their groups. (a) Give three reasons for this. (b) Illustrate with two examples.",
      "modelAnswer": "(a) Second-period elements are very small in size, so their charge density is high.\nThey have high electronegativity and high ionisation enthalpy compared with the rest of their groups.\nThey have no d orbitals in their valence shell, so their maximum covalency is 4.\n(b) Lithium differs from the other alkali metals and resembles magnesium, for example forming a normal oxide and a nitride.\nNitrogen forms strong $p\\pi$–$p\\pi$ multiple bonds, existing as triple-bonded $\\ce{N2}$ molecules, whereas phosphorus exists as $\\ce{P4}$ with single bonds."
    },
  ],
  // practice-bank:end
};
