import type { Topic } from "../../schema";

export const textSound: Topic = {
  id: "text-sound",
  title: "Representing text and sound",
  summary: "How a text message with an emoji, and a voice note, both end up as binary: character sets (ASCII, Unicode), sample rate and sample resolution.",
  minutes: 15,
  screens: [
    {
      type: "hook",
      messages: ["You send the message \"Hi 👋\". The computer can only store binary."],
      question: {
        kind: "mcq",
        id: "text-sound.message",
        question: "How do the letters (and the emoji) become binary?",
        options: [
          { text: "Each character has an agreed number, and that number is stored in binary", correct: true, feedback: "Yes. A character set gives every character a unique code; the code is stored in binary." },
          { text: "The computer stores a tiny picture of each letter", feedback: "Text isn't stored as pictures: each character is stored as its binary code." },
          { text: "Only letters can be stored; emojis are sent as images", feedback: "Emojis are characters too: they have codes in Unicode." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "A **character set** is a list of characters the computer recognises, each with a unique binary code. When you press a key, the computer stores that character's code.",
        "**ASCII** uses 7 bits per character (often stored in 8), so it has 128 characters: English letters, digits, punctuation and control codes. 'A' is 65, 'B' is 66, and so on; 'a' is 97.",
        "**Unicode** uses more bits per character (up to 32), so it can represent far more characters: every language's alphabet, symbols and emojis.",
      ],
    },
    {
      type: "predict",
      question: {
        kind: "mcq",
        id: "text-sound.unicode-size",
        question: "A school changes a 1000-character document from ASCII to Unicode. What happens to its file size?",
        options: [
          { text: "It gets bigger, because Unicode uses more bits per character", correct: true, feedback: "Yes. That's the trade-off: more characters available, more storage per character." },
          { text: "It gets smaller, because Unicode is newer", feedback: "Unicode needs more bits per character than ASCII, so the file grows." },
          { text: "It stays the same", feedback: "The number of characters is the same, but each uses more bits in Unicode." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "Now sound. A sound wave is **analogue**: it changes smoothly. To store it, the computer measures (samples) the height of the wave many times a second, and stores each measurement as a binary number.",
        "The **sample rate** is the number of samples taken per second (e.g. 44 100 Hz for a music track). The **sample resolution** (bit depth) is the number of bits used for each sample (e.g. 16 bits).",
      ],
    },
    {
      type: "visual",
      visual: "sound-sampling",
      caption: "Change the sample rate and sample resolution. The stepped line is what gets stored: closer to the wave means a more accurate recording, and a bigger file.",
    },
    {
      type: "name-it",
      term: "Sample rate and sample resolution",
      statement: "Sample rate: the number of samples taken per second. Sample resolution: the number of bits per sample. Increasing either makes the recording more accurate and the file larger.",
    },
    {
      type: "trap",
      messages: ["A podcaster lowers the sample resolution from 16 bits to 8 bits to save space."],
      question: {
        kind: "mcq",
        id: "text-sound.resolution",
        question: "What is the effect?",
        options: [
          { text: "Each sample has fewer possible values, so the recording is less accurate, but the file is smaller", correct: true, feedback: "Yes. 8 bits gives 256 possible values per sample instead of 65 536." },
          { text: "Fewer samples are taken each second", feedback: "That's the sample rate. Resolution is bits per sample." },
          { text: "The sound becomes louder", feedback: "Resolution changes accuracy and file size, not loudness." },
          { text: "No effect on quality, only on file size", feedback: "Fewer bits per sample means less precise samples, so lower quality." },
        ],
      },
    },
    {
      type: "worked",
      problem: "How many different values can each sample have with a sample resolution of 4 bits, and of 8 bits?",
      steps: [
        "With n bits there are 2ⁿ different values.",
        "4 bits: 2⁴ = 16 values. 8 bits: 2⁸ = 256 values.",
        "So 8-bit samples can match the wave's height much more closely.",
      ],
      answer: "16 values with 4 bits; 256 values with 8 bits.",
    },
    {
      type: "explain-it",
      id: "text-sound.teach",
      prompt: "Teach it: explain how a computer stores a sound recording, and what happens to the quality and the file size if the sample rate is increased.",
      modelAnswer:
        "The sound wave is sampled: its amplitude (height) is measured at regular intervals and each measurement is stored as a binary number. The sample rate is the number of samples per second and the sample resolution is the number of bits per sample. If the sample rate is increased, more samples are taken each second, so the stored sound is closer to the original wave (more accurate, better quality), but more data is stored, so the file size increases.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "mcq",
          kind: "mcq",
          id: "text-sound.exam-unicode",
          question: "Why might a messaging app use Unicode rather than ASCII?",
          options: [
            { text: "Unicode can represent many more characters, including other languages and emojis", correct: true, feedback: "Yes." },
            { text: "Unicode uses fewer bits per character", feedback: "Unicode uses more bits per character than ASCII." },
            { text: "ASCII cannot represent letters", feedback: "ASCII represents English letters, digits and punctuation." },
            { text: "Unicode files are always smaller", feedback: "They are usually larger, because each character uses more bits." },
          ],
        },
        {
          format: "structured",
          kind: "written",
          id: "text-sound.exam-terms",
          question: "State what is meant by sample rate and sample resolution. [2]",
          modelAnswer: "Sample rate is the number of samples taken per second.\nSample resolution is the number of bits used to store each sample.",
        },
        {
          format: "structured",
          kind: "written",
          id: "text-sound.exam-character-set",
          question: "Explain how text is represented in a computer using a character set. [2]",
          modelAnswer: "Each character in the character set has a unique (binary) code / number.\nWhen text is stored, the code for each character is stored in binary.",
        },
      ],
    },
    {
      type: "cheatsheet",
      definitions: [
        { term: "Character set", meaning: "All the characters a computer can represent, each with a unique binary code." },
        { term: "Sample rate", meaning: "The number of samples taken in a second." },
        { term: "Sample resolution", meaning: "The number of bits per sample." },
      ],
      points: [
        "Text is converted to binary using a character set: each character's code is stored.",
        "ASCII: 7 bits (128 characters), English characters. Unicode: more bits per character, many more characters (other languages, emojis).",
        "Unicode needs more storage per character than ASCII.",
        "Sound is sampled: the amplitude is measured at intervals and stored in binary.",
        "Higher sample rate or resolution: more accurate recording, larger file.",
        "n bits per sample give 2ⁿ possible values.",
      ],
      mistakes: [
        "Don't mix up sample rate (samples per second) and sample resolution (bits per sample).",
        "Don't say Unicode is smaller or faster than ASCII.",
      ],
      examTips: [
        "For \"effect of increasing…\" give both: accuracy (quality) increases, and file size increases.",
      ],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "text-sound.p-short-unicode",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "A website is used by people who speak many different languages. Explain why it uses Unicode rather than ASCII.",
      "modelAnswer": "Unicode can represent a much larger range of characters than ASCII.\nSo it includes the characters of many different languages (and symbols / emojis), which ASCII cannot.",
      "form": "short"
    },
    {
      "id": "text-sound.p-desc-text",
      "kind": "written",
      "marks": 3,
      "level": "easy",
      "question": "Describe how a computer represents text.",
      "modelAnswer": "The computer uses a character set (such as ASCII or Unicode).\nEach character in the character set has a unique binary code (number).\nWhen text is stored, the code for each character is stored in binary.",
      "form": "descriptive"
    },
    {
      "id": "text-sound.p-resolution-meaning",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "What is meant by the sample resolution of a sound recording?",
      "options": [
        {
          "text": "The length of the recording",
          "feedback": "That's the duration."
        },
        {
          "text": "The number of samples taken each second",
          "feedback": "That's the sample rate."
        },
        {
          "text": "The loudness of the recording",
          "feedback": "Resolution is bits per sample."
        },
        {
          "text": "The number of bits used to store each sample",
          "correct": true,
          "feedback": "Yes."
        }
      ]
    },
    {
      "id": "text-sound.p-def-rate",
      "kind": "written",
      "marks": 1,
      "level": "average",
      "question": "State what is meant by the sample rate of a sound file.",
      "modelAnswer": "The sample rate is the number of samples taken per second.",
      "form": "definition"
    },
    {
      "id": "text-sound.p-desc-sound",
      "kind": "written",
      "marks": 3,
      "level": "average",
      "question": "Describe how a sound is converted into binary to be stored by a computer.",
      "modelAnswer": "The sound wave is sampled: its amplitude (height) is measured at set intervals.\nThe number of samples taken each second is the sample rate.\nEach sample is stored as a binary number, using the number of bits set by the sample resolution.",
      "form": "descriptive"
    },
    {
      "id": "text-sound.p-g-effects",
      "kind": "grid",
      "marks": 4,
      "level": "average",
      "question": "Tick (✓) one box in each row to show the effect of each change on the file size.",
      "columns": [
        "File size increases",
        "File size decreases"
      ],
      "rows": [
        {
          "label": "Increase the sample rate of a sound file",
          "answer": [
            0
          ]
        },
        {
          "label": "Decrease the colour depth of an image",
          "answer": [
            1
          ]
        },
        {
          "label": "Increase the resolution of an image",
          "answer": [
            0
          ]
        },
        {
          "label": "Decrease the sample resolution of a sound file",
          "answer": [
            1
          ]
        }
      ],
      "explanation": "More samples, more pixels or more bits per sample/pixel mean more data, so a bigger file; fewer mean a smaller file.",
      "form": "table"
    },
    {
      "id": "text-sound.p-def-charset",
      "kind": "written",
      "marks": 1,
      "level": "difficult",
      "question": "State what is meant by a character set.",
      "modelAnswer": "All the characters a computer can represent, each with its own unique binary code.",
      "form": "definition"
    },
    {
      "id": "text-sound.p-short-bigger",
      "kind": "written",
      "marks": 2,
      "level": "difficult",
      "question": "A document saved using Unicode is larger than the same document saved using ASCII. Explain why.",
      "modelAnswer": "Unicode uses more bits to represent each character than ASCII.\nThe document has the same number of characters, so it needs more bits in total.",
      "form": "short"
    },
    {
      "id": "text-sound.p-desc-quality",
      "kind": "written",
      "marks": 4,
      "level": "difficult",
      "question": "Explain how the sample rate and the sample resolution affect the accuracy and the file size of a sound recording.",
      "modelAnswer": "A higher sample rate means more samples are taken each second, so the recording follows the sound wave more closely.\nA higher sample resolution means more bits per sample, so each sample's amplitude is stored more precisely.\nBoth make the recording more accurate (closer to the original sound).\nBoth also mean more bits are stored, so the file size increases.",
      "form": "descriptive"
    },
  ],
  // practice-bank:end
};
