import type { Topic } from "../../schema";

export const cookies: Topic = {
  id: "cookies",
  title: "Cookies",
  summary: "You add trainers to a shopping basket, close the tab, come back the next day, and they're still there. Session and persistent cookies, and what they're used for.",
  minutes: 10,
  screens: [
    {
      type: "hook",
      messages: ["You add a pair of trainers to your basket on a shopping website, close the browser and come back tomorrow. The trainers are still in the basket."],
      question: {
        kind: "mcq",
        id: "cookies.basket",
        question: "How did the website remember?",
        options: [
          { text: "A cookie stored on your device holds the basket's details", correct: true, feedback: "Yes. A cookie is a small text file the website stores in your browser." },
          { text: "The website saved a photo of your screen", feedback: "Websites store small text files called cookies, not screenshots." },
          { text: "Your computer's RAM kept it", feedback: "RAM is cleared when the browser closes; a cookie can last longer." },
        ],
      },
    },
    {
      type: "name-it",
      term: "Cookie",
      statement: "A cookie is a small text file stored by a website on the user's device (by the browser). It holds data about the user's visit, which the website reads on later requests.",
    },
    {
      type: "chat",
      messages: [
        "**Session cookies** are temporary: they are stored only while the browser is open, and deleted when it closes. They're used, for example, to keep items in an online shopping cart while you browse, or to keep you logged in from page to page during one visit.",
        "**Persistent cookies** stay on the device after the browser closes, until they expire or are deleted. They're used to save login details, personal details and user preferences (language, theme), and to track browsing to show targeted adverts.",
      ],
    },
    {
      type: "predict",
      question: {
        kind: "mcq",
        id: "cookies.which",
        question: "A news website remembers your preferred language every time you visit, for months. Which kind of cookie is this?",
        options: [
          { text: "A persistent cookie", correct: true, feedback: "Yes. It survives after the browser closes." },
          { text: "A session cookie", feedback: "Session cookies are deleted when the browser closes." },
          { text: "It isn't a cookie; it's the router", feedback: "Preferences like this are stored in cookies." },
        ],
      },
    },
    {
      type: "trap",
      messages: ["A student says cookies are a type of virus."],
      question: {
        kind: "mcq",
        id: "cookies.virus",
        question: "Is that right?",
        options: [
          { text: "No: cookies are small text files, not programs, so they can't run or spread. But tracking cookies raise privacy concerns.", correct: true, feedback: "Yes. They can't infect a computer, but they can track what you do." },
          { text: "Yes: they copy themselves to other computers", feedback: "Cookies don't copy themselves; they're plain data files." },
          { text: "Yes: they delete your files", feedback: "Cookies can't delete files." },
          { text: "No: cookies are stored on the web server, not your device", feedback: "Cookies are stored on the user's device." },
        ],
      },
    },
    {
      type: "explain-it",
      id: "cookies.teach",
      prompt: "Teach it: explain the difference between session cookies and persistent cookies, with one use of each.",
      modelAnswer:
        "Both are small text files stored on the user's device by a website. A session cookie is temporary and is deleted when the browser is closed; it can be used to hold the items in an online shopping cart during a visit. A persistent cookie is kept after the browser is closed until it expires or the user deletes it; it can be used to store login details or user preferences so the website remembers them on the next visit.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "mcq",
          kind: "mcq",
          id: "cookies.exam-session",
          question: "When is a session cookie deleted?",
          options: [
            { text: "When the browser is closed", correct: true, feedback: "Yes." },
            { text: "After one year", feedback: "That could be a persistent cookie's expiry date." },
            { text: "Never", feedback: "Session cookies are temporary." },
            { text: "When the computer is switched on", feedback: "They're gone when the browser closes." },
          ],
        },
        {
          format: "structured",
          kind: "written",
          id: "cookies.exam-define",
          question: "State what is meant by a cookie. [1]",
          modelAnswer: "A small text file stored on the user's device by a website, holding data about the user and their visit.",
        },
        {
          format: "structured",
          kind: "written",
          id: "cookies.exam-uses",
          question: "Give three uses of cookies. [3]",
          modelAnswer: "Saving personal details or login details.\nTracking user preferences (e.g. language, theme).\nHolding items in an online shopping cart.",
        },
      ],
    },
    {
      type: "cheatsheet",
      definitions: [
        { term: "Cookie", meaning: "A small text file stored on the user's device by a website." },
        { term: "Session cookie", meaning: "Temporary; deleted when the browser is closed." },
        { term: "Persistent cookie", meaning: "Stays on the device after the browser closes, until it expires or is deleted." },
      ],
      points: [
        "Uses: saving personal details, tracking user preferences, holding items in a shopping cart, storing login details.",
        "Session: shopping cart during one visit, staying logged in between pages.",
        "Persistent: remembered logins, preferences, targeted advertising.",
      ],
      mistakes: [
        "Don't call cookies viruses or programs.",
        "Don't say cookies are stored on the web server.",
      ],
      examTips: [
        "Match the cookie type to the use: does it need to survive closing the browser?",
      ],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "cookies.p-def-cookie",
      "kind": "written",
      "marks": 1,
      "level": "easy",
      "question": "State what is meant by a cookie.",
      "modelAnswer": "A small text file that a website stores on the user's device.",
      "form": "definition"
    },
    {
      "id": "cookies.p-g-cookies",
      "kind": "grid",
      "marks": 4,
      "level": "easy",
      "question": "Tick (✓) one box in each row to show whether each describes a session cookie or a persistent cookie.",
      "columns": [
        "Session cookie",
        "Persistent cookie"
      ],
      "rows": [
        {
          "label": "Deleted when the browser is closed",
          "answer": [
            0
          ]
        },
        {
          "label": "Remembers login details for the next visit",
          "answer": [
            1
          ]
        },
        {
          "label": "Stays on the device until it expires",
          "answer": [
            1
          ]
        },
        {
          "label": "Holds items in a shopping cart during one visit",
          "answer": [
            0
          ]
        }
      ],
      "explanation": "Session cookies are temporary (one visit); persistent cookies stay after the browser closes.",
      "form": "table"
    },
    {
      "id": "cookies.p-short-uses",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "Give two ways an online shop might use persistent cookies.",
      "modelAnswer": "To store the user's login details so they don't have to log in again.\nTo remember the user's preferences (or to show adverts based on what they viewed).",
      "form": "short"
    },
  ],
  // practice-bank:end
};
