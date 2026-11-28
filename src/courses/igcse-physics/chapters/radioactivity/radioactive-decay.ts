import type { Topic } from "../../schema";

export const radioactiveDecay: Topic = {
  id: "radioactive-decay",
  title: "Radioactive decay and decay equations",
  summary: "Radium turns into radon, and carbon-14 into nitrogen-14, by themselves. What radioactive decay is, why elements change, and (Extended) why nuclei decay and how to write decay equations.",
  minutes: 16,
  screens: [
    {
      type: "hook",
      messages: ["Radon gas seeps out of granite rocks. It comes from radium atoms in the rock, which keep turning into radon by themselves."],
      question: {
        kind: "mcq",
        id: "radioactive-decay.radium",
        question: "How can one element turn into another?",
        options: [
          { text: "Its nucleus emits a particle, changing its number of protons", correct: true, feedback: "Yes. A different proton number means a different element." },
          { text: "Its electrons rearrange", feedback: "That's chemistry; the element stays the same." },
          { text: "It reacts with oxygen", feedback: "Chemical reactions don't change elements." },
        ],
      },
    },
    {
      type: "name-it",
      term: "Radioactive decay",
      statement: "A change in an unstable nucleus that can result in the emission of α-particles or β-particles and/or γ-radiation. Decay is spontaneous (not affected by temperature or chemical changes) and random: you can't predict which nucleus will decay next or when.",
    },
    {
      type: "chat",
      messages: [
        "During **α-decay** or **β-decay**, the number of protons changes, so the nucleus becomes a nucleus of a **different element**. γ-emission alone doesn't change the element: it just carries away energy.",
        "**Extended: why are some isotopes radioactive?** A nucleus may be unstable because it has **too many neutrons** (an excess of neutrons) or because it is **too heavy** (too many nucleons). Decay makes the nucleus **more stable**.",
      ],
    },
    {
      type: "chat",
      messages: [
        "**Extended: what each decay does to the nucleus.**\n- **α-decay**: loses 2 protons and 2 neutrons: A falls by 4, Z falls by 2. Helps very heavy nuclei.\n- **β-decay**: a **neutron changes into a proton and an electron**; the electron is emitted. A stays the same, Z rises by 1. This reduces the number of excess neutrons.\n- **γ-emission**: A and Z don't change; the nucleus loses energy.",
        "**Extended: decay equations** use nuclide notation; the top and bottom numbers must balance. α is written $^{4}_{2}\\alpha$ (or $^{4}_{2}\\mathrm{He}$), β is $^{0}_{-1}\\beta$ (or $^{0}_{-1}\\mathrm{e}$), and γ is $^{0}_{0}\\gamma$.",
      ],
    },
    {
      type: "worked",
      problem: "**Extended:** radium-226 ($^{226}_{88}\\mathrm{Ra}$) decays by emitting an α-particle. Write the decay equation. (Radon is Rn.)",
      steps: ["A: 226 − 4 = 222. Z: 88 − 2 = 86.", "$^{226}_{88}\\mathrm{Ra} \\rightarrow {}^{222}_{86}\\mathrm{Rn} + {}^{4}_{2}\\alpha$"],
      answer: "$^{226}_{88}\\mathrm{Ra} \\rightarrow {}^{222}_{86}\\mathrm{Rn} + {}^{4}_{2}\\alpha$",
    },
    {
      type: "worked",
      problem: "**Extended:** carbon-14 ($^{14}_{6}\\mathrm{C}$) decays by β-emission. Write the decay equation. (Nitrogen is N.)",
      steps: ["A stays 14. Z: 6 + 1 = 7 (a neutron became a proton).", "$^{14}_{6}\\mathrm{C} \\rightarrow {}^{14}_{7}\\mathrm{N} + {}^{0}_{-1}\\beta$"],
      answer: "$^{14}_{6}\\mathrm{C} \\rightarrow {}^{14}_{7}\\mathrm{N} + {}^{0}_{-1}\\beta$",
    },
    {
      type: "trap",
      messages: ["**Extended:** a student says that in β-decay the nucleon number falls by one, because an electron leaves the nucleus."],
      question: {
        kind: "mcq",
        id: "radioactive-decay.beta-a",
        question: "What happens to the nucleon number in β-decay?",
        options: [
          { text: "It stays the same: a neutron becomes a proton, so the total number of nucleons is unchanged", correct: true, feedback: "Yes. Z rises by 1; A doesn't change." },
          { text: "It falls by 1", feedback: "That's the trap: an electron isn't a nucleon." },
          { text: "It falls by 4", feedback: "That's α-decay." },
          { text: "It rises by 1", feedback: "Z rises by 1; A stays the same." },
        ],
      },
    },
    {
      type: "explain-it",
      id: "radioactive-decay.teach",
      prompt: "Teach it (Extended): explain what happens to the proton number and nucleon number of a nucleus in α-decay, β-decay and γ-emission, and why the element changes in two of them.",
      modelAnswer:
        "In α-decay the nucleus loses an α-particle (2 protons and 2 neutrons), so the nucleon number falls by 4 and the proton number by 2. In β-decay a neutron turns into a proton and an electron, and the electron is emitted, so the nucleon number stays the same and the proton number rises by 1. In γ-emission only energy is lost, so neither number changes. The element depends on the proton number, so it changes in α- and β-decay but not in γ-emission.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "mcq",
          kind: "mcq",
          id: "radioactive-decay.exam-random",
          question: "Which statement about radioactive decay is correct?",
          options: [
            { text: "It is spontaneous and random", correct: true, feedback: "Yes." },
            { text: "It speeds up when the source is heated", feedback: "Temperature doesn't affect it." },
            { text: "It can be predicted for each nucleus", feedback: "It's random." },
            { text: "It only happens in sunlight", feedback: "It happens regardless of conditions." },
          ],
        },
        {
          format: "structured",
          kind: "written",
          id: "radioactive-decay.exam-equation",
          question: "**Extended:** strontium-90 ($^{90}_{38}\\mathrm{Sr}$) decays by β-emission to yttrium (Y). Write the decay equation. [2]",
          modelAnswer: "$^{90}_{38}\\mathrm{Sr} \\rightarrow {}^{90}_{39}\\mathrm{Y}$\n$+ {}^{0}_{-1}\\beta$ (numbers balanced: 90 = 90 + 0, 38 = 39 − 1).",
        },
      ],
    },
    {
      type: "cheatsheet",
      definitions: [{ term: "Radioactive decay", meaning: "A change in an unstable nucleus, emitting α, β and/or γ; spontaneous and random." }],
      points: [
        "α- or β-decay changes the element; γ doesn't.",
        "Extended: unstable because of excess neutrons and/or being too heavy; decay increases stability.",
        "Extended: α: A − 4, Z − 2. β: A same, Z + 1 (neutron → proton + electron). γ: no change.",
        "Extended: α = ⁴₂α (⁴₂He), β = ⁰₋₁β (⁰₋₁e), γ = ⁰₀γ.",
      ],
      mistakes: ["In β-decay Z goes up, not down.", "Balance both the top and bottom numbers."],
      examTips: ["Look up the new element from its proton number, which the question usually gives."],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "radioactive-decay.p-element",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "During alpha decay, what happens to the nucleus?",
      "options": [
        {
          "text": "It becomes an electron",
          "feedback": "It becomes a different nucleus."
        },
        {
          "text": "It gains protons",
          "feedback": "It loses 2 protons."
        },
        {
          "text": "It becomes a nucleus of a different element",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "It stays the same element",
          "feedback": "Its proton number changes."
        }
      ]
    },
    {
      "id": "radioactive-decay.p-unstable",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "Which nuclei undergo radioactive decay?",
      "options": [
        {
          "text": "All nuclei",
          "feedback": "Only unstable ones."
        },
        {
          "text": "Only nuclei with no neutrons",
          "feedback": "Unstable nuclei."
        },
        {
          "text": "Only heated nuclei",
          "feedback": "Temperature doesn't matter."
        },
        {
          "text": "Unstable nuclei",
          "correct": true,
          "feedback": "Yes."
        }
      ]
    },
    {
      "id": "radioactive-decay.p-def-decay",
      "kind": "written",
      "marks": 1,
      "level": "easy",
      "question": "State what is meant by radioactive decay.",
      "modelAnswer": "A change in an unstable nucleus that results in the emission of α-particles, β-particles and/or γ-radiation.",
      "form": "definition"
    },
    {
      "id": "radioactive-decay.p-beta-change",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "**Extended:** what happens inside the nucleus during β-decay?",
      "options": [
        {
          "text": "Two protons and two neutrons leave",
          "feedback": "That's α-decay."
        },
        {
          "text": "A proton changes into a neutron",
          "feedback": "The other way round."
        },
        {
          "text": "A neutron changes into a proton and an electron",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "An electron from an orbit is captured",
          "feedback": "A neutron changes into a proton."
        }
      ],
      "extended": true
    },
    {
      "id": "radioactive-decay.p-alpha-numbers",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "**Extended:** a nucleus emits an α-particle. How do its nucleon number A and proton number Z change?",
      "options": [
        {
          "text": "A stays the same and Z increases by 1",
          "feedback": "That's β-decay."
        },
        {
          "text": "A decreases by 4 and Z decreases by 2",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "A decreases by 2 and Z decreases by 4",
          "feedback": "Swapped."
        },
        {
          "text": "Neither changes",
          "feedback": "That's γ."
        }
      ],
      "extended": true
    },
    {
      "id": "radioactive-decay.p-gamma-change",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "**Extended:** what happens to the nucleus when it emits γ-radiation?",
      "options": [
        {
          "text": "It becomes a different element",
          "feedback": "γ doesn't change the element."
        },
        {
          "text": "A decreases by 4",
          "feedback": "That's α."
        },
        {
          "text": "It loses energy; A and Z don't change",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "Z increases by 1",
          "feedback": "That's β."
        }
      ],
      "extended": true
    },
    {
      "id": "radioactive-decay.p-why-unstable",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "**Extended:** why are some isotopes radioactive?",
      "options": [
        {
          "text": "Their nuclei have too many neutrons and/or are too heavy",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "They are too hot",
          "feedback": "Temperature doesn't matter."
        },
        {
          "text": "They have too many electrons",
          "feedback": "Electrons don't make nuclei unstable."
        },
        {
          "text": "They have no neutrons",
          "feedback": "Excess neutrons cause instability."
        }
      ],
      "extended": true
    },
    {
      "id": "radioactive-decay.p-def-random",
      "kind": "written",
      "marks": 1,
      "level": "average",
      "question": "Explain what is meant by saying radioactive decay is random.",
      "modelAnswer": "It is not possible to predict which nucleus will decay next, or when.",
      "form": "definition"
    },
    {
      "id": "radioactive-decay.p-short-element",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "Explain why the element changes when a nucleus emits an α-particle but not when it emits γ-radiation.",
      "modelAnswer": "α-emission removes 2 protons, so the proton number (and so the element) changes.\nγ-emission doesn't change the number of protons; only energy is lost.",
      "form": "short"
    },
    {
      "id": "radioactive-decay.p-calc-alpha",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "**Extended:** $^{238}_{92}\\mathrm{U}$ decays by α-emission to thorium (Th). Find the nucleon number and proton number of the thorium nucleus.",
      "modelAnswer": "Nucleon number = 238 − 4 = 234.\nProton number = 92 − 2 = 90.",
      "form": "calculation",
      "extended": true,
      "calc": {
        "answers": [
          {
            "label": "Nucleon number",
            "value": 234.0
          },
          {
            "label": "Proton number",
            "value": 90.0
          }
        ]
      }
    },
    {
      "id": "radioactive-decay.p-desc-decays",
      "kind": "written",
      "marks": 4,
      "level": "average",
      "question": "**Extended:** describe the effect of α-decay, β-decay and γ-emission on the nucleus.",
      "modelAnswer": "α-decay: the nucleus loses 2 protons and 2 neutrons (A − 4, Z − 2); it becomes a different element.\nβ-decay: a neutron changes into a proton and an electron, which is emitted (A unchanged, Z + 1).\nγ-emission: only energy is emitted; A and Z don't change.\nEach makes the nucleus more stable (β reduces the number of excess neutrons).",
      "form": "descriptive",
      "extended": true
    },
    {
      "id": "radioactive-decay.p-st-equation",
      "kind": "case",
      "marks": 5,
      "level": "average",
      "passage": "**Extended:** radon-222 ($^{222}_{86}\\mathrm{Rn}$) decays by emitting an α-particle to form polonium (Po).",
      "parts": [
        {
          "kind": "written",
          "id": "radioactive-decay.p-st-equation-1",
          "question": "Write the decay equation.",
          "modelAnswer": "$^{222}_{86}\\mathrm{Rn} \\rightarrow {}^{218}_{84}\\mathrm{Po}$\n$+ {}^{4}_{2}\\alpha$.",
          "marks": 2
        },
        {
          "kind": "written",
          "id": "radioactive-decay.p-st-equation-2",
          "question": "Explain why radon gas in homes is a health risk.",
          "modelAnswer": "It is breathed in, so its α-particles are emitted inside the lungs.\nα is strongly ionising and can damage cells (causing cancer).",
          "marks": 2
        },
        {
          "kind": "mcq",
          "id": "radioactive-decay.p-st-equation-3",
          "question": "Which describes radioactive decay?",
          "options": [
            {
              "text": "Predictable for each nucleus",
              "feedback": "It's random."
            },
            {
              "text": "Only in sunlight",
              "feedback": "No."
            },
            {
              "text": "Spontaneous and random",
              "correct": true,
              "feedback": "Yes."
            },
            {
              "text": "Caused by heating",
              "feedback": "Heating has no effect."
            }
          ]
        }
      ],
      "form": "structured",
      "extended": true
    },
    {
      "id": "radioactive-decay.p-beta-eq",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "**Extended:** $^{131}_{53}\\mathrm{I}$ decays by β-emission to xenon (Xe). Which equation is correct?",
      "options": [
        {
          "text": "$^{131}_{53}\\mathrm{I} \\rightarrow {}^{127}_{51}\\mathrm{Xe} + {}^{4}_{2}\\alpha$",
          "feedback": "That's α-decay."
        },
        {
          "text": "$^{131}_{53}\\mathrm{I} \\rightarrow {}^{130}_{54}\\mathrm{Xe} + {}^{0}_{-1}\\beta$",
          "feedback": "A doesn't change in β-decay."
        },
        {
          "text": "$^{131}_{53}\\mathrm{I} \\rightarrow {}^{131}_{52}\\mathrm{Xe} + {}^{0}_{-1}\\beta$",
          "feedback": "Z rises in β-decay."
        },
        {
          "text": "$^{131}_{53}\\mathrm{I} \\rightarrow {}^{131}_{54}\\mathrm{Xe} + {}^{0}_{-1}\\beta$",
          "correct": true,
          "feedback": "Yes. A stays 131; Z rises to 54."
        }
      ],
      "extended": true
    },
    {
      "id": "radioactive-decay.p-series",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "**Extended:** a nucleus undergoes one α-decay followed by two β-decays. What is the overall change in Z?",
      "options": [
        {
          "text": "+2",
          "feedback": "α subtracts 2."
        },
        {
          "text": "No change",
          "correct": true,
          "feedback": "Yes. −2 then +1 +1."
        },
        {
          "text": "−2",
          "feedback": "The two β-decays add 2."
        },
        {
          "text": "−4",
          "feedback": "That's the change in A."
        }
      ],
      "extended": true
    },
    {
      "id": "radioactive-decay.p-excess",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "**Extended:** a nucleus has many more neutrons than are needed for stability. Which decay is it most likely to undergo?",
      "options": [
        {
          "text": "γ only",
          "feedback": "γ doesn't change the neutron number."
        },
        {
          "text": "α-decay",
          "feedback": "α suits very heavy nuclei."
        },
        {
          "text": "None",
          "feedback": "It is unstable."
        },
        {
          "text": "β-decay",
          "correct": true,
          "feedback": "Yes. A neutron becomes a proton, reducing the excess."
        }
      ],
      "extended": true
    },
    {
      "id": "radioactive-decay.p-def-beta-change",
      "kind": "written",
      "marks": 1,
      "level": "difficult",
      "question": "**Extended:** state the change in the nucleus during β-emission.",
      "modelAnswer": "A neutron changes into a proton and an electron (the electron is emitted).",
      "form": "definition",
      "extended": true
    },
    {
      "id": "radioactive-decay.p-short-stable",
      "kind": "written",
      "marks": 2,
      "level": "difficult",
      "question": "**Extended:** explain how β-decay makes a nucleus with excess neutrons more stable.",
      "modelAnswer": "A neutron changes into a proton (and an electron is emitted).\nThis reduces the number of excess neutrons, moving the nucleus towards a stable neutron-to-proton balance.",
      "form": "short",
      "extended": true
    },
    {
      "id": "radioactive-decay.p-calc-chain",
      "kind": "written",
      "marks": 3,
      "level": "difficult",
      "question": "**Extended:** $^{232}_{90}\\mathrm{Th}$ decays by α-emission, then the product decays by β-emission twice. Find the nucleon number and proton number of the final nucleus.",
      "modelAnswer": "After α: A = 228, Z = 88.\nEach β: Z rises by 1, A stays the same.\nFinal: A = 228, Z = 90.",
      "form": "calculation",
      "extended": true,
      "calc": {
        "answers": [
          {
            "label": "Nucleon number",
            "value": 228.0
          },
          {
            "label": "Proton number",
            "value": 90.0
          }
        ],
        "method": [
          {
            "text": "After the α-decay: A = 228, Z = 88",
            "value": 88.0
          }
        ]
      }
    },
    {
      "id": "radioactive-decay.p-desc-random",
      "kind": "written",
      "marks": 3,
      "level": "difficult",
      "question": "Explain what is meant by saying radioactive decay is spontaneous and random, and why the half-life of a large sample can still be measured precisely.",
      "modelAnswer": "Spontaneous: decay happens without any outside cause and isn't affected by temperature or chemical changes.\nRandom: you can't predict which nucleus will decay next, or when.\nBut a sample contains huge numbers of nuclei, so the fraction decaying in a given time is very predictable, giving a definite half-life.",
      "form": "descriptive"
    },
    {
      "id": "radioactive-decay.p-st-decay-chain",
      "kind": "case",
      "marks": 5,
      "level": "difficult",
      "passage": "**Extended:** bismuth-212 ($^{212}_{83}\\mathrm{Bi}$) can decay by β-emission to polonium (Po), which then decays by α-emission to lead (Pb).",
      "parts": [
        {
          "kind": "written",
          "id": "radioactive-decay.p-st-decay-chain-1",
          "question": "Find the nucleon and proton numbers of the polonium nucleus.",
          "modelAnswer": "A = 212, Z = 84.",
          "marks": 1
        },
        {
          "kind": "written",
          "id": "radioactive-decay.p-st-decay-chain-2",
          "question": "Write the equation for the α-decay of the polonium.",
          "modelAnswer": "$^{212}_{84}\\mathrm{Po} \\rightarrow {}^{208}_{82}\\mathrm{Pb}$\n$+ {}^{4}_{2}\\alpha$.",
          "marks": 2
        },
        {
          "kind": "written",
          "id": "radioactive-decay.p-st-decay-chain-3",
          "question": "State what happens inside the bismuth nucleus during the β-decay.",
          "modelAnswer": "A neutron changes into a proton and an electron; the electron is emitted.",
          "marks": 1
        },
        {
          "kind": "written",
          "id": "radioactive-decay.p-st-decay-chain-4",
          "question": "Explain why the lead produced may also emit γ-radiation.",
          "modelAnswer": "The new nucleus may be left with excess energy, which it gives out as γ.",
          "marks": 1
        }
      ],
      "form": "structured",
      "extended": true
    },
  ],
  // practice-bank:end
};
