import type { Topic } from "../../schema";

export const genres: Topic = {
  id: "genres",
  title: "Fiction genres: myths, legends, fables and more",
  summary: "Recognising kinds of story by their features: myths, legends, fables and folk tales, and modern genres such as adventure, mystery, fantasy, science fiction and historical fiction.",
  minutes: 13,
  screens: [
    {
      type: "hook",
      messages: ["A short story: a boastful hare races a slow tortoise, stops for a nap, and loses. The story ends: \"Slow and steady wins the race.\""],
      question: {
        kind: "mcq",
        id: "genres.hook",
        question: "What kind of story is it?",
        options: [
          { text: "A fable: animal characters and a moral at the end", correct: true, feedback: "Yes. Fables are short stories, often with animals, that teach a lesson." },
          { text: "A science-fiction story", feedback: "No future technology here." },
          { text: "A news report", feedback: "It's an invented story with a lesson." },
          { text: "A mystery", feedback: "There's no puzzle to solve." },
        ],
      },
    },
    {
      type: "name-it",
      term: "Genre",
      statement: "A genre is a type of story with typical features (setting, characters, plot patterns and purpose). Traditional genres include myths, legends, fables and folk tales; modern ones include adventure, mystery, fantasy, science fiction and historical fiction.",
    },
    {
      type: "chat",
      messages: [
        "**Myth:** an ancient story that explains the world (how the sun, rivers or seasons came to be), often with gods or supernatural beings.",
        "**Legend:** a story about a hero who may have been real, with deeds exaggerated over time. **Fable:** a short story, usually with animals, ending in a moral. **Folk tale:** a traditional story passed down by word of mouth, such as the West African trickster tales of Anansi the spider.",
        "**Modern genres:** adventure (danger, a quest), mystery (a puzzle or crime to solve), fantasy (magic, invented worlds), science fiction (future technology, space), historical (a real past period), realistic (everyday life).",
      ],
    },
    {
      type: "predict",
      question: {
        kind: "mcq",
        id: "genres.myth",
        question: "A story explains how the first fire was stolen from the gods and given to people. Which genre?",
        options: [
          { text: "A myth", correct: true, feedback: "Yes. It explains something about the world, with gods involved." },
          { text: "A fable", feedback: "No animal characters or moral." },
          { text: "Realistic fiction", feedback: "Gods aren't realistic." },
          { text: "A mystery", feedback: "No puzzle to solve." },
        ],
      },
    },
    {
      type: "trap",
      messages: ["A story is set on a spaceship and includes a stolen jewel that the captain must find."],
      question: {
        kind: "mcq",
        id: "genres.mixed",
        question: "Which genre is it?",
        options: [
          { text: "It mixes science fiction and mystery", correct: true, feedback: "Yes. Many stories combine genres; name the features of each." },
          { text: "Only science fiction", feedback: "The stolen jewel adds a mystery plot." },
          { text: "Only mystery", feedback: "The spaceship setting is science fiction." },
          { text: "A fable", feedback: "No moral or animal characters." },
        ],
      },
    },
    {
      type: "worked",
      problem: "Identify the genre and two clues: \"Long ago, when the moon still walked the earth, it quarrelled with the sun. That is why, to this day, they never share the sky.\"",
      steps: [
        "\"Long ago\" and a traditional storytelling voice suggest an old story.",
        "It explains something about nature: why the sun and moon appear at different times.",
        "The sun and moon act as characters: supernatural beings.",
      ],
      answer: "A myth: it explains a natural event (why the sun and moon don't share the sky), set long ago, with nature as characters.",
    },
    {
      type: "explain-it",
      id: "genres.teach",
      prompt: "Teach it: what is the difference between a myth, a legend and a fable?",
      modelAnswer:
        "A myth is an ancient story that explains something about the world, such as how the seasons began, often with gods or supernatural beings. A legend is about a hero who may have really lived, with their deeds exaggerated over time. A fable is a short story, usually with animal characters, that ends with a moral or lesson.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "sort",
          kind: "grid",
          id: "genres.exam-sort",
          question: "Which genre?",
          columns: ["Myth", "Fable", "Mystery", "Science fiction"],
          rows: [
            { label: "A fox learns that greed doesn't pay.", answer: [1] },
            { label: "A detective finds who stole the painting.", answer: [2] },
            { label: "How the river god created the first fish.", answer: [0] },
            { label: "Robots run a city on Mars.", answer: [3] },
          ],
          explanation: "Moral with animals = fable; puzzle = mystery; explaining the world with gods = myth; future technology = science fiction.",
        },
        {
          format: "tap",
          kind: "tap",
          id: "genres.exam-tap",
          question: "Tap the word that signals this is a fable.",
          text: "The ant worked all summer while the grasshopper sang. The [moral]: prepare today for tomorrow.",
          explanation: "A stated moral is the clearest sign of a fable.",
        },
        {
          format: "short-answer",
          kind: "written",
          id: "genres.exam-short",
          question: "Name two typical features of an adventure story. [2]",
          modelAnswer: "A journey, quest or mission, often to an unfamiliar place.\nDanger, challenges or obstacles that the hero must overcome (with fast-paced action).",
        },
      ],
    },
    {
      type: "cheatsheet",
      definitions: [
        { term: "Genre", meaning: "A type of story with typical features." },
        { term: "Myth", meaning: "An ancient story explaining the world, often with gods." },
        { term: "Legend", meaning: "A story about a possibly real hero, exaggerated over time." },
        { term: "Fable", meaning: "A short story, usually with animals, ending in a moral." },
        { term: "Folk tale", meaning: "A traditional story passed on by word of mouth." },
      ],
      points: [
        "Modern genres: adventure, mystery, fantasy, science fiction, historical, realistic.",
        "Identify a genre from its setting, characters, plot and purpose.",
        "Stories often mix genres.",
      ],
      mistakes: ["Don't name a genre without giving the features that show it."],
      examTips: ["When writing a story, choose a genre and use its features deliberately."],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "genres.p-gn-fable",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "Which feature is most typical of a fable?",
      "options": [
        {
          "text": "Real historical dates",
          "feedback": "That's historical fiction."
        },
        {
          "text": "A spaceship setting",
          "feedback": "That's science fiction."
        },
        {
          "text": "A detective",
          "feedback": "That's a mystery."
        },
        {
          "text": "A moral or lesson at the end",
          "correct": true,
          "feedback": "Yes. Fables teach a lesson, often through animal characters."
        }
      ]
    },
    {
      "id": "genres.p-gn-legend",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "How is a legend different from a myth?",
      "options": [
        {
          "text": "Myths are modern stories",
          "feedback": "Myths are ancient."
        },
        {
          "text": "There is no difference",
          "feedback": "They have different purposes and characters."
        },
        {
          "text": "Legends are always true",
          "feedback": "Legends exaggerate over time."
        },
        {
          "text": "A legend is about a hero who may have been real; a myth explains the world, often with gods",
          "correct": true,
          "feedback": "Yes."
        }
      ]
    },
    {
      "id": "genres.p-tap-scifi",
      "kind": "tap",
      "marks": 1,
      "level": "easy",
      "question": "Tap the word that shows this story is science fiction.",
      "text": "The children boarded the [spaceship] as the sun rose.",
      "explanation": "A spaceship is a typical science-fiction feature.",
      "form": "tap"
    },
    {
      "id": "genres.p-tap-myth",
      "kind": "tap",
      "marks": 2,
      "level": "difficult",
      "question": "Tap the two clues that this is a myth: when it is set, and a supernatural character.",
      "text": "[Long ago], the river [god] grew angry and flooded the land. That is why the river rises each spring.",
      "explanation": "An ancient setting and a god, in a story that explains a natural event, are signs of a myth.",
      "form": "tap"
    },
    {
      "id": "genres.p-short-mystery",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "Give two typical features of a mystery story. [2]",
      "modelAnswer": "A puzzle or crime to be solved.\nClues, suspects or a detective, with the answer revealed at the end.",
      "form": "short"
    },
  ],
  // practice-bank:end
};
