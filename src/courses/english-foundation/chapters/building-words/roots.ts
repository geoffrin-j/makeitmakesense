import type { Topic } from "../../schema";

export const roots: Topic = {
  id: "roots",
  title: "Roots and word families",
  summary: "Telephone, television, telescope: Greek and Latin roots that unlock unfamiliar words, word families that explain silent letters, and why inflammable doesn't mean fireproof.",
  minutes: 14,
  screens: [
    {
      type: "hook",
      messages: ["Telephone. Television. Telescope. Telepathy."],
      question: {
        kind: "mcq",
        id: "roots.hook",
        question: "What does *tele-* mean in all of them?",
        options: [
          { text: "Far away", correct: true, feedback: "Yes. Each one does something over a distance: sound (phone), sight (vision), looking (scope), feeling (pathy)." },
          { text: "Electric", feedback: "Telescopes and telepathy don't need electricity. Look for what they all share." },
          { text: "Machine", feedback: "Telepathy isn't a machine. What do all four have in common?" },
          { text: "Talk", feedback: "Only the telephone is for talking. Tele- is about distance." },
        ],
      },
      after: ["Tele- comes from Greek. A large share of English words are built from Greek and Latin parts, so a few of them go a long way."],
    },
    {
      type: "chat",
      messages: [
        "The **root** is the core of a word that carries its main meaning. Many roots aren't English words on their own, but they turn up again and again:",
        "**port** carry (transport, portable, export) · **spect** look (inspect, spectator) · **graph** write (autograph, paragraph) · **aud** hear (audience, audio) · **dict** say (predict, dictionary) · **struct** build (construct, structure) · **vis/vid** see (visible, video) · **bio** life (biology) · **phon** sound (microphone)",
      ],
    },
    {
      type: "name-it",
      term: "Root and word family",
      statement: "A root is the core part of a word that carries its meaning (spect = look). Words built on the same root form a word family (inspect, spectator, spectacles, respect).",
    },
    {
      type: "predict",
      question: {
        kind: "mcq",
        id: "roots.inaudible",
        question: "Use the parts to work it out: what does *inaudible* mean?",
        options: [
          { text: "Too quiet to be heard", correct: true, feedback: "Yes. In (not) + aud (hear) + ible (able to be): not able to be heard." },
          { text: "Very loud", feedback: "Aud is about hearing, but in- means not." },
          { text: "Inside a hall", feedback: "In- here means not, not inside. Look at the root aud." },
          { text: "Easy to understand", feedback: "The root aud is about hearing, not understanding." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "Word families also explain spelling. Why does *sign* have a silent g? Because of its family: si**g**nature, si**g**nal. You hear the g there.",
        "The same trick works for **muscle** (muscular: hear the c), **bomb** (bombard: hear the b) and **design** (designation). When a letter is silent, say a family member aloud to remember it.",
      ],
    },
    {
      type: "trap",
      messages: ["You learnt that in- can mean not: inaudible, incorrect. A warning sign on a lorry says INFLAMMABLE."],
      question: {
        kind: "mcq",
        id: "roots.inflammable",
        question: "What does it mean?",
        options: [
          { text: "It catches fire easily", correct: true, feedback: "Yes. Inflammable means the same as flammable: here in- means into, as in \"burst into flames\"." },
          { text: "It can't catch fire", feedback: "This is the dangerous mix-up. In- doesn't always mean not; here it comes from \"into flame\"." },
          { text: "It's inside a flame", feedback: "Not quite: it describes something that easily bursts into flame." },
          { text: "It's wet", feedback: "Nothing about water here: the root is flame." },
        ],
      },
      after: ["Roots and prefixes are clues, not proof. Check the meaning fits the sentence, and use a dictionary when it matters."],
    },
    {
      type: "visual",
      visual: "word-builder",
      caption: "Try the roots port, spect, dict and struct with different prefixes and suffixes.",
    },
    {
      type: "worked",
      problem: "Break down *unpredictable* to find its meaning.",
      steps: [
        "Peel off the prefix: un- means not.",
        "Peel off the suffix: -able means able to be.",
        "What's left: predict = pre (before) + dict (say): to say before it happens.",
        "Put it together: not able to be said before it happens, so impossible to foresee.",
      ],
      answer: "unpredictable = un + pre + dict + able: impossible to foresee",
    },
    {
      type: "explain-it",
      id: "roots.teach",
      prompt: "Teach it: how can knowing roots help you in a reading exam? Use one word as an example.",
      modelAnswer:
        "When you meet an unfamiliar word, you can split it into prefix, root and suffix and use the meaning of each part to work out the whole. For example, spectator contains spect (look) and -or (a person who), so a spectator is someone who watches. You then check that the meaning makes sense in the sentence.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "tap",
          kind: "tap",
          id: "roots.exam-tap",
          question: "Tap the three words that share the root meaning \"look\".",
          text: "The [inspector] checked the stadium while thousands of [spectators] waited, all hoping for a [spectacular] final.",
          explanation: "Inspector, spectators and spectacular all contain spect (look). Stadium and final don't.",
        },
        {
          format: "mcq",
          kind: "mcq",
          id: "roots.exam-bio",
          question: "*Bio* means life and *graph* means write. What is a *biography*?",
          options: [
            { text: "A written account of a person's life", correct: true, feedback: "Yes. When the person writes it themselves, auto- (self) is added: autobiography." },
            { text: "A science textbook", feedback: "Biology is the science of life; a biography is writing about one life." },
            { text: "A graph of population", feedback: "Graph here means writing, not a chart." },
            { text: "A diary of plants", feedback: "Close to the parts, but a biography tells the story of a person's life." },
          ],
        },
        {
          format: "short-answer",
          kind: "written",
          id: "roots.exam-silent",
          question: "Explain how a word family can help you remember the silent letter in *muscle*. [2]",
          modelAnswer: "A word from the same family, muscular, has the same root and spelling.\nIn muscular you can hear the c, which reminds you that muscle is spelt with a c.",
        },
      ],
    },
    {
      type: "cheatsheet",
      definitions: [
        { term: "Root", meaning: "The core part of a word that carries its meaning, often from Greek or Latin (spect = look)." },
        { term: "Word family", meaning: "Words built on the same root (sign, signal, signature)." },
      ],
      points: [
        "tele far · port carry · spect look · graph write · aud hear · dict say · struct build · vis/vid see · bio life · phon sound.",
        "To read an unfamiliar word: prefix + root + suffix, then check it fits the sentence.",
        "Silent letters often sound in a family member: sign/signature, muscle/muscular, bomb/bombard.",
      ],
      mistakes: ["Don't assume in- always means not: inflammable means easily set on fire."],
      examTips: ["Explaining a word's meaning in a reading question? Use the root to get close, then the context to make it exact."],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "roots.p-destruction",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "*Struct* means build. Which word means \"the act of tearing something down\"?",
      "options": [
        {
          "text": "destruction",
          "correct": true,
          "feedback": "Yes. De- (down, undo) + struct + -ion (the act of)."
        },
        {
          "text": "instructor",
          "feedback": "An instructor builds knowledge in someone: a teacher."
        },
        {
          "text": "structure",
          "feedback": "A structure is something that has been built."
        },
        {
          "text": "construction",
          "feedback": "Con- (together) + struct: building up, the opposite."
        }
      ]
    },
    {
      "id": "roots.p-chron",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "*Chron* means time. What is a *chronological* account of events?",
      "options": [
        {
          "text": "One told in the order of importance",
          "feedback": "That would be ranked order, not time order."
        },
        {
          "text": "One told in the order the events happened",
          "correct": true,
          "feedback": "Yes. It follows time order: first, next, last."
        },
        {
          "text": "A made-up account",
          "feedback": "Nothing in the parts suggests made-up: chron- is time."
        },
        {
          "text": "A very long account",
          "feedback": "Chron is about time order, not length."
        }
      ]
    },
    {
      "id": "roots.p-tap-port",
      "kind": "tap",
      "marks": 3,
      "level": "difficult",
      "question": "Tap the three words that share a root meaning \"carry\".",
      "text": "The [porter] loaded the van, ready to [transport] the [portable] stage to the next town.",
      "explanation": "Porter, transport and portable all contain port (carry). Ready, stage and town don't.",
      "form": "tap"
    },
    {
      "id": "roots.p-sort-roots",
      "kind": "grid",
      "marks": 4,
      "level": "average",
      "question": "What does the root in each word mean?",
      "columns": [
        "see",
        "hear",
        "write",
        "build"
      ],
      "rows": [
        {
          "label": "vision",
          "answer": [
            0
          ]
        },
        {
          "label": "audience",
          "answer": [
            1
          ]
        },
        {
          "label": "autograph",
          "answer": [
            2
          ]
        },
        {
          "label": "structure",
          "answer": [
            3
          ]
        }
      ],
      "explanation": "Vis (see), aud (hear), graph (write), struct (build).",
      "form": "table"
    },
    {
      "id": "roots.p-sort-aud",
      "kind": "grid",
      "marks": 4,
      "level": "difficult",
      "question": "Does each word share the root *aud* (hear)?",
      "columns": [
        "Shares the root",
        "Does not"
      ],
      "rows": [
        {
          "label": "audible",
          "answer": [
            0
          ]
        },
        {
          "label": "auditorium",
          "answer": [
            0
          ]
        },
        {
          "label": "audacious",
          "answer": [
            1
          ]
        },
        {
          "label": "audio",
          "answer": [
            0
          ]
        }
      ],
      "explanation": "Audible, auditorium (a hall where people listen) and audio all come from aud, to hear. Audacious (very bold) comes from a different Latin word meaning bold: same letters, different root.",
      "form": "table"
    },
    {
      "id": "roots.p-fix-creator",
      "kind": "typed",
      "marks": 2,
      "level": "difficult",
      "question": "Correct the two spelling mistakes: \"The creater of the new desine was proud.\"",
      "fields": [
        {
          "answers": [
            "The creator of the new design was proud."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "Create + -or = creator. Design has a silent g, which you can hear in its family member designation.",
      "form": "fix"
    },
    {
      "id": "roots.p-short-transatlantic",
      "kind": "written",
      "marks": 3,
      "level": "difficult",
      "question": "Use the parts of the word to explain the meaning of *transatlantic*. [3]",
      "modelAnswer": "Trans- means across.\nAtlantic refers to the Atlantic Ocean.\nSo transatlantic means crossing the Atlantic Ocean, e.g. a flight between Europe and America.",
      "form": "short"
    },
    {
      "id": "roots.p-write-guide",
      "kind": "written",
      "marks": 5,
      "level": "difficult",
      "question": "Write a paragraph (5–6 sentences) for younger students explaining how to work out the meaning of an unfamiliar word from its parts. Use at least two example words. [5]",
      "modelAnswer": "Explains that a word can be split into prefix, root and suffix.\nExplains using the meaning of each part to work out the whole word.\nGives at least two correct example words broken into their parts.\nWarns that the meaning should be checked against the sentence (or a dictionary).\nWritten clearly for younger readers, in a logical order.",
      "form": "writing"
    },
    {
      "id": "roots.p-st-inspector",
      "kind": "case",
      "marks": 7,
      "level": "difficult",
      "passage": "Read the passage.\n\"The inspector examined the structure of the old bridge. Her report predicted that, without repairs, it would soon be unsafe. The council decided to reconstruct it.\"",
      "parts": [
        {
          "kind": "tap",
          "id": "roots.p-st-inspector-1",
          "question": "Tap the two words that contain the root *struct* (build).",
          "text": "The inspector examined the [structure] of the old bridge. The council decided to [reconstruct] it.",
          "explanation": "Structure and reconstruct both contain struct. Inspector contains spect (look), not struct.",
          "marks": 2
        },
        {
          "kind": "mcq",
          "id": "roots.p-st-inspector-2",
          "question": "*Dict* means say. What did the report do when it *predicted*?",
          "options": [
            {
              "text": "It refused to say anything",
              "feedback": "It did say something: a prediction."
            },
            {
              "text": "It described what had already happened",
              "feedback": "Pre- means before: it looked ahead."
            },
            {
              "text": "It said what would happen before it happened",
              "correct": true,
              "feedback": "Yes. Pre- (before) + dict (say)."
            },
            {
              "text": "It repeated what someone else said",
              "feedback": "Nothing in the parts means repeat."
            }
          ]
        },
        {
          "kind": "written",
          "id": "roots.p-st-inspector-3",
          "question": "Break *reconstruct* into its parts and explain what the council decided to do.",
          "modelAnswer": "Re- means again and construct means build (con + struct).\nSo the council decided to build the bridge again.",
          "marks": 2
        },
        {
          "kind": "written",
          "id": "roots.p-st-inspector-4",
          "question": "The inspector's job title contains a root meaning \"look\". Explain how it fits what she does.",
          "modelAnswer": "Inspector contains spect, meaning look, with in- (into) and -or (a person who).\nAn inspector is a person who looks closely into something to check it, as she did with the bridge.",
          "marks": 2
        }
      ],
      "form": "structured"
    },
  ],
  // practice-bank:end
};
