import type { Topic } from "../../schema";

export const characterVoices: Topic = {
  id: "character-voices",
  title: "Character voices",
  summary: "Making characters sound different from each other: distinctive vocabulary, sentence length, rhythm, dialect and catchphrases; dialogue that reveals relationships and conflict; and keeping each voice consistent.",
  minutes: 13,
  screens: [
    {
      type: "hook",
      messages: ["Cover the names in a script. Can you tell who's speaking?\n\"Indeed, one must consider the consequences most carefully.\"\n\"Yeah, whatever, let's just go.\""],
      question: {
        kind: "mcq",
        id: "character-voices.hook",
        question: "What makes these two voices easy to tell apart?",
        options: [
          { text: "Formal, careful vocabulary and long sentences vs casual, clipped speech", correct: true, feedback: "Yes. Distinct voices let readers know who's speaking even without names." },
          { text: "They're the same voice", feedback: "They sound completely different." },
          { text: "Only the punctuation", feedback: "Vocabulary and rhythm matter most." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "**Voice tools:** vocabulary (formal, slang, technical, childish); sentence length and rhythm (long and rambling, short and sharp); dialect or non-standard grammar; habits (a catchphrase, always asking questions, never finishing sentences).",
        "**Voice reveals character:** a nervous character hesitates (*I… well… maybe*); a bossy one commands; a show-off uses long words, sometimes wrongly.",
      ],
    },
    {
      type: "name-it",
      term: "Character voice",
      statement: "A character's voice is the distinctive way they speak or think: their vocabulary, sentence rhythm, dialect and habits. Strong dialogue gives each character a recognisable voice, reveals personality and relationships, and creates conflict, while staying consistent.",
    },
    {
      type: "predict",
      question: {
        kind: "mcq",
        id: "character-voices.nervous",
        question: "Which line best shows a nervous character?",
        options: [
          { text: "\"I… I didn't mean… sorry, I'll just… go.\"", correct: true, feedback: "Yes. Broken sentences and apologies show nerves." },
          { text: "\"Get out of my way.\"", feedback: "That sounds confident or angry." },
          { text: "\"I am extremely nervous.\"", feedback: "It tells, not shows." },
          { text: "\"Ha! Easy.\"", feedback: "That's confident." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "**Relationships in dialogue:** who interrupts? Who asks and who answers? Who uses first names or titles? Power and closeness show in how people talk to each other.",
        "**Conflict:** characters rarely say exactly what they mean. Let them talk around the real issue; the reader feels the tension underneath.",
      ],
    },
    {
      type: "trap",
      messages: ["In a story, a six-year-old says: \"I find this situation rather concerning, Mother.\""],
      question: {
        kind: "mcq",
        id: "character-voices.age",
        question: "What's wrong?",
        options: [
          { text: "The voice doesn't fit the character: a young child wouldn't speak like that (unless it's deliberately comic)", correct: true, feedback: "Yes. \"Mummy, I don't like this\" sounds like a six-year-old." },
          { text: "Nothing", feedback: "The voice is too adult." },
          { text: "It needs more adjectives", feedback: "The issue is voice." },
        ],
      },
    },
    {
      type: "worked",
      problem: "Write a three-line exchange showing a grandmother and a teenager with very different voices disagreeing about phones at dinner.",
      steps: [
        "Grandmother: formal, longer sentences, perhaps an old saying.",
        "Teenager: short, casual, slightly defensive.",
        "Let the conflict sit under the surface.",
      ],
      answer: "\"In my day, we looked at each other across the table, not at little glowing boxes.\"\n\"It's literally one message, Gran.\"\n\"Then it can wait, can't it, until after the rice has gone cold?\"",
    },
    {
      type: "explain-it",
      id: "character-voices.teach",
      prompt: "Teach it: how can you make each character's voice distinctive?",
      modelAnswer:
        "Give each character their own vocabulary, such as formal, slangy or technical, and their own sentence rhythm, such as long and rambling or short and sharp. Add habits like a catchphrase or hesitations, and use dialect where it suits the character. Make sure the voice fits their age and personality, stays consistent, and shows relationships and conflict through how they speak to each other.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "sort",
          kind: "grid",
          id: "character-voices.exam-sort",
          question: "Which personality does each line suggest?",
          columns: ["Bossy", "Nervous", "Boastful"],
          rows: [
            { label: "\"Um, if it's okay… could I possibly…?\"", answer: [1] },
            { label: "\"Sit there. Don't touch anything.\"", answer: [0] },
            { label: "\"Obviously I won. I always win.\"", answer: [2] },
          ],
          explanation: "Voice reveals character.",
        },
        {
          format: "tap",
          kind: "tap",
          id: "character-voices.exam-tap",
          question: "Tap the word that doesn't fit the casual teenage voice.",
          text: "\"Honestly, that film was so boring, I nearly fell asleep. It was [insufferably] long.\"",
          explanation: "Insufferably is too formal for this voice; really or way would fit.",
        },
        {
          format: "writing",
          kind: "written",
          id: "character-voices.exam-write",
          question: "Write a short dialogue (5–6 lines) between two characters with clearly different voices who disagree about something. [5]",
          modelAnswer: "Sets out the dialogue correctly.\nGives the first character a distinctive voice (vocabulary, rhythm or habits).\nGives the second character a clearly different voice.\nThe dialogue reveals a disagreement or conflict.\nThe voices stay consistent and reveal personality or relationship.",
        },
      ],
    },
    {
      type: "cheatsheet",
      definitions: [{ term: "Character voice", meaning: "The distinctive way a character speaks or thinks." }],
      points: [
        "Tools: vocabulary, sentence rhythm, dialect, habits.",
        "Voice reveals personality, age and status.",
        "Dialogue shows relationships: interruptions, titles, questions.",
        "Let conflict sit under the surface.",
      ],
      mistakes: ["Don't make every character sound the same, or like you."],
      examTips: ["Test it: cover the names; can you still tell who's speaking?"],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "character-voices.p-nervous",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "Which line best shows a nervous character?",
      "options": [
        {
          "text": "\"I… um… I could try, maybe?\"",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "\"Easy.\"",
          "feedback": "Confident."
        },
        {
          "text": "\"I am nervous.\"",
          "feedback": "Tells."
        },
        {
          "text": "\"Out of my way.\"",
          "feedback": "Confident."
        }
      ]
    },
    {
      "id": "character-voices.p-tap-voice",
      "kind": "tap",
      "marks": 1,
      "level": "average",
      "question": "Tap the word that doesn't fit the young child's voice.",
      "text": "\"Mummy, the puppy is [exceptionally] fluffy!\"",
      "explanation": "Too formal for a young child.",
      "form": "tap"
    },
    {
      "id": "character-voices.p-fix-casual",
      "kind": "typed",
      "marks": 1,
      "level": "average",
      "question": "Rewrite in a casual teenage voice: \"I find this exceedingly tedious.\"",
      "fields": [
        {
          "answers": [
            "This is so boring.",
            "This is really boring.",
            "This is so boring!",
            "This is really boring!",
            "I'm so bored.",
            "I'm so bored!",
            "This is boring.",
            "This is dead boring."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "Everyday words suit the voice.",
      "form": "fix"
    },
    {
      "id": "character-voices.p-short-relationships",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "How can dialogue show the relationship between two characters? Give two ways. [2]",
      "modelAnswer": "Who interrupts or controls the conversation shows power.\nHow they address each other (titles, nicknames, tone) shows closeness or distance.",
      "form": "short"
    },
    {
      "id": "character-voices.p-write-dialogue",
      "kind": "written",
      "marks": 4,
      "level": "average",
      "question": "Write a dialogue (4–5 lines) between a strict coach and a joking player, with clearly different voices. [4]",
      "modelAnswer": "Sets out dialogue correctly.\nThe coach has a distinctive, strict voice.\nThe player has a distinctive, joking voice.\nThe dialogue shows their relationship or a tension.",
      "form": "writing"
    },
  ],
  // practice-bank:end
};
