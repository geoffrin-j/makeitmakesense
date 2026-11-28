import type { Topic } from "../../schema";
import { ar } from "../shared";

export const photoelectricExperiment: Topic = {
  id: "photoelectric-experiment",
  title: "Experimental study of the photoelectric effect",
  summary: "Three dials: brightness, voltage and colour. Turning each one taught physicists something that waves couldn't explain.",
  minutes: 15,
  screens: [
    {
      type: "hook",
      messages: ["Light falls on the emitter plate C in an evacuated tube; the collector plate A is at a potential you can vary. A meter reads the current."],
      question: {
        kind: "mcq",
        id: "photoelectric-experiment.brighter",
        question: "You double the intensity of the light (same frequency, above threshold). What happens to the current?",
        options: [
          { text: "It roughly doubles", correct: true, feedback: "Yes. The photocurrent is proportional to the intensity: more light, more electrons per second." },
          { text: "It stays the same", feedback: "More intense light releases more electrons each second." },
          { text: "It halves", feedback: "Brighter light gives more current." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "**Effect of intensity:** at a fixed frequency (above threshold) and potential, the photoelectric current is directly proportional to the intensity of the light.",
        "**Effect of potential:** make the collector more positive and the current rises, then levels off at the **saturation current**, when every emitted electron is collected. Make the collector negative and the current falls, reaching zero at the **stopping potential** $V_0$.",
      ],
    },
    {
      type: "name-it",
      term: "Stopping potential",
      statement:
        "The minimum negative potential of the collector (relative to the emitter) that just stops the most energetic photoelectrons, so the current becomes zero. It measures their maximum kinetic energy:",
      formula: "K_{max} = eV_0",
    },
    {
      type: "predict",
      question: {
        kind: "mcq",
        id: "photoelectric-experiment.v0-intensity",
        question: "For light of one frequency, how does the stopping potential depend on intensity?",
        options: [
          {
            text: "It doesn't: V₀ is the same for all intensities",
            correct: true,
            feedback: "Yes. Brighter light gives a higher saturation current, but the current falls to zero at the same V₀. So the maximum kinetic energy doesn't depend on intensity.",
          },
          { text: "Brighter light gives a larger V₀", feedback: "Surprisingly not: the curves for different intensities all reach zero at the same V₀." },
          { text: "Brighter light gives a smaller V₀", feedback: "V₀ is independent of intensity." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "**Effect of frequency:** at the same intensity, higher-frequency light gives a **larger stopping potential**, so a larger maximum kinetic energy. The saturation current is the same.",
        "Plot $V_0$ against frequency ν: a straight line for every metal, with the **same slope** for all metals, cutting the frequency axis at the **threshold frequency** ν₀. Below ν₀ there's no emission at all, however bright the light.",
        "And emission is **instantaneous**: within about 10⁻⁹ s of the light switching on, even if the light is very dim.",
      ],
    },
    {
      type: "visual",
      visual: "photoelectric",
      caption: "Change the metal, the frequency and the intensity. Watch what changes the number of electrons and what changes their energy.",
    },
    {
      type: "trap",
      messages: ["Two beams of the same frequency fall on a metal, one ten times brighter than the other."],
      question: {
        kind: "mcq",
        id: "photoelectric-experiment.fastest",
        question: "In which beam do the fastest photoelectrons move faster?",
        options: [
          { text: "Neither: their maximum speed is the same", correct: true, feedback: "Yes. Maximum kinetic energy depends on frequency, not intensity. The bright beam just releases more electrons." },
          { text: "The brighter beam", feedback: "Intensity affects the number of electrons, not their maximum energy." },
          { text: "The dimmer beam", feedback: "Same frequency, same maximum kinetic energy." },
        ],
      },
    },
    {
      type: "worked",
      problem: "The stopping potential for a metal lit by a certain light is 1.5 V. Find the maximum kinetic energy and speed of the photoelectrons ($m_e = 9.1 \\times 10^{-31}$ kg).",
      steps: [
        "$K_{max} = eV_0 = 1.5$ eV $= 1.5 \\times 1.6 \\times 10^{-19}$ $= 2.4 \\times 10^{-19}$ J.",
        "$v_{max} = \\sqrt{\\frac{2K_{max}}{m}} = \\sqrt{\\frac{2 \\times 2.4 \\times 10^{-19}}{9.1 \\times 10^{-31}}}$ $\\approx 7.3 \\times 10^5$ m/s.",
      ],
      answer: "1.5 eV (2.4 × 10⁻¹⁹ J); about 7.3 × 10⁵ m/s.",
    },
    {
      type: "explain-it",
      id: "photoelectric-experiment.explain-laws",
      prompt: "Summarise the experimental laws of the photoelectric effect.",
      modelAnswer:
        "For a given metal and frequency above threshold, the photoelectric current is proportional to the intensity of the light. The saturation current is proportional to the intensity, but the stopping potential, and hence the maximum kinetic energy of the photoelectrons, is independent of the intensity. The stopping potential increases linearly with the frequency of the light. Below a threshold frequency, which depends on the metal, there is no emission however intense the light. The emission is practically instantaneous (within about 10⁻⁹ s), even for very dim light.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "1-mark",
          kind: "written",
          id: "photoelectric-experiment.exam-v0",
          question: "Define stopping potential.",
          modelAnswer: "The minimum negative potential of the collector with respect to the emitter at which the photoelectric current becomes zero.",
        },
        {
          format: "assertion-reason",
          kind: "mcq",
          id: "photoelectric-experiment.exam-ar-saturation",
          question:
            "**Assertion (A):** The saturation current increases when the intensity of light increases.\n**Reason (R):** The stopping potential increases with the intensity of light.",
          options: ar(2, [
            "R is false: V₀ is independent of intensity.",
            "R is false.",
            "Correct. A is true (more electrons per second); R is false.",
            "A is true.",
          ]),
        },
        {
          format: "short-answer",
          kind: "written",
          id: "photoelectric-experiment.exam-graph",
          question: "Sketch (describe) how the photocurrent varies with collector potential for two intensities I₁ > I₂ of the same frequency.",
          modelAnswer:
            "Both curves fall to zero at the same negative potential −V₀ (the stopping potential).\nAs the potential is made positive, each rises and levels off at a saturation current; the curve for I₁ saturates at a higher current than that for I₂.",
        },
        {
          format: "challenge",
          kind: "mcq",
          id: "photoelectric-experiment.exam-slope",
          question: "Graphs of stopping potential against frequency for different metals are straight lines that:",
          options: [
            { text: "are parallel, with different intercepts on the frequency axis", correct: true, feedback: "Yes. Same slope (h/e), different threshold frequencies." },
            { text: "all pass through the origin", feedback: "Each cuts the frequency axis at its own threshold frequency." },
            { text: "have different slopes", feedback: "The slope h/e is the same for all metals." },
            { text: "are curved", feedback: "V₀ varies linearly with ν." },
          ],
        },
      ],
    },
    {
      type: "cheatsheet",
      definitions: [
        { term: "Saturation current", meaning: "The maximum photocurrent, when all emitted electrons are collected." },
        { term: "Stopping potential", meaning: "The minimum negative collector potential that makes the photocurrent zero." },
        { term: "Threshold frequency", meaning: "The minimum frequency of light below which no photoelectric emission occurs." },
      ],
      formulas: [{ tex: "K_{max} = \\tfrac12 m v_{max}^2 = eV_0", note: "Stopping potential measures maximum kinetic energy." }],
      points: [
        "Current ∝ intensity (frequency above threshold).",
        "V₀ (so K_max) is independent of intensity; increases linearly with frequency.",
        "No emission below ν₀, however intense the light.",
        "Emission is instantaneous (~10⁻⁹ s).",
        "V₀–ν graphs: parallel lines (slope h/e), intercept ν₀.",
      ],
      mistakes: ["Don't say brighter light gives faster electrons."],
      examTips: ["Draw both graphs: I against V for two intensities, and for two frequencies."],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "photoelectric-experiment.p-current",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "For light of a fixed frequency above threshold, the photoelectric current is",
      "options": [
        {
          "text": "proportional to the frequency",
          "feedback": "Frequency affects K_max, not the current."
        },
        {
          "text": "directly proportional to the intensity",
          "correct": true,
          "feedback": "More photons per second, more electrons."
        },
        {
          "text": "independent of intensity",
          "feedback": "The current grows with intensity."
        },
        {
          "text": "inversely proportional to intensity",
          "feedback": "Brighter light, more current."
        }
      ]
    },
    {
      "id": "photoelectric-experiment.p-threshold-stopping",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "Define threshold frequency and stopping potential.",
      "modelAnswer": "The threshold frequency is the minimum frequency of incident light below which no photoelectrons are emitted from a given metal.\nThe stopping potential is the minimum negative potential of the collector, relative to the emitter, at which the photoelectric current becomes zero."
    },
    {
      "id": "photoelectric-experiment.p-case-photocell",
      "kind": "case",
      "marks": 4,
      "level": "easy",
      "passage": "A photocell has a caesium emitter. In an experiment, light of one frequency (above threshold) falls on it. The collector potential is varied and the current recorded. Then the experiment is repeated with brighter light of the same frequency. The figure shows the two curves.",
      "parts": [
        {
          "kind": "mcq",
          "id": "photoelectric-experiment.p-case-photocell-1",
          "question": "As the collector is made more and more positive, the current",
          "options": [
            {
              "text": "stays zero",
              "feedback": "Light above threshold gives a current."
            },
            {
              "text": "keeps rising without limit",
              "feedback": "It saturates."
            },
            {
              "text": "rises and then levels off at a saturation value",
              "correct": true,
              "feedback": "All emitted electrons are collected."
            },
            {
              "text": "falls to zero",
              "feedback": "That happens with negative potentials."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "photoelectric-experiment.p-case-photocell-2",
          "question": "With brighter light, the saturation current is",
          "options": [
            {
              "text": "unchanged",
              "feedback": "It depends on intensity."
            },
            {
              "text": "larger",
              "correct": true,
              "feedback": "More photons, more electrons."
            },
            {
              "text": "zero",
              "feedback": "There's still emission."
            },
            {
              "text": "smaller",
              "feedback": "Brighter means more electrons."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "photoelectric-experiment.p-case-photocell-3",
          "question": "With brighter light, the stopping potential is",
          "options": [
            {
              "text": "larger",
              "feedback": "Intensity doesn't change K_max."
            },
            {
              "text": "smaller",
              "feedback": "It stays the same."
            },
            {
              "text": "unchanged",
              "correct": true,
              "feedback": "K_max depends only on frequency."
            },
            {
              "text": "zero",
              "feedback": "Electrons still need stopping."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "photoelectric-experiment.p-case-photocell-4",
          "question": "Caesium is used because it",
          "options": [
            {
              "text": "is a good insulator",
              "feedback": "It's a metal."
            },
            {
              "text": "doesn't emit electrons",
              "feedback": "It emits easily."
            },
            {
              "text": "has a low work function, so visible light works",
              "correct": true,
              "feedback": "About 2.1 eV."
            },
            {
              "text": "has a high work function",
              "feedback": "It's low."
            }
          ]
        }
      ],
      "figure": {
        "alt": "Graph of photocurrent against collector potential for dim and bright light of the same frequency. Both curves are zero below the same negative potential, rise and then level off; the bright-light curve levels off at about twice the current of the dim one.",
        "panels": [
          {
            "type": "graph",
            "x": {
              "label": "collector potential",
              "max": 3,
              "min": -1.5
            },
            "y": {
              "label": "current",
              "max": 2.3
            },
            "lines": [
              {
                "points": [
                  [
                    -1.5,
                    0
                  ],
                  [
                    -1.25,
                    0
                  ],
                  [
                    -1,
                    0
                  ],
                  [
                    -0.8,
                    0.287
                  ],
                  [
                    -0.6,
                    0.435
                  ],
                  [
                    -0.4,
                    0.555
                  ],
                  [
                    -0.2,
                    0.66
                  ],
                  [
                    0,
                    0.754
                  ],
                  [
                    0.2,
                    0.841
                  ],
                  [
                    0.4,
                    0.923
                  ],
                  [
                    0.6,
                    1.0
                  ],
                  [
                    1,
                    1.0
                  ],
                  [
                    1.5,
                    1.0
                  ],
                  [
                    2,
                    1.0
                  ],
                  [
                    3,
                    1.0
                  ]
                ],
                "smooth": true
              },
              {
                "points": [
                  [
                    -1.5,
                    0
                  ],
                  [
                    -1.25,
                    0
                  ],
                  [
                    -1,
                    0
                  ],
                  [
                    -0.8,
                    0.574
                  ],
                  [
                    -0.6,
                    0.871
                  ],
                  [
                    -0.4,
                    1.11
                  ],
                  [
                    -0.2,
                    1.32
                  ],
                  [
                    0,
                    1.509
                  ],
                  [
                    0.2,
                    1.683
                  ],
                  [
                    0.4,
                    1.846
                  ],
                  [
                    0.6,
                    2.0
                  ],
                  [
                    1,
                    2.0
                  ],
                  [
                    1.5,
                    2.0
                  ],
                  [
                    2,
                    2.0
                  ],
                  [
                    3,
                    2.0
                  ]
                ],
                "smooth": true,
                "accent": true
              }
            ],
            "labels": [
              {
                "at": [
                  2,
                  1.12
                ],
                "text": "dim"
              },
              {
                "at": [
                  2,
                  2.12
                ],
                "text": "bright"
              }
            ]
          }
        ]
      }
    },
    {
      "id": "photoelectric-experiment.p-experiment-full",
      "kind": "written",
      "marks": 5,
      "level": "easy",
      "question": "Describe the experimental study of the photoelectric effect: the effect of intensity, of collector potential and of frequency on the photocurrent.",
      "modelAnswer": "Light falls on an emitter plate in an evacuated tube, with a variable potential on the collector and a meter to read the current.\nAt a fixed frequency above threshold, the photocurrent is directly proportional to the intensity of the light.\nAs the collector is made more positive, the current rises to a saturation value; made negative, it falls to zero at the stopping potential V₀, which is the same for all intensities.\nAt higher frequencies the stopping potential is larger, and V₀ varies linearly with frequency.\nBelow the threshold frequency, which depends on the metal, there is no emission at all."
    },
    {
      "id": "photoelectric-experiment.p-slope",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "The slope of the graph of stopping potential against frequency is",
      "options": [
        {
          "text": "φ₀",
          "feedback": "That relates to the intercept."
        },
        {
          "text": "e/h",
          "feedback": "It's h/e."
        },
        {
          "text": "h/e, the same for all metals",
          "correct": true,
          "feedback": "V₀ = (h/e)ν − φ₀/e."
        },
        {
          "text": "different for each metal",
          "feedback": "Only the intercept differs."
        }
      ]
    },
    {
      "id": "photoelectric-experiment.p-ar-sat",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "**Assertion (A):** The saturation current increases with the intensity of light.\n**Reason (R):** Photons travel at the speed of light.",
      "options": [
        {
          "text": "Both A and R are true, and R is the correct explanation of A.",
          "feedback": "Both are true, but photon speed doesn't explain why the current grows (more photons per second do)."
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
          "text": "Both A and R are false.",
          "feedback": "A is true."
        }
      ],
      "form": "assertion-reason"
    },
    {
      "id": "photoelectric-experiment.p-potential",
      "kind": "written",
      "marks": 3,
      "level": "average",
      "question": "Describe how the photoelectric current varies with the potential of the collector, and explain the saturation current and the stopping potential.",
      "modelAnswer": "As the collector potential is made positive, more of the emitted electrons are attracted to it, so the current rises.\nAt a high enough positive potential all emitted electrons are collected, and the current reaches a constant saturation value.\nWith a negative potential the electrons are repelled; the current falls and becomes zero at the stopping potential, when even the fastest electrons (K_max = eV₀) are stopped."
    },
    {
      "id": "photoelectric-experiment.p-why-sat",
      "kind": "written",
      "marks": 2,
      "level": "difficult",
      "question": "Why does the photocurrent reach a saturation value, and why does this value depend on the intensity of light?",
      "modelAnswer": "At a high enough collector potential every emitted electron reaches the collector, so increasing the potential further can't increase the current.\nThe saturation current equals the rate of emission of electrons, which is proportional to the number of photons per second, so it is proportional to intensity."
    },
    {
      "id": "photoelectric-experiment.p-two-freq",
      "kind": "written",
      "marks": 3,
      "level": "difficult",
      "question": "Describe the photocurrent–collector potential graphs for two frequencies ν₂ > ν₁ (both above threshold) at the same intensity.",
      "modelAnswer": "Both curves saturate at the same current, because the intensity (number of photons per second) is the same.\nThe curve for ν₂ reaches zero at a more negative potential: its stopping potential is larger.\nThis is because K_max = hν − φ₀ is larger for the higher frequency."
    },
  ],
  // practice-bank:end
};
