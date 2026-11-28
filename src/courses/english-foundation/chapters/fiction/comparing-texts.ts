import type { Topic } from "../../schema";

export const comparingTexts: Topic = {
  id: "comparing-texts",
  title: "Comparing texts and personal response",
  summary: "Comparing two stories, poems or a book and its film: finding similarities and differences in theme, character, language and structure, and giving your own response with reasons.",
  minutes: 13,
  screens: [
    {
      type: "hook",
      messages: ["You've read a book and then seen its film. A friend asks, \"Which was better?\""],
      question: {
        kind: "mcq",
        id: "comparing-texts.hook",
        question: "What makes a strong answer?",
        options: [
          { text: "Your view, with specific reasons and examples from both", correct: true, feedback: "Yes. A personal response is an opinion backed by evidence, compared point by point." },
          { text: "\"The book.\"", feedback: "A view, but no reasons." },
          { text: "\"They're both fine.\"", feedback: "Vague, with no comparison." },
          { text: "Retelling the whole plot", feedback: "Retelling isn't comparing." },
        ],
      },
    },
    {
      type: "name-it",
      term: "Comparing texts",
      statement: "Comparing means identifying similarities and differences between texts (in theme, characters, language, structure, purpose or form) and explaining them with evidence from each. A personal response gives your own view, supported by reasons.",
    },
    {
      type: "chat",
      messages: [
        "**What to compare:** themes (both about friendship?), characters, settings, language (one uses lots of imagery, one plain), structure (one told in flashback), purpose and audience, and for a book and film, what's added, cut or changed.",
        "**Comparison connectives:** Similarly, Likewise, Both… (similar); However, Whereas, In contrast, On the other hand (different).",
        "**Personal response:** say what you think and feel, and why. \"I found the first poem more moving because…\" Linking a text to your own experience can help, but always come back to the text.",
      ],
    },
    {
      type: "predict",
      question: {
        kind: "mcq",
        id: "comparing-texts.connective",
        question: "Story A has a happy ending. Story B ends sadly. Which sentence compares them best?",
        options: [
          { text: "Story A ends happily, whereas Story B leaves the reader with a sense of loss.", correct: true, feedback: "Yes. Whereas links the two and shows the difference." },
          { text: "Story A ends happily. Story B is a story.", feedback: "No real comparison." },
          { text: "Both stories have endings.", feedback: "True, but says nothing useful." },
          { text: "I like stories.", feedback: "Not a comparison." },
        ],
      },
    },
    {
      type: "trap",
      messages: ["A student writes three paragraphs about Poem 1, then three about Poem 2, without linking them."],
      question: {
        kind: "mcq",
        id: "comparing-texts.separate",
        question: "What's the weakness?",
        options: [
          { text: "It describes each text separately instead of comparing them", correct: true, feedback: "Yes. Compare point by point (theme in both, then language in both), using comparison connectives." },
          { text: "It's too long", feedback: "The issue is structure, not length." },
          { text: "Nothing", feedback: "Comparing means linking the texts." },
        ],
      },
    },
    {
      type: "worked",
      problem: "Compare two short poems about rain: Poem A calls rain \"a gift that wakes the fields\"; Poem B calls it \"a grey wall that traps me indoors\".",
      steps: [
        "Similarity: both are about rain.",
        "Difference in attitude: A is positive (a gift, waking), B is negative (a wall, trapped).",
        "Language: A uses a metaphor of a gift; B a metaphor of a prison. Personal response: say which you prefer and why.",
      ],
      answer: "Both poems describe rain, but in opposite moods. Poem A sees it as \"a gift that wakes the fields\", suggesting new life, whereas Poem B calls it \"a grey wall\", which makes the speaker feel trapped. I prefer Poem A because it shows rain as hopeful.",
    },
    {
      type: "explain-it",
      id: "comparing-texts.teach",
      prompt: "Teach it: how should you structure a comparison of two texts?",
      modelAnswer:
        "Compare point by point rather than writing about each text separately: take one aspect, such as theme, and discuss both texts, then move to language, then structure. Use comparison connectives like similarly, whereas and in contrast, support each point with evidence from both texts, and finish with a personal response that gives your view with reasons.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "sort",
          kind: "grid",
          id: "comparing-texts.exam-sort",
          question: "Does each connective show similarity or difference?",
          columns: ["Similarity", "Difference"],
          rows: [
            { label: "Similarly", answer: [0] },
            { label: "Whereas", answer: [1] },
            { label: "Likewise", answer: [0] },
            { label: "In contrast", answer: [1] },
          ],
          explanation: "Choose connectives that show how the texts relate.",
        },
        {
          format: "tap",
          kind: "tap",
          id: "comparing-texts.exam-tap",
          question: "Tap the connective that shows the two texts are alike.",
          text: "The first story is set in a city. [Similarly], the second takes place in a crowded town.",
          explanation: "Similarly signals a similarity.",
        },
        {
          format: "short-answer",
          kind: "written",
          id: "comparing-texts.exam-short",
          question: "Think of a book that has been made into a film (or imagine one). Give one difference between them and your view on which is better, with a reason. [3]",
          modelAnswer: "Identifies a specific difference (something added, cut or changed, or how it's presented).\nGives a clear personal view on which is better.\nSupports the view with a reason linked to the difference.",
        },
      ],
    },
    {
      type: "cheatsheet",
      definitions: [
        { term: "Comparison", meaning: "Identifying similarities and differences between texts, with evidence from each." },
        { term: "Personal response", meaning: "Your own view of a text, supported by reasons and evidence." },
      ],
      points: [
        "Compare: theme, characters, setting, language, structure, purpose, form.",
        "Point by point, not text by text.",
        "Similar: similarly, likewise, both. Different: whereas, however, in contrast.",
        "Book vs film: what's added, cut or changed, and why.",
      ],
      mistakes: ["Don't write about each text separately.", "Don't give an opinion without reasons."],
      examTips: ["IGCSE Paper 2 asks you to use and evaluate ideas from texts: comparing builds that skill."],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "comparing-texts.p-ct-whereas",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "Which sentence compares two poems most effectively?",
      "options": [
        {
          "text": "I liked both poems.",
          "feedback": "A view without comparison or reasons."
        },
        {
          "text": "Poem 1 celebrates the city's energy, whereas Poem 2 presents it as lonely and cold.",
          "correct": true,
          "feedback": "Yes. It links both poems and shows a clear difference in attitude."
        },
        {
          "text": "Poem 2 has four verses.",
          "feedback": "Only one poem, and only a surface feature."
        },
        {
          "text": "Poem 1 is about a city. Poem 2 is also a poem.",
          "feedback": "No real comparison."
        }
      ]
    },
    {
      "id": "comparing-texts.p-tap-contrast",
      "kind": "tap",
      "marks": 1,
      "level": "average",
      "question": "Tap the connective that shows a difference between the texts.",
      "text": "The first article supports the new park. [However], the second warns about the cost.",
      "explanation": "However signals a contrast.",
      "form": "tap"
    },
    {
      "id": "comparing-texts.p-short-response",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "What makes a strong personal response to a story? Give two features. [2]",
      "modelAnswer": "A clear opinion about the story.\nReasons supported by evidence or examples from the text.",
      "form": "short"
    },
    {
      "id": "comparing-texts.p-short-film",
      "kind": "written",
      "marks": 3,
      "level": "difficult",
      "question": "A film of a novel cuts the narrator's private thoughts. Explain one effect this could have on the audience and give your view with a reason. [3]",
      "modelAnswer": "The audience may understand less about why the character acts as they do.\nThe film must show feelings through actions, faces or music instead.\nA personal view on whether this improves or weakens the story, with a reason.",
      "form": "short"
    },
  ],
  // practice-bank:end
};
