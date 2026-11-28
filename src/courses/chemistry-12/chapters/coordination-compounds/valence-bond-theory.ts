import type { Topic } from "../../schema";
import { ar } from "../shared";

export const valenceBondTheory: Topic = {
  id: "valence-bond-theory",
  title: "Valence bond theory",
  summary: "The metal ion mixes empty orbitals into hybrids pointing at the ligands. Which orbitals it uses decides shape and magnetism.",
  minutes: 15,
  screens: [
    {
      type: "hook",
      messages: [
        "$\\ce{[Ni(CN)4]^2-}$ and $\\ce{[NiCl4]^2-}$ both contain Ni²⁺ with four ligands. One is square planar and repelled by a magnet (no unpaired electrons). The other is tetrahedral and attracted by a magnet.",
      ],
      question: {
        kind: "mcq",
        id: "valence-bond-theory.two-nickels",
        question: "What could make the same Ni²⁺ ion behave so differently?",
        options: [
          {
            text: "The ligands decide which of nickel's orbitals are used for bonding, and whether its d electrons pair up",
            correct: true,
            feedback: "Yes. With CN⁻, nickel's d electrons pair up to free a 3d orbital (dsp², square planar, diamagnetic). With Cl⁻, they don't (sp³, tetrahedral, two unpaired electrons).",
          },
          { text: "Nickel has a different oxidation state in each", feedback: "It's Ni(II) in both: x + 4(−1) = −2." },
          { text: "Chloride ions are magnetic", feedback: "Cl⁻ has all its electrons paired. The difference is in nickel's d electrons." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "Werner described the shapes but couldn't explain why only some elements form complexes, why the bonds have directions, or why complexes are coloured and magnetic. Bonding theories try to.",
        "In **valence bond theory (VBT)**, the metal ion mixes some of its empty orbitals, $(n-1)d$, $ns$, $np$ or $ns$, $np$, $nd$, into **hybrid orbitals** of a definite shape. Each ligand donates an electron pair into one hybrid orbital.",
      ],
    },
    {
      type: "name-it",
      term: "Hybridisation and shape",
      statement:
        "CN 4: **sp³** → tetrahedral; **dsp²** → square planar. CN 5: **sp³d** → trigonal bipyramidal. CN 6: **d²sp³** (inner d orbitals, $(n-1)d$) or **sp³d²** (outer d orbitals, $nd$) → octahedral.",
    },
    {
      type: "chat",
      messages: [
        "Take $\\ce{[Co(NH3)6]^3+}$. Co³⁺ is 3d⁶. To use two 3d orbitals in d²sp³ hybrids, its six d electrons pair up into three 3d orbitals. Six NH₃ pairs fill the six hybrids.",
        "No unpaired electrons: it's **diamagnetic**. Because the inner 3d orbitals are used, it's an **inner orbital** (low spin, spin paired) complex.",
        "$\\ce{[CoF6]^3-}$ also contains Co³⁺, but its four unpaired 3d electrons stay unpaired, so it uses the outer 4d orbitals: sp³d². It's an **outer orbital** (high spin, spin free) complex, paramagnetic with 4 unpaired electrons.",
      ],
    },
    {
      type: "predict",
      question: {
        kind: "mcq",
        id: "valence-bond-theory.ni-co4",
        question: "$\\ce{[Ni(CO)4]}$ is tetrahedral like $\\ce{[NiCl4]^2-}$. Is it paramagnetic too?",
        options: [
          {
            text: "No: nickel is Ni(0) here, and its ten valence electrons all pair up in 3d",
            correct: true,
            feedback: "Yes. Ni(0) is 3d⁸4s²; with CO the electrons pair into the five 3d orbitals, leaving 4s and 4p for sp³ hybrids. Diamagnetic.",
          },
          { text: "Yes: all tetrahedral nickel complexes have 2 unpaired electrons", feedback: "That's true for Ni²⁺ (3d⁸) in [NiCl₄]²⁻. In [Ni(CO)₄] nickel is Ni(0), and all its electrons pair up." },
          { text: "Yes: CO has unpaired electrons", feedback: "CO has none. Nickel's electrons are all paired here." },
        ],
      },
    },
    {
      type: "trap",
      messages: ["$\\ce{[Ni(NH3)6]^2+}$: Ni²⁺ is 3d⁸, with two unpaired electrons, whatever the ligand."],
      question: {
        kind: "mcq",
        id: "valence-bond-theory.ni-nh3",
        question: "Is it an inner or an outer orbital complex?",
        options: [
          {
            text: "Outer orbital (sp³d²): eight 3d electrons can't free two 3d orbitals",
            correct: true,
            feedback: "Yes. Even fully paired, 8 electrons fill four 3d orbitals, leaving only one empty, but d²sp³ needs two. So 4s, 4p and 4d are used: sp³d², with 2 unpaired electrons.",
          },
          { text: "Inner orbital (d²sp³), since NH₃ is a fairly strong ligand", feedback: "Pairing can free at most one 3d orbital for a d⁸ ion; d²sp³ needs two. It must use outer 4d orbitals." },
          { text: "Neither: Ni²⁺ forms only square planar complexes", feedback: "Six ammonia ligands make an octahedral complex here." },
        ],
      },
    },
    {
      type: "worked",
      problem: "Use VBT to find the hybridisation, shape and magnetic behaviour of $\\ce{[Fe(CN)6]^3-}$ (strong-field CN⁻).",
      steps: [
        "Oxidation state: x − 6 = −3, so Fe³⁺, which is 3d⁵.",
        "CN⁻ forces pairing: the five 3d electrons squeeze into three 3d orbitals (2, 2, 1), leaving two 3d orbitals empty.",
        "Two 3d + one 4s + three 4p → d²sp³ hybrids, filled by six CN⁻ pairs: an inner orbital octahedral complex.",
        "One electron remains unpaired: paramagnetic (weakly).",
      ],
      answer: "d²sp³, octahedral, inner orbital (low spin), 1 unpaired electron.",
    },
    {
      type: "explain-it",
      id: "valence-bond-theory.explain-inner-outer",
      prompt: "Explain why [Co(NH₃)₆]³⁺ is an inner orbital complex while [Ni(NH₃)₆]²⁺ is an outer orbital complex.",
      modelAnswer:
        "In [Co(NH₃)₆]³⁺, Co³⁺ is 3d⁶. Its six d electrons pair up into three 3d orbitals, leaving two 3d orbitals empty, so it uses d²sp³ hybridisation with inner (3d) orbitals and is diamagnetic. In [Ni(NH₃)₆]²⁺, Ni²⁺ is 3d⁸: even with pairing, eight electrons fill four 3d orbitals, so two empty 3d orbitals are not available. It must use the outer 4d orbitals, sp³d² hybridisation, and has two unpaired electrons.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "1-mark",
          kind: "written",
          id: "valence-bond-theory.exam-hyb",
          question: "What is the hybridisation of Ni in square planar $\\ce{[Ni(CN)4]^2-}$?",
          modelAnswer: "dsp² (one 3d, one 4s and two 4p orbitals).",
        },
        {
          format: "assertion-reason",
          kind: "mcq",
          id: "valence-bond-theory.exam-ar-cof6",
          question:
            "**Assertion (A):** $\\ce{[CoF6]^3-}$ is an outer orbital complex.\n**Reason (R):** In $\\ce{[CoF6]^3-}$, the 3d electrons of Co³⁺ do not pair up, so 4d orbitals are used in sp³d² hybridisation.",
          options: ar(0, [
            "Correct. Unpaired 3d electrons leave no empty 3d orbitals, so the outer 4d orbitals are used.",
            "R is exactly why it's outer orbital.",
            "R is true.",
            "A is true.",
          ]),
        },
        {
          format: "short-answer",
          kind: "written",
          id: "valence-bond-theory.exam-ni",
          question: "Using VBT, explain why $\\ce{[Ni(CN)4]^2-}$ (square planar) is diamagnetic while $\\ce{[NiCl4]^2-}$ (tetrahedral) is paramagnetic.",
          modelAnswer:
            "Ni²⁺ is 3d⁸ with two unpaired electrons.\nIn [Ni(CN)₄]²⁻ the electrons pair up to free one 3d orbital, giving dsp² hybridisation (square planar) and no unpaired electrons, so it is diamagnetic.\nIn [NiCl₄]²⁻ no pairing occurs, sp³ hybrids (4s, 4p) are used (tetrahedral), and the two unpaired electrons make it paramagnetic.",
        },
        {
          format: "challenge",
          kind: "mcq",
          id: "valence-bond-theory.exam-limits",
          question: "Which is NOT a limitation of valence bond theory?",
          options: [
            { text: "It cannot explain the shapes of complexes", correct: true, feedback: "Right: VBT does explain shapes through hybridisation. The others are genuine limitations." },
            { text: "It does not explain the colour of complexes", feedback: "That is a limitation of VBT." },
            { text: "It does not distinguish weak and strong ligands", feedback: "That is a limitation of VBT." },
            { text: "It gives no quantitative interpretation of magnetic data", feedback: "That is a limitation of VBT." },
          ],
        },
      ],
    },
    {
      type: "cheatsheet",
      definitions: [
        { term: "Inner orbital (low spin) complex", meaning: "An octahedral complex using inner (n−1)d orbitals: d²sp³ hybridisation, e.g. [Co(NH₃)₆]³⁺." },
        { term: "Outer orbital (high spin) complex", meaning: "An octahedral complex using outer nd orbitals: sp³d² hybridisation, e.g. [CoF₆]³⁻." },
      ],
      points: [
        "sp³ tetrahedral; dsp² square planar; sp³d trigonal bipyramidal; d²sp³ / sp³d² octahedral.",
        "[Co(NH₃)₆]³⁺: d²sp³, diamagnetic. [CoF₆]³⁻: sp³d², 4 unpaired.",
        "[NiCl₄]²⁻: sp³, 2 unpaired. [Ni(CO)₄]: sp³, diamagnetic. [Ni(CN)₄]²⁻: dsp², diamagnetic. [Ni(NH₃)₆]²⁺: sp³d², 2 unpaired.",
        "[Fe(CN)₆]³⁻ (1 unpaired), [Mn(CN)₆]³⁻ (2 unpaired): inner orbital. [FeF₆]³⁻ (5), [MnCl₆]³⁻ (4): outer orbital.",
        "Limitations: assumptions; no quantitative magnetic data; no colour; no stabilities; can't predict tetrahedral vs square planar exactly; doesn't distinguish weak and strong ligands.",
      ],
      mistakes: ["Don't forget hybrid orbitals are a model, not real orbitals.", "Don't give d²sp³ to a d⁸ ion: it can't free two 3d orbitals."],
      examTips: ["Show the box diagram: metal ion's configuration, then which orbitals are hybridised and filled by ligand pairs."],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "valence-bond-theory.p-full-co",
      "kind": "written",
      "marks": 5,
      "level": "easy",
      "question": "Using valence bond theory, explain the hybridisation, shape and magnetic behaviour of $\\ce{[Co(NH3)6]^3+}$ and $\\ce{[CoF6]^3-}$.",
      "modelAnswer": "In both complexes cobalt is Co³⁺, with the configuration 3d⁶.\nIn [Co(NH₃)₆]³⁺ the six 3d electrons pair up in three 3d orbitals, leaving two 3d orbitals empty for d²sp³ hybridisation.\nSo [Co(NH₃)₆]³⁺ is an octahedral inner orbital (low spin) complex with no unpaired electrons: diamagnetic.\nIn [CoF₆]³⁻ the 3d electrons do not pair, so the outer 4d orbitals are used: sp³d² hybridisation.\nSo [CoF₆]³⁻ is an octahedral outer orbital (high spin) complex with four unpaired electrons: paramagnetic."
    },
    {
      "id": "valence-bond-theory.p-dsp2",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "The hybridisation of nickel in square planar $\\ce{[Ni(CN)4]^2-}$ is",
      "options": [
        {
          "text": "dsp²",
          "correct": true,
          "feedback": "One 3d, one 4s and two 4p orbitals."
        },
        {
          "text": "sp³d²",
          "feedback": "That's for six ligands."
        },
        {
          "text": "d²sp³",
          "feedback": "That's octahedral."
        },
        {
          "text": "sp³",
          "feedback": "sp³ gives a tetrahedral shape."
        }
      ]
    },
    {
      "id": "valence-bond-theory.p-ar-ni-outer",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "**Assertion (A):** $\\ce{[Ni(NH3)6]^2+}$ is an outer orbital complex.\n**Reason (R):** Ni²⁺ (3d⁸) cannot make two 3d orbitals vacant for d²sp³ hybridisation.",
      "options": [
        {
          "text": "Both A and R are true, and R is the correct explanation of A.",
          "correct": true,
          "feedback": "Correct. So it uses 4d orbitals: sp³d²."
        },
        {
          "text": "Both A and R are true, but R is not the correct explanation of A.",
          "feedback": "R is exactly the reason."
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
      "id": "valence-bond-theory.p-mn-two",
      "kind": "written",
      "marks": 3,
      "level": "average",
      "question": "$\\ce{[Mn(CN)6]^3-}$ has two unpaired electrons but $\\ce{[MnCl6]^3-}$ has four. Explain using valence bond theory.",
      "modelAnswer": "Both contain Mn³⁺, which is 3d⁴ with four unpaired electrons.\nIn [Mn(CN)₆]³⁻ the electrons pair into three 3d orbitals, freeing two 3d orbitals: d²sp³ (inner orbital), leaving two unpaired electrons.\nIn [MnCl₆]³⁻ no pairing occurs, so 4d orbitals are used: sp³d² (outer orbital), with four unpaired electrons."
    },
    {
      "id": "valence-bond-theory.p-ar-ni-sp3",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "**Assertion (A):** $\\ce{[Ni(CN)4]^2-}$ is square planar.\n**Reason (R):** Nickel in $\\ce{[Ni(CN)4]^2-}$ uses sp³ hybrid orbitals.",
      "options": [
        {
          "text": "Both A and R are true, and R is the correct explanation of A.",
          "feedback": "R is false: sp³ gives a tetrahedral shape; this complex is dsp²."
        },
        {
          "text": "Both A and R are true, but R is not the correct explanation of A.",
          "feedback": "R is false."
        },
        {
          "text": "A is true, but R is false.",
          "correct": true,
          "feedback": "Correct. A is true; R is false: it is dsp² hybridised."
        },
        {
          "text": "A is false, but R is true.",
          "feedback": "A is true."
        }
      ],
      "form": "assertion-reason"
    },
    {
      "id": "valence-bond-theory.p-cr-nh3",
      "kind": "written",
      "marks": 3,
      "level": "difficult",
      "question": "Predict the hybridisation, shape and magnetic moment of $\\ce{[Cr(NH3)6]^3+}$ using valence bond theory.",
      "modelAnswer": "Cr³⁺ is 3d³, with three unpaired electrons in three 3d orbitals, so two 3d orbitals are already empty.\nThese two 3d orbitals, the 4s and the three 4p orbitals give d²sp³ hybrids, so the complex is octahedral (inner orbital).\nThree unpaired electrons remain, so μ = √15 ≈ 3.87 BM: paramagnetic."
    },
    {
      "id": "valence-bond-theory.p-full-vbt-cft",
      "kind": "written",
      "marks": 5,
      "level": "difficult",
      "question": "Explain the magnetic behaviour of $\\ce{[Fe(CN)6]^3-}$ and $\\ce{[FeF6]^3-}$ using (a) valence bond theory and (b) crystal field theory. (c) State two limitations of valence bond theory.",
      "modelAnswer": "Both complexes contain Fe³⁺, which is 3d⁵.\n(a) VBT: in [Fe(CN)₆]³⁻ the electrons pair into three 3d orbitals and d²sp³ hybrids form (inner orbital), leaving one unpaired electron; in [FeF₆]³⁻ no pairing occurs and sp³d² hybrids form (outer orbital), leaving five unpaired electrons.\n(b) CFT: CN⁻ is strong-field (Δo > P), giving t₂g⁵ with one unpaired electron, while F⁻ is weak-field (Δo < P), giving t₂g³ e_g² with five.\nSo [Fe(CN)₆]³⁻ is weakly paramagnetic (about 1.73 BM) and [FeF₆]³⁻ strongly paramagnetic (about 5.92 BM).\n(c) VBT does not explain the colour of complexes, and it does not distinguish between weak and strong field ligands (nor give a quantitative account of magnetic data)."
    },
  ],
  // practice-bank:end
};
