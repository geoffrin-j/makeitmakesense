import type { Topic } from "../../schema";

export const linkingWords: Topic = {
  id: "linking-words",
  title: "Prepositions, conjunctions and determiners",
  summary: "The small words that hold sentences together: prepositions for place and time, conjunctions that join ideas, determiners like a, an and the, and why since can be two different word classes.",
  minutes: 15,
  screens: [
    {
      type: "hook",
      messages: ["Take the small words out of a sentence and see what's left: \"Cat slept sofa rain fell outside.\""],
      question: {
        kind: "mcq",
        id: "linking-words.hook",
        question: "What's missing?",
        options: [
          { text: "The words that show how the other words relate to each other", correct: true, feedback: "Yes. \"The cat slept on the sofa while the rain fell outside.\" The, on and while do the joining." },
          { text: "Nothing: it still makes complete sense", feedback: "You can guess the meaning, but you can't tell where the cat slept or how the two events link." },
          { text: "More describing words", feedback: "Adjectives would add detail, but the problem is the missing links between ideas." },
        ],
      },
      after: ["These small words are some of the most common in English. Getting them right is what makes writing sound fluent."],
    },
    {
      type: "chat",
      messages: [
        "**Prepositions** show how a noun or pronoun relates to the rest of the sentence, often in place or time: in, on, at, under, between, through, during, since, after, before. They start a **prepositional phrase**: on the sofa, after lunch, between you and me.",
        "**Conjunctions** join words, phrases or clauses. **Coordinating** conjunctions join two equal parts: for, and, nor, but, or, yet, so (remember FANBOYS). **Subordinating** conjunctions add a less important idea: because, although, when, if, unless, while, since.",
      ],
    },
    {
      type: "predict",
      question: {
        kind: "mcq",
        id: "linking-words.conj",
        question: "\"We stayed indoors because it was raining.\" What does *because* do?",
        options: [
          { text: "It joins two ideas and shows the second is the reason", correct: true, feedback: "Yes. It's a subordinating conjunction: \"because it was raining\" explains the main idea." },
          { text: "It shows where we stayed", feedback: "Indoors shows where. Because links the reason." },
          { text: "It describes the rain", feedback: "It doesn't describe anything: it connects two clauses." },
          { text: "It's a preposition", feedback: "A preposition is followed by a noun (because of the rain). Here a whole clause follows, so it's a conjunction." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "**Determiners** come before a noun and tell you which one or how many: the **articles** a, an and the; **this, that, these, those**; **my, your, their**; and amounts like **some, many, every, three**.",
        "*A* or *an*? It depends on the first **sound**, not the first letter: **an** hour (silent h), **an** umbrella, but **a** university (it starts with a \"you\" sound) and **a** one-way street.",
      ],
    },
    {
      type: "name-it",
      term: "Preposition, conjunction, determiner",
      statement: "A preposition links a noun to the rest of the sentence (on the sofa). A conjunction joins words or clauses (and, but, because). A determiner comes before a noun to say which or how many (the, this, my, some).",
    },
    {
      type: "trap",
      messages: ["Compare: \"I've lived here **since** 2019.\" and \"I've been tired **since** I moved here.\""],
      question: {
        kind: "mcq",
        id: "linking-words.since",
        question: "Is *since* the same word class in both?",
        options: [
          { text: "No: a preposition first (before a noun), a conjunction second (before a clause)", correct: true, feedback: "Yes. Since 2019 is a prepositional phrase; since I moved here has its own subject and verb, so since is a conjunction." },
          { text: "Yes, it's always a conjunction", feedback: "In since 2019 no clause follows, just a noun (a year), so it's a preposition there." },
          { text: "Yes, it's always a preposition", feedback: "In since I moved here a whole clause follows (I moved), so it's working as a conjunction." },
          { text: "It's an adverb both times", feedback: "Since can be an adverb (\"I haven't seen her since\"), but here something follows it each time." },
        ],
      },
      after: ["Before, after, until and since all do this. Remember the rule from the verbs lesson: the job decides the class."],
    },
    {
      type: "visual",
      visual: "word-xray",
      caption: "Light up the prepositions, conjunctions and determiners, then try the \"same word, different jobs\" sentences.",
    },
    {
      type: "worked",
      problem: "Name the class of each word in capitals: \"AFTER the match, we went home, BUT AN old friend called AND we went back OUT.\"",
      steps: [
        "AFTER is followed by a noun phrase (the match), not a clause: preposition.",
        "BUT and AND join two complete clauses of equal weight: coordinating conjunctions.",
        "AN comes before the noun phrase old friend (it's \"an\" because old starts with a vowel sound): determiner (an article).",
        "OUT tells you where we went and nothing follows it: an adverb here, not a preposition.",
      ],
      answer: "After: preposition. But, and: conjunctions. An: determiner. Out: adverb.",
    },
    {
      type: "explain-it",
      id: "linking-words.teach",
      prompt: "Teach it: explain the difference between a coordinating and a subordinating conjunction, with one example of each in a sentence.",
      modelAnswer:
        "A coordinating conjunction (for, and, nor, but, or, yet, so) joins two parts of equal importance, each of which could stand alone: \"I was tired, but I kept going.\" A subordinating conjunction (because, although, when, if, unless) joins a less important clause that can't stand alone to the main clause: \"I kept going because the finish was close.\"",
    },
    {
      type: "exam",
      questions: [
        {
          format: "tap",
          kind: "tap",
          id: "linking-words.exam-tap",
          question: "Tap the three prepositions.",
          text: "We waited [under] the bridge [for] an hour, but nobody came [across] the river.",
          explanation: "Under the bridge, for an hour and across the river are prepositional phrases. But is a conjunction; the and an are determiners.",
        },
        {
          format: "mcq",
          kind: "mcq",
          id: "linking-words.exam-article",
          question: "Which is correct?",
          options: [
            { text: "an honest answer", correct: true, feedback: "Yes. Honest starts with an \"o\" sound (the h is silent), so it takes an." },
            { text: "a honest answer", feedback: "Say it aloud: the h in honest is silent, so the word starts with a vowel sound and needs an." },
            { text: "an useful answer", feedback: "Useful starts with a \"you\" sound (a consonant sound), so it takes a." },
            { text: "a umbrella", feedback: "Umbrella starts with a vowel sound, so it takes an." },
          ],
        },
        {
          format: "short-answer",
          kind: "written",
          id: "linking-words.exam-join",
          question: "Join these two sentences with a subordinating conjunction, then say what the conjunction shows: \"The road was closed. We took the long way round.\" [2]",
          modelAnswer:
            "A correct joined sentence using a subordinating conjunction, e.g. \"Because the road was closed, we took the long way round.\"\nWhat it shows: because shows the first event is the reason for (causes) the second.",
        },
      ],
    },
    {
      type: "cheatsheet",
      definitions: [
        { term: "Preposition", meaning: "Shows how a noun or pronoun relates to the rest of the sentence, often place or time (in, on, at, during, since): on the sofa." },
        { term: "Coordinating conjunction", meaning: "Joins two equal parts: for, and, nor, but, or, yet, so (FANBOYS)." },
        { term: "Subordinating conjunction", meaning: "Joins a less important clause to the main clause: because, although, when, if, unless, while." },
        { term: "Determiner", meaning: "Comes before a noun to say which or how many: a, an, the, this, my, some, every, three." },
      ],
      points: [
        "Preposition + noun phrase = prepositional phrase (after lunch). Conjunction + clause with its own verb (after we ate).",
        "A or an depends on the first sound: an hour, an umbrella, a university, a one-off.",
        "Some words change class with their job: since 2019 (preposition), since I left (conjunction), I haven't been since (adverb).",
      ],
      mistakes: ["Don't choose a or an by the first letter: say the word aloud.", "Don't use because of before a clause (because of it rained): because + clause, because of + noun."],
      examTips: ["Varying your conjunctions (although, unless, while, so) makes your sentences more interesting and shows how ideas connect."],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "linking-words.p-coord",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "Which word is a coordinating conjunction?",
      "options": [
        {
          "text": "because",
          "feedback": "Because is a conjunction, but a subordinating one: it adds a reason."
        },
        {
          "text": "but",
          "correct": true,
          "feedback": "Yes. But is one of FANBOYS: for, and, nor, but, or, yet, so."
        },
        {
          "text": "under",
          "feedback": "Under shows place before a noun (under the bed): a preposition."
        },
        {
          "text": "the",
          "feedback": "The is a determiner (an article)."
        }
      ]
    },
    {
      "id": "linking-words.p-until",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "Choose the word that fits: \"We can't play outside ___ the rain stops.\"",
      "options": [
        {
          "text": "during",
          "feedback": "During is a preposition: it needs a noun after it (during the rain), not a clause."
        },
        {
          "text": "until",
          "correct": true,
          "feedback": "Yes. Until is a conjunction here: it joins a clause (the rain stops) and shows when."
        },
        {
          "text": "despite",
          "feedback": "Despite is a preposition too (despite the rain), and the meaning doesn't fit."
        },
        {
          "text": "although",
          "feedback": "Although shows contrast; \"can't play although the rain stops\" doesn't make sense."
        }
      ]
    },
    {
      "id": "linking-words.p-before",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "In which sentence is *before* a conjunction?",
      "options": [
        {
          "text": "Wash your hands before lunch.",
          "feedback": "Only a noun follows (lunch): a preposition."
        },
        {
          "text": "I've seen this film before.",
          "feedback": "Nothing follows it: here it's an adverb."
        },
        {
          "text": "Wash your hands before you eat.",
          "correct": true,
          "feedback": "Yes. A clause with its own subject and verb follows (you eat)."
        },
        {
          "text": "Before the exam, revise your notes.",
          "feedback": "A noun phrase follows (the exam): a preposition."
        }
      ]
    },
    {
      "id": "linking-words.p-tap-determiners",
      "kind": "tap",
      "marks": 2,
      "level": "average",
      "question": "Tap the two determiners.",
      "text": "[Every] student needs [a] pencil.",
      "explanation": "Every and a come before nouns to say which or how many. Needs is a verb.",
      "form": "tap"
    },
    {
      "id": "linking-words.p-tap-subordinating",
      "kind": "tap",
      "marks": 2,
      "level": "difficult",
      "question": "Tap the two subordinating conjunctions.",
      "text": "[Although] the shop was small, it was busy [whenever] the market was open, and it stayed open late.",
      "explanation": "Although and whenever each add a clause that can't stand alone. And is a coordinating conjunction: it joins two equal clauses.",
      "form": "tap"
    },
    {
      "id": "linking-words.p-sort-small",
      "kind": "grid",
      "marks": 5,
      "level": "average",
      "question": "Which word class is each word?",
      "columns": [
        "Preposition",
        "Conjunction",
        "Determiner"
      ],
      "rows": [
        {
          "label": "during",
          "answer": [
            0
          ]
        },
        {
          "label": "unless",
          "answer": [
            1
          ]
        },
        {
          "label": "those",
          "answer": [
            2
          ]
        },
        {
          "label": "between",
          "answer": [
            0
          ]
        },
        {
          "label": "or",
          "answer": [
            1
          ]
        }
      ],
      "explanation": "During and between come before nouns (during the film). Unless and or join ideas. Those comes before a noun to say which.",
      "form": "table"
    },
    {
      "id": "linking-words.p-fix-articles",
      "kind": "typed",
      "marks": 2,
      "level": "average",
      "question": "Correct the two mistakes: \"We waited for a hour at a airport.\"",
      "fields": [
        {
          "answers": [
            "We waited for an hour at an airport."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "Hour (silent h) and airport both start with vowel sounds, so both take an.",
      "form": "fix"
    },
    {
      "id": "linking-words.p-short-a-an",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "Explain why we write \"a university\" but \"an umbrella\". [2]",
      "modelAnswer": "The choice depends on the first sound of the next word, not its first letter.\nUniversity starts with a \"you\" (consonant) sound, so a; umbrella starts with a vowel sound, so an.",
      "form": "short"
    },
    {
      "id": "linking-words.p-write-routine",
      "kind": "written",
      "marks": 5,
      "level": "difficult",
      "question": "Write a paragraph (5–6 sentences) explaining how you get ready for school in the morning. Link your ideas with at least two coordinating and two subordinating conjunctions. [5]",
      "modelAnswer": "Writes 5–6 sentences that explain a morning routine in a clear order.\nUses at least two coordinating conjunctions (and, but, so, or…) correctly.\nUses at least two subordinating conjunctions (because, when, after, although…) correctly.\nEach conjunction shows a sensible link (time, reason or contrast) between ideas.\nSentences are complete and correctly punctuated.",
      "form": "writing"
    },
  ],
  // practice-bank:end
};
