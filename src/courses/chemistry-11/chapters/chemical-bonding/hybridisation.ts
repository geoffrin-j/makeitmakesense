import type { Topic } from "../../schema";
import { ar } from "../shared";

export const hybridisation: Topic = {
  id: "hybridisation",
  title: "Hybridisation",
  summary: "Carbon has only two unpaired electrons, yet forms four identical bonds. Mixing orbitals explains it.",
  minutes: 14,
  screens: [
    {
      type: "hook",
      messages: [
        "Carbon's ground state is $1s^2\\,2s^2\\,2p^2$: only **two** unpaired electrons.",
        "Yet methane, $\\ce{CH4}$, has **four** C–H bonds, all exactly alike, at 109.5° to each other.",
      ],
      question: {
        kind: "mcq",
        id: "hybridisation.methane",
        question: "How can carbon form four identical bonds?",
        options: [
          {
            text: "One 2s electron is promoted to 2p, then the s and p orbitals mix into four identical orbitals",
            correct: true,
            feedback: "Yes. Promotion gives four unpaired electrons; mixing makes the four orbitals identical.",
          },
          {
            text: "Two of the bonds use 2s and two use 2p, but they look the same",
            feedback: "Bonds from s and p orbitals would differ in strength and direction. Experiments show all four are identical.",
          },
          { text: "Carbon breaks the octet rule", feedback: "Carbon in $\\ce{CH4}$ has exactly 8 electrons. The puzzle is about which orbitals it uses." },
        ],
      },
    },
    {
      type: "name-it",
      intro: "Pauling's idea.",
      term: "Hybridisation",
      statement:
        "Hybridisation is the intermixing of atomic orbitals of slightly different energies on the same atom, giving an equal number of new orbitals (hybrid orbitals) that are identical in energy and shape. Hybrid orbitals form stronger σ bonds than pure orbitals, and are oriented to keep electron pairs as far apart as possible.",
    },
    {
      type: "predict",
      messages: ["Beryllium in $\\ce{BeCl2}$: one 2s electron is promoted, then one s and one p orbital mix."],
      question: {
        kind: "mcq",
        id: "hybridisation.becl2",
        question: "How many hybrid orbitals form, and at what angle?",
        options: [
          { text: "2, at 180°", correct: true, feedback: "Yes. Two **sp** hybrids point in opposite directions, so $\\ce{BeCl2}$ is linear." },
          { text: "2, at 90°", feedback: "Hybrid orbitals spread as far apart as possible. Two of them point in opposite directions: 180°." },
          { text: "4, at 109.5°", feedback: "The number of hybrids equals the number of orbitals mixed: one s + one p = 2." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "**sp** (1 s + 1 p): linear, 180°, 50% s character, as in $\\ce{BeCl2}$. **sp²** (1 s + 2 p): trigonal planar, 120°, 33.3% s character, as in $\\ce{BCl3}$.",
        "**sp³** (1 s + 3 p): tetrahedral, 109.5°, 25% s character. $\\ce{CH4}$. In $\\ce{NH3}$ and $\\ce{H2O}$, N and O are also sp³; lone pairs sit in some of the hybrids.",
      ],
    },
    {
      type: "chat",
      messages: [
        "In ethene each carbon is **sp²**: the hybrids make the σ framework, and the leftover **unhybridised 2p** orbitals overlap sideways to form the π bond. In ethyne each carbon is **sp**, with two p orbitals left over: two π bonds.",
      ],
    },
    {
      type: "trap",
      messages: ["Back to ethene, $\\ce{CH2=CH2}$."],
      question: {
        kind: "mcq",
        id: "hybridisation.pi-orbitals",
        question: "Which orbitals form its C–C π bond?",
        options: [
          {
            text: "The sp² hybrid orbitals",
            feedback: "Hybrid orbitals form σ bonds (or hold lone pairs). The π bond comes from the p orbital left out of the mixing.",
          },
          {
            text: "The unhybridised 2p orbitals",
            correct: true,
            feedback: "Yes. One 2p orbital on each carbon stays pure, and they overlap sideways.",
          },
          { text: "The 1s orbitals", feedback: "1s orbitals are inner-shell orbitals. They don't take part in bonding here." },
        ],
      },
    },
    // REVIEW: PCl5 axial 240 pm / equatorial 202 pm are the values shown in the NCERT figure; check against the book.
    {
      type: "chat",
      messages: [
        "Period 3 atoms can include d orbitals. $\\ce{PCl5}$: **sp³d**, trigonal bipyramidal. The two axial P–Cl bonds (240 pm) are longer than the three equatorial ones (202 pm), so they break more easily: $\\ce{PCl5}$ is very reactive.",
        "$\\ce{SF6}$: **sp³d²**, octahedral, all bonds at 90°.",
      ],
    },
    {
      type: "worked",
      problem: "Find the hybridisation of the central atom in $\\ce{BF3}$, $\\ce{NH3}$, $\\ce{CO2}$ and $\\ce{PCl5}$.",
      steps: [
        "Count σ bonds + lone pairs on the central atom (π bonds don't count). 2 → sp, 3 → sp², 4 → sp³, 5 → sp³d, 6 → sp³d².",
        "$\\ce{BF3}$: 3 σ + 0 lp = 3 → **sp²**. $\\ce{NH3}$: 3 σ + 1 lp = 4 → **sp³**.",
        "$\\ce{CO2}$ (O=C=O): 2 σ + 0 lp = 2 → **sp**. The two π bonds use C's unhybridised p orbitals.",
        "$\\ce{PCl5}$: 5 σ + 0 lp = 5 → **sp³d**.",
      ],
      answer: "BF₃ sp²; NH₃ sp³; CO₂ sp; PCl₅ sp³d.",
    },
    {
      type: "explain-it",
      id: "hybridisation.explain-ch4",
      prompt: "Explain, using hybridisation, why all four C–H bonds in methane are identical.",
      modelAnswer:
        "In methane, one of carbon's 2s electrons is promoted to the empty 2p orbital, giving four unpaired electrons. The 2s and three 2p orbitals then mix to form four equivalent sp³ hybrid orbitals of equal energy and shape, directed to the corners of a tetrahedron (109.5°). Each overlaps with a hydrogen 1s orbital, so all four C–H bonds are identical.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "1-mark",
          kind: "written",
          id: "hybridisation.exam-define",
          question: "Define hybridisation.",
          modelAnswer:
            "The intermixing of atomic orbitals of slightly different energies on the same atom to form an equal number of new identical orbitals (hybrid orbitals) of equal energy and shape.",
        },
        {
          format: "assertion-reason",
          kind: "mcq",
          id: "hybridisation.exam-ar-ch4",
          question:
            "**Assertion (A):** All four C–H bonds in methane are identical.\n**Reason (R):** Carbon uses four equivalent sp³ hybrid orbitals to bond with hydrogen.",
          options: ar(0, [
            "Correct. Equivalent hybrids give identical bonds.",
            "R is the explanation of A.",
            "R is true: carbon is sp³ in methane.",
            "A is true: all four bonds are identical in length and strength.",
          ]),
        },
        {
          format: "short-answer",
          kind: "written",
          id: "hybridisation.exam-table",
          question: "Give the hybridisation of the central atom and the shape of: $\\ce{BeCl2}$, $\\ce{BCl3}$, $\\ce{PCl5}$, $\\ce{SF6}$.",
          modelAnswer:
            "$\\ce{BeCl2}$: sp, linear. $\\ce{BCl3}$: sp², trigonal planar. $\\ce{PCl5}$: sp³d, trigonal bipyramidal. $\\ce{SF6}$: sp³d², octahedral.",
        },
        {
          format: "challenge",
          kind: "mcq",
          id: "hybridisation.exam-vinylacetylene",
          question: "In $\\ce{CH2=CH-C#CH}$, the hybridisation of the four carbons from left to right is:",
          options: [
            { text: "sp², sp², sp, sp", correct: true, feedback: "Yes. Double-bonded carbons are sp²; triple-bonded carbons are sp." },
            { text: "sp³, sp², sp, sp", feedback: "The first carbon is in a double bond, so it's sp², not sp³." },
            { text: "sp², sp, sp², sp", feedback: "The second carbon is in the C=C double bond: sp². The third is in the triple bond: sp." },
            { text: "sp, sp, sp², sp²", feedback: "Reversed. Double bond → sp², triple bond → sp." },
          ],
        },
      ],
    },
    {
      type: "cheatsheet",
      definitions: [
        {
          term: "Hybridisation",
          meaning: "Intermixing of atomic orbitals of slightly different energies on the same atom to form an equal number of identical hybrid orbitals.",
        },
      ],
      points: [
        "sp: linear, 180°, 50% s ($\\ce{BeCl2}$, $\\ce{C2H2}$).",
        "sp²: trigonal planar, 120°, 33.3% s ($\\ce{BCl3}$, $\\ce{C2H4}$).",
        "sp³: tetrahedral, 109.5°, 25% s ($\\ce{CH4}$, $\\ce{C2H6}$; also $\\ce{NH3}$, $\\ce{H2O}$ with lone pairs).",
        "sp³d: trigonal bipyramidal ($\\ce{PCl5}$; axial 240 pm > equatorial 202 pm).",
        "sp³d²: octahedral ($\\ce{SF6}$).",
        "Number of hybrid orbitals = number of atomic orbitals mixed.",
        "Hybrids form σ bonds or hold lone pairs; π bonds use unhybridised p orbitals.",
      ],
      mistakes: [
        "Don't hybridise orbitals of very different energy.",
        "Don't say hybrid orbitals form π bonds; unhybridised p orbitals do.",
      ],
      examTips: [
        "Shortcut for carbon: 4 single bonds → sp³; one double → sp²; one triple or two doubles → sp.",
        "Hybridisation happens only in orbitals of the same atom, of similar energy; hybrid orbitals aren't the same as molecular orbitals.",
        "Explain $\\ce{PCl5}$'s reactivity with its longer axial bonds.",
      ],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "hybridisation.p-types",
      "kind": "written",
      "marks": 5,
      "level": "easy",
      "question": "(a) What is hybridisation? (b) Describe sp, sp², sp³ and sp³d² hybridisation, with the geometry, bond angle and one example of each.",
      "modelAnswer": "(a) Hybridisation is the mixing of atomic orbitals of similar energy on the same atom to form an equal number of new, identical hybrid orbitals.\nsp: one s and one p orbital mix to give two hybrids at 180°, a linear shape, as in $\\ce{BeCl2}$.\nsp²: one s and two p orbitals give three hybrids at 120°, a trigonal planar shape, as in $\\ce{BCl3}$.\nsp³: one s and three p orbitals give four hybrids at 109.5°, a tetrahedral shape, as in $\\ce{SiCl4}$.\nsp³d²: one s, three p and two d orbitals give six hybrids at 90°, an octahedral shape, as in $\\ce{SF6}$."
    },
    {
      "id": "hybridisation.p-c2h4",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "The hybridisation of each carbon atom in ethene ($\\ce{C2H4}$) is",
      "options": [
        {
          "text": "sp³",
          "feedback": "That's ethane."
        },
        {
          "text": "sp²",
          "correct": true,
          "feedback": "Three σ bonds and one π bond."
        },
        {
          "text": "sp³d",
          "feedback": "Carbon has no d orbitals."
        },
        {
          "text": "sp",
          "feedback": "That's ethyne."
        }
      ]
    },
    {
      "id": "hybridisation.p-c2h2",
      "kind": "written",
      "marks": 3,
      "level": "average",
      "question": "Describe the bonding in ethyne ($\\ce{C2H2}$): the hybridisation of carbon, the numbers of σ and π bonds, and the shape.",
      "modelAnswer": "Each carbon atom is sp-hybridised, with two unhybridised p orbitals left over.\nThe molecule has three σ bonds (two C–H and one C–C) and two π bonds between the carbons, formed by sideways overlap of the p orbitals.\nThe sp hybrids point in opposite directions, so the molecule is linear with bond angles of 180°."
    },
    {
      "id": "hybridisation.p-sf6-hyb",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "The hybridisation of sulphur in $\\ce{SF6}$ is",
      "options": [
        {
          "text": "sp³d²",
          "correct": true,
          "feedback": "Six bond pairs, octahedral."
        },
        {
          "text": "sp²",
          "feedback": "That gives three hybrids."
        },
        {
          "text": "sp³d",
          "feedback": "That gives five hybrids."
        },
        {
          "text": "sp³",
          "feedback": "That gives only four hybrids."
        }
      ]
    },
    {
      "id": "hybridisation.p-nh4",
      "kind": "written",
      "marks": 2,
      "level": "difficult",
      "question": "Explain the hybridisation and shape of the ammonium ion, $\\ce{NH4+}$, and why all four N–H bonds are equal.",
      "modelAnswer": "Nitrogen is sp³-hybridised; three hybrids form bonds with hydrogens and the fourth, holding nitrogen's lone pair, forms a coordinate bond with $\\ce{H+}$.\nOnce formed, all four bonds are identical (the charge is spread over the ion), so $\\ce{NH4+}$ is a regular tetrahedron with angles of 109.5°."
    },
    {
      "id": "hybridisation.p-case-c2",
      "kind": "case",
      "marks": 4,
      "level": "difficult",
      "passage": "The carbons in ethane, ethene and ethyne are sp³, sp² and sp hybridised. The more s character a hybrid has (25%, 33% or 50%), the closer its electrons are held to the nucleus.",
      "parts": [
        {
          "kind": "mcq",
          "id": "hybridisation.p-case-c2-1",
          "question": "The order of C–C bond length is",
          "options": [
            {
              "text": "ethene > ethane > ethyne",
              "feedback": "Ethane's single bond is longest."
            },
            {
              "text": "ethane > ethene > ethyne",
              "correct": true,
              "feedback": "154, 134 and 120 pm."
            },
            {
              "text": "ethyne > ethene > ethane",
              "feedback": "Triple bonds are shortest."
            },
            {
              "text": "all equal",
              "feedback": "They differ."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "hybridisation.p-case-c2-2",
          "question": "The s character of an sp hybrid orbital is",
          "options": [
            {
              "text": "50%",
              "correct": true,
              "feedback": "One s in two hybrids."
            },
            {
              "text": "25%",
              "feedback": "That's sp³."
            },
            {
              "text": "33%",
              "feedback": "That's sp²."
            },
            {
              "text": "100%",
              "feedback": "It's half s."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "hybridisation.p-case-c2-3",
          "question": "The most acidic hydrogen is found in",
          "options": [
            {
              "text": "ethane",
              "feedback": "sp³ carbon is least electronegative."
            },
            {
              "text": "ethyne",
              "correct": true,
              "feedback": "The sp carbon holds the C–H electrons most tightly."
            },
            {
              "text": "ethene",
              "feedback": "sp² is in between."
            },
            {
              "text": "all equally",
              "feedback": "s character changes acidity."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "hybridisation.p-case-c2-4",
          "question": "The H–C–H angle in ethene is about",
          "options": [
            {
              "text": "180°",
              "feedback": "That's sp."
            },
            {
              "text": "120°",
              "correct": true,
              "feedback": "Trigonal planar sp²."
            },
            {
              "text": "90°",
              "feedback": "sp² gives 120°."
            },
            {
              "text": "109.5°",
              "feedback": "That's sp³."
            }
          ]
        }
      ]
    },
    {
      "id": "hybridisation.p-ethene-full",
      "kind": "written",
      "marks": 5,
      "level": "difficult",
      "question": "Explain the bonding in ethene ($\\ce{C2H4}$): (a) the hybridisation of carbon, (b) how the σ framework forms, (c) how the π bond forms, (d) the shape and bond angles, (e) why there is no rotation about the C=C bond.",
      "modelAnswer": "(a) Each carbon atom is sp²-hybridised: one 2s and two 2p orbitals mix to give three hybrids, leaving one 2p orbital unhybridised.\n(b) Each carbon uses two sp² hybrids to form σ bonds with hydrogen and the third to form a σ bond with the other carbon, by head-on overlap.\n(c) The unhybridised 2p orbitals on the two carbons, parallel to each other, overlap sideways to form a π bond above and below the plane.\n(d) All six atoms lie in one plane, with bond angles of about 120°, and the C=C bond (134 pm) is shorter than a C–C single bond.\n(e) Twisting one carbon would turn its p orbital out of line with the other, destroying the π overlap, so rotation is restricted."
    },
  ],
  // practice-bank:end
};
