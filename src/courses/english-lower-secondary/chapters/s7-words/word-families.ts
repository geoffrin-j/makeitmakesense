import type { Topic } from "../../schema";

export const wordFamilies: Topic = {
  id: "word-families",
  title: "Word families, roots and morphology",
  summary: "How words are built from roots, prefixes and suffixes (morphology), the Latin and Greek roots behind many English words, and how knowing a word family helps with meaning and spelling.",
  minutes: 13,
  screens: [
    {
      type: "hook",
      messages: ["Spectator, inspect, spectacles, perspective. Four different words with one thing in common."],
      question: {
        kind: "mcq",
        id: "word-families.hook",
        question: "What links them?",
        options: [
          { text: "They share the root spect, which means look or see", correct: true, feedback: "Yes. A spectator looks on, you inspect by looking closely, spectacles help you see. One root, a whole family." },
          { text: "They all start with the same letter", feedback: "They don't: look inside the words." },
          { text: "They're all nouns", feedback: "Inspect is a verb. The link is a shared root." },
          { text: "Nothing: it's a coincidence", feedback: "The shared spelling carries a shared meaning." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "Most long English words are built from parts. The **root** carries the core meaning. A **prefix** goes before it and changes the meaning (*re*-, *dis*-, *sub*-). A **suffix** goes after it and often changes the word class (-*ment* makes a noun, -*ive* an adjective, -*ise* a verb).",
        "Many roots come from Latin or Greek: *port* (carry), *aud* (hear), *scrib*/*script* (write), *tele* (far), *phon* (sound), *chron* (time), *bio* (life).",
      ],
    },
    {
      type: "name-it",
      term: "Morphology",
      statement: "Morphology is the study of how words are built from meaningful parts (morphemes): roots, prefixes and suffixes. Words that share a root form a word family, and they usually share both meaning and spelling.",
    },
    {
      type: "predict",
      question: {
        kind: "mcq",
        id: "word-families.chron",
        question: "Chron means time. What is a chronological account?",
        options: [
          { text: "One told in time order", correct: true, feedback: "Yes. Chron (time) + logical: arranged by time." },
          { text: "One that is very long", feedback: "Length isn't part of the meaning." },
          { text: "One about sound", feedback: "That would be phon." },
          { text: "One told by a scientist", feedback: "The -logical part isn't about scientists here." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "**Families help spelling.** Why is there a silent g in *sign*? Because of *signature* and *signal*, where you hear it. Why *muscle* with a c? Think *muscular*.",
        "**Families help meaning.** Know *aud* (hear) and you can work out *audible*, *audience* and *inaudible*, even if you've never met them.",
      ],
    },
    {
      type: "trap",
      messages: ["A student says: \"Pedestrian and pediatrician share a root, so a pediatrician must treat feet.\""],
      question: {
        kind: "mcq",
        id: "word-families.false-friend",
        question: "What's gone wrong?",
        options: [
          { text: "Two roots look alike: Latin ped (foot) and Greek paed/ped (child)", correct: true, feedback: "Yes. A paediatrician (British spelling) treats children. Always check the meaning fits the sentence." },
          { text: "Nothing: they're the same root", feedback: "They only look the same." },
          { text: "Pedestrian has no root", feedback: "It does: ped, foot." },
        ],
      },
    },
    {
      type: "visual",
      visual: "morph-split",
      caption: "Pick a word and split it: see what each part means and other words with the same root.",
    },
    {
      type: "worked",
      problem: "Work out the meaning of *inaudible* and name two more words in its family.",
      steps: [
        "Split it: in (not) + aud (hear) + ible (able to be).",
        "Put it together: not able to be heard.",
        "Same root: audience, audition, audio.",
      ],
      answer: "Inaudible means too quiet to be heard. Family: audience, audition, audio.",
    },
    {
      type: "explain-it",
      id: "word-families.teach",
      prompt: "Teach it: how can knowing word families help you with both meaning and spelling?",
      modelAnswer:
        "Words in a family share a root, so if you know what the root means you can work out new words: aud means hear, so audible means able to be heard. Families also explain spellings: the silent g in sign makes sense because you hear it in signature, and muscle has a c because of muscular.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "sort",
          kind: "grid",
          id: "word-families.exam-sort",
          question: "Which root does each word contain?",
          columns: ["port (carry)", "script (write)", "phon (sound)"],
          rows: [
            { label: "manuscript", answer: [1] },
            { label: "microphone", answer: [2] },
            { label: "portable", answer: [0] },
            { label: "symphony", answer: [2] },
          ],
          explanation: "Manuscript (handwritten), microphone and symphony (sound), portable (can be carried).",
        },
        {
          format: "tap",
          kind: "tap",
          id: "word-families.exam-tap",
          question: "Tap the word that belongs to the same family as *vision*.",
          text: "The fog was so thick that the lighthouse was barely [visible] from the harbour.",
          explanation: "Visible shares the root vis (see).",
        },
        {
          format: "short-answer",
          kind: "written",
          id: "word-families.exam-short",
          question: "*Tele* means far. Explain the meaning of *telescope* and *telepathy* using their parts. [2]",
          modelAnswer: "Telescope: tele (far) + scope (look at): an instrument for seeing far-off things.\nTelepathy: tele (far) + pathy (feeling): sensing someone's thoughts or feelings from a distance.",
        },
      ],
    },
    {
      type: "cheatsheet",
      definitions: [
        { term: "Morphology", meaning: "How words are built from meaningful parts." },
        { term: "Root", meaning: "The part of a word that carries its core meaning." },
        { term: "Word family", meaning: "Words that share a root (spectator, inspect, spectacles)." },
      ],
      points: [
        "Prefixes change meaning; suffixes often change word class.",
        "Common roots: port (carry), aud (hear), script (write), vis (see), spect (look), chron (time), bio (life), phon (sound), tele (far).",
        "Families explain spellings: sign → signature, muscle → muscular.",
      ],
      mistakes: ["Don't assume look-alike parts always share a meaning: check it fits the sentence."],
      examTips: ["Explaining a word's meaning from its parts shows precise vocabulary knowledge."],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "word-families.p-aud",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "*Aud* means hear. Which word belongs to its family?",
      "options": [
        {
          "text": "audience",
          "correct": true,
          "feedback": "Yes. An audience is a group that listens."
        },
        {
          "text": "autumn",
          "feedback": "Autumn isn't linked to hearing."
        },
        {
          "text": "author",
          "feedback": "Author comes from a different root."
        },
        {
          "text": "audit",
          "feedback": "Audit is related historically, but today it means checking accounts, not hearing."
        }
      ]
    },
    {
      "id": "word-families.p-chron",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "*Chron* means time. What is *synchronise*?",
      "options": [
        {
          "text": "To make things happen at the same time",
          "correct": true,
          "feedback": "Yes. Syn (together) + chron (time)."
        },
        {
          "text": "To make something louder",
          "feedback": "That's not about time."
        },
        {
          "text": "To make something older",
          "feedback": "Not quite: it's about timing together."
        },
        {
          "text": "To write a list",
          "feedback": "No."
        }
      ]
    },
    {
      "id": "word-families.p-tap-spect",
      "kind": "tap",
      "marks": 1,
      "level": "easy",
      "question": "Tap the word with the root *spect* (look).",
      "text": "The [inspector] examined the cracked wall closely.",
      "explanation": "Inspector: someone who looks into things.",
      "form": "tap"
    },
    {
      "id": "word-families.p-sort-prefix",
      "kind": "grid",
      "marks": 3,
      "level": "easy",
      "question": "What does each prefix mean?",
      "columns": [
        "not",
        "again",
        "under"
      ],
      "rows": [
        {
          "label": "re- (rebuild)",
          "answer": [
            1
          ]
        },
        {
          "label": "sub- (submarine)",
          "answer": [
            2
          ]
        },
        {
          "label": "im- (impossible)",
          "answer": [
            0
          ]
        }
      ],
      "explanation": "Prefixes change meaning.",
      "form": "table"
    },
    {
      "id": "word-families.p-fix-sign",
      "kind": "typed",
      "marks": 1,
      "level": "average",
      "question": "Correct the spelling, using the word family *signature*: \"Please sine the form.\"",
      "fields": [
        {
          "answers": [
            "Please sign the form."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "Sign keeps the g you hear in signature.",
      "form": "fix"
    },
    {
      "id": "word-families.p-short-tele",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "*Tele* means far and *phon* means sound. Explain what a *telephone* is and name one more *phon* word. [2]",
      "modelAnswer": "A telephone carries sound over a long distance.\nAnother phon word, e.g. microphone, headphones, symphony or phonics.",
      "form": "short"
    },
    {
      "id": "word-families.p-write-family",
      "kind": "written",
      "marks": 3,
      "level": "easy",
      "question": "Write three sentences, each using a different word from the *port* (carry) family. [3]",
      "modelAnswer": "A correct sentence using one port word (e.g. export, portable, transport).\nA second sentence with a different port word, used correctly.\nA third sentence with a third port word, used correctly.",
      "form": "writing"
    },
    {
      "id": "word-families.p-st-root",
      "kind": "case",
      "marks": 3,
      "level": "easy",
      "passage": "Read the sentence.\n\"The *visibility* was so poor in the fog that the pilot could barely see the runway.\"",
      "parts": [
        {
          "kind": "mcq",
          "id": "word-families.p-st-root-1",
          "question": "What is the root of *visibility*?",
          "options": [
            {
              "text": "ity",
              "feedback": "That's a suffix."
            },
            {
              "text": "bil",
              "feedback": "That's part of the suffix."
            },
            {
              "text": "vis (see)",
              "correct": true,
              "feedback": "Yes."
            },
            {
              "text": "pil",
              "feedback": "No."
            }
          ]
        },
        {
          "kind": "tap",
          "id": "word-families.p-st-root-2",
          "question": "Tap the clue in the sentence that helps with the meaning.",
          "text": "the pilot could barely [see] the runway",
          "explanation": "See links to vis.",
          "marks": 1
        },
        {
          "kind": "written",
          "id": "word-families.p-st-root-3",
          "question": "Explain what *visibility* means here. [1]",
          "modelAnswer": "How far or how clearly you can see.",
          "marks": 1
        }
      ],
      "form": "structured"
    },
  ],
  // practice-bank:end
};
