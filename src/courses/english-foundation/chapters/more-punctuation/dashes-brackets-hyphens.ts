import type { Topic } from "../../schema";

export const dashesBracketsHyphens: Topic = {
  id: "dashes-brackets-hyphens",
  title: "Dashes, brackets and hyphens",
  summary: "Brackets for quiet asides, dashes for dramatic ones, and hyphens that hold words together: a man-eating shark, twenty-one, re-cover, and why a dash isn't a hyphen.",
  minutes: 13,
  screens: [
    {
      type: "hook",
      messages: ["\"a man eating shark\" / \"a man-eating shark\""],
      question: {
        kind: "mcq",
        id: "dashes-brackets-hyphens.hook",
        question: "Which describes a dangerous animal?",
        options: [
          { text: "a man-eating shark", correct: true, feedback: "Yes. The hyphen joins man-eating into one describing word: a shark that eats people. Without it, a man is eating a shark." },
          { text: "a man eating shark", feedback: "Without the hyphen, this reads as a man who is eating shark." },
        ],
      },
    },
    {
      type: "name-it",
      term: "Parenthesis and hyphens",
      statement: "Brackets ( ), dashes – – or commas mark off extra information (parenthesis). A hyphen (-) is shorter and joins words or parts of words into one unit (well-known, twenty-one).",
    },
    {
      type: "chat",
      messages: [
        "Three ways to add extra information, from quietest to loudest:\n**Commas:** My uncle, a pilot, lives in Dubai.\n**Brackets:** My uncle (who I've only met twice) lives in Dubai.\n**Dashes:** My uncle – a pilot who survived a crash landing – lives in Dubai.",
        "Brackets feel like a whispered aside; dashes feel dramatic. Either way, the sentence must still work if you remove the extra part.",
        "A **single dash** can add a dramatic afterthought or pause at the end: \"There was only one person who could help – her.\"",
      ],
    },
    {
      type: "predict",
      question: {
        kind: "mcq",
        id: "dashes-brackets-hyphens.brackets",
        question: "Which is correct?",
        options: [
          { text: "The museum (open since 1950) is free on Sundays.", correct: true, feedback: "Yes. Remove the brackets and their contents: \"The museum is free on Sundays.\" Still works." },
          { text: "The museum (open since 1950 is free on Sundays.", feedback: "Brackets come in pairs." },
          { text: "The museum (open since) 1950 is free on Sundays.", feedback: "The whole aside goes inside the brackets." },
          { text: "(The museum) open since 1950 is free on Sundays.", feedback: "The main subject can't be the part in brackets." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "**Hyphens** join:\n**Compound adjectives before a noun:** a well-known writer, a five-year-old girl, a last-minute goal. (But after the noun, no hyphen: the writer is well known.)\n**Numbers** from twenty-one to ninety-nine, and fractions: two-thirds.\n**Some prefixes**, especially to avoid confusion: re-cover (put a new cover on) vs recover (get better), ex-captain, co-author.",
        "A **dash** ( – ) is longer than a hyphen ( - ) and usually has spaces either side. A dash separates; a hyphen joins.",
      ],
    },
    {
      type: "visual",
      visual: "punctuation-switch",
      caption: "Try the hyphen set: see how a hyphen changes the meaning.",
    },
    {
      type: "trap",
      messages: ["\"She is a well-known author.\" \"The author is well-known.\""],
      question: {
        kind: "mcq",
        id: "dashes-brackets-hyphens.after-noun",
        question: "Which hyphen follows the usual rule?",
        options: [
          { text: "The first: a compound adjective before the noun takes a hyphen", correct: true, feedback: "Yes. After the noun, well known usually has no hyphen: \"The author is well known.\"" },
          { text: "Both: well-known always has a hyphen", feedback: "Before the noun it's hyphenated; after a verb like is, it usually isn't." },
          { text: "Neither", feedback: "Before a noun (a well-known author), the hyphen helps the reader see it's one describing unit." },
        ],
      },
    },
    {
      type: "worked",
      problem: "Punctuate: \"My grandmother who is eighty one still runs a three mile route every morning.\" (Use dashes for the aside.)",
      steps: [
        "The aside: who is eighty-one. Mark it with a pair of dashes.",
        "Eighty-one is a number between 21 and 99: hyphen.",
        "Three-mile describes route, before the noun: hyphen.",
      ],
      answer: "My grandmother – who is eighty-one – still runs a three-mile route every morning.",
    },
    {
      type: "explain-it",
      id: "dashes-brackets-hyphens.teach",
      prompt: "Teach it: what's the difference between a hyphen and a dash? Give an example of each.",
      modelAnswer:
        "A hyphen is short and joins words or word parts into one unit, with no spaces: a well-known singer, twenty-two, re-cover. A dash is longer, usually with spaces, and separates: it marks off extra information or a dramatic pause, as in \"The winner – to everyone's surprise – was Ana.\"",
    },
    {
      type: "exam",
      questions: [
        {
          format: "fix",
          kind: "typed",
          id: "dashes-brackets-hyphens.exam-fix",
          question: "Add the hyphens: \"We saw a twenty five year old tree.\"",
          fields: [{ answers: ["We saw a twenty-five-year-old tree."], format: "sentence" }],
          explanation: "twenty-five (a number) and twenty-five-year-old (a compound adjective before the noun) are all joined: a twenty-five-year-old tree.",
          marks: 2,
        },
        {
          format: "mcq",
          kind: "mcq",
          id: "dashes-brackets-hyphens.exam-effect",
          question: "\"We waited for hours – and then the lights went out.\" What does the dash add?",
          options: [
            { text: "A dramatic pause before a surprising event", correct: true, feedback: "Yes. A single dash builds suspense before the twist." },
            { text: "A list", feedback: "Nothing is listed." },
            { text: "A hyphenated word", feedback: "A dash separates; it doesn't join words." },
            { text: "A question", feedback: "There's no question." },
          ],
        },
        {
          format: "tap",
          kind: "tap",
          id: "dashes-brackets-hyphens.exam-tap",
          question: "Tap the word that should be hyphenated with the word after it.",
          text: "He scored a [last] minute winner in a match that everyone will remember.",
          explanation: "last-minute describes winner, before the noun: a last-minute winner.",
        },
      ],
    },
    {
      type: "cheatsheet",
      definitions: [
        { term: "Parenthesis", meaning: "Extra information marked off by commas, brackets or dashes." },
        { term: "Hyphen", meaning: "A short mark joining words or parts into one unit (well-known, twenty-one)." },
        { term: "Dash", meaning: "A longer mark (with spaces) that separates: an aside, or a dramatic pause." },
      ],
      points: [
        "Commas (gentle), brackets (quiet aside), dashes (dramatic): all come in pairs around an aside.",
        "A single dash: a dramatic pause or afterthought at the end.",
        "Hyphenate compound adjectives before a noun (a well-known writer), numbers 21–99, and prefixes that would otherwise confuse (re-cover).",
      ],
      mistakes: ["Don't forget the second bracket or dash.", "Don't hyphenate a compound adjective after the noun (the writer is well known)."],
      examTips: ["A dash before a twist is a simple, effective technique in narrative writing: use it once, not every paragraph."],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "dashes-brackets-hyphens.p-hyphen-number",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "Which is correct?",
      "options": [
        {
          "text": "thirty-two",
          "correct": true,
          "feedback": "Yes. Numbers from twenty-one to ninety-nine take a hyphen."
        },
        {
          "text": "thirty two",
          "feedback": "It needs a hyphen."
        },
        {
          "text": "thirty – two",
          "feedback": "That's a dash with spaces; a number takes a hyphen."
        },
        {
          "text": "thirtytwo",
          "feedback": "Keep the parts separate with a hyphen."
        }
      ]
    },
    {
      "id": "dashes-brackets-hyphens.p-brackets",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "Which is correct?",
      "options": [
        {
          "text": "My cousin who lives (in Accra) is visiting (soon).",
          "feedback": "Too many brackets: only the extra information needs them."
        },
        {
          "text": "My cousin (who lives in Accra is visiting.",
          "feedback": "Brackets come in pairs."
        },
        {
          "text": "(My cousin) who lives in Accra is visiting.",
          "feedback": "The main subject can't be in brackets."
        },
        {
          "text": "My cousin (who lives in Accra) is visiting.",
          "correct": true,
          "feedback": "Yes. Remove the bracketed part and the sentence still works."
        }
      ]
    },
    {
      "id": "dashes-brackets-hyphens.p-well-known",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "Which follows the usual hyphen rule?",
      "options": [
        {
          "text": "She is a well known singer.",
          "feedback": "Before the noun, it needs a hyphen."
        },
        {
          "text": "She is a well-known singer.",
          "correct": true,
          "feedback": "Yes. A compound adjective before the noun takes a hyphen."
        },
        {
          "text": "The singer is well-known and well-loved.",
          "feedback": "After the verb, these are usually not hyphenated."
        },
        {
          "text": "She is a well – known singer.",
          "feedback": "That's a dash with spaces, not a hyphen."
        }
      ]
    },
    {
      "id": "dashes-brackets-hyphens.p-tap-hyphen",
      "kind": "tap",
      "marks": 1,
      "level": "easy",
      "question": "Tap the word that should be joined to the next with a hyphen.",
      "text": "We had a [five] minute break between lessons.",
      "explanation": "five-minute describes break, before the noun.",
      "form": "tap"
    },
    {
      "id": "dashes-brackets-hyphens.p-tap-bracket",
      "kind": "tap",
      "marks": 1,
      "level": "difficult",
      "question": "Tap the word after which the closing bracket is missing.",
      "text": "The stadium (which holds 60,000 [people] was full by noon.",
      "explanation": "The aside is \"which holds 60,000 people\", so the closing bracket goes after people.",
      "form": "tap"
    },
    {
      "id": "dashes-brackets-hyphens.p-sort-parenthesis",
      "kind": "grid",
      "marks": 3,
      "level": "average",
      "question": "Which sentence uses each mark for extra information?",
      "columns": [
        "Commas",
        "Brackets",
        "Dashes"
      ],
      "rows": [
        {
          "label": "My aunt, a nurse, works nights.",
          "answer": [
            0
          ]
        },
        {
          "label": "My aunt (a nurse) works nights.",
          "answer": [
            1
          ]
        },
        {
          "label": "My aunt – a nurse for thirty years – works nights.",
          "answer": [
            2
          ]
        }
      ],
      "explanation": "All three mark off parenthesis: commas (gentle), brackets (quiet aside), dashes (dramatic).",
      "form": "table"
    },
    {
      "id": "dashes-brackets-hyphens.p-fix-number",
      "kind": "typed",
      "marks": 2,
      "level": "easy",
      "question": "Add the hyphens: \"My grandad is ninety three and walks a two mile route.\"",
      "fields": [
        {
          "answers": [
            "My grandad is ninety-three and walks a two-mile route."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "ninety-three (number); two-mile (compound adjective before route).",
      "form": "fix"
    },
    {
      "id": "dashes-brackets-hyphens.p-fix-brackets",
      "kind": "typed",
      "marks": 1,
      "level": "average",
      "question": "Add the missing closing bracket: \"The bridge (built in 1890 is still in use.\"",
      "fields": [
        {
          "answers": [
            "The bridge (built in 1890) is still in use."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "Brackets come in pairs, around the whole aside.",
      "form": "fix"
    },
    {
      "id": "dashes-brackets-hyphens.p-fix-hyphens",
      "kind": "typed",
      "marks": 2,
      "level": "difficult",
      "question": "Add the hyphens: \"It was a last minute, once in a lifetime offer.\"",
      "fields": [
        {
          "answers": [
            "It was a last-minute, once-in-a-lifetime offer."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "Both compound adjectives come before offer, so they're hyphenated.",
      "form": "fix"
    },
    {
      "id": "dashes-brackets-hyphens.p-short-dash-hyphen",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "Explain the difference between a dash and a hyphen, with an example of each. [2]",
      "modelAnswer": "A hyphen is short and joins words into one unit, e.g. a well-known singer or twenty-one.\nA dash is longer and separates, marking off extra information or a dramatic pause, e.g. The winner – to everyone's surprise – was Ana.",
      "form": "short"
    },
    {
      "id": "dashes-brackets-hyphens.p-write-profile",
      "kind": "written",
      "marks": 4,
      "level": "average",
      "question": "Write 3–4 sentences about a place you know. Include one aside in brackets, one in dashes, and one hyphenated compound adjective before a noun. [4]",
      "modelAnswer": "Writes 3–4 sentences about a place.\nUses a correctly paired bracketed aside that can be removed.\nUses a correctly paired dashed aside (or a single dramatic dash).\nUses a hyphenated compound adjective correctly before a noun.",
      "form": "writing"
    },
    {
      "id": "dashes-brackets-hyphens.p-st-report",
      "kind": "case",
      "marks": 4,
      "level": "average",
      "passage": "Read the report.\n\"The new well known library (which opened in May attracts a hundred visitors a day. Its most popular area – the children's section – is always full.\"",
      "parts": [
        {
          "kind": "tap",
          "id": "dashes-brackets-hyphens.p-st-report-1",
          "question": "Tap the word that should be hyphenated with the next one.",
          "text": "The new [well] known library attracts a hundred visitors a day.",
          "explanation": "well-known describes library, before the noun.",
          "marks": 1
        },
        {
          "kind": "typed",
          "id": "dashes-brackets-hyphens.p-st-report-2",
          "question": "Rewrite \"(which opened in May attracts\" with the missing bracket.",
          "fields": [
            {
              "answers": [
                "(which opened in May) attracts"
              ],
              "format": "sentence"
            }
          ],
          "explanation": "Brackets come in pairs: (which opened in May) attracts.",
          "marks": 1
        },
        {
          "kind": "written",
          "id": "dashes-brackets-hyphens.p-st-report-3",
          "question": "Explain the effect of the dashes around \"the children's section\".",
          "modelAnswer": "The dashes mark off extra information, like brackets or commas.\nDashes are more dramatic, so they draw attention to the children's section and emphasise it.",
          "marks": 2
        }
      ],
      "form": "structured"
    },
  ],
  // practice-bank:end
};
