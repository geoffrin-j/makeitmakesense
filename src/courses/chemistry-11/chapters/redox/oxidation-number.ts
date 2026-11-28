import type { Topic } from "../../schema";
import { ar } from "../shared";

export const oxidationNumber: Topic = {
  id: "oxidation-number",
  title: "Oxidation number",
  summary: "Purple KMnO₄ turns colourless when it reacts. Bookkeeping with oxidation numbers shows why: Mn drops from +7 to +2.",
  minutes: 13,
  screens: [
    {
      type: "hook",
      messages: [
        "In $\\ce{H2 + Cl2 -> 2HCl}$, no ions form: HCl is covalent. Yet chlorine pulls the shared electrons towards itself.",
      ],
      question: {
        kind: "mcq",
        id: "oxidation-number.hcl",
        question: "Should this still count as a redox reaction?",
        options: [
          {
            text: "Yes: H partly loses and Cl partly gains electron density",
            correct: true,
            feedback: "Yes. To track such partial transfers, we pretend the shared electrons belong fully to the more electronegative atom: oxidation numbers.",
          },
          { text: "No: no electrons are fully transferred", feedback: "Chemists count it as redox. Oxidation numbers handle covalent cases like this." },
        ],
      },
    },
    {
      type: "name-it",
      term: "Oxidation number",
      statement:
        "The charge an atom would have in a compound if all its bonding electrons were assigned to the more electronegative atom. **Oxidation** is an increase in oxidation number; **reduction** is a decrease.",
    },
    {
      type: "chat",
      messages: [
        "**Rules:** an uncombined element is 0. A monatomic ion equals its charge. F is always −1. H is +1 (−1 in metal hydrides like NaH). O is −2 (−1 in peroxides, −½ in superoxides, +2 in $\\ce{OF2}$).",
        "Group 1 metals are +1, group 2 are +2. The oxidation numbers in a compound add up to zero; in an ion, to its charge.",
      ],
    },
    {
      type: "predict",
      messages: ["$\\ce{KMnO4}$: K is +1, each O is −2, and the total is 0."],
      question: {
        kind: "mcq",
        id: "oxidation-number.mn",
        question: "What is the oxidation number of Mn?",
        options: [
          { text: "+7", correct: true, feedback: "Yes. +1 + x + 4(−2) = 0 → x = +7. Written Mn(VII) in Stock notation." },
          { text: "+4", feedback: "Don't forget potassium: 1 + x − 8 = 0, so x = 7." },
          { text: "−7", feedback: "Oxygens are negative, so Mn must be positive to balance them." },
        ],
      },
    },
    {
      type: "trap",
      messages: ["Hydrogen peroxide, $\\ce{H2O2}$ (H–O–O–H)."],
      question: {
        kind: "mcq",
        id: "oxidation-number.peroxide",
        question: "What's the oxidation number of oxygen in it?",
        options: [
          { text: "−2", feedback: "In peroxides there's an O–O bond, and that pair is shared equally. Check: 2(+1) + 2x = 0." },
          { text: "−1", correct: true, feedback: "Yes. 2(+1) + 2x = 0, so x = −1." },
          { text: "+1", feedback: "Oxygen is more electronegative than H, so it's negative: −1." },
        ],
      },
      after: ["Oxidation numbers can be fractional averages: in $\\ce{Fe3O4}$, iron averages $+\\tfrac{8}{3}$ (really one Fe²⁺ and two Fe³⁺)."],
    },
    {
      type: "chat",
      messages: [
        "Oxidation numbers also appear in names. In **Stock notation**, a Roman numeral gives the metal's oxidation number: $\\ce{FeCl2}$ is iron(II) chloride, $\\ce{FeCl3}$ is iron(III) chloride, $\\ce{Cu2O}$ is copper(I) oxide.",
        "It's needed whenever a metal has more than one common oxidation number, which most transition metals do.",
      ],
    },
    {
      type: "worked",
      problem: "Find the oxidation number of (a) Cr in $\\ce{K2Cr2O7}$, (b) S in $\\ce{H2SO4}$, (c) N in $\\ce{NH4+}$ and (d) Fe in $\\ce{Fe3O4}$.",
      steps: [
        "(a) 2(+1) + 2x + 7(−2) = 0 → 2 + 2x − 14 = 0 → x = **+6**.",
        "(b) 2(+1) + x + 4(−2) = 0 → x = **+6**.",
        "(c) The ion's total is +1: x + 4(+1) = +1 → x = **−3**.",
        "(d) 3x + 4(−2) = 0 → x = +8/3 ≈ **+2.67**. A fraction means an average: $\\ce{Fe3O4}$ really contains one $\\ce{Fe^2+}$ and two $\\ce{Fe^3+}$.",
      ],
      answer: "(a) +6; (b) +6; (c) −3; (d) +8/3 (an average of +2 and +3).",
    },
    {
      type: "explain-it",
      id: "oxidation-number.explain-of2",
      prompt: "Oxygen usually has oxidation number −2. Why is it +2 in OF₂?",
      modelAnswer:
        "Fluorine is the most electronegative element and always has oxidation number −1. In OF₂ there are two F atoms giving −2 in total, so oxygen must be +2 for the molecule to be neutral. Here oxygen is the less electronegative atom, so it loses electron density to fluorine.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "1-mark",
          kind: "written",
          id: "oxidation-number.exam-cr",
          question: "Find the oxidation number of Cr in $\\ce{Cr2O7^2-}$.",
          modelAnswer: "2x + 7(−2) = −2 → 2x = 12 → x = +6.",
        },
        {
          format: "assertion-reason",
          kind: "mcq",
          id: "oxidation-number.exam-ar-of2",
          question:
            "**Assertion (A):** The oxidation number of oxygen in $\\ce{OF2}$ is +2.\n**Reason (R):** Fluorine is more electronegative than oxygen and always has oxidation number −1.",
          options: ar(0, ["Correct.", "R explains A.", "R is true.", "A is true."]),
        },
        {
          format: "short-answer",
          kind: "written",
          id: "oxidation-number.exam-s",
          question: "Calculate the oxidation number of S in (a) $\\ce{H2SO4}$ (b) $\\ce{Na2S2O3}$ (average).",
          modelAnswer: "(a) 2(+1) + x + 4(−2) = 0 → x = +6.\n(b) 2(+1) + 2x + 3(−2) = 0 → 2x = 4 → x = +2 (average).",
        },
        {
          format: "challenge",
          kind: "mcq",
          id: "oxidation-number.exam-fe3o4",
          question: "The average oxidation number of Fe in $\\ce{Fe3O4}$ is:",
          options: [
            { text: "+8/3", correct: true, feedback: "Yes. 3x + 4(−2) = 0 → x = 8/3." },
            { text: "+3", feedback: "That's Fe³⁺ alone. Fe₃O₄ also contains Fe²⁺; the average is 8/3." },
            { text: "+2", feedback: "Average across all three Fe atoms: 3x = 8." },
            { text: "+4", feedback: "Check: 3 × 4 = 12, but the oxygens only give −8." },
          ],
        },
      ],
    },
    {
      type: "cheatsheet",
      definitions: [
        { term: "Oxidation number", meaning: "The charge an atom would carry if all bonding electrons went to the more electronegative atom." },
        { term: "Oxidation / reduction (ON view)", meaning: "Increase / decrease in oxidation number." },
        { term: "Stock notation", meaning: "Roman numeral for the oxidation number, e.g. Fe(III) oxide, Mn(VII)." },
      ],
      points: [
        "Element: 0. Monatomic ion: its charge. F: −1 always.",
        "H: +1 (−1 in metal hydrides). O: −2 (−1 peroxide, −½ superoxide, +2 in OF₂).",
        "Sum = 0 for compounds; = charge for ions.",
        "KMnO₄: Mn +7. K₂Cr₂O₇: Cr +6. H₂SO₄: S +6. Fe₃O₄: Fe +8/3 (average).",
        "Highest ON of an element is usually its group's number of valence electrons.",
      ],
      mistakes: [
        "Don't give O −2 in peroxides; it's −1.",
        "Don't give H +1 in metal hydrides; it's −1.",
        "Don't forget the sum must equal the ion's charge.",
      ],
      examTips: [
        "Write the equation 'sum of ON = charge' and solve for x.",
        "Fractional values are averages; mention the real oxidation states when asked.",
      ],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "oxidation-number.p-kmno4",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "The oxidation number of Mn in $\\ce{KMnO4}$ is",
      "options": [
        {
          "text": "−1",
          "feedback": "Mn is positive here."
        },
        {
          "text": "+2",
          "feedback": "That's Mn²⁺."
        },
        {
          "text": "+7",
          "correct": true,
          "feedback": "+1 + x − 8 = 0."
        },
        {
          "text": "+5",
          "feedback": "Four oxygens give −8."
        }
      ]
    },
    {
      "id": "oxidation-number.p-ar-nah",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "**Assertion (A):** The oxidation number of hydrogen in NaH is −1.\n**Reason (R):** Hydrogen is less electronegative than sodium.",
      "options": [
        {
          "text": "Both A and R are true, and R is the correct explanation of A.",
          "feedback": "R is false."
        },
        {
          "text": "Both A and R are true, but R is not the correct explanation of A.",
          "feedback": "R is false: hydrogen is more electronegative, so it takes the electron."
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
      "id": "oxidation-number.p-cr-s",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "Find the oxidation number of Cr in $\\ce{K2Cr2O7}$ and of S in $\\ce{H2SO4}$.",
      "modelAnswer": "In potassium dichromate, $2(+1) + 2x + 7(-2) = 0$, so $2x = 12$ and chromium has oxidation number +6.\nIn sulfuric acid, $2(+1) + y + 4(-2) = 0$, so sulfur has oxidation number +6."
    },
    {
      "id": "oxidation-number.p-rules",
      "kind": "written",
      "marks": 3,
      "level": "easy",
      "question": "State three rules used to assign oxidation numbers, with an example for each.",
      "modelAnswer": "An element in the free state has oxidation number zero, for example $\\ce{O2}$, Na or $\\ce{P4}$.\nFor a simple ion, the oxidation number equals its charge, for example +2 for $\\ce{Mg^2+}$ and −1 for $\\ce{Cl-}$.\nThe oxidation numbers in a neutral compound add up to zero, and in a polyatomic ion they add up to the ion's charge, as in $\\ce{SO4^2-}$."
    },
    {
      "id": "oxidation-number.p-case-on",
      "kind": "case",
      "marks": 4,
      "level": "easy",
      "passage": "The oxidation number of an atom is the charge it would have if all its bonds were ionic. Oxygen is usually −2, hydrogen +1 (with non-metals), and the oxidation numbers in a neutral compound add up to zero.",
      "parts": [
        {
          "kind": "mcq",
          "id": "oxidation-number.p-case-on-1",
          "question": "The oxidation number of N in $\\ce{HNO3}$ is",
          "options": [
            {
              "text": "−3",
              "feedback": "That's N in NH₃."
            },
            {
              "text": "+3",
              "feedback": "Three oxygens give −6."
            },
            {
              "text": "+5",
              "correct": true,
              "feedback": "+1 + x − 6 = 0."
            },
            {
              "text": "+6",
              "feedback": "+1 + x − 6 = 0 gives +5."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "oxidation-number.p-case-on-2",
          "question": "The oxidation number of S in $\\ce{SO2}$ is",
          "options": [
            {
              "text": "+2",
              "feedback": "Two oxygens give −4."
            },
            {
              "text": "+6",
              "feedback": "That's SO₃."
            },
            {
              "text": "+4",
              "correct": true,
              "feedback": "x − 4 = 0."
            },
            {
              "text": "−2",
              "feedback": "That's S in H₂S."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "oxidation-number.p-case-on-3",
          "question": "The oxidation number of C in $\\ce{CH4}$ is",
          "options": [
            {
              "text": "0",
              "feedback": "x + 4(+1) = 0."
            },
            {
              "text": "−4",
              "correct": true,
              "feedback": "x + 4 = 0."
            },
            {
              "text": "−2",
              "feedback": "Four hydrogens give +4."
            },
            {
              "text": "+4",
              "feedback": "Hydrogen is +1 here."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "oxidation-number.p-case-on-4",
          "question": "The oxidation number of P in $\\ce{P4}$ is",
          "options": [
            {
              "text": "+5",
              "feedback": "There's no other element."
            },
            {
              "text": "−3",
              "feedback": "That's in PH₃."
            },
            {
              "text": "+4",
              "feedback": "Free elements are zero."
            },
            {
              "text": "0",
              "correct": true,
              "feedback": "It's an element."
            }
          ]
        }
      ]
    },
    {
      "id": "oxidation-number.p-fe3o4",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "The average oxidation number of iron in $\\ce{Fe3O4}$ is",
      "options": [
        {
          "text": "+2",
          "feedback": "That's FeO."
        },
        {
          "text": "+4",
          "feedback": "3x = 8."
        },
        {
          "text": "+8/3",
          "correct": true,
          "feedback": "3x − 8 = 0."
        },
        {
          "text": "+3",
          "feedback": "Four oxygens give −8, shared by three irons."
        }
      ]
    },
    {
      "id": "oxidation-number.p-ar-h2o2",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "**Assertion (A):** Hydrogen peroxide can act only as an oxidising agent.\n**Reason (R):** In $\\ce{H2O2}$, oxygen has oxidation number −1, which can rise to 0 or fall to −2.",
      "options": [
        {
          "text": "Both A and R are true, and R is the correct explanation of A.",
          "feedback": "A is false."
        },
        {
          "text": "Both A and R are true, but R is not the correct explanation of A.",
          "feedback": "A is false."
        },
        {
          "text": "A is true, but R is false.",
          "feedback": "A is false: it can be oxidised too, so it is also a reducing agent."
        },
        {
          "text": "A is false, but R is true.",
          "correct": true,
          "feedback": "Correct. A is false, but R is true."
        }
      ],
      "form": "assertion-reason"
    },
    {
      "id": "oxidation-number.p-nh4no3",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "Find the oxidation numbers of the two nitrogen atoms in $\\ce{NH4NO3}$. Why do we work them out separately?",
      "modelAnswer": "In the ammonium ion, $x + 4 = +1$, so that nitrogen is −3; in the nitrate ion, $y - 6 = -1$, so that nitrogen is +5.\nThe two nitrogens are in different ions with different bonding, so averaging them (to +1) would hide what each atom is actually doing."
    },
    {
      "id": "oxidation-number.p-case-oxides",
      "kind": "case",
      "marks": 4,
      "level": "average",
      "passage": "Oxygen is usually −2, but not always. In peroxides (O–O bonds) it is −1, in superoxides ($\\ce{O2-}$ ion) it is −½, and in compounds with fluorine it is positive.",
      "parts": [
        {
          "kind": "mcq",
          "id": "oxidation-number.p-case-oxides-1",
          "question": "The oxidation number of oxygen in $\\ce{BaO2}$ is",
          "options": [
            {
              "text": "−½",
              "feedback": "That's a superoxide."
            },
            {
              "text": "−1",
              "correct": true,
              "feedback": "BaO₂ is a peroxide."
            },
            {
              "text": "−2",
              "feedback": "Ba is +2, so the two O share −2."
            },
            {
              "text": "+2",
              "feedback": "That's in OF₂."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "oxidation-number.p-case-oxides-2",
          "question": "In $\\ce{KO2}$, oxygen has oxidation number",
          "options": [
            {
              "text": "0",
              "feedback": "The two O share −1."
            },
            {
              "text": "−2",
              "feedback": "That would need K at +4."
            },
            {
              "text": "−½",
              "correct": true,
              "feedback": "K is +1, shared by two O."
            },
            {
              "text": "−1",
              "feedback": "That's a peroxide."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "oxidation-number.p-case-oxides-3",
          "question": "In $\\ce{OF2}$, oxygen has oxidation number",
          "options": [
            {
              "text": "0",
              "feedback": "x − 2 = 0."
            },
            {
              "text": "+2",
              "correct": true,
              "feedback": "F is always −1."
            },
            {
              "text": "+1",
              "feedback": "Two F give −2."
            },
            {
              "text": "−2",
              "feedback": "Fluorine is more electronegative."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "oxidation-number.p-case-oxides-4",
          "question": "Fluorine has oxidation number −1 in all its compounds because",
          "options": [
            {
              "text": "it is a metal",
              "feedback": "It's the most electronegative non-metal."
            },
            {
              "text": "it has one electron",
              "feedback": "It has nine."
            },
            {
              "text": "it is a gas",
              "feedback": "It's about electronegativity."
            },
            {
              "text": "it is the most electronegative element",
              "correct": true,
              "feedback": "It always takes electron density."
            }
          ]
        }
      ]
    },
    {
      "id": "oxidation-number.p-odd-ons",
      "kind": "written",
      "marks": 5,
      "level": "average",
      "question": "(a) Define oxidation number. Find the oxidation number of (b) Cr in $\\ce{CrO5}$, (c) S in $\\ce{H2SO5}$ and (d) Fe in $\\ce{Fe3O4}$, explaining any unusual answer.",
      "modelAnswer": "(a) Oxidation number is the charge an atom would carry if all the bonds in the compound were treated as completely ionic.\n(b) $\\ce{CrO5}$ has one oxide oxygen (−2) and two peroxide groups (four oxygens at −1), so $x - 2 - 4 = 0$ and chromium is +6, not +10.\n(c) $\\ce{H2SO5}$ contains one peroxide link, so it has three oxygens at −2 and two at −1, giving $2 + y - 6 - 2 = 0$ and sulfur is +6.\n(d) In $\\ce{Fe3O4}$, $3z = 8$, so the average is +8/3; it is really $\\ce{FeO.Fe2O3}$, with one $\\ce{Fe^2+}$ and two $\\ce{Fe^3+}$.\nThe fractional value is an average over atoms in different states, and the structure must be known to give the real oxidation numbers."
    },
    {
      "id": "oxidation-number.p-h2so5",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "The oxidation number of sulfur in $\\ce{H2SO5}$ (peroxomonosulfuric acid) is",
      "options": [
        {
          "text": "+8",
          "feedback": "Sulfur can't exceed +6; there's a peroxide link."
        },
        {
          "text": "+7",
          "feedback": "It's +6."
        },
        {
          "text": "+4",
          "feedback": "Count the peroxide oxygens as −1."
        },
        {
          "text": "+6",
          "correct": true,
          "feedback": "One O–O link: two O are −1."
        }
      ]
    },
    {
      "id": "oxidation-number.p-ar-cro5",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "**Assertion (A):** The oxidation number of Cr in $\\ce{CrO5}$ is +10.\n**Reason (R):** $\\ce{CrO5}$ contains two peroxide linkages.",
      "options": [
        {
          "text": "Both A and R are true, and R is the correct explanation of A.",
          "feedback": "A is false."
        },
        {
          "text": "Both A and R are true, but R is not the correct explanation of A.",
          "feedback": "A is false."
        },
        {
          "text": "A is true, but R is false.",
          "feedback": "A is false: with four peroxide oxygens at −1, Cr is +6."
        },
        {
          "text": "A is false, but R is true.",
          "correct": true,
          "feedback": "Correct. A is false, but R is true."
        }
      ],
      "form": "assertion-reason"
    },
    {
      "id": "oxidation-number.p-carbon-ladder",
      "kind": "written",
      "marks": 3,
      "level": "difficult",
      "question": "Find the oxidation number of carbon in $\\ce{CH4}$, $\\ce{CH3OH}$, HCHO, HCOOH and $\\ce{CO2}$. What does the sequence show?",
      "modelAnswer": "The oxidation numbers of carbon are −4 in methane and −2 in methanol.\nIn methanal (HCHO) carbon is 0, in methanoic acid (HCOOH) it is +2 and in carbon dioxide it is +4.\nThe sequence shows each step is an oxidation, as carbon gains bonds to oxygen and loses bonds to hydrogen, ending at its highest state, +4."
    },
    {
      "id": "oxidation-number.p-roles",
      "kind": "written",
      "marks": 5,
      "level": "difficult",
      "question": "Using oxidation numbers, decide whether each can act as an oxidising agent only, a reducing agent only, or both: $\\ce{KMnO4}$, $\\ce{H2S}$, $\\ce{SO2}$, $\\ce{HNO2}$ and $\\ce{NH3}$.",
      "modelAnswer": "In $\\ce{KMnO4}$ manganese is +7, its highest state, so it can only be reduced: it acts only as an oxidising agent.\nIn $\\ce{H2S}$ sulfur is −2, its lowest state, so it can only be oxidised: it acts only as a reducing agent.\nIn $\\ce{SO2}$ sulfur is +4, between −2 and +6, so it can act as both an oxidising and a reducing agent.\nIn $\\ce{HNO2}$ nitrogen is +3, between −3 and +5, so nitrous acid can also act as both.\nIn $\\ce{NH3}$ nitrogen is −3, its lowest state, so ammonia can act only as a reducing agent."
    },
  ],
  // practice-bank:end
};
