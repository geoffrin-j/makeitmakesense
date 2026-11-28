import type { Topic } from "../../schema";
import { ar } from "../shared";

export const aromaticReactions: Topic = {
  id: "aromatic-reactions",
  title: "Reactions of benzene and directive influence",
  summary: "Benzene keeps its ring intact by swapping a hydrogen for something else, and the group already there decides where the next one goes.",
  minutes: 14,
  screens: [
    {
      type: "hook",
      messages: [
        "Benzene's π cloud is electron-rich, but adding across a double bond would destroy its special stability.",
      ],
      question: {
        kind: "mcq",
        id: "aromatic-reactions.type",
        question: "So what type of reaction does benzene usually undergo?",
        options: [
          {
            text: "Electrophilic substitution: an electrophile replaces a hydrogen, keeping the ring aromatic",
            correct: true,
            feedback: "Yes. The ring stays intact; only an H is swapped.",
          },
          { text: "Nucleophilic addition", feedback: "Benzene is electron-rich, so it's attacked by electrophiles, and it avoids addition." },
          { text: "Free radical addition", feedback: "That happens only under drastic conditions (UV light). Its typical reaction is electrophilic substitution." },
        ],
      },
    },
    {
      type: "name-it",
      term: "Electrophilic substitution reactions",
      statement:
        "**Nitration:** conc. $\\ce{HNO3}$ + conc. $\\ce{H2SO4}$ (electrophile $\\ce{NO2+}$) → nitrobenzene. **Halogenation:** $\\ce{Cl2}$ with anhydrous $\\ce{FeCl3}$ → chlorobenzene. **Sulphonation:** fuming $\\ce{H2SO4}$ (oleum) → benzenesulphonic acid. **Friedel–Crafts alkylation:** $\\ce{CH3Cl}$ + anhydrous $\\ce{AlCl3}$ → toluene. **Friedel–Crafts acylation:** $\\ce{CH3COCl}$ + anhydrous $\\ce{AlCl3}$ → acetophenone.",
    },
    {
      type: "predict",
      question: {
        kind: "mcq",
        id: "aromatic-reactions.nitration-electrophile",
        question: "In nitration, what actually attacks the benzene ring?",
        options: [
          { text: "The nitronium ion, $\\ce{NO2+}$", correct: true, feedback: "Yes. Sulphuric acid protonates nitric acid, which loses water to give NO₂⁺, a strong electrophile." },
          { text: "Nitric acid molecules, $\\ce{HNO3}$", feedback: "HNO₃ alone is too weak. Sulphuric acid turns it into the nitronium ion, NO₂⁺, which attacks the ring." },
          { text: "Nitrate ions, $\\ce{NO3-}$", feedback: "A negative ion would be repelled by the electron-rich ring. The attacker is the positive NO₂⁺." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "The mechanism has three steps: (1) generate the electrophile (e.g. $\\ce{HNO3 + 2H2SO4 -> NO2+ + H3O+ + 2HSO4-}$); (2) it attacks the ring, forming a carbocation called the **arenium ion** (σ-complex), stabilised by resonance; (3) a proton is lost, restoring aromaticity.",
        "Under drastic conditions benzene does add: $\\ce{H2}$/Ni gives cyclohexane; $\\ce{Cl2}$ in UV light gives benzene hexachloride ($\\ce{C6H6Cl6}$, gammaxene). It burns with a sooty flame.",
      ],
    },
    {
      type: "chat",
      messages: [
        "A group already on the ring decides where the next one goes (**directive influence**). **ortho/para directing** and activating: –OH, –NH₂, –NHR, –OCH₃, –CH₃, –C₂H₅ (they push electrons into the ring). **meta directing** and deactivating: –NO₂, –CN, –CHO, –COR, –COOH, –COOR, –SO₃H (they pull electrons out).",
      ],
    },
    {
      type: "trap",
      messages: ["Chlorobenzene is nitrated."],
      question: {
        kind: "mcq",
        id: "aromatic-reactions.halogen",
        question: "How does the Cl group behave?",
        options: [
          { text: "ortho/para directing, but deactivating", correct: true, feedback: "Yes. Halogens are the exception: −I effect deactivates the ring, but +R directs to ortho and para." },
          { text: "ortho/para directing and activating", feedback: "Halogens direct o/p, but their strong −I effect makes the ring less reactive than benzene." },
          { text: "meta directing", feedback: "Halogens' lone pairs (+R) direct incoming groups to ortho and para." },
        ],
      },
    },
    {
      type: "predict",
      messages: ["Nitrobenzene is nitrated again (more forcing conditions)."],
      question: {
        kind: "mcq",
        id: "aromatic-reactions.meta",
        question: "Where does the second nitro group go?",
        options: [
          { text: "meta: giving m-dinitrobenzene", correct: true, feedback: "Yes. –NO₂ is meta directing and deactivating." },
          { text: "para", feedback: "–NO₂ withdraws electrons most from ortho and para, so the meta position is attacked." },
          { text: "ortho", feedback: "–NO₂ deactivates ortho and para most strongly. Meta is preferred." },
        ],
      },
      after: ["Some polynuclear hydrocarbons (several fused benzene rings), formed by incomplete burning of tobacco, coal and petroleum, are **carcinogenic** (cancer-causing)."],
    },
    {
      type: "chat",
      messages: [
        "A safety note from NCERT: benzene and polynuclear hydrocarbons (with more than two fused rings) are toxic, and several cause cancer. They form when coal, tobacco and other organic matter burn incompletely, and some enter the body and damage DNA.",
      ],
    },
    {
      type: "worked",
      problem: "Give the main products: (a) benzene + $\\ce{CH3Cl}$, anhydrous $\\ce{AlCl3}$; (b) toluene + $\\ce{Br2}$, $\\ce{FeBr3}$; (c) nitrobenzene + $\\ce{Br2}$, $\\ce{FeBr3}$.",
      steps: [
        "(a) Friedel–Crafts alkylation: $\\ce{AlCl3}$ makes the electrophile $\\ce{CH3+}$, which substitutes an H: **toluene**, $\\ce{C6H5CH3}$.",
        "(b) $\\ce{CH3}$ is ortho/para directing (and activating): **o-bromotoluene** and **p-bromotoluene**.",
        "(c) $\\ce{NO2}$ is meta directing (and deactivating): **m-bromonitrobenzene**.",
      ],
      answer: "(a) Toluene; (b) o- and p-bromotoluene; (c) m-bromonitrobenzene. The group already on the ring decides where the next one goes.",
    },
    {
      type: "explain-it",
      id: "aromatic-reactions.explain-oh",
      prompt: "Why is –OH an ortho/para directing and activating group in phenol?",
      modelAnswer:
        "The oxygen of –OH has lone pairs that it donates into the ring by resonance (+R effect). This increases the electron density of the ring, especially at the ortho and para positions (as shown by resonance structures with a negative charge there). So electrophiles attack faster (activating) and mainly at the ortho and para positions.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "1-mark",
          kind: "written",
          id: "aromatic-reactions.exam-nitration",
          question: "What is the electrophile in the nitration of benzene, and how is it formed?",
          modelAnswer: "The nitronium ion, NO₂⁺, formed from conc. HNO₃ and conc. H₂SO₄: HNO₃ + 2H₂SO₄ → NO₂⁺ + H₃O⁺ + 2HSO₄⁻.",
        },
        {
          format: "assertion-reason",
          kind: "mcq",
          id: "aromatic-reactions.exam-ar-substitution",
          question:
            "**Assertion (A):** Benzene undergoes substitution rather than addition reactions.\n**Reason (R):** Substitution keeps the stable delocalised π system intact.",
          options: ar(0, ["Correct.", "R explains A.", "R is true.", "A is true."]),
        },
        {
          format: "short-answer",
          kind: "written",
          id: "aromatic-reactions.exam-fc",
          question: "Write equations for Friedel–Crafts alkylation and acylation of benzene.",
          modelAnswer:
            "Alkylation: C₆H₆ + CH₃Cl → (anhyd. AlCl₃) C₆H₅CH₃ (toluene) + HCl.\nAcylation: C₆H₆ + CH₃COCl → (anhyd. AlCl₃) C₆H₅COCH₃ (acetophenone) + HCl.",
        },
        {
          format: "challenge",
          kind: "mcq",
          id: "aromatic-reactions.exam-order",
          question: "Which undergoes nitration most easily?",
          options: [
            { text: "Toluene", correct: true, feedback: "Yes. –CH₃ is activating (+I, hyperconjugation)." },
            { text: "Benzene", feedback: "Benzene is less reactive than toluene, which has an activating group." },
            { text: "Nitrobenzene", feedback: "–NO₂ strongly deactivates the ring." },
            { text: "m-Dinitrobenzene", feedback: "Two –NO₂ groups make it the least reactive." },
          ],
        },
      ],
    },
    {
      type: "cheatsheet",
      definitions: [
        { term: "Electrophilic substitution", meaning: "An electrophile replaces an H atom on an aromatic ring, keeping the ring aromatic." },
        { term: "Arenium ion (σ-complex)", meaning: "Resonance-stabilised carbocation intermediate formed when an electrophile attacks the ring." },
        { term: "Directive influence", meaning: "The effect of a substituent already present on where (and how fast) further substitution occurs." },
      ],
      points: [
        "Nitration: conc. HNO₃ + conc. H₂SO₄ (NO₂⁺). Halogenation: X₂ + anhyd. FeX₃. Sulphonation: oleum.",
        "Friedel–Crafts: alkylation (RCl/AlCl₃), acylation (RCOCl/AlCl₃).",
        "Steps: electrophile → arenium ion → loss of H⁺.",
        "Addition only under drastic conditions: H₂/Ni → cyclohexane; Cl₂/UV → C₆H₆Cl₆ (gammaxene).",
        "o/p + activating: –OH, –NH₂, –OCH₃, –CH₃. meta + deactivating: –NO₂, –CN, –CHO, –COOH, –SO₃H.",
        "Halogens: o/p directing but deactivating.",
        "Polynuclear hydrocarbons from incomplete combustion are carcinogenic.",
      ],
      mistakes: [
        "Don't forget 'anhydrous' AlCl₃.",
        "Don't call halogens activating; they're deactivating but o/p-directing.",
      ],
      examTips: [
        "Use anhydrous AlCl₃/FeCl₃ in equations; examiners check the word 'anhydrous'.",
        "Halogens are the classic exception to 'o/p = activating'.",
      ],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "aromatic-reactions.p-es",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "Benzene's typical reactions are",
      "options": [
        {
          "text": "nucleophilic addition",
          "feedback": "The ring is electron-rich."
        },
        {
          "text": "electrophilic addition",
          "feedback": "Addition would destroy the aromatic system."
        },
        {
          "text": "elimination",
          "feedback": "It's substitution."
        },
        {
          "text": "electrophilic substitution",
          "correct": true,
          "feedback": "Substitution keeps the aromatic ring."
        }
      ]
    },
    {
      "id": "aromatic-reactions.p-chlorination",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "Write the equation for the chlorination of benzene in the presence of anhydrous $\\ce{FeCl3}$. What does the $\\ce{FeCl3}$ do?",
      "modelAnswer": "Benzene reacts with chlorine to give chlorobenzene and hydrogen chloride: $\\ce{C6H6 + Cl2 ->[FeCl3] C6H5Cl + HCl}$.\nIron(III) chloride is a Lewis acid that polarises the chlorine molecule, producing the electrophile $\\ce{Cl+}$."
    },
    {
      "id": "aromatic-reactions.p-es-mechanism",
      "kind": "written",
      "marks": 5,
      "level": "easy",
      "question": "Explain the three steps of electrophilic substitution in benzene, using chlorination as the example. Also write the equation for the sulfonation of benzene.",
      "modelAnswer": "Step 1: the electrophile forms; anhydrous $\\ce{FeCl3}$ reacts with chlorine to give $\\ce{Cl+}$ and $\\ce{FeCl4-}$.\nStep 2: the electrophile attacks the π electrons of the ring, forming a carbocation (the arenium ion or σ-complex) in which one carbon is sp³.\nStep 3: the $\\ce{FeCl4-}$ ion removes a proton from that carbon, restoring the aromatic ring and giving chlorobenzene, HCl and $\\ce{FeCl3}$.\nSubstitution rather than addition happens because losing the proton gets back the stable aromatic system.\nSulfonation: heating benzene with fuming sulfuric acid gives benzenesulfonic acid: $\\ce{C6H6 + H2SO4 -> C6H5SO3H + H2O}$."
    },
    {
      "id": "aromatic-reactions.p-methyl-dir",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "In toluene, the methyl group is",
      "options": [
        {
          "text": "deactivating and meta-directing",
          "feedback": "That's –NO₂."
        },
        {
          "text": "deactivating and ortho/para-directing",
          "feedback": "That's halogens."
        },
        {
          "text": "activating and meta-directing",
          "feedback": "Activators direct ortho/para."
        },
        {
          "text": "activating and ortho/para-directing",
          "correct": true,
          "feedback": "It releases electrons into the ring."
        }
      ]
    },
    {
      "id": "aromatic-reactions.p-ar-toluene-bp",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "**Assertion (A):** The methyl group in toluene is ortho/para-directing.\n**Reason (R):** Toluene has a higher boiling point than benzene.",
      "options": [
        {
          "text": "Both A and R are true, and R is the correct explanation of A.",
          "feedback": "R is true, but boiling point has nothing to do with directing effects."
        },
        {
          "text": "Both A and R are true, but R is not the correct explanation of A.",
          "correct": true,
          "feedback": "Correct. Both are true, but R doesn't explain A."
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
      "id": "aromatic-reactions.p-fc-alkyl",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "Write the equation for the Friedel–Crafts alkylation of benzene with chloromethane. What is the role of anhydrous $\\ce{AlCl3}$?",
      "modelAnswer": "Benzene reacts with chloromethane to give toluene and hydrogen chloride: $\\ce{C6H6 + CH3Cl ->[AlCl3] C6H5CH3 + HCl}$.\nAluminium chloride is a Lewis acid that pulls the chlorine away from chloromethane, producing the electrophile $\\ce{CH3+}$."
    },
    {
      "id": "aromatic-reactions.p-case-fc",
      "kind": "case",
      "marks": 4,
      "level": "average",
      "passage": "In Friedel–Crafts alkylation, benzene reacts with an alkyl halide in the presence of anhydrous $\\ce{AlCl3}$, for example $\\ce{C6H6 + C2H5Cl -> C6H5C2H5 + HCl}$.",
      "parts": [
        {
          "kind": "mcq",
          "id": "aromatic-reactions.p-case-fc-1",
          "question": "The electrophile in this reaction is",
          "options": [
            {
              "text": "$\\ce{Cl+}$",
              "feedback": "That's for chlorination."
            },
            {
              "text": "$\\ce{AlCl4-}$",
              "feedback": "That's the counter-ion."
            },
            {
              "text": "$\\ce{C2H5-}$",
              "feedback": "It's a cation."
            },
            {
              "text": "$\\ce{C2H5+}$",
              "correct": true,
              "feedback": "Formed when AlCl₃ takes Cl⁻."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "aromatic-reactions.p-case-fc-2",
          "question": "The product is",
          "options": [
            {
              "text": "chlorobenzene",
              "feedback": "The alkyl group adds."
            },
            {
              "text": "styrene",
              "feedback": "It's ethylbenzene."
            },
            {
              "text": "ethylbenzene",
              "correct": true,
              "feedback": "An ethyl group replaces one H."
            },
            {
              "text": "toluene",
              "feedback": "That's methylbenzene."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "aromatic-reactions.p-case-fc-3",
          "question": "The $\\ce{AlCl3}$ must be anhydrous because",
          "options": [
            {
              "text": "the reaction needs steam",
              "feedback": "It must be dry."
            },
            {
              "text": "benzene dissolves in water",
              "feedback": "It doesn't, and that's not the reason."
            },
            {
              "text": "water would react with it and destroy the catalyst",
              "correct": true,
              "feedback": "AlCl₃ hydrolyses."
            },
            {
              "text": "water is an electrophile",
              "feedback": "It would hydrolyse AlCl₃."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "aromatic-reactions.p-case-fc-4",
          "question": "A problem with Friedel–Crafts alkylation is that",
          "options": [
            {
              "text": "it needs light",
              "feedback": "It needs AlCl₃."
            },
            {
              "text": "it gives addition products",
              "feedback": "It's substitution."
            },
            {
              "text": "it never works",
              "feedback": "It works, but over-reacts."
            },
            {
              "text": "more than one alkyl group can be added",
              "correct": true,
              "feedback": "The alkylated product is more reactive."
            }
          ]
        }
      ]
    },
    {
      "id": "aromatic-reactions.p-fc-full",
      "kind": "written",
      "marks": 5,
      "level": "average",
      "question": "(a) Describe the Friedel–Crafts alkylation of benzene with chloroethane, with the equation. (b) Explain the mechanism in three steps. (c) Give one limitation of the reaction.",
      "modelAnswer": "(a) Benzene heated with chloroethane and anhydrous aluminium chloride gives ethylbenzene: $\\ce{C6H6 + C2H5Cl ->[AlCl3] C6H5C2H5 + HCl}$.\n(b) First, aluminium chloride removes a chloride ion from chloroethane, forming the ethyl cation electrophile and $\\ce{AlCl4-}$.\nNext, the ethyl cation attacks the π electrons of the ring, forming a carbocation intermediate (the arenium ion).\nFinally, $\\ce{AlCl4-}$ removes a proton from the ring, restoring the aromatic system and regenerating $\\ce{AlCl3}$.\n(c) The ethyl group activates the ring, so the product reacts further and polyalkylated benzenes form as by-products."
    },
    {
      "id": "aromatic-reactions.p-most-reactive",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "Which is most reactive towards electrophilic substitution?",
      "options": [
        {
          "text": "Toluene",
          "feedback": "–OH activates more than –CH₃."
        },
        {
          "text": "Nitrobenzene",
          "feedback": "–NO₂ deactivates the ring."
        },
        {
          "text": "Benzene",
          "feedback": "Phenol and toluene are more reactive."
        },
        {
          "text": "Phenol",
          "correct": true,
          "feedback": "–OH strongly activates the ring."
        }
      ]
    },
    {
      "id": "aromatic-reactions.p-ar-poly",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "**Assertion (A):** Friedel–Crafts alkylation often gives polyalkylated products.\n**Reason (R):** An alkyl group activates the ring, so the product reacts faster than benzene.",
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
      "id": "aromatic-reactions.p-phenol-br",
      "kind": "written",
      "marks": 2,
      "level": "difficult",
      "question": "Benzene needs $\\ce{FeBr3}$ to react with bromine, but phenol reacts with bromine water at room temperature without a catalyst. Explain.",
      "modelAnswer": "The –OH group of phenol donates a lone pair into the ring by resonance, making the ring much richer in electrons than benzene.\nThis strongly activated ring can attack the weakly polarised bromine molecule directly, so no Lewis acid is needed (and 2,4,6-tribromophenol forms)."
    },
    {
      "id": "aromatic-reactions.p-directing",
      "kind": "written",
      "marks": 3,
      "level": "difficult",
      "question": "Explain why –OH and –CH₃ groups direct incoming electrophiles to the ortho and para positions of benzene, while an –NO₂ group directs them to the meta position.",
      "modelAnswer": "Groups such as –OH (by resonance) and –CH₃ (by +I effect and hyperconjugation) push electron density into the ring, mostly at the ortho and para positions.\nSo an electrophile attacks those electron-rich positions, and these groups also make the ring more reactive.\nThe –NO₂ group withdraws electrons by resonance, mainly from the ortho and para positions, so the meta position is left relatively richer and is attacked."
    },
    {
      "id": "aromatic-reactions.p-case-directing",
      "kind": "case",
      "marks": 4,
      "level": "difficult",
      "passage": "Groups already on a benzene ring decide where the next group goes. Electron-donating groups (–OH, –NH₂, –CH₃) direct ortho/para and activate the ring; most electron-withdrawing groups (–NO₂, –CHO, –COOH) direct meta and deactivate it. Halogens deactivate but direct ortho/para.",
      "parts": [
        {
          "kind": "mcq",
          "id": "aromatic-reactions.p-case-directing-1",
          "question": "Chlorination of toluene gives mainly",
          "options": [
            {
              "text": "o- and p-chlorotoluene",
              "correct": true,
              "feedback": "–CH₃ is ortho/para-directing."
            },
            {
              "text": "m-chlorotoluene",
              "feedback": "–CH₃ doesn't direct meta."
            },
            {
              "text": "benzyl chloride",
              "feedback": "That's side-chain chlorination in light."
            },
            {
              "text": "chlorobenzene",
              "feedback": "The methyl stays."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "aromatic-reactions.p-case-directing-2",
          "question": "Bromination of benzaldehyde (with $\\ce{FeBr3}$) gives mainly",
          "options": [
            {
              "text": "p-bromobenzaldehyde",
              "feedback": "–CHO directs meta."
            },
            {
              "text": "m-bromobenzaldehyde",
              "correct": true,
              "feedback": "–CHO is meta-directing."
            },
            {
              "text": "o-bromobenzaldehyde",
              "feedback": "–CHO directs meta."
            },
            {
              "text": "bromobenzene",
              "feedback": "The CHO stays."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "aromatic-reactions.p-case-directing-3",
          "question": "Chlorobenzene reacts with electrophiles",
          "options": [
            {
              "text": "not at all",
              "feedback": "It reacts, just slowly."
            },
            {
              "text": "faster than benzene, at ortho/para",
              "feedback": "Halogens deactivate."
            },
            {
              "text": "faster than benzene, at meta",
              "feedback": "Halogens deactivate."
            },
            {
              "text": "more slowly than benzene, at ortho and para positions",
              "correct": true,
              "feedback": "Halogens deactivate but direct o/p."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "aromatic-reactions.p-case-directing-4",
          "question": "Which is least reactive towards electrophilic substitution?",
          "options": [
            {
              "text": "Aniline",
              "feedback": "–NH₂ strongly activates."
            },
            {
              "text": "Benzene",
              "feedback": "Benzoic acid is less reactive."
            },
            {
              "text": "Toluene",
              "feedback": "–CH₃ activates."
            },
            {
              "text": "Benzoic acid",
              "correct": true,
              "feedback": "–COOH withdraws electrons."
            }
          ]
        }
      ]
    },
    {
      "id": "aromatic-reactions.p-from-benzene",
      "kind": "written",
      "marks": 5,
      "level": "difficult",
      "question": "How would you convert benzene into: (a) toluene, (b) chlorobenzene, (c) benzenesulfonic acid, (d) cyclohexane, (e) benzene hexachloride? Give the reagents and conditions.",
      "modelAnswer": "(a) Toluene: Friedel–Crafts alkylation with chloromethane and anhydrous aluminium chloride.\n(b) Chlorobenzene: chlorine with anhydrous iron(III) chloride as catalyst, in the dark.\n(c) Benzenesulfonic acid: heating benzene with fuming sulfuric acid (oleum).\n(d) Cyclohexane: hydrogen over a nickel catalyst at high temperature and pressure, adding three molecules of $\\ce{H2}$.\n(e) Benzene hexachloride ($\\ce{C6H6Cl6}$): chlorine in bright ultraviolet light, which adds three molecules of $\\ce{Cl2}$."
    },
  ],
  // practice-bank:end
};
