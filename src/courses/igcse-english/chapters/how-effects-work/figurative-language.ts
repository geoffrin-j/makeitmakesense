import type { Topic } from "../../schema";
import { NIGHT_FERRY, annotate, textOf } from "../../texts";

// 0500 Paper 1 Question 3 (R4): images. The 2027 specimen's top band for 3(d) "explains images with some precision
// and imagination"; level 4 "begins to identify and explain images". Notes, then a workshop on "The night ferry".

// Paragraphs 3 and 4 only (sentences 7–15), keeping the text's paragraph numbers.
const IMAGES = annotate(
  NIGHT_FERRY,
  {
    7: { idea: 1, kind: "idea", note: "Idea 1: the storm *started to shout*: personification. It's like a furious person losing their temper." },
    8: { idea: 2, kind: "idea", note: "Idea 2: *a wall of water*: metaphor. The wave is as tall and solid as a wall, something the ship must climb." },
    10: { idea: 3, kind: "idea", note: "Idea 3: the wind *snatched* the sound away: personification. The wind is a thief, rough and greedy; even the child's cry is taken." },
    11: { idea: 4, kind: "idea", note: "Idea 4: *the cold metal bit into my palms*: personification. The rail seems to attack her like teeth: the pain is sharp and sudden." },
    12: { idea: 5, kind: "idea", note: "Idea 5: *the lounge had become a hospital ward*: metaphor. The passengers seem ill and helpless, and the cheerful lounge has turned into a place of suffering." },
    15: { idea: 6, kind: "idea", note: "Idea 6: *like some enormous animal in pain*: simile. The engines' noise sounds like suffering, and the ship itself seems wounded." },
  },
  "Vivid, but literal: there's no comparison here.",
).slice(7, 16);

