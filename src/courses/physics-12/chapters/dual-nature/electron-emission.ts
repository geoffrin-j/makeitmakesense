import type { Topic } from "../../schema";
import { ar } from "../shared";

export const electronEmission: Topic = {
  id: "electron-emission",
  title: "Electron emission and work function",
  summary: "Metals are full of free electrons, yet they don't leak out. Getting one out costs a minimum energy: the work function.",
  minutes: 11,
  screens: [
    {
      type: "hook",
      messages: ["A copper wire is packed with free electrons that carry current. Yet a wire lying on a table doesn't steadily lose electrons into the air."],
      question: {
        kind: "mcq",
        id: "electron-emission.trapped",
        question: "What keeps the free electrons inside the metal?",
        options: [
          {
            text: "If an electron starts to leave, the metal is left positively charged and pulls it back",
            correct: true,
            feedback: "Yes. The positive ions attract it. An electron needs a minimum energy to overcome this pull and escape.",
          },
          { text: "A thin insulating skin on the surface", feedback: "It's the attraction of the positive ions that holds electrons in." },
          { text: "Electrons are too heavy to leave", feedback: "Mass isn't the issue: electrons need energy to overcome the attraction." },
        ],
      },
    },
    {
      type: "name-it",
      term: "Work function",
      statement:
        "The minimum energy an electron needs to escape from the surface of a metal, written φ₀. It depends on the metal and the state of its surface, and is usually given in **electron volts**: 1 eV is the energy an electron gains when accelerated through a potential difference of 1 V.",
      formula: "1\\ \\text{eV} = 1.602 \\times 10^{-19}\\ \\text{J}",
    },
    {
      type: "predict",
      question: {
        kind: "mcq",
        id: "electron-emission.lowest",
        question: "Caesium has a work function of 2.14 eV and platinum 5.65 eV. Which gives up electrons more easily?",
        options: [
          { text: "Caesium", correct: true, feedback: "Yes. A smaller work function means less energy is needed to free an electron. That's why caesium is used in photocells." },
          { text: "Platinum", feedback: "Platinum needs 5.65 eV per electron: much harder." },
          { text: "Both equally", feedback: "Different metals have different work functions." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "The energy can be supplied in three ways. **Thermionic emission**: heat the metal, as in the filament of an old TV tube. **Field emission**: apply a very strong electric field, about 10⁸ V m⁻¹, as in a spark plug.",
        "**Photoelectric emission**: shine light of a suitable frequency on the metal. The electrons freed this way are called **photoelectrons**. That's the subject of the next lessons.",
      ],
    },
    {
      type: "trap",
      messages: ["An electron is accelerated from rest through a potential difference of 100 V."],
      question: {
        kind: "mcq",
        id: "electron-emission.ev",
        question: "How much kinetic energy does it gain?",
        options: [
          { text: "100 eV = 1.6 × 10⁻¹⁷ J", correct: true, feedback: "Yes. Energy = eV: 100 eV, which is 100 × 1.6 × 10⁻¹⁹ J." },
          { text: "100 J", feedback: "Energy = charge × voltage; the electron's charge is tiny: 1.6 × 10⁻¹⁹ C." },
          { text: "1.6 × 10⁻¹⁹ J", feedback: "That's 1 eV. Multiply by 100." },
        ],
      },
    },
    {
      type: "worked",
      problem: "The work function of potassium is 2.3 eV. Express it in joules, and find the longest wavelength of light that can eject electrons from potassium (hc = 1240 eV nm).",
      steps: [
        "$\\phi_0 = 2.3 \\times 1.602 \\times 10^{-19}$ $= 3.7 \\times 10^{-19}$ J.",
        "Light can free an electron only if each photon brings at least $\\phi_0$: $\\frac{hc}{\\lambda} \\ge \\phi_0$.",
        "$\\lambda_{max} = \\frac{hc}{\\phi_0} = \\frac{1240}{2.3}$ $\\approx 540$ nm (green light).",
      ],
      answer: "3.7 × 10⁻¹⁹ J; wavelengths up to about 540 nm can eject electrons.",
    },
    {
      type: "explain-it",
      id: "electron-emission.explain-wf",
      prompt: "What is the work function of a metal? Name three ways of supplying it to electrons.",
      modelAnswer:
        "The work function is the minimum energy an electron needs to escape from the surface of a metal, overcoming the attraction of the positive ions; it depends on the metal and its surface. It can be supplied by heating the metal (thermionic emission), by applying a very strong electric field of about 10⁸ V/m (field emission), or by shining light of suitable frequency on it (photoelectric emission).",
    },
    {
      type: "exam",
      questions: [
        {
          format: "1-mark",
          kind: "written",
          id: "electron-emission.exam-ev",
          question: "Define one electron volt.",
          modelAnswer: "The energy gained by an electron accelerated through a potential difference of 1 volt: 1 eV = 1.602 × 10⁻¹⁹ J.",
        },
        {
          format: "assertion-reason",
          kind: "mcq",
          id: "electron-emission.exam-ar-surface",
          question:
            "**Assertion (A):** Free electrons do not normally leave a metal surface.\n**Reason (R):** An electron leaving the surface is pulled back by the positive charge left on the metal.",
          options: ar(0, [
            "Correct. Escaping needs at least the work function.",
            "R explains A.",
            "R is true.",
            "Both are true.",
          ]),
        },
        {
          format: "short-answer",
          kind: "written",
          id: "electron-emission.exam-types",
          question: "Distinguish between thermionic emission, field emission and photoelectric emission.",
          modelAnswer:
            "In thermionic emission, electrons gain the energy to escape from heat.\nIn field emission, a very strong electric field (about 10⁸ V/m) pulls electrons out.\nIn photoelectric emission, light of suitable frequency gives electrons the energy to escape.",
        },
        {
          format: "challenge",
          kind: "mcq",
          id: "electron-emission.exam-joules",
          question: "The work function of sodium is 2.75 eV. In joules this is about:",
          options: [
            { text: "4.4 × 10⁻¹⁹ J", correct: true, feedback: "Yes. 2.75 × 1.6 × 10⁻¹⁹." },
            { text: "2.75 J", feedback: "Multiply by 1.6 × 10⁻¹⁹." },
            { text: "1.7 × 10¹⁹ J", feedback: "That divides instead of multiplying." },
            { text: "4.4 × 10⁻¹⁶ J", feedback: "Check the power of ten." },
          ],
        },
      ],
    },
    {
      type: "cheatsheet",
      definitions: [
        { term: "Work function (φ₀)", meaning: "The minimum energy needed by an electron to escape from a metal surface." },
        { term: "Electron volt", meaning: "The energy gained by an electron accelerated through 1 V: 1 eV = 1.602 × 10⁻¹⁹ J." },
      ],
      points: [
        "Thermionic (heat), field (≈10⁸ V/m), photoelectric (light) emission.",
        "φ₀ depends on the metal and its surface; Cs (2.14 eV) is low, Pt (5.65 eV) high.",
        "Energy gained through potential V: eV.",
      ],
      mistakes: ["Don't confuse eV (energy) with V (potential)."],
      examTips: ["Convert eV to J by multiplying by 1.6 × 10⁻¹⁹."],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "electron-emission.p-field",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "Field emission of electrons needs an electric field of about",
      "options": [
        {
          "text": "10² V/m",
          "feedback": "Far too weak to pull electrons out."
        },
        {
          "text": "1 V/m",
          "feedback": "Electrons need a very strong field."
        },
        {
          "text": "10⁻⁸ V/m",
          "feedback": "That's tiny."
        },
        {
          "text": "10⁸ V/m",
          "correct": true,
          "feedback": "As in a spark plug."
        }
      ]
    },
    {
      "id": "electron-emission.p-wf-ev",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "Define work function and electron volt.",
      "modelAnswer": "The work function of a metal is the minimum energy an electron needs to escape from its surface.\nOne electron volt is the energy gained by an electron accelerated through a potential difference of 1 V, equal to 1.6 × 10⁻¹⁹ J."
    },
    {
      "id": "electron-emission.p-cs-threshold",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "The work function of caesium is 2.14 eV. Find its threshold wavelength. ($hc = 1240$ eV nm)",
      "modelAnswer": "At threshold the photon energy equals the work function: hc/λ₀ = φ₀.\nλ₀ = 1240/2.14 ≈ 579 nm, in the visible (yellow) region."
    },
    {
      "id": "electron-emission.p-emission-full",
      "kind": "written",
      "marks": 5,
      "level": "average",
      "question": "What is the work function? Describe three ways of giving electrons enough energy to escape from a metal. Why do alkali metals show photoelectric emission with visible light while zinc needs ultraviolet?",
      "modelAnswer": "The work function is the minimum energy an electron needs to escape from a metal surface, overcoming the attraction of the positive ions.\nIn thermionic emission, heating the metal gives electrons enough thermal energy to escape.\nIn field emission, a very strong electric field (about 10⁸ V/m) pulls electrons out; in photoelectric emission, light of suitable frequency supplies the energy.\nAlkali metals such as caesium have low work functions (about 2 eV), so visible-light photons (about 1.8–3.1 eV) can free electrons.\nZinc has a higher work function, so only the more energetic ultraviolet photons can free electrons from it."
    },
    {
      "id": "electron-emission.p-ar-same-wf",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "**Assertion (A):** The work function is usually expressed in electron volts.\n**Reason (R):** The work function is the same for all metals.",
      "options": [
        {
          "text": "Both A and R are true, and R is the correct explanation of A.",
          "feedback": "R is false: it depends on the metal and its surface."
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
      "id": "electron-emission.p-case-choose",
      "kind": "case",
      "marks": 4,
      "level": "difficult",
      "passage": "An engineer must choose a photocathode for a sensor that should respond to red light of 650 nm. Available metals: caesium (2.14 eV), potassium (2.30 eV), sodium (2.75 eV) and copper (4.65 eV). ($hc = 1240$ eV nm)",
      "parts": [
        {
          "kind": "mcq",
          "id": "electron-emission.p-case-choose-1",
          "question": "The photon energy of 650 nm light is about",
          "options": [
            {
              "text": "0.52 eV",
              "feedback": "Divide 1240 by 650."
            },
            {
              "text": "2.14 eV",
              "feedback": "That's caesium's work function."
            },
            {
              "text": "3.1 eV",
              "feedback": "That's 400 nm."
            },
            {
              "text": "1.91 eV",
              "correct": true,
              "feedback": "1240/650."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "electron-emission.p-case-choose-2",
          "question": "Which of the metals responds to this light?",
          "options": [
            {
              "text": "Copper only",
              "feedback": "Copper needs the most energy."
            },
            {
              "text": "All except copper",
              "feedback": "1.91 eV is below all four."
            },
            {
              "text": "None of them",
              "correct": true,
              "feedback": "1.91 eV is less than every work function listed."
            },
            {
              "text": "Caesium only",
              "feedback": "Caesium needs 2.14 eV."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "electron-emission.p-case-choose-3",
          "question": "The longest wavelength caesium can detect is about",
          "options": [
            {
              "text": "267 nm",
              "feedback": "That's copper."
            },
            {
              "text": "450 nm",
              "feedback": "1240/2.14 ≈ 580 nm."
            },
            {
              "text": "650 nm",
              "feedback": "That needs φ₀ ≤ 1.91 eV."
            },
            {
              "text": "580 nm",
              "correct": true,
              "feedback": "1240/2.14."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "electron-emission.p-case-choose-4",
          "question": "To detect 650 nm light, the engineer needs a surface with a work function",
          "options": [
            {
              "text": "above 1.91 eV",
              "feedback": "Then the photons would be too weak."
            },
            {
              "text": "of any value, with brighter light",
              "feedback": "Intensity can't overcome the threshold."
            },
            {
              "text": "below 1.91 eV",
              "correct": true,
              "feedback": "So that hν > φ₀."
            },
            {
              "text": "equal to 4.65 eV",
              "feedback": "Far too high."
            }
          ]
        }
      ]
    },
  ],
  // practice-bank:end
};
