import type { Topic } from "../../schema";
import { ar } from "../shared";

export const inductiveEffect: Topic = {
  id: "inductive-effect",
  title: "Inductive and electromeric effects",
  summary: "Swap one H of acetic acid for a chlorine and the acid gets about 80 times stronger. Electrons are pulled along the chain.",
  minutes: 12,
  screens: [
    {
      type: "hook",
      messages: [
        "Acetic acid ($\\ce{CH3COOH}$) is a weak acid. Replace one hydrogen of the $\\ce{CH3}$ with chlorine: chloroacetic acid ($\\ce{ClCH2COOH}$) is about 80 times stronger.",
      ],
      question: {
        kind: "mcq",
        id: "inductive-effect.chloro",
        question: "Why does chlorine make the acid stronger?",
        options: [
          {
            text: "Chlorine pulls electron density through the bonds, stabilising the negative ion left after H⁺ leaves",
            correct: true,
            feedback: "Yes. Spreading out the negative charge makes losing H⁺ easier.",
          },
          { text: "Chlorine itself releases H⁺", feedback: "The H⁺ still comes from –COOH. Chlorine changes how easily it's released." },
          { text: "Chlorine makes the molecule heavier", feedback: "Mass doesn't affect acidity. Electron withdrawal does." },
        ],
      },
    },
    {
      type: "name-it",
      term: "Inductive effect",
      statement:
        "The permanent displacement of σ-bond electrons along a carbon chain caused by an atom or group of different electronegativity. **−I groups** withdraw electrons (–NO₂ > –CN > –COOH > –F > –Cl > –Br > –I > –OH > –C₆H₅). **+I groups** donate electrons (alkyl groups: $\\ce{(CH3)3C-}$ > $\\ce{(CH3)2CH-}$ > $\\ce{CH3CH2-}$ > $\\ce{CH3-}$). The effect weakens rapidly with distance and is negligible beyond about three bonds.",
    },
    {
      type: "predict",
      messages: ["Fluoroacetic acid ($\\ce{FCH2COOH}$) versus chloroacetic acid ($\\ce{ClCH2COOH}$)."],
      question: {
        kind: "mcq",
        id: "inductive-effect.fluoro",
        question: "Which is the stronger acid?",
        options: [
          { text: "Fluoroacetic acid", correct: true, feedback: "Yes. F has a stronger −I effect than Cl." },
          { text: "Chloroacetic acid", feedback: "F is more electronegative, so it withdraws electrons more strongly." },
          { text: "They're equal", feedback: "Different halogens have different −I strengths." },
        ],
      },
    },
    {
      type: "trap",
      messages: ["2-Chlorobutanoic acid has Cl next to the –COOH carbon; 4-chlorobutanoic acid has it at the far end."],
      question: {
        kind: "mcq",
        id: "inductive-effect.distance",
        question: "Which is the stronger acid?",
        options: [
          { text: "2-Chlorobutanoic acid", correct: true, feedback: "Yes. The inductive effect fades with distance; closer means stronger." },
          { text: "4-Chlorobutanoic acid", feedback: "The further the Cl, the weaker its pull on the –COOH group." },
          { text: "Equal: both have one Cl", feedback: "Position matters: the inductive effect weakens rapidly along the chain." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "The **electromeric effect** is different: a **temporary**, complete shift of π electrons in a multiple bond to one atom, which happens only when an attacking reagent is present.",
        "**+E:** the π electrons move towards the atom the reagent attaches to. **−E:** they move away from it. The effect vanishes once the reagent is removed.",
      ],
    },
    {
      type: "worked",
      problem: "Arrange in increasing acid strength, and explain: $\\ce{CH3COOH}$, $\\ce{ClCH2COOH}$, $\\ce{Cl2CHCOOH}$, $\\ce{Cl3CCOOH}$, $\\ce{HCOOH}$.",
      steps: [
        "Each Cl pulls electron density away (−I), spreading the negative charge of the carboxylate ion and stabilising it. More Cl, stronger acid.",
        "So among the chloro acids: $\\ce{ClCH2COOH}$ < $\\ce{Cl2CHCOOH}$ < $\\ce{Cl3CCOOH}$ (p$K_a$ 2.86, 1.29, 0.65).",
        "The $\\ce{CH3}$ group in acetic acid pushes electrons in (+I), destabilising the anion. Formic acid (H in place of $\\ce{CH3}$) lacks this, so it's stronger: p$K_a$ 3.75 vs 4.76.",
      ],
      answer: "CH₃COOH < HCOOH < ClCH₂COOH < Cl₂CHCOOH < Cl₃CCOOH.",
    },
    {
      type: "explain-it",
      id: "inductive-effect.explain-compare",
      prompt: "Give two differences between the inductive effect and the electromeric effect.",
      modelAnswer:
        "(1) The inductive effect is permanent, present in the molecule all the time; the electromeric effect is temporary, operating only in the presence of an attacking reagent. (2) The inductive effect involves partial displacement of σ electrons along a chain; the electromeric effect involves complete transfer of π electrons of a multiple bond to one atom.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "1-mark",
          kind: "written",
          id: "inductive-effect.exam-define",
          question: "What is the inductive effect?",
          modelAnswer: "The permanent displacement of σ electrons along a saturated carbon chain due to the presence of an electron-withdrawing or electron-donating atom or group.",
        },
        {
          format: "assertion-reason",
          kind: "mcq",
          id: "inductive-effect.exam-ar-permanent",
          question:
            "**Assertion (A):** The inductive effect is a permanent effect.\n**Reason (R):** It arises from the electronegativity difference in σ bonds, which is present in the molecule's ground state.",
          options: ar(0, ["Correct.", "R explains A.", "R is true.", "A is true."]),
        },
        {
          format: "short-answer",
          kind: "written",
          id: "inductive-effect.exam-acids",
          question: "Arrange in increasing acid strength: $\\ce{CH3COOH}$, $\\ce{ClCH2COOH}$, $\\ce{Cl2CHCOOH}$, $\\ce{Cl3CCOOH}$. Explain.",
          modelAnswer:
            "CH₃COOH < ClCH₂COOH < Cl₂CHCOOH < Cl₃CCOOH. Each extra Cl adds more −I effect, withdrawing more electron density and stabilising the carboxylate ion more.",
        },
        {
          format: "challenge",
          kind: "mcq",
          id: "inductive-effect.exam-electromeric",
          question: "The electromeric effect:",
          options: [
            { text: "Operates only in the presence of an attacking reagent", correct: true, feedback: "Yes. It's temporary." },
            { text: "Involves σ electrons", feedback: "It involves π electrons of a multiple bond." },
            { text: "Is permanent", feedback: "That's the inductive effect." },
            { text: "Increases with distance", feedback: "Neither effect increases with distance." },
          ],
        },
      ],
    },
    {
      type: "cheatsheet",
      definitions: [
        { term: "Inductive effect", meaning: "Permanent displacement of σ electrons along a chain due to an electronegative or electropositive group." },
        { term: "Electromeric effect", meaning: "Temporary complete transfer of π electrons to one atom, in the presence of an attacking reagent." },
      ],
      points: [
        "−I order: –NO₂ > –CN > –COOH > –F > –Cl > –Br > –I > –OH > –C₆H₅.",
        "+I order: (CH₃)₃C– > (CH₃)₂CH– > CH₃CH₂– > CH₃–.",
        "−I groups increase acidity of carboxylic acids; +I groups decrease it.",
        "Inductive effect fades quickly with distance (negligible after ~3 bonds).",
        "+E: electrons shift towards the attacking reagent's site; −E: away.",
      ],
      mistakes: [
        "Don't say the inductive effect moves π electrons; it's σ.",
        "Don't think alkyl groups withdraw electrons; they're +I.",
      ],
      examTips: [
        "Explain acidity trends by stability of the conjugate base (carboxylate ion).",
        "Inductive = permanent, σ; electromeric = temporary, π.",
      ],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "inductive-effect.p-plus-i",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "Which group shows a +I (electron-releasing) inductive effect?",
      "options": [
        {
          "text": "$\\ce{-Cl}$",
          "feedback": "Halogens are −I."
        },
        {
          "text": "$\\ce{-COOH}$",
          "feedback": "It's −I."
        },
        {
          "text": "$\\ce{-CH3}$",
          "correct": true,
          "feedback": "Alkyl groups release electrons."
        },
        {
          "text": "$\\ce{-NO2}$",
          "feedback": "It withdraws electrons (−I)."
        }
      ]
    },
    {
      "id": "inductive-effect.p-ar-chloro",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "**Assertion (A):** Chloroacetic acid is a stronger acid than acetic acid.\n**Reason (R):** The −I effect of chlorine stabilises the carboxylate ion.",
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
      "id": "inductive-effect.p-f-vs-cl",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "Which is the stronger acid, fluoroacetic acid or chloroacetic acid? Explain.",
      "modelAnswer": "Fluoroacetic acid is the stronger acid of the two.\nFluorine is more electronegative than chlorine, so its −I effect is stronger and it stabilises the carboxylate ion more, making the proton easier to lose."
    },
    {
      "id": "inductive-effect.p-classify-i",
      "kind": "written",
      "marks": 3,
      "level": "average",
      "question": "Classify each group as +I or −I: $\\ce{-NO2}$, $\\ce{-CH3}$, $\\ce{-Cl}$, $\\ce{-C(CH3)3}$, $\\ce{-COOH}$. How does the inductive effect change with distance along a chain?",
      "modelAnswer": "The groups $\\ce{-NO2}$, $\\ce{-Cl}$ and $\\ce{-COOH}$ pull electrons towards themselves, so they show a −I effect.\nThe alkyl groups $\\ce{-CH3}$ and $\\ce{-C(CH3)3}$ push electrons away, so they show a +I effect, the tert-butyl group more strongly.\nThe inductive effect weakens rapidly with distance and is almost negligible beyond three carbon atoms."
    },
    {
      "id": "inductive-effect.p-case-distance",
      "kind": "case",
      "marks": 4,
      "level": "average",
      "passage": "The $pK_a$ values of some halogenated acids are: $\\ce{FCH2COOH}$ 2.66, $\\ce{ClCH2COOH}$ 2.86, $\\ce{BrCH2COOH}$ 2.90, $\\ce{ICH2COOH}$ 3.18; and 2-chlorobutanoic acid 2.86, 3-chlorobutanoic acid 4.05, 4-chlorobutanoic acid 4.52 (butanoic acid itself 4.82).",
      "parts": [
        {
          "kind": "mcq",
          "id": "inductive-effect.p-case-distance-1",
          "question": "The strongest of the haloacetic acids is",
          "options": [
            {
              "text": "$\\ce{FCH2COOH}$",
              "correct": true,
              "feedback": "Lowest pKa: fluorine's −I effect is strongest."
            },
            {
              "text": "$\\ce{BrCH2COOH}$",
              "feedback": "Fluoro is stronger."
            },
            {
              "text": "$\\ce{ICH2COOH}$",
              "feedback": "It has the highest pKa."
            },
            {
              "text": "$\\ce{ClCH2COOH}$",
              "feedback": "Fluoro is stronger."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "inductive-effect.p-case-distance-2",
          "question": "The order of −I effect is",
          "options": [
            {
              "text": "all equal",
              "feedback": "They differ."
            },
            {
              "text": "F > Cl > Br > I",
              "correct": true,
              "feedback": "It follows electronegativity."
            },
            {
              "text": "Cl > F > Br > I",
              "feedback": "F is most electronegative."
            },
            {
              "text": "I > Br > Cl > F",
              "feedback": "That's reversed."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "inductive-effect.p-case-distance-3",
          "question": "Moving Cl further from the COOH group makes the acid",
          "options": [
            {
              "text": "stronger",
              "feedback": "The pKa goes up."
            },
            {
              "text": "unchanged",
              "feedback": "It changes a lot."
            },
            {
              "text": "neutral",
              "feedback": "It's still an acid."
            },
            {
              "text": "weaker",
              "correct": true,
              "feedback": "pKa rises from 2.86 to 4.52."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "inductive-effect.p-case-distance-4",
          "question": "This shows that the inductive effect",
          "options": [
            {
              "text": "gets stronger with distance",
              "feedback": "It weakens."
            },
            {
              "text": "weakens quickly with distance",
              "correct": true,
              "feedback": "By carbon 4 it's almost gone."
            },
            {
              "text": "doesn't depend on distance",
              "feedback": "It does."
            },
            {
              "text": "acts only through π bonds",
              "feedback": "It acts through σ bonds."
            }
          ]
        }
      ]
    },
    {
      "id": "inductive-effect.p-carbanion",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "Which carbanion is the most stable?",
      "options": [
        {
          "text": "$\\ce{CH3CH2-}$",
          "feedback": "The ethyl's +I effect destabilises it."
        },
        {
          "text": "$\\ce{(CH3)3C-}$",
          "feedback": "Three alkyl groups: the least stable."
        },
        {
          "text": "$\\ce{CH3-}$",
          "correct": true,
          "feedback": "No alkyl groups pushing more electrons onto C⁻."
        },
        {
          "text": "$\\ce{(CH3)2CH-}$",
          "feedback": "Two alkyl groups destabilise it more."
        }
      ]
    },
    {
      "id": "inductive-effect.p-ar-permanent",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "**Assertion (A):** The inductive effect is a permanent effect.\n**Reason (R):** The inductive effect operates only in conjugated systems.",
      "options": [
        {
          "text": "Both A and R are true, and R is the correct explanation of A.",
          "feedback": "R is false."
        },
        {
          "text": "Both A and R are true, but R is not the correct explanation of A.",
          "feedback": "R is false: it acts along σ bonds in any molecule with a polar bond."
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
      "id": "inductive-effect.p-carbanions",
      "kind": "written",
      "marks": 2,
      "level": "difficult",
      "question": "Arrange $\\ce{CH3-}$, $\\ce{CH3CH2-}$ and $\\ce{(CH3)2CH-}$ in order of decreasing stability and explain.",
      "modelAnswer": "The order of stability is $\\ce{CH3- > CH3CH2- > (CH3)2CH-}$.\nAlkyl groups push electrons by their +I effect, which increases the negative charge on the carbanion carbon, so each extra alkyl group makes it less stable."
    },
  ],
  // practice-bank:end
};
