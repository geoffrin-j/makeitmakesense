import type { Topic } from "../../schema";

export const compression: Topic = {
  id: "compression",
  title: "Data compression",
  summary: "Why a 30 MiB photo becomes 3 MiB when you send it, and why some compression can be undone and some can't: lossy, lossless and run length encoding.",
  minutes: 15,
  screens: [
    {
      type: "hook",
      messages: ["You send a holiday photo to a friend on a messaging app. The original is 12 MiB; the one your friend receives is 1 MiB and looks slightly less sharp."],
      question: {
        kind: "mcq",
        id: "compression.photo",
        question: "What has happened?",
        options: [
          { text: "The app compressed it by permanently removing some data", correct: true, feedback: "Yes. That's lossy compression: smaller file, some detail gone for good." },
          { text: "Part of the photo was lost in transmission", feedback: "Transmission doesn't randomly lose detail; the app deliberately compressed the file." },
          { text: "The friend's phone has a worse screen", feedback: "The file itself is smaller: 12 MiB became 1 MiB." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "**Compression** reduces the size of a file. Smaller files need less storage space, less bandwidth, and take less time to transmit (upload, download, stream).",
        "There are two kinds. **Lossy** compression reduces the file size by permanently removing data, such as detail people are unlikely to notice. **Lossless** compression reduces the file size without permanently losing any data: the original can be rebuilt exactly.",
      ],
    },
    {
      type: "name-it",
      term: "Lossy and lossless compression",
      statement: "Lossy compression permanently removes data (e.g. reducing resolution or colour depth, or reducing sample rate or resolution). Lossless compression reduces file size with no permanent loss of data (e.g. run length encoding, RLE).",
    },
    {
      type: "predict",
      question: {
        kind: "mcq",
        id: "compression.which",
        question: "Which file must be compressed losslessly?",
        options: [
          { text: "A program file (or a text document)", correct: true, feedback: "Yes. If even one bit of a program changed, it might not run; text would have wrong characters." },
          { text: "A music track for streaming", feedback: "Music often uses lossy compression: small losses are hard to hear." },
          { text: "A photo for a social media post", feedback: "Photos for sharing often use lossy compression." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "**Run length encoding (RLE)** is a lossless method. It replaces a run of identical values with the number of times the value repeats, and the value.",
        "For example, the pixel row W W W W W B B W W W (W = white, B = black) becomes 5W 2B 3W. Instead of 10 values, we store 3 pairs. Decoding gives back exactly the same row.",
      ],
    },
    {
      type: "visual",
      visual: "rle",
      caption: "Tap pixels to change their colour. The RLE code underneath updates: long runs compress well, and many short runs don't.",
    },
    {
      type: "trap",
      messages: ["A student encodes the text ABCDEFGH with RLE."],
      question: {
        kind: "mcq",
        id: "compression.no-runs",
        question: "What happens to the size?",
        options: [
          { text: "It gets bigger: 1A 1B 1C … stores 16 values instead of 8", correct: true, feedback: "Yes. RLE only helps when the data has runs of repeated values." },
          { text: "It halves, because RLE always compresses", feedback: "With no repeated values, every character needs a count too, so the data doubles." },
          { text: "It stays the same", feedback: "Each character now also needs a count of 1, so it grows." },
          { text: "Some letters are lost", feedback: "RLE is lossless: nothing is lost, but here it doesn't save space." },
        ],
      },
    },
    {
      type: "worked",
      problem: "Use RLE to encode this row of pixels: R R R R G G G G G G B R R. How many values were stored before and after?",
      steps: [
        "Count each run: 4 R, then 6 G, then 1 B, then 2 R.",
        "RLE: 4R 6G 1B 2R.",
        "Before: 13 values. After: 4 pairs = 8 values.",
      ],
      answer: "4R 6G 1B 2R: 8 values instead of 13.",
    },
    {
      type: "explain-it",
      id: "compression.teach",
      prompt: "Teach it: explain the difference between lossy and lossless compression, with an example of each, and say why files are compressed.",
      modelAnswer:
        "Files are compressed to reduce their size, so they take less storage space, use less bandwidth and are transmitted faster. Lossy compression permanently removes some data, for example reducing the colour depth or resolution of an image, so the original cannot be recovered; it gives smaller files and is used for photos, music and video. Lossless compression reduces the file size without permanently losing data, so the original file can be restored exactly; run length encoding is an example, and it is used for text and program files.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "mcq",
          kind: "mcq",
          id: "compression.exam-lossy",
          question: "Which is an example of lossy compression?",
          options: [
            { text: "Reducing the sample rate of a sound file", correct: true, feedback: "Yes. Samples are removed permanently." },
            { text: "Run length encoding a text file", feedback: "RLE is lossless." },
            { text: "Zipping a program file so it can be unzipped later", feedback: "Zipping is lossless: the program is restored exactly." },
            { text: "Converting a file from ASCII to Unicode", feedback: "That isn't compression; it makes the file larger." },
          ],
        },
        {
          format: "structured",
          kind: "written",
          id: "compression.exam-why",
          question: "Give two reasons why a file might be compressed before it is sent by email. [2]",
          modelAnswer: "It will take less time to send (upload) and download.\nIt uses less bandwidth (and may fit within the email's attachment size limit, and needs less storage space).",
        },
        {
          format: "structured",
          kind: "written",
          id: "compression.exam-rle",
          question: "Describe how run length encoding compresses data. [2]",
          modelAnswer: "It finds runs of consecutive identical data (e.g. the same colour of pixel).\nEach run is stored as one copy of the data value and the number of times it repeats.",
        },
      ],
    },
    {
      type: "cheatsheet",
      definitions: [
        { term: "Lossy compression", meaning: "Reduces file size by permanently removing data." },
        { term: "Lossless compression", meaning: "Reduces file size without permanent loss of data; the original can be restored exactly." },
        { term: "Run length encoding (RLE)", meaning: "A lossless method that stores each run of identical values as the value and the number of times it repeats." },
      ],
      points: [
        "Compression reduces file size: less storage, less bandwidth, shorter transmission time.",
        "Lossy examples: reducing resolution or colour depth; reducing sample rate or resolution.",
        "Lossless: needed for text and program files, where every bit matters.",
        "RLE works well with long runs; with no repeats it can make the file bigger.",
      ],
      mistakes: [
        "Don't say lossless removes data: nothing is permanently lost.",
        "Don't say lossy compression can be reversed.",
      ],
      examTips: [
        "For \"why compress\", give effects: less storage space, less bandwidth, faster transmission.",
        "In RLE answers, mention the run, the count and the value.",
      ],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "compression.p-lossless-which",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "Which method is lossless compression?",
      "options": [
        {
          "text": "Reducing the resolution of an image",
          "feedback": "Pixels are removed permanently: that's lossy."
        },
        {
          "text": "Reducing the colour depth of an image",
          "feedback": "Colour information is removed permanently: that's lossy."
        },
        {
          "text": "Reducing the sample rate of a sound file",
          "feedback": "Samples are removed permanently: that's lossy."
        },
        {
          "text": "Run length encoding (RLE)",
          "correct": true,
          "feedback": "Yes. RLE can be decoded to give back the original exactly."
        }
      ]
    },
    {
      "id": "compression.p-short-reasons",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "Give two benefits of compressing a video before uploading it to a website.",
      "modelAnswer": "The file takes less time to upload (shorter transmission time).\nIt uses less storage space on the server (and less bandwidth).",
      "form": "short"
    },
    {
      "id": "compression.p-desc-lossy",
      "kind": "written",
      "marks": 3,
      "level": "easy",
      "question": "Describe how lossy compression reduces the size of an image file.",
      "modelAnswer": "Lossy compression permanently removes some of the data in the file.\nFor example, it can reduce the resolution (fewer pixels) or reduce the colour depth (fewer bits per pixel).\nThe removed data cannot be recovered, so the file is smaller but the quality may be lower.",
      "form": "descriptive"
    },
    {
      "id": "compression.p-g-methods",
      "kind": "grid",
      "marks": 4,
      "level": "easy",
      "question": "Tick (✓) one box in each row to show whether each method is lossy or lossless compression.",
      "columns": [
        "Lossy",
        "Lossless"
      ],
      "rows": [
        {
          "label": "Reducing the colour depth of a photo",
          "answer": [
            0
          ]
        },
        {
          "label": "Run length encoding a black-and-white image",
          "answer": [
            1
          ]
        },
        {
          "label": "Reducing the sample rate of a song",
          "answer": [
            0
          ]
        },
        {
          "label": "Reducing the resolution of a video",
          "answer": [
            0
          ]
        }
      ],
      "explanation": "Lossy methods permanently remove data: reducing colour depth, sample rate or resolution. RLE is lossless: the original can be restored exactly.",
      "form": "table"
    },
    {
      "id": "compression.p-def-lossless",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "Define lossless compression.",
      "modelAnswer": "Lossless compression reduces the size of a file.\nIt does this without permanently losing any data, so the original file can be restored exactly.",
      "form": "definition"
    },
    {
      "id": "compression.p-t-rle",
      "kind": "typed",
      "marks": 1,
      "level": "average",
      "question": "A row of pixels is W W W W B B B W (W = white, B = black). Write the row using run length encoding, as count then colour (e.g. 2W).",
      "fields": [
        {
          "answers": [
            "4W 3B 1W",
            "4W3B1W",
            "4W, 3B, 1W",
            "4 W 3 B 1 W"
          ],
          "format": "text",
          "label": "RLE"
        }
      ],
      "explanation": "Count each run: four W, three B, one W: 4W 3B 1W.",
      "form": "table"
    },
    {
      "id": "compression.p-st-photos",
      "kind": "case",
      "marks": 6,
      "level": "average",
      "passage": "A school website shows photos taken by students. The photos are compressed before they are uploaded.",
      "parts": [
        {
          "kind": "written",
          "id": "compression.p-st-photos-1",
          "question": "State what is meant by lossy compression.",
          "modelAnswer": "Lossy compression reduces the file size by permanently removing data.",
          "marks": 1
        },
        {
          "kind": "written",
          "id": "compression.p-st-photos-2",
          "question": "Describe one method of lossy compression that could be used on the photos.",
          "modelAnswer": "Reduce the resolution of the photos (remove pixels),\nor reduce the colour depth (fewer bits per pixel), so less data is stored.",
          "marks": 2
        },
        {
          "kind": "written",
          "id": "compression.p-st-photos-3",
          "question": "The website's text pages are compressed with lossless compression. Explain why lossless compression must be used for text.",
          "modelAnswer": "Lossy compression would permanently remove data, so characters would be lost or changed.\nLossless compression lets the text be restored exactly as it was.",
          "marks": 2
        },
        {
          "kind": "typed",
          "id": "compression.p-st-photos-4",
          "question": "A banner image row is B B B B B W W. Write it using run length encoding (count then colour).",
          "fields": [
            {
              "answers": [
                "5B 2W",
                "5B2W",
                "5B, 2W",
                "5 B 2 W"
              ],
              "format": "text",
              "label": "RLE"
            }
          ],
          "explanation": "Five B, then two W: 5B 2W.",
          "marks": 1
        }
      ],
      "form": "structured"
    },
    {
      "id": "compression.p-short-rle-bad",
      "kind": "written",
      "marks": 2,
      "level": "difficult",
      "question": "Explain why run length encoding might not reduce the size of a colourful photograph.",
      "modelAnswer": "RLE only saves space when there are long runs of identical values (e.g. the same colour of pixel).\nA colourful photo has few repeated neighbouring pixels, so storing a count with every value may make the file the same size or larger.",
      "form": "short"
    },
  ],
  // practice-bank:end
};
