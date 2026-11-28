import type { Topic } from "../../schema";
import { KEEPERS, annotate, textOf } from "../../texts";

// 0500 Paper 1, Question 1 (R2): implicit meanings and attitudes. Notes, then a workshop (docs/english.md).

export const writersAttitudes: Topic = {
  id: "writers-attitudes",
  title: "Writers' attitudes",
  summary: "Identifying a writer's attitude to a subject: reading tone through word choice, telling the writer's view apart from views they report, using precise attitude words (sceptical, nostalgic, admiring), and noticing when an attitude changes or is mixed.",
  minutes: 18,
  screens: [
    {
      type: "notes",
      sections: [
        {
          heading: "What an attitude is",
          text: "An **attitude** is how the writer feels about, or judges, their subject. Writers rarely say *I disapprove*: you infer it from their **tone**, which comes from:\n- **word choice**: *harsher*, *mere*, *sensible*\n- **the details they choose** to include\n- **punctuation**: inverted commas around a word can show doubt (*the \"improvements\"*)\n- **comparisons** and **emphasis**, such as a short final sentence",
        },
        {
          heading: "Precise attitude words",
          text: "- Positive: *admiring, affectionate, nostalgic, enthusiastic, sympathetic*\n- Negative: *sceptical* (doubtful), *critical, scornful, sarcastic, resentful*\n- Mixed or neutral: *ambivalent* (mixed), *cautious, detached, regretful*\n*Positive* or *negative* alone is too vague to earn the mark.",
        },
        {
          heading: "Whose view is it?",
          text: "Writers report other people's opinions: *Supporters claim the dam will bring jobs.* Words like *claim*, *insist*, *allege* hint the writer may not agree. Don't take a reported view as the writer's own.\nAttitudes can also **shift** or be **mixed**: a writer can think a change was *sensible* and still regret what was lost.",
        },
        {
          heading: "The new tablets",
          tone: "example",
          text: "Text: *Of course, the new tablets will transform learning overnight, just as the interactive whiteboards did, which now serve as very expensive noticeboards.*\n- *Of course… overnight*: said mockingly, so it's sarcasm.\n- *very expensive noticeboards*: past technology failed.\nAnswer: **The writer is sceptical that the tablets will help, shown by the sarcastic \"Of course… overnight\" and the comparison with whiteboards that became \"very expensive noticeboards\".**",
        },
        {
          heading: "Examiner tips",
          tone: "tip",
          text: "- Attitude word + brief quotation is a strong 2-mark answer.\n- If the question covers the whole text, show any change or mix in the attitude.",
        },
        {
          heading: "Common mistakes",
          tone: "mistake",
          text: "- Saying only *positive* or *negative*.\n- Taking a quoted or reported opinion as the writer's own.\n- Describing the subject instead of the writer's view of it.",
        },
      ],
    },
    {
      type: "cheatsheet",
      definitions: [
        { term: "Attitude", meaning: "The writer's feeling about, or judgement of, the subject." },
        { term: "Tone", meaning: "The voice or mood of the writing, created by its words, details and punctuation." },
        { term: "Ambivalent", meaning: "Having mixed feelings." },
      ],
      points: [
        "Use precise attitude words: sceptical, nostalgic, admiring, scornful.",
        "Tone comes from word choice, punctuation, details and comparisons.",
        "Separate the writer's view from views they report (*claim*, *insist*, *allege*).",
        "Show any change in attitude across the text.",
      ],
      mistakes: ["Saying only *positive* or *negative*.", "Taking a quoted opinion as the writer's own."],
      examTips: ["Attitude word + brief quotation is a strong 2-mark answer."],
    },
    {
      type: "part",
      title: "Workshop",
      intro: "Back to *Keepers of the light*. Find where the writer's own attitude shows, judge three answers, then name it yourself.",
    },
    {
      type: "read",
      label: "Text A",
      title: "Keepers of the light",
      intro: "Reread Text A if you need to. It stays one tap away at the top of the screen.",
      text: textOf(KEEPERS),
    },
    {
      type: "highlight",
      id: "writers-attitudes.highlight",
      prompt: "Tap every sentence where the **writer's own attitude** shows. Leave out plain facts and description. The attitude has 4 different sides.",
      segments: annotate(
        KEEPERS,
        {
          3: { idea: 1, kind: "idea", note: "Side 1: realistic. The writer refuses to romanticise the keepers' lives." },
          4: { idea: 1, kind: "support", note: "More of side 1: *the reality was harsher*." },
          8: { idea: 2, kind: "idea", note: "Side 2: admiring. *Not mere caretakers* lifts the keepers up." },
          11: { idea: 2, kind: "support", note: "More of side 2: the keeper's modesty is clearly admired." },
          12: { idea: 3, kind: "idea", note: "Side 3: accepting. The writer agrees automation made sense." },
          13: { idea: 3, kind: "support", note: "More of side 3: the practical case for machines." },
          14: { idea: 4, kind: "idea", note: "Side 4: regretful. *Something was lost*." },
          16: { idea: 4, kind: "support", note: "More of side 4: the short, bleak last line shows sadness at the loss." },
        },
        "A fact or description: it tells you about the keepers, not the writer's view.",
      ),
      ideas: ["Realistic: refuses to romanticise", "Admiring of the keepers", "Accepts automation was sensible", "Regrets what was lost"],
    },
    {
      type: "samples",
      id: "writers-attitudes.samples",
      prompt: "Item: *What is the writer's attitude to the keepers? Support your answer.* [2] Rate each answer.",
      scale: ["0 marks", "1 mark", "2 marks"],
      samples: [
        { name: "Answer A", text: "The writer is positive about them.", level: 0, verdict: "Too vague, and no support." },
        { name: "Answer B", text: "The writer admires the keepers, saying they were \"not mere caretakers\" and describing a brave night-time rescue.", level: 2, verdict: "A precise attitude word with relevant support." },
        { name: "Answer C", text: "The keepers climbed 112 steps and rescued fishermen.", level: 0, verdict: "Facts about the keepers, with no attitude named." },
      ],
    },
    {
      type: "try",
      label: "Name the attitude",
      messages: ["Your turn: precise attitude words and short quotations."],
      question: {
        kind: "written",
        id: "writers-attitudes.w-automation",
        question: "What is the writer's attitude to the automation of the lighthouse? Support your answer. [3]",
        modelAnswer: "The writer accepts that automation was practical, calling it \"sensible\".\nThey regret what was lost, saying \"something was lost when the keepers left\".\nThe short last line \"Nobody is there to see it\" shows sadness at the empty lighthouse.",
        redraft: true,
      },
    },
    {
      type: "explain-it",
      id: "writers-attitudes.teach",
      prompt: "Teach it: how do you work out and describe a writer's attitude?",
      modelAnswer:
        "Look at the tone: the words with positive or negative connotations, punctuation such as inverted commas or exclamation marks, the details the writer chooses and what they compare things to. Check whether a view belongs to the writer or to people they report. Then name the attitude with a precise word, such as sceptical, nostalgic or admiring, support it with a brief quotation, and say if it changes through the text.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "sort",
          kind: "grid",
          id: "writers-attitudes.exam-sort",
          question: "Which attitude does each sentence show?",
          columns: ["Admiring", "Sceptical", "Nostalgic"],
          rows: [
            { label: "\"She rebuilt the clinic with remarkable patience and skill.\"", answer: [0] },
            { label: "\"The firm promises zero waste, though it has promised that before.\"", answer: [1] },
            { label: "\"Those summer evenings on the roof still feel like home.\"", answer: [2] },
          ],
          explanation: "Praise; doubt; fond memory.",
        },
        {
          format: "tap",
          kind: "tap",
          id: "writers-attitudes.exam-tap",
          question: "Tap the word that suggests the writer doubts the company's claim.",
          text: "The company [alleges] that its new phone battery lasts a full week.",
          explanation: "*Alleges* suggests a claim not yet proved.",
        },
        {
          format: "short-answer",
          kind: "written",
          id: "writers-attitudes.exam-short",
          question: "Text: *The festival, with its endless queues and sandwiches at three times the usual price, was apparently the highlight of the summer.* What is the writer's attitude to the festival? Support your answer. [2]",
          modelAnswer: "The writer is critical or sarcastic about the festival, not impressed by it.\nThis is shown by the negative details \"endless queues\" and \"three times the usual price\" and the mocking word \"apparently\".",
        },
      ],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "writers-attitudes.p-nostalgic",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "Text: *I still remember the smell of my grandmother's kitchen on festival mornings.* What is the writer's attitude to the past?",
      "options": [
        {
          "text": "Angry",
          "feedback": "Nothing angry here."
        },
        {
          "text": "Sceptical",
          "feedback": "Means doubtful."
        },
        {
          "text": "Nostalgic: fond memories",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "Indifferent",
          "feedback": "*Still remember* shows strong feeling."
        }
      ]
    },
    {
      "id": "writers-attitudes.p-reported",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "Text: *The company insists the factory is clean. Residents, who complain of headaches, disagree.* What is the writer's view most likely to be?",
      "options": [
        {
          "text": "Doubtful of the company's claim",
          "correct": true,
          "feedback": "Yes. *Insists* and the residents' complaints suggest doubt."
        },
        {
          "text": "That the factory is clean",
          "feedback": "That's the company's view."
        },
        {
          "text": "That the residents are lying",
          "feedback": "Nothing suggests this."
        },
        {
          "text": "No view at all",
          "feedback": "The details chosen suggest one."
        }
      ]
    },
    {
      "id": "writers-attitudes.p-ambivalent",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "Text: *The new stadium is a thrilling sight; it's also a reminder of the homes cleared to build it.* Which word best describes the writer's attitude?",
      "options": [
        {
          "text": "Scornful",
          "feedback": "Too negative: the writer is also thrilled."
        },
        {
          "text": "Enthusiastic",
          "feedback": "Only half of it."
        },
        {
          "text": "Detached",
          "feedback": "There's clear feeling."
        },
        {
          "text": "Ambivalent: mixed feelings",
          "correct": true,
          "feedback": "Yes. Excitement and regret together."
        }
      ]
    },
    {
      "id": "writers-attitudes.p-tap-doubt",
      "kind": "tap",
      "marks": 1,
      "level": "easy",
      "question": "Tap the word that shows the writer doubts the claim.",
      "text": "The advert [claims] the cream removes wrinkles in a week.",
      "explanation": "*Claims* signals the writer isn't convinced.",
      "form": "tap"
    },
    {
      "id": "writers-attitudes.p-tap-sarcasm",
      "kind": "tap",
      "marks": 1,
      "level": "difficult",
      "question": "Tap the word the writer uses sarcastically.",
      "text": "The [luxurious] hotel room had a broken window and a bed that sagged in the middle.",
      "explanation": "*Luxurious* is clearly untrue: sarcasm.",
      "form": "tap"
    },
    {
      "id": "writers-attitudes.p-sort-attitude",
      "kind": "grid",
      "marks": 3,
      "level": "average",
      "question": "Which attitude does each sentence show?",
      "columns": [
        "Admiring",
        "Sceptical",
        "Critical"
      ],
      "rows": [
        {
          "label": "\"Her patience with the patients was remarkable.\"",
          "answer": [
            0
          ]
        },
        {
          "label": "\"The firm says it will cut prices. We'll see.\"",
          "answer": [
            1
          ]
        },
        {
          "label": "\"The council's response was slow and careless.\"",
          "answer": [
            2
          ]
        }
      ],
      "explanation": "Praise; doubt; open criticism.",
      "form": "table"
    },
    {
      "id": "writers-attitudes.p-fix-word",
      "kind": "typed",
      "marks": 1,
      "level": "easy",
      "question": "Text: *The writer was critical of the plan.* Type a one-word synonym for *critical* in this sense that begins *dis-* and ends *-ing*.",
      "fields": [
        {
          "answers": [
            "disapproving"
          ],
          "format": "text"
        }
      ],
      "explanation": "*Disapproving* means critical.",
      "form": "fix"
    },
    {
      "id": "writers-attitudes.p-short-attitude",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "Text: *The new park, with its shaded benches and fountain, is the best thing to happen to our street in years.* What is the writer's attitude to the park? Support your answer. [2]",
      "modelAnswer": "The writer is enthusiastic and pleased about the park.\nThey call it \"the best thing to happen to our street in years\".",
      "form": "short"
    },
    {
      "id": "writers-attitudes.p-short-change",
      "kind": "written",
      "marks": 3,
      "level": "average",
      "question": "Text: *At first I thought the cooking class was pointless. By week three I was trying recipes at home, and by the end I couldn't imagine my Saturdays without it.* How does the writer's attitude change? Support your answer. [3]",
      "modelAnswer": "At first the writer was dismissive, thinking the class \"pointless\".\nThey became interested, \"trying recipes at home\" by week three.\nBy the end they loved it and \"couldn't imagine\" Saturdays without it.",
      "form": "short"
    },
    {
      "id": "writers-attitudes.p-short-tone",
      "kind": "written",
      "marks": 3,
      "level": "difficult",
      "question": "Text: *Another \"once-in-a-lifetime\" sale, the third this month, promised savings that would surely change our lives.* What is the writer's attitude to the sale? Explain how you can tell. [3]",
      "modelAnswer": "The writer is sceptical and mocking about the sale.\nThe inverted commas around \"once-in-a-lifetime\" and \"the third this month\" show it isn't special.\n\"surely change our lives\" is sarcastic, exaggerating the shop's promises.",
      "form": "short"
    },
    {
      "id": "writers-attitudes.p-st-review",
      "kind": "case",
      "marks": 4,
      "level": "easy",
      "passage": "Read the extract.\nThe new café promises \"the city's finest coffee\". After a twenty-minute wait, mine arrived lukewarm, in a chipped cup. The pastries, at least, were excellent: light, buttery and still warm.",
      "parts": [
        {
          "kind": "mcq",
          "id": "writers-attitudes.p-st-review-1",
          "question": "What is the writer's attitude to the coffee?",
          "options": [
            {
              "text": "Delighted",
              "feedback": "The details are negative."
            },
            {
              "text": "Neutral",
              "feedback": "There's a clear view."
            },
            {
              "text": "Nostalgic",
              "feedback": "No."
            },
            {
              "text": "Unimpressed",
              "correct": true,
              "feedback": "Yes. Lukewarm, chipped cup, long wait."
            }
          ]
        },
        {
          "kind": "tap",
          "id": "writers-attitudes.p-st-review-2",
          "question": "Tap the words the writer puts in inverted commas to show doubt.",
          "text": "The new café promises \"[the city's finest coffee]\".",
          "explanation": "Quoting the café's own boast shows the writer doubts it.",
          "marks": 1
        },
        {
          "kind": "written",
          "id": "writers-attitudes.p-st-review-3",
          "question": "How does the writer's attitude change in the last sentence? Support your answer. [2]",
          "modelAnswer": "It becomes positive, praising the pastries as \"excellent\".\nThe words \"light, buttery and still warm\" show real enjoyment.",
          "marks": 2
        }
      ],
      "form": "structured"
    },
    {
      "id": "writers-attitudes.p-st-city",
      "kind": "case",
      "marks": 6,
      "level": "difficult",
      "passage": "Read the extract.\nThey call it the city that never sleeps. Having spent a week there, I can confirm that its car horns certainly don't. Yet at dawn, on the empty river path, with the towers turning gold, I understood why people forgive it everything.",
      "parts": [
        {
          "kind": "written",
          "id": "writers-attitudes.p-st-city-1",
          "question": "What is the writer's attitude to the noise of the city? Support your answer. [2]",
          "modelAnswer": "The writer is irritated or wryly critical of the noise.\nThe joke that the car horns \"certainly don't\" sleep mocks the famous slogan.",
          "marks": 2
        },
        {
          "kind": "tap",
          "id": "writers-attitudes.p-st-city-2",
          "question": "Tap the phrase that shows the writer's attitude becoming admiring.",
          "text": "at dawn, on the empty river path, with [the towers turning gold], I understood",
          "explanation": "The golden towers show beauty and wonder.",
          "marks": 1
        },
        {
          "kind": "written",
          "id": "writers-attitudes.p-st-city-3",
          "question": "Explain what the writer means by *people forgive it everything*. [2]",
          "modelAnswer": "The city has faults, such as its noise, that annoy people.\nIts beauty is so great that people overlook those faults.",
          "marks": 2
        },
        {
          "kind": "mcq",
          "id": "writers-attitudes.p-st-city-4",
          "question": "Which word best sums up the writer's overall attitude?",
          "options": [
            {
              "text": "Fearful",
              "feedback": "No."
            },
            {
              "text": "Indifferent",
              "feedback": "Strong feelings both ways."
            },
            {
              "text": "Purely hostile",
              "feedback": "The ending is admiring."
            },
            {
              "text": "Ambivalent, leaning towards affection",
              "correct": true,
              "feedback": "Yes. Irritation, then admiration."
            }
          ]
        }
      ],
      "form": "structured"
    },
  ],
  // practice-bank:end
};
