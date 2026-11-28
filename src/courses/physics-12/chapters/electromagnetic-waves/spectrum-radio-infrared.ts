import type { Topic } from "../../schema";
import { ar } from "../shared";

export const spectrumRadioInfrared: Topic = {
  id: "spectrum-radio-infrared",
  title: "The electromagnetic spectrum: radio waves to infrared",
  summary: "FM radio, the microwave oven and the TV remote all use the same kind of wave. Only the wavelength differs.",
  minutes: 13,
  screens: [
    {
      type: "hook",
      messages: ["Your phone call, the FM station in the car, the microwave heating your dal and the TV remote all work with electromagnetic waves."],
      question: {
        kind: "mcq",
        id: "spectrum-radio-infrared.what-differs",
        question: "What is actually different about the waves each one uses?",
        options: [
          {
            text: "Only their frequency and wavelength",
            correct: true,
            feedback: "Yes. In vacuum they all travel at $c$ and are all oscillating $\\vec E$ and $\\vec B$ fields. Change the frequency and you change how they are made, detected and used.",
          },
          { text: "Their speed: some are much faster than others", feedback: "Every electromagnetic wave travels at $3 \\times 10^8$ m/s in vacuum. Frequency and wavelength are what differ." },
          { text: "Some are sound waves, some are light", feedback: "None of these is sound: sound can't cross a vacuum, and these signals can. They're all electromagnetic." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "Arrange all electromagnetic waves by frequency (or wavelength) and you get the **electromagnetic spectrum**. Since $\\nu\\lambda = c$, a longer wavelength always means a lower frequency.",
        "There are no sharp borders between the regions. The names come roughly from how each kind is produced and detected, and neighbouring regions overlap.",
      ],
    },
    {
      type: "name-it",
      term: "The electromagnetic spectrum",
      statement:
        "In order of **decreasing wavelength** (increasing frequency): radio waves, microwaves, infrared, visible light, ultraviolet, X-rays, gamma rays. Wavelengths run from about $10^{6}$ m for long radio waves down to about $10^{-14}$ m for gamma rays.",
    },
    {
      type: "visual",
      visual: "em-spectrum",
      caption: "Drag from long radio waves towards gamma rays. Watch the frequency rise as the wavelength shrinks, and see how each band is made, detected and used.",
    },
    {
      type: "chat",
      messages: [
        "**Radio waves** (wavelength above about 0.1 m) are made by charges accelerating to and fro in conducting wires, the aerials of transmitters. They span about 500 kHz to 1000 MHz.",
        "AM radio uses 530–1710 kHz; short-wave bands go up to 54 MHz; TV uses 54–890 MHz; FM radio uses 88–108 MHz. Mobile phones use the ultrahigh frequency (UHF) band.",
      ],
    },
    {
      type: "predict",
      question: {
        kind: "mcq",
        id: "spectrum-radio-infrared.fm-wavelength",
        question: "An FM station broadcasts at 100 MHz. What wavelength is that?",
        options: [
          { text: "3 m", correct: true, feedback: "Yes. $\\lambda = c/\\nu = 3 \\times 10^8 / 10^8$ $= 3$ m, which is why FM aerials are about a metre long." },
          { text: "300 m", feedback: "That's for 1 MHz, an AM station. 100 MHz is 100 times higher in frequency, so 100 times shorter." },
          { text: "3 cm", feedback: "That would be 10 GHz, the microwave region. Work it out: $3 \\times 10^8 / 1 \\times 10^8$." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "**Microwaves** are short-wavelength radio waves, about 0.1 m down to 1 mm, with frequencies in the gigahertz range. Special vacuum tubes and devices make them: klystrons, magnetrons and Gunn diodes.",
        "Short wavelengths suit **radar**, used to guide aircraft, and the speed guns that time a fast bowler's delivery or catch speeding cars. In a **microwave oven**, the frequency is chosen to match a resonant frequency of water molecules, so the wave's energy goes efficiently into their motion and the food heats up.",
      ],
    },
    {
      type: "trap",
      messages: ["You heat a bowl of dal in a microwave oven. The dal is steaming, but the dry ceramic plate under it is only slightly warm."],
      question: {
        kind: "mcq",
        id: "spectrum-radio-infrared.dry-plate",
        question: "Why?",
        options: [
          {
            text: "The microwaves give their energy mainly to water molecules, and the dry plate has very little water",
            correct: true,
            feedback: "Yes. The plate warms mostly by contact with the hot food, not directly from the microwaves.",
          },
          { text: "Microwaves cook food from the outside in, and the plate is outside", feedback: "Position isn't the point. It's what absorbs the energy: water molecules in the food." },
          { text: "Microwaves can't pass through ceramic", feedback: "They pass through ceramic and glass easily, which is why those dishes are used. They're simply not absorbed much." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "**Infrared** (about 1 mm down to 700 nm) sits just beyond the red end of visible light. Hot bodies and vibrating molecules give it out. It's called **heat radiation** because water molecules (and CO₂, NH₃) absorb it readily, their thermal motion increases, and they warm up.",
        "Uses: infrared lamps in physiotherapy; satellites that watch crops and for defence; LEDs in TV and AC remote controls. It also keeps the Earth warm through the **greenhouse effect**: the ground absorbs sunlight and gives out infrared, which carbon dioxide and water vapour in the air trap.",
      ],
    },
    {
      type: "worked",
      problem: "A traffic police speed gun uses microwaves of frequency 24 GHz. Find their wavelength.",
      steps: [
        "$\\lambda = \\frac{c}{\\nu}$.",
        "$\\lambda = \\frac{3.0 \\times 10^8}{24 \\times 10^9}$ $= 1.25 \\times 10^{-2}$ m.",
      ],
      answer: "About 1.25 cm (12.5 mm), well inside the microwave band.",
    },
    {
      type: "explain-it",
      id: "spectrum-radio-infrared.explain-heat",
      prompt: "Why are infrared waves called heat waves, and how do they help keep the Earth warm?",
      modelAnswer:
        "Water molecules, which are present in most materials, and molecules such as CO₂ and NH₃ absorb infrared readily. The absorbed energy increases their thermal motion, so the material heats up, which is why infrared is called heat radiation. The Earth's surface absorbs visible sunlight and re-radiates it as longer-wavelength infrared. Greenhouse gases such as carbon dioxide and water vapour absorb this infrared and trap it, keeping the Earth warm: the greenhouse effect.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "1-mark",
          kind: "written",
          id: "spectrum-radio-infrared.exam-radar",
          question: "Name the electromagnetic waves used in radar systems for aircraft navigation.",
          modelAnswer: "Microwaves.",
        },
        {
          format: "assertion-reason",
          kind: "mcq",
          id: "spectrum-radio-infrared.exam-ar-greenhouse",
          question:
            "**Assertion (A):** Infrared radiation plays an important part in keeping the Earth's average temperature up.\n**Reason (R):** Greenhouse gases absorb the infrared radiation given out by the Earth's surface.",
          options: ar(0, [
            "Correct. Trapping the outgoing infrared is the greenhouse effect, which keeps the Earth warm.",
            "R is the mechanism behind A, so it does explain it.",
            "R is true: carbon dioxide and water vapour absorb infrared.",
            "Both are true.",
          ]),
        },
        {
          format: "assertion-reason",
          kind: "mcq",
          id: "spectrum-radio-infrared.exam-ar-oven",
          question:
            "**Assertion (A):** Microwave ovens heat food that contains water.\n**Reason (R):** Microwaves travel through vacuum faster than radio waves do.",
          options: ar(2, [
            "R is false: all electromagnetic waves have the same speed in vacuum.",
            "R is false, so it can't be a true statement that fails to explain A.",
            "Correct. A is true (the frequency matches a resonant frequency of water molecules), but R is false: microwaves and radio waves have the same speed in vacuum.",
            "A is true: that's how a microwave oven works.",
          ]),
        },
        {
          format: "short-answer",
          kind: "written",
          id: "spectrum-radio-infrared.exam-identify",
          question:
            "Name the part of the electromagnetic spectrum that (a) is produced by a magnetron, (b) is given out by the LED in a TV remote, (c) carries FM radio broadcasts. Arrange them in order of increasing frequency.",
          modelAnswer:
            "(a) Microwaves. (b) Infrared. (c) Radio waves.\nIn order of increasing frequency: radio waves, microwaves, infrared.",
        },
        {
          format: "challenge",
          kind: "mcq",
          id: "spectrum-radio-infrared.exam-am",
          question: "An AM station broadcasts at 1000 kHz and an FM station at 100 MHz. The ratio of the AM wavelength to the FM wavelength is:",
          options: [
            { text: "100", correct: true, feedback: "Yes. $\\lambda \\propto 1/\\nu$: 300 m against 3 m." },
            { text: "1/100", feedback: "The AM wave has the lower frequency, so the longer wavelength. Flip the ratio." },
            { text: "10", feedback: "1000 kHz is 1 MHz; 100 MHz is 100 times that." },
            { text: "1, as both travel at $c$", feedback: "Same speed, but $\\lambda = c/\\nu$ depends on frequency." },
          ],
        },
      ],
    },
    {
      type: "cheatsheet",
      definitions: [
        { term: "Electromagnetic spectrum", meaning: "The classification of electromagnetic waves by frequency (or wavelength): radio, microwave, infrared, visible, ultraviolet, X-rays and gamma rays, with no sharp boundaries between them." },
      ],
      formulas: [{ tex: "\\lambda = \\frac{c}{\\nu}", note: "The same $c$ for every region, in vacuum.", units: "m" }],
      points: [
        "Radio (> 0.1 m): made by accelerated charges in aerials; AM 530–1710 kHz, TV 54–890 MHz, FM 88–108 MHz, mobile phones in UHF.",
        "Microwaves (0.1 m–1 mm, GHz): klystrons, magnetrons, Gunn diodes; radar, speed guns, microwave ovens (water molecules' resonant frequency).",
        "Infrared (1 mm–700 nm): hot bodies and vibrating molecules; heat radiation; physiotherapy, remote controls, Earth-observation satellites; the greenhouse effect.",
        "Detected by: aerials (radio), point-contact diodes (microwaves), thermopiles and bolometers (infrared).",
      ],
      mistakes: [
        "Don't say lower-frequency waves travel slower.",
        "Don't call infrared heat itself: it is radiation that heats what absorbs it.",
      ],
      examTips: [
        "Learn the order of the spectrum and one source, one detector and one use for each band.",
        "Convert MHz and GHz to Hz before using $\\lambda = c/\\nu$.",
      ],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "spectrum-radio-infrared.p-remote",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "The remote control of a TV set sends its signals using",
      "options": [
        {
          "text": "gamma rays",
          "feedback": "Gamma rays come from nuclei and are dangerous."
        },
        {
          "text": "infrared waves",
          "correct": true,
          "feedback": "An LED in the remote gives out infrared."
        },
        {
          "text": "ultraviolet rays",
          "feedback": "UV would be harmful and is absorbed easily. Remotes use infrared LEDs."
        },
        {
          "text": "microwaves",
          "feedback": "Microwaves are used in radar and ovens, not TV remotes."
        }
      ]
    },
    {
      "id": "spectrum-radio-infrared.p-ar-physio",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "**Assertion (A):** Infrared lamps are used in physiotherapy.\n**Reason (R):** Infrared waves have shorter wavelengths than visible light.",
      "options": [
        {
          "text": "Both A and R are true, and R is the correct explanation of A.",
          "feedback": "R is false: infrared has longer wavelengths than visible light."
        },
        {
          "text": "Both A and R are true, but R is not the correct explanation of A.",
          "feedback": "R is false, so it can't be a true statement that fails to explain A."
        },
        {
          "text": "A is true, but R is false.",
          "correct": true,
          "feedback": "Correct. A is true (infrared heats the tissue it is absorbed by), but infrared lies beyond the red end, at longer wavelengths."
        },
        {
          "text": "Both A and R are false.",
          "feedback": "A is true: infrared lamps warm muscles."
        }
      ],
      "form": "assertion-reason"
    },
    {
      "id": "spectrum-radio-infrared.p-name-two",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "Name the part of the electromagnetic spectrum (a) used in radar systems for aircraft navigation, (b) called heat waves.",
      "modelAnswer": "(a) Radar for aircraft navigation uses microwaves.\n(b) Infrared waves are called heat waves."
    },
    {
      "id": "spectrum-radio-infrared.p-order-oven",
      "kind": "written",
      "marks": 3,
      "level": "easy",
      "question": "Arrange in order of increasing wavelength: X-rays, microwaves, visible light, radio waves, infrared. Which of them heats food in an oven, and why does it heat food containing water?",
      "modelAnswer": "Increasing wavelength: X-rays, visible light, infrared, microwaves, radio waves.\nMicrowaves heat food in a microwave oven.\nTheir frequency matches a resonant frequency of water molecules, so energy is transferred efficiently to the molecules' motion and the food warms up."
    },
    {
      "id": "spectrum-radio-infrared.p-case-radio",
      "kind": "case",
      "marks": 4,
      "level": "easy",
      "passage": "A city has an AM station at 1000 kHz, an FM station at 100 MHz and a mobile-phone tower working in the UHF band. All of them use radio waves, produced by charges accelerating to and fro in their aerials.",
      "parts": [
        {
          "kind": "mcq",
          "id": "spectrum-radio-infrared.p-case-radio-1",
          "question": "The wavelength of the AM station is",
          "options": [
            {
              "text": "3 m",
              "feedback": "That is the FM station's wavelength."
            },
            {
              "text": "3 km",
              "feedback": "That would be 100 kHz."
            },
            {
              "text": "30 m",
              "feedback": "Check: $3 \\times 10^8 / 1 \\times 10^6$."
            },
            {
              "text": "300 m",
              "correct": true,
              "feedback": "$\\lambda = 3 \\times 10^8/10^6 = 300$ m."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "spectrum-radio-infrared.p-case-radio-2",
          "question": "The FM band lies between",
          "options": [
            {
              "text": "1 GHz and 300 GHz",
              "feedback": "That is the microwave region."
            },
            {
              "text": "88 MHz and 108 MHz",
              "correct": true,
              "feedback": "That's the FM band."
            },
            {
              "text": "54 MHz and 890 MHz",
              "feedback": "That is the TV band."
            },
            {
              "text": "530 kHz and 1710 kHz",
              "feedback": "That is the AM band."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "spectrum-radio-infrared.p-case-radio-3",
          "question": "Compared with the AM wave, the FM wave in air travels",
          "options": [
            {
              "text": "100 times slower",
              "feedback": "The speed is the same; the wavelength is 100 times shorter."
            },
            {
              "text": "at the same speed",
              "correct": true,
              "feedback": "All electromagnetic waves travel at (nearly) $c$ in air."
            },
            {
              "text": "faster, because its wavelength is shorter",
              "feedback": "Speed doesn't depend on wavelength."
            },
            {
              "text": "100 times faster",
              "feedback": "Its frequency is 100 times higher, not its speed."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "spectrum-radio-infrared.p-case-radio-4",
          "question": "Radio waves are produced by",
          "options": [
            {
              "text": "electrons hitting a metal target",
              "feedback": "That produces X-rays."
            },
            {
              "text": "hot bodies",
              "feedback": "Hot bodies give out mainly infrared."
            },
            {
              "text": "accelerated charges in aerials",
              "correct": true,
              "feedback": "Oscillating charges in the aerial radiate."
            },
            {
              "text": "radioactive nuclei",
              "feedback": "Nuclei give out gamma rays."
            }
          ]
        }
      ]
    },
    {
      "id": "spectrum-radio-infrared.p-full-three",
      "kind": "written",
      "marks": 5,
      "level": "easy",
      "question": "For radio waves, microwaves and infrared waves, state how each is produced and give one use of each. Arrange them in order of increasing frequency.",
      "modelAnswer": "Radio waves are produced by charges accelerating in conducting wires (aerials); they are used for radio and TV broadcasting and mobile phones.\nMicrowaves are produced by klystrons, magnetrons and Gunn diodes; they are used in radar and microwave ovens.\nInfrared waves are produced by hot bodies and vibrating molecules; they are used in remote controls and physiotherapy lamps.\nIncreasing frequency: radio waves, microwaves, infrared.\nAll of them travel at the same speed $c$ in vacuum; only frequency and wavelength differ."
    },
    {
      "id": "spectrum-radio-infrared.p-phone",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "A mobile network uses radio waves of frequency 900 MHz. Their wavelength is about",
      "options": [
        {
          "text": "33 cm",
          "correct": true,
          "feedback": "$\\lambda = 3 \\times 10^8 / 9 \\times 10^8 \\approx 0.33$ m."
        },
        {
          "text": "270 m",
          "feedback": "That multiplies instead of dividing."
        },
        {
          "text": "3.3 cm",
          "feedback": "That would be 9 GHz."
        },
        {
          "text": "3.3 m",
          "feedback": "That would be 90 MHz."
        }
      ]
    },
    {
      "id": "spectrum-radio-infrared.p-ar-magnetron",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "**Assertion (A):** Microwave ovens heat food containing water.\n**Reason (R):** Microwaves are produced by magnetrons.",
      "options": [
        {
          "text": "Both A and R are true, and R is the correct explanation of A.",
          "feedback": "Both are true, but how microwaves are made doesn't explain why food heats up (the frequency matches a resonance of water molecules)."
        },
        {
          "text": "Both A and R are true, but R is not the correct explanation of A.",
          "correct": true,
          "feedback": "Correct. Both statements are true, but R does not explain A."
        },
        {
          "text": "A is true, but R is false.",
          "feedback": "R is true: magnetrons and klystrons produce microwaves."
        },
        {
          "text": "Both A and R are false.",
          "feedback": "Both are true."
        }
      ],
      "form": "assertion-reason"
    },
    {
      "id": "spectrum-radio-infrared.p-heat-waves",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "Why are infrared waves called heat waves? Give one use of infrared radiation.",
      "modelAnswer": "Water molecules and molecules such as CO₂ and NH₃ absorb infrared readily, which increases their thermal motion, so whatever absorbs infrared gets hotter.\nInfrared is used in physiotherapy lamps (or in TV remote controls, or satellites observing crops)."
    },
    {
      "id": "spectrum-radio-infrared.p-identify",
      "kind": "written",
      "marks": 3,
      "level": "average",
      "question": "Name the region of the electromagnetic spectrum, and a source, for waves of wavelength (a) 5 cm, (b) 10 µm, (c) 300 m.",
      "modelAnswer": "(a) 5 cm is in the microwave region; produced by a magnetron, klystron or Gunn diode.\n(b) 10 µm is in the infrared region; given out by warm and hot bodies (vibrating molecules).\n(c) 300 m is a radio wave; produced by charges oscillating in a transmitter's aerial (an AM station)."
    },
    {
      "id": "spectrum-radio-infrared.p-case-greenhouse",
      "kind": "case",
      "marks": 4,
      "level": "average",
      "passage": "Sunlight, mostly visible light, passes easily through the atmosphere and is absorbed by the ground. The warm ground then radiates energy as infrared. Carbon dioxide and water vapour in the air absorb much of this infrared, keeping the Earth's average temperature higher than it would otherwise be.",
      "parts": [
        {
          "kind": "mcq",
          "id": "spectrum-radio-infrared.p-case-greenhouse-1",
          "question": "Compared with the visible light absorbed, the radiation given out by the ground has",
          "options": [
            {
              "text": "a higher frequency",
              "feedback": "Infrared has a lower frequency than visible light."
            },
            {
              "text": "a higher speed",
              "feedback": "Both travel at the same speed."
            },
            {
              "text": "a longer wavelength",
              "correct": true,
              "feedback": "Infrared lies beyond red, at longer wavelengths."
            },
            {
              "text": "a shorter wavelength",
              "feedback": "Infrared is longer than visible."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "spectrum-radio-infrared.p-case-greenhouse-2",
          "question": "This trapping of infrared by atmospheric gases is called",
          "options": [
            {
              "text": "the greenhouse effect",
              "correct": true,
              "feedback": "Greenhouse gases trap outgoing infrared."
            },
            {
              "text": "total internal reflection",
              "feedback": "That's a ray-optics effect."
            },
            {
              "text": "photoelectric effect",
              "feedback": "That is about electrons emitted by light."
            },
            {
              "text": "ozone depletion",
              "feedback": "That concerns ultraviolet."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "spectrum-radio-infrared.p-case-greenhouse-3",
          "question": "Infrared is absorbed readily by water molecules. When they absorb it, they",
          "options": [
            {
              "text": "emit X-rays",
              "feedback": "Absorbing infrared only warms them."
            },
            {
              "text": "gain thermal energy and warm up",
              "correct": true,
              "feedback": "Their thermal motion increases."
            },
            {
              "text": "become radioactive",
              "feedback": "Infrared can't change nuclei."
            },
            {
              "text": "reflect it back unchanged",
              "feedback": "They absorb it."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "spectrum-radio-infrared.p-case-greenhouse-4",
          "question": "Satellites can watch crops grow using",
          "options": [
            {
              "text": "gamma-ray cameras",
              "feedback": "Crops don't emit gamma rays."
            },
            {
              "text": "radar only",
              "feedback": "The passage's point is infrared; satellites use infrared detectors for crops."
            },
            {
              "text": "infrared detectors",
              "correct": true,
              "feedback": "Earth-observation satellites use infrared detectors."
            },
            {
              "text": "ultraviolet lamps",
              "feedback": "Lamps emit; the satellite needs detectors."
            }
          ]
        }
      ]
    },
    {
      "id": "spectrum-radio-infrared.p-full-micro-ir",
      "kind": "written",
      "marks": 5,
      "level": "average",
      "question": "Compare microwaves and infrared waves: give the wavelength range, how each is produced, and one use of each. Explain how infrared radiation helps maintain the Earth's temperature.",
      "modelAnswer": "Microwaves have wavelengths of about 0.1 m to 1 mm (frequencies in the gigahertz range); infrared, about 1 mm to 700 nm.\nMicrowaves are produced by klystrons, magnetrons and Gunn diodes; infrared by hot bodies and vibrating atoms and molecules.\nMicrowaves are used in radar and microwave ovens; infrared in remote controls, physiotherapy lamps and Earth-observation satellites.\nThe ground absorbs incoming sunlight (mostly visible) and re-radiates the energy as infrared.\nGreenhouse gases such as carbon dioxide and water vapour absorb and trap this infrared, keeping the Earth warm (the greenhouse effect)."
    },
    {
      "id": "spectrum-radio-infrared.p-5mm",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "Waves of frequency 60 GHz in vacuum belong to which region?",
      "options": [
        {
          "text": "Visible light",
          "feedback": "Visible light is around $10^{14}$ Hz."
        },
        {
          "text": "Microwaves",
          "correct": true,
          "feedback": "$\\lambda = 3 \\times 10^8/6 \\times 10^{10} = 5$ mm, inside 0.1 m to 1 mm."
        },
        {
          "text": "Infrared",
          "feedback": "Infrared starts below 1 mm (above 300 GHz)."
        },
        {
          "text": "Radio waves",
          "feedback": "Radio waves are longer than about 0.1 m."
        }
      ]
    },
    {
      "id": "spectrum-radio-infrared.p-ar-am-fm",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "**Assertion (A):** AM radio waves have a higher frequency than FM radio waves.\n**Reason (R):** AM radio waves have shorter wavelengths than FM radio waves.",
      "options": [
        {
          "text": "Both A and R are true, and R is the correct explanation of A.",
          "feedback": "A is false: AM (530–1710 kHz) is far lower in frequency than FM (88–108 MHz)."
        },
        {
          "text": "Both A and R are true, but R is not the correct explanation of A.",
          "feedback": "A is false."
        },
        {
          "text": "A is true, but R is false.",
          "feedback": "A is false."
        },
        {
          "text": "Both A and R are false.",
          "correct": true,
          "feedback": "Correct. Both are false: AM waves have lower frequencies and so longer wavelengths (hundreds of metres against about 3 m)."
        }
      ],
      "form": "assertion-reason"
    },
    {
      "id": "spectrum-radio-infrared.p-ratio",
      "kind": "written",
      "marks": 2,
      "level": "difficult",
      "question": "A speed gun uses 24 GHz microwaves and an FM station broadcasts at 100 MHz. Find the ratio of their wavelengths and say why microwaves suit radar.",
      "modelAnswer": "$\\lambda \\propto 1/\\nu$, so $\\lambda_{FM}/\\lambda_{gun} = 24 \\times 10^9/100 \\times 10^6 = 240$ (about 3 m against 1.25 cm).\nMicrowaves have short wavelengths, so they can be sent out as narrow beams and reflected from small objects, which suits radar and speed guns."
    },
    {
      "id": "spectrum-radio-infrared.p-greenhouse",
      "kind": "written",
      "marks": 3,
      "level": "difficult",
      "question": "Explain the greenhouse effect in terms of the electromagnetic spectrum.",
      "modelAnswer": "Incoming sunlight, mostly visible light, passes easily through the atmosphere and is absorbed by the Earth's surface.\nThe warm surface re-radiates this energy at longer wavelengths, as infrared.\nGreenhouse gases such as carbon dioxide and water vapour absorb this infrared and trap it, keeping the Earth's average temperature higher."
    },
    {
      "id": "spectrum-radio-infrared.p-case-bands",
      "kind": "case",
      "marks": 4,
      "level": "difficult",
      "passage": "A ham radio operator talks on the 20 m band (about 15 MHz). A nearby AM station broadcasts at 600 kHz, and a microwave link on a tower runs at 6 GHz. All signals travel at $3 \\times 10^8$ m s⁻¹.",
      "parts": [
        {
          "kind": "mcq",
          "id": "spectrum-radio-infrared.p-case-bands-1",
          "question": "The wavelength of the AM station is",
          "options": [
            {
              "text": "5 km",
              "feedback": "That would be 60 kHz."
            },
            {
              "text": "180 m",
              "feedback": "That multiplies instead of dividing."
            },
            {
              "text": "500 m",
              "correct": true,
              "feedback": "$3 \\times 10^8/6 \\times 10^5$."
            },
            {
              "text": "50 m",
              "feedback": "Check the powers of ten."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "spectrum-radio-infrared.p-case-bands-2",
          "question": "The '20 m band' at 15 MHz lies in the",
          "options": [
            {
              "text": "AM band",
              "feedback": "AM is 530–1710 kHz."
            },
            {
              "text": "microwave region",
              "feedback": "Microwaves are in the GHz range."
            },
            {
              "text": "short-wave radio band",
              "correct": true,
              "feedback": "Short-wave bands go up to 54 MHz."
            },
            {
              "text": "FM band",
              "feedback": "FM is 88–108 MHz."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "spectrum-radio-infrared.p-case-bands-3",
          "question": "The microwave link's wavelength is",
          "options": [
            {
              "text": "50 cm",
              "feedback": "That would be 600 MHz."
            },
            {
              "text": "5 cm",
              "correct": true,
              "feedback": "$3 \\times 10^8/6 \\times 10^9 = 0.05$ m."
            },
            {
              "text": "5 mm",
              "feedback": "That would be 60 GHz."
            },
            {
              "text": "0.5 m",
              "feedback": "Check the powers of ten."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "spectrum-radio-infrared.p-case-bands-4",
          "question": "The ratio of the AM wavelength to the microwave wavelength is",
          "options": [
            {
              "text": "$10^3$",
              "feedback": "500/0.05 = 10 000."
            },
            {
              "text": "1",
              "feedback": "Same speed, different frequencies."
            },
            {
              "text": "$10^{-4}$",
              "feedback": "AM has the longer wavelength."
            },
            {
              "text": "$10^4$",
              "correct": true,
              "feedback": "500 m / 0.05 m."
            }
          ]
        }
      ]
    },
    {
      "id": "spectrum-radio-infrared.p-full-classify",
      "kind": "written",
      "marks": 5,
      "level": "difficult",
      "question": "(a) On what basis is the electromagnetic spectrum divided into regions, and why are the boundaries not sharp? (b) Find the wavelength of (i) a 2.45 GHz microwave and (ii) a 60 GHz microwave link, and say which lies inside the microwave range of 0.1 m to 1 mm. (c) Why do microwave ovens heat food that contains water?",
      "modelAnswer": "(a) The regions are classified by frequency (or wavelength), roughly according to how each kind of wave is produced and detected.\nNeighbouring regions overlap because the same wavelength can be produced in more than one way, so the boundaries are not sharp.\n(b)(i) $\\lambda = 3 \\times 10^8/2.45 \\times 10^9 \\approx 0.12$ m, just beyond 0.1 m, at the boundary between radio waves and microwaves.\n(ii) $\\lambda = 3 \\times 10^8/6.0 \\times 10^{10} = 5.0 \\times 10^{-3}$ m, well inside the microwave range.\n(c) The oven's frequency matches a resonant frequency of water molecules, so energy transfers efficiently to their kinetic energy and the food warms."
    },
  ],
  // practice-bank:end
};
