import type { Topic } from "../../schema";

export const homophones: Topic = {
  id: "homophones",
  title: "Homophones",
  summary: "There, their and they're; your and you're; its and it's; to, too and two: words that sound the same, quick tests to choose the right one, and why spellcheck won't save you.",
  minutes: 13,
  screens: [
    {
      type: "hook",
      messages: ["Sports news: \"The team lost ___ best player to injury.\""],
      question: {
        kind: "mcq",
        id: "homophones.hook",
        question: "Which word fills the gap?",
        options: [
          { text: "its", correct: true, feedback: "Yes. The player belongs to the team: possessive its has no apostrophe, like his and her." },
          { text: "it's", feedback: "It's always means it is or it has: \"The team lost it is best player\" makes no sense." },
          { text: "its'", feedback: "Its' isn't a word in any meaning." },
        ],
      },
      after: ["Its and it's sound exactly the same. Words like this cause more spelling mistakes than any long word."],
    },
    {
      type: "name-it",
      term: "Homophone",
      statement: "Homophones are words that sound the same but have different spellings and meanings: there, their and they're; to, too and two.",
    },
    {
      type: "chat",
      messages: [
        "Use the **expand test** for words with apostrophes. **They're** = they are, **you're** = you are, **it's** = it is (or it has), **who's** = who is (or who has). If the full form fits, use the apostrophe.",
        "**There** is a place (it contains *here*): over there. **Their** shows belonging (it contains *heir*, someone who inherits): their bags. **Your** and **whose** show belonging too: your phone, whose coat.",
        "**To** shows direction or goes with a verb (go to school, to win). **Too** means also or excessively (me too, too hot). **Two** is the number.",
      ],
    },
    {
      type: "predict",
      question: {
        kind: "mcq",
        id: "homophones.passed",
        question: "\"The bus ___ the school at eight.\" Which word?",
        options: [
          { text: "passed", correct: true, feedback: "Yes. It's the verb pass in the past tense: the bus went by." },
          { text: "past", feedback: "Past is not a verb: it means after, beyond or earlier time (half past eight, walk past). Here you need the verb." },
        ],
      },
      after: ["Test: if you can change it to *passes* (present tense), you need passed. \"The bus passes the school\" works."],
    },
    {
      type: "chat",
      messages: [
        "More pairs to know: **piece** (a piece of pie) / **peace** (no war). **weather** (rain, sun) / **whether** (if). **brake** (stop a car) / **break** (snap, rest). **hear** (with your ear) / **here** (this place). **right** (correct) / **write** (with a pen).",
        "In British spelling, two pairs split by word class: **practice** and **advice** are nouns; **practise** and **advise** are verbs. \"I need more practice, so I'll practise daily.\" (Remember: *ice* is a noun.)",
        "And a near-homophone pair: **affect** is usually the verb (the rain affected the match), **effect** usually the noun (the effect was huge).",
      ],
    },
    {
      type: "trap",
      messages: ["You type: \"I red the book and new it was grate.\" Spellcheck shows no errors."],
      question: {
        kind: "mcq",
        id: "homophones.spellcheck",
        question: "Why not?",
        options: [
          { text: "Red, new and grate are real words, just the wrong ones", correct: true, feedback: "Yes. Spellcheck checks each word exists, not that it's the right word. You meant read, knew and great." },
          { text: "Because the sentence is correct", feedback: "Read it aloud slowly and check each word's meaning: red is a colour, new is the opposite of old." },
          { text: "Spellcheck only checks long words", feedback: "It checks every word, but only against a list of real words." },
        ],
      },
      after: ["Proofread homophones yourself: that's exactly what examiners notice."],
    },
    {
      type: "worked",
      problem: "Choose the right words: \"(There/Their/They're) parents said (your/you're) welcome (to/too/two) stay, but (its/it's) getting late.\"",
      steps: [
        "Belonging to them: Their parents.",
        "Expand test: you are welcome fits, so you're.",
        "Before a verb (stay): to.",
        "Expand test: it is getting late fits, so it's.",
      ],
      answer: "Their parents said you're welcome to stay, but it's getting late.",
    },
    {
      type: "explain-it",
      id: "homophones.teach",
      prompt: "Teach it: how do you decide between *its* and *it's*? Give an example of each.",
      modelAnswer:
        "Try expanding it to \"it is\" or \"it has\". If that makes sense, write it's, with an apostrophe for the missing letters: \"It's raining.\" If it doesn't, the word shows belonging, so write its with no apostrophe, like his or her: \"The dog wagged its tail.\"",
    },
    {
      type: "exam",
      questions: [
        {
          format: "tap",
          kind: "tap",
          id: "homophones.exam-tap",
          question: "Tap the three words that are the wrong homophone.",
          text: "[Their] going to the match, but [there] tickets are [to] expensive.",
          explanation: "They're (they are) going; their tickets (belonging); too expensive (excessively).",
        },
        {
          format: "fix",
          kind: "typed",
          id: "homophones.exam-fix",
          question: "Correct the sentence: \"Your going to need more practise before the test.\"",
          fields: [{ answers: ["You're going to need more practice before the test."], format: "sentence" }],
          explanation: "You're = you are. Practice is the noun (more practice); practise is the verb.",
          marks: 2,
        },
        {
          format: "mcq",
          kind: "mcq",
          id: "homophones.exam-affect",
          question: "Which sentence is correct?",
          options: [
            { text: "The noise affected my concentration.", correct: true, feedback: "Yes. Affect is the verb here (the noise did something)." },
            { text: "The noise effected my concentration.", feedback: "Effect is usually the noun: the effect of the noise." },
            { text: "The noise had a big affect on me.", feedback: "After \"a big\" you need the noun: effect." },
            { text: "The noise affect was big.", feedback: "The noun is effect: the noise's effect." },
          ],
        },
      ],
    },
    {
      type: "cheatsheet",
      definitions: [{ term: "Homophones", meaning: "Words that sound the same but differ in spelling and meaning (there, their, they're)." }],
      points: [
        "Expand test: they're = they are, you're = you are, it's = it is/has, who's = who is/has.",
        "There (place, contains here) · their (belonging) · your, whose, its (belonging, no apostrophe).",
        "To (direction / before a verb) · too (also, excessively) · two (2).",
        "Passed (verb) / past · piece / peace · weather / whether · brake / break · hear / here · right / write.",
        "British: practice, advice (nouns); practise, advise (verbs). Affect (verb) / effect (noun).",
      ],
      mistakes: ["Don't trust spellcheck with homophones.", "Never write its' or it's for belonging."],
      examTips: ["Save two minutes at the end of any writing task to check its/it's, there/their/they're and your/you're."],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "homophones.p-too",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "\"I'd like to come ___.\" Which word fits?",
      "options": [
        {
          "text": "to",
          "feedback": "To shows direction or goes before a verb (to come). At the end you need too (also)."
        },
        {
          "text": "two",
          "feedback": "Two is the number 2."
        },
        {
          "text": "too",
          "correct": true,
          "feedback": "Yes. Too means also here."
        }
      ]
    },
    {
      "id": "homophones.p-whose",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "\"___ bag is this?\" Which word fits?",
      "options": [
        {
          "text": "Whose",
          "correct": true,
          "feedback": "Yes. It asks who the bag belongs to."
        },
        {
          "text": "Whos",
          "feedback": "That isn't a word."
        },
        {
          "text": "Who's",
          "feedback": "Expand it: \"Who is bag is this?\" doesn't work. Who's = who is or who has."
        },
        {
          "text": "Who'se",
          "feedback": "That isn't a word."
        }
      ]
    },
    {
      "id": "homophones.p-practice",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "Which sentence uses *practice* and *practise* correctly?",
      "options": [
        {
          "text": "The team needs more practise, so they will practice on Monday.",
          "feedback": "The other way round: the noun has a c, the verb an s."
        },
        {
          "text": "The team needs more practice, so they will practise on Monday.",
          "correct": true,
          "feedback": "Yes. Practice is the noun (more practice); practise is the verb (they will practise)."
        },
        {
          "text": "The team needs more practice, so they will practice on Monday.",
          "feedback": "The second one is a verb, so in British spelling it's practise."
        },
        {
          "text": "The team needs more practise, so they will practise on Monday.",
          "feedback": "The first one is a noun (more practice), spelt with a c."
        }
      ]
    },
    {
      "id": "homophones.p-tap-here",
      "kind": "tap",
      "marks": 1,
      "level": "easy",
      "question": "Tap the word that is the wrong homophone.",
      "text": "I can [here] the rain on the roof.",
      "explanation": "You hear with your ear: \"I can hear the rain.\" Here means this place.",
      "form": "tap"
    },
    {
      "id": "homophones.p-tap-weather",
      "kind": "tap",
      "marks": 3,
      "level": "difficult",
      "question": "Tap the three wrong homophones.",
      "text": "The [whether] was bad, so we took a [brake] and waited for the storm to [past].",
      "explanation": "Weather (rain and sun), break (a rest), pass (the verb: the storm will pass).",
      "form": "tap"
    },
    {
      "id": "homophones.p-sort-there",
      "kind": "grid",
      "marks": 4,
      "level": "easy",
      "question": "Which word fills each gap?",
      "columns": [
        "their",
        "there",
        "they're"
      ],
      "rows": [
        {
          "label": "___ coats are wet.",
          "answer": [
            0
          ]
        },
        {
          "label": "Put it over ___.",
          "answer": [
            1
          ]
        },
        {
          "label": "___ late again.",
          "answer": [
            2
          ]
        },
        {
          "label": "Is ___ any milk left?",
          "answer": [
            1
          ]
        }
      ],
      "explanation": "Their coats (belonging), over there (place), they're late (they are), is there (place/existence).",
      "form": "table"
    },
    {
      "id": "homophones.p-sort-affect",
      "kind": "grid",
      "marks": 4,
      "level": "difficult",
      "question": "Affect or effect?",
      "columns": [
        "affect",
        "effect"
      ],
      "rows": [
        {
          "label": "The rain will ___ the match.",
          "answer": [
            0
          ]
        },
        {
          "label": "The ___ was immediate.",
          "answer": [
            1
          ]
        },
        {
          "label": "Sad music can ___ your mood.",
          "answer": [
            0
          ]
        },
        {
          "label": "The film's special ___s were amazing.",
          "answer": [
            1
          ]
        }
      ],
      "explanation": "Affect is the verb (will affect, can affect); effect is the noun (the effect, special effects).",
      "form": "table"
    },
    {
      "id": "homophones.p-fix-its",
      "kind": "typed",
      "marks": 2,
      "level": "easy",
      "question": "Correct the homophones: \"Its raining, so bring you're coat.\"",
      "fields": [
        {
          "answers": [
            "It's raining, so bring your coat."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "It's = it is; your coat (belonging).",
      "form": "fix"
    },
    {
      "id": "homophones.p-fix-whose",
      "kind": "typed",
      "marks": 2,
      "level": "average",
      "question": "Correct the sentence: \"Who's turn is it to wash the dishs?\"",
      "fields": [
        {
          "answers": [
            "Whose turn is it to wash the dishes?"
          ],
          "format": "sentence"
        }
      ],
      "explanation": "Whose shows belonging (who is turn doesn't work); dish adds -es.",
      "form": "fix"
    },
    {
      "id": "homophones.p-short-there",
      "kind": "written",
      "marks": 3,
      "level": "average",
      "question": "Explain how to decide between *there*, *their* and *they're*. [3]",
      "modelAnswer": "There is a place or shows something exists (over there, there is), and it contains the word here.\nTheir shows belonging (their bags).\nThey're is short for they are: if \"they are\" fits the sentence, use they're.",
      "form": "short"
    },
    {
      "id": "homophones.p-write-trip",
      "kind": "written",
      "marks": 4,
      "level": "average",
      "question": "Write a short paragraph (4–5 sentences) about a trip with friends. Use each of these correctly: *their*, *there*, *they're*, *your* and *it's*. [4]",
      "modelAnswer": "Writes 4–5 connected sentences about a trip.\nUses their, there and they're each correctly.\nUses your and it's correctly.\nThe rest of the paragraph is accurately spelt and punctuated.",
      "form": "writing"
    },
    {
      "id": "homophones.p-st-storm",
      "kind": "case",
      "marks": 6,
      "level": "average",
      "passage": "Read the passage.\n\"Their was a storm last night. The wind shook the house, and it's windows rattled. We were to scared to sleep.\"",
      "parts": [
        {
          "kind": "tap",
          "id": "homophones.p-st-storm-1",
          "question": "Tap the three wrong homophones.",
          "text": "[Their] was a storm last night. The wind shook the house, and [it's] windows rattled. We were [to] scared to sleep.",
          "explanation": "There was (place/existence), its windows (belonging), too scared (excessively).",
          "marks": 3
        },
        {
          "kind": "typed",
          "id": "homophones.p-st-storm-2",
          "question": "Rewrite the first sentence correctly.",
          "fields": [
            {
              "answers": [
                "There was a storm last night."
              ],
              "format": "sentence"
            }
          ],
          "explanation": "There was a storm last night.",
          "marks": 1
        },
        {
          "kind": "written",
          "id": "homophones.p-st-storm-3",
          "question": "Explain the difference between *its* and *it's*, using the passage.",
          "modelAnswer": "It's is short for it is (or it has).\nIts shows belonging, like his, so the windows belonging to the house are its windows.",
          "marks": 2
        }
      ],
      "form": "structured"
    },
  ],
  // practice-bank:end
};
