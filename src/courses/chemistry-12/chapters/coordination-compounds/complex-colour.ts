import type { Topic } from "../../schema";
import { ar } from "../shared";

export const complexColour: Topic = {
  id: "complex-colour",
  title: "Colour in coordination compounds",
  summary: "Blue copper sulphate crystals turn white when heated. Take away the water ligands and the colour goes with them.",
  minutes: 13,
  screens: [
    {
      type: "hook",
      messages: ["Heat blue copper sulphate crystals, $\\ce{CuSO4.5H2O}$, in a test tube. They turn white. Add a few drops of water and they turn blue again."],
      question: {
        kind: "mcq",
        id: "complex-colour.cuso4",
        question: "Why does losing water take the colour away?",
        options: [
          {
            text: "Without water ligands round Cu²⁺, there's no crystal field splitting, so no d–d absorption of visible light",
            correct: true,
            feedback: "Yes. The colour comes from electrons jumping between split d orbitals. Remove the ligands and there's no splitting to jump across.",
          },
          { text: "Water itself is blue", feedback: "Water is colourless. The colour comes from the copper ion's d electrons, once water ligands split its d orbitals." },
          { text: "Heating destroys the copper", feedback: "The copper is still there: adding water brings the blue straight back." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "A complex looks coloured because it **absorbs** part of the visible spectrum. What reaches your eye is the rest: the **complementary colour** of the light absorbed. If a complex absorbs green, it looks red.",
        "$\\ce{[Ti(H2O)6]^3+}$ is d¹: its one electron sits in t₂g. Absorbing blue-green light (about 498 nm) gives it just the energy $\\Delta_o$ to jump to e_g. So the complex looks **violet**.",
      ],
    },
    {
      type: "name-it",
      term: "d–d transition",
      statement:
        "CFT explains colour by **d–d transitions**: an electron absorbs visible light of energy equal to the splitting (e.g. $\\Delta_o$) and is promoted from a lower d level to a higher one ($t_{2g}^1 e_g^0 \\to t_{2g}^0 e_g^1$). The complex shows the complementary colour. With no ligands, there's no splitting and the substance is colourless.",
    },
    {
      type: "predict",
      messages: ["$\\ce{[Cu(H2O)4]^2+}$ absorbs light of about 600 nm, in the red-orange region."],
      question: {
        kind: "mcq",
        id: "complex-colour.cu-blue",
        question: "What colour does it look?",
        options: [
          { text: "Blue", correct: true, feedback: "Yes. Removing red-orange from white light leaves blue, its complementary colour." },
          { text: "Red", feedback: "Red is what's absorbed. You see the light that's left." },
          { text: "Colourless", feedback: "It absorbs in the visible range, so it is coloured." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "Change the ligands and $\\Delta_o$ changes, so the colour changes. Adding en step by step to green $\\ce{[Ni(H2O)6]^2+}$ gives pale blue $\\ce{[Ni(H2O)4(en)]^2+}$, then blue-purple $\\ce{[Ni(H2O)2(en)2]^2+}$, then violet $\\ce{[Ni(en)3]^2+}$.",
        "Gemstones use the same physics. **Ruby** is Al₂O₃ with 0.5–1% Cr³⁺ ions in octahedral sites; d–d transitions give the red. In **emerald**, Cr³⁺ sits in octahedral sites in beryl ($\\ce{Be3Al2Si6O18}$); its absorption bands shift to longer wavelength, so emerald transmits green.",
      ],
    },
    {
      type: "trap",
      messages: ["$\\ce{[Co(CN)6]^3-}$ absorbs at about 310 nm, in the ultraviolet."],
      question: {
        kind: "mcq",
        id: "complex-colour.ultraviolet",
        question: "Compared with complexes that absorb in the visible region, what does this say about its $\\Delta_o$?",
        options: [
          {
            text: "It is larger: 310 nm light has more energy than visible light",
            correct: true,
            feedback: "Yes. Shorter wavelength means higher energy, so CN⁻ (a strong-field ligand) splits the d orbitals widely. The complex looks only pale yellow.",
          },
          { text: "It is smaller, because UV is invisible", feedback: "UV photons carry more energy than visible ones. A bigger gap needs them." },
          { text: "It is zero, since it isn't strongly coloured", feedback: "There is splitting; it's just so large that the absorption is mostly outside the visible range." },
        ],
      },
    },
    {
      type: "name-it",
      term: "Limitations of crystal field theory",
      statement:
        "CFT explains the formation, structures, colour and magnetic properties of complexes well, but: (i) treating ligands as point charges predicts that anionic ligands should split most, yet they are at the **low** end of the spectrochemical series; (ii) it ignores the **covalent character** of the metal–ligand bond. Ligand field theory and molecular orbital theory deal with these.",
    },
    {
      type: "worked",
      problem: "$\\ce{[Ti(H2O)6]^3+}$ absorbs most strongly at 498 nm. Estimate $\\Delta_o$ in kJ mol⁻¹. ($h = 6.626 \\times 10^{-34}$ J s, $c = 3.0 \\times 10^8$ m s⁻¹, $N_A = 6.022 \\times 10^{23}$ mol⁻¹)",
      steps: [
        "Energy of one photon: $E = \\frac{hc}{\\lambda} = \\frac{6.626 \\times 10^{-34} \\times 3.0 \\times 10^8}{498 \\times 10^{-9}}$ $\\approx 3.99 \\times 10^{-19}$ J.",
        "Per mole: $3.99 \\times 10^{-19} \\times 6.022 \\times 10^{23}$ $\\approx 2.40 \\times 10^5$ J mol⁻¹.",
      ],
      answer: "$\\Delta_o \\approx 240$ kJ mol⁻¹.",
    },
    {
      type: "explain-it",
      id: "complex-colour.explain-ti",
      prompt: "Explain, using crystal field theory, why [Ti(H₂O)₆]³⁺ is violet and why it becomes colourless when its water is removed by heating.",
      modelAnswer:
        "Ti³⁺ is 3d¹. In the octahedral field of six water ligands the d orbitals split into t₂g and e_g, and the single electron sits in t₂g. It absorbs blue-green light whose energy equals Δo and is promoted to e_g (a d–d transition), so the complex shows the complementary colour, violet. When the water is removed there are no ligands to split the d orbitals, so no d–d transition occurs in the visible range and the substance is colourless.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "1-mark",
          kind: "written",
          id: "complex-colour.exam-anhydrous",
          question: "Why is anhydrous copper sulphate white while the pentahydrate is blue?",
          modelAnswer: "Without water ligands there is no crystal field splitting, so no d–d transition and no colour; water ligands split the d orbitals, allowing absorption of visible (red-orange) light, so it looks blue.",
        },
        {
          format: "assertion-reason",
          kind: "mcq",
          id: "complex-colour.exam-ar-anionic",
          question:
            "**Assertion (A):** Anionic ligands such as I⁻ and Br⁻ produce the largest crystal field splitting.\n**Reason (R):** Crystal field theory does not take into account the covalent character of metal–ligand bonds.",
          options: ar(3, [
            "A is false: anionic ligands are at the low end of the spectrochemical series.",
            "A is false.",
            "A is false.",
            "Correct. A is false (halide ions give small splitting), but R is true: it's one of CFT's limitations.",
          ]),
        },
        {
          format: "short-answer",
          kind: "written",
          id: "complex-colour.exam-limits",
          question: "State two limitations of crystal field theory.",
          modelAnswer:
            "It treats ligands as point charges, so it predicts anionic ligands should cause the greatest splitting, but they are actually at the low end of the spectrochemical series.\nIt does not take into account the covalent character of the bond between the ligand and the central atom.",
        },
        {
          format: "challenge",
          kind: "mcq",
          id: "complex-colour.exam-ni",
          question: "Adding en to green $\\ce{[Ni(H2O)6]^2+}$ until $\\ce{[Ni(en)3]^2+}$ forms changes the colour to violet. This shows that en:",
          options: [
            { text: "produces a larger $\\Delta_o$ than water", correct: true, feedback: "Yes. en is higher in the spectrochemical series, so absorption shifts to higher energy (shorter wavelength) and the colour changes." },
            { text: "produces a smaller $\\Delta_o$ than water", feedback: "en is a stronger-field ligand than H₂O." },
            { text: "removes the d electrons from nickel", feedback: "Nickel stays Ni²⁺ (d⁸). Only the splitting changes." },
            { text: "makes the complex diamagnetic", feedback: "Octahedral Ni²⁺ (d⁸) has two unpaired electrons either way." },
          ],
        },
      ],
    },
    {
      type: "cheatsheet",
      definitions: [
        { term: "d–d transition", meaning: "Promotion of a d electron from a lower to a higher split d level by absorbing visible light of energy equal to the splitting." },
        { term: "Complementary colour", meaning: "The colour seen when one part of the visible spectrum is absorbed from white light." },
      ],
      formulas: [{ tex: "\\Delta = \\frac{hc}{\\lambda}\\ (\\times N_A \\text{ per mole})", note: "Splitting from the wavelength absorbed." }],
      points: [
        "[Ti(H₂O)₆]³⁺ absorbs blue-green (498 nm), looks violet. [Cu(H₂O)₄]²⁺ absorbs ~600 nm (red), looks blue. [Co(CN)₆]³⁻ absorbs in UV (310 nm), pale yellow.",
        "No ligands, no splitting, no colour: anhydrous CuSO₄ white; dehydrated [Ti(H₂O)₆]Cl₃ colourless.",
        "Ni²⁺ + en: green → pale blue → blue-purple → violet.",
        "Ruby: Cr³⁺ in Al₂O₃; emerald: Cr³⁺ in beryl (Be₃Al₂Si₆O₁₈).",
        "CFT limitations: anionic ligands at the low end of the series; ignores covalent bonding.",
      ],
      mistakes: ["Don't give the absorbed colour as the colour seen.", "Don't say water itself colours the complex."],
      examTips: ["Mention t₂g → e_g, the energy Δo, and the complementary colour."],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "complex-colour.p-ar-anhydrous",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "**Assertion (A):** Anhydrous copper sulphate is blue.\n**Reason (R):** In the absence of ligands, crystal field splitting does not occur.",
      "options": [
        {
          "text": "Both A and R are true, and R is the correct explanation of A.",
          "feedback": "A is false: anhydrous CuSO₄ is white."
        },
        {
          "text": "Both A and R are true, but R is not the correct explanation of A.",
          "feedback": "A is false."
        },
        {
          "text": "A is true, but R is false.",
          "feedback": "A is false; R is true."
        },
        {
          "text": "A is false, but R is true.",
          "correct": true,
          "feedback": "Correct. A is false (it's white; the pentahydrate is blue), but R is true."
        }
      ],
      "form": "assertion-reason"
    },
    {
      "id": "complex-colour.p-case-gems",
      "kind": "case",
      "marks": 4,
      "level": "easy",
      "passage": "Ruby is aluminium oxide containing a small amount of Cr³⁺ ions in octahedral sites; in emerald, Cr³⁺ ions sit in octahedral sites in the mineral beryl. Both colours come from electrons jumping between split d orbitals of Cr³⁺ when visible light is absorbed.",
      "parts": [
        {
          "kind": "mcq",
          "id": "complex-colour.p-case-gems-1",
          "question": "The electron jumps described are called",
          "options": [
            {
              "text": "s–p transitions",
              "feedback": "The colour comes from the d orbitals."
            },
            {
              "text": "nuclear transitions",
              "feedback": "The nucleus isn't involved."
            },
            {
              "text": "ionisations",
              "feedback": "The electron stays on the ion."
            },
            {
              "text": "d–d transitions",
              "correct": true,
              "feedback": "Between split d levels."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "complex-colour.p-case-gems-2",
          "question": "Cr³⁺ has the configuration",
          "options": [
            {
              "text": "3d⁵",
              "feedback": "That's Cr⁺."
            },
            {
              "text": "3d⁶",
              "feedback": "That's Cr³⁺ plus three electrons too many."
            },
            {
              "text": "3d³",
              "correct": true,
              "feedback": "Cr is 3d⁵4s¹; removing three electrons leaves 3d³."
            },
            {
              "text": "3d⁰",
              "feedback": "That would be Cr⁶⁺."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "complex-colour.p-case-gems-3",
          "question": "A gem looks green because it",
          "options": [
            {
              "text": "emits green light in the dark",
              "feedback": "The colour is from absorption of white light."
            },
            {
              "text": "absorbs green light",
              "feedback": "Then green would be missing from what we see."
            },
            {
              "text": "absorbs other colours and transmits green",
              "correct": true,
              "feedback": "We see the light that isn't absorbed."
            },
            {
              "text": "contains green ligands",
              "feedback": "Ligands aren't coloured themselves."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "complex-colour.p-case-gems-4",
          "question": "In the absence of ligands, the d orbitals of Cr³⁺ would be",
          "options": [
            {
              "text": "split more",
              "feedback": "Splitting is caused by ligands."
            },
            {
              "text": "empty",
              "feedback": "Cr³⁺ still has three d electrons."
            },
            {
              "text": "degenerate, so no d–d colour",
              "correct": true,
              "feedback": "No splitting, no d–d transition."
            },
            {
              "text": "filled",
              "feedback": "Cr³⁺ has only three d electrons."
            }
          ]
        }
      ]
    },
    {
      "id": "complex-colour.p-ti4",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "Why is $\\ce{[Ti(H2O)6]^3+}$ coloured while $\\ce{TiCl4}$ (Ti⁴⁺) is colourless?",
      "modelAnswer": "Ti³⁺ is 3d¹, so its one d electron can absorb visible light and jump from t₂g to e_g (a d–d transition), making the complex violet.\nTi⁴⁺ is 3d⁰: with no d electrons, no d–d transition is possible, so it is colourless."
    },
    {
      "id": "complex-colour.p-full-colour",
      "kind": "written",
      "marks": 5,
      "level": "average",
      "question": "Explain the colour of coordination compounds using crystal field theory, with $\\ce{[Ti(H2O)6]^3+}$ as an example. Why is anhydrous CuSO₄ white? How does the colour of a nickel(II) complex change as water ligands are replaced by en?",
      "modelAnswer": "A complex is coloured when an electron in a lower d level absorbs visible light of energy equal to the splitting and moves to a higher level (a d–d transition); we see the complementary colour.\nIn [Ti(H₂O)₆]³⁺ (3d¹) the electron in t₂g absorbs blue-green light (about 498 nm) and is promoted to e_g, so the complex appears violet.\nIn anhydrous CuSO₄ there are no water ligands, so the d orbitals are not split and no d–d transition occurs: it is white.\nReplacing water by en, which is higher in the spectrochemical series, increases Δo and shifts the light absorbed.\nSo green [Ni(H₂O)₆]²⁺ becomes pale blue, then blue-purple, and finally violet [Ni(en)₃]²⁺."
    },
    {
      "id": "complex-colour.p-highest-energy",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "These cobalt(III) complexes absorb at the wavelengths shown. Which has the largest crystal field splitting?",
      "options": [
        {
          "text": "$\\ce{[Co(NH3)6]^3+}$, 475 nm",
          "feedback": "Longer wavelength than 310 nm, so less energy."
        },
        {
          "text": "$\\ce{[Co(CN)6]^3-}$, 310 nm",
          "correct": true,
          "feedback": "Shortest wavelength, highest-energy light absorbed."
        },
        {
          "text": "$\\ce{[CoCl(NH3)5]^2+}$, 535 nm",
          "feedback": "Longest wavelength here: the smallest splitting."
        },
        {
          "text": "$\\ce{[Co(NH3)5(H2O)]^3+}$, 500 nm",
          "feedback": "Lower energy than 310 nm light."
        }
      ]
    },
    {
      "id": "complex-colour.p-delta-600",
      "kind": "written",
      "marks": 2,
      "level": "difficult",
      "question": "$\\ce{[Cu(H2O)4]^2+}$ absorbs light of wavelength 600 nm. Calculate the corresponding energy per mole. ($h = 6.626 \\times 10^{-34}$ J s, $c = 3.0 \\times 10^8$ m s⁻¹, $N_A = 6.022 \\times 10^{23}$ mol⁻¹)",
      "modelAnswer": "Energy of one photon: E = hc/λ = (6.626 × 10⁻³⁴ × 3.0 × 10⁸)/(600 × 10⁻⁹) ≈ 3.31 × 10⁻¹⁹ J.\nPer mole: 3.31 × 10⁻¹⁹ × 6.022 × 10²³ ≈ 2.0 × 10⁵ J mol⁻¹, about 200 kJ mol⁻¹."
    },
    {
      "id": "complex-colour.p-case-ti",
      "kind": "case",
      "marks": 4,
      "level": "difficult",
      "passage": "$\\ce{[Ti(H2O)6]^3+}$ absorbs most strongly at 498 nm, in the blue-green region. When $\\ce{[Ti(H2O)6]Cl3}$ is heated to remove its water, it becomes colourless. ($h = 6.626 \\times 10^{-34}$ J s, $c = 3.0 \\times 10^8$ m s⁻¹, $N_A = 6.022 \\times 10^{23}$ mol⁻¹)",
      "parts": [
        {
          "kind": "mcq",
          "id": "complex-colour.p-case-ti-1",
          "question": "The colour of $\\ce{[Ti(H2O)6]^3+}$ is",
          "options": [
            {
              "text": "yellow",
              "feedback": "The complementary colour of blue-green is violet."
            },
            {
              "text": "violet",
              "correct": true,
              "feedback": "Complementary to blue-green."
            },
            {
              "text": "blue-green",
              "feedback": "That's the colour absorbed."
            },
            {
              "text": "colourless",
              "feedback": "It absorbs visible light."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "complex-colour.p-case-ti-2",
          "question": "The transition responsible is",
          "options": [
            {
              "text": "t₂g¹ e_g⁰ → t₂g⁰ e_g¹",
              "correct": true,
              "feedback": "The single d electron moves up."
            },
            {
              "text": "3d → 4s",
              "feedback": "It's a d–d transition."
            },
            {
              "text": "e_g¹ → t₂g¹",
              "feedback": "Absorption moves the electron up, from t₂g to e_g."
            },
            {
              "text": "4s → 3d",
              "feedback": "Ti³⁺ has no 4s electron."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "complex-colour.p-case-ti-3",
          "question": "Δo for this complex is about",
          "options": [
            {
              "text": "4.0 × 10⁻¹⁹ kJ mol⁻¹",
              "feedback": "That's per ion, in J; multiply by N_A."
            },
            {
              "text": "24 kJ mol⁻¹",
              "feedback": "Check the powers of ten."
            },
            {
              "text": "240 kJ mol⁻¹",
              "correct": true,
              "feedback": "hc/λ × N_A ≈ 2.40 × 10⁵ J mol⁻¹."
            },
            {
              "text": "2400 kJ mol⁻¹",
              "feedback": "Check the powers of ten."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "complex-colour.p-case-ti-4",
          "question": "The dehydrated compound is colourless because",
          "options": [
            {
              "text": "without the ligands there is no splitting to absorb across",
              "correct": true,
              "feedback": "No ligands, no d–d transition."
            },
            {
              "text": "titanium loses its d electron",
              "feedback": "Ti³⁺ keeps its one d electron."
            },
            {
              "text": "chloride is colourless",
              "feedback": "The colour came from the d–d transition, which needs ligands."
            },
            {
              "text": "the water was blue",
              "feedback": "Water is colourless."
            }
          ]
        }
      ]
    },
  ],
  // practice-bank:end
};
