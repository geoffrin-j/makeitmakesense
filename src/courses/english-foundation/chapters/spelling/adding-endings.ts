import type { Topic } from "../../schema";

export const addingEndings: Topic = {
  id: "adding-endings",
  title: "Adding endings",
  summary: "Hoping or hopping? Three rules that cover most endings: drop the e, double the consonant, change y to i, plus British spellings like travelled.",
  minutes: 14,
  screens: [
    {
      type: "hook",
      messages: ["Two messages: \"I'm hoping to see you\" and \"I'm hopping to see you\"."],
      question: {
        kind: "mcq",
        id: "adding-endings.hook",
        question: "What's the difference?",
        options: [
          { text: "The first wishes; the second jumps on one leg", correct: true, feedback: "Yes. Hope + ing = hoping; hop + ing = hopping. One letter changes the meaning." },
          { text: "No difference: both are fine spellings of the same word", feedback: "They're two different words from two different roots: hope and hop." },
          { text: "The second is the British spelling", feedback: "Both are British spellings, of different words." },
        ],
      },
      after: ["Three rules decide what happens when you add an ending. Learn them and you'll get words like this right without thinking."],
    },
    {
      type: "chat",
      messages: [
        "**Rule 1: drop the final e** before an ending that starts with a vowel (-ing, -ed, -er, -able, -ous): hope → hop**ing**, make → mak**ing**, love → lov**able**.",
        "Keep the e before an ending that starts with a consonant: hope**ful**, care**less**, excite**ment**. (One exception worth knowing: after c or g, keep the e before -able or -ous so the sound stays soft: notice**able**, courage**ous**.)",
      ],
    },
    {
      type: "chat",
      messages: [
        "**Rule 2: double the final consonant** when a short word ends in one vowel + one consonant and the ending starts with a vowel: hop → hop**ping**, run → run**ner**, stop → stop**ped**, big → big**gest**.",
        "Longer words double only if the last syllable is stressed: be**gin** → begin**ning**, for**get** → forgot**ten**. But **vis**it → visit**ed** (stress on the first syllable).",
        "In **British** spelling, a final l doubles even without the stress: travel → travel**led**, cancel → cancel**led**. American spelling uses one l (traveled). This course uses British spelling, as Cambridge papers do.",
      ],
    },
    {
      type: "predict",
      question: {
        kind: "mcq",
        id: "adding-endings.begin",
        question: "Begin + -ing = ?",
        options: [
          { text: "beginning", correct: true, feedback: "Yes. Be-GIN is stressed on the last syllable, which ends in one vowel + one consonant, so the n doubles." },
          { text: "begining", feedback: "The stress is on gin, so the final n doubles." },
          { text: "beginnig", feedback: "The ending is -ing, added in full." },
          { text: "beginnin", feedback: "The ending -ing keeps its g." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "**Rule 3: change y to i** when the word ends in consonant + y: cry → cr**ied**, happy → happ**ier**, beauty → beaut**iful**.",
        "Two exceptions: keep the y before **-ing** (cry**ing**, carry**ing**: \"criing\" would look odd), and keep it after a vowel (play**ed**, enjoy**ed**, stay**ing**).",
      ],
    },
    {
      type: "name-it",
      term: "Three rules for adding endings",
      statement: "1 Drop a final e before a vowel ending (hoping). 2 Double one final consonant after one short vowel before a vowel ending (hopping, beginning). 3 Change consonant + y to i, except before -ing (cried, crying).",
    },
    {
      type: "trap",
      messages: ["Which one is spelt correctly?"],
      question: {
        kind: "mcq",
        id: "adding-endings.visited",
        question: "Choose the correct past tense.",
        options: [
          { text: "visited", correct: true, feedback: "Yes. VIS-it is stressed on the first syllable, so the t doesn't double." },
          { text: "visitted", feedback: "Doubling only happens when the last syllable is stressed (be-GIN-ning). VIS-it isn't." },
          { text: "visted", feedback: "The ending is added to the whole word: visit + ed." },
          { text: "visitid", feedback: "The past-tense ending is -ed." },
        ],
      },
    },
    {
      type: "worked",
      problem: "Add the endings: hope + ed, hop + ed, carry + ed, play + ed, prefer + ed.",
      steps: [
        "Hope ends in e and -ed starts with a vowel: drop the e → hoped.",
        "Hop: one short vowel + one consonant: double it → hopped.",
        "Carry: consonant + y: change to i → carried.",
        "Play: vowel + y: keep the y → played.",
        "Prefer: stressed on the last syllable (pre-FER), one vowel + r: double it → preferred.",
      ],
      answer: "hoped, hopped, carried, played, preferred",
    },
    {
      type: "explain-it",
      id: "adding-endings.teach",
      prompt: "Teach it: explain why *running* has a double n but *raining* has one.",
      modelAnswer:
        "Run ends in one short vowel and one consonant (u + n), so when you add -ing, which starts with a vowel, the n doubles: running. Rain ends in two vowels and a consonant (a, i, n), so the rule doesn't apply and you just add -ing: raining.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "fix",
          kind: "typed",
          id: "adding-endings.exam-fix",
          question: "Correct the spelling mistakes: \"She was hopeing to win, but she stoped running.\"",
          fields: [{ answers: ["She was hoping to win, but she stopped running."], format: "sentence" }],
          explanation: "Hope drops its e before -ing (hoping); stop doubles its p before -ed (stopped).",
          marks: 2,
        },
        {
          format: "sort",
          kind: "grid",
          id: "adding-endings.exam-sort",
          question: "Which rule do you use to add the ending?",
          columns: ["Drop the e", "Double the consonant", "y changes to i", "Just add it"],
          rows: [
            { label: "make + ing", answer: [0] },
            { label: "swim + er", answer: [1] },
            { label: "busy + est", answer: [2] },
            { label: "enjoy + ed", answer: [3] },
          ],
          explanation: "making, swimmer, busiest, enjoyed (vowel + y keeps the y).",
        },
        {
          format: "mcq",
          kind: "mcq",
          id: "adding-endings.exam-crying",
          question: "Which is correct?",
          options: [
            { text: "crying", correct: true, feedback: "Yes. The y stays before -ing." },
            { text: "criing", feedback: "Y changes to i before most endings, but not -ing." },
            { text: "cryeing", feedback: "There's no e to add: just cry + ing." },
            { text: "crieing", feedback: "Keep cry whole and add -ing." },
          ],
        },
      ],
    },
    {
      type: "cheatsheet",
      definitions: [
        { term: "Vowel suffix", meaning: "An ending that starts with a vowel: -ing, -ed, -er, -est, -able, -ous." },
        { term: "Consonant suffix", meaning: "An ending that starts with a consonant: -ful, -less, -ment, -ly, -ness." },
      ],
      points: [
        "Drop a final e before a vowel suffix (hoping, lovable); keep it before a consonant suffix (hopeful). After c or g, keep it before -able/-ous (noticeable, courageous).",
        "Double one final consonant after one short vowel before a vowel suffix (hopping, biggest), and in longer words stressed on the last syllable (beginning, preferred).",
        "British spelling doubles a final l: travelled, cancelled.",
        "Consonant + y → i (cried, happier) except before -ing (crying); vowel + y stays (played).",
      ],
      mistakes: ["Don't double after an unstressed syllable: visited, not visitted.", "Don't change y before -ing: carrying."],
      examTips: ["Check the root first (hope or hop?), then apply the rule."],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "adding-endings.p-swimmer",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "swim + -er = ?",
      "options": [
        {
          "text": "swimmer",
          "correct": true,
          "feedback": "Yes. One short vowel + one consonant, and -er starts with a vowel: double the m."
        },
        {
          "text": "swimmor",
          "feedback": "The person who does it here takes -er."
        },
        {
          "text": "swimmerr",
          "feedback": "Only the m doubles; the ending stays -er."
        },
        {
          "text": "swimer",
          "feedback": "Swim ends in one short vowel + one consonant, so the m doubles."
        }
      ]
    },
    {
      "id": "adding-endings.p-cancelled",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "Which is the British spelling?",
      "options": [
        {
          "text": "cancelld",
          "feedback": "The ending is -ed in full."
        },
        {
          "text": "canceled",
          "feedback": "That's the American spelling. This course follows British spelling, as Cambridge papers do."
        },
        {
          "text": "cancelled",
          "correct": true,
          "feedback": "Yes. In British spelling a final l doubles before -ed: cancelled, travelled."
        },
        {
          "text": "cancellled",
          "feedback": "Only one extra l is added."
        }
      ]
    },
    {
      "id": "adding-endings.p-tap-verbs",
      "kind": "tap",
      "marks": 2,
      "level": "average",
      "question": "Tap the two wrongly spelt verbs.",
      "text": "He [planed] the trip, and [writting] the packing list took an hour.",
      "explanation": "Plan + ed doubles the n: planned (planed means smoothed wood). Write drops its e and doesn't double: writing.",
      "form": "tap"
    },
    {
      "id": "adding-endings.p-sort-endings",
      "kind": "grid",
      "marks": 5,
      "level": "average",
      "question": "Which rule do you use?",
      "columns": [
        "Drop the e",
        "Double the consonant",
        "y → i",
        "Just add it"
      ],
      "rows": [
        {
          "label": "shine + ing",
          "answer": [
            0
          ]
        },
        {
          "label": "plan + ed",
          "answer": [
            1
          ]
        },
        {
          "label": "carry + er",
          "answer": [
            2
          ]
        },
        {
          "label": "play + ing",
          "answer": [
            3
          ]
        },
        {
          "label": "slow + est",
          "answer": [
            3
          ]
        }
      ],
      "explanation": "shining, planned, carrier, playing, slowest (slow ends in two letters ow, so nothing doubles).",
      "form": "table"
    },
    {
      "id": "adding-endings.p-fix-making",
      "kind": "typed",
      "marks": 1,
      "level": "easy",
      "question": "Correct the spelling: \"We were makeing a cake.\"",
      "fields": [
        {
          "answers": [
            "We were making a cake."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "Make drops its e before -ing: making.",
      "form": "fix"
    },
    {
      "id": "adding-endings.p-fix-studied",
      "kind": "typed",
      "marks": 2,
      "level": "average",
      "question": "Correct the spellings: \"She studyed hard and felt happyer afterwards.\"",
      "fields": [
        {
          "answers": [
            "She studied hard and felt happier afterwards."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "Consonant + y changes to i: studied, happier.",
      "form": "fix"
    },
    {
      "id": "adding-endings.p-fix-beginning",
      "kind": "typed",
      "marks": 2,
      "level": "difficult",
      "question": "Correct the two spelling mistakes: \"We travelled to the begining of the trail and prefered the view from there.\"",
      "fields": [
        {
          "answers": [
            "We travelled to the beginning of the trail and preferred the view from there."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "Be-GIN and pre-FER are stressed on the last syllable, so the consonant doubles: beginning, preferred. Travelled is already correct British spelling.",
      "form": "fix"
    },
    {
      "id": "adding-endings.p-short-forgetting",
      "kind": "written",
      "marks": 3,
      "level": "difficult",
      "question": "Explain why *forgetting* doubles the t but *visiting* does not. [3]",
      "modelAnswer": "Both words end in one vowel + t, and -ing starts with a vowel.\nForget is stressed on its last syllable (for-GET), so the t doubles.\nVisit is stressed on its first syllable (VIS-it), so the t doesn't double.",
      "form": "short"
    },
    {
      "id": "adding-endings.p-st-museum",
      "kind": "case",
      "marks": 7,
      "level": "difficult",
      "passage": "Read the passage.\n\"Yesterday we visitted the museum. The guide was really helpfull and we definately learned alot about the city's past.\"",
      "parts": [
        {
          "kind": "tap",
          "id": "adding-endings.p-st-museum-1",
          "question": "Tap the four misspelt words.",
          "text": "Yesterday we [visitted] the museum. The guide was really [helpfull] and we [definately] learned [alot] about the city's past.",
          "explanation": "visited, helpful, definitely, a lot (always two words).",
          "marks": 4
        },
        {
          "kind": "typed",
          "id": "adding-endings.p-st-museum-2",
          "question": "Rewrite the second sentence correctly.",
          "fields": [
            {
              "answers": [
                "The guide was really helpful and we definitely learned a lot about the city's past.",
                "The guide was really helpful and we definitely learnt a lot about the city's past."
              ],
              "format": "sentence"
            }
          ],
          "explanation": "The guide was really helpful and we definitely learned (or learnt) a lot about the city's past.",
          "marks": 1
        },
        {
          "kind": "written",
          "id": "adding-endings.p-st-museum-3",
          "question": "Explain why *visited* has only one t.",
          "modelAnswer": "Visit is stressed on its first syllable (VIS-it).\nThe final consonant only doubles when the last syllable is stressed, so you just add -ed: visited.",
          "marks": 2
        }
      ],
      "form": "structured"
    },
  ],
  // practice-bank:end
};
