import type { Topic } from "../../schema";
import { ar } from "../shared";

export const pipeResonance: Topic = {
  id: "pipe-resonance",
  title: "Standing waves in pipes",
  summary: "Blow across a bottle and it hums. Add water and the note rises. An air column has its own harmonics.",
  minutes: 13,
  screens: [
    {
      type: "hook",
      messages: ["You blow across the mouth of an empty glass bottle and hear a low hum. Then you pour in some water and blow again."],
      question: {
        kind: "mcq",
        id: "pipe-resonance.bottle",
        question: "What happens to the note?",
        options: [
          {
            text: "It goes higher, because the air column is shorter",
            correct: true,
            feedback: "Yes. A shorter column fits a shorter wavelength, and so a higher frequency.",
          },
          { text: "It goes lower, because water is denser", feedback: "It's the air column that vibrates. Water just shortens it." },
          { text: "It stays the same", feedback: "The air column's length sets the note. Shorter column, higher note." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "Sound reflects at both ends of a pipe. At a **closed** end the air can't move, so there's a displacement **node**. At an **open** end the air moves freely: an **antinode** (very nearly).",
        "Fitting these conditions to the pipe's length gives two families of harmonics.",
      ],
    },
    {
      type: "name-it",
      term: "Harmonics of air columns",
      statement:
        "**Closed at one end** (node at the closed end, antinode at the open end): $L = (2n - 1)\\lambda/4$, so only **odd** harmonics. **Open at both ends** (antinodes at both): $L = n\\lambda/2$, so **all** harmonics.",
      formula: "\\nu_{\\text{closed}} = \\frac{(2n - 1)v}{4L}, \\qquad \\nu_{\\text{open}} = \\frac{n v}{2L}",
    },
    {
      type: "derivation",
      title: "Harmonics of closed and open pipes",
      steps: [
        "At a closed end the air can't move: a node. At an open end it moves freely: an antinode. (End corrections ignored.)",
        "Closed pipe: node at one end, antinode at the other. So $L$ is an odd number of quarter-wavelengths: $L = (2n - 1)\\frac{\\lambda}{4}$.",
        "So $\\nu = \\frac{(2n - 1)v}{4L}$: $\\frac{v}{4L}$, $\\frac{3v}{4L}$, $\\frac{5v}{4L}$… Only odd harmonics, 1 : 3 : 5.",
        "Open pipe: antinodes at both ends, so $L = n\\frac{\\lambda}{2}$ and $\\nu = \\frac{nv}{2L}$. All harmonics, 1 : 2 : 3. That's why open pipes, like a flute, sound richer.",
      ],
      result: "\\begin{gathered}\\nu_{\\text{closed}} = \\frac{(2n - 1)v}{4L} \\\\ \\nu_{\\text{open}} = \\frac{nv}{2L}\\end{gathered}",
    },
    {
      type: "predict",
      messages: ["A pipe 0.50 m long, sound at 340 m/s."],
      question: {
        kind: "mcq",
        id: "pipe-resonance.compare",
        question: "What are its fundamentals when open at both ends, and when closed at one end?",
        options: [
          { text: "340 Hz open; 170 Hz closed", correct: true, feedback: "Yes. Open: $v/2L = 340$ Hz. Closed: $v/4L = 170$ Hz, an octave lower." },
          { text: "170 Hz open; 340 Hz closed", feedback: "The closed pipe fits only a quarter-wavelength, so it's the lower one." },
          { text: "340 Hz in both cases", feedback: "Closing one end changes the boundary condition and halves the fundamental." },
        ],
      },
    },
    {
      type: "trap",
      messages: ["Your 0.50 m pipe closed at one end is held near a speaker playing 340 Hz."],
      question: {
        kind: "mcq",
        id: "pipe-resonance.missing",
        question: "Will it resonate?",
        options: [
          {
            text: "No: a closed pipe has only odd harmonics (170, 510, 850 Hz), and 340 Hz isn't one",
            correct: true,
            feedback: "Yes. 340 Hz would be the 'second harmonic', which a closed pipe can't support.",
          },
          { text: "Yes: 340 Hz is twice its fundamental", feedback: "Even multiples are missing in a closed pipe." },
          { text: "Yes: any pipe resonates with any frequency", feedback: "Resonance happens only at the pipe's natural frequencies." },
        ],
      },
    },
    {
      type: "worked",
      problem: "In a resonance-tube experiment (a tube closed at the bottom by water), a 500 Hz tuning fork first resonates when the air column is 17 cm long. Find the speed of sound, ignoring end correction.",
      steps: [
        "First resonance of a closed pipe is the fundamental: $L = \\frac{\\lambda}{4}$.",
        "$\\lambda = 4 \\times 0.17 = 0.68$ m.",
        "$v = \\nu\\lambda = 500 \\times 0.68$. The next resonance would come at $\\frac{3\\lambda}{4} = 51$ cm.",
      ],
      answer: "340 m s⁻¹.",
    },
    {
      type: "explain-it",
      id: "pipe-resonance.explain-odd",
      prompt: "Why does a pipe closed at one end produce only odd harmonics?",
      modelAnswer:
        "The closed end must be a displacement node and the open end an antinode. The distance from a node to the nearest antinode is $\\lambda/4$; each extra loop adds $\\lambda/2$. So the length must be $\\lambda/4$, $3\\lambda/4$, $5\\lambda/4$… i.e. $L = (2n - 1)\\lambda/4$. The frequencies are $v/4L$, $3v/4L$, $5v/4L$…: only odd multiples of the fundamental.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "1-mark",
          kind: "written",
          id: "pipe-resonance.exam-ratio",
          question: "Write the ratio of the first three harmonic frequencies for (a) a closed pipe, (b) an open pipe.",
          modelAnswer: "(a) 1 : 3 : 5. (b) 1 : 2 : 3.",
        },
        {
          format: "assertion-reason",
          kind: "mcq",
          id: "pipe-resonance.exam-ar-richer",
          question:
            "**Assertion (A):** An open pipe sounds richer than a closed pipe of the same fundamental frequency.\n**Reason (R):** An open pipe produces all harmonics, a closed pipe only odd ones.",
          options: ar(0, [
            "Correct. More overtones present gives a richer tone.",
            "R is why the tone is richer, so it does explain A.",
            "R is true.",
            "A is true.",
          ]),
        },
        {
          format: "short-answer",
          kind: "written",
          id: "pipe-resonance.exam-ncert",
          question: "A pipe 30.0 cm long is open at both ends. Which harmonic resonates with a 1.1 kHz source? Will it resonate if one end is closed? ($v = 330$ m s⁻¹)",
          modelAnswer:
            "Open: $\\nu_n = n(330)/(0.60) = 550n$ Hz, so 1100 Hz is the 2nd harmonic.\nClosed: $\\nu = (2n - 1)(330)/(1.20) = 275, 825, 1375$ Hz…; 1100 Hz isn't among them, so no resonance.",
        },
        {
          format: "challenge",
          kind: "mcq",
          id: "pipe-resonance.exam-tube",
          question: "In a resonance-tube experiment with a 512 Hz fork, resonance occurs at air-column lengths of 16.0 cm and 50.0 cm. The speed of sound is about:",
          options: [
            { text: "348 m/s", correct: true, feedback: "Yes. Successive resonances differ by $\\lambda/2$: $\\lambda = 0.68$ m, $v = 512 \\times 0.68 \\approx 348$ m/s." },
            { text: "328 m/s", feedback: "That uses $4 \\times 0.16$ m. The open-end correction makes that slightly off; use the difference, which is $\\lambda/2$." },
            { text: "174 m/s", feedback: "The difference 34 cm is half a wavelength, not a whole one." },
            { text: "1024 m/s", feedback: "Find $\\lambda$ first: $2 \\times 0.34$ m." },
          ],
        },
      ],
    },
    {
      type: "cheatsheet",
      definitions: [
        { term: "Normal modes", meaning: "The natural frequencies at which a string or air column can vibrate as a standing wave." },
        { term: "Fundamental (first harmonic)", meaning: "The lowest frequency of vibration of a system." },
        { term: "Harmonics", meaning: "Frequencies that are whole-number multiples of the fundamental frequency." },
      ],
      formulas: [
        { tex: "\\nu = \\frac{(2n - 1)v}{4L}", note: "Closed at one end: odd harmonics.", units: "Hz" },
        { tex: "\\nu = \\frac{nv}{2L}", note: "Open at both ends: all harmonics.", units: "Hz" },
      ],
      points: [
        "Closed end: displacement node; open end: antinode.",
        "Same length: closed pipe's fundamental is half the open pipe's.",
        "Successive resonance lengths in a resonance tube differ by $\\lambda/2$.",
      ],
      mistakes: [
        "Don't give a closed pipe even harmonics.",
        "Don't forget the open end is an antinode, not a node.",
      ],
      examTips: [
        "Check whether a frequency is an allowed harmonic before claiming resonance.",
        "Use the difference of resonance lengths to cancel the end correction.",
      ],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "pipe-resonance.p-closed-odd",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "A pipe closed at one end can produce",
      "options": [
        {
          "text": "only the odd harmonics",
          "correct": true,
          "feedback": "$\\nu = (2n - 1)v/4L$, so only 1st, 3rd, 5th… harmonics."
        },
        {
          "text": "only the fundamental",
          "feedback": "Higher (odd) harmonics are also possible."
        },
        {
          "text": "all harmonics",
          "feedback": "All harmonics occur in a pipe open at both ends."
        },
        {
          "text": "only the even harmonics",
          "feedback": "The closed end must be a node and the open end an antinode, which allows only odd multiples."
        }
      ]
    },
    {
      "id": "pipe-resonance.p-open-closed",
      "kind": "written",
      "marks": 2,
      "level": "difficult",
      "question": "A pipe open at both ends has a fundamental frequency of 300 Hz. What is the fundamental frequency of a pipe of the same length closed at one end?",
      "modelAnswer": "For an open pipe the fundamental is $v/2L$, and for a closed pipe it is $v/4L$, half as much.\nSo the closed pipe's fundamental frequency is 150 Hz."
    },
    {
      "id": "pipe-resonance.p-closed-harmonics",
      "kind": "written",
      "marks": 3,
      "level": "average",
      "question": "Show that a pipe of length $L$ closed at one end resonates at $\\nu = (2n - 1)v/4L$. Find the first three resonant frequencies for $L = 0.25$ m and $v = 340$ m s⁻¹.",
      "modelAnswer": "The closed end must be a displacement node and the open end an antinode, so the pipe holds an odd number of quarter-wavelengths: $L = (2n - 1)\\lambda/4$.\nSo the resonant frequencies are $\\nu = v/\\lambda = (2n - 1)v/4L$, which are only the odd harmonics.\nFor this pipe $v/4L = 340$ Hz, so the first three resonances are 340 Hz, 1020 Hz and 1700 Hz."
    },
    {
      "id": "pipe-resonance.p-resonance-tube",
      "kind": "written",
      "marks": 3,
      "level": "difficult",
      "question": "In a resonance-tube experiment with a 500 Hz tuning fork, the first resonance occurs at an air column of 16 cm and the second at 50 cm. Find the speed of sound and the end correction.",
      "modelAnswer": "Two successive resonances of a closed pipe are half a wavelength apart, so $\\lambda/2 = 50 - 16 = 34$ cm and $\\lambda = 68$ cm.\nThe speed of sound is $v = \\nu\\lambda = 500 \\times 0.68 = 340$ m s⁻¹.\nThe first resonance is at a quarter-wavelength, $\\lambda/4 = 17$ cm, which equals the column length plus the end correction, so the end correction is $17 - 16 = 1$ cm."
    },
    {
      "id": "pipe-resonance.p-pipes-full",
      "kind": "written",
      "marks": 5,
      "level": "average",
      "question": "(a) Derive the resonant frequencies of a pipe open at both ends and of a pipe closed at one end. (b) For a pipe 0.85 m long, with sound at 340 m s⁻¹, find the first three resonant frequencies in each case. (c) Which sounds richer, and why?",
      "modelAnswer": "(a) An open pipe has antinodes at both ends, so it holds a whole number of half-wavelengths: $\\nu = nv/2L$, giving all harmonics.\nA closed pipe has a node at the closed end and an antinode at the open end, so $\\nu = (2n - 1)v/4L$, giving only odd harmonics.\n(b) Closed: the fundamental is $340/(4 \\times 0.85) = 100$ Hz, so the first three resonances are 100 Hz, 300 Hz and 500 Hz.\nOpen: the fundamental is $340/(2 \\times 0.85) = 200$ Hz, so they are 200 Hz, 400 Hz and 600 Hz.\n(c) The open pipe sounds richer, because it produces all the harmonics, not only the odd ones."
    },
    {
      "id": "pipe-resonance.p-unison",
      "kind": "written",
      "marks": 5,
      "level": "difficult",
      "question": "A pipe 0.25 m long, closed at one end, sounds its fundamental. A string 0.4 m long, fixed at both ends, vibrates in its fundamental in unison with it. The speed of sound is 340 m s⁻¹ and the string's mass per unit length is 0.005 kg m⁻¹. Find (a) the frequency, (b) the wave speed on the string, (c) the tension. (d) What tension would be needed if the string's second harmonic were in unison with the pipe instead?",
      "modelAnswer": "(a) The fundamental of the closed pipe is $\\nu = v/4L = 340/1.0 = 340$ Hz.\n(b) The string's fundamental is $v_s/2L_s$, so the wave speed on it must be $v_s = 2 \\times 0.4 \\times 340 = 272$ m s⁻¹.\n(c) From $v_s = \\sqrt{T/\\mu}$, the tension is $T = \\mu v_s^2 = 0.005 \\times 272^2 \\approx 370$ N.\n(d) If the second harmonic matches, $2v_s/2L_s = 340$ Hz, so the wave speed is halved to 136 m s⁻¹.\nThe tension, proportional to $v_s^2$, is then a quarter as much, about 92.5 N."
    },
    {
      "id": "pipe-resonance.p-ar-odd",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "**Assertion (A):** A pipe closed at one end produces only odd harmonics.\n**Reason (R):** Both ends of a closed pipe are displacement antinodes.",
      "options": [
        {
          "text": "Both A and R are true, and R is the correct explanation of A.",
          "feedback": "R is false, so it can't explain A."
        },
        {
          "text": "Both A and R are true, but R is not the correct explanation of A.",
          "feedback": "R is false. The closed end is a node and the open end an antinode."
        },
        {
          "text": "A is true, but R is false.",
          "correct": true,
          "feedback": "Correct. A is true, but R is false. The closed end is a node and the open end an antinode."
        },
        {
          "text": "Both A and R are false.",
          "feedback": "A is true."
        }
      ],
      "form": "assertion-reason"
    },
    {
      "id": "pipe-resonance.p-case-pipes",
      "kind": "case",
      "marks": 4,
      "level": "average",
      "passage": "Air columns resonate at frequencies set by their ends: a closed end is a displacement node and an open end an antinode. Take the speed of sound as 340 m s⁻¹ and a pipe length of 0.5 m.",
      "parts": [
        {
          "kind": "mcq",
          "id": "pipe-resonance.p-case-pipes-1",
          "question": "Closed at one end, its fundamental is",
          "options": [
            {
              "text": "680 Hz",
              "feedback": "Use 4L = 2 m."
            },
            {
              "text": "170 Hz",
              "correct": true,
              "feedback": "v/4L = 340/2."
            },
            {
              "text": "340 Hz",
              "feedback": "That's the open pipe."
            },
            {
              "text": "85 Hz",
              "feedback": "v/4L = 170."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "pipe-resonance.p-case-pipes-2",
          "question": "The next resonance of the closed pipe is",
          "options": [
            {
              "text": "680 Hz",
              "feedback": "That's 4 × 170, not allowed."
            },
            {
              "text": "340 Hz",
              "feedback": "Closed pipes skip even harmonics."
            },
            {
              "text": "255 Hz",
              "feedback": "3 × 170 = 510."
            },
            {
              "text": "510 Hz",
              "correct": true,
              "feedback": "The third harmonic, 3 × 170."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "pipe-resonance.p-case-pipes-3",
          "question": "Open at both ends, its fundamental is",
          "options": [
            {
              "text": "85 Hz",
              "feedback": "v/2L."
            },
            {
              "text": "680 Hz",
              "feedback": "Use 2L = 1 m."
            },
            {
              "text": "170 Hz",
              "feedback": "That's closed."
            },
            {
              "text": "340 Hz",
              "correct": true,
              "feedback": "v/2L = 340/1."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "pipe-resonance.p-case-pipes-4",
          "question": "Which pipe gives a richer sound?",
          "options": [
            {
              "text": "Neither makes harmonics",
              "feedback": "Both do."
            },
            {
              "text": "The closed pipe",
              "feedback": "It lacks even harmonics."
            },
            {
              "text": "The open pipe",
              "correct": true,
              "feedback": "It has all harmonics."
            },
            {
              "text": "Both equally",
              "feedback": "Their harmonics differ."
            }
          ]
        }
      ]
    },
  ],
  // practice-bank:end
};
