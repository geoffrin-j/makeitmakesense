import type { Topic } from "../../schema";
import { NIGHT_FERRY, textOf } from "../../texts";

// 0500 Paper 1 Question 3 (R4): sound effects. The 2027 specimen mark scheme credits comments on non-vocabulary choices
// only "where these are explicitly linked to choices", so the lesson always ties a sound to the meaning of the words.
// Notes, then a workshop on "The night ferry".

export const soundRhythm: Topic = {
  id: "sound-rhythm",
  title: "Sound and rhythm",
  summary: "Onomatopoeia, alliteration, sibilance and rhythm, and the rule that makes them worth marks: say how the sound fits the meaning of the words. Practised on 'The night ferry'.",
  minutes: 15,
  screens: [
    {
      type: "notes",
      sections: [
        {
          heading: "Sound effects",
          text: "- **Onomatopoeia:** a word that sounds like what it describes: *slapping*, *shattered*, *groaned*, *hum*.\n- **Alliteration:** words close together starting with the same sound: *battered but unbroken*.\n- **Sibilance:** repeated *s* and *sh* sounds: *long, slow swells*. It can sound soft and soothing, or hissing and sinister.\n- **Repetition:** a word or structure used again for emphasis: *without televisions, without fans, without anything*.\n- **Rhythm:** the pace of a phrase. Short words and hard sounds (*b*, *d*, *k*, *t*) feel quick and harsh; long words and long vowels (*slow*, *roll*) feel slow and heavy.",
        },
        {
          heading: "The rule: sound fits sense",
          text: "Spotting a sound earns almost nothing. Examiners credit it only when you **link it to the meaning**:\n1. **Meaning first.** What do the words say?\n2. **The sound.** Which sounds are repeated, or which word imitates a noise?\n3. **The link.** How does the sound match or strengthen what the words describe?\nA sound comment should come **on top of** a comment on the words' meaning, never instead of it.",
        },
        {
          heading: "Long, slow swells",
          tone: "example",
          text: "Text: *The waves softened into long, slow swells.*\n1. Meaning: the sea calmed into gentle, rolling waves.\n2. Sound: soft, repeated *s* sounds and long vowels in *slow* and *swells*.\n3. Link: the sounds slow the phrase down, like the waves themselves.\nAnswer: The waves have **softened**: after *lurched* and *plunged*, the sea is gentle. The sibilance and long vowels in **long, slow swells** make the phrase quiet and unhurried, so the reader feels the calm returning.",
        },
        {
          heading: "Examiner tips",
          tone: "tip",
          text: "- Always say what the sound **does**: *the hard 'b' sounds are like blows*, not just *alliteration*.\n- Say the phrase in your head: you'll hear sounds you didn't notice.\n- Sound comments work best on words you'd choose for their meaning anyway.",
        },
        {
          heading: "Common mistakes",
          tone: "mistake",
          text: "- Listing techniques: *there is alliteration, sibilance and onomatopoeia*.\n- Claiming any repeated letter is significant: *the two 't's in 'the tide' create tension*.\n- Writing about sound instead of meaning.",
        },
      ],
    },
    {
      type: "cheatsheet",
      definitions: [
        { term: "Onomatopoeia", meaning: "A word that imitates the sound it describes, e.g. *shattered*." },
        { term: "Alliteration", meaning: "The same sound at the start of words close together." },
        { term: "Sibilance", meaning: "Repeated *s* and *sh* sounds: soft and soothing, or hissing and sinister." },
        { term: "Rhythm", meaning: "The pace of a phrase: hard, short sounds feel quick; long vowels feel slow." },
      ],
      points: [
        "Sound fits sense: say how the sound matches what the words describe.",
        "Comment on the meaning first; a sound comment is an extra.",
        "Hard consonants (b, d, k, t) can feel harsh or violent; s sounds soft or hissing; long vowels slow.",
      ],
      mistakes: ["Naming a sound technique without linking it to meaning."],
      examTips: ["Say the phrase in your head before you write about its sound."],
    },
    {
      type: "part",
      title: "Workshop",
      intro: "Listen to *The night ferry*: find the sounds, then link them to the meaning.",
    },
    {
      type: "read",
      label: "Text C",
      title: "The night ferry",
      intro: "Reread Text C if you need to. Try reading paragraphs 3 and 6 aloud in your head.",
      text: textOf(NIGHT_FERRY),
    },
    {
      type: "try",
      label: "Onomatopoeia",
      question: {
        kind: "tap",
        id: "sound-rhythm.tap-sounds",
        question: "Paragraphs 3 and 4. Tap the three words that imitate the sounds they describe.",
        text: "Somewhere below us, crockery [shattered]. A child began to [wail], a thin, rising sound that the wind snatched away almost at once. … The engines [groaned] beneath the floor like some enormous animal in pain.",
        explanation: "*Shattered* (a sharp crash), *wail* (a long, high cry) and *groaned* (a low moan) all sound like the noise.",
      },
    },
    {
      type: "try",
      label: "Name it",
      question: {
        kind: "grid",
        id: "sound-rhythm.sort",
        question: "Which sound effect is each phrase from Text C mainly using?",
        columns: ["Onomatopoeia", "Alliteration", "Sibilance"],
        rows: [
          { label: "slapping the waves against the hull", answer: [0] },
          { label: "battered but unbroken", answer: [1] },
          { label: "long, slow swells", answer: [2] },
          { label: "crockery shattered", answer: [0] },
        ],
        explanation: "*Slapping* and *shattered* imitate noises; *battered but unbroken* repeats *b*; *slow swells* repeats soft *s*.",
      },
    },
    {
      type: "try",
      label: "Sound fits sense",
      question: {
        kind: "mcq",
        id: "sound-rhythm.slapping",
        question: "Paragraph 1: the wind came in hard, *slapping the waves against the hull*. Which comment links the sound to the meaning best?",
        options: [
          { text: "*Slapping* imitates the sharp crack of water hitting the ship, and makes the wind seem like someone striking it in anger", correct: true, feedback: "Yes: the sound, the meaning and the effect together." },
          { text: "*Slapping* is onomatopoeia", feedback: "True, but naming it isn't explaining it." },
          { text: "The repeated *s* sounds are sibilance", feedback: "Not the main effect, and no link to meaning." },
          { text: "It shows the waves were big", feedback: "That's not what the sound adds." },
        ],
      },
    },
    {
      type: "samples",
      id: "sound-rhythm.samples",
      prompt: "Item: *Explain the effect of the sounds in 'The waves softened into long, slow swells' (paragraph 6).* [2] Rate each answer.",
      scale: ["Weak", "Middle", "Strong"],
      samples: [
        { name: "Answer A", text: "There is sibilance in this sentence.", level: 0, verdict: "Names a technique and stops. No meaning, no effect." },
        { name: "Answer B", text: "The 's' sounds make it sound like the sea.", level: 1, verdict: "A link, but vague: which sea sound, and why does it matter here?" },
        {
          name: "Answer C",
          text: "The soft, repeated 's' sounds and long vowels slow the phrase down, like the gentle rolling of the swells, so after the violent storm the reader feels the sea at last becoming calm.",
          level: 2,
          verdict: "The sounds, how they match the meaning, and the effect in the story.",
        },
      ],
    },
    {
      type: "try",
      label: "Your turn",
      messages: ["Meaning first, then the sound, then the link."],
      question: {
        kind: "written",
        id: "sound-rhythm.battered",
        question: "Paragraph 6: *the ferry,* **battered but unbroken**, *crept towards the far harbour*. Explain how the meaning and the sound of *battered but unbroken* work together. [3]",
        modelAnswer:
          "It means the ferry was badly damaged by the storm but not destroyed.\nThe hard, repeated b sounds are like blows, echoing the beating the ship has taken.\nThe contrast with unbroken emphasises its survival, suggesting toughness and relief, like the grandmother's calm strength.",
        redraft: true,
      },
    },
    {
      type: "explain-it",
      id: "sound-rhythm.teach",
      prompt: "Teach it: how do you write about sound so that it earns marks?",
      modelAnswer:
        "Start with what the words mean, because sound comments only count on top of meaning. Then say which sounds are used, such as onomatopoeia or repeated hard or soft sounds. Finally link the sound to the meaning: explain how it matches or strengthens what is described, for example soft s sounds slowing a description of calm waves. Never just list techniques.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "tap",
          kind: "tap",
          id: "sound-rhythm.exam-tap",
          question: "Tap the onomatopoeic word.",
          text: "Rain [drummed] on the tin roof all night.",
          explanation: "*Drummed* imitates the steady beating sound.",
        },
        {
          format: "mcq",
          kind: "mcq",
          id: "sound-rhythm.exam-mcq",
          question: "Text: *The snake slid silently across the sand.* What do the *s* sounds add?",
          options: [
            { text: "A hissing sound that suits the snake and makes it seem sly and threatening", correct: true, feedback: "Yes: sound linked to meaning." },
            { text: "They make the sentence longer", feedback: "That's not an effect of sound." },
            { text: "They show the sand was hot", feedback: "Nothing about heat." },
            { text: "They make it sound happy", feedback: "Hissing sounds rarely feel cheerful here." },
          ],
        },
        {
          format: "short-answer",
          kind: "written",
          id: "sound-rhythm.exam-short",
          question: "Text: *The door crashed shut.* Explain the effect of *crashed*. [2]",
          modelAnswer: "Crashed is onomatopoeic, imitating a loud, sudden bang.\nIt suggests anger or violence, so the moment feels shocking.",
        },
      ],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "sound-rhythm.p-onomatopoeia",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "Which word is onomatopoeic?",
      "options": [
        {
          "text": "bright",
          "feedback": "Describes light, not a sound."
        },
        {
          "text": "sizzle",
          "correct": true,
          "feedback": "Yes. It sounds like food frying."
        },
        {
          "text": "slowly",
          "feedback": "An adverb of manner."
        },
        {
          "text": "happy",
          "feedback": "A feeling, not a sound."
        }
      ]
    },
    {
      "id": "sound-rhythm.p-tap-sound",
      "kind": "tap",
      "marks": 1,
      "level": "easy",
      "question": "Tap the onomatopoeic word.",
      "text": "Bacon [sizzled] in the pan while we waited.",
      "explanation": "*Sizzled* imitates the sound of frying.",
      "form": "tap"
    },
    {
      "id": "sound-rhythm.p-short-crunched",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "Text: *Our boots crunched through the frozen snow.* Explain the effect of *crunched*. [2]",
      "modelAnswer": "Crunched is onomatopoeic: it imitates the sound of feet breaking through hard snow.\nIt helps the reader hear the scene and feel how cold and frozen it is.",
      "form": "short"
    },
    {
      "id": "sound-rhythm.p-short-sibilance",
      "kind": "written",
      "marks": 3,
      "level": "average",
      "question": "Text: *The snake slipped silently through the long, still grass.* Explain how the sound of the sentence fits its meaning. [3]",
      "modelAnswer": "The sentence describes a snake moving quietly through grass.\nThe repeated s sounds create sibilance, like the hiss of a snake.\nThe soft sounds also match the silent, smooth movement, making it seem sly and threatening.",
      "form": "short"
    },
  ],
  // practice-bank:end
};
