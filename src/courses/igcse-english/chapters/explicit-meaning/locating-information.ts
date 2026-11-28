import type { Topic } from "../../schema";
import { ICE_ROAD, annotate, textOf } from "../../texts";

// 0500 Paper 1, Question 1 (Text A), R1 and R5: explicit meanings; select information. Items (a), (c), (d) of the
// 2027 specimen ("according to paragraph 1", "Give two…", "Identify two…"). Notes, then a workshop (docs/english.md).

const OUTSIDE = "Not one of the safety steps, or outside paragraphs 2–3 where the question points.";

export const locatingInformation: Topic = {
  id: "locating-information",
  title: "Locating information",
  summary: "Finding exactly what a Question 1 item asks for: using the paragraph reference, scanning for the key idea in other words, giving one clear point per mark, and not adding extra material or guesses that could cost the mark.",
  minutes: 18,
  screens: [
    {
      type: "notes",
      sections: [
        {
          heading: "What these items look like",
          text: "Question 1 is on **Text A**, an informative article. Several of its nine items test **explicit meaning**: information the writer states openly.\n- (a) [1]: *What is the other name for…, according to paragraph 1?*\n- (c) and (d) [2 each]: *Reread paragraph 3 ('Scientists found … nearby.'). Give two… / Identify two…*\nThe paragraph is named by its number or by its first and last words. **Stay inside it**: a true fact from another paragraph earns nothing.",
        },
        {
          heading: "The method",
          text: "1. **Underline** the key idea of the question and the paragraph reference.\n2. **Go to that paragraph** and only that paragraph.\n3. **Skim** it for the gist, then **scan** for the key idea, often in different words (*surprising* → *astonished*, *unexpected*).\n4. **Pick** the exact details that answer it: one separate point for each mark.\n5. **Write** them briefly.",
        },
        {
          heading: "Writing the answer",
          text: "- A phrase is enough for *Give* and *Identify*; you can use the text's words unless the item says *in your own words*.\n- **One point per mark.** Two ways of saying the same thing earn one mark; examiners don't credit repetition or \"mirror\" statements (*it was cold / it wasn't warm*).\n- **No guesses.** An answer that tries to cover every possibility isn't credited. Give the answer you've found, then move on.\n- **Answer from the text**, not from your own knowledge or opinion.",
        },
        {
          heading: "The old cinema",
          tone: "example",
          text: "Text: *The old cinema closed in 2009. Its owner blamed the new shopping centre, whose ten screens showed every film a week earlier, and the rising cost of heating such a large, draughty building.* Item: *Give two reasons why the cinema closed.* [2]\n1. Find the section: *Its owner blamed…*\n2. Reasons: competition from the shopping centre; heating costs.\n3. Separate points? Yes: one is competition, one is cost.\nAnswer: **1. A new cinema in the shopping centre showed films earlier. 2. Heating the large building became too expensive.**",
        },
        {
          heading: "Examiner tips",
          tone: "tip",
          text: "- The marks and the answer space show how much to write.\n- Work through the items in order: they follow the text from beginning to end.\n- Misreading a word changes the answer (*winding* is not *windy*): read the sentence carefully.",
        },
        {
          heading: "Common mistakes",
          tone: "mistake",
          text: "- Answering from the wrong paragraph.\n- Copying a whole paragraph: wrong or extra details blur the answer.\n- Giving the same point twice for a 2-mark item.\n- Adding your own knowledge or opinion.",
        },
      ],
    },
    {
      type: "cheatsheet",
      definitions: [
        { term: "Explicit meaning", meaning: "Information the writer states openly in the text." },
        { term: "Scanning", meaning: "Searching a section quickly for the key words of the question, or words close in meaning." },
      ],
      points: [
        "Command words for explicit questions: Give, Identify, State, What, Which.",
        "Stay inside the paragraph or lines the question names.",
        "One separate point for each mark.",
        "Phrases and short quotations are fine unless the question says *in your own words*.",
      ],
      mistakes: ["Copying a whole paragraph: extra or wrong details can cancel a right answer.", "Adding guesses \"just in case\": answers that try to cover every possibility aren't credited.", "Answering from your own opinion or experience instead of the text."],
      examTips: ["Underline the key idea in the question before you read the section."],
    },
    {
      type: "part",
      title: "Workshop",
      intro: "A full Text A. Find answers inside the named paragraphs, judge three answers, then write your own.",
    },
    {
      type: "read",
      label: "Text A",
      title: "The ice road",
      intro: "Read Text A once for the gist: about three minutes. It stays one tap away at the top of the screen.",
      text: textOf(ICE_ROAD),
    },
    {
      type: "try",
      label: "(a) · Find it",
      question: {
        kind: "typed",
        id: "locating-information.w-air",
        question: "According to paragraph 1, how can the settlements be reached for most of the year? [1]",
        fields: [{ answers: ["by air", "air", "only by air", "by plane", "by aeroplane", "by aircraft", "plane", "flying", "by flying"], format: "text" }],
        explanation: "Paragraph 1: *can be reached only by air*. A short answer is enough.",
      },
    },
    {
      type: "highlight",
      id: "locating-information.highlight",
      prompt: "Reread paragraphs 2 and 3 ('Building the road … spread out.'). Tap every sentence that tells you **what is done to keep the ice road safe**. There are 4 different answers.",
      segments: annotate(
        ICE_ROAD,
        {
          3: { kind: "other", note: "A signpost: it says the work is careful but gives no step." },
          4: { idea: 1, kind: "idea", note: "Answer 1: snow is cleared so the ice thickens faster." },
          5: { idea: 2, kind: "idea", note: "Answer 2: the ice is measured, and lorries wait until it is over a metre thick." },
          6: { kind: "other", note: "A signpost: it promises rules but doesn't give one." },
          7: { idea: 3, kind: "idea", note: "Answer 3: a strict speed limit, so no wave cracks the ice." },
          8: { idea: 4, kind: "idea", note: "Answer 4: lorries keep far apart to spread the weight." },
        },
        OUTSIDE,
      ),
      ideas: ["Snow is cleared so the ice thickens", "The ice is measured; lorries wait for a metre", "A strict speed limit", "Lorries keep far apart"],
    },
    {
      type: "samples",
      id: "locating-information.samples",
      prompt: "Item: *Reread paragraph 5 ('The road is … many times the cost.'). Give two problems caused by warmer winters.* [2] Rate each student's answer.",
      scale: ["0 marks", "1 mark", "2 marks"],
      samples: [
        { name: "Answer A", text: "The ice forms later and melts earlier. The season is shorter now.", level: 1, verdict: "One point made twice: a later freeze, an earlier melt and a shorter season are all the same problem. It misses the cost of flying supplies in." },
        { name: "Answer B", text: "The season is shorter, so supplies that miss the road have to be flown in at a much higher cost.", level: 2, verdict: "Two separate problems, both from paragraph 5." },
        { name: "Answer C", text: "Global warming is melting the Arctic and polar bears are losing their homes.", level: 0, verdict: "Own knowledge, not the text. Nothing here comes from paragraph 5." },
      ],
    },
    {
      type: "try",
      label: "(c) · Give two",
      messages: ["Your turn: one separate point for each mark, from the named paragraph only."],
      question: {
        kind: "written",
        id: "locating-information.w-drivers",
        question: "Reread paragraph 4 ('For the drivers … northern lights.'). Give two reasons why the drivers' work is hard. [2]",
        modelAnswer: "Shifts can last as long as fourteen hours.\nThe empty white landscape and the cold, below minus forty, make it lonely and harsh.",
        redraft: true,
      },
    },
    {
      type: "explain-it",
      id: "locating-information.teach",
      prompt: "Teach it: how do you find and give the answer to a *Give two…* question on Text A?",
      modelAnswer:
        "Go to the paragraph or lines the question names and stay there. Skim it for its gist, then scan for the key idea of the question, which may be in different words. Pick out the exact details that answer it, making sure each one is a separate point, because each mark needs a different point. Write them briefly, without copying extra material that might be wrong or contradict your answer.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "tap",
          kind: "tap",
          id: "locating-information.exam-tap",
          question: "Question: *Identify the detail that shows the bridge was unsafe.* Tap it.",
          text: "The bridge was painted a cheerful blue, but [several of its planks had rotted through] and the villagers crossed it one at a time.",
          explanation: "Rotted planks show it was unsafe; the colour is irrelevant.",
        },
        {
          format: "mcq",
          kind: "mcq",
          id: "locating-information.exam-mcq",
          question: "A question says *Re-read lines 1–6*. The best answer you know comes from line 12. What should you do?",
          options: [
            { text: "Find an answer within lines 1–6", correct: true, feedback: "Yes. Only the named section is credited." },
            { text: "Use line 12: it's the best answer", feedback: "It's outside the section, so it won't be credited." },
            { text: "Give both and let the examiner choose", feedback: "Don't rely on the examiner choosing: answer from the named lines." },
          ],
        },
        {
          format: "short-answer",
          kind: "written",
          id: "locating-information.exam-short",
          question: "Text: *Mira chose the night train because it was cheaper than flying, and because she wanted to watch the mountains appear at sunrise.* Give two reasons why Mira chose the night train. [2]",
          modelAnswer: "It was cheaper than flying.\nShe wanted to see the mountains at sunrise.",
        },
      ],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "locating-information.p-section",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "A sub-question begins *Re-read paragraph 3.* Where should your answer come from?",
      "options": [
        {
          "text": "Paragraphs 1–3",
          "feedback": "Only paragraph 3 is named."
        },
        {
          "text": "Anywhere in Text A",
          "feedback": "Only the named paragraph counts."
        },
        {
          "text": "Paragraph 3 only",
          "correct": true,
          "feedback": "Yes. Answers from elsewhere aren't credited."
        },
        {
          "text": "Your own experience",
          "feedback": "Answer from the text."
        }
      ]
    },
    {
      "id": "locating-information.p-two-points",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "Text: *The hostel was cheap, and it was only a short walk from the station.* Question: *Give two reasons the travellers chose the hostel.* [2] Which answer earns both marks?",
      "options": [
        {
          "text": "It was cheap; it was near the station",
          "correct": true,
          "feedback": "Yes. Two separate reasons."
        },
        {
          "text": "They liked hostels",
          "feedback": "Not in the text."
        },
        {
          "text": "It was a hostel",
          "feedback": "Not a reason."
        },
        {
          "text": "It was cheap and inexpensive",
          "feedback": "The same point twice: one mark."
        }
      ]
    },
    {
      "id": "locating-information.p-overlift",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "Question: *Identify the detail that shows the shop was struggling.* [1]. A student copies three sentences, one of which says the shop was busy. What is the risk?",
      "options": [
        {
          "text": "They gain an extra mark",
          "feedback": "It's a 1-mark question."
        },
        {
          "text": "None: the right detail is included",
          "feedback": "A contradiction makes the answer unclear."
        },
        {
          "text": "The examiner picks the best part",
          "feedback": "Don't rely on that."
        },
        {
          "text": "The contradiction can cancel the right detail, so the mark may be lost",
          "correct": true,
          "feedback": "Yes. Extra material that contradicts the answer can cost the mark."
        }
      ]
    },
    {
      "id": "locating-information.p-tap-reason",
      "kind": "tap",
      "marks": 1,
      "level": "easy",
      "question": "Question: *Why did the ferry leave late?* Tap the reason.",
      "text": "The ferry was due at nine, but [a storm in the night had damaged the ramp], so it left at eleven.",
      "explanation": "The damaged ramp caused the delay.",
      "form": "tap"
    },
    {
      "id": "locating-information.p-tap-two",
      "kind": "tap",
      "marks": 2,
      "level": "average",
      "question": "Question: *Give two things the narrator could smell in the market.* Tap them both.",
      "text": "The market was loud with voices; I could smell [frying onions] and [fresh bread], and the stalls glowed with oranges.",
      "explanation": "Onions and bread are smells; voices and colours are other senses.",
      "form": "tap"
    },
    {
      "id": "locating-information.p-tap-only",
      "kind": "tap",
      "marks": 1,
      "level": "difficult",
      "question": "Question: *Identify the detail that shows the writer's grandmother was independent.* Tap it.",
      "text": "My grandmother loved gardening and old films, and, [at eighty-five, she still refused any help with her shopping].",
      "explanation": "Refusing help shows independence; her hobbies don't.",
      "form": "tap"
    },
    {
      "id": "locating-information.p-sort-relevant",
      "kind": "grid",
      "marks": 3,
      "level": "average",
      "question": "Text: *Leila took the job because it paid well and was close to home. The office had a view of the harbour.* Question: *Give two reasons Leila took the job.* Is each detail relevant?",
      "columns": [
        "Relevant",
        "Not relevant"
      ],
      "rows": [
        {
          "label": "It paid well",
          "answer": [
            0
          ]
        },
        {
          "label": "It was close to home",
          "answer": [
            0
          ]
        },
        {
          "label": "The office overlooked the harbour",
          "answer": [
            1
          ]
        }
      ],
      "explanation": "Only reasons count; the view isn't given as a reason.",
      "form": "table"
    },
    {
      "id": "locating-information.p-fix-where",
      "kind": "typed",
      "marks": 1,
      "level": "easy",
      "question": "Text: *We met at the bus stop outside the library, as we always did.* Question: *Where did they meet?* Type the place (a short phrase).",
      "fields": [
        {
          "answers": [
            "the bus stop outside the library",
            "at the bus stop outside the library",
            "bus stop outside the library",
            "outside the library",
            "the bus stop"
          ],
          "format": "text"
        }
      ],
      "explanation": "The place is stated directly.",
      "form": "fix"
    },
    {
      "id": "locating-information.p-fix-number",
      "kind": "typed",
      "marks": 1,
      "level": "average",
      "question": "Text: *Of the forty runners who started, only twelve reached the summit before the weather turned.* Question: *How many runners reached the summit?* Type the number in words or figures.",
      "fields": [
        {
          "answers": [
            "twelve",
            "12"
          ],
          "format": "text"
        }
      ],
      "explanation": "Twelve reached it; forty started.",
      "form": "fix"
    },
    {
      "id": "locating-information.p-short-reasons",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "Text: *The family moved to the coast because the city air made Ravi's asthma worse, and his mother had found work at the harbour.* Give two reasons why the family moved. [2]",
      "modelAnswer": "The city air was making Ravi's asthma worse.\nRavi's mother had found a job at the harbour.",
      "form": "short"
    },
    {
      "id": "locating-information.p-short-three",
      "kind": "written",
      "marks": 3,
      "level": "average",
      "question": "Text: *The guide warned us about three things: the path was slippery after rain, the bridge could only take one person at a time, and the last bus left at four.* Give three things the guide warned them about. [3]",
      "modelAnswer": "The path became slippery after rain.\nOnly one person at a time could cross the bridge.\nThe last bus left at four o'clock.",
      "form": "short"
    },
    {
      "id": "locating-information.p-st-harbour",
      "kind": "case",
      "marks": 5,
      "level": "easy",
      "passage": "Read the extract.\nThe harbour woke before the town. By five o'clock the fishing boats were unloading, their decks slippery with ice and scales. Gulls circled overhead, screaming, while the buyers, wrapped in thick coats, walked the line of crates and made their offers in low voices. By seven, the best of the catch had gone.",
      "parts": [
        {
          "kind": "mcq",
          "id": "locating-information.p-st-harbour-1",
          "question": "What time were the boats unloading?",
          "options": [
            {
              "text": "At night",
              "feedback": "Not stated."
            },
            {
              "text": "At midday",
              "feedback": "Not stated."
            },
            {
              "text": "By five o'clock",
              "correct": true,
              "feedback": "Yes."
            },
            {
              "text": "By seven o'clock",
              "feedback": "By seven the best fish had gone."
            }
          ]
        },
        {
          "kind": "tap",
          "id": "locating-information.p-st-harbour-2",
          "question": "Tap the detail that shows the buyers were dressed for the cold.",
          "text": "The buyers, [wrapped in thick coats], walked the line of crates.",
          "explanation": "Thick coats suggest cold.",
          "marks": 1
        },
        {
          "kind": "written",
          "id": "locating-information.p-st-harbour-3",
          "question": "Give two things that made the harbour noisy or busy early in the morning. [2]",
          "modelAnswer": "The boats were unloading their catch.\nThe gulls were circling and screaming overhead.",
          "marks": 2
        },
        {
          "kind": "typed",
          "id": "locating-information.p-st-harbour-4",
          "question": "Type the word from the extract that means *flying round in circles*.",
          "fields": [
            {
              "answers": [
                "circled"
              ],
              "format": "text"
            }
          ],
          "explanation": "*Circled* describes the gulls' flight.",
          "marks": 1
        }
      ],
      "form": "structured"
    },
  ],
  // practice-bank:end
};
