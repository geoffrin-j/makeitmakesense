import type { Topic } from "../../schema";
import { ar } from "../shared";

export const transitionCatalysts: Topic = {
  id: "transition-catalysts",
  title: "Complexes, catalysts, interstitial compounds and alloys",
  summary: "Iron makes ammonia, vanadium makes sulphuric acid, steel is iron with carbon tucked between its atoms. Four more things transition metals do well.",
  minutes: 16,
  screens: [
    {
      type: "hook",
      messages: ["The Haber process uses finely divided iron; the contact process uses V₂O₅; margarine is made with a nickel catalyst. Almost every big industrial catalyst contains a transition metal."],
      question: {
        kind: "mcq",
        id: "transition-catalysts.why",
        question: "What makes transition metals such good catalysts?",
        options: [
          {
            text: "They can adopt multiple oxidation states and form temporary bonds with reactants on their surfaces",
            correct: true,
            feedback: "Yes. Both help them provide low-energy pathways for reactions.",
          },
          { text: "They are very heavy", feedback: "Mass isn't the reason." },
          { text: "They don't react with anything", feedback: "They do bond with reactants, just temporarily." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "**Complexes.** Transition metals form many complex compounds, in which molecules or ions (ligands) bind to the metal: [Fe(CN)₆]³⁻, [Fe(CN)₆]⁴⁻, [Cu(NH₃)₄]²⁺, [PtCl₄]²⁻. This is because their ions are **small and highly charged**, and they have **vacant d orbitals** of suitable energy to accept lone pairs. (Chapter 5 covers complexes in detail.)",
      ],
    },
    {
      type: "name-it",
      term: "Catalytic properties",
      statement:
        "Transition metals and their compounds are good catalysts because (i) they can adopt **multiple oxidation states** and (ii) they can **form complexes**, and their surfaces can bond with reactant molecules using 3d and 4s electrons, increasing the concentration of reactants at the surface and weakening their bonds, which lowers the activation energy. Examples: V₂O₅ (contact process), Fe (Haber process), Ni (hydrogenation).",
    },
    {
      type: "chat",
      messages: [
        "Changing oxidation states make catalysis possible in solution too. Fe³⁺ catalyses the reaction of iodide with peroxodisulphate: $\\ce{2Fe^3+ + 2I- -> 2Fe^2+ + I2}$, then $\\ce{2Fe^2+ + S2O8^2- -> 2Fe^3+ + 2SO4^2-}$. Iron is regenerated each cycle.",
      ],
    },
    {
      type: "predict",
      messages: ["In the iodide–peroxodisulphate reaction catalysed by iron, Fe³⁺ is reduced and then re-oxidised."],
      question: {
        kind: "mcq",
        id: "transition-catalysts.cycle",
        question: "What does the catalyst rely on here?",
        options: [
          { text: "Switching easily between +2 and +3 oxidation states", correct: true, feedback: "Yes. Variable oxidation states let iron shuttle electrons." },
          { text: "Being a solid surface", feedback: "This catalysis happens in solution." },
          { text: "Being used up", feedback: "A catalyst is regenerated." },
        ],
      },
    },
    {
      type: "name-it",
      term: "Interstitial compounds",
      statement:
        "**Interstitial compounds** form when small atoms such as **H, C or N** are trapped in the spaces (interstices) of a metal's crystal lattice, e.g. TiC, Mn₄N, Fe₃H, VH₀.₅₆, TiH₁.₇. They are usually non-stoichiometric. Compared with the pure metal, they have **higher melting points**, are **very hard** (some borides approach diamond), keep **metallic conductivity**, and are **chemically inert**.",
    },
    {
      type: "chat",
      messages: [
        "**Alloys.** An alloy is a blend of metals. Transition metals readily form alloys with each other because their **atomic radii are similar** (within about 15%), so one atom can take another's place in the lattice.",
        "Alloys are often harder and higher melting than the parent metals. Ferrous alloys contain Cr, V, W, Mo and Mn and are used in many steels and stainless steel. Alloys of transition metals with non-transition metals include **brass** (copper–zinc) and **bronze** (copper–tin).",
      ],
    },
    {
      type: "trap",
      messages: ["A student says: \"Steel is a compound of iron and carbon with a fixed formula, like FeC.\""],
      question: {
        kind: "mcq",
        id: "transition-catalysts.steel",
        question: "What's the better description?",
        options: [
          {
            text: "Small carbon atoms sit in the gaps of the iron lattice: an interstitial, non-stoichiometric material",
            correct: true,
            feedback: "Yes. Its carbon content varies, and it remains metallic but much harder.",
          },
          { text: "It is ionic iron carbide", feedback: "It keeps metallic character, with no fixed ionic formula." },
          { text: "Carbon replaces iron atoms in the lattice", feedback: "Carbon is too small for that; it sits in the gaps." },
        ],
      },
    },
    {
      type: "worked",
      problem: "Explain why each is true: (a) Cu and Zn form brass easily; (b) TiC is much harder than titanium; (c) [Cu(NH₃)₄]²⁺ forms readily.",
      steps: [
        "(a) Cu (128 pm) and Zn (137 pm) have similar atomic radii, so zinc atoms can replace copper atoms in the lattice.",
        "(b) Carbon atoms in the interstices lock the metal atoms in place, so layers can't slip: TiC is very hard and high melting.",
        "(c) Cu²⁺ is a small ion with a high charge and has vacant orbitals to accept lone pairs from NH₃ ligands.",
      ],
      answer: "Similar radii → alloys; filled interstices → hard interstitial compounds; small, highly charged ions with vacant orbitals → complexes.",
    },
    {
      type: "explain-it",
      id: "transition-catalysts.explain",
      prompt: "Give reasons why transition metals (a) act as catalysts, (b) form interstitial compounds, (c) form alloys.",
      modelAnswer:
        "(a) Transition metals and their compounds act as catalysts because they can show multiple oxidation states and form complexes, and their surfaces can form temporary bonds with reactants using 3d and 4s electrons. This increases the concentration of reactants at the surface and weakens their bonds, giving a pathway of lower activation energy; for example, V₂O₅ in the contact process and iron in the Haber process. (b) They form interstitial compounds because small atoms such as H, C and N fit into the spaces in their crystal lattices; these compounds are hard, high melting, conducting and chemically inert. (c) They form alloys because their atomic radii are similar (within about 15%), so atoms of one metal can easily replace those of another in the lattice.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "1-mark",
          kind: "written",
          id: "transition-catalysts.exam-contact",
          question: "Name the catalyst used in the contact process for sulphuric acid.",
          modelAnswer: "Vanadium(V) oxide, V₂O₅.",
        },
        {
          format: "assertion-reason",
          kind: "mcq",
          id: "transition-catalysts.exam-ar",
          question:
            "**Assertion (A):** Transition metals readily form alloys with each other.\n**Reason (R):** Transition metals have similar atomic radii.",
          options: ar(0, [
            "Correct.",
            "R explains A.",
            "R is true.",
            "A is true.",
          ]),
        },
        {
          format: "short-answer",
          kind: "written",
          id: "transition-catalysts.exam-interstitial",
          question: "What are interstitial compounds? State two of their properties.",
          modelAnswer: "Interstitial compounds form when small atoms like H, C or N are trapped inside the crystal lattice of a metal, e.g. TiC or Fe₃H.\nThey have higher melting points than the pure metal and are very hard (they also retain metallic conductivity and are chemically inert).",
        },
        {
          format: "challenge",
          kind: "mcq",
          id: "transition-catalysts.exam-complex",
          question: "Transition metal ions form complexes mainly because they",
          options: [
            { text: "are small, highly charged and have vacant d orbitals", correct: true, feedback: "Yes. They attract ligands and accept their lone pairs." },
            { text: "are large with a low charge", feedback: "The opposite." },
            { text: "have full d orbitals", feedback: "They need vacant orbitals to accept lone pairs." },
            { text: "are non-metals", feedback: "They're metals." },
          ],
        },
      ],
    },
    {
      type: "cheatsheet",
      definitions: [
        { term: "Interstitial compound", meaning: "A compound formed when small atoms (H, C, N) are trapped in the interstices of a metal lattice; usually non-stoichiometric." },
        { term: "Alloy", meaning: "A blend of metals, prepared by mixing the components." },
      ],
      points: [
        "Complexes: small, highly charged ions with vacant d orbitals ([Fe(CN)₆]⁴⁻, [Cu(NH₃)₄]²⁺).",
        "Catalysts: variable oxidation states and surface bonding; V₂O₅ (contact), Fe (Haber), Ni (hydrogenation); Fe³⁺/Fe²⁺ catalyses I⁻ + S₂O₈²⁻.",
        "Interstitial compounds (TiC, Mn₄N, Fe₃H): high melting, very hard, metallic conductivity, chemically inert.",
        "Alloys: similar radii (within ~15%); steels with Cr, V, W, Mo, Mn; brass (Cu–Zn), bronze (Cu–Sn).",
      ],
      mistakes: ["Interstitial compounds are neither typically ionic nor covalent, and usually non-stoichiometric."],
      examTips: ["For 'why catalyst', give both reasons: variable oxidation states and complex formation / surface bonding."],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "transition-catalysts.p-ar-alloys",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "**Assertion (A):** Transition metals readily form alloys with one another.\n**Reason (R):** Transition metals have similar atomic radii.",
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
      "id": "transition-catalysts.p-catalyst-why",
      "kind": "written",
      "marks": 3,
      "level": "easy",
      "question": "Give two reasons why transition metals and their compounds are good catalysts, with one industrial example.",
      "modelAnswer": "They can show variable oxidation states, so they can take part in redox steps and be regenerated.\nThey can form complexes and bond temporarily with reactants on their surfaces, weakening reactant bonds and lowering the activation energy.\nFor example, finely divided iron catalyses the Haber process for ammonia."
    },
    {
      "id": "transition-catalysts.p-case-steel",
      "kind": "case",
      "marks": 4,
      "level": "easy",
      "passage": "Steel is iron with a little carbon trapped between its atoms; stainless steel also contains chromium and nickel. Titanium carbide, TiC, is used to tip cutting tools because it is extremely hard.",
      "parts": [
        {
          "kind": "mcq",
          "id": "transition-catalysts.p-case-steel-1",
          "question": "Carbon in steel is an example of",
          "options": [
            {
              "text": "an interstitial compound",
              "correct": true,
              "feedback": "Small atoms in the gaps of the lattice."
            },
            {
              "text": "a pure element",
              "feedback": "It's iron with carbon."
            },
            {
              "text": "a coordination complex",
              "feedback": "No ligands bonded to a metal ion."
            },
            {
              "text": "an ionic compound",
              "feedback": "It keeps metallic character."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "transition-catalysts.p-case-steel-2",
          "question": "TiC is very hard because",
          "options": [
            {
              "text": "carbon atoms in the interstices stop the metal layers slipping",
              "correct": true,
              "feedback": "Locked lattice."
            },
            {
              "text": "it is ionic",
              "feedback": "Interstitial compounds aren't typically ionic."
            },
            {
              "text": "titanium is very soft",
              "feedback": "Hardness comes from the trapped atoms."
            },
            {
              "text": "it is a gas",
              "feedback": "It's a solid."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "transition-catalysts.p-case-steel-3",
          "question": "Chromium and nickel can form alloys with iron because",
          "options": [
            {
              "text": "they don't conduct electricity",
              "feedback": "They do."
            },
            {
              "text": "they are non-metals",
              "feedback": "They're metals."
            },
            {
              "text": "their atomic radii are similar to iron's",
              "correct": true,
              "feedback": "Within about 15%."
            },
            {
              "text": "they are much larger than iron",
              "feedback": "Similar size is the key."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "transition-catalysts.p-case-steel-4",
          "question": "Compared with the pure metal, interstitial compounds are",
          "options": [
            {
              "text": "softer and lower melting",
              "feedback": "The opposite."
            },
            {
              "text": "harder and higher melting, but still conduct",
              "correct": true,
              "feedback": "Typical properties."
            },
            {
              "text": "non-conducting",
              "feedback": "They keep metallic conductivity."
            },
            {
              "text": "very reactive",
              "feedback": "They are chemically inert."
            }
          ]
        }
      ]
    },
    {
      "id": "transition-catalysts.p-four-props",
      "kind": "written",
      "marks": 5,
      "level": "easy",
      "question": "Explain why transition metals (a) form complexes, (b) act as catalysts, (c) form interstitial compounds and (d) form alloys. Give an example of each.",
      "modelAnswer": "(a) Their ions are small and highly charged and have vacant d orbitals to accept lone pairs, for example [Cu(NH₃)₄]²⁺.\n(b) They show variable oxidation states and can bond reactants on their surfaces, lowering activation energy; V₂O₅ catalyses the contact process.\n(c) Small atoms such as H, C and N fit into the spaces in their lattices, as in TiC or Fe₃H.\n(d) Their atomic radii are similar, so one metal's atoms can replace another's in the lattice, as in brass (Cu–Zn).\nThese properties all come from their partly filled d orbitals and similar atomic sizes."
    },
    {
      "id": "transition-catalysts.p-ar-hard",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "**Assertion (A):** Interstitial compounds are very hard.\n**Reason (R):** Small atoms in the interstices of the lattice stop the metal layers slipping.",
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
      "id": "transition-catalysts.p-ar-fe-haber",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "**Assertion (A):** Iron is used as a catalyst in the Haber process.\n**Reason (R):** Iron is ferromagnetic.",
      "options": [
        {
          "text": "Both A and R are true, and R is the correct explanation of A.",
          "feedback": "R doesn't explain A: iron catalyses by adsorbing N₂ and H₂ on its surface."
        },
        {
          "text": "Both A and R are true, but R is not the correct explanation of A.",
          "correct": true,
          "feedback": "Correct. Both true; R is irrelevant."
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
      "id": "transition-catalysts.p-fe-cycle",
      "kind": "written",
      "marks": 3,
      "level": "difficult",
      "question": "Fe³⁺ catalyses the reaction between iodide and peroxodisulphate ions. Write the two steps and explain why iron is a suitable catalyst.",
      "modelAnswer": "Step 1: 2Fe³⁺ + 2I⁻ → 2Fe²⁺ + I₂.\nStep 2: 2Fe²⁺ + S₂O₈²⁻ → 2Fe³⁺ + 2SO₄²⁻, which regenerates the catalyst.\nIron is suitable because it switches easily between the +2 and +3 oxidation states, providing a pathway of lower activation energy than the direct reaction between two negative ions."
    },
    {
      "id": "transition-catalysts.p-catalyst-full",
      "kind": "written",
      "marks": 5,
      "level": "difficult",
      "question": "Explain the catalytic activity of transition metals and their compounds in terms of (a) variable oxidation states and (b) surface bonding. Illustrate each with an example, and give three industrial catalysts with the processes they are used in.",
      "modelAnswer": "(a) Transition metals can change their oxidation state and return to it, so they can carry electrons between reactants.\nFor example, Fe³⁺ catalyses I⁻ + S₂O₈²⁻: 2Fe³⁺ + 2I⁻ → 2Fe²⁺ + I₂, then 2Fe²⁺ + S₂O₈²⁻ → 2Fe³⁺ + 2SO₄²⁻.\n(b) Their surfaces form temporary bonds with reactant molecules using 3d and 4s electrons, increasing reactant concentration at the surface and weakening bonds, which lowers the activation energy.\nFor example, finely divided iron adsorbs N₂ and H₂ in the Haber process.\nIndustrial catalysts: V₂O₅ in the contact process, nickel in the hydrogenation of oils, and TiCl₄ with Al(CH₃)₃ (Ziegler) for polythene."
    },
  ],
  // practice-bank:end
};
