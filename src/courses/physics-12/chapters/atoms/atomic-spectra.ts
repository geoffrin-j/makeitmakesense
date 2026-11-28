import type { Topic } from "../../schema";
import { ar } from "../shared";

export const atomicSpectra: Topic = {
  id: "atomic-spectra",
  title: "Atomic spectra",
  summary: "Every element glows with its own set of colours, like a barcode. Astronomers use it to tell what distant stars are made of.",
  minutes: 11,
  screens: [
    {
      type: "hook",
      messages: ["A street light glows a deep yellow-orange. A neon sign glows red. Both are tubes of gas with a current passing through."],
      question: {
        kind: "mcq",
        id: "atomic-spectra.colours",
        question: "Why do different gases glow with different colours?",
        options: [
          {
            text: "Each element emits light only at its own particular wavelengths",
            correct: true,
            feedback: "Yes. Sodium vapour emits mainly yellow lines; neon, mainly red. Each element has its own line spectrum, a fingerprint.",
          },
          { text: "The tubes are made of coloured glass", feedback: "The glass is clear: the colour comes from the gas." },
          { text: "Different currents are used", feedback: "The colour depends on the gas, not the current." },
        ],
      },
    },
    {
      type: "name-it",
      term: "Emission line spectrum",
      statement:
        "When an atomic gas or vapour at low pressure is excited, usually by passing a current through it, it emits radiation of only certain specific wavelengths: bright lines on a dark background. Each element's set of lines is unique, so it identifies the element, like a fingerprint.",
    },
    {
      type: "predict",
      messages: ["Now shine white light through a cool sample of the same gas and look at the transmitted light with a spectrometer."],
      question: {
        kind: "mcq",
        id: "atomic-spectra.absorption",
        question: "What do you see?",
        options: [
          {
            text: "A continuous spectrum crossed by dark lines exactly where the gas's bright emission lines would be",
            correct: true,
            feedback: "Yes: the absorption spectrum. Atoms absorb exactly the wavelengths they can emit.",
          },
          { text: "Bright lines on a dark background", feedback: "That's the emission spectrum. Here the gas removes some wavelengths from white light." },
          { text: "A plain continuous spectrum", feedback: "The gas absorbs some wavelengths, leaving dark lines." },
        ],
      },
    },
    {
      type: "name-it",
      term: "Absorption spectrum",
      statement:
        "When white light passes through a gas, dark lines appear in its continuous spectrum at exactly the wavelengths found in the gas's emission spectrum. These lines are the absorption spectrum of the gas.",
    },
    {
      type: "chat",
      messages: [
        "Hydrogen, the simplest atom, has the simplest spectrum: lines at definite wavelengths in the ultraviolet, visible and infrared, getting closer together towards a limit. In the visible, it shows a red line at 656 nm, a blue-green line at 486 nm and two violet lines.",
        "Rutherford's model could not explain why atoms emit only these wavelengths. Bohr's model, next, does.",
      ],
    },
    {
      type: "trap",
      messages: ["The Sun's spectrum, seen through a spectroscope, shows hundreds of dark lines."],
      question: {
        kind: "mcq",
        id: "atomic-spectra.fraunhofer",
        question: "What do these dark lines tell astronomers?",
        options: [
          {
            text: "Which elements are in the Sun's cooler outer layers, which absorb those wavelengths",
            correct: true,
            feedback: "Yes. Helium was first discovered this way, in the Sun, before it was found on Earth.",
          },
          { text: "That the Sun lacks those elements", feedback: "The dark lines show the elements are there, absorbing those wavelengths." },
          { text: "Gaps in the Sun's surface", feedback: "They are absorption lines from gases." },
        ],
      },
    },
    {
      type: "explain-it",
      id: "atomic-spectra.explain",
      prompt: "Distinguish between the emission and absorption line spectra of a gas.",
      modelAnswer:
        "An emission line spectrum is produced when a gas at low pressure is excited, for example by an electric discharge; it consists of bright lines of particular wavelengths on a dark background. An absorption spectrum is produced when white light passes through the gas; it consists of dark lines on a continuous spectrum. The dark absorption lines occur at exactly the same wavelengths as the bright emission lines of that gas, and both are characteristic of the element.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "1-mark",
          kind: "written",
          id: "atomic-spectra.exam-fingerprint",
          question: "Why is an emission line spectrum called the 'fingerprint' of an element?",
          modelAnswer: "Because each element emits its own unique set of wavelengths, so its line spectrum identifies it.",
        },
        {
          format: "assertion-reason",
          kind: "mcq",
          id: "atomic-spectra.exam-ar-dark",
          question:
            "**Assertion (A):** The dark lines in an absorption spectrum occur at the same wavelengths as the bright lines in the emission spectrum of the same gas.\n**Reason (R):** Atoms absorb only those photons whose energy matches a difference between their energy levels.",
          options: ar(0, [
            "Correct. Same energy differences for emission and absorption.",
            "R explains A.",
            "R is true.",
            "Both are true.",
          ]),
        },
        {
          format: "short-answer",
          kind: "written",
          id: "atomic-spectra.exam-how",
          question: "How is an emission line spectrum of hydrogen obtained, and what does it look like?",
          modelAnswer: "An electric current is passed through hydrogen gas at low pressure in a discharge tube, and the light is examined with a spectrometer.\nIt shows bright lines at definite wavelengths (in the UV, visible and infrared) on a dark background.",
        },
        {
          format: "challenge",
          kind: "mcq",
          id: "atomic-spectra.exam-continuous",
          question: "A continuous spectrum (all wavelengths) is given by:",
          options: [
            { text: "a hot solid, such as a lamp filament", correct: true, feedback: "Yes. Line spectra come from isolated atoms in low-pressure gases." },
            { text: "hydrogen gas in a discharge tube", feedback: "That gives a line spectrum." },
            { text: "sodium vapour", feedback: "That gives lines (mainly yellow)." },
            { text: "neon gas", feedback: "That gives lines (mainly red)." },
          ],
        },
      ],
    },
    {
      type: "cheatsheet",
      definitions: [
        { term: "Emission line spectrum", meaning: "Bright lines at specific wavelengths on a dark background, emitted by an excited gas at low pressure." },
        { term: "Absorption spectrum", meaning: "Dark lines in a continuous spectrum where a gas has absorbed the wavelengths it would emit." },
      ],
      points: [
        "Each element's line spectrum is unique: used to identify elements, even in stars.",
        "Absorption lines match emission lines for the same element.",
        "Hydrogen's lines lie in the UV, visible and infrared; visible lines include 656 nm (red) and 486 nm (blue-green).",
        "Rutherford's model couldn't explain line spectra.",
      ],
      mistakes: ["Don't confuse continuous spectra (hot solids) with line spectra (low-pressure gases)."],
      examTips: ["Mention 'low pressure' and 'excited' for emission spectra."],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "atomic-spectra.p-ar-continuous",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "**Assertion (A):** Hydrogen gas in a discharge tube emits a line spectrum.\n**Reason (R):** Hydrogen atoms emit light of all wavelengths.",
      "options": [
        {
          "text": "Both A and R are true, and R is the correct explanation of A.",
          "feedback": "R is false: only certain wavelengths are emitted."
        },
        {
          "text": "Both A and R are true, but R is not the correct explanation of A.",
          "feedback": "R is false."
        },
        {
          "text": "A is true, but R is false.",
          "correct": true,
          "feedback": "Correct. A is true; R is false."
        },
        {
          "text": "Both A and R are false.",
          "feedback": "A is true."
        }
      ],
      "form": "assertion-reason"
    },
    {
      "id": "atomic-spectra.p-emission-absorption",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "Distinguish between an emission line spectrum and an absorption line spectrum.",
      "modelAnswer": "An emission line spectrum consists of bright lines of particular wavelengths on a dark background, given by an excited gas at low pressure.\nAn absorption spectrum consists of dark lines on a continuous spectrum, at the same wavelengths, when white light passes through the gas."
    },
    {
      "id": "atomic-spectra.p-case-stars",
      "kind": "case",
      "marks": 4,
      "level": "easy",
      "passage": "Light from a star passes through the cooler gases of its outer layers before reaching Earth. A spectrometer shows a continuous spectrum crossed by dark lines. Some of these lines match the bright emission lines of hydrogen measured in the lab.",
      "parts": [
        {
          "kind": "mcq",
          "id": "atomic-spectra.p-case-stars-1",
          "question": "The dark lines form",
          "options": [
            {
              "text": "an emission spectrum",
              "feedback": "Emission lines are bright."
            },
            {
              "text": "a continuous spectrum",
              "feedback": "They're gaps in it."
            },
            {
              "text": "an absorption spectrum",
              "correct": true,
              "feedback": "Gas absorbs particular wavelengths."
            },
            {
              "text": "a diffraction pattern",
              "feedback": "They're absorption lines."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "atomic-spectra.p-case-stars-2",
          "question": "The matching lines show that the star contains",
          "options": [
            {
              "text": "no hydrogen",
              "feedback": "Matching lines prove it's there."
            },
            {
              "text": "only hydrogen",
              "feedback": "Other lines show other elements."
            },
            {
              "text": "helium only",
              "feedback": "These match hydrogen."
            },
            {
              "text": "hydrogen",
              "correct": true,
              "feedback": "Each element has unique lines."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "atomic-spectra.p-case-stars-3",
          "question": "Absorption lines appear at the same wavelengths as emission lines because",
          "options": [
            {
              "text": "the gas is hot",
              "feedback": "It's about level differences."
            },
            {
              "text": "the star is moving",
              "feedback": "It's about level differences."
            },
            {
              "text": "the same energy level differences are involved",
              "correct": true,
              "feedback": "hν = E_i − E_f either way."
            },
            {
              "text": "light slows down in gas",
              "feedback": "It's about level differences."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "atomic-spectra.p-case-stars-4",
          "question": "Line spectra are given by",
          "options": [
            {
              "text": "hot solids",
              "feedback": "They give continuous spectra."
            },
            {
              "text": "all sources equally",
              "feedback": "Only isolated atoms give lines."
            },
            {
              "text": "isolated atoms in a gas at low pressure",
              "correct": true,
              "feedback": "Hot solids give continuous spectra."
            },
            {
              "text": "liquids",
              "feedback": "They give continuous spectra."
            }
          ]
        }
      ]
    },
    {
      "id": "atomic-spectra.p-spectra-full",
      "kind": "written",
      "marks": 5,
      "level": "average",
      "question": "What are emission and absorption line spectra? How are they produced, why are they called fingerprints of elements, and why could Rutherford's model not explain them?",
      "modelAnswer": "An emission line spectrum is a set of bright lines of particular wavelengths, produced when a gas at low pressure is excited, for example by an electric discharge.\nAn absorption spectrum is a set of dark lines on a continuous spectrum, produced when white light passes through the gas.\nThe dark lines occur at the same wavelengths as the bright emission lines of that gas.\nEach element has its own unique set of lines, so a spectrum identifies the element, like a fingerprint.\nRutherford's model predicts electrons spiralling inwards with continuously changing frequency, which would give a continuous spectrum, not lines."
    },
  ],
  // practice-bank:end
};
