import type { Topic } from "../../schema";
import { ar } from "../shared";

export const qualitativeAnalysis: Topic = {
  id: "qualitative-analysis",
  title: "Detecting elements: Lassaigne's test",
  summary: "Turn invisible nitrogen into a vivid Prussian blue. Sodium fusion makes elements in organic compounds detectable.",
  minutes: 12,
  screens: [
    {
      type: "hook",
      messages: [
        "An unknown white organic powder: does it contain nitrogen, sulphur or a halogen?",
        "These atoms are covalently bonded, so they don't react like simple ions in the usual tests.",
      ],
      question: {
        kind: "mcq",
        id: "qualitative-analysis.why-fuse",
        question: "What's the trick?",
        options: [
          {
            text: "Fuse it with sodium metal to convert those elements into ionic compounds",
            correct: true,
            feedback: "Yes. N → NaCN, S → Na₂S, X → NaX. Ions are easy to test for.",
          },
          { text: "Dissolve it in water and add silver nitrate", feedback: "Covalently bonded halogen won't give a precipitate directly. It must first be made ionic." },
          { text: "Burn it and smell the gas", feedback: "Not reliable or safe. Sodium fusion converts the elements into testable ions." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "**Carbon and hydrogen:** heat the compound with copper(II) oxide. Carbon becomes $\\ce{CO2}$, which turns lime water milky. Hydrogen becomes water, which turns anhydrous copper sulphate blue.",
      ],
    },
    {
      type: "name-it",
      term: "Lassaigne's test",
      statement:
        "Fuse the compound with sodium and boil the melt with water to get the **sodium fusion extract**. **N:** boil with $\\ce{FeSO4}$, acidify with conc. $\\ce{H2SO4}$ → **Prussian blue**. **S:** sodium nitroprusside → **violet**; or lead acetate → **black** PbS. **N and S together:** with $\\ce{Fe^3+}$ → **blood red** (thiocyanate). **Halogens:** acidify with $\\ce{HNO3}$, add $\\ce{AgNO3}$ → white AgCl (soluble in $\\ce{NH3}$), pale yellow AgBr (sparingly soluble), yellow AgI (insoluble). **P:** oxidise, then ammonium molybdate → yellow precipitate.",
    },
    {
      type: "predict",
      messages: ["The extract gives a Prussian blue colour."],
      question: {
        kind: "mcq",
        id: "qualitative-analysis.blue",
        question: "Which element is present?",
        options: [
          { text: "Nitrogen", correct: true, feedback: "Yes. NaCN forms ferrocyanide, which gives Prussian blue with Fe³⁺." },
          { text: "Sulphur", feedback: "Sulphur gives violet with nitroprusside or black with lead acetate." },
          { text: "Chlorine", feedback: "Chlorine gives a white precipitate with AgNO₃." },
        ],
      },
    },
    {
      type: "trap",
      messages: ["Before adding $\\ce{AgNO3}$ to test for halogens, the extract is boiled with dilute $\\ce{HNO3}$."],
      question: {
        kind: "mcq",
        id: "qualitative-analysis.hno3",
        question: "Why?",
        options: [
          {
            text: "To destroy any NaCN and Na₂S, which would also react with AgNO₃",
            correct: true,
            feedback: "Yes. Otherwise CN⁻ and S²⁻ would give misleading precipitates.",
          },
          { text: "To turn the halogen into an acid", feedback: "The halide is already ionic. HNO₃ removes interfering CN⁻ and S²⁻." },
          { text: "To make the precipitate dissolve", feedback: "It's done before adding AgNO₃, to remove interfering ions." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "If a compound has **both** nitrogen and sulphur, sodium fusion can give sodium thiocyanate, NaSCN. With $\\ce{Fe^3+}$ it gives a **blood-red** colour, and no Prussian blue (there are no free cyanide ions).",
      ],
    },
    {
      type: "worked",
      problem: "A sodium fusion extract gives (1) a violet colour with sodium nitroprusside, (2) no Prussian blue, (3) after boiling with dilute $\\ce{HNO3}$, a white precipitate with $\\ce{AgNO3}$ that dissolves in ammonia. Which elements are present?",
      steps: [
        "(1) Violet with nitroprusside: sulphide ions, so **sulphur** is present.",
        "(2) No Prussian blue (and no blood-red colour reported): no nitrogen.",
        "(3) White precipitate soluble in ammonia is AgCl: **chlorine** is present. (AgBr is pale yellow, partly soluble; AgI yellow, insoluble.)",
      ],
      answer: "Sulphur and chlorine (along with the C and H of any organic compound).",
    },
    {
      type: "explain-it",
      id: "qualitative-analysis.explain-hydrazine",
      prompt: "Hydrazine (NH₂NH₂) contains nitrogen but does not give Lassaigne's test for nitrogen. Why?",
      modelAnswer:
        "In Lassaigne's test, nitrogen is detected as cyanide (NaCN), which needs both carbon and nitrogen in the compound. Hydrazine has no carbon, so NaCN cannot form during sodium fusion, and no Prussian blue appears.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "1-mark",
          kind: "written",
          id: "qualitative-analysis.exam-fusion",
          question: "Why is an organic compound fused with sodium for testing N, S and halogens?",
          modelAnswer: "To convert the covalently bonded elements into ionic compounds (NaCN, Na₂S, NaX), which can be detected by simple ionic tests.",
        },
        {
          format: "assertion-reason",
          kind: "mcq",
          id: "qualitative-analysis.exam-ar-hydrazine",
          question:
            "**Assertion (A):** Hydrazine does not give Lassaigne's test for nitrogen.\n**Reason (R):** Hydrazine contains no carbon, so sodium cyanide cannot form.",
          options: ar(0, ["Correct.", "R explains A.", "R is true.", "A is true."]),
        },
        {
          format: "short-answer",
          kind: "written",
          id: "qualitative-analysis.exam-sulphur",
          question: "Describe two tests for sulphur in the sodium fusion extract.",
          modelAnswer:
            "(1) Add sodium nitroprusside: a violet colour shows sulphur. (2) Acidify with acetic acid and add lead acetate: a black precipitate of PbS shows sulphur.",
        },
        {
          format: "challenge",
          kind: "mcq",
          id: "qualitative-analysis.exam-blood-red",
          question: "A blood-red colour with $\\ce{Fe^3+}$ in the extract indicates:",
          options: [
            { text: "Both nitrogen and sulphur", correct: true, feedback: "Yes. NaSCN (thiocyanate) forms when both are present." },
            { text: "Only nitrogen", feedback: "Nitrogen alone gives Prussian blue." },
            { text: "Only sulphur", feedback: "Sulphur alone gives violet with nitroprusside." },
            { text: "Phosphorus", feedback: "Phosphorus gives a yellow precipitate with ammonium molybdate." },
          ],
        },
      ],
    },
    {
      type: "cheatsheet",
      definitions: [
        { term: "Sodium fusion extract", meaning: "Aqueous extract of the compound after fusion with sodium; contains NaCN, Na₂S, NaX as applicable." },
        { term: "Lassaigne's test", meaning: "Detection of N, S, halogens (and P) in organic compounds using the sodium fusion extract." },
      ],
      points: [
        "C: CuO → CO₂ (lime water milky). H: → H₂O (anhydrous CuSO₄ turns blue).",
        "N: FeSO₄, then conc. H₂SO₄ → Prussian blue.",
        "S: nitroprusside → violet; lead acetate → black PbS.",
        "N + S: blood red with Fe³⁺ (SCN⁻).",
        "Halogens: AgCl white (soluble in NH₃), AgBr pale yellow, AgI yellow.",
        "P: ammonium molybdate → yellow precipitate.",
        "Boil with HNO₃ first to remove CN⁻ and S²⁻ before the halogen test.",
      ],
      mistakes: [
        "Don't forget to boil off HCN/H₂S before testing halogens with AgNO₃.",
        "Don't expect the Lassaigne test to detect N in hydrazine.",
      ],
      examTips: [
        "Give the reagent AND the observed colour for each test.",
        "Remember the hydrazine exception: no C, no CN⁻.",
      ],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "qualitative-analysis.p-lassaigne-n",
      "kind": "written",
      "marks": 3,
      "level": "easy",
      "question": "Explain how nitrogen in an organic compound is detected by Lassaigne's test.",
      "modelAnswer": "The compound is fused with sodium metal, which converts the carbon and nitrogen into sodium cyanide; the fused mass is boiled with water to give the sodium fusion extract.\nThe extract is boiled with iron(II) sulfate and then acidified with sulfuric acid.\nA Prussian blue colour or precipitate, iron(III) hexacyanidoferrate(II), shows that nitrogen is present."
    },
    {
      "id": "qualitative-analysis.p-lassaigne-full",
      "kind": "written",
      "marks": 5,
      "level": "easy",
      "question": "Describe how the sodium fusion extract is prepared and how it is used to test for (a) nitrogen, (b) sulfur and (c) halogens. Write the colour or precipitate seen in each test.",
      "modelAnswer": "A little of the compound is fused with sodium metal in an ignition tube, and the hot tube is plunged into water and boiled to give the sodium fusion extract.\n(a) For nitrogen, the extract is boiled with iron(II) sulfate and acidified; a Prussian blue colour shows nitrogen.\n(b) For sulfur, sodium nitroprusside is added to the extract; a violet colour shows sulfur, or lead acetate gives a black precipitate of PbS.\n(c) For halogens, the extract is acidified with nitric acid and silver nitrate is added.\nA white precipitate soluble in ammonia shows chlorine, pale yellow shows bromine and yellow insoluble in ammonia shows iodine."
    },
    {
      "id": "qualitative-analysis.p-c-h",
      "kind": "written",
      "marks": 3,
      "level": "average",
      "question": "How are carbon and hydrogen detected in an organic compound?",
      "modelAnswer": "The compound is heated with dry copper(II) oxide, which oxidises the carbon to carbon dioxide and the hydrogen to water.\nThe carbon dioxide is passed into lime water, which turns milky, showing carbon.\nThe water turns white anhydrous copper sulfate blue, showing hydrogen."
    },
    {
      "id": "qualitative-analysis.p-ar-hydrazine",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "**Assertion (A):** Hydrazine ($\\ce{NH2NH2}$) does not give Lassaigne's test for nitrogen.\n**Reason (R):** Hydrazine contains no carbon, so no sodium cyanide forms on fusion.",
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
      "id": "qualitative-analysis.p-n-and-s",
      "kind": "written",
      "marks": 2,
      "level": "difficult",
      "question": "A compound contains both nitrogen and sulfur. What colour is seen when its sodium fusion extract is treated with iron(III) chloride, and why?",
      "modelAnswer": "When both elements are present, fusion with a limited amount of sodium gives sodium thiocyanate, NaSCN, instead of separate cyanide and sulfide.\nThiocyanate ions react with iron(III) ions to give a blood-red colour of $\\ce{[Fe(SCN)]^2+}$, and no Prussian blue forms."
    },
    {
      "id": "qualitative-analysis.p-case-tests",
      "kind": "case",
      "marks": 4,
      "level": "difficult",
      "passage": "A student fuses an unknown organic compound with sodium and prepares the sodium fusion extract. Three portions are tested: (1) with $\\ce{FeSO4}$, then acid: Prussian blue; (2) with sodium nitroprusside: no colour; (3) acidified with $\\ce{HNO3}$, then $\\ce{AgNO3}$: pale yellow precipitate, slightly soluble in ammonia.",
      "parts": [
        {
          "kind": "mcq",
          "id": "qualitative-analysis.p-case-tests-1",
          "question": "Test 1 shows the compound contains",
          "options": [
            {
              "text": "oxygen",
              "feedback": "There's no simple test for oxygen."
            },
            {
              "text": "sulfur",
              "feedback": "That would give violet with nitroprusside."
            },
            {
              "text": "chlorine",
              "feedback": "That's tested with AgNO₃."
            },
            {
              "text": "nitrogen",
              "correct": true,
              "feedback": "Prussian blue comes from cyanide."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "qualitative-analysis.p-case-tests-2",
          "question": "Test 2 shows",
          "options": [
            {
              "text": "there is bromine",
              "feedback": "That's test 3."
            },
            {
              "text": "there is nitrogen",
              "feedback": "That was test 1."
            },
            {
              "text": "there is no sulfur",
              "correct": true,
              "feedback": "No violet colour."
            },
            {
              "text": "there is sulfur",
              "feedback": "Sulfur gives a violet colour."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "qualitative-analysis.p-case-tests-3",
          "question": "The pale yellow precipitate in test 3 is",
          "options": [
            {
              "text": "silver iodide",
              "feedback": "That's yellow and insoluble in ammonia."
            },
            {
              "text": "silver bromide",
              "correct": true,
              "feedback": "So the compound contains bromine."
            },
            {
              "text": "silver cyanide",
              "feedback": "Boiling with HNO₃ removes cyanide."
            },
            {
              "text": "silver chloride",
              "feedback": "That's white and dissolves easily in ammonia."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "qualitative-analysis.p-case-tests-4",
          "question": "The compound could be",
          "options": [
            {
              "text": "$\\ce{BrC6H4SO3H}$",
              "feedback": "That has sulfur, not nitrogen."
            },
            {
              "text": "$\\ce{C6H5NH2}$",
              "feedback": "That has no bromine."
            },
            {
              "text": "$\\ce{C6H5Br}$",
              "feedback": "That has no nitrogen."
            },
            {
              "text": "$\\ce{BrC6H4NH2}$ (bromoaniline)",
              "correct": true,
              "feedback": "It has N and Br, no S."
            }
          ]
        }
      ]
    },
  ],
  // practice-bank:end
};
