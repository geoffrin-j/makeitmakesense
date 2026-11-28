import type { Topic } from "../../schema";

export const images: Topic = {
  id: "images",
  title: "Representing images",
  summary: "Zoom right into a photo and you see tiny squares. Pixels, resolution and colour depth, and how they change the quality and the file size.",
  minutes: 12,
  screens: [
    {
      type: "hook",
      messages: ["You zoom in a long way on a photo on your phone. It turns into a grid of small coloured squares."],
      question: {
        kind: "mcq",
        id: "images.zoom",
        question: "What are those squares?",
        options: [
          { text: "Pixels: the smallest parts of the image, each one stored as a binary colour code", correct: true, feedback: "Yes. A bitmap image is a grid of pixels, and each pixel's colour is stored as a binary number." },
          { text: "Damage caused by zooming", feedback: "The squares were always there; zooming just makes them big enough to see." },
          { text: "The phone's screen", feedback: "You're seeing the image's own pixels, enlarged." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "An image is a series of **pixels** (picture elements). Each pixel has one colour, and that colour is stored as a binary code.",
        "The **resolution** is the number of pixels in the image, often given as width × height, e.g. 1920 × 1080.",
        "The **colour depth** is the number of bits used to represent the colour of each pixel. With n bits, each pixel can be one of 2ⁿ colours: 1 bit gives 2 colours (black and white), 8 bits give 256, 24 bits give over 16 million.",
      ],
    },
    {
      type: "visual",
      visual: "pixel-image",
      caption: "Change the resolution and the colour depth. Watch the quality and the file size change.",
    },
    {
      type: "name-it",
      term: "Resolution and colour depth",
      statement: "Resolution is the number of pixels in an image. Colour depth is the number of bits used to represent each colour (each pixel). Increasing either increases the image quality and the file size.",
    },
    {
      type: "predict",
      question: {
        kind: "mcq",
        id: "images.depth",
        question: "An image has a colour depth of 4 bits. How many different colours can each pixel be?",
        options: [
          { text: "16", correct: true, feedback: "Yes. 2⁴ = 16." },
          { text: "4", feedback: "4 is the number of bits. The number of colours is 2⁴." },
          { text: "8", feedback: "That's 4 × 2. Use 2⁴ = 2 × 2 × 2 × 2 = 16." },
        ],
      },
    },
    {
      type: "trap",
      messages: ["An artist doubles both the width and the height of an image, keeping the same colour depth."],
      question: {
        kind: "mcq",
        id: "images.double",
        question: "What happens to the file size?",
        options: [
          { text: "It becomes 4 times as big", correct: true, feedback: "Yes. Twice as wide and twice as tall is 4 times as many pixels, each with the same number of bits." },
          { text: "It doubles", feedback: "Both dimensions double, so the number of pixels goes up 2 × 2 = 4 times." },
          { text: "It stays the same, because the colour depth is the same", feedback: "More pixels need more bits, even at the same colour depth." },
          { text: "It halves", feedback: "More pixels means more data, not less." },
        ],
      },
    },
    {
      type: "worked",
      problem: "An image is 100 pixels wide and 50 pixels high, with a colour depth of 8 bits. How many bits are needed to store the image data?",
      steps: [
        "Number of pixels = 100 × 50 = 5000.",
        "Bits = pixels × colour depth = 5000 × 8 = 40 000 bits.",
        "(In bytes, divide by 8: 5000 bytes. File size calculations come up in the next lesson.)",
      ],
      answer: "40 000 bits.",
    },
    {
      type: "explain-it",
      id: "images.teach",
      prompt: "Teach it: explain how a computer stores an image, and what happens to an image when its colour depth is increased.",
      modelAnswer:
        "An image is made of pixels arranged in a grid; the colour of each pixel is stored as a binary code. The resolution is the number of pixels and the colour depth is the number of bits used for each pixel's colour. If the colour depth is increased, each pixel can be one of more colours, so the image shows colours more accurately (better quality), but more bits are stored for each pixel, so the file size increases.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "mcq",
          kind: "mcq",
          id: "images.exam-colours",
          question: "An image has a colour depth of 1 bit. How many colours can it contain?",
          options: [
            { text: "2", correct: true, feedback: "Yes. 2¹ = 2, for example black and white." },
            { text: "1", feedback: "1 bit has two values, 0 and 1, so two colours." },
            { text: "8", feedback: "That's the number of bits in a byte." },
            { text: "256", feedback: "That's 8-bit colour depth." },
          ],
        },
        {
          format: "structured",
          kind: "written",
          id: "images.exam-define",
          question: "State what is meant by the resolution of an image and the colour depth of an image. [2]",
          modelAnswer: "Resolution is the number of pixels in the image.\nColour depth is the number of bits used to represent each colour (pixel).",
        },
        {
          format: "structured",
          kind: "written",
          id: "images.exam-effect",
          question: "Explain the effect on an image of decreasing its resolution. [2]",
          modelAnswer: "There are fewer pixels in the image, so the image quality decreases (it looks more blocky / pixelated).\nLess data is stored, so the file size decreases.",
        },
      ],
    },
    {
      type: "cheatsheet",
      definitions: [
        { term: "Pixel", meaning: "The smallest element of an image; its colour is stored as a binary code." },
        { term: "Resolution", meaning: "The number of pixels in the image." },
        { term: "Colour depth", meaning: "The number of bits used to represent each colour." },
      ],
      points: [
        "An image is a series of pixels converted to binary.",
        "n bits colour depth → 2ⁿ colours (1 bit: 2, 8 bits: 256, 24 bits: about 16.7 million).",
        "Higher resolution or colour depth: better quality, larger file.",
        "Image data in bits = width × height × colour depth.",
      ],
      mistakes: [
        "Don't say colour depth is the number of colours: it's the number of bits per pixel.",
        "Doubling width and height multiplies the pixels by 4, not 2.",
      ],
      examTips: [
        "For effects, give quality and file size.",
      ],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "images.p-def-depth",
      "kind": "written",
      "marks": 1,
      "level": "easy",
      "question": "State what is meant by the colour depth of an image.",
      "modelAnswer": "Colour depth is the number of bits used to represent each colour (pixel).",
      "form": "definition"
    },
    {
      "id": "images.p-desc-image",
      "kind": "written",
      "marks": 3,
      "level": "easy",
      "question": "Describe how an image is stored by a computer.",
      "modelAnswer": "The image is made up of pixels arranged in a grid.\nEach pixel has a colour, stored as a binary code.\nThe number of bits used for each pixel is the colour depth, and the number of pixels is the resolution.",
      "form": "descriptive"
    },
    {
      "id": "images.p-st-icon",
      "kind": "case",
      "marks": 5,
      "level": "easy",
      "passage": "A black-and-white icon is 10 pixels wide and 10 pixels high. Each pixel is stored using 1 bit.",
      "parts": [
        {
          "kind": "written",
          "id": "images.p-st-icon-1",
          "question": "State what is meant by the resolution of an image.",
          "modelAnswer": "The resolution is the number of pixels in the image.",
          "marks": 1
        },
        {
          "kind": "typed",
          "id": "images.p-st-icon-2",
          "question": "How many bits are needed to store the icon's pixel data?",
          "fields": [
            {
              "answers": [
                "100"
              ],
              "format": "denary",
              "label": "Bits"
            }
          ],
          "explanation": "10 × 10 pixels × 1 bit = 100 bits.",
          "marks": 1
        },
        {
          "kind": "written",
          "id": "images.p-st-icon-3",
          "question": "The colour depth is increased to 8 bits. Describe two effects of this change.",
          "modelAnswer": "Each pixel can now be one of 256 colours, so the image can be more detailed / better quality.\nThe file size increases (to 800 bits), because 8 bits are stored for each pixel.",
          "marks": 2
        },
        {
          "kind": "mcq",
          "id": "images.p-st-icon-4",
          "question": "How many colours can a 1-bit image contain?",
          "options": [
            {
              "text": "8",
              "feedback": "That's bits in a byte."
            },
            {
              "text": "16",
              "feedback": "That needs 4 bits."
            },
            {
              "text": "1",
              "feedback": "One bit has two values, 0 and 1."
            },
            {
              "text": "2",
              "correct": true,
              "feedback": "Yes. 2¹ = 2."
            }
          ]
        }
      ],
      "form": "structured"
    },
    {
      "id": "images.p-short-resolution",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "A photographer increases the resolution of a photo. State two effects of this.",
      "modelAnswer": "The photo has more pixels, so it is more detailed / better quality.\nThe file size increases.",
      "form": "short"
    },
    {
      "id": "images.p-calc-mib",
      "kind": "written",
      "marks": 3,
      "level": "average",
      "question": "An image is 2048 pixels wide and 1024 pixels high, with a colour depth of 24 bits. Calculate its file size in MiB.",
      "modelAnswer": "2048 × 1024 × 24 = 50 331 648 bits.\n50 331 648 ÷ 8 = 6 291 456 bytes.\n6 291 456 ÷ 1024 ÷ 1024 = 6 MiB.",
      "form": "calculation",
      "calc": {
        "answers": [
          {
            "label": "File size",
            "value": 6.0,
            "unit": "MiB",
            "unitGiven": true
          }
        ],
        "method": [
          {
            "text": "Bits: 2048 × 1024 × 24 = 50 331 648",
            "sub": [
              "2048*1024*24",
              "2048*24*1024",
              "1024*2048*24",
              "1024*24*2048",
              "24*2048*1024",
              "24*1024*2048"
            ],
            "value": 50331600.0
          },
          {
            "text": "Bytes: ÷ 8 = 6 291 456",
            "value": 6291460.0
          }
        ]
      }
    },
    {
      "id": "images.p-calc-colours",
      "kind": "written",
      "marks": 2,
      "level": "difficult",
      "question": "A logo uses 200 different colours. Calculate the smallest colour depth that can represent all of them.",
      "modelAnswer": "7 bits give 2⁷ = 128 colours, which is not enough; 8 bits give 2⁸ = 256 colours.\nSo the smallest colour depth is 8 bits.",
      "form": "calculation",
      "calc": {
        "answers": [
          {
            "label": "Smallest colour depth",
            "value": 8.0,
            "unit": "bits",
            "unitGiven": true
          }
        ],
        "method": [
          {
            "text": "2⁸ = 256 colours is enough (2⁷ = 128 is not)",
            "value": 256.0
          }
        ]
      }
    },
    {
      "id": "images.p-desc-compare",
      "kind": "written",
      "marks": 3,
      "level": "difficult",
      "question": "Image A is 400 × 300 pixels with 8-bit colour. Image B is 800 × 600 pixels with 4-bit colour. Compare the two images in terms of quality and file size.",
      "modelAnswer": "Image B has 4 times as many pixels as image A, so it can show more detail (higher resolution).\nImage A can show 256 colours per pixel but image B only 16, so A has more accurate colours.\nB's file size is 4 × pixels × ½ the bits per pixel = 2 times A's file size (1 920 000 bits compared with 960 000 bits).",
      "form": "descriptive"
    },
  ],
  // practice-bank:end
};
