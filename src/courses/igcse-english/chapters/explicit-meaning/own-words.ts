import type { Topic } from "../../schema";
import { ICE_ROAD, textOf } from "../../texts";

// 0500 Paper 1, Question 1(b)(i) and (b)(ii), 2 marks each (R1, R2): "Use your own words to explain what the text
// means by…". Specimen mark scheme: 2 marks for both strands, 1 for a partial explanation. Examiner reports: explain
// every part of the phrase; vague meanings (good, okay) and repeated words lose the mark. Notes, then a workshop.

export const ownWords: Topic = {
  id: "own-words",
  title: "Using your own words",
  summary: "Answering Question 1(b): explaining a short phrase from Text A in your own words, with a mark for each part of it; finding precise replacements that keep the meaning and its strength, and avoiding lifting and vague words.",
  minutes: 18,
  screens: [
    {
      type: "notes",
      sections: [
        {
          heading: "What Question 1(b) asks",
          text: "*Use your own words to explain what the text means by: (i) 'forest dweller' (ii) 'only faintly resembled'.*\nEach phrase is worth **2 marks: one for each part (\"strand\")**. Explain one word and repeat the other, and you get 1 mark at most. Copying the text's key words (**lifting**) earns nothing, because it doesn't show understanding.",
        },
        {
          heading: "The method",
          text: "1. **Split** the phrase into its parts: *forest* + *dweller*.\n2. Work out what each part means **here**, in this sentence.\n3. Find a **precise** word or phrase of your own for each: *wooded area* + *someone who lives there*.\n4. **Check**: no key word repeated, same meaning, same strength.",
        },
        {
          heading: "Precise, not vague",
          text: "- **Keep the strength.** *Furious* isn't *annoyed*; *devastated* isn't *a bit upset*.\n- **Avoid vague words.** *Good*, *nice*, *okay* rarely explain anything: *mutually convenient* isn't *good*; it's *suitable for both sides*.\n- **A phrase is fine.** *Meticulous* → *paying very careful attention to every detail*.\n- Small linking words (*the*, *of*) can stay; it's the key words that must change.",
        },
        {
          heading: "Abandoned for decades",
          tone: "example",
          text: "Text: *The village had been abandoned for decades, its houses crumbling quietly into the hillside.* Item: *Use your own words to explain 'abandoned for decades'.* [2]\n1. Parts: *abandoned* + *for decades*.\n2. *Abandoned* → left empty by the people who lived there. *For decades* → for many years.\nAnswer: **Nobody had lived there for many years.** (both strands: 2 marks)",
        },
        {
          heading: "Examiner tips",
          tone: "tip",
          text: "- Read your answer back without the text: it should make complete sense.\n- Straightforward synonyms for each word are what most full-mark answers use.\n- Make the meaning fit this context: *experience* in a travel article means the activity, not a memory.",
        },
        {
          heading: "Common mistakes",
          tone: "mistake",
          text: "- Explaining one word and repeating the other (*unusual types* → *types that are unusual*).\n- Vague replacements that don't fit the context.\n- Circular answers that reuse the question's words.",
        },
      ],
    },
    {
      type: "cheatsheet",
      definitions: [
        { term: "Lifting", meaning: "Copying the text's key words into an answer that asks for your own words." },
        { term: "Key words", meaning: "The words in a phrase that carry most of its meaning." },
      ],
      points: [
        "Change the key words; small linking words can stay.",
        "Keep the strength and tone: *furious* is not *annoyed*.",
        "A precise phrase beats a vague single word.",
        "Question 1(b): 2 marks per phrase, one for each part.",
      ],
      mistakes: ["Changing the easy word and lifting the hard one.", "Vague explanations such as *good* or *okay*.", "Guessing a feeling instead of explaining the words."],
      examTips: ["Read your answer back without the text: it should still make complete sense."],
    },
    {
      type: "part",
      title: "Workshop",
      intro: "Back to *The ice road*. Judge three own-words answers, then explain two phrases yourself.",
    },
    {
      type: "read",
      label: "Text A",
      title: "The ice road",
      intro: "Reread Text A if you need to. It stays one tap away at the top of the screen.",
      text: textOf(ICE_ROAD),
    },
    {
      type: "samples",
      id: "own-words.samples",
      prompt: "Item: *Use your own words to explain what the text means by 'fragile ground' (paragraph 6).* [2] Rate each answer.",
      scale: ["0 marks", "1 mark", "2 marks"],
      samples: [
        { name: "Answer A", text: "fragile land", level: 1, verdict: "*Ground* is explained (*land*), but *fragile* is lifted: one strand only." },
        { name: "Answer B", text: "land that is easily damaged", level: 2, verdict: "Both strands in own words: *easily damaged* and *land*." },
        { name: "Answer C", text: "the ground is bad", level: 0, verdict: "*Ground* is repeated and *bad* is too vague to show what *fragile* means." },
      ],
    },
    {
      type: "try",
      label: "(b)(i) · Own words",
      messages: ["Split the phrase, explain each part, then check nothing is lifted."],
      question: {
        kind: "written",
        id: "own-words.w-strange-beauty",
        question: "Use your own words to explain what the text means by 'strange beauty' (paragraph 4). [2]",
        modelAnswer: "strange: unusual, unlike anything familiar\nbeauty: loveliness, something very attractive to look at",
        source: "text",
        redraft: true,
      },
    },
    {
      type: "try",
      label: "(b)(ii) · Own words",
      question: {
        kind: "written",
        id: "own-words.w-demands-discipline",
        question: "Use your own words to explain what the text means by 'demands discipline' (paragraph 3). [2]",
        modelAnswer: "demands: requires, needs\ndiscipline: self-control, sticking strictly to the rules",
        source: "text",
      },
    },
    {
      type: "explain-it",
      id: "own-words.teach",
      prompt: "Teach it: how do you answer a question that says *using your own words*?",
      modelAnswer:
        "Find the key words in the phrase, the ones that carry its meaning, and work out what each means in this context. Replace each with a precise word or phrase of your own that keeps the same strength and tone, using a longer phrase if no single word fits. Don't repeat the text's key words, because lifting shows no understanding and earns no marks. Read your answer back to check it says the same thing as the original.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "sort",
          kind: "grid",
          id: "own-words.exam-sort",
          question: "Text: *The guide was evasive.* Is each answer in own words, or lifted?",
          columns: ["Own words", "Lifted"],
          rows: [
            { label: "He avoided giving clear answers", answer: [0] },
            { label: "He was evasive with them", answer: [1] },
            { label: "He kept dodging their questions", answer: [0] },
          ],
          explanation: "Any answer that keeps *evasive* is lifted.",
        },
        {
          format: "mcq",
          kind: "mcq",
          id: "own-words.exam-mcq",
          question: "Text: *The coach was exasperated.* Which own-words answer keeps the right strength?",
          options: [
            { text: "Extremely annoyed and frustrated", correct: true, feedback: "Yes. *Exasperated* is strong irritation." },
            { text: "Slightly bothered", feedback: "Too weak." },
            { text: "Exasperated and tired", feedback: "Lifted." },
            { text: "Happy", feedback: "The wrong meaning." },
          ],
        },
        {
          format: "short-answer",
          kind: "written",
          id: "own-words.exam-short",
          question: "Text: *The streets were deserted and eerily silent.* Using your own words, explain what the writer means. [2]",
          modelAnswer: "There was nobody at all in the streets.\nThe quiet was strange and unsettling.",
        },
      ],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "own-words.p-lift",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "What is *lifting*?",
      "options": [
        {
          "text": "Underlining key words in the question",
          "feedback": "That's good practice."
        },
        {
          "text": "Answering in full sentences",
          "feedback": "Not lifting."
        },
        {
          "text": "Copying the text's key words when the question asks for your own words",
          "correct": true,
          "feedback": "Yes. It shows no understanding, so it earns nothing."
        },
        {
          "text": "Quoting a short phrase as evidence",
          "feedback": "That's fine in most questions."
        }
      ]
    },
    {
      "id": "own-words.p-reluctant",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "Text: *He was reluctant to apologise.* Which own-words answer is most precise?",
      "options": [
        {
          "text": "He didn't want to say sorry and was slow to do it",
          "correct": true,
          "feedback": "Yes. Unwilling and hesitant."
        },
        {
          "text": "He was reluctant to say sorry",
          "feedback": "*Reluctant* is lifted."
        },
        {
          "text": "He refused to apologise",
          "feedback": "Too strong: *reluctant* doesn't mean he refused."
        },
        {
          "text": "He was angry",
          "feedback": "A guess, not the meaning."
        }
      ]
    },
    {
      "id": "own-words.p-strength",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "Text: *The audience was spellbound.* Which own-words answer keeps the right strength?",
      "options": [
        {
          "text": "They were completely absorbed, as if under a spell, unable to look away",
          "correct": true,
          "feedback": "Yes. Total, fascinated attention."
        },
        {
          "text": "They were spellbound and quiet",
          "feedback": "Lifted."
        },
        {
          "text": "They were scared",
          "feedback": "The wrong meaning."
        },
        {
          "text": "They were mildly interested",
          "feedback": "Far too weak."
        }
      ]
    },
    {
      "id": "own-words.p-tap-key",
      "kind": "tap",
      "marks": 2,
      "level": "average",
      "question": "Question: *Using your own words, explain what the writer means by the phrase.* Tap the two key words you would need to replace.",
      "text": "The villagers were [wary] of strangers and [seldom] spoke to them.",
      "explanation": "*Wary* (cautious) and *seldom* (rarely) carry the meaning.",
      "form": "tap"
    },
    {
      "id": "own-words.p-sort-lifted",
      "kind": "grid",
      "marks": 3,
      "level": "easy",
      "question": "Text: *The room was cramped.* Is each answer in own words, or lifted?",
      "columns": [
        "Own words",
        "Lifted"
      ],
      "rows": [
        {
          "label": "There was very little space in the room",
          "answer": [
            0
          ]
        },
        {
          "label": "The room was cramped and small",
          "answer": [
            1
          ]
        },
        {
          "label": "It was too small for everyone to move freely",
          "answer": [
            0
          ]
        }
      ],
      "explanation": "Keeping *cramped* is lifting.",
      "form": "table"
    },
    {
      "id": "own-words.p-short-deserted",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "Text: *The beach was deserted and utterly silent.* Using your own words, explain what the writer means. [2]",
      "modelAnswer": "There was nobody at all on the beach.\nThere was no sound whatsoever, complete quiet.",
      "form": "short"
    },
    {
      "id": "own-words.p-short-surged",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "Text: *The fans surged eagerly towards the stage.* Using your own words, explain what the writer means by *surged eagerly*. [2]",
      "modelAnswer": "They pushed forward together in a powerful mass.\nThey were excited and keen to get close.",
      "form": "short"
    },
    {
      "id": "own-words.p-short-meticulous",
      "kind": "written",
      "marks": 2,
      "level": "difficult",
      "question": "Text: *The restorer was meticulous, and the work progressed painstakingly slowly.* Using your own words, explain what the writer means by *meticulous* and *painstakingly*. [2]",
      "modelAnswer": "Meticulous means the restorer paid very careful attention to every small detail.\nPainstakingly means with great effort and care, taking a lot of time and trouble.",
      "form": "short"
    },
    {
      "id": "own-words.p-short-own-reasons",
      "kind": "written",
      "marks": 3,
      "level": "difficult",
      "question": "Text: *The scheme was abandoned: it was prohibitively expensive, the public were indifferent, and the engineers doubted it was feasible.* Using your own words, give three reasons the scheme was abandoned. [3]",
      "modelAnswer": "It cost far too much money to be possible.\nPeople were not interested in it either way.\nThe engineers were not sure it could actually be done.",
      "form": "short"
    },
    {
      "id": "own-words.p-st-workshop",
      "kind": "case",
      "marks": 6,
      "level": "average",
      "passage": "Read the extract.\nThe workshop was cluttered with half-finished projects. Mr Lim was a perfectionist: he would spend a week on a single drawer, and he was scornful of anything made in a hurry. Customers waited months, but few complained, because his furniture outlasted their houses.",
      "parts": [
        {
          "kind": "written",
          "id": "own-words.p-st-workshop-1",
          "question": "Using your own words, explain what *cluttered* means. [1]",
          "modelAnswer": "Untidily full of things, with little space left.",
          "marks": 1
        },
        {
          "kind": "written",
          "id": "own-words.p-st-workshop-2",
          "question": "Using your own words, explain what the writer means by *a perfectionist* and *scornful*. [2]",
          "modelAnswer": "He would not accept anything less than flawless work.\nHe looked down on, or despised, work done quickly.",
          "marks": 2
        },
        {
          "kind": "grid",
          "id": "own-words.p-st-workshop-3",
          "question": "Is each answer to *Why did customers rarely complain?* in own words, or lifted?",
          "columns": [
            "Own words",
            "Lifted"
          ],
          "rows": [
            {
              "label": "His furniture lasted longer than their homes",
              "answer": [
                0
              ]
            },
            {
              "label": "His furniture outlasted their houses",
              "answer": [
                1
              ]
            }
          ],
          "explanation": "Keeping *outlasted* is lifting.",
          "marks": 2
        },
        {
          "kind": "mcq",
          "id": "own-words.p-st-workshop-4",
          "question": "What does *outlasted their houses* suggest about his furniture?",
          "options": [
            {
              "text": "It was old-fashioned",
              "feedback": "Not stated."
            },
            {
              "text": "It was too big for houses",
              "feedback": "No."
            },
            {
              "text": "It was extremely well made and long-lasting",
              "correct": true,
              "feedback": "Yes."
            },
            {
              "text": "It was cheap",
              "feedback": "No."
            }
          ]
        }
      ],
      "form": "structured"
    },
  ],
  // practice-bank:end
};
