import type { Topic } from "../../schema";

export const soundWaves: Topic = {
  id: "sound-waves",
  title: "Sound waves and the speed of sound",
  summary: "At a cricket match you see the bat hit the ball a moment before you hear it. How sound is made and travels, why it needs a medium, and how to measure its speed.",
  minutes: 16,
  screens: [
    {
      type: "hook",
      messages: ["From the far side of a cricket ground, you see the batter hit the ball, and you hear the crack a fraction of a second later."],
      question: {
        kind: "mcq",
        id: "sound-waves.cricket",
        question: "Why is there a delay?",
        options: [
          { text: "Sound travels much more slowly than light", correct: true, feedback: "Yes. Light arrives almost instantly; sound takes about 1 second to travel 340 m." },
          { text: "The sound is made after the hit", feedback: "Both happen at the same moment; sound is just slower." },
          { text: "Sound has to bounce off the stands first", feedback: "The direct sound is delayed because sound is slow." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "Sound is produced by **vibrating sources**: a guitar string, the cone of a loudspeaker, your vocal cords, a drum skin. The vibrations push and pull on the air next to them.",
        "Sound travels as a **longitudinal** wave: the air particles vibrate back and forth **parallel** to the direction the sound travels.",
      ],
    },
    {
      type: "visual",
      visual: "sound-wave",
      caption: "A loudspeaker making sound. Watch the air particles, then change the amplitude and the frequency.",
    },
    {
      type: "name-it",
      term: "Compression and rarefaction",
      statement: "Extended: a compression is a region where the particles are closer together than normal (higher pressure). A rarefaction is a region where they are further apart than normal (lower pressure). A sound wave is a series of compressions and rarefactions moving through the medium.",
    },
    {
      type: "chat",
      messages: [
        "Sound needs a **medium** (a solid, liquid or gas) to travel through, because it is passed on by particles. It **can't travel through a vacuum**.",
        "**The bell-jar experiment:** an electric bell rings inside a sealed glass jar. As a vacuum pump removes the air, the sound gets fainter and fainter, although you can still see the hammer hitting the bell. Light still gets through (it needs no medium); sound doesn't.",
        "The speed of sound in air is about **330–350 m/s**. **Extended:** in general, sound travels **faster in solids than in liquids**, and **faster in liquids than in gases** (roughly 5000 m/s in steel, 1500 m/s in water).",
      ],
    },
    {
      type: "chat",
      messages: [
        "**Measuring the speed of sound in air (distance and time).** Two students stand a measured distance apart, for example 200 m, measured with a trundle wheel or long tape. One bangs two blocks together (or fires a starting pistol) with their arms raised so the other can see. The second student starts a stopwatch when they **see** the bang and stops it when they **hear** it. Speed = distance ÷ time.",
        "Repeat several times and take an average, because reaction time makes each timing uncertain. A **larger distance** gives a longer time, so the reaction-time error matters less.",
        "**Echo method:** stand a measured distance from a large wall and clap. The sound travels to the wall and back, so it covers **twice** the distance.",
      ],
    },
    {
      type: "worked",
      problem: "A student stands 170 m from a high wall and claps. The echo returns 1.0 s later. Calculate the speed of sound.",
      steps: ["The sound travels to the wall and back: distance = 2 × 170 = 340 m.", "speed = distance ÷ time = 340 ÷ 1.0."],
      answer: "340 m/s",
    },
    {
      type: "trap",
      messages: ["A student stands 85 m from a tall wall, claps once, and hears the echo 0.50 s later."],
      question: {
        kind: "mcq",
        id: "sound-waves.trap-echo",
        question: "What speed of sound does this give?",
        options: [
          { text: "340 m/s", correct: true, feedback: "Yes. For an echo the sound goes there and back: 2 × 85 = 170 m in 0.50 s." },
          { text: "170 m/s", feedback: "That's the trap: an echo travels twice the distance to the wall." },
          { text: "42.5 m/s", feedback: "Divide distance by time, and double the distance for an echo." },
          { text: "680 m/s", feedback: "Double the distance, not the answer." },
        ],
      },
    },
    {
      type: "explain-it",
      id: "sound-waves.teach",
      prompt: "Teach it: describe how to measure the speed of sound in air using a distance and a time, and say how to make the result more reliable.",
      modelAnswer:
        "Measure a large distance, such as 200 m, between two people with a trundle wheel or tape measure. One person makes a sudden loud sound that can also be seen, such as banging two blocks together above their head. The other starts a stopwatch on seeing it and stops it on hearing it. Speed of sound = distance ÷ time. Repeat several times and average the times, and use a large distance so that reaction time is a smaller fraction of the time measured.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "mcq",
          kind: "mcq",
          id: "sound-waves.exam-vacuum",
          question: "Why can't sound travel through a vacuum?",
          options: [
            { text: "There are no particles to pass on the vibrations", correct: true, feedback: "Yes. Sound needs a medium." },
            { text: "It is too cold", feedback: "Temperature isn't the reason." },
            { text: "Sound is a transverse wave", feedback: "Sound is longitudinal; it needs particles." },
            { text: "Light blocks it", feedback: "Sound needs a medium of particles." },
          ],
        },
        {
          format: "structured",
          kind: "written",
          id: "sound-waves.exam-calc",
          question: "Thunder is heard 3.0 s after a flash of lightning. The speed of sound is 340 m/s. Calculate the distance to the lightning. [2]",
          modelAnswer: "distance = speed × time = 340 × 3.0.\ndistance = 1020 m (about 1000 m).",
        },
        {
          format: "structured",
          kind: "written",
          id: "sound-waves.exam-cr",
          question: "**Extended:** describe a compression and a rarefaction in a sound wave. [2]",
          modelAnswer: "A compression is a region where the particles are closer together (higher pressure).\nA rarefaction is a region where the particles are further apart (lower pressure).",
        },
      ],
    },
    {
      type: "cheatsheet",
      definitions: [
        { term: "Compression", meaning: "Extended: a region of a sound wave where particles are closer together (higher pressure)." },
        { term: "Rarefaction", meaning: "Extended: a region where particles are further apart (lower pressure)." },
      ],
      formulas: [{ tex: "\\text{speed} = \\frac{\\text{distance}}{\\text{time}}", note: "For an echo, the distance is there and back (2 × distance to the wall)." }],
      points: [
        "Sound is made by vibrating sources and is a longitudinal wave.",
        "Sound needs a medium: bell-jar experiment.",
        "Speed in air: about 330–350 m/s. Extended: solids > liquids > gases.",
        "Measure the speed: large distance, see-then-hear timing, repeat and average.",
      ],
      mistakes: ["Double the distance for echoes.", "Light needs no medium; sound does."],
      examTips: ["Give the range 330–350 m/s if asked for the speed of sound in air."],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "sound-waves.p-made",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "How is sound produced?",
      "options": [
        {
          "text": "By heating air",
          "feedback": "Sound is made by vibrating sources."
        },
        {
          "text": "By vibrating objects",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "By light hitting an object",
          "feedback": "Sound comes from vibrations."
        },
        {
          "text": "By objects that are perfectly still",
          "feedback": "Sound needs vibrations."
        }
      ]
    },
    {
      "id": "sound-waves.p-type",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "What type of wave is a sound wave?",
      "options": [
        {
          "text": "Electromagnetic",
          "feedback": "Sound needs a medium."
        },
        {
          "text": "Transverse",
          "feedback": "Sound is longitudinal."
        },
        {
          "text": "It isn't a wave",
          "feedback": "Sound is a longitudinal wave."
        },
        {
          "text": "Longitudinal",
          "correct": true,
          "feedback": "Yes."
        }
      ]
    },
    {
      "id": "sound-waves.p-vacuum",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "Which of these can sound NOT travel through?",
      "options": [
        {
          "text": "Steel",
          "feedback": "Sound travels fast in steel."
        },
        {
          "text": "A vacuum",
          "correct": true,
          "feedback": "Yes. There are no particles to carry the vibrations."
        },
        {
          "text": "Air",
          "feedback": "Sound travels through air."
        },
        {
          "text": "Water",
          "feedback": "Sound travels well in water."
        }
      ]
    },
    {
      "id": "sound-waves.p-speed-air",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "What is the approximate speed of sound in air?",
      "options": [
        {
          "text": "1500 m/s",
          "feedback": "That's about the speed of sound in water."
        },
        {
          "text": "33 m/s",
          "feedback": "It's about ten times faster."
        },
        {
          "text": "330–350 m/s",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "3.0 × 10⁸ m/s",
          "feedback": "That's the speed of light."
        }
      ]
    },
    {
      "id": "sound-waves.p-bell-jar",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "An electric bell rings in a jar. The air is pumped out. What happens?",
      "options": [
        {
          "text": "The sound gets louder",
          "feedback": "With less air, less sound gets through."
        },
        {
          "text": "Nothing changes",
          "feedback": "The sound fades."
        },
        {
          "text": "The sound gets quieter until it can't be heard, although the bell can still be seen",
          "correct": true,
          "feedback": "Yes. Sound needs a medium; light doesn't."
        },
        {
          "text": "The bell disappears from view",
          "feedback": "Light travels through a vacuum."
        }
      ]
    },
    {
      "id": "sound-waves.p-thunder",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "Why is thunder heard after the lightning is seen?",
      "options": [
        {
          "text": "Light travels more slowly than sound",
          "feedback": "Light is far faster."
        },
        {
          "text": "Thunder is made later",
          "feedback": "Both happen together."
        },
        {
          "text": "Sound travels much more slowly than light",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "Sound has to reflect first",
          "feedback": "Sound is just slower."
        }
      ]
    },
    {
      "id": "sound-waves.p-def-medium",
      "kind": "written",
      "marks": 1,
      "level": "easy",
      "question": "State why sound needs a medium to travel.",
      "modelAnswer": "Sound is passed on by the vibrations of particles, so there must be particles (a solid, liquid or gas).",
      "form": "definition"
    },
    {
      "id": "sound-waves.p-short-guitar",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "Describe how a guitar string produces a sound that reaches your ear.",
      "modelAnswer": "The plucked string vibrates, making the air next to it vibrate.\nThe vibrations pass through the air as a (longitudinal) sound wave to the ear.",
      "form": "short"
    },
    {
      "id": "sound-waves.p-calc-speed",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "Sound travels 1020 m in 3.0 s. Calculate the speed of sound.",
      "modelAnswer": "speed = distance ÷ time = 1020 ÷ 3.0.\nspeed = 340 m/s.",
      "form": "calculation",
      "calc": {
        "answers": [
          {
            "label": "Speed of sound",
            "value": 340.0,
            "unit": "m/s"
          }
        ],
        "method": [
          {
            "text": "Uses speed = distance ÷ time: 1020 ÷ 3.0",
            "eq": "speed",
            "sub": "1020/3"
          }
        ]
      }
    },
    {
      "id": "sound-waves.p-calc-thunder",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "Thunder is heard 5.0 s after lightning is seen. The speed of sound is 340 m/s. Calculate how far away the lightning is.",
      "modelAnswer": "distance = speed × time = 340 × 5.0.\ndistance = 1700 m.",
      "form": "calculation",
      "calc": {
        "answers": [
          {
            "label": "Distance",
            "value": 1700.0,
            "unit": "m"
          }
        ],
        "method": [
          {
            "text": "Uses distance = speed × time: 340 × 5.0",
            "eq": "speed",
            "sub": "340*5"
          }
        ]
      }
    },
    {
      "id": "sound-waves.p-calc-echo",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "A girl stands 85 m from a cliff and shouts. She hears the echo 0.50 s later. Calculate the speed of sound.",
      "modelAnswer": "The sound travels to the cliff and back: distance = 2 × 85 = 170 m.\nspeed = 170 ÷ 0.50 = 340 m/s.",
      "form": "calculation",
      "calc": {
        "answers": [
          {
            "label": "Speed of sound",
            "value": 340.0,
            "unit": "m/s"
          }
        ],
        "method": [
          {
            "text": "Doubles the distance for the echo: 2 × 85 = 170 m",
            "value": 170.0
          }
        ]
      }
    },
    {
      "id": "sound-waves.p-desc-bell",
      "kind": "written",
      "marks": 3,
      "level": "easy",
      "question": "Describe an experiment to show that sound can't travel through a vacuum.",
      "modelAnswer": "Put a ringing electric bell inside a sealed glass jar connected to a vacuum pump.\nPump the air out of the jar.\nThe sound gets quieter and stops, but the hammer can still be seen hitting the bell (light still passes).",
      "form": "descriptive"
    },
    {
      "id": "sound-waves.p-desc-speaker",
      "kind": "written",
      "marks": 3,
      "level": "easy",
      "question": "Describe how a loudspeaker sends sound to a listener across a room.",
      "modelAnswer": "The loudspeaker cone vibrates backwards and forwards.\nIt pushes and pulls the air particles next to it, which pass the vibrations on.\nA longitudinal wave travels through the air to the listener's ear.",
      "form": "descriptive"
    },
    {
      "id": "sound-waves.p-x-stop",
      "kind": "numeric",
      "marks": 2,
      "level": "easy",
      "question": "A student times the gap between seeing a starting pistol's smoke and hearing the bang from 400 m away, as shown on the stopwatch. Record the time.",
      "answer": 1.21,
      "tolerance": 0.005,
      "explanation": "The stopwatch reads 00:01.21, so the time is 1.21 s.",
      "form": "practical",
      "unit": "s",
      "decimals": 2,
      "figure": {
        "alt": "A digital stopwatch display reading 00:01.21 (minutes : seconds).",
        "panels": [
          {
            "type": "scene",
            "w": 120,
            "h": 46,
            "items": [
              {
                "poly": [
                  [
                    6,
                    4
                  ],
                  [
                    114,
                    4
                  ],
                  [
                    114,
                    42
                  ],
                  [
                    6,
                    42
                  ]
                ],
                "closed": true,
                "fill": "soft"
              },
              {
                "text": "00:01.21",
                "at": [
                  60,
                  26
                ],
                "anchor": "middle"
              },
              {
                "text": "min : s",
                "at": [
                  60,
                  39
                ],
                "anchor": "middle"
              }
            ]
          }
        ]
      }
    },
    {
      "id": "sound-waves.p-x-speed-calc",
      "kind": "numeric",
      "marks": 2,
      "level": "easy",
      "question": "Using a distance of 400 m and a time of 1.20 s, calculate the speed of sound to 2 significant figures.",
      "answer": 330,
      "tolerance": 5,
      "explanation": "speed = 400 ÷ 1.20 = 333 m/s, which is 330 m/s to 2 significant figures.",
      "form": "practical",
      "unit": "m/s",
      "sigFigs": [
        2,
        2
      ]
    },
    {
      "id": "sound-waves.p-x-measure",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "To measure the distance between two students for a speed-of-sound experiment, which instrument is most suitable?",
      "options": [
        {
          "text": "A micrometer",
          "feedback": "That's for tiny lengths."
        },
        {
          "text": "A stopwatch",
          "feedback": "That measures time."
        },
        {
          "text": "A 30 cm ruler",
          "feedback": "Far too short."
        },
        {
          "text": "A trundle wheel or long tape measure",
          "correct": true,
          "feedback": "Yes. The distance is hundreds of metres."
        }
      ],
      "form": "practical"
    },
    {
      "id": "sound-waves.p-x-why-far",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "Why should the students stand far apart when measuring the speed of sound?",
      "options": [
        {
          "text": "Light needs a long distance to travel",
          "feedback": "It's about reducing the timing error."
        },
        {
          "text": "Sound travels faster over long distances",
          "feedback": "The speed doesn't change."
        },
        {
          "text": "The time is longer, so the reaction time error is a smaller fraction of it",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "It makes the sound louder",
          "feedback": "It gets quieter."
        }
      ],
      "form": "practical"
    },
    {
      "id": "sound-waves.p-prac-plan",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "Describe how two students could measure the speed of sound in air using a starting pistol and a stopwatch.",
      "modelAnswer": "Measure a large distance (e.g. 400 m) between them; one fires the pistol while the other starts the stopwatch on seeing the smoke and stops it on hearing the bang.\nSpeed = distance ÷ time (repeat and average the times).",
      "form": "practical"
    },
    {
      "id": "sound-waves.p-st-cricket",
      "kind": "case",
      "marks": 4,
      "level": "easy",
      "passage": "A spectator sits 170 m from a cricket batter. She sees the bat hit the ball and hears the sound 0.50 s later.",
      "parts": [
        {
          "kind": "written",
          "id": "sound-waves.p-st-cricket-1",
          "question": "Calculate the speed of sound.",
          "modelAnswer": "speed = distance ÷ time = 170 ÷ 0.50.\nspeed = 340 m/s.",
          "marks": 2,
          "calc": {
            "answers": [
              {
                "label": "Speed of sound",
                "value": 340.0,
                "unit": "m/s"
              }
            ],
            "method": [
              {
                "text": "Uses speed = distance ÷ time: 170 ÷ 0.50",
                "eq": "speed",
                "sub": "170/0.5"
              }
            ]
          }
        },
        {
          "kind": "written",
          "id": "sound-waves.p-st-cricket-2",
          "question": "Explain why she sees the hit before she hears it.",
          "modelAnswer": "Light travels much faster than sound.",
          "marks": 1
        },
        {
          "kind": "mcq",
          "id": "sound-waves.p-st-cricket-3",
          "question": "Which type of wave is the sound?",
          "options": [
            {
              "text": "Longitudinal",
              "correct": true,
              "feedback": "Yes."
            },
            {
              "text": "Transverse",
              "feedback": "Sound is longitudinal."
            },
            {
              "text": "Ultrasonic",
              "feedback": "The crack is in the audible range."
            },
            {
              "text": "Electromagnetic",
              "feedback": "Sound needs a medium."
            }
          ]
        }
      ],
      "form": "structured"
    },
    {
      "id": "sound-waves.p-st-bell",
      "kind": "case",
      "marks": 4,
      "level": "easy",
      "passage": "A bell is placed in a glass jar, and the air is removed with a vacuum pump.",
      "parts": [
        {
          "kind": "written",
          "id": "sound-waves.p-st-bell-1",
          "question": "State what happens to the sound that can be heard.",
          "modelAnswer": "It gets quieter (until it can't be heard).",
          "marks": 1
        },
        {
          "kind": "written",
          "id": "sound-waves.p-st-bell-2",
          "question": "Explain this observation.",
          "modelAnswer": "Sound needs a medium (particles) to travel.\nWith the air removed there is (almost) nothing to carry the vibrations.",
          "marks": 2
        },
        {
          "kind": "written",
          "id": "sound-waves.p-st-bell-3",
          "question": "State why the bell can still be seen.",
          "modelAnswer": "Light can travel through a vacuum.",
          "marks": 1
        }
      ],
      "form": "structured"
    },
    {
      "id": "sound-waves.p-solid-fast",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "**Extended:** in which material does sound generally travel fastest?",
      "options": [
        {
          "text": "A vacuum",
          "feedback": "Sound can't travel in a vacuum."
        },
        {
          "text": "A solid, such as steel",
          "correct": true,
          "feedback": "Yes. Solids > liquids > gases."
        },
        {
          "text": "A liquid, such as water",
          "feedback": "Faster than air, slower than solids."
        },
        {
          "text": "A gas, such as air",
          "feedback": "Sound is slowest in gases."
        }
      ],
      "extended": true
    },
    {
      "id": "sound-waves.p-compression",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "**Extended:** what is a compression in a sound wave?",
      "options": [
        {
          "text": "The highest point of the wave",
          "feedback": "That's a crest of a transverse wave."
        },
        {
          "text": "A region where the particles are further apart",
          "feedback": "That's a rarefaction."
        },
        {
          "text": "A region where the air particles are closer together",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "A region with no particles",
          "feedback": "There are particles everywhere in air."
        }
      ],
      "extended": true
    },
    {
      "id": "sound-waves.p-particles",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "As a sound wave travels through air, what do the air particles do?",
      "options": [
        {
          "text": "Vibrate up and down",
          "feedback": "That would be transverse."
        },
        {
          "text": "Stay still",
          "feedback": "They vibrate."
        },
        {
          "text": "Move with the sound to the listener",
          "feedback": "They only vibrate about fixed positions."
        },
        {
          "text": "Vibrate backwards and forwards along the direction the sound travels",
          "correct": true,
          "feedback": "Yes."
        }
      ]
    },
    {
      "id": "sound-waves.p-echo-time",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "A boy is 170 m from a wall. The speed of sound is 340 m/s. How long after he claps does he hear the echo?",
      "options": [
        {
          "text": "1.0 s",
          "correct": true,
          "feedback": "Yes. 340 m (there and back) ÷ 340 m/s."
        },
        {
          "text": "0.25 s",
          "feedback": "Total distance is 2 × 170 m."
        },
        {
          "text": "2.0 s",
          "feedback": "Total distance is 340 m."
        },
        {
          "text": "0.50 s",
          "feedback": "That's the time to reach the wall only."
        }
      ]
    },
    {
      "id": "sound-waves.p-reaction",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "In a speed-of-sound experiment, the timer's reaction time is about 0.2 s. Which change reduces the effect of this most?",
      "options": [
        {
          "text": "Using a louder sound",
          "feedback": "Loudness doesn't change reaction time."
        },
        {
          "text": "Increasing the distance between the students",
          "correct": true,
          "feedback": "Yes. A longer time makes 0.2 s a smaller fraction."
        },
        {
          "text": "Doing it indoors",
          "feedback": "That causes echoes."
        },
        {
          "text": "Using a shorter distance",
          "feedback": "That makes the error bigger."
        }
      ]
    },
    {
      "id": "sound-waves.p-wind",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "Why might a speed-of-sound experiment outdoors give different results in each direction on a windy day?",
      "options": [
        {
          "text": "Wind makes sound louder",
          "feedback": "It's about the speed."
        },
        {
          "text": "The wind carries the air, adding to or subtracting from the speed of sound",
          "correct": true,
          "feedback": "Yes. Swapping positions and averaging helps."
        },
        {
          "text": "Wind makes the stopwatch faster",
          "feedback": "The stopwatch is unaffected."
        },
        {
          "text": "Wind blocks light",
          "feedback": "It affects the sound's speed."
        }
      ]
    },
    {
      "id": "sound-waves.p-def-compression",
      "kind": "written",
      "marks": 1,
      "level": "average",
      "question": "**Extended:** state what is meant by a compression.",
      "modelAnswer": "A region in a (longitudinal) wave where the particles are closer together than normal.",
      "form": "definition",
      "extended": true
    },
    {
      "id": "sound-waves.p-def-speed-air",
      "kind": "written",
      "marks": 1,
      "level": "average",
      "question": "State the approximate speed of sound in air.",
      "modelAnswer": "About 330–350 m/s (e.g. 340 m/s).",
      "form": "definition"
    },
    {
      "id": "sound-waves.p-short-solid",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "**Extended:** a student puts her ear to a long metal railing while a friend taps the far end. She hears two taps. Explain why.",
      "modelAnswer": "Sound travels faster in solids than in gases.\nSo the sound through the metal arrives first, then the sound through the air.",
      "form": "short",
      "extended": true
    },
    {
      "id": "sound-waves.p-short-moon",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "Astronauts on the Moon can't talk to each other directly without radios. Explain why.",
      "modelAnswer": "There is no air on the Moon (a vacuum).\nSound needs a medium to travel, but radio (EM) waves can travel through a vacuum.",
      "form": "short"
    },
    {
      "id": "sound-waves.p-calc-stadium",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "A student at one end of a field sees a friend bang two blocks together and hears the sound 0.60 s later. The speed of sound is 340 m/s. Calculate the length of the field.",
      "modelAnswer": "distance = speed × time = 340 × 0.60.\ndistance = 204 m (about 200 m).",
      "form": "calculation",
      "calc": {
        "answers": [
          {
            "label": "Length of the field",
            "value": 204.0,
            "unit": "m"
          }
        ],
        "method": [
          {
            "text": "Uses distance = speed × time: 340 × 0.60",
            "eq": "speed",
            "sub": "340*0.6"
          }
        ]
      }
    },
    {
      "id": "sound-waves.p-calc-wl",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "A tuning fork makes a note of 512 Hz. The speed of sound in air is 340 m/s. Calculate the wavelength.",
      "modelAnswer": "λ = v ÷ f = 340 ÷ 512.\nλ = 0.66 m.",
      "form": "calculation",
      "calc": {
        "answers": [
          {
            "label": "Wavelength",
            "value": 0.664062,
            "unit": "m"
          }
        ],
        "method": [
          {
            "text": "Uses λ = v ÷ f: 340 ÷ 512",
            "eq": "wave",
            "sub": "340/512"
          }
        ]
      }
    },
    {
      "id": "sound-waves.p-desc-measure",
      "kind": "written",
      "marks": 4,
      "level": "average",
      "question": "Describe how to measure the speed of sound in air using an echo from a wall.",
      "modelAnswer": "Stand a measured distance (e.g. 100 m, with a tape measure) from a large flat wall.\nClap and time how long the echo takes to return with a stopwatch (or clap in time with the echoes and time 20 claps).\nThe sound travels twice the distance to the wall.\nSpeed = (2 × distance) ÷ time; repeat and average.",
      "form": "descriptive"
    },
    {
      "id": "sound-waves.p-desc-cr",
      "kind": "written",
      "marks": 3,
      "level": "average",
      "question": "**Extended:** describe how a sound wave travels through air, using the terms compression and rarefaction.",
      "modelAnswer": "The vibrating source pushes the air particles together, forming a compression, then pulls back, forming a rarefaction where they are spread out.\nThe particles vibrate parallel to the direction of travel and pass the vibration on to their neighbours.\nSo a series of compressions and rarefactions moves away from the source.",
      "form": "descriptive",
      "extended": true
    },
    {
      "id": "sound-waves.p-x-plot-v",
      "kind": "plot",
      "marks": 4,
      "level": "average",
      "question": "Students measure the time t for sound to travel different distances d across a field. Plot d against t, draw the line of best fit and find its gradient.",
      "points": [
        [
          0.3,
          100
        ],
        [
          0.58,
          200
        ],
        [
          0.9,
          300
        ],
        [
          1.17,
          400
        ],
        [
          1.49,
          500
        ],
        [
          1.76,
          600
        ]
      ],
      "x": {
        "label": "time / s",
        "max": 2.0,
        "step": 0.5
      },
      "y": {
        "label": "distance / m",
        "max": 600,
        "step": 100
      },
      "gradientMeaning": "the speed of sound in air (m/s)",
      "explanation": "The gradient, about 340 m/s, is the speed of sound: distance ÷ time.",
      "form": "practical",
      "table": [
        [
          "0.30",
          "100"
        ],
        [
          "0.58",
          "200"
        ],
        [
          "0.90",
          "300"
        ],
        [
          "1.17",
          "400"
        ],
        [
          "1.49",
          "500"
        ],
        [
          "1.76",
          "600"
        ]
      ],
      "gradientUnit": "m/s"
    },
    {
      "id": "sound-waves.p-x-mean",
      "kind": "numeric",
      "marks": 2,
      "level": "average",
      "question": "Four timings for sound to travel 500 m are 1.52 s, 1.46 s, 1.49 s and 1.47 s. Calculate the mean time.",
      "answer": 1.485,
      "tolerance": 0.006,
      "explanation": "Mean = (1.52 + 1.46 + 1.49 + 1.47) ÷ 4 = 5.94 ÷ 4 = 1.485 s (1.49 s).",
      "form": "practical",
      "unit": "s",
      "sigFigs": [
        3,
        4
      ]
    },
    {
      "id": "sound-waves.p-x-swap",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "Two students measure the speed of sound on a windy day. How can they reduce the effect of the wind?",
      "options": [
        {
          "text": "Swap positions and repeat, then average the two speeds",
          "correct": true,
          "feedback": "Yes. The wind helps one way and hinders the other."
        },
        {
          "text": "Only time in one direction",
          "feedback": "Swapping and averaging cancels the wind."
        },
        {
          "text": "Use a louder sound",
          "feedback": "That doesn't cancel the wind."
        },
        {
          "text": "Stand closer together",
          "feedback": "That makes timing errors bigger."
        }
      ],
      "form": "practical"
    },
    {
      "id": "sound-waves.p-prac-improve",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "Suggest two ways to make a measurement of the speed of sound using a stopwatch more accurate.",
      "modelAnswer": "Use a large distance so that the reaction-time error is a small fraction of the time.\nRepeat the timing several times (or use several timers) and calculate a mean.",
      "form": "practical"
    },
    {
      "id": "sound-waves.p-st-field",
      "kind": "case",
      "marks": 5,
      "level": "average",
      "passage": "Two students measure the speed of sound across a field. One bangs two wooden blocks together; the other, 300 m away, times the sound.",
      "parts": [
        {
          "kind": "written",
          "id": "sound-waves.p-st-field-1",
          "question": "State when the timer should start and stop the stopwatch.",
          "modelAnswer": "Start when the blocks are seen to hit.\nStop when the sound is heard.",
          "marks": 2
        },
        {
          "kind": "written",
          "id": "sound-waves.p-st-field-2",
          "question": "The time measured is 0.88 s. Calculate the speed of sound.",
          "modelAnswer": "speed = 300 ÷ 0.88.\nspeed = 340 m/s.",
          "marks": 2,
          "calc": {
            "answers": [
              {
                "label": "Speed of sound",
                "value": 340.909,
                "unit": "m/s"
              }
            ],
            "method": [
              {
                "text": "Uses speed = distance ÷ time: 300 ÷ 0.88",
                "eq": "speed",
                "sub": "300/0.88"
              }
            ]
          }
        },
        {
          "kind": "written",
          "id": "sound-waves.p-st-field-3",
          "question": "Explain why the students repeat the experiment several times.",
          "modelAnswer": "To reduce the effect of random errors (reaction time) by taking a mean.",
          "marks": 1
        }
      ],
      "form": "structured"
    },
    {
      "id": "sound-waves.p-st-media",
      "kind": "case",
      "marks": 4,
      "level": "average",
      "passage": "**Extended:** the speeds of sound in three materials are 340 m/s, 1500 m/s and 5100 m/s.",
      "parts": [
        {
          "kind": "written",
          "id": "sound-waves.p-st-media-1",
          "question": "State which speed is most likely for steel, water and air.",
          "modelAnswer": "Steel 5100 m/s, water 1500 m/s.\nAir 340 m/s.",
          "marks": 2
        },
        {
          "kind": "written",
          "id": "sound-waves.p-st-media-2",
          "question": "State the general rule about the speed of sound in solids, liquids and gases.",
          "modelAnswer": "Fastest in solids, slower in liquids and slowest in gases.",
          "marks": 1
        },
        {
          "kind": "mcq",
          "id": "sound-waves.p-st-media-3",
          "question": "Why can't sound travel through outer space?",
          "options": [
            {
              "text": "It is too cold",
              "feedback": "Temperature isn't the reason."
            },
            {
              "text": "It is a vacuum, with no particles to carry the vibrations",
              "correct": true,
              "feedback": "Yes."
            },
            {
              "text": "Light blocks it",
              "feedback": "It needs particles."
            },
            {
              "text": "Sound is too slow",
              "feedback": "It needs a medium."
            }
          ]
        }
      ],
      "form": "structured",
      "extended": true
    },
    {
      "id": "sound-waves.p-two-taps",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "**Extended:** a hammer hits one end of a 1020 m steel rail. A listener at the other end hears two sounds, through the steel (5100 m/s) and the air (340 m/s). What is the time between them?",
      "options": [
        {
          "text": "2.8 s",
          "correct": true,
          "feedback": "Yes. 3.0 s through air minus 0.20 s through steel."
        },
        {
          "text": "3.2 s",
          "feedback": "Subtract the times, don't add."
        },
        {
          "text": "0.20 s",
          "feedback": "That's the time through the steel."
        },
        {
          "text": "3.0 s",
          "feedback": "That's the time through the air only."
        }
      ],
      "extended": true
    },
    {
      "id": "sound-waves.p-cr-distance",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "**Extended:** a sound has a wavelength of 0.80 m. What is the distance from the centre of a compression to the centre of the next rarefaction?",
      "options": [
        {
          "text": "0.20 m",
          "feedback": "Half of 0.80 m."
        },
        {
          "text": "0.80 m",
          "feedback": "Compression to compression is one wavelength."
        },
        {
          "text": "1.60 m",
          "feedback": "It's half a wavelength."
        },
        {
          "text": "0.40 m",
          "correct": true,
          "feedback": "Yes. Half a wavelength."
        }
      ],
      "extended": true
    },
    {
      "id": "sound-waves.p-freq-medium",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "A sound wave passes from air into water, where it travels about 4 times faster. What happens to its wavelength?",
      "options": [
        {
          "text": "It stays the same",
          "feedback": "The speed changes, so λ changes."
        },
        {
          "text": "The frequency becomes 4 times higher",
          "feedback": "The frequency is set by the source."
        },
        {
          "text": "It becomes about 4 times shorter",
          "feedback": "Faster at the same frequency means longer λ."
        },
        {
          "text": "It becomes about 4 times longer, because the frequency stays the same",
          "correct": true,
          "feedback": "Yes."
        }
      ]
    },
    {
      "id": "sound-waves.p-clap-rhythm",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "A student claps so that each clap coincides with the echo of the previous one. She is 50 m from the wall and makes 20 claps in 6.0 s. What speed of sound does this give?",
      "options": [
        {
          "text": "3.3 m/s",
          "feedback": "Find the time per clap first."
        },
        {
          "text": "660 m/s",
          "feedback": "Use 100 m per clap, not 200 m."
        },
        {
          "text": "330 m/s",
          "correct": true,
          "feedback": "Yes. Each echo takes 6.0 ÷ 20 = 0.30 s for 100 m."
        },
        {
          "text": "170 m/s",
          "feedback": "Each interval is a there-and-back trip of 100 m."
        }
      ]
    },
    {
      "id": "sound-waves.p-light-time",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "In a speed-of-sound experiment over 500 m, why can the time taken by the light to reach the timer be ignored?",
      "options": [
        {
          "text": "Light travels so fast that its travel time is tiny compared with the sound's",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "Light doesn't need to travel",
          "feedback": "It does, but very quickly."
        },
        {
          "text": "The stopwatch is started by sound",
          "feedback": "It is started on seeing."
        },
        {
          "text": "Light and sound travel at the same speed",
          "feedback": "Light is about a million times faster."
        }
      ]
    },
    {
      "id": "sound-waves.p-def-rarefaction",
      "kind": "written",
      "marks": 1,
      "level": "difficult",
      "question": "**Extended:** state what is meant by a rarefaction.",
      "modelAnswer": "A region in a (longitudinal) wave where the particles are further apart than normal.",
      "form": "definition",
      "extended": true
    },
    {
      "id": "sound-waves.p-def-longitudinal",
      "kind": "written",
      "marks": 1,
      "level": "difficult",
      "question": "Explain why sound is described as a longitudinal wave.",
      "modelAnswer": "The particles of the medium vibrate parallel to the direction in which the sound travels.",
      "form": "definition"
    },
    {
      "id": "sound-waves.p-short-why-solids",
      "kind": "written",
      "marks": 2,
      "level": "difficult",
      "question": "**Extended:** a whale song travels much further and faster in the sea than a shout does in air. State how the speed of sound in water compares with air, and the general rule for solids, liquids and gases.",
      "modelAnswer": "Sound travels faster in water (about 1500 m/s) than in air (about 340 m/s).\nIn general sound is fastest in solids, slower in liquids and slowest in gases.",
      "form": "short",
      "extended": true
    },
    {
      "id": "sound-waves.p-calc-rail",
      "kind": "written",
      "marks": 3,
      "level": "difficult",
      "question": "**Extended:** a rail is 680 m long. Sound travels at 5100 m/s in the steel and 340 m/s in air. Someone at one end hits the rail. Calculate the time between the two sounds heard at the other end.",
      "modelAnswer": "Time through steel = 680 ÷ 5100 = 0.13 s.\nTime through air = 680 ÷ 340 = 2.0 s.\nTime between them = 2.0 − 0.13 = 1.9 s.",
      "form": "calculation",
      "extended": true,
      "calc": {
        "answers": [
          {
            "label": "Time through the steel",
            "value": 0.133333,
            "unit": "s"
          },
          {
            "label": "Time through the air",
            "value": 2.0,
            "unit": "s"
          },
          {
            "label": "Time between the sounds",
            "value": 1.86667,
            "unit": "s",
            "ecf": "a2 - a1"
          }
        ]
      }
    },
    {
      "id": "sound-waves.p-calc-claps",
      "kind": "written",
      "marks": 3,
      "level": "difficult",
      "question": "A student stands 66 m from a wall and claps in time with the echoes. Her friend times 30 claps as 12.0 s. Calculate the speed of sound.",
      "modelAnswer": "Time for one echo = 12.0 ÷ 30 = 0.40 s.\nDistance for one echo = 2 × 66 = 132 m.\nspeed = 132 ÷ 0.40 = 330 m/s.",
      "form": "calculation",
      "calc": {
        "answers": [
          {
            "label": "Speed of sound",
            "value": 330.0,
            "unit": "m/s"
          }
        ],
        "method": [
          {
            "text": "Time for one echo: 12.0 ÷ 30 = 0.40 s",
            "sub": "12/30",
            "value": 0.4
          },
          {
            "text": "Distance for one echo: 2 × 66 = 132 m",
            "value": 132.0
          }
        ]
      }
    },
    {
      "id": "sound-waves.p-desc-medium-speed",
      "kind": "written",
      "marks": 3,
      "level": "difficult",
      "question": "**Extended:** explain, in terms of particles, why sound travels through air but not through a vacuum, and why it travels faster in solids.",
      "modelAnswer": "Sound is passed on by particles vibrating and pushing on their neighbours.\nA vacuum has no particles, so the vibrations can't be passed on.\nIn solids the particles are close together and strongly linked, so the vibrations are passed on more quickly.",
      "form": "descriptive",
      "extended": true
    },
    {
      "id": "sound-waves.p-x-plot-echo",
      "kind": "plot",
      "marks": 4,
      "level": "difficult",
      "question": "A student stands at different distances d from a wall and measures the echo time t. Choose suitable scales, plot 2d against t, draw the line of best fit and find its gradient.",
      "points": [
        [
          0.12,
          40
        ],
        [
          0.24,
          80
        ],
        [
          0.35,
          120
        ],
        [
          0.48,
          160
        ],
        [
          0.58,
          200
        ],
        [
          0.71,
          240
        ]
      ],
      "x": {
        "label": "echo time / s",
        "max": 0.8,
        "step": 0.1
      },
      "y": {
        "label": "2d / m",
        "max": 240,
        "step": 40
      },
      "gradientMeaning": "the speed of sound (m/s)",
      "explanation": "The gradient, about 341 m/s, is the speed of sound: the sound travels 2d in time t. Suitable scales use more than half the grid.",
      "form": "practical",
      "scaleChoices": {
        "x": [
          0.05,
          0.1,
          0.2
        ],
        "y": [
          20,
          40,
          50
        ],
        "squares": [
          8,
          6
        ]
      },
      "table": [
        [
          "0.12",
          "40"
        ],
        [
          "0.24",
          "80"
        ],
        [
          "0.35",
          "120"
        ],
        [
          "0.48",
          "160"
        ],
        [
          "0.58",
          "200"
        ],
        [
          "0.71",
          "240"
        ]
      ],
      "gradientUnit": "m/s"
    },
    {
      "id": "sound-waves.p-prac-plan-solid",
      "kind": "written",
      "marks": 4,
      "level": "difficult",
      "question": "**Extended:** plan an experiment to compare the speed of sound in air with the speed of sound in a long steel railing.",
      "modelAnswer": "Measure the length of the railing (e.g. 200 m) with a tape measure.\nOne student hits one end with a hammer while another, with an ear near the other end, hears two sounds.\nUse two microphones and an electronic timer (a stopwatch is too slow) to time each sound's arrival.\nSpeed = length ÷ time for each; repeat and average.",
      "form": "practical",
      "extended": true
    },
    {
      "id": "sound-waves.p-x-electronic",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "Over a distance of only 2 m, how can the speed of sound be measured accurately?",
      "options": [
        {
          "text": "Counting echoes by ear",
          "feedback": "The times are too short."
        },
        {
          "text": "A hand-held stopwatch",
          "feedback": "Reaction time is far longer than 6 ms."
        },
        {
          "text": "Two microphones connected to an electronic timer",
          "correct": true,
          "feedback": "Yes. The time is only about 6 ms."
        },
        {
          "text": "A metre rule only",
          "feedback": "You need to measure time too."
        }
      ],
      "form": "practical"
    },
    {
      "id": "sound-waves.p-x-anomaly",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "Timings for sound to travel 400 m are 1.18 s, 1.21 s, 0.95 s and 1.20 s. What should the student do with 0.95 s?",
      "options": [
        {
          "text": "Use only 0.95 s, the fastest",
          "feedback": "It's likely an error."
        },
        {
          "text": "Double it",
          "feedback": "There's no reason to double it."
        },
        {
          "text": "Use it: all results count equally",
          "feedback": "It's clearly far from the others."
        },
        {
          "text": "Treat it as anomalous, leave it out of the mean, and repeat if possible",
          "correct": true,
          "feedback": "Yes."
        }
      ],
      "form": "practical"
    },
    {
      "id": "sound-waves.p-st-two-sounds",
      "kind": "case",
      "marks": 5,
      "level": "difficult",
      "passage": "**Extended:** during a storm, a boy sees lightning and then hears thunder 4.5 s later. His friend, underwater in a pool nearby, hears it slightly differently. (Speed of sound: air 340 m/s, water 1500 m/s)",
      "parts": [
        {
          "kind": "written",
          "id": "sound-waves.p-st-two-sounds-1",
          "question": "Calculate how far away the lightning struck.",
          "modelAnswer": "distance = 340 × 4.5.\n= 1530 m (about 1500 m).",
          "marks": 2,
          "calc": {
            "answers": [
              {
                "label": "Distance to the lightning",
                "value": 1530.0,
                "unit": "m"
              }
            ],
            "method": [
              {
                "text": "Uses distance = speed × time: 340 × 4.5",
                "eq": "speed",
                "sub": "340*4.5"
              }
            ]
          }
        },
        {
          "kind": "written",
          "id": "sound-waves.p-st-two-sounds-2",
          "question": "Explain why the lightning is seen almost instantly.",
          "modelAnswer": "Light travels at about 3.0 × 10⁸ m/s, far faster than sound.",
          "marks": 1
        },
        {
          "kind": "written",
          "id": "sound-waves.p-st-two-sounds-3",
          "question": "State how the speed of the sound changes as it enters the water, and what happens to its frequency.",
          "modelAnswer": "It speeds up (to about 1500 m/s).\nThe frequency stays the same (the wavelength increases).",
          "marks": 2
        }
      ],
      "form": "structured",
      "extended": true
    },
  ],
  // practice-bank:end
};
