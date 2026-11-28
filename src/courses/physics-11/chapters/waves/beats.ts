import type { Topic } from "../../schema";
import { ar } from "../shared";

export const beats: Topic = {
  id: "beats",
  title: "Beats",
  summary: "Two slightly out-of-tune sitar strings make the sound swell and fade, wah-wah-wah. Musicians tune by making it stop.",
  minutes: 11,
  screens: [
    {
      type: "hook",
      messages: ["Two tuning forks, 256 Hz and 260 Hz, are struck together."],
      question: {
        kind: "mcq",
        id: "beats.forks",
        question: "What do you hear?",
        options: [
          {
            text: "One tone that gets louder and softer 4 times a second",
            correct: true,
            feedback: "Yes. The waves drift in and out of step: loud when in phase, soft when out. That's beats, at $260 - 256 = 4$ per second.",
          },
          { text: "Two separate notes, one slightly higher", feedback: "When frequencies are this close, the ear hears one tone that throbs in loudness." },
          { text: "A steady tone at 258 Hz", feedback: "The pitch is about 258 Hz, but its loudness swells and fades 4 times a second." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "Add $\\cos\\omega_1 t + \\cos\\omega_2 t$ and you get $2\\cos(\\omega_b t)\\cos(\\omega_a t)$, with $\\omega_a$ the average and $\\omega_b = (\\omega_1 - \\omega_2)/2$.",
        "You hear the average pitch, with a slowly changing amplitude. Loudness peaks whenever $|\\cos\\omega_b t| = 1$, which happens twice per cycle of $\\cos\\omega_b t$.",
      ],
    },
    {
      type: "name-it",
      term: "Beat frequency",
      statement:
        "When two sounds of slightly different frequencies are heard together, the loudness rises and falls at a rate equal to the difference of their frequencies.",
      formula: "\\nu_{beat} = |\\nu_1 - \\nu_2|",
    },
    {
      type: "derivation",
      title: "Beat frequency $\\nu_1 - \\nu_2$",
      steps: [
        "Two sounds of nearly equal frequencies reach your ear: $s = a\\cos\\omega_1t + a\\cos\\omega_2t$.",
        "Add them: $s = 2a\\cos\\left(\\frac{\\omega_1 - \\omega_2}{2}\\,t\\right)\\cos\\left(\\frac{\\omega_1 + \\omega_2}{2}\\,t\\right)$.",
        "The second factor is the tone you hear, at the average frequency. The first is a slowly changing amplitude.",
        "The slow factor has frequency $\\frac{\\nu_1 - \\nu_2}{2}$, and loudness peaks twice in each of its cycles (at $+1$ and $-1$). So the loudness rises and falls $\\nu_1 - \\nu_2$ times a second.",
      ],
      result: "\\nu_{beat} = \\nu_1 - \\nu_2",
    },
    {
      type: "trap",
      messages: ["A string A at 427 Hz and a string B give 5 beats per second. You tighten B slightly and the beats slow to 3 per second."],
      question: {
        kind: "mcq",
        id: "beats.sitar",
        question: "What was B's original frequency?",
        options: [
          {
            text: "422 Hz",
            correct: true,
            feedback: "Yes. B was either 422 or 432 Hz. Tightening raises its frequency; beats fell, so B moved towards 427: it was 422 Hz.",
          },
          { text: "432 Hz", feedback: "If B were 432, tightening would push it further from 427 and the beats would increase." },
          { text: "424 Hz", feedback: "That's where B ends up after tightening (3 beats). Originally it gave 5 beats." },
        ],
      },
    },
    {
      type: "predict",
      question: {
        kind: "mcq",
        id: "beats.tuning",
        question: "How does a musician use beats to tune a string to a reference note?",
        options: [
          { text: "Adjust the tension until the beats slow down and disappear", correct: true, feedback: "Yes. Zero beats means the two frequencies are equal." },
          { text: "Make the beats as fast as possible", feedback: "Faster beats mean a bigger mismatch." },
          { text: "Count beats per minute to find the note", feedback: "The beat rate gives only the difference. Tuning means making it zero." },
        ],
      },
    },
    {
      type: "worked",
      problem: "A tuning fork of unknown frequency gives 4 beats per second with a 256 Hz fork. A little wax is stuck on the unknown fork, which lowers its frequency, and now there are 6 beats per second. Find the unknown frequency.",
      steps: [
        "From the beats, it is either $256 + 4 = 260$ Hz or $256 - 4 = 252$ Hz.",
        "Wax lowers its frequency. If it were 260 Hz, lowering it would bring it closer to 256 and the beats would slow down.",
        "The beats speed up, so it must be moving away from 256: it started below.",
      ],
      answer: "252 Hz.",
    },
    {
      type: "explain-it",
      id: "beats.explain-why",
      prompt: "Explain in terms of phase why two slightly different frequencies produce a sound that waxes and wanes.",
      modelAnswer:
        "Because the frequencies differ slightly, one wave gradually gains on the other. At some moment they're in phase, crests coincide, and they add constructively: loud. A little later one has gained half a cycle, crests meet troughs, and they cancel: soft. Then they come back into phase. This drift in and out of step repeats $|\\nu_1 - \\nu_2|$ times each second.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "1-mark",
          kind: "written",
          id: "beats.exam-define",
          question: "What are beats?",
          modelAnswer: "The periodic rise and fall in loudness heard when two sounds of slightly different frequencies are superposed.",
        },
        {
          format: "assertion-reason",
          kind: "mcq",
          id: "beats.exam-ar-large",
          question:
            "**Assertion (A):** Beats are not heard when the two frequencies differ by, say, 50 Hz.\n**Reason (R):** The ear cannot follow loudness changes that are too rapid; they blend into a rough or separate tone.",
          options: ar(0, [
            "Correct. Beats are only distinct for small differences (roughly under 10 Hz).",
            "R is why, so it does explain A.",
            "R is true.",
            "A is true.",
          ]),
        },
        {
          format: "short-answer",
          kind: "written",
          id: "beats.exam-wax",
          question: "A 384 Hz tuning fork gives 6 beats per second with an unknown fork. Loading the unknown fork with a little wax makes the beats 4 per second. Find its frequency.",
          modelAnswer:
            "Unknown is 378 or 390 Hz. Wax lowers a fork's frequency. If it were 378, lowering it would increase the beats; they decreased, so it was 390 Hz (now 388 Hz, 4 beats).",
        },
        {
          format: "challenge",
          kind: "mcq",
          id: "beats.exam-pipes",
          question: "Two organ pipes sound 200 Hz and 205 Hz. How long is the gap between successive loud moments?",
          options: [
            { text: "0.2 s", correct: true, feedback: "Yes. Beat frequency 5 Hz, so one loud moment every $1/5$ s." },
            { text: "5 s", feedback: "5 is the beat frequency per second. The gap is its reciprocal." },
            { text: "0.005 s", feedback: "That's about one period of the tone itself. Beats are much slower." },
            { text: "0.1 s", feedback: "Loud moments come at the beat frequency, $|\\nu_1 - \\nu_2|$, not twice it." },
          ],
        },
      ],
    },
    {
      type: "cheatsheet",
      definitions: [
        { term: "Beats", meaning: "Periodic rise and fall of loudness when two sounds of slightly different frequency combine." },
      ],
      formulas: [
        { tex: "\\nu_{beat} = |\\nu_1 - \\nu_2|", note: "Beat frequency.", units: "Hz" },
      ],
      points: [
        "Heard distinctly only for small differences (under about 10 Hz).",
        "Tuning: adjust until beats vanish.",
        "Tightening a string raises its frequency; loading a fork with wax lowers it.",
      ],
      mistakes: [
        "Don't add the two frequencies; subtract.",
        "Don't forget wax lowers a fork's frequency and tightening raises a string's.",
      ],
      examTips: [
        "Two possible frequencies: use the change in beats to choose.",
        "Time between loud moments = $1/\\nu_{beat}$.",
      ],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "beats.p-beat-freq",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "Two tuning forks of 256 Hz and 260 Hz are sounded together. The number of beats heard per second is",
      "options": [
        {
          "text": "258",
          "feedback": "258 Hz is the average, the pitch you hear, not the beat rate."
        },
        {
          "text": "516",
          "feedback": "The beat frequency is the difference, not the sum."
        },
        {
          "text": "2",
          "feedback": "It is the full difference, 260 − 256."
        },
        {
          "text": "4",
          "correct": true,
          "feedback": "The beat frequency is the difference of the two frequencies."
        }
      ]
    },
    {
      "id": "beats.p-define",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "What are beats? How is the beat frequency related to the two frequencies?",
      "modelAnswer": "Beats are the regular rise and fall in loudness heard when two sounds of slightly different frequencies are heard together.\nThe number of beats per second equals the difference of the two frequencies, $\\nu_{beat} = |\\nu_1 - \\nu_2|$."
    },
    {
      "id": "beats.p-unknown",
      "kind": "written",
      "marks": 2,
      "level": "difficult",
      "question": "Fork A (256 Hz) gives 4 beats per second with fork B. When B is loaded with a little wax, the number of beats decreases. Find the frequency of B.",
      "modelAnswer": "Fork B must be either $256 + 4 = 260$ Hz or $256 - 4 = 252$ Hz.\nLoading with wax lowers B's frequency; the beats decrease only if B moves closer to 256 Hz, so B was 260 Hz."
    },
    {
      "id": "beats.p-derive",
      "kind": "written",
      "marks": 3,
      "level": "difficult",
      "question": "Using the principle of superposition, show that the beat frequency equals the difference of the two frequencies.",
      "modelAnswer": "Two waves of equal amplitude reach the ear: $s_1 = a\\cos\\omega_1t$ and $s_2 = a\\cos\\omega_2t$, so the resultant is $s = 2a\\cos\\left(\\dfrac{\\omega_1 - \\omega_2}{2}t\\right)\\cos\\left(\\dfrac{\\omega_1 + \\omega_2}{2}t\\right)$.\nThe ear hears the average frequency, with a slowly varying amplitude $2a\\cos\\left(\\dfrac{\\omega_1 - \\omega_2}{2}t\\right)$.\nThe loudness is greatest twice in each cycle of this cosine, so the number of beats per second is $\\nu_1 - \\nu_2$."
    },
    {
      "id": "beats.p-filing",
      "kind": "written",
      "marks": 5,
      "level": "difficult",
      "question": "(a) Explain how beats are formed. (b) A tuning fork of unknown frequency gives 5 beats per second with a 400 Hz fork. When the unknown fork's prong is filed slightly, it gives 3 beats per second. Find its original frequency. (c) How are beats used to tune musical instruments?",
      "modelAnswer": "(a) Two sounds of slightly different frequencies drift in and out of phase, so the resultant loudness rises and falls regularly; each rise is heard as a beat.\n(b) From 5 beats per second, the unknown frequency is either 405 Hz or 395 Hz.\nFiling a prong makes it lighter, so the fork's frequency increases.\nIf it were 405 Hz, raising it would increase the beats; since the beats fell to 3, it must have risen towards 400 Hz, so the original frequency was 395 Hz.\n(c) An instrument is sounded with a standard fork, and its string tension is adjusted until the beats slow down and disappear, when the two frequencies are equal."
    },
    {
      "id": "beats.p-ar-beats",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "**Assertion (A):** Beats are heard when two notes of slightly different frequency sound together.\n**Reason (R):** The beat frequency equals the difference of the two frequencies.",
      "options": [
        {
          "text": "Both A and R are true, and R is the correct explanation of A.",
          "feedback": "R is true, but it doesn't explain A. Beats are heard because the waves alternately reinforce and cancel."
        },
        {
          "text": "Both A and R are true, but R is not the correct explanation of A.",
          "correct": true,
          "feedback": "Correct. Both are true, but R doesn't explain A."
        },
        {
          "text": "A is true, but R is false.",
          "feedback": "R is true."
        },
        {
          "text": "Both A and R are false.",
          "feedback": "Both are true."
        }
      ],
      "form": "assertion-reason"
    },
    {
      "id": "beats.p-case-beats",
      "kind": "case",
      "marks": 4,
      "level": "easy",
      "passage": "Two tuning forks of 440 Hz and 444 Hz are sounded together. The sound swells and fades regularly; these are beats.",
      "parts": [
        {
          "kind": "mcq",
          "id": "beats.p-case-beats-1",
          "question": "The number of beats per second is",
          "options": [
            {
              "text": "2",
              "feedback": "444 − 440 = 4."
            },
            {
              "text": "884",
              "feedback": "It's the difference."
            },
            {
              "text": "4",
              "correct": true,
              "feedback": "444 − 440."
            },
            {
              "text": "442",
              "feedback": "That's the pitch heard."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "beats.p-case-beats-2",
          "question": "The pitch heard is about",
          "options": [
            {
              "text": "442 Hz",
              "correct": true,
              "feedback": "The average frequency."
            },
            {
              "text": "884 Hz",
              "feedback": "It's the average, not the sum."
            },
            {
              "text": "4 Hz",
              "feedback": "That's the beat rate."
            },
            {
              "text": "440 Hz",
              "feedback": "It's between the two."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "beats.p-case-beats-3",
          "question": "The time between two loudest sounds is",
          "options": [
            {
              "text": "4 s",
              "feedback": "1 ÷ 4 beats per second."
            },
            {
              "text": "0.5 s",
              "feedback": "1/4 = 0.25."
            },
            {
              "text": "1 s",
              "feedback": "4 beats each second."
            },
            {
              "text": "0.25 s",
              "correct": true,
              "feedback": "1/4 s."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "beats.p-case-beats-4",
          "question": "A musician tunes a string to a fork by adjusting until",
          "options": [
            {
              "text": "the beats are fastest",
              "feedback": "Fewer beats means closer frequencies."
            },
            {
              "text": "4 beats are heard",
              "feedback": "Zero beats when matched."
            },
            {
              "text": "the beats disappear",
              "correct": true,
              "feedback": "Then the frequencies are equal."
            },
            {
              "text": "the sound is loudest",
              "feedback": "Listen for the beats vanishing."
            }
          ]
        }
      ]
    },
  ],
  // practice-bank:end
};
