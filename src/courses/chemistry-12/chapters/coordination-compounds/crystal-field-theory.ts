import type { Topic } from "../../schema";
import { ar } from "../shared";

export const crystalFieldTheory: Topic = {
  id: "crystal-field-theory",
  title: "Crystal field theory",
  summary: "Ligands crowd round a metal ion and push on its d electrons. The d orbitals pointing at them rise in energy; the rest drop.",
  minutes: 16,
  screens: [
    {
      type: "hook",
      messages: [
        "Six ligands approach a metal ion along the $x$, $y$ and $z$ axes. Two of its d orbitals, $d_{x^2-y^2}$ and $d_{z^2}$, point straight along those axes. The other three, $d_{xy}$, $d_{yz}$ and $d_{xz}$, point between them.",
      ],
      question: {
        kind: "mcq",
        id: "crystal-field-theory.which-up",
        question: "Electrons in which orbitals feel more repulsion from the ligands?",
        options: [
          {
            text: "$d_{x^2-y^2}$ and $d_{z^2}$, which point at the ligands",
            correct: true,
            feedback: "Yes. They are raised in energy; the three that point between the axes are lowered. The five d orbitals no longer have the same energy.",
          },
          { text: "$d_{xy}$, $d_{yz}$ and $d_{xz}$", feedback: "Those point between the axes, away from the ligands, so they feel less repulsion." },
          { text: "All five equally", feedback: "That would need a spherical field. Six ligands on the axes push hardest on the orbitals pointing along the axes." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "**Crystal field theory (CFT)** treats the metal–ligand bond as purely electrostatic: anionic ligands are point charges, neutral ones (H₂O, NH₃) are point dipoles with their negative end towards the metal.",
        "In a free ion the five d orbitals have the same energy (they're **degenerate**). A spherical field would keep them so. Ligands in a definite geometry lift that degeneracy: **crystal field splitting**.",
      ],
    },
    {
      type: "name-it",
      term: "Octahedral splitting",
      statement:
        "In an octahedral field the d orbitals split into a lower set of three, **t₂g** ($d_{xy}$, $d_{yz}$, $d_{xz}$), lowered by $\\tfrac{2}{5}\\Delta_o$, and an upper set of two, **e_g** ($d_{x^2-y^2}$, $d_{z^2}$), raised by $\\tfrac{3}{5}\\Delta_o$. The gap is the crystal field splitting energy $\\Delta_o$.",
    },
    {
      type: "chat",
      messages: [
        "The size of $\\Delta_o$ depends on the ligand (and the charge on the metal ion). Ranking ligands by the splitting they cause gives the **spectrochemical series**, found from how complexes absorb light:",
        "I⁻ < Br⁻ < SCN⁻ < Cl⁻ < S²⁻ < F⁻ < OH⁻ < C₂O₄²⁻ < H₂O < NCS⁻ < EDTA⁴⁻ < NH₃ < en < CN⁻ < CO",
      ],
    },
    {
      type: "predict",
      messages: [
        "d¹ to d³: electrons go singly into t₂g. Now a d⁴ ion: the fourth electron can pair in t₂g (costing the **pairing energy** P) or go up to e_g (costing $\\Delta_o$).",
      ],
      question: {
        kind: "mcq",
        id: "crystal-field-theory.d4",
        question: "With a strong-field ligand such as CN⁻ ($\\Delta_o > P$), where does the fourth electron go?",
        options: [
          {
            text: "It pairs in t₂g: $t_{2g}^4 e_g^0$, low spin",
            correct: true,
            feedback: "Yes. Pairing is cheaper than jumping the big gap. With a weak-field ligand ($\\Delta_o < P$) it would go to e_g instead: $t_{2g}^3 e_g^1$, high spin.",
          },
          { text: "Into e_g: $t_{2g}^3 e_g^1$", feedback: "That happens when $\\Delta_o < P$ (weak field). A strong field makes the gap too costly." },
          { text: "It can't be placed: t₂g holds only three", feedback: "Each orbital holds two; t₂g can take six electrons." },
        ],
      },
    },
    {
      type: "name-it",
      term: "Weak and strong field ligands",
      statement:
        "If $\\Delta_o < P$: electrons enter e_g before pairing; **weak field** ligands, **high spin** complexes. If $\\Delta_o > P$: electrons pair in t₂g first; **strong field** ligands, **low spin** complexes. For d⁴ to d⁷ the choice matters; for d¹–d³ and d⁸–d¹⁰ there is only one arrangement.",
    },
    {
      type: "visual",
      visual: "cf-splitting",
      caption: "Change the number of d electrons and the field strength. Watch where pairing starts, and compare tetrahedral splitting.",
    },
    {
      type: "chat",
      messages: [
        "In a **tetrahedral** field the splitting is **inverted** (two lower **e**, three upper **t₂**) and smaller: $\\Delta_t = \\tfrac{4}{9}\\Delta_o$ for the same metal, ligands and distances. It's too small to force pairing, so low-spin tetrahedral complexes are rare. (No 'g' subscript: a tetrahedron has no centre of symmetry.)",
      ],
    },
    {
      type: "trap",
      messages: ["Co³⁺ is d⁶. It forms $\\ce{[Co(NH3)6]^3+}$ and $\\ce{[CoF6]^3-}$."],
      question: {
        kind: "mcq",
        id: "crystal-field-theory.co",
        question: "How many unpaired electrons does each have?",
        options: [
          { text: "0 in the ammine complex, 4 in the fluoride complex", correct: true, feedback: "Yes. NH₃ (strong): $t_{2g}^6 e_g^0$. F⁻ (weak): $t_{2g}^4 e_g^2$, with four unpaired." },
          { text: "4 in both: Co³⁺ always has 4", feedback: "The ligand decides. NH₃ is far enough up the series to pair all six." },
          { text: "0 in both: d⁶ fills t₂g exactly", feedback: "That's only for a strong field. F⁻ is weak, so electrons spread into e_g first." },
        ],
      },
    },
    {
      type: "worked",
      problem: "Use CFT to explain why $\\ce{[Mn(H2O)6]^2+}$ has five unpaired electrons but $\\ce{[Mn(CN)6]^4-}$ has only one.",
      steps: [
        "Mn²⁺ is 3d⁵.",
        "H₂O is a weak-field ligand: $\\Delta_o < P$, so electrons enter e_g before pairing: $t_{2g}^3 e_g^2$, 5 unpaired (high spin).",
        "CN⁻ is a strong-field ligand: $\\Delta_o > P$, so all five go into t₂g: $t_{2g}^5 e_g^0$, which leaves 1 unpaired (low spin).",
      ],
      answer: "Weak-field H₂O gives $t_{2g}^3 e_g^2$ (5 unpaired); strong-field CN⁻ gives $t_{2g}^5$ (1 unpaired).",
    },
    {
      type: "explain-it",
      id: "crystal-field-theory.explain-split",
      prompt: "Explain why the d orbitals split into t₂g and e_g sets in an octahedral complex.",
      modelAnswer:
        "In an octahedral complex six ligands approach along the x, y and z axes. Electrons in the d_{x²−y²} and d_{z²} orbitals, which point along the axes towards the ligands, are repelled more, so these two orbitals (e_g) rise in energy by 3/5 Δo. The d_xy, d_yz and d_xz orbitals point between the axes, feel less repulsion, and are lowered by 2/5 Δo (t₂g). So the five degenerate d orbitals split into two sets separated by Δo.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "1-mark",
          kind: "written",
          id: "crystal-field-theory.exam-define",
          question: "What is the spectrochemical series?",
          modelAnswer: "An experimentally found series of ligands arranged in order of increasing crystal field splitting (field strength), e.g. I⁻ < Cl⁻ < F⁻ < H₂O < NH₃ < en < CN⁻ < CO.",
        },
        {
          format: "assertion-reason",
          kind: "mcq",
          id: "crystal-field-theory.exam-ar-tet",
          question:
            "**Assertion (A):** Low spin tetrahedral complexes are rarely observed.\n**Reason (R):** Tetrahedral crystal field splitting is small, about 4/9 of octahedral splitting, so it is usually less than the pairing energy.",
          options: ar(0, [
            "Correct. With $\\Delta_t < P$, electrons spread out rather than pair: high spin.",
            "R is exactly the reason.",
            "R is true: $\\Delta_t = \\tfrac{4}{9}\\Delta_o$.",
            "A is true.",
          ]),
        },
        {
          format: "short-answer",
          kind: "written",
          id: "crystal-field-theory.exam-d4",
          question: "Write the configurations of a d⁴ ion in an octahedral field when (a) $\\Delta_o < P$ and (b) $\\Delta_o > P$. Which is high spin?",
          modelAnswer: "(a) $\\Delta_o < P$: $t_{2g}^3 e_g^1$, with 4 unpaired electrons: high spin (weak field).\n(b) $\\Delta_o > P$: $t_{2g}^4 e_g^0$, with 2 unpaired electrons: low spin (strong field).",
        },
        {
          format: "challenge",
          kind: "mcq",
          id: "crystal-field-theory.exam-largest",
          question: "For the same metal ion, which ligand gives the largest $\\Delta_o$?",
          options: [
            { text: "CN⁻", correct: true, feedback: "Yes: near the top of the spectrochemical series (only CO is higher)." },
            { text: "F⁻", feedback: "F⁻ is a weak-field ligand, low in the series." },
            { text: "H₂O", feedback: "H₂O is in the middle; CN⁻ is much stronger." },
            { text: "Cl⁻", feedback: "Cl⁻ is near the weak end." },
          ],
        },
      ],
    },
    {
      type: "cheatsheet",
      definitions: [
        { term: "Crystal field splitting", meaning: "Splitting of the degenerate d orbitals of the metal ion into sets of different energy, caused by ligands in a definite geometry." },
        { term: "Δo", meaning: "The energy gap between e_g and t₂g in an octahedral field." },
        { term: "Pairing energy (P)", meaning: "The energy needed to pair two electrons in one orbital." },
        { term: "Spectrochemical series", meaning: "Ligands in order of increasing field strength: I⁻ < Br⁻ < SCN⁻ < Cl⁻ < S²⁻ < F⁻ < OH⁻ < C₂O₄²⁻ < H₂O < NCS⁻ < EDTA⁴⁻ < NH₃ < en < CN⁻ < CO." },
      ],
      formulas: [
        { tex: "E(e_g) = +\\tfrac{3}{5}\\Delta_o,\\quad E(t_{2g}) = -\\tfrac{2}{5}\\Delta_o", note: "Octahedral splitting about the average energy." },
        { tex: "\\Delta_t = \\tfrac{4}{9}\\Delta_o", note: "Tetrahedral splitting (inverted: e below t₂)." },
      ],
      points: [
        "CFT: purely electrostatic; ligands as point charges or dipoles.",
        "Δo < P: weak field, high spin ($t_{2g}^3 e_g^1$ for d⁴). Δo > P: strong field, low spin ($t_{2g}^4 e_g^0$).",
        "d⁴–d⁷ complexes are more stable with strong-field ligands.",
        "Tetrahedral complexes are almost always high spin.",
      ],
      mistakes: ["Don't put e_g below t₂g in an octahedral field.", "Don't pair electrons before filling e_g in a weak field."],
      examTips: ["Draw the splitting diagram, fill electrons, then count unpaired electrons and give μ."],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "crystal-field-theory.p-splitting",
      "kind": "written",
      "marks": 3,
      "level": "easy",
      "question": "What is crystal field splitting? Which d orbitals are raised in energy in an octahedral complex, and why?",
      "modelAnswer": "Crystal field splitting is the splitting of the five degenerate d orbitals of a metal ion into sets of different energy when ligands surround it in a definite geometry.\nIn an octahedral complex the e_g orbitals, d_{x²−y²} and d_{z²}, are raised in energy, while the t₂g orbitals are lowered.\nThe e_g orbitals point along the axes towards the ligands, so their electrons are repelled more by the ligands' negative charges."
    },
    {
      "id": "crystal-field-theory.p-full-cft",
      "kind": "written",
      "marks": 5,
      "level": "easy",
      "question": "Explain crystal field splitting in an octahedral complex. What is the spectrochemical series? Write the configuration of a d⁴ ion with a weak-field and with a strong-field ligand.",
      "modelAnswer": "In an octahedral complex the ligands approach along the axes, so the e_g orbitals (d_{x²−y²}, d_{z²}) that point at them are raised by 3/5 Δo.\nThe t₂g orbitals (d_xy, d_yz, d_xz) point between the axes and are lowered by 2/5 Δo, giving a splitting Δo.\nThe spectrochemical series arranges ligands in order of increasing field strength (splitting), e.g. I⁻ < Cl⁻ < F⁻ < H₂O < NH₃ < en < CN⁻ < CO.\nWith a weak-field ligand (Δo < P), a d⁴ ion is t₂g³ e_g¹ (high spin, 4 unpaired).\nWith a strong-field ligand (Δo > P), a d⁴ ion is t₂g⁴ e_g⁰ (low spin, 2 unpaired)."
    },
    {
      "id": "crystal-field-theory.p-ar-co-oct",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "**Assertion (A):** $\\ce{[Co(NH3)6]^3+}$ is diamagnetic.\n**Reason (R):** $\\ce{[Co(NH3)6]^3+}$ is an octahedral complex.",
      "options": [
        {
          "text": "Both A and R are true, and R is the correct explanation of A.",
          "feedback": "Both are true, but being octahedral doesn't make it diamagnetic ([CoF₆]³⁻ is octahedral and paramagnetic)."
        },
        {
          "text": "Both A and R are true, but R is not the correct explanation of A.",
          "correct": true,
          "feedback": "Correct. Both are true, but R doesn't explain A; the strong-field NH₃ pairing up the d⁶ electrons does."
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
      "id": "crystal-field-theory.p-tetrahedral",
      "kind": "written",
      "marks": 3,
      "level": "average",
      "question": "How does crystal field splitting in a tetrahedral complex differ from that in an octahedral complex? Why are low spin tetrahedral complexes rare?",
      "modelAnswer": "In a tetrahedral field the splitting is inverted: two orbitals (e) are lower and three (t₂) are higher.\nThe splitting is smaller, Δt = (4/9) Δo for the same metal, ligands and distances.\nΔt is usually less than the pairing energy, so electrons occupy the upper level before pairing and low spin configurations are rarely observed."
    },
    {
      "id": "crystal-field-theory.p-case-series",
      "kind": "case",
      "marks": 4,
      "level": "average",
      "passage": "Part of the spectrochemical series: I⁻ < Br⁻ < Cl⁻ < F⁻ < OH⁻ < C₂O₄²⁻ < H₂O < NH₃ < en < CN⁻ < CO. A chemist compares $\\ce{[CoF6]^3-}$, $\\ce{[Co(C2O4)3]^3-}$ and $\\ce{[Co(NH3)6]^3+}$, all octahedral complexes of Co³⁺ (d⁶).",
      "parts": [
        {
          "kind": "mcq",
          "id": "crystal-field-theory.p-case-series-1",
          "question": "Which ligand produces the largest splitting?",
          "options": [
            {
              "text": "I⁻",
              "feedback": "I⁻ is the weakest."
            },
            {
              "text": "H₂O",
              "feedback": "It is in the middle."
            },
            {
              "text": "CO",
              "correct": true,
              "feedback": "It is at the strong end of the series."
            },
            {
              "text": "F⁻",
              "feedback": "F⁻ is weak-field."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "crystal-field-theory.p-case-series-2",
          "question": "$\\ce{[CoF6]^3-}$ has the configuration",
          "options": [
            {
              "text": "t₂g⁶ e_g⁰",
              "feedback": "That's the strong-field (low spin) arrangement."
            },
            {
              "text": "t₂g⁴ e_g²",
              "correct": true,
              "feedback": "Weak field: high spin, 4 unpaired."
            },
            {
              "text": "t₂g⁵ e_g¹",
              "feedback": "Weak field: four in t₂g, two in e_g."
            },
            {
              "text": "t₂g³ e_g³",
              "feedback": "e_g has only two orbitals; electrons pair in t₂g first."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "crystal-field-theory.p-case-series-3",
          "question": "$\\ce{[Co(C2O4)3]^3-}$ is diamagnetic. This means for Co³⁺ with oxalate",
          "options": [
            {
              "text": "Δo = 0",
              "feedback": "There is splitting."
            },
            {
              "text": "Δo > P",
              "correct": true,
              "feedback": "Pairing is favoured."
            },
            {
              "text": "P = 0",
              "feedback": "Pairing always costs energy."
            },
            {
              "text": "Δo < P",
              "feedback": "Then electrons would enter e_g unpaired."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "crystal-field-theory.p-case-series-4",
          "question": "The spectrochemical series is based on",
          "options": [
            {
              "text": "absorption of light by complexes",
              "correct": true,
              "feedback": "It's found experimentally from spectra."
            },
            {
              "text": "ligand size",
              "feedback": "It's measured from how complexes absorb light."
            },
            {
              "text": "the charges on ligands",
              "feedback": "Anionic ligands are actually at the low end."
            },
            {
              "text": "electronegativity",
              "feedback": "It's found from absorption spectra."
            }
          ]
        }
      ]
    },
    {
      "id": "crystal-field-theory.p-d6-strong",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "A d⁶ ion in a strong octahedral field has the configuration",
      "options": [
        {
          "text": "t₂g⁶ e_g⁰",
          "correct": true,
          "feedback": "All six pair in t₂g: low spin, diamagnetic."
        },
        {
          "text": "t₂g³ e_g³",
          "feedback": "e_g has only two orbitals, and the strong field pairs t₂g first."
        },
        {
          "text": "e_g⁴ t₂g²",
          "feedback": "t₂g is the lower set in an octahedral field."
        },
        {
          "text": "t₂g⁴ e_g²",
          "feedback": "That's the weak-field (high spin) arrangement."
        }
      ]
    },
    {
      "id": "crystal-field-theory.p-ar-eg-axes",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "**Assertion (A):** In an octahedral complex, the e_g orbitals are higher in energy than the t₂g orbitals.\n**Reason (R):** The e_g orbitals point between the axes, away from the ligands.",
      "options": [
        {
          "text": "Both A and R are true, and R is the correct explanation of A.",
          "feedback": "R is false: e_g orbitals point along the axes, towards the ligands."
        },
        {
          "text": "Both A and R are true, but R is not the correct explanation of A.",
          "feedback": "R is false."
        },
        {
          "text": "A is true, but R is false.",
          "correct": true,
          "feedback": "Correct. A is true; R is false: e_g are raised because they point at the ligands."
        },
        {
          "text": "A is false, but R is true.",
          "feedback": "A is true."
        }
      ],
      "form": "assertion-reason"
    },
    {
      "id": "crystal-field-theory.p-co-two",
      "kind": "written",
      "marks": 2,
      "level": "difficult",
      "question": "Using crystal field theory, explain why $\\ce{[Co(C2O4)3]^3-}$ is diamagnetic but $\\ce{[CoF6]^3-}$ is paramagnetic.",
      "modelAnswer": "Co³⁺ is d⁶. With oxalate, Δo > P, so all six electrons pair in t₂g (t₂g⁶ e_g⁰) and the complex is diamagnetic.\nWith weak-field F⁻, Δo < P, so the configuration is t₂g⁴ e_g², with four unpaired electrons: paramagnetic."
    },
    {
      "id": "crystal-field-theory.p-case-delta-p",
      "kind": "case",
      "marks": 4,
      "level": "difficult",
      "passage": "For Fe²⁺ (d⁶), the pairing energy P is about 17 600 cm⁻¹. In $\\ce{[Fe(H2O)6]^2+}$, Δo is about 10 400 cm⁻¹; in $\\ce{[Fe(CN)6]^4-}$ it is about 33 000 cm⁻¹.",
      "parts": [
        {
          "kind": "mcq",
          "id": "crystal-field-theory.p-case-delta-p-1",
          "question": "In $\\ce{[Fe(H2O)6]^2+}$, since Δo < P, the configuration is",
          "options": [
            {
              "text": "t₂g⁶ e_g⁰",
              "feedback": "That needs Δo > P."
            },
            {
              "text": "t₂g² e_g⁴",
              "feedback": "e_g holds a maximum of 4, but t₂g fills first."
            },
            {
              "text": "t₂g⁵ e_g¹",
              "feedback": "Fill t₂g³ e_g², then the sixth pairs in t₂g: t₂g⁴ e_g²."
            },
            {
              "text": "t₂g⁴ e_g²",
              "correct": true,
              "feedback": "High spin: electrons spread before pairing."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "crystal-field-theory.p-case-delta-p-2",
          "question": "The number of unpaired electrons in $\\ce{[Fe(H2O)6]^2+}$ is",
          "options": [
            {
              "text": "0",
              "feedback": "That's the cyanide complex."
            },
            {
              "text": "4",
              "correct": true,
              "feedback": "t₂g⁴ e_g²: one pair, four singles."
            },
            {
              "text": "6",
              "feedback": "One pair forms in t₂g."
            },
            {
              "text": "2",
              "feedback": "Count: t₂g has one pair and two singles, e_g two singles."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "crystal-field-theory.p-case-delta-p-3",
          "question": "$\\ce{[Fe(CN)6]^4-}$ is",
          "options": [
            {
              "text": "tetrahedral",
              "feedback": "Six ligands: octahedral."
            },
            {
              "text": "low spin and diamagnetic",
              "correct": true,
              "feedback": "Δo > P: t₂g⁶."
            },
            {
              "text": "low spin with 4 unpaired electrons",
              "feedback": "t₂g⁶ has none unpaired."
            },
            {
              "text": "high spin and paramagnetic",
              "feedback": "Δo (33 000) > P (17 600): low spin."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "crystal-field-theory.p-case-delta-p-4",
          "question": "The difference between the two complexes shows that",
          "options": [
            {
              "text": "CN⁻ is a much stronger-field ligand than H₂O",
              "correct": true,
              "feedback": "It's higher in the spectrochemical series."
            },
            {
              "text": "H₂O is a stronger-field ligand than CN⁻",
              "feedback": "The opposite."
            },
            {
              "text": "the pairing energy depends on the ligand",
              "feedback": "P is a property of the ion; Δo changes with the ligand."
            },
            {
              "text": "iron changes oxidation state",
              "feedback": "Both contain Fe²⁺."
            }
          ]
        }
      ]
    },
    {
      "id": "crystal-field-theory.p-full-co-cft",
      "kind": "written",
      "marks": 5,
      "level": "difficult",
      "question": "Compare $\\ce{[Co(NH3)6]^3+}$ and $\\ce{[CoF6]^3-}$ using crystal field theory: give the d-electron configuration in each, the number of unpaired electrons, the magnetic moment, and say which has the larger Δo and why.",
      "modelAnswer": "Both contain Co³⁺, which is 3d⁶.\nNH₃ is a strong-field ligand (Δo > P), so [Co(NH₃)₆]³⁺ is t₂g⁶ e_g⁰ with no unpaired electrons: μ = 0, diamagnetic.\nF⁻ is a weak-field ligand (Δo < P), so [CoF₆]³⁻ is t₂g⁴ e_g² with four unpaired electrons: μ = √24 ≈ 4.90 BM.\n[Co(NH₃)₆]³⁺ has the larger Δo because NH₃ is higher than F⁻ in the spectrochemical series.\nSo [Co(NH₃)₆]³⁺ absorbs higher-energy (shorter-wavelength) light than [CoF₆]³⁻."
    },
  ],
  // practice-bank:end
};
