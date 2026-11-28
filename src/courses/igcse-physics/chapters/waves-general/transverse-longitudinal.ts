import type { Topic } from "../../schema";

export const transverseLongitudinal: Topic = {
  id: "transverse-longitudinal",
  title: "Transverse and longitudinal waves",
  summary: "Seismographs pick up two kinds of earthquake wave, and only one gets through the Earth's liquid outer core. How transverse and longitudinal waves vibrate, with examples of each.",
  minutes: 12,
  screens: [
    {
      type: "hook",
      messages: ["After an earthquake, seismometers far away first record a sharp jolt (the P-wave), then a few minutes later a stronger side-to-side shaking (the S-wave)."],
      question: {
        kind: "mcq",
        id: "transverse-longitudinal.quake",
        question: "Why might the two waves shake the ground differently?",
        options: [
          { text: "The rock vibrates in a different direction for each wave", correct: true, feedback: "Yes. In one the rock vibrates along the direction of travel; in the other, at right angles to it." },
          { text: "They carry different kinds of matter", feedback: "Waves don't carry matter at all." },
          { text: "One wave carries no energy", feedback: "Both carry energy; they differ in the direction of vibration." },
        ],
      },
    },
    {
      type: "visual",
      visual: "wave-types",
      caption: "Switch between the two types and follow the marked particle.",
    },
    {
      type: "name-it",
      term: "Transverse wave",
      statement: "The direction of vibration is at right angles to the direction the wave travels (its direction of propagation). Examples: electromagnetic radiation (light, radio, X-rays…), water waves and seismic S-waves (secondary waves).",
    },
    {
      type: "name-it",
      term: "Longitudinal wave",
      statement: "The direction of vibration is parallel to the direction the wave travels. Examples: sound waves and seismic P-waves (primary waves).",
    },
    {
      type: "chat",
      messages: [
        "You can make both with a slinky spring. Move one end **side to side** and a transverse wave travels along it. Push and pull the end **along** the spring and a longitudinal wave travels, with bunched-up regions (**compressions**) and spread-out regions (**rarefactions**).",
        "A water wave is modelled as transverse: the surface moves up and down while the wave moves across.",
      ],
    },
    {
      type: "trap",
      messages: ["A student says: \"sound is a transverse wave, because a sound wave on an oscilloscope screen goes up and down.\""],
      question: {
        kind: "mcq",
        id: "transverse-longitudinal.scope",
        question: "What's wrong with this?",
        options: [
          { text: "The trace is a graph of the vibration; the air itself vibrates back and forth along the direction of travel", correct: true, feedback: "Yes. Sound is longitudinal. The screen just plots how the pressure (or microphone signal) changes with time." },
          { text: "Nothing: sound is transverse", feedback: "Sound is longitudinal." },
          { text: "Sound isn't a wave", feedback: "Sound is a longitudinal wave." },
          { text: "Oscilloscopes only show light waves", feedback: "An oscilloscope shows the electrical signal from a microphone." },
        ],
      },
    },
    {
      type: "predict",
      question: {
        kind: "mcq",
        id: "transverse-longitudinal.which",
        question: "Which of these is a longitudinal wave?",
        options: [
          { text: "The sound from a drum", correct: true, feedback: "Yes. Sound is longitudinal." },
          { text: "Light from a lamp", feedback: "Light is an electromagnetic wave: transverse." },
          { text: "A ripple on a pond", feedback: "Water waves are transverse." },
          { text: "A seismic S-wave", feedback: "S-waves are transverse; P-waves are longitudinal." },
        ],
      },
    },
    {
      type: "explain-it",
      id: "transverse-longitudinal.teach",
      prompt: "Teach it: using a slinky spring, explain the difference between a transverse and a longitudinal wave. Give one example of each from real life.",
      modelAnswer:
        "If you move the end of the slinky from side to side, each coil vibrates at right angles to the direction the wave travels: that's a transverse wave, like light or water waves. If you push and pull the end along the slinky, the coils vibrate back and forth parallel to the direction of travel, making compressions and rarefactions: that's a longitudinal wave, like sound.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "mcq",
          kind: "mcq",
          id: "transverse-longitudinal.exam-type",
          question: "Which list contains only transverse waves?",
          options: [
            { text: "Light, water waves, S-waves", correct: true, feedback: "Yes." },
            { text: "Sound, light, water waves", feedback: "Sound is longitudinal." },
            { text: "P-waves, S-waves, light", feedback: "P-waves are longitudinal." },
            { text: "Sound, P-waves, radio waves", feedback: "Sound and P-waves are longitudinal." },
          ],
        },
        {
          format: "structured",
          kind: "written",
          id: "transverse-longitudinal.exam-compare",
          question: "Describe the difference between a transverse wave and a longitudinal wave. [2]",
          modelAnswer: "In a transverse wave the vibrations are at right angles to the direction of travel (propagation).\nIn a longitudinal wave the vibrations are parallel to the direction of travel.",
        },
      ],
    },
    {
      type: "cheatsheet",
      definitions: [
        { term: "Transverse wave", meaning: "Vibration at right angles to the direction of propagation." },
        { term: "Longitudinal wave", meaning: "Vibration parallel to the direction of propagation." },
      ],
      points: [
        "Transverse: electromagnetic waves (light, radio…), water waves, seismic S-waves.",
        "Longitudinal: sound, seismic P-waves.",
        "Longitudinal waves have compressions (particles close) and rarefactions (particles far apart).",
      ],
      mistakes: [
        "Don't call sound transverse because its oscilloscope trace looks like a transverse wave.",
        "P for primary and longitudinal (push–pull); S for secondary and transverse (side to side).",
      ],
      examTips: ["Use the words \"direction of vibration\" and \"direction of propagation (travel)\" in your answer."],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "transverse-longitudinal.p-sound",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "What type of wave is sound?",
      "options": [
        {
          "text": "Longitudinal",
          "correct": true,
          "feedback": "Yes. The air vibrates parallel to the direction of travel."
        },
        {
          "text": "It isn't a wave",
          "feedback": "Sound is a wave."
        },
        {
          "text": "Transverse",
          "feedback": "Sound is longitudinal."
        },
        {
          "text": "Electromagnetic",
          "feedback": "Sound needs a medium; it isn't electromagnetic."
        }
      ]
    },
    {
      "id": "transverse-longitudinal.p-trans-def",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "In a transverse wave, how do the particles vibrate?",
      "options": [
        {
          "text": "At right angles to the direction of travel",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "They don't move",
          "feedback": "They vibrate as the wave passes."
        },
        {
          "text": "Parallel to the direction of travel",
          "feedback": "That's a longitudinal wave."
        },
        {
          "text": "They travel along with the wave",
          "feedback": "Particles only vibrate about a fixed position."
        }
      ]
    },
    {
      "id": "transverse-longitudinal.p-light",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "Which of these is a transverse wave?",
      "options": [
        {
          "text": "Sound in air",
          "feedback": "Sound is longitudinal."
        },
        {
          "text": "Ultrasound",
          "feedback": "Ultrasound is sound: longitudinal."
        },
        {
          "text": "A seismic P-wave",
          "feedback": "P-waves are longitudinal."
        },
        {
          "text": "Light",
          "correct": true,
          "feedback": "Yes. All electromagnetic waves are transverse."
        }
      ]
    },
    {
      "id": "transverse-longitudinal.p-def-longitudinal",
      "kind": "written",
      "marks": 1,
      "level": "easy",
      "question": "State what is meant by a longitudinal wave.",
      "modelAnswer": "A wave in which the vibrations are parallel to the direction of travel (propagation).",
      "form": "definition"
    },
    {
      "id": "transverse-longitudinal.p-short-slinky",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "Describe how to make a longitudinal wave travel along a slinky spring lying on a bench.",
      "modelAnswer": "Fix one end of the slinky (or have someone hold it).\nPush and pull the other end backwards and forwards along the length of the spring.",
      "form": "short"
    },
    {
      "id": "transverse-longitudinal.p-desc-compare",
      "kind": "written",
      "marks": 3,
      "level": "easy",
      "question": "Describe the difference between transverse and longitudinal waves. Give one example of each.",
      "modelAnswer": "In a transverse wave the vibrations are at right angles to the direction of travel.\nIn a longitudinal wave the vibrations are parallel to the direction of travel.\nTransverse: light (or water waves, S-waves); longitudinal: sound (or P-waves).",
      "form": "descriptive"
    },
    {
      "id": "transverse-longitudinal.p-st-slinky",
      "kind": "case",
      "marks": 5,
      "level": "easy",
      "passage": "A student uses a slinky spring to show two types of wave.",
      "parts": [
        {
          "kind": "written",
          "id": "transverse-longitudinal.p-st-slinky-1",
          "question": "Describe how the student makes a transverse wave on the slinky.",
          "modelAnswer": "Moves the end of the slinky from side to side (at right angles to its length).",
          "marks": 1
        },
        {
          "kind": "written",
          "id": "transverse-longitudinal.p-st-slinky-2",
          "question": "Describe how the student makes a longitudinal wave on the slinky.",
          "modelAnswer": "Pushes and pulls the end backwards and forwards along its length.",
          "marks": 1
        },
        {
          "kind": "written",
          "id": "transverse-longitudinal.p-st-slinky-3",
          "question": "Name the regions where the coils of a longitudinal wave are close together and far apart.",
          "modelAnswer": "Close together: compressions.\nFar apart: rarefactions.",
          "marks": 2
        },
        {
          "kind": "mcq",
          "id": "transverse-longitudinal.p-st-slinky-4",
          "question": "Which type of wave is a seismic P-wave?",
          "options": [
            {
              "text": "Electromagnetic",
              "feedback": "Seismic waves travel through rock; they are mechanical."
            },
            {
              "text": "Neither",
              "feedback": "P-waves are longitudinal."
            },
            {
              "text": "Transverse",
              "feedback": "S-waves are transverse; P-waves are longitudinal."
            },
            {
              "text": "Longitudinal",
              "correct": true,
              "feedback": "Yes. P (primary) waves are longitudinal."
            }
          ]
        }
      ],
      "form": "structured"
    },
    {
      "id": "transverse-longitudinal.p-s-wave",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "Seismic S-waves are modelled as…",
      "options": [
        {
          "text": "sound waves",
          "feedback": "S-waves are transverse."
        },
        {
          "text": "longitudinal",
          "feedback": "P-waves are longitudinal."
        },
        {
          "text": "electromagnetic",
          "feedback": "Seismic waves are vibrations of rock."
        },
        {
          "text": "transverse",
          "correct": true,
          "feedback": "Yes. S (secondary) waves shake the rock at right angles to their direction of travel."
        }
      ]
    },
    {
      "id": "transverse-longitudinal.p-water",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "Why are water waves modelled as transverse?",
      "options": [
        {
          "text": "Water particles travel with the wave",
          "feedback": "They only vibrate about a position."
        },
        {
          "text": "Water waves need no medium",
          "feedback": "They travel on water."
        },
        {
          "text": "The water surface moves up and down as the wave moves across it",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "They are electromagnetic",
          "feedback": "Water waves are mechanical."
        }
      ]
    },
    {
      "id": "transverse-longitudinal.p-compress",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "**Extended:** in a longitudinal wave, a region where the particles are closer together than normal is called a…",
      "options": [
        {
          "text": "trough",
          "feedback": "Troughs belong to transverse waves."
        },
        {
          "text": "compression",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "rarefaction",
          "feedback": "That's where the particles are further apart."
        },
        {
          "text": "crest",
          "feedback": "Crests belong to transverse waves."
        }
      ],
      "extended": true
    },
    {
      "id": "transverse-longitudinal.p-def-transverse",
      "kind": "written",
      "marks": 1,
      "level": "average",
      "question": "State what is meant by a transverse wave.",
      "modelAnswer": "A wave in which the vibrations are at right angles (perpendicular) to the direction of travel (propagation).",
      "form": "definition"
    },
    {
      "id": "transverse-longitudinal.p-short-quake",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "Seismic P-waves and S-waves both travel through rock. State the type of each wave.",
      "modelAnswer": "P-waves are longitudinal.\nS-waves are transverse.",
      "form": "short"
    },
    {
      "id": "transverse-longitudinal.p-desc-sound-spring",
      "kind": "written",
      "marks": 3,
      "level": "average",
      "question": "**Extended:** describe a sound wave in air in terms of the motion of the air particles, using the terms compression and rarefaction.",
      "modelAnswer": "The air particles vibrate backwards and forwards parallel to the direction the sound travels.\nIn some regions the particles are pushed closer together: compressions (higher pressure).\nIn between, the particles are further apart: rarefactions (lower pressure).",
      "form": "descriptive",
      "extended": true
    },
    {
      "id": "transverse-longitudinal.p-st-earthquake",
      "kind": "case",
      "marks": 5,
      "level": "average",
      "passage": "An earthquake produces P-waves and S-waves, which travel through the Earth.",
      "parts": [
        {
          "kind": "mcq",
          "id": "transverse-longitudinal.p-st-earthquake-1",
          "question": "Which describes the P-waves?",
          "options": [
            {
              "text": "Transverse: the rock vibrates at right angles to the direction of travel",
              "feedback": "That's S-waves."
            },
            {
              "text": "They carry rock away from the earthquake",
              "feedback": "Waves don't transfer matter."
            },
            {
              "text": "Longitudinal: the rock vibrates parallel to the direction of travel",
              "correct": true,
              "feedback": "Yes."
            },
            {
              "text": "Electromagnetic",
              "feedback": "Seismic waves are vibrations of rock."
            }
          ]
        },
        {
          "kind": "written",
          "id": "transverse-longitudinal.p-st-earthquake-2",
          "question": "Describe the direction of vibration of the rock as an S-wave passes.",
          "modelAnswer": "At right angles (perpendicular) to the direction the wave travels.",
          "marks": 1
        },
        {
          "kind": "written",
          "id": "transverse-longitudinal.p-st-earthquake-3",
          "question": "A P-wave travels at 6.0 km/s and has a frequency of 2.0 Hz. Calculate its wavelength.",
          "modelAnswer": "λ = v ÷ f = 6000 ÷ 2.0.\nλ = 3000 m (3.0 km).",
          "marks": 2,
          "calc": {
            "answers": [
              {
                "label": "Wavelength",
                "value": 3000.0,
                "unit": "m"
              }
            ],
            "method": [
              {
                "text": "Uses λ = v ÷ f: 6000 ÷ 2.0",
                "eq": "wave",
                "sub": [
                  "6000/2",
                  "6/2"
                ]
              }
            ]
          }
        },
        {
          "kind": "written",
          "id": "transverse-longitudinal.p-st-earthquake-4",
          "question": "State what is transferred from the earthquake to a distant city by the waves.",
          "modelAnswer": "Energy.",
          "marks": 1
        }
      ],
      "form": "structured"
    },
    {
      "id": "transverse-longitudinal.p-particles-move",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "A sound wave travels from left to right through air. What does a single air molecule do?",
      "options": [
        {
          "text": "Vibrates up and down",
          "feedback": "That would be a transverse wave."
        },
        {
          "text": "Vibrates left and right about a fixed position",
          "correct": true,
          "feedback": "Yes. It vibrates parallel to the direction of travel."
        },
        {
          "text": "Stays perfectly still",
          "feedback": "It vibrates."
        },
        {
          "text": "Moves steadily to the right with the sound",
          "feedback": "Waves don't carry matter along."
        }
      ]
    },
    {
      "id": "transverse-longitudinal.p-trace-trap",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "Sound picked up by a microphone appears on an oscilloscope as an up-and-down trace. What does this show?",
      "options": [
        {
          "text": "How the signal (pressure) changes with time; the sound itself is longitudinal",
          "correct": true,
          "feedback": "Yes. The trace is a graph, not a picture of the wave."
        },
        {
          "text": "That the air moves up and down",
          "feedback": "The air vibrates along the direction of travel."
        },
        {
          "text": "That sound is electromagnetic",
          "feedback": "Sound needs a medium."
        },
        {
          "text": "That sound is transverse",
          "feedback": "The trace is a graph of the signal."
        }
      ]
    },
    {
      "id": "transverse-longitudinal.p-def-rarefaction",
      "kind": "written",
      "marks": 1,
      "level": "difficult",
      "question": "**Extended:** state what is meant by a rarefaction in a sound wave.",
      "modelAnswer": "A region where the particles are further apart than normal (lower pressure).",
      "form": "definition",
      "extended": true
    },
    {
      "id": "transverse-longitudinal.p-short-vacuum",
      "kind": "written",
      "marks": 2,
      "level": "difficult",
      "question": "Light from the Sun reaches the Earth, but sound from the Sun doesn't. Explain why, using the type of each wave.",
      "modelAnswer": "Light is an electromagnetic (transverse) wave, which can travel through a vacuum.\nSound is a longitudinal wave that needs particles (a medium) to pass on its vibrations, and space is a vacuum.",
      "form": "short"
    },
    {
      "id": "transverse-longitudinal.p-desc-models",
      "kind": "written",
      "marks": 3,
      "level": "difficult",
      "question": "Name two waves that can be modelled as transverse and two that can be modelled as longitudinal, and state how the vibrations differ.",
      "modelAnswer": "Transverse: e.g. light (electromagnetic waves) and water waves (or seismic S-waves).\nLongitudinal: sound and seismic P-waves.\nTransverse vibrations are at right angles to the direction of travel; longitudinal vibrations are parallel to it.",
      "form": "descriptive"
    },
    {
      "id": "transverse-longitudinal.p-st-sound-slinky",
      "kind": "case",
      "marks": 5,
      "level": "difficult",
      "passage": "**Extended:** a loudspeaker makes a sound wave of frequency 680 Hz in air. The speed of sound is 340 m/s.",
      "parts": [
        {
          "kind": "written",
          "id": "transverse-longitudinal.p-st-sound-slinky-1",
          "question": "Describe how the air particles move as the sound passes.",
          "modelAnswer": "They vibrate backwards and forwards parallel to the direction the sound travels.",
          "marks": 1
        },
        {
          "kind": "written",
          "id": "transverse-longitudinal.p-st-sound-slinky-2",
          "question": "Calculate the wavelength of the sound.",
          "modelAnswer": "λ = v ÷ f = 340 ÷ 680.\nλ = 0.50 m.",
          "marks": 2,
          "calc": {
            "answers": [
              {
                "label": "Wavelength",
                "value": 0.5,
                "unit": "m"
              }
            ],
            "method": [
              {
                "text": "Uses λ = v ÷ f: 340 ÷ 680",
                "eq": "wave",
                "sub": "340/680"
              }
            ]
          }
        },
        {
          "kind": "written",
          "id": "transverse-longitudinal.p-st-sound-slinky-3",
          "question": "State the distance between the centre of a compression and the centre of the next rarefaction.",
          "modelAnswer": "0.25 m (half a wavelength).",
          "marks": 1
        },
        {
          "kind": "mcq",
          "id": "transverse-longitudinal.p-st-sound-slinky-4",
          "question": "Which other wave is longitudinal?",
          "options": [
            {
              "text": "A water wave",
              "feedback": "Water waves are modelled as transverse."
            },
            {
              "text": "A seismic S-wave",
              "feedback": "S-waves are transverse."
            },
            {
              "text": "A seismic P-wave",
              "correct": true,
              "feedback": "Yes."
            },
            {
              "text": "A radio wave",
              "feedback": "Radio waves are electromagnetic: transverse."
            }
          ]
        }
      ],
      "form": "structured",
      "extended": true
    },
  ],
  // practice-bank:end
};
