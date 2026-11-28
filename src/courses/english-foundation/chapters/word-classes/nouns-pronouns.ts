import type { Topic } from "../../schema";

export const nounsPronouns: Topic = {
  id: "nouns-pronouns",
  title: "Nouns and pronouns",
  summary: "Is happiness a thing? Common, proper, concrete, abstract and collective nouns, and the pronouns that stand in for them without confusing the reader.",
  minutes: 14,
  screens: [
    {
      type: "hook",
      messages: [
        "Every sentence is about something or someone. The words that name those things do a lot of the work.",
        "Four words, all built from the same idea:",
      ],
      question: {
        kind: "mcq",
        id: "nouns-pronouns.hook",
        question: "Which one is a noun?",
        options: [
          { text: "happiness", correct: true, feedback: "Yes. You can't touch happiness, but it is still a thing you can name: \"the happiness\" makes sense." },
          { text: "happy", feedback: "Happy describes someone (a happy child), so it's an adjective." },
          { text: "happily", feedback: "Happily tells you how something is done (she sang happily), so it's an adverb." },
          { text: "happen", feedback: "Happen is something that occurs: it's a verb (it will happen)." },
        ],
      },
      after: ["Most people learn that a noun is \"a person, place or thing\". That's true, but \"thing\" includes ideas and feelings too."],
    },
    {
      type: "chat",
      messages: [
        "A quick test for a noun: can you put **the** or **a** in front of it and have it make sense? The happiness, a city, the team, a decision. Yes: all nouns.",
        "**Common nouns** name any one of a kind: city, river, teacher. **Proper nouns** name one particular person, place, day or thing, and always start with a capital letter: Nairobi, the Amazon, Ms Okafor, Tuesday, July.",
        "**Concrete nouns** name things you can see, hear, touch, taste or smell: rain, guitar, bread. **Abstract nouns** name ideas, feelings and qualities: courage, freedom, honesty, fear.",
      ],
    },
    {
      type: "name-it",
      term: "Noun",
      statement: "A noun names a person, place, thing or idea. It can be common or proper, concrete or abstract; a collective noun names a group (a team, a flock, a crowd).",
    },
    {
      type: "predict",
      question: {
        kind: "mcq",
        id: "nouns-pronouns.proper",
        question: "\"Our team flew to Cairo in July for the final.\" How many proper nouns are there?",
        options: [
          { text: "Two: Cairo and July", correct: true, feedback: "Yes. Names of places and months are proper nouns, so they take capitals." },
          { text: "One: Cairo", feedback: "Months are proper nouns too: July always has a capital letter." },
          { text: "Three: team, Cairo and July", feedback: "Team is a collective noun, but it's common: any team, not one named team." },
          { text: "Four: team, Cairo, July and final", feedback: "Team and final are common nouns; only Cairo and July are names." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "Imagine writing \"Leo bought a bike. Leo rode the bike to school. Leo's friends all wanted to try the bike.\" It's correct, but clumsy.",
        "**Pronouns** stand in for nouns so you don't repeat them: \"Leo bought a bike. He rode it to school. His friends all wanted to try it.\"",
        "The main kinds: **personal** (I, you, he, she, it, we, they, and me, him, her, us, them), **possessive** (mine, yours, hers, ours, theirs), **reflexive** (myself, themselves) and **relative** (who, which, that: \"the girl who won\").",
      ],
    },
    {
      type: "trap",
      messages: ["Read this: \"Maya told Priya that she had lost her phone.\""],
      question: {
        kind: "mcq",
        id: "nouns-pronouns.unclear",
        question: "Who lost the phone?",
        options: [
          { text: "We can't tell: \"she\" could be either girl", correct: true, feedback: "Exactly. A pronoun must point clearly to one noun. Fix it: \"Maya told Priya, 'I've lost my phone.'\"" },
          { text: "Maya, because she's mentioned first", feedback: "Readers might guess that, but nothing in the sentence makes it certain." },
          { text: "Priya, because she's the nearest name", feedback: "Being nearest doesn't settle it: the sentence still allows both readings." },
          { text: "Neither: \"she\" is someone else", feedback: "That's possible too, which shows how unclear it is." },
        ],
      },
      after: ["When two people of the same kind are in a sentence, check every he, she or they. If it could point to either, use a name."],
    },
    {
      type: "chat",
      messages: [
        "One more slip that even fluent speakers make: \"Me and Sam went to the match.\"",
        "Take Sam out and test it: \"Me went to the match\"? No: \"I went.\" So it's \"Sam and I went to the match.\" After a verb or a word like *with* or *between*, use me: \"Come with Sam and me.\"",
      ],
    },
    {
      type: "worked",
      problem: "Improve this: \"The school held a fair. The school invited parents to the fair, and the parents loved the fair.\"",
      steps: [
        "Find the nouns that repeat: school (twice), fair (three times), parents (twice).",
        "Keep the first mention of each, so the reader knows what the pronouns point to: \"The school held a fair.\"",
        "Replace later mentions with pronouns, checking each points to only one noun: \"It invited parents, and they loved it.\" Here \"it\" could mean the school or the fair, so name one: \"It invited parents, and they loved the day.\"",
      ],
      answer: "The school held a fair. It invited parents, and they loved the day.",
    },
    {
      type: "explain-it",
      id: "nouns-pronouns.teach",
      prompt: "Teach it: explain the difference between a concrete noun and an abstract noun, with two examples of each.",
      modelAnswer:
        "A concrete noun names something you can experience with your senses: you can see, touch, hear, taste or smell it, like a table or thunder. An abstract noun names an idea, feeling or quality that you can't touch, like bravery or friendship. Both are nouns, because both name something and can follow \"the\" or \"a\".",
    },
    {
      type: "exam",
      questions: [
        {
          format: "tap",
          kind: "tap",
          id: "nouns-pronouns.exam-tap",
          question: "Tap every noun in the sentence.",
          text: "The [crowd] cheered with real [joy] when [Amara] crossed the [line].",
          explanation: "Crowd (collective), joy (abstract), Amara (proper) and line (concrete) are the nouns. Cheered and crossed are verbs; real describes joy.",
        },
        {
          format: "mcq",
          kind: "mcq",
          id: "nouns-pronouns.exam-me",
          question: "Which sentence is correct?",
          options: [
            { text: "The coach picked Sam and me.", correct: true, feedback: "Yes. Test it: \"The coach picked me\" (not \"picked I\")." },
            { text: "The coach picked Sam and I.", feedback: "Take Sam out: \"The coach picked I\" sounds wrong. After the verb, use me." },
            { text: "The coach picked me and Sam and I.", feedback: "That names you twice." },
            { text: "The coach picked Sam and myself.", feedback: "Myself is only for when you did the action to yourself (I hurt myself)." },
          ],
        },
        {
          format: "fix",
          kind: "typed",
          id: "nouns-pronouns.exam-fix",
          question: "Rewrite the sentence with the capital letters it needs: \"we met ravi in london last june.\"",
          fields: [{ answers: ["We met Ravi in London last June."], format: "sentence" }],
          explanation: "We (start of the sentence), Ravi, London and June (proper nouns) all need capitals: We met Ravi in London last June.",
        },
      ],
    },
    {
      type: "cheatsheet",
      definitions: [
        { term: "Noun", meaning: "A word that names a person, place, thing or idea. Test: it makes sense after \"the\" or \"a\"." },
        { term: "Proper noun", meaning: "The name of one particular person, place, day, month or thing; it always has a capital letter (Lagos, Friday)." },
        { term: "Abstract noun", meaning: "Names an idea, feeling or quality you can't touch (courage, freedom)." },
        { term: "Collective noun", meaning: "Names a group (team, flock, audience)." },
        { term: "Pronoun", meaning: "A word that stands in for a noun (he, it, theirs, myself, who)." },
      ],
      points: [
        "Common nouns name any one of a kind (river); proper nouns name one particular one (the Nile).",
        "Concrete nouns can be sensed (rain); abstract nouns can't (hope).",
        "Personal pronouns: I/me, you, he/him, she/her, it, we/us, they/them. Possessive: mine, yours, his, hers, ours, theirs.",
        "Reflexive pronouns end in -self or -selves; relative pronouns (who, which, that) start a describing clause.",
      ],
      mistakes: [
        "Don't leave a pronoun that could point to two people: use a name.",
        "Don't write \"me and Sam went\": take the other person out and test (I went, so Sam and I went).",
        "Don't use myself instead of me (\"Ask Priya or me\", not \"or myself\").",
      ],
      examTips: ["When you edit your writing, circle every he, she, it and they and check each points to one noun."],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "nouns-pronouns.p-abstract",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "Which word is an abstract noun?",
      "options": [
        {
          "text": "cousin",
          "feedback": "A cousin is a person you can see: a concrete noun."
        },
        {
          "text": "castle",
          "feedback": "A castle can be seen and touched: a concrete noun."
        },
        {
          "text": "courage",
          "correct": true,
          "feedback": "Yes. Courage is a quality: you can't touch it, but you can name it."
        },
        {
          "text": "carrot",
          "feedback": "A carrot can be touched and tasted: a concrete noun."
        }
      ]
    },
    {
      "id": "nouns-pronouns.p-pronoun-case",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "Which sentence is correct?",
      "options": [
        {
          "text": "Ms Lin gave the prize to Ade and I.",
          "feedback": "Take Ade out: \"gave the prize to I\" is wrong. After to, use me."
        },
        {
          "text": "Ms Lin gave the prize to Ade and myself.",
          "feedback": "Myself is only for when you do something to yourself."
        },
        {
          "text": "Ms Lin gave the prize to Ade and me.",
          "correct": true,
          "feedback": "Yes. Test it: \"gave the prize to me\", not \"to I\"."
        },
        {
          "text": "Ms Lin gave the prize to Ade and to I.",
          "feedback": "After to, use the object form: me."
        }
      ]
    },
    {
      "id": "nouns-pronouns.p-tap-pronouns",
      "kind": "tap",
      "marks": 2,
      "level": "easy",
      "question": "Tap the two pronouns.",
      "text": "When [they] reached the gate, Tom waved at [us].",
      "explanation": "They and us stand in for people. Tom is a proper noun; gate is a common noun.",
      "form": "tap"
    },
    {
      "id": "nouns-pronouns.p-tap-abstract",
      "kind": "tap",
      "marks": 2,
      "level": "average",
      "question": "Tap the two abstract nouns.",
      "text": "The climbers showed great [courage] and [patience] on the icy rock.",
      "explanation": "Courage and patience are qualities you can't touch. Climbers and rock are concrete nouns.",
      "form": "tap"
    },
    {
      "id": "nouns-pronouns.p-tap-unclear",
      "kind": "tap",
      "marks": 1,
      "level": "difficult",
      "question": "Tap the word that makes this sentence unclear.",
      "text": "Grandad told Dev that [he] needed a haircut.",
      "explanation": "He could mean Grandad or Dev. Fix it with a name: \"Grandad told Dev, 'You need a haircut.'\"",
      "form": "tap"
    },
    {
      "id": "nouns-pronouns.p-sort-proper",
      "kind": "grid",
      "marks": 4,
      "level": "easy",
      "question": "Is each noun common or proper?",
      "columns": [
        "Common noun",
        "Proper noun"
      ],
      "rows": [
        {
          "label": "Everest",
          "answer": [
            1
          ]
        },
        {
          "label": "mountain",
          "answer": [
            0
          ]
        },
        {
          "label": "Saturday",
          "answer": [
            1
          ]
        },
        {
          "label": "teacher",
          "answer": [
            0
          ]
        }
      ],
      "explanation": "Everest and Saturday name one particular mountain and day, so they're proper and take capitals.",
      "form": "table"
    },
    {
      "id": "nouns-pronouns.p-sort-noun-types",
      "kind": "grid",
      "marks": 5,
      "level": "difficult",
      "question": "What kind of noun is the word in capitals?",
      "columns": [
        "Concrete",
        "Abstract",
        "Collective"
      ],
      "rows": [
        {
          "label": "a SWARM of bees",
          "answer": [
            2
          ]
        },
        {
          "label": "a feeling of RELIEF",
          "answer": [
            1
          ]
        },
        {
          "label": "a jar of HONEY",
          "answer": [
            0
          ]
        },
        {
          "label": "the ORCHESTRA played",
          "answer": [
            2
          ]
        },
        {
          "label": "her AMBITION",
          "answer": [
            1
          ]
        }
      ],
      "explanation": "Swarm and orchestra name groups (collective). Relief and ambition are feelings or ideas (abstract). Honey can be touched and tasted (concrete).",
      "form": "table"
    },
    {
      "id": "nouns-pronouns.p-fix-capitals",
      "kind": "typed",
      "marks": 1,
      "level": "easy",
      "question": "Rewrite with the capital letters it needs: \"on friday, aisha flew to nairobi.\"",
      "fields": [
        {
          "answers": [
            "On Friday, Aisha flew to Nairobi."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "On starts the sentence; Friday, Aisha and Nairobi are proper nouns: On Friday, Aisha flew to Nairobi.",
      "form": "fix"
    },
    {
      "id": "nouns-pronouns.p-fix-jo",
      "kind": "typed",
      "marks": 2,
      "level": "difficult",
      "question": "Correct the two mistakes: \"Me and Jo was late.\"",
      "fields": [
        {
          "answers": [
            "Jo and I were late."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "The subject needs I (test: \"I was late\"), with the other person first by convention, and two people need were: Jo and I were late.",
      "form": "fix"
    },
    {
      "id": "nouns-pronouns.p-short-proper",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "Explain what a proper noun is and give two examples. [2]",
      "modelAnswer": "A proper noun names one particular person, place, day or thing and starts with a capital letter.\nTwo correct examples, e.g. Lagos and Monday.",
      "form": "short"
    },
    {
      "id": "nouns-pronouns.p-short-kitten",
      "kind": "written",
      "marks": 3,
      "level": "difficult",
      "question": "Rewrite this to remove the repetition, then explain your choice of pronouns: \"Hana found a kitten. Hana took the kitten home and gave the kitten some milk.\" [3]",
      "modelAnswer": "A rewrite that keeps the first mention of each noun and uses pronouns after, e.g. \"Hana found a kitten. She took it home and gave it some milk.\"\nShe replaces Hana and it replaces the kitten, so neither noun is repeated.\nEach pronoun points clearly to only one noun, so the meaning stays clear.",
      "form": "short"
    },
    {
      "id": "nouns-pronouns.p-write-person",
      "kind": "written",
      "marks": 4,
      "level": "average",
      "question": "Write a short paragraph (4–5 sentences) about a friend or family member. Use pronouns so that you don't keep repeating their name, but never leave a pronoun unclear. [4]",
      "modelAnswer": "Writes 4–5 connected sentences about one person.\nNames the person before using pronouns for them.\nUses pronouns to avoid repeating the name.\nEvery pronoun clearly points to one person or thing.",
      "form": "writing"
    },
    {
      "id": "nouns-pronouns.p-st-stall",
      "kind": "case",
      "marks": 7,
      "level": "average",
      "passage": "Read the passage.\n\"Mr Osei runs a fruit stall near the station. Every morning he unloads the crates himself, and his daughter helps him when she isn't at school. Customers say his mangoes are the sweetest in town.\"",
      "parts": [
        {
          "kind": "grid",
          "id": "nouns-pronouns.p-st-stall-1",
          "question": "What kind of word is each word in capitals?",
          "columns": [
            "Noun",
            "Pronoun",
            "Adjective"
          ],
          "rows": [
            {
              "label": "STALL",
              "answer": [
                0
              ]
            },
            {
              "label": "HIMSELF",
              "answer": [
                1
              ]
            },
            {
              "label": "SWEETEST",
              "answer": [
                2
              ]
            },
            {
              "label": "CUSTOMERS",
              "answer": [
                0
              ]
            }
          ],
          "explanation": "Stall and customers are nouns; himself is a reflexive pronoun; sweetest is a superlative adjective.",
          "marks": 4
        },
        {
          "kind": "mcq",
          "id": "nouns-pronouns.p-st-stall-2",
          "question": "Who does *she* refer to in the second sentence?",
          "options": [
            {
              "text": "Mr Osei's daughter",
              "correct": true,
              "feedback": "Yes. She is the only female noun before it, so it's clear."
            },
            {
              "text": "Mr Osei",
              "feedback": "Mr Osei is referred to as he and him."
            },
            {
              "text": "A customer",
              "feedback": "Customers come in the next sentence, after she."
            },
            {
              "text": "It isn't clear",
              "feedback": "Here only one noun fits, so the pronoun is clear."
            }
          ]
        },
        {
          "kind": "written",
          "id": "nouns-pronouns.p-st-stall-3",
          "question": "Find one proper noun in the passage and explain why it has a capital letter.",
          "modelAnswer": "A correct proper noun from the passage: Osei (Mr Osei).\nIt names one particular person, so it is a proper noun and needs a capital letter.",
          "marks": 2
        }
      ],
      "form": "structured"
    },
  ],
  // practice-bank:end
};
