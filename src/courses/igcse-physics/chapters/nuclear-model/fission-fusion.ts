import type { Topic } from "../../schema";

export const fissionFusion: Topic = {
  id: "fission-fusion",
  title: "Nuclear fission and fusion",
  summary: "Extended: nuclear power stations split heavy nuclei; the Sun joins light ones together. What fission and fusion are, their nuclide equations, and where the energy comes from.",
  minutes: 12,
  screens: [
    {
      type: "hook",
      messages: ["**Extended:** a nuclear power station gets its energy by splitting uranium nuclei. The Sun gets its energy by joining hydrogen nuclei together."],
      question: {
        kind: "mcq",
        id: "fission-fusion.both",
        question: "Can both splitting and joining nuclei release energy?",
        options: [
          { text: "Yes: splitting very heavy nuclei and joining very light ones both release energy", correct: true, feedback: "Yes. Fission and fusion both release energy." },
          { text: "No: only splitting releases energy", feedback: "The Sun shows that fusion releases energy too." },
          { text: "No: only joining releases energy", feedback: "Nuclear power stations use fission." },
        ],
      },
    },
    {
      type: "name-it",
      term: "Nuclear fission",
      statement: "Extended: the splitting of a large, heavy nucleus (such as uranium-235) into two smaller nuclei, usually after it absorbs a neutron. Two or three neutrons are also released, and energy is released.",
    },
    {
      type: "chat",
      messages: [
        "**Extended:** an example nuclide equation for fission:\n$^{1}_{0}\\mathrm{n} + {}^{235}_{92}\\mathrm{U} \\rightarrow {}^{141}_{56}\\mathrm{Ba} + {}^{92}_{36}\\mathrm{Kr} + 3\\,{}^{1}_{0}\\mathrm{n}$",
        "Check it: the top numbers balance (1 + 235 = 141 + 92 + 3) and so do the bottom numbers (0 + 92 = 56 + 36 + 0). The neutrons released can split more uranium nuclei: a chain reaction.",
      ],
    },
    {
      type: "name-it",
      term: "Nuclear fusion",
      statement: "Extended: the joining of two light nuclei (such as isotopes of hydrogen) to form a heavier nucleus, releasing energy. It needs extremely high temperatures and pressures, as in the centre of the Sun.",
    },
    {
      type: "chat",
      messages: [
        "**Extended:** an example nuclide equation for fusion:\n$^{2}_{1}\\mathrm{H} + {}^{3}_{1}\\mathrm{H} \\rightarrow {}^{4}_{2}\\mathrm{He} + {}^{1}_{0}\\mathrm{n}$",
        "**Mass and energy:** in both fission and fusion, the total mass of the particles after the reaction is slightly **less** than the total mass before. This \"missing\" mass has been converted into a large amount of **energy** (as kinetic energy of the products and as γ-radiation).",
      ],
    },
    {
      type: "trap",
      messages: ["**Extended:** a student says that in fission the products have more mass than the uranium nucleus because more particles come out."],
      question: {
        kind: "mcq",
        id: "fission-fusion.mass",
        question: "What's correct?",
        options: [
          { text: "The total mass after is slightly less; the lost mass is released as energy", correct: true, feedback: "Yes. The nucleon numbers balance, but the actual mass falls a little." },
          { text: "The total mass after is greater", feedback: "Mass decreases slightly." },
          { text: "The mass is exactly the same and no energy is released", feedback: "Energy is released because mass decreases." },
          { text: "All the mass is turned into energy", feedback: "Only a tiny fraction." },
        ],
      },
    },
    {
      type: "explain-it",
      id: "fission-fusion.teach",
      prompt: "Teach it (Extended): explain the difference between nuclear fission and nuclear fusion, give an example of where each happens, and say what happens to mass and energy.",
      modelAnswer:
        "Fission is the splitting of a large, heavy nucleus such as uranium-235 into two smaller nuclei, plus a few neutrons, after it absorbs a neutron. It happens in nuclear power stations. Fusion is the joining of two light nuclei, such as isotopes of hydrogen, to make a heavier nucleus such as helium; it happens in the Sun and other stars. In both, the total mass of the products is slightly less than the mass before, and this lost mass is released as a large amount of energy.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "mcq",
          kind: "mcq",
          id: "fission-fusion.exam-fusion",
          question: "**Extended:** which process powers the Sun?",
          options: [
            { text: "Fusion of hydrogen nuclei into helium", correct: true, feedback: "Yes." },
            { text: "Fission of uranium", feedback: "That's nuclear power stations." },
            { text: "Burning of hydrogen gas in oxygen", feedback: "It's nuclear fusion, not chemical burning." },
            { text: "Radioactive decay of helium", feedback: "Helium is the product of fusion." },
          ],
        },
        {
          format: "structured",
          kind: "written",
          id: "fission-fusion.exam-balance",
          question: "**Extended:** complete the fission equation by finding X: $^{1}_{0}\\mathrm{n} + {}^{235}_{92}\\mathrm{U} \\rightarrow {}^{144}_{56}\\mathrm{Ba} + {}^{A}_{Z}\\mathrm{X} + 2\\,{}^{1}_{0}\\mathrm{n}$. State A and Z. [2]",
          modelAnswer: "A: 1 + 235 = 144 + A + 2, so A = 90.\nZ: 0 + 92 = 56 + Z + 0, so Z = 36 (krypton).",
        },
      ],
    },
    {
      type: "cheatsheet",
      definitions: [
        { term: "Fission", meaning: "Extended: splitting a heavy nucleus into two smaller nuclei (plus neutrons), releasing energy." },
        { term: "Fusion", meaning: "Extended: joining two light nuclei into a heavier nucleus, releasing energy." },
      ],
      points: [
        "Extended: fission: nuclear power stations (uranium-235). Fusion: stars (hydrogen → helium).",
        "Extended: in both, mass after < mass before; the difference is released as energy.",
        "Extended: nuclide equations balance the top numbers and the bottom numbers.",
      ],
      mistakes: ["Fission splits; fusion joins.", "The nucleon numbers balance even though a little mass is lost."],
      examTips: ["Check both rows of numbers when completing a nuclide equation."],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "fission-fusion.p-fission-def",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "**Extended:** what is nuclear fission?",
      "options": [
        {
          "text": "The emission of an α-particle",
          "feedback": "That's α-decay."
        },
        {
          "text": "Burning uranium",
          "feedback": "It's a nuclear process."
        },
        {
          "text": "The joining of two light nuclei",
          "feedback": "That's fusion."
        },
        {
          "text": "The splitting of a heavy nucleus into two smaller nuclei",
          "correct": true,
          "feedback": "Yes."
        }
      ],
      "extended": true
    },
    {
      "id": "fission-fusion.p-short-fusion",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "**Extended:** state what is meant by nuclear fusion and where it happens naturally.",
      "modelAnswer": "The joining of two light nuclei to form a heavier nucleus (releasing energy).\nIn stars such as the Sun.",
      "form": "short",
      "extended": true
    },
    {
      "id": "fission-fusion.p-fission-products",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "**Extended:** what is released in the fission of uranium-235 as well as two smaller nuclei?",
      "options": [
        {
          "text": "Only light",
          "feedback": "Neutrons and energy."
        },
        {
          "text": "Two or three neutrons and energy",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "Protons only",
          "feedback": "Neutrons are released."
        },
        {
          "text": "Electrons and hydrogen",
          "feedback": "Neutrons and energy."
        }
      ],
      "extended": true
    },
    {
      "id": "fission-fusion.p-def-fission",
      "kind": "written",
      "marks": 1,
      "level": "average",
      "question": "**Extended:** define nuclear fission.",
      "modelAnswer": "The splitting of a large (heavy) nucleus into two smaller nuclei, releasing energy.",
      "form": "definition",
      "extended": true
    },
    {
      "id": "fission-fusion.p-short-energy",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "**Extended:** describe the mass and energy changes in nuclear fission.",
      "modelAnswer": "The total mass of the products is slightly less than the mass before.\nThe lost mass is released as (a large amount of) energy.",
      "form": "short",
      "extended": true
    },
    {
      "id": "fission-fusion.p-calc-balance",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "**Extended:** in the fusion reaction $^{2}_{1}\\mathrm{H} + {}^{2}_{1}\\mathrm{H} \\rightarrow {}^{3}_{2}\\mathrm{He} + {}^{A}_{Z}\\mathrm{X}$, find A and Z.",
      "modelAnswer": "A = 2 + 2 − 3 = 1.\nZ = 1 + 1 − 2 = 0 (X is a neutron).",
      "form": "calculation",
      "extended": true,
      "calc": {
        "answers": [
          {
            "label": "A",
            "value": 1.0
          },
          {
            "label": "Z",
            "value": 0.0
          }
        ]
      }
    },
    {
      "id": "fission-fusion.p-desc-fission",
      "kind": "written",
      "marks": 3,
      "level": "average",
      "question": "**Extended:** describe the process of nuclear fission of uranium-235.",
      "modelAnswer": "A neutron is absorbed by a uranium-235 nucleus, making it unstable.\nThe nucleus splits into two smaller nuclei (daughter nuclei) and releases two or three neutrons.\nEnergy is released (the products have slightly less mass); the neutrons can cause further fissions.",
      "form": "descriptive",
      "extended": true
    },
    {
      "id": "fission-fusion.p-st-fission",
      "kind": "case",
      "marks": 4,
      "level": "average",
      "passage": "**Extended:** in a nuclear reactor, $^{1}_{0}\\mathrm{n} + {}^{235}_{92}\\mathrm{U} \\rightarrow {}^{141}_{56}\\mathrm{Ba} + {}^{92}_{36}\\mathrm{Kr} + x\\,{}^{1}_{0}\\mathrm{n}$.",
      "parts": [
        {
          "kind": "written",
          "id": "fission-fusion.p-st-fission-1",
          "question": "Calculate x.",
          "modelAnswer": "1 + 235 = 141 + 92 + x, so x = 3.",
          "marks": 1,
          "calc": {
            "answers": [
              {
                "label": "x",
                "value": 3.0
              }
            ]
          }
        },
        {
          "kind": "written",
          "id": "fission-fusion.p-st-fission-2",
          "question": "State what happens to the total mass during the reaction.",
          "modelAnswer": "It decreases slightly.",
          "marks": 1
        },
        {
          "kind": "written",
          "id": "fission-fusion.p-st-fission-3",
          "question": "Explain how the neutrons released can lead to a chain reaction.",
          "modelAnswer": "Each fission releases neutrons.\nThese can be absorbed by other uranium nuclei, causing more fissions, and so on.",
          "marks": 2
        }
      ],
      "form": "structured",
      "extended": true
    },
    {
      "id": "fission-fusion.p-fusion-cond",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "**Extended:** why does fusion need extremely high temperatures?",
      "options": [
        {
          "text": "To make neutrons",
          "feedback": "It's to overcome the repulsion."
        },
        {
          "text": "The positive nuclei repel, so they must move very fast to get close enough to join",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "Fusion absorbs heat",
          "feedback": "Fusion releases energy."
        },
        {
          "text": "To melt the nuclei",
          "feedback": "Nuclei don't melt."
        }
      ],
      "extended": true
    },
    {
      "id": "fission-fusion.p-mass-defect",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "**Extended:** in a fusion reaction the nucleon numbers balance, yet energy is released. Where does the energy come from?",
      "options": [
        {
          "text": "Heat from the surroundings",
          "feedback": "Energy is released, not absorbed."
        },
        {
          "text": "Electrons are destroyed",
          "feedback": "It comes from a mass decrease."
        },
        {
          "text": "A small decrease in the total mass",
          "correct": true,
          "feedback": "Yes. Mass is converted to energy."
        },
        {
          "text": "Extra nucleons are created",
          "feedback": "The nucleon numbers balance."
        }
      ],
      "extended": true
    },
    {
      "id": "fission-fusion.p-which",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "**Extended:** which equation shows fusion?",
      "options": [
        {
          "text": "$^{14}_{6}\\mathrm{C} \\rightarrow {}^{14}_{7}\\mathrm{N} + {}^{0}_{-1}\\beta$",
          "feedback": "That's β-decay."
        },
        {
          "text": "$^{226}_{88}\\mathrm{Ra} \\rightarrow {}^{222}_{86}\\mathrm{Rn} + {}^{4}_{2}\\alpha$",
          "feedback": "That's α-decay."
        },
        {
          "text": "$^{2}_{1}\\mathrm{H} + {}^{3}_{1}\\mathrm{H} \\rightarrow {}^{4}_{2}\\mathrm{He} + {}^{1}_{0}\\mathrm{n}$",
          "correct": true,
          "feedback": "Yes. Two light nuclei join."
        },
        {
          "text": "$^{1}_{0}\\mathrm{n} + {}^{235}_{92}\\mathrm{U} \\rightarrow {}^{144}_{56}\\mathrm{Ba} + {}^{90}_{36}\\mathrm{Kr} + 2\\,{}^{1}_{0}\\mathrm{n}$",
          "feedback": "That's fission."
        }
      ],
      "extended": true
    },
    {
      "id": "fission-fusion.p-def-fusion",
      "kind": "written",
      "marks": 1,
      "level": "difficult",
      "question": "**Extended:** define nuclear fusion.",
      "modelAnswer": "The joining of two light nuclei to form a heavier nucleus, releasing energy.",
      "form": "definition",
      "extended": true
    },
    {
      "id": "fission-fusion.p-short-chain",
      "kind": "written",
      "marks": 2,
      "level": "difficult",
      "question": "**Extended:** explain why the fission of one uranium nucleus can lead to many more fissions.",
      "modelAnswer": "Each fission releases two or three neutrons.\nEach neutron can be absorbed by another uranium nucleus and cause it to split, giving a chain reaction.",
      "form": "short",
      "extended": true
    },
    {
      "id": "fission-fusion.p-calc-fission",
      "kind": "written",
      "marks": 2,
      "level": "difficult",
      "question": "**Extended:** $^{1}_{0}\\mathrm{n} + {}^{235}_{92}\\mathrm{U} \\rightarrow {}^{137}_{55}\\mathrm{Cs} + {}^{A}_{37}\\mathrm{Rb} + 2\\,{}^{1}_{0}\\mathrm{n}$. Calculate A, and check that the proton numbers balance.",
      "modelAnswer": "1 + 235 = 137 + A + 2, so A = 97.\nProtons: 0 + 92 = 55 + 37 + 0 = 92, so they balance.",
      "form": "calculation",
      "extended": true,
      "calc": {
        "answers": [
          {
            "label": "A",
            "value": 97.0
          },
          {
            "label": "Do the proton numbers balance?",
            "choices": [
              "Yes: 92 = 55 + 37",
              "No"
            ],
            "correct": 0
          }
        ]
      }
    },
    {
      "id": "fission-fusion.p-calc-fusion-he",
      "kind": "written",
      "marks": 2,
      "level": "difficult",
      "question": "**Extended:** two helium-3 nuclei fuse: $^{3}_{2}\\mathrm{He} + {}^{3}_{2}\\mathrm{He} \\rightarrow {}^{4}_{2}\\mathrm{He} + 2\\,{}^{A}_{Z}\\mathrm{X}$. Find A and Z, and name X.",
      "modelAnswer": "A: 3 + 3 = 4 + 2A, so A = 1; Z: 2 + 2 = 2 + 2Z, so Z = 1.\nX is a proton (a hydrogen-1 nucleus).",
      "form": "calculation",
      "extended": true,
      "calc": {
        "answers": [
          {
            "label": "A",
            "value": 1.0
          },
          {
            "label": "Z",
            "value": 1.0
          }
        ]
      }
    },
    {
      "id": "fission-fusion.p-desc-compare",
      "kind": "written",
      "marks": 4,
      "level": "difficult",
      "question": "**Extended:** compare nuclear fission and nuclear fusion.",
      "modelAnswer": "Fission splits a heavy nucleus (e.g. uranium-235) into two smaller nuclei; fusion joins two light nuclei (e.g. hydrogen isotopes) into a heavier one.\nFission is started by absorbing a neutron and releases neutrons; fusion needs extremely high temperature and pressure.\nFission is used in nuclear power stations; fusion powers the stars.\nIn both, the total mass decreases slightly and energy is released.",
      "form": "descriptive",
      "extended": true
    },
    {
      "id": "fission-fusion.p-st-sun",
      "kind": "case",
      "marks": 5,
      "level": "difficult",
      "passage": "**Extended:** in the Sun, hydrogen nuclei fuse to make helium. One step is $^{1}_{1}\\mathrm{H} + {}^{2}_{1}\\mathrm{H} \\rightarrow {}^{A}_{Z}\\mathrm{He}$.",
      "parts": [
        {
          "kind": "written",
          "id": "fission-fusion.p-st-sun-1",
          "question": "Find A and Z.",
          "modelAnswer": "A = 1 + 2 = 3.\nZ = 1 + 1 = 2.",
          "marks": 2
        },
        {
          "kind": "written",
          "id": "fission-fusion.p-st-sun-2",
          "question": "Explain why fusion happens in the core of the Sun but not on Earth at room temperature.",
          "modelAnswer": "Nuclei are positively charged and repel each other.\nOnly at extremely high temperature (and pressure) do they move fast enough to get close and fuse.",
          "marks": 2
        },
        {
          "kind": "written",
          "id": "fission-fusion.p-st-sun-3",
          "question": "State what happens to the total mass during fusion.",
          "modelAnswer": "It decreases slightly (converted to energy).",
          "marks": 1
        }
      ],
      "form": "structured",
      "extended": true
    },
  ],
  // practice-bank:end
};