export const figurativeLanguage: Topic = {
  id: "figurative-language",
  title: "Figurative language and imagery",
  summary: "Similes, metaphors, personification and extended images: spotting them is the easy part, so this lesson is about explaining them, what is compared to what, what they share and what the comparison suggests. Practised on 'The night ferry'.",
  minutes: 18,
  screens: [
    {
      type: "notes",
      sections: [
        {
          heading: "Images",
          text: "An **image** describes one thing in terms of another, so the reader sees it in a new way.\n- **Simile:** a comparison using *like* or *as*: *spray like handfuls of gravel*.\n- **Metaphor:** says one thing **is** another: *the lounge had become a hospital ward*.\n- **Personification:** gives a non-human thing human actions or feelings: *the wind began to tire*.\n- **Extended image:** one comparison kept going across a text. In Text C the storm *grumbles*, *shouts* and *tires*, like a person in a temper.",
        },
        {
          heading: "Explaining an image",
          text: "Naming the technique earns very little. Examiners want you to **explain** the image:\n1. **What is compared to what?** The spray is compared to gravel.\n2. **What do they share?** Gravel is hard, stings and rattles when thrown.\n3. **What does it suggest?** The water hurts like stones, and *handfuls* makes it sound thrown on purpose, as if the storm were attacking.\nThen say the **effect**: what it shows about the place, the character or the mood.",
        },
        {
          heading: "Like some enormous animal in pain",
          tone: "example",
          text: "Text: *The engines groaned beneath the floor like some enormous animal in pain.*\n1. Compared: the noise of the engines and a huge animal suffering.\n2. Shared: a deep, long, low sound; something big struggling.\n3. Suggests: the engines are working so hard they seem hurt, and the ship itself seems alive and wounded.\nAnswer: *The simile compares the engines' deep groaning to a huge animal in pain, which makes the ship seem alive and suffering, struggling against the storm. It makes the passengers' fear more understandable: even the ship sounds as if it might not survive.*",
        },
        {
          heading: "Examiner tips",
          tone: "tip",
          text: "- Explain images *with some precision and imagination*: go beyond the obvious link, e.g. *handfuls* suggests deliberate throwing.\n- Look at the **words** inside an image too: *some enormous animal* is vague and unknown, which is part of what makes it frightening.\n- Notice when several images build one idea: that's worth a sentence of its own.",
        },
        {
          heading: "Common mistakes",
          tone: "mistake",
          text: "- Feature-spotting: *this is a simile* and nothing else.\n- Explaining only the literal meaning: *the engines made a noise*.\n- Calling every vivid phrase a metaphor. Check there really is a comparison.",
        },
      ],
    },
    {
      type: "cheatsheet",
      definitions: [
        { term: "Simile", meaning: "A comparison using *like* or *as*." },
        { term: "Metaphor", meaning: "Describes something as if it **is** something else." },
        { term: "Personification", meaning: "Gives a non-human thing human actions, feelings or qualities." },
        { term: "Extended image", meaning: "One comparison developed across a passage." },
      ],
      points: [
        "Explain an image in three steps: what is compared to what → what they share → what it suggests.",
        "Then give the effect on the place, character, mood or reader.",
        "Look at the words inside the image as well as the comparison.",
      ],
      mistakes: ["Naming the technique without explaining it.", "Explaining only the literal meaning."],
      examTips: ["The top band 'explains images with some precision and imagination'."],
    },
    {
      type: "part",
      title: "Workshop",
      intro: "Back to *The night ferry*: find the images, name them, then explain one fully.",
    },
    {
      type: "read",
      label: "Text C",
      title: "The night ferry",
      intro: "Reread Text C if you need to. It stays one tap away at the top of the screen.",
      text: textOf(NIGHT_FERRY),
    },
    {
      type: "highlight",
      id: "figurative-language.highlight",
      prompt: "Paragraphs 3 and 4. Tap every sentence that contains an **image** (a simile, metaphor or personification). There are 6.",
      segments: IMAGES,
      ideas: ["The storm shouts", "A wall of water", "The wind snatches the sound", "The metal bites", "The lounge is a hospital ward", "The engines are an animal in pain"],
    },
    {
      type: "try",
      label: "Name it",
      question: {
        kind: "grid",
        id: "figurative-language.sort",
        question: "Which kind of image is each one?",
        columns: ["Simile", "Metaphor", "Personification"],
        rows: [
          { label: "spray… like handfuls of gravel", answer: [0] },
          { label: "the lounge had become a hospital ward", answer: [1] },
          { label: "the cold metal bit into my palms", answer: [2] },
          { label: "tossed about like a toy in a bath", answer: [0] },
          { label: "the wind began to tire", answer: [2] },
        ],
        explanation: "*Like* makes a simile. The lounge *is* a ward (metaphor). Metal that bites and wind that tires are given living actions (personification).",
      },
    },
    {
      type: "try",
      label: "The extended image",
      question: {
        kind: "mcq",
        id: "figurative-language.extended",
        question: "The storm is *grumbling* (paragraph 2), starts to *shout* (paragraph 3) and *began to tire* (paragraph 6). What does this pattern suggest?",
        options: [
          { text: "The storm is like a person in a temper, which builds, explodes and wears itself out", correct: true, feedback: "Yes. The grandmother says it herself: *Storms are like bad tempers.*" },
          { text: "The storm is very loud all the time", feedback: "It changes: it grumbles, shouts, then tires." },
          { text: "The grandmother is angry", feedback: "The words describe the storm, and she's the calm one." },
          { text: "There are three different storms", feedback: "One storm, presented as one person across the story." },
        ],
      },
    },
    {
      type: "samples",
      id: "figurative-language.samples",
      prompt: "Item: *Explain the image 'The lounge had become a hospital ward' (paragraph 4).* [3] Rate each answer.",
      scale: ["Weak", "Middle", "Strong"],
      samples: [
        {
          name: "Answer A",
          text: "This is a metaphor. It compares the lounge to a hospital ward. This creates imagery.",
          level: 0,
          verdict: "Names and restates the comparison, but explains nothing: no shared quality, no effect.",
        },
        {
          name: "Answer B",
          text: "The metaphor suggests the passengers are ill and helpless, like patients lying in hospital beds. A lounge should be a cheerful place to relax, so the change shows how badly the storm has affected everyone.",
          level: 2,
          verdict: "What is shared (ill, lying helpless), the contrast with a normal lounge, and the effect. Precise.",
        },
        {
          name: "Answer C",
          text: "It shows the passengers are seasick, like people in a hospital.",
          level: 1,
          verdict: "A correct link, but brief: it doesn't say what the change from a lounge to a ward suggests.",
        },
      ],
    },
    {
      type: "try",
      label: "Your turn",
      messages: ["Explain an image in three steps: what is compared, what is shared, what it suggests. Then compare and redraft."],
      question: {
        kind: "written",
        id: "figurative-language.toy",
        question: "Paragraph 5: *The ship was being tossed about like a toy in a bath.* Explain the image and its effect. [3]",
        modelAnswer:
          "The simile compares the large ferry to a small child's toy floating in a bath.\nIt suggests the ship is tiny, light and powerless, thrown around carelessly by the sea as a child splashes a toy.\nIt shows how frightened the narrator is, which makes the grandmother's calm in eating lunch seem even more surprising.",
        redraft: true,
      },
    },
    {
      type: "explain-it",
      id: "figurative-language.teach",
      prompt: "Teach it: how do you write about a simile or metaphor so that it earns marks?",
      modelAnswer:
        "Don't just name it. Say what is being compared to what, then what the two things have in common, and then what the comparison suggests about the thing described. Finish with the effect: what it shows about the place, a character or the mood, and how the reader might feel. Look closely at the words inside the image too, and point out when several images build the same idea.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "mcq",
          kind: "mcq",
          id: "figurative-language.exam-mcq",
          question: "Text: *The city was a furnace in August.* Which is the best explanation?",
          options: [
            { text: "The metaphor suggests the heat was intense and unbearable, as if the city were burning", correct: true, feedback: "Yes: what is shared (intense heat) and what it suggests." },
            { text: "It is a metaphor", feedback: "True, but it explains nothing." },
            { text: "The city had a lot of factories", feedback: "Too literal: there is no real furnace." },
            { text: "It was warm in August", feedback: "Too weak: a furnace is extreme." },
          ],
        },
        {
          format: "tap",
          kind: "tap",
          id: "figurative-language.exam-tap",
          question: "Tap the two words that personify the house.",
          text: "The empty house [watched] us arrive, its broken windows [frowning] at the road.",
          explanation: "Houses can't watch or frown: these are human actions.",
        },
        {
          format: "short-answer",
          kind: "written",
          id: "figurative-language.exam-short",
          question: "Text: *Her words were ice.* Explain the metaphor. [2]",
          modelAnswer: "It compares what she said to ice, suggesting her words were cold and unfriendly.\nIt shows she was hostile or unkind, and the listener felt chilled or hurt.",
        },
      ],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "figurative-language.p-simile",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "Which of these is a simile?",
      "options": [
        {
          "text": "The baby's skin was as soft as silk",
          "correct": true,
          "feedback": "Yes: a comparison using *as*."
        },
        {
          "text": "The baby slept peacefully",
          "feedback": "Literal description."
        },
        {
          "text": "The wind whispered to the baby",
          "feedback": "Personification."
        },
        {
          "text": "The baby's skin was silk",
          "feedback": "A metaphor: no *like* or *as*."
        }
      ]
    },
    {
      "id": "figurative-language.p-sea-faces",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "Text: *From the stage, she looked out at a sea of faces.* What does the metaphor suggest?",
      "options": [
        {
          "text": "The concert was at the beach",
          "feedback": "There's no real sea."
        },
        {
          "text": "The audience was small and friendly",
          "feedback": "A sea is vast."
        },
        {
          "text": "The audience was wet",
          "feedback": "Too literal."
        },
        {
          "text": "The audience was so huge it seemed endless and overwhelming, like the sea",
          "correct": true,
          "feedback": "Yes: what is shared (vast, stretching away) and the effect."
        }
      ]
    },
    {
      "id": "figurative-language.p-personification",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "Text: *Hunger gnawed at the travellers.* What is the effect of the personification?",
      "options": [
        {
          "text": "It shows they were only slightly hungry",
          "feedback": "Gnawing suggests long, painful hunger."
        },
        {
          "text": "Hunger seems like an animal chewing at them, constant and painful, wearing them down",
          "correct": true,
          "feedback": "Yes: what *gnawed* suggests and its effect."
        },
        {
          "text": "Hunger is described as a person who talks",
          "feedback": "*Gnawed* is chewing, like an animal."
        },
        {
          "text": "It shows they were eating",
          "feedback": "They had nothing to eat."
        }
      ]
    },
    {
      "id": "figurative-language.p-tap-simile",
      "kind": "tap",
      "marks": 1,
      "level": "average",
      "question": "Tap the simile.",
      "text": "The old woman's hands were cold, and she held the cup [like a frightened bird].",
      "explanation": "The comparison uses *like*.",
      "form": "tap"
    },
    {
      "id": "figurative-language.p-tap-personify",
      "kind": "tap",
      "marks": 2,
      "level": "difficult",
      "question": "Tap the two verbs that personify the storm.",
      "text": "All night the storm [prowled] around the cottage and [rattled] at the shutters, looking for a way in.",
      "explanation": "The storm moves like a hunting animal or a burglar: *prowled* and *rattled at*, looking for a way in.",
      "form": "tap"
    },
    {
      "id": "figurative-language.p-sort-images",
      "kind": "grid",
      "marks": 3,
      "level": "easy",
      "question": "Simile or metaphor?",
      "columns": [
        "Simile",
        "Metaphor"
      ],
      "rows": [
        {
          "label": "The road was a ribbon of moonlight.",
          "answer": [
            1
          ]
        },
        {
          "label": "He ran like the wind.",
          "answer": [
            0
          ]
        },
        {
          "label": "Her eyes were as cold as stone.",
          "answer": [
            0
          ]
        }
      ],
      "explanation": "Similes use *like* or *as*; a metaphor says one thing *is* another.",
      "form": "table"
    },
    {
      "id": "figurative-language.p-fix-metaphor",
      "kind": "typed",
      "marks": 1,
      "level": "average",
      "question": "Rewrite the simile as a metaphor and type the sentence: *The classroom was like a zoo.*",
      "fields": [
        {
          "answers": [
            "The classroom was a zoo."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "Remove *like*: the classroom **is** a zoo.",
      "form": "fix"
    },
    {
      "id": "figurative-language.p-short-library",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "Text: *The street was as quiet as a library.* Explain the simile. [2]",
      "modelAnswer": "It compares the street to a library, where people are expected to stay silent.\nIt suggests the street was completely, almost unnaturally, quiet.",
      "form": "short"
    },
    {
      "id": "figurative-language.p-short-ocean",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "Text: *The desert was an ocean of sand.* Explain the metaphor. [2]",
      "modelAnswer": "It compares the desert to an ocean, suggesting it stretches endlessly in every direction.\nThe dunes are like waves, making the desert seem vast and possibly dangerous to cross.",
      "form": "short"
    },
    {
      "id": "figurative-language.p-short-extended",
      "kind": "written",
      "marks": 3,
      "level": "difficult",
      "question": "Text: *The fire woke in the night. It licked at the curtains, devoured the sofa and roared its approval as the roof gave way.* Explain the extended image. [3]",
      "modelAnswer": "The fire is personified as a living beast throughout: it wakes, licks, devours and roars.\nThe verbs of eating suggest it is hungry and greedy, consuming everything.\nRoared its approval makes it seem to enjoy the destruction, so it feels terrifying and alive.",
      "form": "short"
    },
    {
      "id": "figurative-language.p-st-fog",
      "kind": "case",
      "marks": 7,
      "level": "average",
      "passage": "Read the extract from a story.\nThe fog crept in from the sea and swallowed the harbour. Boats became ghosts. The lighthouse beam swept the grey like a tired searchlight looking for something it had lost.",
      "parts": [
        {
          "kind": "grid",
          "id": "figurative-language.p-st-fog-1",
          "question": "Which kind of image is each one?",
          "columns": [
            "Simile",
            "Metaphor",
            "Personification"
          ],
          "rows": [
            {
              "label": "The fog crept in from the sea",
              "answer": [
                2
              ]
            },
            {
              "label": "Boats became ghosts",
              "answer": [
                1
              ]
            },
            {
              "label": "like a tired searchlight",
              "answer": [
                0
              ]
            }
          ],
          "explanation": "*Crept* gives the fog a living action; boats *became* ghosts; *like* makes a simile.",
          "marks": 3
        },
        {
          "kind": "written",
          "id": "figurative-language.p-st-fog-2",
          "question": "Explain the effect of *swallowed the harbour*. [2]",
          "modelAnswer": "It personifies the fog as a huge creature eating the harbour.\nIt suggests the harbour disappeared completely and quickly, which feels threatening.",
          "marks": 2
        },
        {
          "kind": "written",
          "id": "figurative-language.p-st-fog-3",
          "question": "Explain the metaphor *Boats became ghosts*. [2]",
          "modelAnswer": "The boats look pale, faint and shapeless in the fog, like ghosts.\nIt creates an eerie, haunted atmosphere, as if the harbour has become unreal.",
          "marks": 2
        }
      ],
      "form": "structured"
    },
  ],
  // practice-bank:end
};
