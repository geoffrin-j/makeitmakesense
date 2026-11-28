import type { Topic } from "../../schema";
import { POWER_CUT, textOf } from "../../texts";

// 0500 Paper 1 Question 3(a) and 3(b) (R1, R2), as in the 2027 specimen: (a)(i)–(ii) "Identify a word or phrase from
// the text which suggests the same idea as the words in bold" [1 each; cloze answers accepted]; (b)(i)–(iii) "Use your
// own words to explain what the writer means by each of the words in bold" [1 each]. Notes, then a workshop on Text C,
// "The power cut".

export const shortLanguageQuestions: Topic = {
  id: "short-language-questions",
  title: "Short-answer language questions",
  summary: "The five quick marks that open Question 3: finding a word or phrase that suggests the same idea as a paraphrase (3(a)), and explaining three words in your own words (3(b)). How to find the right phrase, how much to write, and how to explain a word in context. Practised on Text C, 'The power cut'.",
  minutes: 15,
  screens: [
    {
      type: "notes",
      sections: [
        {
          heading: "Question 3(a): find the phrase",
          text: "*Identify a word or phrase from the text which suggests the same idea as the words in bold.* Two items, **1 mark each**.\nEach item gives a sentence in plain words with some words in **bold**; you find the writer's word or phrase that suggests the same idea. The writer's version is often figurative, so you have to **read between the lines**: *Tomas was* **pleased by** *any disaster* → *regarded any disaster as a personal gift*.\n1. Find the part of the text the sentence is about (the items follow the order of the text).\n2. Look for the word or phrase that carries the **bold** idea, not the whole sentence.\n3. Copy it exactly. Repeating the question's words around it is fine (*Tomas regarded any disaster as a personal gift*).",
        },
        {
          heading: "Question 3(b): own words",
          text: "*Use your own words to explain what the writer means by each of the words in bold.* Three words from a short extract, **1 mark each**.\n1. Read the whole extract: the meaning must fit **this context**.\n2. Give a synonym or short phrase **of the same word class** (verb for verb).\n3. Don't use the word itself, or part of it.\n4. Test it: put your answer in place of the word. Does the sentence still mean the same?",
        },
        {
          heading: "Two answers",
          tone: "example",
          text: "3(a): *The shops* **closed early**. Text: *Shops pulled down their shutters at noon.* Answer: **pulled down their shutters**. Not *at noon*, which is when, not what.\n3(b): *buses* **crawled** *along melting roads*. Answer: **moved extremely slowly**. *Went* loses the slowness; *crawled slowly* reuses the word.",
        },
        {
          heading: "Examiner tips",
          tone: "tip",
          text: "- Spend about **5 minutes** on 3(a) and 3(b) together: they're worth 5 marks out of 20.\n- In 3(a), one phrase is enough. Several guesses can cancel each other out.\n- In 3(b), one precise word or a short phrase beats a long explanation.",
        },
        {
          heading: "Common mistakes",
          tone: "mistake",
          text: "- 3(a): copying a whole sentence, or a phrase from the wrong paragraph.\n- 3(b): reusing the word, or giving its most common meaning instead of its meaning here.\n- 3(b): changing the word class (*stifling* → *heat* instead of *airless and hot*).",
        },
      ],
    },
    {
      type: "cheatsheet",
      definitions: [{ term: "Cloze answer", meaning: "An answer that repeats the question's words around the phrase from the text: accepted in 3(a)." }],
      points: [
        "3(a) [2]: find the writer's word or phrase with the same idea as the bold words; copy just that, exactly.",
        "3(b) [3]: explain each bold word in your own words: same word class, fits the context, doesn't reuse the word.",
        "Test 3(b) answers by putting them in place of the word.",
        "About 5 minutes for both.",
      ],
      mistakes: ["Copying a whole sentence in 3(a).", "Reusing the word in 3(b)."],
      examTips: ["Items follow the order of the text: use that to find the right place."],
    },
    {
      type: "part",
      title: "Workshop",
      intro: "A new Text C. Two 3(a) items, three 3(b) words, and three students' answers to judge.",
    },
    {
      type: "read",
      label: "Text C",
      title: "The power cut",
      intro: "Read Text C once for the story: about three minutes. It stays one tap away at the top of the screen afterwards.",
      text: textOf(POWER_CUT),
    },
    {
      type: "try",
      label: "Question 3(a)(i)",
      messages: ["3(a)(i): *By the tenth day, the city's* **normal life had broken down**. Find the writer's phrase."],
      question: {
        kind: "tap",
        id: "short-language-questions.a1",
        question: "Tap the phrase in paragraph 1 that suggests the same idea as the bold words. [1]",
        text: "The heat had been building for nine days. By the tenth, the city had [stopped pretending to function]. Shops pulled down their shutters at noon, buses crawled along melting roads, and the river shrank back from its banks.",
        explanation: "*Stopped pretending to function* suggests the city had been barely coping, and now gave up even appearing to work.",
      },
    },
    {
      type: "try",
      label: "Question 3(a)(ii)",
      messages: ["3(a)(ii): *Mr Ferreira* **used his hands to show the shape and movement** *of the flood.*"],
      question: {
        kind: "tap",
        id: "short-language-questions.a2",
        question: "Tap the phrase in paragraph 4 that suggests the same idea as the bold words. [1]",
        text: "Old Mr Ferreira carried down a folding chair and began telling stories about the great flood of his childhood, [his hands sculpting the water in the air].",
        explanation: "*Sculpting* suggests he shaped the water with his hands as an artist shapes clay.",
      },
    },
    {
      type: "try",
      label: "Question 3(b)",
      question: {
        kind: "mcq",
        id: "short-language-questions.drifted",
        question: "Paragraph 4: *people* **drifted** *out of the stifling building*. What does *drifted* mean here?",
        options: [
          { text: "Moved slowly and aimlessly, without hurrying", correct: true, feedback: "Yes. Same word class (a verb), and it fits: no one was in a rush." },
          { text: "Floated on water", feedback: "Its usual meaning, but there's no water here." },
          { text: "Ran", feedback: "The opposite of the slow pace." },
          { text: "Drifting", feedback: "Reuses the word." },
        ],
      },
    },
    {
      type: "samples",
      id: "short-language-questions.samples",
      prompt: "Question 3(b): *Use your own words to explain what the writer means by* '**triumphant**' *(paragraph 3: 'returned flushed and triumphant').* [1] Rate each answer.",
      scale: ["Weak", "Middle", "Strong"],
      samples: [
        { name: "Answer A", text: "He was triumphant.", level: 0, verdict: "Reuses the word: no mark." },
        { name: "Answer B", text: "happy", level: 1, verdict: "Close, but it loses the sense of victory. Probably not enough for the mark." },
        { name: "Answer C", text: "proud and delighted, as if he had won something", level: 2, verdict: "Own words, the same kind of word, and the sense of victory." },
      ],
    },
    {
      type: "try",
      label: "Your turn: Question 3(b)",
      messages: ["Three words, one mark each. Same word class, fits the context, no reusing the word."],
      question: {
        kind: "written",
        id: "short-language-questions.b",
        question: "Use your own words to explain what the writer means by each of the words in bold:\n'As evening came, people drifted out of the **stifling** building and onto the street. … The power returned just before midnight with a click and a hum. Lights blinked on in a hundred windows, and a **ragged** cheer went up from the street. But nobody **hurried** inside.'\n(i) stifling (ii) ragged (iii) hurried [3]",
        modelAnswer:
          "(i) stifling: so hot and airless it was hard to breathe.\n(ii) ragged: uneven and disorganised, not all together.\n(iii) hurried: rushed, went quickly.",
        redraft: true,
      },
    },
    {
      type: "explain-it",
      id: "short-language-questions.teach",
      prompt: "Teach it: how do you answer Questions 3(a) and 3(b)?",
      modelAnswer:
        "For 3(a), find the part of the text the sentence refers to, since the items follow the text's order, and look for the writer's word or phrase that suggests the same idea as the bold words, often figuratively. Copy just that word or phrase exactly. For 3(b), read the whole extract, then explain each word in your own words with a synonym or short phrase of the same word class that fits the context, never reusing the word. Test it by putting your answer in its place.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "tap",
          kind: "tap",
          id: "short-language-questions.exam-tap",
          question: "3(a) style: *The neighbours* **were silent with shock**. Tap the phrase that suggests the same idea.",
          text: "When the news came, the neighbours [stood frozen and wordless] in the doorway.",
          explanation: "*Frozen and wordless* suggests they were too shocked to move or speak.",
        },
        {
          format: "mcq",
          kind: "mcq",
          id: "short-language-questions.exam-mcq",
          question: "3(b) style: *The crowd* **dispersed** *after the speech.* What does *dispersed* mean?",
          options: [
            { text: "Broke up and went in different directions", correct: true, feedback: "Yes." },
            { text: "Cheered loudly", feedback: "Not the meaning of *dispersed*." },
            { text: "Grew larger", feedback: "The opposite." },
            { text: "Dispersal", feedback: "Reuses the word and changes the class." },
          ],
        },
      ],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "short-language-questions.p-full-q3-kite",
      "kind": "case",
      "marks": 20,
      "level": "easy",
      "passage": "Read Text C, *The kite*, from a short story, and answer Question 3.\n\n(1) Every January, on the day of the kite festival, the rooftops of the old city filled with people, and the sky above them filled with colour. Arjun had watched from his grandfather's roof since he was four. This year, for the first time, he was allowed to fly a kite of his own.\n\n(2) It was a small kite, diamond-shaped, the colour of a ripe mango, and he had made it himself from tissue paper and split bamboo. His grandfather had shown him how to balance the frame and how to tie the string so that the kite would sit steady in the wind. \"A kite wants to fly,\" his grandfather said. \"Your job is only to let it.\"\n\n(3) At first it would not let him do anything. It dipped, spun and dived at the water tanks like a bird that had lost its mind. Twice it crashed onto the neighbour's washing line. Arjun's face burned. On the next roof, a boy of about his age was flying a huge black kite with a tail like a comet, and he laughed every time the little orange kite fell.\n\n(4) Then the wind changed. It came steady and strong off the river, and the orange kite, as if it had suddenly remembered what it was for, leapt into the air and climbed. Arjun let out the string, metre after metre, until the kite was a bright speck among a hundred others, tugging at his fingers like a living thing.\n\n(5) The black kite drifted towards it. Arjun knew what that meant: at the festival, kites fight, their strings crossing and sawing until one is cut free. His hands were shaking. He remembered his grandfather's words, and instead of pulling, he let the string run.\n\n(6) There was a sudden slackness, and the black kite, cut loose, floated away over the river like a sheet of burnt paper. On the next roof the boy stared at his empty hands. Behind Arjun, his grandfather said nothing at all, but Arjun could feel him smiling.",
      "parts": [
        {
          "kind": "written",
          "id": "short-language-questions.p-full-q3-kite-1",
          "question": "Identify a word or phrase from the text which suggests the same idea as the words in bold:\nArjun **was embarrassed** when his kite kept falling. [1]",
          "modelAnswer": "Arjun's face burned (paragraph 3)",
          "marks": 1
        },
        {
          "kind": "written",
          "id": "short-language-questions.p-full-q3-kite-2",
          "question": "Identify a word or phrase from the text which suggests the same idea as the words in bold:\nThe kite **pulled hard** on the string. [1]",
          "modelAnswer": "tugging at his fingers (paragraph 4)",
          "marks": 1
        },
        {
          "kind": "written",
          "id": "short-language-questions.p-full-q3-kite-3",
          "question": "Use your own words to explain what the writer means by the word in bold:\n'It came **steady** and strong off the river' [1]",
          "modelAnswer": "steady: constant and even, not gusting",
          "marks": 1
        },
        {
          "kind": "written",
          "id": "short-language-questions.p-full-q3-kite-4",
          "question": "Use your own words to explain what the writer means by the word in bold:\n'until the kite was a bright **speck** among a hundred others' [1]",
          "modelAnswer": "speck: a tiny dot",
          "marks": 1
        },
        {
          "kind": "written",
          "id": "short-language-questions.p-full-q3-kite-5",
          "question": "Use your own words to explain what the writer means by the word in bold:\n'The black kite **drifted** towards it.' [1]",
          "modelAnswer": "drifted: moved slowly, carried along by the air",
          "marks": 1
        },
        {
          "kind": "written",
          "id": "short-language-questions.p-full-q3-kite-6",
          "question": "Use one example from the text below to explain how the writer uses language to suggest Arjun's victory.\nUse your own words in your explanation.\n'There was a sudden slackness, and the black kite, cut loose, floated away over the river like a sheet of burnt paper. On the next roof the boy stared at his empty hands. Behind Arjun, his grandfather said nothing at all, but Arjun could feel him smiling.' [5]",
          "modelAnswer": "Example: floated away over the river like a sheet of burnt paper.\nIt means the cut black kite drifts off helplessly over the river.\nThe simile makes the once-impressive kite seem light, flimsy and ruined, like ash.\nBurnt matches its black colour and suggests it has been destroyed, defeated in the fight.\nThe contrast with the huge kite that laughed at Arjun earlier makes his quiet victory feel complete and satisfying.",
          "marks": 5
        },
        {
          "kind": "written",
          "id": "short-language-questions.p-full-q3-kite-7",
          "question": "Choose three powerful words or phrases from the extract below to analyse how the writer uses language to describe the kite's flight.\n'At first it would not let him do anything. It dipped, spun and dived at the water tanks like a bird that had lost its mind. Twice it crashed onto the neighbour's washing line. … Then the wind changed. It came steady and strong off the river, and the orange kite, as if it had suddenly remembered what it was for, leapt into the air and climbed. Arjun let out the string, metre after metre, until the kite was a bright speck among a hundred others, tugging at his fingers like a living thing.'\nWrite about 200 to 250 words. Up to 10 marks are available for the content of your answer. [10]",
          "modelAnswer": "Overview: the kite changes from wild and out of control to free and alive, and it seems to have a mind of its own throughout.\nwould not let him do anything: personifies the kite as stubborn and disobedient, as if it is the one in charge.\ndipped, spun and dived: a list of quick verbs that makes the movement jerky and chaotic, matching Arjun's frustration.\nlike a bird that had lost its mind: the simile suggests panic and madness, comic but humiliating for Arjun.\nas if it had suddenly remembered what it was for: personification; the kite seems to wake up and find its purpose, echoing the grandfather's words.\nleapt into the air and climbed: energetic verbs of joy and confidence, a complete contrast to dived and crashed.\nmetre after metre: the repetition stretches out the moment, showing how high and far the kite goes.\na bright speck among a hundred others: the kite is tiny but still bright, part of the festival sky.\ntugging at his fingers like a living thing: the simile makes the kite feel alive and eager, connected to Arjun through the string.\nConclusion: the change in the kite mirrors Arjun's change from embarrassment to confidence.",
          "marks": 10,
          "wordLimit": 250
        }
      ],
      "form": "full",
      "labels": [
        "(a)(i)",
        "(a)(ii)",
        "(b)(i)",
        "(b)(ii)",
        "(b)(iii)",
        "(c)",
        "(d)"
      ]
    },
    {
      "id": "short-language-questions.p-full-q3-last-bus",
      "kind": "case",
      "marks": 20,
      "level": "difficult",
      "passage": "Read Text C, *The last bus*, from a travel memoir, and answer Question 3.\n\n(1) The bus to the mountain villages left at dawn, or whenever the driver had finished his tea. It was a battered blue machine, older than I was, with a cracked windscreen held together by tape and faith, and a horn that played the first four notes of a film song. Inside, every seat was taken twice over: by passengers, by sacks of onions, and by a goat that regarded me with deep suspicion.\n\n(2) For the first hour the road behaved itself, winding gently between terraced fields where women in bright shawls were already at work. Then it began to climb. The bends tightened into hairpins, the tarmac crumbled into gravel, and on my side of the bus the edge of the road simply stopped, giving way to a drop so vast and blue with distance that I could not see the bottom. I fixed my eyes on the back of the seat in front and counted my breaths.\n\n(3) The driver, by contrast, seemed to be enjoying himself enormously. He took each bend with one hand, using the other to wave at shepherds, adjust the radio or gesture during a long argument with the conductor about cricket. At the sharpest corners he sounded his musical horn, a cheerful warning to anything coming the other way, and the passengers, without looking up, swayed together like a field of grass in the wind.\n\n(4) Halfway up, the engine began to wheeze. Steam crept from under the bonnet, and the bus slowed to a crawl and then, with a long, defeated sigh, to a stop. Nobody seemed surprised. The men climbed down, lit cigarettes and offered advice; the goat was lifted out and tied to a rock; an old woman unpacked a tin of sweets and passed it round as if we had stopped for a picnic.\n\n(5) Forty minutes later, after some energetic work with a spanner and a bottle of river water, the engine coughed back to life. The passengers cheered. The driver bowed. And as we ground on towards the pass, through air so thin and bright it seemed to ring, I realised that I had stopped looking at the drop. I was looking at the mountains.",
      "parts": [
        {
          "kind": "written",
          "id": "short-language-questions.p-full-q3-last-bus-1",
          "question": "Identify a word or phrase from the text which suggests the same idea as the words in bold:\nThe windscreen **was only just holding together**. [1]",
          "modelAnswer": "held together by tape and faith (paragraph 1)",
          "marks": 1
        },
        {
          "kind": "written",
          "id": "short-language-questions.p-full-q3-last-bus-2",
          "question": "Identify a word or phrase from the text which suggests the same idea as the words in bold:\nThe passengers **treated the breakdown like a pleasant outing**. [1]",
          "modelAnswer": "as if we had stopped for a picnic (paragraph 4)",
          "marks": 1
        },
        {
          "kind": "written",
          "id": "short-language-questions.p-full-q3-last-bus-3",
          "question": "Use your own words to explain what the writer means by the word in bold:\n'The driver, by contrast, seemed to be enjoying himself **enormously**.' [1]",
          "modelAnswer": "enormously: very much, hugely",
          "marks": 1
        },
        {
          "kind": "written",
          "id": "short-language-questions.p-full-q3-last-bus-4",
          "question": "Use your own words to explain what the writer means by the word in bold:\n'using the other to wave at shepherds, adjust the radio or **gesture** during a long argument' [1]",
          "modelAnswer": "gesture: move his hand to express what he means",
          "marks": 1
        },
        {
          "kind": "written",
          "id": "short-language-questions.p-full-q3-last-bus-5",
          "question": "Use your own words to explain what the writer means by the word in bold:\n'the passengers, without looking up, **swayed** together' [1]",
          "modelAnswer": "swayed: moved slowly from side to side",
          "marks": 1
        },
        {
          "kind": "written",
          "id": "short-language-questions.p-full-q3-last-bus-6",
          "question": "Use one example from the text below to explain how the writer uses language to suggest the bus breaking down.\nUse your own words in your explanation.\n'Halfway up, the engine began to wheeze. Steam crept from under the bonnet, and the bus slowed to a crawl and then, with a long, defeated sigh, to a stop. Nobody seemed surprised.' [5]",
          "modelAnswer": "Example: with a long, defeated sigh.\nIt means the engine makes a final, drawn-out noise as it stops.\nThe bus is personified as an exhausted person or animal giving up after a struggle.\nDefeated suggests the mountain has beaten it, and long makes the sound weary and slow.\nIt makes the breakdown seem sad but almost comic, especially as nobody is surprised, suggesting it happens often.",
          "marks": 5
        },
        {
          "kind": "written",
          "id": "short-language-questions.p-full-q3-last-bus-7",
          "question": "Choose three powerful words or phrases from the extract below to analyse how the writer uses language to describe the journey up the mountain and the writer's feelings.\n'For the first hour the road behaved itself, winding gently between terraced fields where women in bright shawls were already at work. Then it began to climb. The bends tightened into hairpins, the tarmac crumbled into gravel, and on my side of the bus the edge of the road simply stopped, giving way to a drop so vast and blue with distance that I could not see the bottom. I fixed my eyes on the back of the seat in front and counted my breaths.'\nWrite about 200 to 250 words. Up to 10 marks are available for the content of your answer. [10]",
          "modelAnswer": "Overview: the extract moves from a gentle, safe road to frightening danger, and the writer's fear grows with it.\nthe road behaved itself: personifies the road as a well-behaved child, hinting that it is about to misbehave.\nwinding gently: soft, slow words that create a calm, peaceful start, in contrast to what follows.\nThen it began to climb: a short sentence marks the turning point, and the tension rises with the road.\ntightened into hairpins: the bends close in like something squeezing; hairpins suggests impossibly sharp turns.\ncrumbled into gravel: the road is falling apart, so the writer's sense of safety crumbles too.\nsimply stopped: plain, abrupt words for a terrifying fact; the calm phrasing makes the drop more shocking.\nso vast and blue with distance that I could not see the bottom: the drop is so deep it turns blue, suggesting a huge, endless fall.\nfixed my eyes… counted my breaths: the writer copes by controlling small things, showing fear close to panic.\nConclusion: the growing list of dangers, against the writer's frozen stillness, makes the reader share the fear, preparing for the change at the end.",
          "marks": 10,
          "wordLimit": 250
        }
      ],
      "form": "full",
      "labels": [
        "(a)(i)",
        "(a)(ii)",
        "(b)(i)",
        "(b)(ii)",
        "(b)(iii)",
        "(c)",
        "(d)"
      ]
    },
    {
      "id": "short-language-questions.p-marks-3b",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "How many marks is Question 3(b) worth?",
      "options": [
        {
          "text": "3: one for each word explained",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "5",
          "feedback": "That's 3(c)."
        },
        {
          "text": "1",
          "feedback": "One per word, three words."
        },
        {
          "text": "10",
          "feedback": "That's 3(d)."
        }
      ]
    },
    {
      "id": "short-language-questions.p-find-phrase",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "3(a): The guard **was not at all welcoming**. Text: *The guard eyed us like unwanted insects and jerked his head towards the door.* Which phrase suggests the same idea?",
      "options": [
        {
          "text": "eyed us like unwanted insects",
          "correct": true,
          "feedback": "Yes. It suggests contempt, the opposite of a welcome."
        },
        {
          "text": "towards the door",
          "feedback": "Only a direction."
        },
        {
          "text": "the guard",
          "feedback": "Names him; no idea of welcome."
        },
        {
          "text": "jerked his head",
          "feedback": "Unfriendly, but it's an instruction to leave; the insect image carries the idea of being unwelcome."
        }
      ]
    },
    {
      "id": "short-language-questions.p-best-3b",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "3(b): The speech was met with **derision**. Which answer would get the mark?",
      "options": [
        {
          "text": "people listened carefully",
          "feedback": "Wrong meaning."
        },
        {
          "text": "derisive laughter",
          "feedback": "Reuses part of the word."
        },
        {
          "text": "mocked",
          "feedback": "Right idea, but a verb: *met with mocked* doesn't work. Keep the word class."
        },
        {
          "text": "mockery and scorn",
          "correct": true,
          "feedback": "Yes. Own words, same word class (a noun), right meaning."
        }
      ]
    },
    {
      "id": "short-language-questions.p-tap-3a-easy",
      "kind": "tap",
      "marks": 1,
      "level": "easy",
      "question": "3(a): The children **were very excited**. Tap the phrase that suggests the same idea.",
      "text": "On the morning of the trip, the children were [fizzing like shaken lemonade].",
      "explanation": "*Fizzing like shaken lemonade* suggests excitement bubbling over.",
      "form": "tap"
    },
    {
      "id": "short-language-questions.p-tap-3a-hard",
      "kind": "tap",
      "marks": 1,
      "level": "difficult",
      "question": "3(a): The manager **wanted to be in control of everything**. Tap the phrase that suggests the same idea.",
      "text": "Mrs Shah ran the hotel like a ship's captain, [her hand on every rope], her eye on every guest.",
      "explanation": "*Her hand on every rope* suggests she personally controls every part of the hotel, as a captain controls a ship.",
      "form": "tap"
    },
    {
      "id": "short-language-questions.p-sort-3b",
      "kind": "grid",
      "marks": 4,
      "level": "easy",
      "question": "3(b): explain *hesitated* in *She hesitated at the door*. Would each answer get the mark?",
      "columns": [
        "Mark",
        "No mark"
      ],
      "rows": [
        {
          "label": "paused, unsure",
          "answer": [
            0
          ]
        },
        {
          "label": "hesitation",
          "answer": [
            1
          ]
        },
        {
          "label": "hurried through",
          "answer": [
            1
          ]
        },
        {
          "label": "stopped for a moment, uncertain",
          "answer": [
            0
          ]
        }
      ],
      "explanation": "Own words with the right meaning get the mark; reusing the word or the wrong meaning doesn't.",
      "form": "table"
    },
    {
      "id": "short-language-questions.p-sort-3a",
      "kind": "grid",
      "marks": 4,
      "level": "difficult",
      "question": "3(a): The old man **refused to give up**. Which phrases from a story suggest the same idea?",
      "columns": [
        "Suggests it",
        "Doesn't"
      ],
      "rows": [
        {
          "label": "he clung on like a limpet to a rock",
          "answer": [
            0
          ]
        },
        {
          "label": "he sat by the window",
          "answer": [
            1
          ]
        },
        {
          "label": "he would not be beaten",
          "answer": [
            0
          ]
        },
        {
          "label": "he was eighty-four years old",
          "answer": [
            1
          ]
        }
      ],
      "explanation": "*Clung on like a limpet* and *would not be beaten* both suggest stubborn determination.",
      "form": "table"
    },
    {
      "id": "short-language-questions.p-fix-enormous",
      "kind": "typed",
      "marks": 1,
      "level": "easy",
      "question": "3(b) style. Type one word meaning the same as *enormous* in: *An enormous wave rose behind the boat.*",
      "fields": [
        {
          "answers": [
            "huge",
            "gigantic",
            "vast",
            "immense",
            "massive",
            "colossal",
            "giant",
            "mountainous",
            "tremendous"
          ],
          "format": "text"
        }
      ],
      "explanation": "e.g. *huge* or *immense*.",
      "form": "fix"
    },
    {
      "id": "short-language-questions.p-fix-petrified",
      "kind": "typed",
      "marks": 1,
      "level": "average",
      "question": "3(a) style. Type the word from the sentence that suggests the same idea as *extremely frightened*: *Alone in the forest, she was petrified by every sound.*",
      "fields": [
        {
          "answers": [
            "petrified"
          ],
          "format": "text"
        }
      ],
      "explanation": "*Petrified* means so frightened you can't move, as if turned to stone.",
      "form": "fix"
    },
    {
      "id": "short-language-questions.p-fix-surged",
      "kind": "typed",
      "marks": 1,
      "level": "difficult",
      "question": "3(a) style. Type the word that suggests the crowd *moved forward suddenly and powerfully*: *When the gates opened, the crowd surged towards the stage.*",
      "fields": [
        {
          "answers": [
            "surged"
          ],
          "format": "text"
        }
      ],
      "explanation": "*Surged* suggests a sudden, powerful rush, like a wave.",
      "form": "fix"
    },
    {
      "id": "short-language-questions.p-short-3b-easy",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "3(b): Use your own words to explain what the writer means by the words in bold: 'The **weary** travellers finally reached the **remote** village.' (i) weary (ii) remote [2]",
      "modelAnswer": "(i) weary: very tired, exhausted.\n(ii) remote: far away from other places, isolated.",
      "form": "short"
    },
    {
      "id": "short-language-questions.p-short-3a3b",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "Text: *The hall was packed. Latecomers squeezed into gaps along the walls, and the air grew stale with the breath of three hundred people.*\n(a) Identify a phrase that suggests the same idea as: the hall **had no space left**. (b) Use your own words to explain *stale*. [2]",
      "modelAnswer": "(a) The hall was packed, or squeezed into gaps.\n(b) stale: no longer fresh, stuffy and unpleasant.",
      "form": "short"
    },
    {
      "id": "short-language-questions.p-short-3b-hard",
      "kind": "written",
      "marks": 3,
      "level": "difficult",
      "question": "3(b): Use your own words to explain what the writer means by the words in bold: 'The **meagre** meal did little to **revive** the climbers, who sat in **sullen** silence.' (i) meagre (ii) revive (iii) sullen [3]",
      "modelAnswer": "(i) meagre: small and not enough.\n(ii) revive: restore their strength or energy.\n(iii) sullen: bad-tempered and gloomy, refusing to talk.",
      "form": "short"
    },
    {
      "id": "short-language-questions.p-st-snow",
      "kind": "case",
      "marks": 4,
      "level": "easy",
      "passage": "Read the extract from Text C.\nOvernight, snow had smothered the village. Cars became soft white humps, the church spire wore a pointed cap, and the only sound was the crunch of our boots.",
      "parts": [
        {
          "kind": "tap",
          "id": "short-language-questions.p-st-snow-1",
          "question": "3(a): The snow **covered the village completely**. Tap the word that suggests the same idea.",
          "text": "Overnight, snow had [smothered] the village.",
          "explanation": "*Smothered* suggests covered so thickly it is suffocated.",
          "marks": 1
        },
        {
          "kind": "mcq",
          "id": "short-language-questions.p-st-snow-2",
          "question": "3(b): What does *humps* mean here?",
          "options": [
            {
              "text": "animals",
              "feedback": "The cars only look like shapes."
            },
            {
              "text": "holes",
              "feedback": "The opposite."
            },
            {
              "text": "hills",
              "feedback": "Too large."
            },
            {
              "text": "rounded mounds or lumps",
              "correct": true,
              "feedback": "Yes."
            }
          ]
        },
        {
          "kind": "written",
          "id": "short-language-questions.p-st-snow-3",
          "question": "3(c): Explain how *the church spire wore a pointed cap* suggests the effect of the snow. [2]",
          "modelAnswer": "The spire is personified as a person wearing a hat of snow.\nIt makes the snowy village seem playful and charming, as if dressed up.",
          "marks": 2
        }
      ],
      "form": "structured"
    },
    {
      "id": "short-language-questions.p-st-station",
      "kind": "case",
      "marks": 6,
      "level": "difficult",
      "passage": "Read the extract from Text C.\nThe station was a cathedral of iron and glass. Pigeons flickered between the girders, announcements echoed and dissolved before anyone could understand them, and travellers streamed across the concourse, each one fixed on a destination nobody else could see.",
      "parts": [
        {
          "kind": "written",
          "id": "short-language-questions.p-st-station-1",
          "question": "3(a): Identify a phrase that suggests the same idea as: the travellers **were completely focused on where they were going**. [1]",
          "modelAnswer": "each one fixed on a destination nobody else could see.",
          "marks": 1
        },
        {
          "kind": "written",
          "id": "short-language-questions.p-st-station-2",
          "question": "3(b): Use your own words to explain *dissolved* and *streamed*. [2]",
          "modelAnswer": "dissolved: faded away into nothing.\nstreamed: moved quickly in a steady, continuous flow, like water.",
          "marks": 2
        },
        {
          "kind": "written",
          "id": "short-language-questions.p-st-station-3",
          "question": "3(c): Use one example to explain how the writer suggests the size and grandeur of the station. [3]",
          "modelAnswer": "Example: a cathedral of iron and glass.\nThe metaphor compares the station to a cathedral, a huge, high, impressive building.\nIt suggests the station is awe-inspiring and almost sacred, with its soaring roof of iron and glass.",
          "marks": 3
        }
      ],
      "form": "structured"
    },
  ],
  // practice-bank:end
};
