import type { Topic } from "../../schema";

export const storageUnits: Topic = {
  id: "storage-units",
  title: "Data storage units and file sizes",
  summary: "Bits, bytes, KiB, MiB, GiB up to EiB, always in steps of 1024, and how to calculate the size of an image or sound file.",
  minutes: 15,
  screens: [
    {
      type: "hook",
      messages: ["A phone's storage says 128 GiB. A song is about 4 MiB."],
      question: {
        kind: "mcq",
        id: "storage-units.songs",
        question: "Roughly how many songs fit? (1 GiB = 1024 MiB)",
        options: [
          { text: "About 32 000", correct: true, feedback: "Yes. 128 × 1024 = 131 072 MiB, and 131 072 ÷ 4 = 32 768 songs." },
          { text: "About 32", feedback: "128 ÷ 4 = 32 forgets that each GiB holds 1024 MiB." },
          { text: "About 512", feedback: "Convert GiB to MiB first: 128 × 1024 MiB." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "The units: a **bit** is one binary digit. A **nibble** is 4 bits. A **byte** is 8 bits.",
        "Then each unit is 1024 of the one before: 1024 bytes = 1 **kibibyte** (KiB), 1024 KiB = 1 **mebibyte** (MiB), 1024 MiB = 1 **gibibyte** (GiB), then **tebibyte** (TiB), **pebibyte** (PiB), **exbibyte** (EiB).",
        "Why 1024? It's 2¹⁰, a power of 2, which suits binary. The syllabus says calculations must use 1024, not 1000.",
      ],
    },
    {
      type: "name-it",
      term: "Data storage units",
      statement: "8 bits = 1 byte; 1024 bytes = 1 KiB; 1024 KiB = 1 MiB; 1024 MiB = 1 GiB; 1024 GiB = 1 TiB; 1024 TiB = 1 PiB; 1024 PiB = 1 EiB. (A nibble is 4 bits.)",
    },
    {
      type: "predict",
      question: {
        kind: "mcq",
        id: "storage-units.convert",
        question: "How many bytes are in 3 KiB?",
        options: [
          { text: "3072", correct: true, feedback: "Yes. 3 × 1024 = 3072 bytes." },
          { text: "3000", feedback: "The syllabus uses 1024 bytes per KiB, not 1000." },
          { text: "24", feedback: "That's 3 × 8: bits in 3 bytes. A KiB is 1024 bytes." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "**Image file size** (bits) = width × height × colour depth. **Sound file size** (bits) = sample rate × sample resolution × length in seconds.",
        "Then convert to the unit the question asks for: ÷ 8 for bytes, then ÷ 1024 for each step up (KiB, MiB, GiB). Always give the answer in the unit specified.",
      ],
    },
    {
      type: "trap",
      messages: ["A student calculates an image of 1024 × 1024 pixels with 8-bit colour depth and writes \"8 MiB\"."],
      question: {
        kind: "mcq",
        id: "storage-units.bits-bytes",
        question: "What did the student forget?",
        options: [
          { text: "To divide by 8: the answer in bits must be changed to bytes first, so it's 1 MiB", correct: true, feedback: "Yes. 1024 × 1024 × 8 bits = 8 388 608 bits = 1 048 576 bytes = 1024 KiB = 1 MiB." },
          { text: "To multiply by 1024", feedback: "The data is in bits; divide by 8 to get bytes, then by 1024 twice to get MiB." },
          { text: "Nothing: 8 MiB is right", feedback: "1024 × 1024 × 8 is in bits. In bytes it is 1 048 576, which is exactly 1 MiB." },
          { text: "To use 1000 instead of 1024", feedback: "The syllabus uses 1024. The missing step is dividing bits by 8." },
        ],
      },
    },
    {
      type: "worked",
      problem: "A sound clip is recorded for 10 seconds at a sample rate of 44 100 Hz with a sample resolution of 16 bits. Calculate its file size in KiB.",
      steps: [
        "Bits = sample rate × resolution × time = 44 100 × 16 × 10 = 7 056 000 bits.",
        "Bytes = 7 056 000 ÷ 8 = 882 000 bytes.",
        "KiB = 882 000 ÷ 1024 = 861.3 KiB (to 1 decimal place).",
      ],
      answer: "About 861 KiB.",
    },
    {
      type: "explain-it",
      id: "storage-units.teach",
      prompt: "Teach it: explain step by step how to work out the file size, in MiB, of an image that is 2048 by 1024 pixels with a colour depth of 16 bits.",
      modelAnswer:
        "First multiply width × height × colour depth to get the size in bits: 2048 × 1024 × 16 = 33 554 432 bits. Divide by 8 to get bytes: 4 194 304 bytes. Divide by 1024 to get KiB: 4096 KiB. Divide by 1024 again to get MiB: 4 MiB. Always use 1024, and give the answer in the unit asked for.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "mcq",
          kind: "mcq",
          id: "storage-units.exam-largest",
          question: "Which is the largest?",
          options: [
            { text: "1 TiB", correct: true, feedback: "Yes. 1 TiB = 1024 GiB." },
            { text: "1000 GiB", feedback: "1 TiB is 1024 GiB, so 1000 GiB is a little smaller." },
            { text: "1 000 000 MiB", feedback: "1 000 000 MiB ÷ 1024 ≈ 977 GiB, smaller than 1 TiB." },
            { text: "1 PiB ÷ 2048", feedback: "1 PiB = 1024 TiB, so ÷ 2048 is 0.5 TiB." },
          ],
        },
        {
          format: "structured",
          kind: "written",
          id: "storage-units.exam-order",
          question: "Name the data storage units, in order, from a byte up to a tebibyte. [2]",
          modelAnswer: "Byte, kibibyte (KiB), mebibyte (MiB),\ngibibyte (GiB), tebibyte (TiB).",
        },
        {
          format: "structured",
          kind: "written",
          id: "storage-units.exam-image",
          question: "An image is 800 × 600 pixels with a colour depth of 24 bits. Calculate its file size in KiB. Show your working. [3]",
          modelAnswer: "800 × 600 × 24 = 11 520 000 bits.\n11 520 000 ÷ 8 = 1 440 000 bytes.\n1 440 000 ÷ 1024 = 1406.25 KiB.",
        },
      ],
    },
    {
      type: "cheatsheet",
      definitions: [
        { term: "Byte", meaning: "8 bits." },
        { term: "Kibibyte (KiB)", meaning: "1024 bytes." },
        { term: "Mebibyte (MiB)", meaning: "1024 kibibytes." },
      ],
      formulas: [
        { tex: "\\text{image size (bits)} = \\text{width} \\times \\text{height} \\times \\text{colour depth}", note: "Width and height in pixels." },
        { tex: "\\text{sound size (bits)} = \\text{sample rate} \\times \\text{resolution} \\times \\text{time}", note: "Sample rate in Hz, resolution in bits, time in seconds." },
      ],
      points: [
        "bit → nibble (4 bits) → byte (8 bits) → KiB → MiB → GiB → TiB → PiB → EiB, each ×1024 from byte upwards.",
        "Bits ÷ 8 = bytes; then ÷ 1024 for each unit up.",
        "Always use 1024, and give the answer in the unit the question specifies.",
      ],
      mistakes: [
        "Don't forget ÷ 8 (bits to bytes).",
        "Don't use 1000.",
        "Don't give the answer in a different unit from the one asked for.",
      ],
      examTips: [
        "Show each step (bits, bytes, KiB …): working marks are available.",
        "No calculators in Paper 1: questions use numbers that divide neatly, often powers of 2.",
      ],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "storage-units.p-def-byte",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "State how many bits there are in a byte, and how many bytes there are in a kibibyte.",
      "modelAnswer": "There are 8 bits in a byte.\nThere are 1024 bytes in a kibibyte (KiB).",
      "form": "definition"
    },
    {
      "id": "storage-units.p-calc-64",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "An icon is 64 × 64 pixels with a colour depth of 8 bits. Calculate its file size in bytes.",
      "modelAnswer": "64 × 64 × 8 = 32 768 bits.\n32 768 ÷ 8 = 4096 bytes.",
      "form": "calculation",
      "calc": {
        "answers": [
          {
            "label": "File size",
            "value": 4096.0,
            "unit": "bytes",
            "unitGiven": true
          }
        ],
        "method": [
          {
            "text": "Image size in bits: 64 × 64 × 8 = 32 768",
            "sub": [
              "64*64*8",
              "64*8*64",
              "64*64*8",
              "64*8*64",
              "8*64*64",
              "8*64*64"
            ],
            "value": 32768.0
          }
        ]
      }
    },
    {
      "id": "storage-units.p-g-sizes",
      "kind": "grid",
      "marks": 3,
      "level": "easy",
      "question": "Tick (✓) to show whether each statement is true or false.",
      "columns": [
        "True",
        "False"
      ],
      "rows": [
        {
          "label": "1 kibibyte (KiB) is 1024 bytes",
          "answer": [
            0
          ]
        },
        {
          "label": "1 byte is 4 bits",
          "answer": [
            1
          ]
        },
        {
          "label": "1 mebibyte (MiB) is larger than 1 gibibyte (GiB)",
          "answer": [
            1
          ]
        }
      ],
      "explanation": "1 KiB = 1024 bytes is true. A byte is 8 bits (4 bits is a nibble). 1 GiB = 1024 MiB, so a MiB is smaller.",
      "form": "table"
    },
    {
      "id": "storage-units.p-calc-sound",
      "kind": "written",
      "marks": 3,
      "level": "average",
      "question": "A sound clip is recorded at a sample rate of 16 000 Hz with a sample resolution of 8 bits. It lasts 64 seconds. Calculate the file size in KiB.",
      "modelAnswer": "16 000 × 8 × 64 = 8 192 000 bits.\n8 192 000 ÷ 8 = 1 024 000 bytes.\n1 024 000 ÷ 1024 = 1000 KiB.",
      "form": "calculation",
      "calc": {
        "answers": [
          {
            "label": "File size",
            "value": 1000.0,
            "unit": "KiB",
            "unitGiven": true
          }
        ],
        "method": [
          {
            "text": "Bits: 16 000 × 8 × 64 = 8 192 000",
            "sub": [
              "16000*8*64",
              "16000*64*8",
              "8*16000*64",
              "8*64*16000",
              "64*16000*8",
              "64*8*16000"
            ],
            "value": 8192000.0
          },
          {
            "text": "Bytes: ÷ 8 = 1 024 000",
            "value": 1024000.0
          }
        ]
      }
    },
    {
      "id": "storage-units.p-g-units",
      "kind": "grid",
      "marks": 4,
      "level": "average",
      "question": "Tick (✓) to show whether each statement is true or false.",
      "columns": [
        "True",
        "False"
      ],
      "rows": [
        {
          "label": "1 GiB = 1024 MiB",
          "answer": [
            0
          ]
        },
        {
          "label": "1 KiB = 1000 bytes",
          "answer": [
            1
          ]
        },
        {
          "label": "1 nibble = 4 bits",
          "answer": [
            0
          ]
        },
        {
          "label": "1 TiB is larger than 1 PiB",
          "answer": [
            1
          ]
        }
      ],
      "explanation": "1 GiB = 1024 MiB and 1 nibble = 4 bits are true. A KiB is 1024 bytes, not 1000. A PiB is 1024 TiB, so a TiB is smaller.",
      "form": "table"
    },
    {
      "id": "storage-units.p-st-music",
      "kind": "case",
      "marks": 5,
      "level": "average",
      "passage": "A music app stores songs. One song is recorded at 32 000 Hz with a sample resolution of 16 bits, and lasts 128 seconds.",
      "parts": [
        {
          "kind": "written",
          "id": "storage-units.p-st-music-1",
          "question": "Calculate the file size of the song in MiB. Show your working.",
          "modelAnswer": "32 000 × 16 × 128 = 65 536 000 bits.\n65 536 000 ÷ 8 = 8 192 000 bytes.\n8 192 000 ÷ 1024 ÷ 1024 = 7.8125 MiB (about 7.8 MiB).",
          "marks": 3,
          "calc": {
            "answers": [
              {
                "label": "File size",
                "value": 7.8125,
                "unit": "MiB",
                "unitGiven": true,
                "tol": 0.02
              }
            ],
            "method": [
              {
                "text": "Bits: 32 000 × 16 × 128 = 65 536 000",
                "sub": [
                  "32000*16*128",
                  "32000*128*16",
                  "16*32000*128",
                  "16*128*32000",
                  "128*32000*16",
                  "128*16*32000"
                ],
                "value": 65536000.0
              },
              {
                "text": "Bytes: ÷ 8 = 8 192 000",
                "value": 8192000.0
              }
            ]
          }
        },
        {
          "kind": "written",
          "id": "storage-units.p-st-music-2",
          "question": "The app reduces the sample rate to save storage. State one effect on the song apart from file size.",
          "modelAnswer": "The sound quality / accuracy of the recording is reduced.",
          "marks": 1
        },
        {
          "kind": "mcq",
          "id": "storage-units.p-st-music-3",
          "question": "Which type of compression is reducing the sample rate?",
          "options": [
            {
              "text": "Lossless",
              "feedback": "The removed samples can't be restored."
            },
            {
              "text": "Lossy",
              "correct": true,
              "feedback": "Yes. Samples are removed permanently."
            },
            {
              "text": "Neither: it isn't compression",
              "feedback": "It reduces the file size by removing data, so it's lossy compression."
            },
            {
              "text": "Run length encoding",
              "feedback": "RLE is a lossless method."
            }
          ]
        }
      ],
      "form": "structured"
    },
    {
      "id": "storage-units.p-largest",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "Which of these is the largest amount of data?",
      "options": [
        {
          "text": "16 000 000 000 bits",
          "feedback": "16 × 10⁹ bits = 2 × 10⁹ bytes ≈ 1907 MiB, smaller than 2048 MiB."
        },
        {
          "text": "2 GiB",
          "correct": true,
          "feedback": "Yes. 2 GiB = 2048 MiB."
        },
        {
          "text": "2000 MiB",
          "feedback": "2 GiB = 2048 MiB, so 2000 MiB is smaller."
        },
        {
          "text": "2 000 000 KiB",
          "feedback": "2 000 000 KiB ÷ 1024 ≈ 1953 MiB, smaller than 2048 MiB."
        }
      ]
    },
    {
      "id": "storage-units.p-calc-song-mib",
      "kind": "written",
      "marks": 3,
      "level": "difficult",
      "question": "A recording lasts 4 minutes, with a sample rate of 44 100 Hz and a sample resolution of 16 bits. Calculate the file size in MiB, to 1 decimal place.",
      "modelAnswer": "4 minutes = 240 seconds; 44 100 × 16 × 240 = 169 344 000 bits.\n169 344 000 ÷ 8 = 21 168 000 bytes.\n21 168 000 ÷ 1024 ÷ 1024 ≈ 20.2 MiB.",
      "form": "calculation",
      "calc": {
        "answers": [
          {
            "label": "File size",
            "value": 20.1874,
            "unit": "MiB",
            "unitGiven": true,
            "tol": 0.05
          }
        ],
        "method": [
          {
            "text": "Bits: 44 100 × 16 × 240 (4 minutes = 240 s) = 169 344 000",
            "sub": [
              "44100*16*240",
              "44100*240*16",
              "16*44100*240",
              "16*240*44100",
              "240*44100*16",
              "240*16*44100"
            ],
            "value": 169344000.0
          },
          {
            "text": "Bytes: ÷ 8 = 21 168 000",
            "value": 21168000.0
          }
        ]
      }
    },
    {
      "id": "storage-units.p-st-sprite",
      "kind": "case",
      "marks": 6,
      "level": "difficult",
      "passage": "A game has 64 character sprites. Each sprite is 32 × 32 pixels, with a colour depth of 4 bits.",
      "parts": [
        {
          "kind": "typed",
          "id": "storage-units.p-st-sprite-1",
          "question": "How many colours can each pixel be?",
          "fields": [
            {
              "answers": [
                "16"
              ],
              "format": "denary",
              "label": "Colours"
            }
          ],
          "explanation": "2⁴ = 16 colours.",
          "marks": 1
        },
        {
          "kind": "written",
          "id": "storage-units.p-st-sprite-2",
          "question": "Calculate the total file size of all 64 sprites in KiB.",
          "modelAnswer": "One sprite: 32 × 32 × 4 = 4096 bits = 512 bytes.\nAll 64 sprites: 64 × 512 = 32 768 bytes.\n32 768 ÷ 1024 = 32 KiB.",
          "marks": 3,
          "calc": {
            "answers": [
              {
                "label": "Total file size",
                "value": 32.0,
                "unit": "KiB",
                "unitGiven": true
              }
            ],
            "method": [
              {
                "text": "One sprite: 32 × 32 × 4 = 4096 bits (512 bytes)",
                "sub": [
                  "32*32*4",
                  "32*4*32",
                  "32*32*4",
                  "32*4*32",
                  "4*32*32",
                  "4*32*32"
                ],
                "value": 4096.0
              },
              {
                "text": "All 64 sprites: 32 768 bytes",
                "value": 32768.0
              }
            ]
          }
        },
        {
          "kind": "written",
          "id": "storage-units.p-st-sprite-3",
          "question": "The designer wants more realistic colours without changing the resolution. State the change needed and its effect on file size.",
          "modelAnswer": "Increase the colour depth (e.g. to 8 bits per pixel).\nThe file size increases (doubles if the colour depth doubles).",
          "marks": 2
        }
      ],
      "form": "structured"
    },
  ],
  // practice-bank:end
};
