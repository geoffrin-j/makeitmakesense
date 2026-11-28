import type { Topic } from "../../schema";

export const itsIts: Topic = {
  id: "its-its",
  title: "Its and it's",
  summary: "Why its, yours, hers, ours, theirs and whose never take an apostrophe, how to tell them from it's, you're, they're and who's, and the test that settles it every time.",
  minutes: 11,
  screens: [
    {
      type: "hook",
      messages: ["You've learnt that apostrophes show possession: the dog's bowl. So shouldn't it be \"The dog wagged it's tail\"?"],
      question: {
        kind: "mcq",
        id: "its-its.hook",
        question: "Which is correct?",
        options: [
          { text: "The dog wagged its tail.", correct: true, feedback: "Yes. Its is a possessive pronoun, like his and her, and possessive pronouns never take an apostrophe." },
          { text: "The dog wagged it's tail.", feedback: "It's always means it is or it has: \"wagged it is tail\" makes no sense." },
          { text: "The dog wagged its' tail.", feedback: "Its' isn't a word." },
        ],
      },
      after: ["Nouns take 's for possession (the dog's). Pronouns don't: they have their own possessive forms."],
    },
    {
      type: "name-it",
      term: "Possessive pronouns",
      statement: "Possessive pronouns (its, his, hers, ours, yours, theirs, whose) show ownership without an apostrophe. Apostrophes in it's, you're, they're and who's show missing letters.",
    },
    {
      type: "chat",
      messages: [
        "Pairs to keep apart:\n**its** (belonging to it) / **it's** (it is, it has)\n**your** (belonging to you) / **you're** (you are)\n**their** (belonging to them) / **they're** (they are)\n**whose** (belonging to whom) / **who's** (who is, who has)",
        "And never: her's, our's, your's, their's. It's **hers**, **ours**, **yours**, **theirs**.",
      ],
    },
    {
      type: "predict",
      question: {
        kind: "mcq",
        id: "its-its.whose",
        question: "\"___ coming to the match on Saturday?\"",
        options: [
          { text: "Who's", correct: true, feedback: "Yes. Expand it: who is coming? It fits, so who's." },
          { text: "Whose", feedback: "Whose asks about ownership (whose bag?). Here you need who is." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "**The test:** expand the word. If *it is*, *it has*, *you are*, *they are* or *who is* fits, use the apostrophe. If not, it's possession: no apostrophe.",
        "\"The company lost (its/it's) way\": \"lost it is way\"? No → its. \"(Its/It's) been a long day\": \"it has been\"? Yes → it's.",
      ],
    },
    {
      type: "trap",
      messages: ["\"Is this book your's or her's?\""],
      question: {
        kind: "mcq",
        id: "its-its.yours",
        question: "What's wrong?",
        options: [
          { text: "Possessive pronouns don't take apostrophes: yours, hers", correct: true, feedback: "Yes. \"Is this book yours or hers?\"" },
          { text: "Nothing: the apostrophe shows ownership", feedback: "That's true for nouns (Ana's), but possessive pronouns are already possessive." },
          { text: "It should be yours' and hers'", feedback: "No apostrophe at all." },
        ],
      },
    },
    {
      type: "worked",
      problem: "Choose the right words: \"(Its/It's) a shame that the team lost (its/it's) captain. (Their/They're) waiting to hear (whose/who's) been chosen next, and the decision is (theirs/their's).\"",
      steps: [
        "It is a shame → It's. Belonging to the team → its.",
        "They are waiting → They're. Who has been chosen → who's.",
        "Belonging to them, no apostrophe → theirs.",
      ],
      answer: "It's a shame that the team lost its captain. They're waiting to hear who's been chosen next, and the decision is theirs.",
    },
    {
      type: "explain-it",
      id: "its-its.teach",
      prompt: "Teach it: why does *the cat's* have an apostrophe but *its* doesn't, when both show possession?",
      modelAnswer:
        "Cat is a noun, and nouns show possession by adding an apostrophe and s: the cat's bowl. Its is a pronoun, and pronouns have their own possessive forms that never take apostrophes, like his, hers and theirs. The form it's is different: it's short for it is or it has, so its apostrophe shows missing letters.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "tap",
          kind: "tap",
          id: "its-its.exam-tap",
          question: "Tap the three words that are wrong.",
          text: "[Its] clear that the shop has changed [it's] prices, and the decision was [their's].",
          explanation: "It's clear (it is); its prices (belonging); theirs (no apostrophe).",
        },
        {
          format: "fix",
          kind: "typed",
          id: "its-its.exam-fix",
          question: "Correct the sentence: \"Your sure the umbrella is her's?\"",
          fields: [{ answers: ["You're sure the umbrella is hers?"], format: "sentence" }],
          explanation: "You're = you are; hers has no apostrophe.",
          marks: 2,
        },
        {
          format: "sort",
          kind: "grid",
          id: "its-its.exam-sort",
          question: "Which word fits each gap?",
          columns: ["its", "it's"],
          rows: [
            { label: "___ raining again.", answer: [1] },
            { label: "The tree lost ___ leaves.", answer: [0] },
            { label: "___ been ages since we met.", answer: [1] },
            { label: "Every country has ___ own flag.", answer: [0] },
          ],
          explanation: "It is raining; it has been ages; its leaves and its own flag show belonging.",
        },
      ],
    },
    {
      type: "cheatsheet",
      definitions: [
        { term: "Possessive pronoun", meaning: "its, his, hers, ours, yours, theirs, whose: possession without an apostrophe." },
      ],
      points: [
        "its / it's · your / you're · their / they're · whose / who's.",
        "Test: expand it (it is, you are, they are, who is). If it fits, use the apostrophe.",
        "Never: her's, our's, your's, their's, its'.",
      ],
      mistakes: ["Don't write it's for belonging (the dog wagged it's tail)."],
      examTips: ["Search your writing for every its and it's before you hand it in: it's one of the most-checked errors."],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "its-its.p-its",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "\"The school changed ___ uniform.\"",
      "options": [
        {
          "text": "its",
          "correct": true,
          "feedback": "Yes. Belonging to the school: possessive pronoun, no apostrophe."
        },
        {
          "text": "it's",
          "feedback": "It's means it is: \"changed it is uniform\" doesn't work."
        },
        {
          "text": "its'",
          "feedback": "Not a word."
        }
      ]
    },
    {
      "id": "its-its.p-tap-its",
      "kind": "tap",
      "marks": 1,
      "level": "easy",
      "question": "Tap the word that is wrong.",
      "text": "The bird built [it's] nest in our garden.",
      "explanation": "Belonging to the bird: its (no apostrophe).",
      "form": "tap"
    },
    {
      "id": "its-its.p-tap-pronouns",
      "kind": "tap",
      "marks": 2,
      "level": "average",
      "question": "Tap the two words with an apostrophe that shouldn't be there.",
      "text": "The red car is [our's] and the blue one is [their's].",
      "explanation": "Ours and theirs never take apostrophes.",
      "form": "tap"
    },
    {
      "id": "its-its.p-sort-pairs",
      "kind": "grid",
      "marks": 4,
      "level": "difficult",
      "question": "Which word fits?",
      "columns": [
        "whose",
        "who's",
        "your",
        "you're"
      ],
      "rows": [
        {
          "label": "___ turn is it?",
          "answer": [
            0
          ]
        },
        {
          "label": "___ coming with us?",
          "answer": [
            1
          ]
        },
        {
          "label": "Is this ___ coat?",
          "answer": [
            2
          ]
        },
        {
          "label": "___ welcome to stay.",
          "answer": [
            3
          ]
        }
      ],
      "explanation": "Whose turn (belonging); who is coming; your coat (belonging); you are welcome.",
      "form": "table"
    },
    {
      "id": "its-its.p-fix-yours",
      "kind": "typed",
      "marks": 1,
      "level": "easy",
      "question": "Correct the sentence: \"Is this pen your's?\"",
      "fields": [
        {
          "answers": [
            "Is this pen yours?"
          ],
          "format": "sentence"
        }
      ],
      "explanation": "Yours never takes an apostrophe.",
      "form": "fix"
    },
    {
      "id": "its-its.p-fix-its-its",
      "kind": "typed",
      "marks": 2,
      "level": "average",
      "question": "Correct the sentence: \"Its clear the team has lost it's way.\"",
      "fields": [
        {
          "answers": [
            "It's clear the team has lost its way."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "It's (it is) clear; its way (belonging).",
      "form": "fix"
    },
    {
      "id": "its-its.p-fix-whose",
      "kind": "typed",
      "marks": 2,
      "level": "difficult",
      "question": "Correct the sentence: \"Who's bag is this, and whose going to carry it?\"",
      "fields": [
        {
          "answers": [
            "Whose bag is this, and who's going to carry it?"
          ],
          "format": "sentence"
        }
      ],
      "explanation": "Whose bag (belonging); who's going (who is).",
      "form": "fix"
    },
    {
      "id": "its-its.p-short-its",
      "kind": "written",
      "marks": 3,
      "level": "difficult",
      "question": "Explain why \"The country celebrated its independence\" has no apostrophe, and when *it's* would be correct. [3]",
      "modelAnswer": "Its is a possessive pronoun (belonging to the country), like his or hers.\nPossessive pronouns never take an apostrophe.\nIt's is only correct when it means it is or it has (e.g. It's a holiday).",
      "form": "short"
    },
    {
      "id": "its-its.p-write-review",
      "kind": "written",
      "marks": 5,
      "level": "difficult",
      "question": "Write a short review (4–5 sentences) of a place, using each of these correctly: its, it's, their, they're, whose. [5]",
      "modelAnswer": "Uses its correctly for belonging.\nUses it's correctly for it is or it has.\nUses their and they're correctly.\nUses whose correctly.\nWrites a coherent review with no other apostrophe errors.",
      "form": "writing"
    },
    {
      "id": "its-its.p-st-email",
      "kind": "case",
      "marks": 8,
      "level": "difficult",
      "passage": "Read the email.\n\"Its been a busy week. The club has changed it's rules, and members are unhappy because their not sure who's decision it was. The new hall is our's from Monday.\"",
      "parts": [
        {
          "kind": "tap",
          "id": "its-its.p-st-email-1",
          "question": "Tap the five words that are wrong.",
          "text": "[Its] been a busy week. The club has changed [it's] rules, and members are unhappy because [their] not sure [who's] decision it was. The new hall is [our's] from Monday.",
          "explanation": "It's (it has) been; its rules; they're not sure; whose decision; ours.",
          "marks": 5
        },
        {
          "kind": "mcq",
          "id": "its-its.p-st-email-2",
          "question": "\"…not sure who's decision it was.\" Which word should replace *who's*?",
          "options": [
            {
              "text": "whose",
              "correct": true,
              "feedback": "Yes. It asks about ownership: whose decision."
            },
            {
              "text": "whom",
              "feedback": "Whom is an object pronoun, not possessive."
            },
            {
              "text": "who is",
              "feedback": "\"Who is decision\" doesn't make sense."
            },
            {
              "text": "who",
              "feedback": "The sentence needs a word showing ownership."
            }
          ]
        },
        {
          "kind": "written",
          "id": "its-its.p-st-email-3",
          "question": "Explain the test for choosing between *their* and *they're*, using the email.",
          "modelAnswer": "Expand they're to they are and see if it fits.\n\"Members are unhappy because they are not sure\" fits, so they're is correct there.",
          "marks": 2
        }
      ],
      "form": "structured"
    },
  ],
  // practice-bank:end
};
