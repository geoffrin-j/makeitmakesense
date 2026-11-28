import type { Topic } from "../../schema";

export const adaptingSpeech: Topic = {
  id: "adapting-speech",
  title: "Adapting how you speak",
  summary: "Changing how you speak for different listeners and situations: vocabulary, formality, pace, volume, tone and body language, from chatting with friends to an interview or a class presentation.",
  minutes: 11,
  screens: [
    {
      type: "hook",
      messages: ["You explain why you were late: first to your best friend, then to the head teacher."],
      question: {
        kind: "mcq",
        id: "adapting-speech.hook",
        question: "What would naturally change?",
        options: [
          { text: "Your words, formality, tone and even your posture", correct: true, feedback: "Yes. We adapt speech all the time; doing it deliberately is a skill." },
          { text: "Nothing: the facts are the same", feedback: "The facts are, but the way you speak changes." },
          { text: "Only your volume", feedback: "Much more changes." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "**What you can adapt:** **vocabulary** (slang or Standard English, technical or simple), **formality**, **pace** (slower for important points or young listeners), **volume**, **tone** (friendly, serious, enthusiastic) and **non-verbal** features (eye contact, gestures, posture).",
        "**Ask:** Who's listening? What do they already know? What's the situation (formal or casual, one person or a hall)? What do I want to achieve?",
      ],
    },
    {
      type: "name-it",
      term: "Adapting speech",
      statement: "Adapting speech means choosing your vocabulary, formality, pace, volume, tone and body language to suit your listener, the situation and your purpose. Formal situations usually call for Standard English and a measured pace; informal ones allow everyday language.",
    },
    {
      type: "predict",
      question: {
        kind: "mcq",
        id: "adapting-speech.young",
        question: "You're explaining a game to six-year-olds. What's most important?",
        options: [
          { text: "Simple words, short steps, a slower pace and showing as well as telling", correct: true, feedback: "Yes. Match the language and pace to the listener." },
          { text: "Technical words to impress them", feedback: "They won't understand." },
          { text: "Speaking as fast as possible", feedback: "They'll get lost." },
          { text: "Formal language", feedback: "Friendly and clear is better here." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "**Non-verbal communication** carries meaning too: crossed arms can seem defensive; nodding shows you're listening; eye contact builds trust (though customs vary between cultures).",
        "**Listen to the listener:** puzzled faces mean slow down or explain; nods mean carry on.",
      ],
    },
    {
      type: "trap",
      messages: ["In a job interview, a student answers: \"Yeah, dunno really, I'm just, like, good at stuff.\""],
      question: {
        kind: "mcq",
        id: "adapting-speech.interview",
        question: "What's the problem?",
        options: [
          { text: "The register is too informal and vague for an interview: it needs Standard English and specific examples", correct: true, feedback: "Yes. \"I'm organised: I ran the school book sale for two years.\"" },
          { text: "It's too formal", feedback: "It's the opposite." },
          { text: "Nothing", feedback: "It doesn't suit the situation." },
        ],
      },
    },
    {
      type: "worked",
      problem: "Adapt \"The trip's off 'cause the coach broke\" for an announcement to parents at an evening meeting.",
      steps: [
        "Standard English, no contractions or slang.",
        "Polite, clear tone; include what happens next.",
        "Delivery: a steady pace and eye contact across the room.",
      ],
      answer: "\"I'm sorry to announce that tomorrow's trip has been cancelled because the coach has broken down. We'll let you know the new date as soon as possible.\" (Spoken clearly, at a steady pace.)",
    },
    {
      type: "explain-it",
      id: "adapting-speech.teach",
      prompt: "Teach it: how and why do speakers adapt the way they speak?",
      modelAnswer:
        "Speakers adapt to their listeners, the situation and their purpose so that they are understood and taken seriously. They change their vocabulary and formality, for example using Standard English in an interview, their pace and volume, their tone, and their body language, such as eye contact and posture. They also watch the listener's reactions and adjust as they go.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "sort",
          kind: "grid",
          id: "adapting-speech.exam-sort",
          question: "Formal or informal speech?",
          columns: ["Formal", "Informal"],
          rows: [
            { label: "Chatting to your cousin on the phone", answer: [1] },
            { label: "A speech at a school prize-giving", answer: [0] },
            { label: "Asking a librarian for help with research", answer: [0] },
            { label: "Joking with teammates after a match", answer: [1] },
          ],
          explanation: "The listener and situation decide the register.",
        },
        {
          format: "tap",
          kind: "tap",
          id: "adapting-speech.exam-tap",
          question: "Tap the two words that are too informal for a talk to visiting parents.",
          text: "Our science fair was [awesome], and we [reckon] next year will be even better.",
          explanation: "Awesome → excellent; reckon → believe.",
        },
        {
          format: "short-answer",
          kind: "written",
          id: "adapting-speech.exam-short",
          question: "Give two ways you would adapt your speaking when giving directions to a tourist who speaks a little English. [2]",
          modelAnswer: "Speak more slowly and clearly, using simple words and short sentences.\nUse gestures, such as pointing, or check understanding by asking them to repeat.",
        },
      ],
    },
    {
      type: "cheatsheet",
      definitions: [{ term: "Non-verbal communication", meaning: "Meaning shown through eye contact, gestures, posture and facial expression." }],
      points: [
        "Adapt vocabulary, formality, pace, volume, tone, body language.",
        "Ask: who, what do they know, what situation, what purpose?",
        "Watch the listener and adjust.",
        "Formal situations: Standard English, measured pace.",
      ],
      mistakes: ["Don't use slang in formal situations."],
      examTips: ["The IGCSE speaking test rewards adapting language to the audience."],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "adapting-speech.p-formal",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "Which situation needs the most formal speech?",
      "options": [
        {
          "text": "Texting a cousin",
          "feedback": "Informal."
        },
        {
          "text": "A job interview",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "Playing a game with siblings",
          "feedback": "Informal."
        },
        {
          "text": "Chatting with friends",
          "feedback": "Informal."
        }
      ]
    },
    {
      "id": "adapting-speech.p-nonverbal",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "Which is an example of non-verbal communication?",
      "options": [
        {
          "text": "Writing an email",
          "feedback": "That's written."
        },
        {
          "text": "Saying \"I agree\"",
          "feedback": "That's verbal."
        },
        {
          "text": "Nodding to show you agree",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "Reading aloud",
          "feedback": "That's verbal."
        }
      ]
    },
    {
      "id": "adapting-speech.p-tap-informal",
      "kind": "tap",
      "marks": 2,
      "level": "difficult",
      "question": "Tap the two words too informal for a welcome speech to visiting parents.",
      "text": "We're [super] excited to show you our [stuff] today.",
      "explanation": "Super → very; stuff → work.",
      "form": "tap"
    },
    {
      "id": "adapting-speech.p-fix-register",
      "kind": "typed",
      "marks": 1,
      "level": "easy",
      "question": "Make it suitable for a formal announcement: \"The match is off 'cause of rain.\"",
      "fields": [
        {
          "answers": [
            "The match has been cancelled because of the rain.",
            "The match has been cancelled because of rain.",
            "The match is cancelled because of the rain.",
            "The match is cancelled because of rain.",
            "The match has been cancelled due to rain.",
            "The match has been cancelled due to the rain."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "Off → cancelled; 'cause → because.",
      "form": "fix"
    },
    {
      "id": "adapting-speech.p-short-young",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "Give two ways to adapt your speech when explaining something to young children. [2]",
      "modelAnswer": "Use simple words and short sentences.\nSpeak slowly and clearly, perhaps showing as well as telling.",
      "form": "short"
    },
    {
      "id": "adapting-speech.p-st-situations",
      "kind": "case",
      "marks": 4,
      "level": "easy",
      "passage": "Read the situations.\n1: Asking a friend to lend you a pen.\n2: Asking a museum guide a question during a tour.",
      "parts": [
        {
          "kind": "grid",
          "id": "adapting-speech.p-st-situations-1",
          "question": "Formal or informal?",
          "columns": [
            "Formal",
            "Informal"
          ],
          "rows": [
            {
              "label": "Situation 1",
              "answer": [
                1
              ]
            },
            {
              "label": "Situation 2",
              "answer": [
                0
              ]
            }
          ],
          "explanation": "The listener decides.",
          "marks": 2
        },
        {
          "kind": "mcq",
          "id": "adapting-speech.p-st-situations-2",
          "question": "Which question suits Situation 2?",
          "options": [
            {
              "text": "\"Oi, how old's that?\"",
              "feedback": "Too informal."
            },
            {
              "text": "\"Excuse me, could you tell me how old this vase is?\"",
              "correct": true,
              "feedback": "Yes. Polite and clear."
            },
            {
              "text": "\"Vase. Old?\"",
              "feedback": "Unclear."
            },
            {
              "text": "\"Whatever, never mind.\"",
              "feedback": "Rude."
            }
          ]
        },
        {
          "kind": "written",
          "id": "adapting-speech.p-st-situations-3",
          "question": "Give one non-verbal way to show respect in Situation 2. [1]",
          "modelAnswer": "E.g. making eye contact, waiting your turn, or nodding as they answer.",
          "marks": 1
        }
      ],
      "form": "structured"
    },
  ],
  // practice-bank:end
};
