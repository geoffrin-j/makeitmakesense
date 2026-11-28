import type { Topic } from "../../schema";

export const spellingStrategies: Topic = {
  id: "spelling-strategies",
  title: "Spelling strategies",
  summary: "Nobody memorises every word. Look–say–cover–write–check, syllables, mnemonics, word families and rules: which strategy to use for which word, and how to proofread.",
  minutes: 12,
  screens: [
    {
      type: "hook",
      messages: ["English has hundreds of thousands of words, and its spelling isn't always regular. Good spellers don't memorise them all."],
      question: {
        kind: "mcq",
        id: "spelling-strategies.hook",
        question: "So what do good spellers do differently?",
        options: [
          { text: "They use strategies to work out and remember spellings", correct: true, feedback: "Yes. They know the rules, spot patterns and have tricks for the words that break the rules." },
          { text: "They read a dictionary", feedback: "Reading widely helps, but working through a dictionary isn't how anyone learns." },
          { text: "They're born with the skill", feedback: "Spelling is learnt. Strategies make anyone better at it." },
          { text: "They rely on spellcheck", feedback: "Spellcheck misses real-word mistakes (their/there), and exams are handwritten." },
        ],
      },
    },
    {
      type: "name-it",
      term: "Spelling strategies",
      statement: "Ways to work out or learn a spelling: look–say–cover–write–check; breaking a word into syllables; mnemonics (memory tricks); word families and roots; and spelling rules.",
    },
    {
      type: "chat",
      messages: [
        "**Look, say, cover, write, check.** Look at the word, say it, cover it, write it from memory, then check. Repeat it on different days: that's what makes it stick.",
        "**Syllables.** Break long words into beats and spell each one: re-mem-ber, in-de-pen-dent. For words that aren't said as spelt, say them as spelt in your head: Wed-nes-day, Feb-ru-ary, bus-i-ness.",
        "**Mnemonics** are memory tricks for the hardest words: \"big elephants can always understand small elephants\" spells because; \"there's a rat in separate\".",
      ],
    },
    {
      type: "predict",
      question: {
        kind: "mcq",
        id: "spelling-strategies.which",
        question: "Which strategy best helps with *Wednesday*?",
        options: [
          { text: "Say it as it's spelt: Wed-nes-day", correct: true, feedback: "Yes. The problem is the silent d and e, so pronouncing them in your head fixes it." },
          { text: "A plural rule", feedback: "Wednesday isn't a plural problem: the issue is letters you don't hear." },
          { text: "Doubling the consonant", feedback: "No ending is being added." },
          { text: "Spellcheck", feedback: "It might fix it on screen, but not in a handwritten exam." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "**Word families and roots** (Chapter 1.2): sign/signature for the silent g, or the root to explain a double letter (dis + satisfied).",
        "**Rules** (earlier in this chapter): plurals, adding endings, i before e. Use them for whole groups of words at once.",
        "**Your own list.** Write down every word you get wrong in your own work. These are the words worth the most practice, because they're the ones you actually use.",
      ],
    },
    {
      type: "trap",
      messages: ["You finish an essay and want to catch spelling mistakes."],
      question: {
        kind: "mcq",
        id: "spelling-strategies.proofread",
        question: "Which is the most effective way to proofread?",
        options: [
          { text: "Read slowly, word by word, checking the words you often get wrong", correct: true, feedback: "Yes. Reading slowly stops your brain filling in what it expects to see." },
          { text: "Read it quickly once for meaning", feedback: "Reading fast for meaning makes you see what you meant, not what you wrote." },
          { text: "Rely on spellcheck", feedback: "Spellcheck can't catch real-word mistakes like there/their, and exams are handwritten." },
          { text: "Skip it if time is short", feedback: "Two minutes of proofreading can recover marks for accuracy." },
        ],
      },
      after: ["A tip: read the last sentence first and work backwards. Out of order, each word stands alone and mistakes stand out."],
    },
    {
      type: "worked",
      problem: "Plan how to learn *accommodation*, a word you keep getting wrong.",
      steps: [
        "Find the trouble spot: the double c and double m (most people write one of each).",
        "Make a mnemonic: \"it accommodates two c's and two m's\" (it's big enough for both pairs).",
        "Say it in syllables as spelt: ac-com-mo-da-tion.",
        "Use look–say–cover–write–check today, tomorrow and next week, and add it to your personal list.",
      ],
      answer: "Spot the trouble spot, make a trick, use syllables, then practise over several days.",
    },
    {
      type: "explain-it",
      id: "spelling-strategies.teach",
      prompt: "Teach it: describe two spelling strategies and say which kind of word each one suits.",
      modelAnswer:
        "Breaking a word into syllables suits long words and words not said as they're spelt: you spell each beat, saying it as spelt (Wed-nes-day). A mnemonic, a memory trick, suits the few very irregular words you keep getting wrong, such as \"there's a rat in separate\". Rules such as dropping the e before -ing suit whole groups of words at once.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "sort",
          kind: "grid",
          id: "spelling-strategies.exam-sort",
          question: "Which strategy fits each problem best?",
          columns: ["Syllables", "Word family", "A rule", "Mnemonic"],
          rows: [
            { label: "Forgetting the silent g in *sign*", answer: [1] },
            { label: "Dropping a letter in the middle of *February*", answer: [0] },
            { label: "Not sure whether *swim* + -ing doubles the m", answer: [2] },
            { label: "Always writing *seperate*", answer: [3] },
          ],
          explanation: "Signature sounds the g; Feb-ru-ary said as spelt; the doubling rule gives swimming; \"a rat in separate\".",
        },
        {
          format: "fix",
          kind: "typed",
          id: "spelling-strategies.exam-fix",
          question: "Proofread and correct: \"I definately beleive we can win on Wensday.\"",
          fields: [{ answers: ["I definitely believe we can win on Wednesday."], format: "sentence" }],
          explanation: "Definitely (finite), believe (i before e), Wednesday (Wed-nes-day).",
          marks: 3,
        },
        {
          format: "short-answer",
          kind: "written",
          id: "spelling-strategies.exam-why",
          question: "Explain why spellcheck is not enough to catch every spelling mistake. [2]",
          modelAnswer: "Spellcheck only checks whether each word exists in its list.\nIt misses real words used wrongly, such as their for there or defiantly for definitely.",
        },
      ],
    },
    {
      type: "cheatsheet",
      definitions: [{ term: "Mnemonic", meaning: "A memory trick for a spelling or fact (\"there's a rat in separate\")." }],
      points: [
        "Look, say, cover, write, check, repeated on different days.",
        "Syllables, saying words as spelt: Wed-nes-day, Feb-ru-ary, bus-i-ness.",
        "Word families and roots explain silent and double letters.",
        "Rules cover whole groups: plurals, adding endings, i before e.",
        "Keep a personal list of words you get wrong.",
      ],
      mistakes: ["Don't rely on spellcheck for homophones or real-word swaps.", "Don't proofread at reading speed."],
      examTips: ["Leave two minutes to proofread every piece of writing slowly, starting from the end."],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "spelling-strategies.p-tap-spellcheck",
      "kind": "tap",
      "marks": 3,
      "level": "difficult",
      "question": "Spellcheck found nothing wrong here. Tap the three wrong words.",
      "text": "I [new] the [rode] home, but I [defiantly] got lost.",
      "explanation": "Knew, road and definitely. Each mistake is a real word, which is why spellcheck missed them.",
      "form": "tap"
    },
    {
      "id": "spelling-strategies.p-write-weekend",
      "kind": "written",
      "marks": 3,
      "level": "easy",
      "question": "Write three sentences about your weekend. Then proofread them slowly and note any spelling you corrected. [3]",
      "modelAnswer": "Writes three complete sentences about the weekend.\nSpells the words correctly, including any plurals and endings used.\nShows proofreading: notes at least one check or correction (or states that each word was checked).",
      "form": "writing"
    },
  ],
  // practice-bank:end
};
