import type { Topic } from "../../schema";
import { ar } from "../shared";

export const haloareneReactions: Topic = {
  id: "haloarene-reactions",
  title: "Reactions of haloarenes",
  summary: "Chlorobenzene shrugs off hydroxide ions that would destroy chloroethane. Resonance, hybridisation and an unstable phenyl cation explain why; nitro groups change the story.",
  minutes: 18,
  screens: [
    {
      type: "hook",
      messages: ["Chloroethane is hydrolysed by warm aqueous NaOH. Chlorobenzene needs aqueous NaOH at 623 K and 300 atm before it gives phenol."],
      question: {
        kind: "mcq",
        id: "haloarene-reactions.harsh",
        question: "Why is chlorobenzene so unreactive towards nucleophiles?",
        options: [
          {
            text: "Its C–Cl bond is shorter and stronger, with partial double-bond character from resonance",
            correct: true,
            feedback: "Yes. That's the main reason, along with three others in this lesson.",
          },
          { text: "Chlorobenzene isn't polar at all", feedback: "It's polar, but its C–Cl bond is hard to break." },
          { text: "Benzene rings repel all reagents", feedback: "They react readily with electrophiles. Nucleophiles are the problem." },
        ],
      },
    },
    {
      type: "name-it",
      term: "Low reactivity of haloarenes towards nucleophilic substitution",
      statement:
        "(i) **Resonance**: lone pairs on the halogen are delocalised into the ring, giving the C–X bond **partial double-bond character**. (ii) **Hybridisation**: the carbon is **sp²** (more s character, more electronegative), so it holds the bonding pair more tightly; C–Cl is **169 pm** in haloarenes against **177 pm** in haloalkanes. (iii) The **phenyl cation** isn't stabilised by resonance, so SN1 is ruled out. (iv) The electron-rich ring **repels** electron-rich nucleophiles.",
    },
    {
      type: "chat",
      messages: [
        "So the only way with plain chlorobenzene is brute force: $\\ce{C6H5Cl + NaOH ->[623 K, 300 atm] C6H5ONa}$, then acid gives phenol (the Dow process).",
        "But an **electron-withdrawing group** such as –NO₂ at the **ortho or para** position makes it much easier. 1-Chloro-4-nitrobenzene is hydrolysed at 443 K; 1-chloro-2,4-dinitrobenzene at 368 K; and 2,4,6-trinitrochlorobenzene by warm water.",
        "Why only ortho and para? The nucleophile adds to the ring, forming a negatively charged intermediate. Its negative charge sits at the ortho and para positions relative to the halogen, exactly where an –NO₂ can stabilise it. A meta –NO₂ never shares the charge, so it has no effect.",
      ],
    },
    {
      type: "predict",
      messages: ["Which is hydrolysed most easily: chlorobenzene, 3-nitrochlorobenzene, or 4-nitrochlorobenzene?"],
      question: {
        kind: "mcq",
        id: "haloarene-reactions.nitro",
        question: "Your choice:",
        options: [
          { text: "4-Nitrochlorobenzene", correct: true, feedback: "Yes. A para –NO₂ stabilises the negatively charged intermediate." },
          { text: "3-Nitrochlorobenzene", feedback: "A meta –NO₂ can't share the negative charge, so it barely helps." },
          { text: "Chlorobenzene", feedback: "With no activating group, it needs 623 K and 300 atm." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "**Electrophilic substitution.** Haloarenes undergo halogenation, nitration, sulphonation and Friedel–Crafts reactions, but more slowly than benzene. The halogen is **o,p-directing yet deactivating**.",
        "The halogen's **–I effect** withdraws electrons and deactivates the ring (reactivity is controlled by induction). Its **+R (resonance) effect** pushes electron density to the ortho and para positions, so attack goes there (orientation is controlled by resonance). Chlorobenzene + Cl₂/FeCl₃ gives 1,2- and 1,4-dichlorobenzene; with conc. HNO₃/H₂SO₄, 1-chloro-2-nitro- and 1-chloro-4-nitrobenzene (para major).",
      ],
    },
    {
      type: "trap",
      messages: ["A student argues: \"Chlorine withdraws electrons, so it must be meta-directing, like –NO₂.\""],
      question: {
        kind: "mcq",
        id: "haloarene-reactions.op",
        question: "What's missing?",
        options: [
          {
            text: "Chlorine's lone pairs donate by resonance to the o and p positions, which decides where substitution happens",
            correct: true,
            feedback: "Yes. Induction lowers the overall rate; resonance controls the orientation.",
          },
          { text: "Nothing: chlorine is meta-directing", feedback: "Experimentally, chlorobenzene gives ortho and para products." },
          { text: "Chlorine is activating", feedback: "It's deactivating overall (slower than benzene)." },
        ],
      },
    },
    {
      type: "name-it",
      term: "Reaction with sodium",
      statement:
        "**Wurtz–Fittig reaction**: an alkyl halide and an aryl halide with **sodium in dry ether** give an alkylarene: $\\ce{C6H5Cl + CH3Cl + 2Na -> C6H5CH3 + 2NaCl}$. **Fittig reaction**: aryl halides alone with sodium in dry ether give diaryls: $\\ce{2C6H5Cl + 2Na -> C6H5-C6H5 + 2NaCl}$ (biphenyl).",
    },
    {
      type: "worked",
      problem: "Give the main organic product(s): (a) chlorobenzene + CH₃Cl, AlCl₃ (anhydrous); (b) chlorobenzene + CH₃Br + Na (dry ether); (c) bromobenzene + Na (dry ether); (d) chlorobenzene + conc. H₂SO₄.",
      steps: [
        "(a) Friedel–Crafts alkylation at o and p: 2-chlorotoluene and 4-chlorotoluene (para major).",
        "(b) Wurtz–Fittig: methylbenzene (toluene).",
        "(c) Fittig: biphenyl, C₆H₅–C₆H₅.",
        "(d) Sulphonation at o and p: 2- and 4-chlorobenzenesulphonic acid (para major).",
      ],
      answer: "o/p-chlorotoluene; toluene; biphenyl; o/p-chlorobenzenesulphonic acid.",
    },
    {
      type: "explain-it",
      id: "haloarene-reactions.explain",
      prompt: "Give four reasons why haloarenes are much less reactive than haloalkanes towards nucleophilic substitution. Why does a nitro group at the para position increase their reactivity?",
      modelAnswer:
        "First, resonance delocalises a lone pair of the halogen into the ring, giving the C–X bond partial double-bond character, which is harder to break. Second, the carbon bonded to the halogen is sp²-hybridised, with more s character, so it holds the bonding electrons more tightly and the bond is shorter (C–Cl 169 pm against 177 pm in haloalkanes). Third, the phenyl cation that would form by ionisation is not stabilised by resonance, so the SN1 route is ruled out. Fourth, the electron-rich ring repels the approaching electron-rich nucleophile. A nitro group at the para (or ortho) position withdraws electron density from the ring and stabilises, by resonance, the negatively charged intermediate formed when the nucleophile adds, so the substitution becomes much easier.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "1-mark",
          kind: "written",
          id: "haloarene-reactions.exam-conditions",
          question: "Under what conditions is chlorobenzene converted into phenol by aqueous NaOH?",
          modelAnswer: "At about 623 K and 300 atm pressure (followed by acidification).",
        },
        {
          format: "assertion-reason",
          kind: "mcq",
          id: "haloarene-reactions.exam-ar",
          question:
            "**Assertion (A):** Chlorobenzene undergoes electrophilic substitution more slowly than benzene.\n**Reason (R):** Chlorine is ortho, para-directing.",
          options: ar(1, [
            "R doesn't explain A: the slower rate is due to chlorine's –I effect.",
            "Correct. Both true; R is about orientation, not rate.",
            "R is true.",
            "A is true.",
          ]),
        },
        {
          format: "short-answer",
          kind: "written",
          id: "haloarene-reactions.exam-wf",
          question: "Distinguish between the Wurtz–Fittig and Fittig reactions with an equation for each.",
          modelAnswer: "Wurtz–Fittig: an alkyl halide and an aryl halide with sodium in dry ether give an alkylarene: C₆H₅Cl + CH₃Cl + 2Na → C₆H₅CH₃ + 2NaCl.\nFittig: two aryl halide molecules with sodium in dry ether give a diaryl: 2C₆H₅Cl + 2Na → C₆H₅–C₆H₅ + 2NaCl.",
        },
        {
          format: "challenge",
          kind: "mcq",
          id: "haloarene-reactions.exam-order",
          question: "Which is hydrolysed most readily?",
          options: [
            { text: "2,4,6-Trinitrochlorobenzene", correct: true, feedback: "Three activating –NO₂ groups at o and p: warm water is enough." },
            { text: "1-Chloro-2,4-dinitrobenzene", feedback: "Needs 368 K: two groups are less activating than three." },
            { text: "1-Chloro-4-nitrobenzene", feedback: "Needs 443 K." },
            { text: "Chlorobenzene", feedback: "Needs 623 K and 300 atm." },
          ],
        },
      ],
    },
    {
      type: "cheatsheet",
      definitions: [
        { term: "Wurtz–Fittig reaction", meaning: "R–X + Ar–X + 2Na (dry ether) → Ar–R + 2NaX." },
        { term: "Fittig reaction", meaning: "2Ar–X + 2Na (dry ether) → Ar–Ar + 2NaX." },
      ],
      points: [
        "Haloarenes resist nucleophiles: resonance (partial C=X), sp² carbon (C–Cl 169 vs 177 pm), unstable phenyl cation, repulsion by ring.",
        "C₆H₅Cl + NaOH at 623 K, 300 atm → phenol. o/p –NO₂ activates: 4-nitro 443 K; 2,4-dinitro 368 K; 2,4,6-trinitro warm water. m-NO₂ has no effect.",
        "Electrophilic substitution: halogen is deactivating (–I) but o,p-directing (+R); para product usually major.",
        "Chlorination, nitration, sulphonation, Friedel–Crafts all give o and p products.",
      ],
      mistakes: ["Halogens are o,p-directing but deactivating: don't call them activating.", "Meta –NO₂ doesn't activate nucleophilic substitution."],
      examTips: ["Explain halogen behaviour as: inductive effect controls rate, resonance controls orientation."],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "haloarene-reactions.p-case-chlorobenzene",
      "kind": "case",
      "marks": 4,
      "level": "easy",
      "passage": "Chlorobenzene does not react with aqueous NaOH at room temperature, but at 623 K and 300 atm it forms sodium phenoxide, which gives phenol on acidification. With Cl₂ and FeCl₃ it gives a mixture of two dichlorobenzenes.",
      "parts": [
        {
          "kind": "mcq",
          "id": "haloarene-reactions.p-case-chlorobenzene-1",
          "question": "The C–Cl bond in chlorobenzene is hard to break because",
          "options": [
            {
              "text": "chlorobenzene is a gas",
              "feedback": "It's a liquid."
            },
            {
              "text": "it has partial double-bond character from resonance",
              "correct": true,
              "feedback": "The halogen's lone pair is delocalised."
            },
            {
              "text": "chlorine is very small",
              "feedback": "That's not it."
            },
            {
              "text": "it is ionic",
              "feedback": "It's covalent."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "haloarene-reactions.p-case-chlorobenzene-2",
          "question": "The carbon bonded to Cl in chlorobenzene is",
          "options": [
            {
              "text": "sp³ hybridised",
              "feedback": "That's in haloalkanes."
            },
            {
              "text": "sp² hybridised",
              "correct": true,
              "feedback": "More s character, shorter bond."
            },
            {
              "text": "sp hybridised",
              "feedback": "That's in alkynes."
            },
            {
              "text": "unhybridised",
              "feedback": "It's sp²."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "haloarene-reactions.p-case-chlorobenzene-3",
          "question": "The two dichlorobenzenes formed are",
          "options": [
            {
              "text": "1,3- and 1,4-dichlorobenzene",
              "feedback": "Meta isn't favoured."
            },
            {
              "text": "only 1,3-dichlorobenzene",
              "feedback": "Cl directs o and p."
            },
            {
              "text": "1,1- and 1,2-dichlorobenzene",
              "feedback": "1,1 isn't possible on a ring."
            },
            {
              "text": "1,2- and 1,4-dichlorobenzene",
              "correct": true,
              "feedback": "Cl is o,p-directing."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "haloarene-reactions.p-case-chlorobenzene-4",
          "question": "Compared with benzene, chlorobenzene undergoes this reaction",
          "options": [
            {
              "text": "faster",
              "feedback": "Halogens are deactivating."
            },
            {
              "text": "more slowly",
              "correct": true,
              "feedback": "Cl deactivates the ring (–I)."
            },
            {
              "text": "not at all",
              "feedback": "It reacts, just slowly."
            },
            {
              "text": "at the same rate",
              "feedback": "It's slower."
            }
          ]
        }
      ]
    },
    {
      "id": "haloarene-reactions.p-haloarene-full",
      "kind": "written",
      "marks": 5,
      "level": "easy",
      "question": "Give four reasons why haloarenes are less reactive than haloalkanes towards nucleophilic substitution. How does an ortho or para nitro group change this?",
      "modelAnswer": "Resonance gives the C–X bond in haloarenes partial double-bond character, making it harder to break.\nThe carbon is sp² hybridised, with more s character, so the C–X bond is shorter and stronger (C–Cl 169 pm against 177 pm).\nThe phenyl cation is not stabilised by resonance, so the SN1 route is not possible.\nThe electron-rich ring repels the electron-rich nucleophile.\nA nitro group at ortho or para withdraws electrons and stabilises the negatively charged intermediate, so substitution becomes much easier."
    },
    {
      "id": "haloarene-reactions.p-ar-op",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "**Assertion (A):** Chlorine in chlorobenzene directs incoming electrophiles to the ortho and para positions.\n**Reason (R):** Resonance increases the electron density at the ortho and para positions.",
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
      "id": "haloarene-reactions.p-nitro-meta",
      "kind": "written",
      "marks": 3,
      "level": "average",
      "question": "Why does a nitro group at the para position of chlorobenzene increase its reactivity towards nucleophiles, while a nitro group at the meta position has little effect?",
      "modelAnswer": "When a nucleophile adds to the ring, it forms an intermediate carbanion whose negative charge is delocalised to the positions ortho and para to the halogen.\nA para (or ortho) nitro group is at one of those positions, so it can withdraw and stabilise the negative charge by resonance, making the reaction easier.\nA meta nitro group is never at a carbon carrying the negative charge, so it cannot stabilise the intermediate and has little effect."
    },
    {
      "id": "haloarene-reactions.p-haloarene-reactions-full",
      "kind": "written",
      "marks": 5,
      "level": "average",
      "question": "Describe, with equations, the following reactions of chlorobenzene: (a) conversion to phenol, (b) nitration, (c) Friedel–Crafts methylation, (d) Wurtz–Fittig reaction, (e) Fittig reaction.",
      "modelAnswer": "(a) With aqueous NaOH at 623 K and 300 atm, then acid: C₆H₅Cl → C₆H₅OH.\n(b) With conc. HNO₃ and conc. H₂SO₄: 1-chloro-2-nitrobenzene and 1-chloro-4-nitrobenzene (para major).\n(c) With CH₃Cl and anhydrous AlCl₃: 2-chlorotoluene and 4-chlorotoluene (para major).\n(d) With CH₃Cl and sodium in dry ether: C₆H₅Cl + CH₃Cl + 2Na → C₆H₅CH₃ + 2NaCl.\n(e) With sodium in dry ether alone: 2C₆H₅Cl + 2Na → C₆H₅–C₆H₅ + 2NaCl."
    },
    {
      "id": "haloarene-reactions.p-trinitro",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "Which is hydrolysed by warm water alone?",
      "options": [
        {
          "text": "4-Nitrochlorobenzene",
          "feedback": "Needs about 443 K with NaOH."
        },
        {
          "text": "3-Nitrochlorobenzene",
          "feedback": "Meta nitro doesn't activate."
        },
        {
          "text": "2,4,6-Trinitrochlorobenzene",
          "correct": true,
          "feedback": "Three o/p nitro groups."
        },
        {
          "text": "Chlorobenzene",
          "feedback": "Needs 623 K and 300 atm."
        }
      ]
    },
    {
      "id": "haloarene-reactions.p-ar-deactivate",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "**Assertion (A):** Chlorobenzene undergoes electrophilic substitution more slowly than benzene.\n**Reason (R):** Chlorobenzene has a higher boiling point than benzene.",
      "options": [
        {
          "text": "Both A and R are true, and R is the correct explanation of A.",
          "feedback": "R doesn't explain A: the slower rate is due to chlorine's electron-withdrawing inductive effect."
        },
        {
          "text": "Both A and R are true, but R is not the correct explanation of A.",
          "correct": true,
          "feedback": "Correct. Both are true (132 °C against 80 °C), but boiling point has nothing to do with the rate."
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
      "id": "haloarene-reactions.p-orientation",
      "kind": "written",
      "marks": 3,
      "level": "difficult",
      "question": "Chlorine withdraws electrons, yet chlorobenzene gives ortho and para products on nitration. Explain, and say why the reaction is slower than with benzene.",
      "modelAnswer": "Chlorine withdraws electrons through its inductive (–I) effect, which lowers the electron density of the whole ring, so the ring is deactivated and reacts more slowly than benzene.\nChlorine also donates a lone pair by resonance (+R), which raises the electron density at the ortho and para positions and stabilises the intermediate for attack there.\nSo the inductive effect controls the rate (slower), while resonance controls the orientation (ortho and para)."
    },
    {
      "id": "haloarene-reactions.p-dow-vs-nitro",
      "kind": "written",
      "marks": 5,
      "level": "difficult",
      "question": "Compare the conditions needed to hydrolyse chlorobenzene, 4-nitrochlorobenzene, 2,4-dinitrochlorobenzene and 2,4,6-trinitrochlorobenzene. Explain the trend, and why 3-nitrochlorobenzene doesn't fit it.",
      "modelAnswer": "Chlorobenzene needs aqueous NaOH at 623 K and 300 atm, because its C–Cl bond has partial double-bond character and nucleophiles are repelled by the ring.\n4-Nitrochlorobenzene reacts at about 443 K, 2,4-dinitrochlorobenzene at about 368 K, and 2,4,6-trinitrochlorobenzene with warm water.\nEach ortho or para nitro group withdraws electrons from the ring, helping the nucleophile to attack the carbon bearing chlorine.\nIt also stabilises the negatively charged intermediate by resonance, so more o/p nitro groups make the reaction easier.\nIn 3-nitrochlorobenzene the nitro group is meta, never on a carbon carrying the negative charge, so it gives no resonance stabilisation."
    },
  ],
  // practice-bank:end
};
