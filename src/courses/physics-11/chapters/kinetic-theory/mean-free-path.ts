import type { Topic } from "../../schema";
import { ar } from "../shared";

export const meanFreePath: Topic = {
  id: "mean-free-path",
  title: "Mean free path",
  summary: "Gas molecules move at 500 m/s, so why does the smell of incense take minutes to cross a room?",
  minutes: 11,
  screens: [
    {
      type: "hook",
      messages: ["Someone lights an agarbatti across the room. Air molecules move at about 500 m/s, but you smell it only after a minute or so (with no breeze)."],
      question: {
        kind: "mcq",
        id: "mean-free-path.incense",
        question: "Why so slow?",
        options: [
          {
            text: "Each molecule collides billions of times a second, so it zigzags randomly instead of travelling straight",
            correct: true,
            feedback: "Yes. Between collisions a molecule moves only about a ten-thousandth of a millimetre. Its overall progress is a slow random walk.",
          },
          { text: "Scent molecules are much slower than air molecules", feedback: "They're somewhat slower, but still hundreds of m/s. Collisions are what slow the spread." },
          { text: "The smell has to be strong enough first", feedback: "Even when strong, it spreads slowly because of constant collisions." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "Picture one molecule of diameter $d$ moving through others. It hits any molecule whose centre comes within $d$ of its path: it sweeps out a cylinder of cross-section $\\pi d^2$.",
        "In length $l$ it sweeps a volume $\\pi d^2 l$. One collision happens when that volume contains one molecule: $n\\pi d^2 l = 1$. Allowing for the others moving too adds a factor $\\sqrt 2$.",
      ],
    },
    {
      type: "name-it",
      term: "Mean free path",
      statement:
        "The average distance a molecule travels between collisions. It is shorter in denser gases and for bigger molecules.",
      formula: "l = \\frac{1}{\\sqrt{2}\\,n\\pi d^2}",
    },
    {
      type: "derivation",
      title: "Mean free path",
      steps: [
        "Treat each molecule as a sphere of diameter $d$. Two molecules collide when their centres come within $d$ of each other.",
        "In time $\\Delta t$, a molecule moving at speed $v$ sweeps a cylinder of cross-section $\\pi d^2$ and length $v\\Delta t$. It hits every molecule whose centre lies inside: $n\\pi d^2v\\,\\Delta t$ collisions.",
        "Mean free path = distance travelled ÷ number of collisions $= \\frac{v\\Delta t}{n\\pi d^2 v\\Delta t} = \\frac{1}{n\\pi d^2}$.",
        "The other molecules are moving too. Using relative speeds adds a factor $\\sqrt 2$ to the bottom.",
      ],
      result: "l = \\frac{1}{\\sqrt 2\\,n\\pi d^2}",
    },
    {
      type: "predict",
      messages: ["Nitrogen at 300 K and 1 atm has $n \\approx 2.45 \\times 10^{25}$ m⁻³; take $d = 3.0 \\times 10^{-10}$ m."],
      question: {
        kind: "mcq",
        id: "mean-free-path.nitrogen",
        question: "Roughly what is the mean free path?",
        options: [
          { text: "About $1 \\times 10^{-7}$ m", correct: true, feedback: "Yes. $l = 1/(1.41 \\times 2.45 \\times 10^{25} \\times \\pi \\times 9 \\times 10^{-20}) \\approx 1.0 \\times 10^{-7}$ m, about 300 molecular diameters." },
          { text: "About $3 \\times 10^{-10}$ m", feedback: "That's the molecule's diameter. It travels much further between collisions." },
          { text: "About 1 mm", feedback: "Far too long at atmospheric pressure. Work it out: about $10^{-7}$ m." },
        ],
      },
      after: ["At about 500 m/s, that's roughly $5 \\times 10^9$ collisions every second."],
    },
    {
      type: "trap",
      messages: ["You double the pressure of a gas, keeping its temperature fixed."],
      question: {
        kind: "mcq",
        id: "mean-free-path.pressure",
        question: "What happens to the mean free path?",
        options: [
          { text: "It halves", correct: true, feedback: "Yes. At fixed $T$, $n \\propto P$, and $l \\propto 1/n$." },
          { text: "It doubles", feedback: "More molecules per volume means more frequent collisions: shorter path." },
          { text: "No change: the molecules are the same", feedback: "The molecules are the same, but they're packed twice as densely." },
        ],
      },
    },
    {
      type: "worked",
      problem: "A vacuum chamber holds nitrogen at $1.0 \\times 10^{-3}$ Pa and 300 K. Estimate the mean free path. ($d = 3.0 \\times 10^{-10}$ m, $k_B = 1.38 \\times 10^{-23}$ J K⁻¹)",
      steps: [
        "Number density: $n = \\frac{P}{k_BT} = \\frac{1.0 \\times 10^{-3}}{4.14 \\times 10^{-21}}$ $\\approx 2.4 \\times 10^{17}$ m⁻³.",
        "$l = \\frac{1}{\\sqrt2\\,n\\pi d^2} = \\frac{1}{1.41 \\times 2.4 \\times 10^{17} \\times 3.14 \\times 9.0 \\times 10^{-20}}$.",
        "The bottom works out to about 0.096 m⁻¹.",
      ],
      answer: "About 10 m: longer than the chamber, so molecules mostly hit the walls, not each other.",
    },
    {
      type: "explain-it",
      id: "mean-free-path.explain-vacuum",
      prompt: "In a high vacuum, the mean free path can be many metres. Why?",
      modelAnswer:
        "Mean free path is $l = 1/(\\sqrt{2}n\\pi d^2)$, inversely proportional to the number density $n$. In a high vacuum the pressure, and so $n$, is extremely small, so molecules are very far apart. A molecule can travel a long way, even farther than the size of its container, before meeting another one.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "1-mark",
          kind: "written",
          id: "mean-free-path.exam-define",
          question: "Define mean free path.",
          modelAnswer: "The average distance travelled by a gas molecule between two successive collisions.",
        },
        {
          format: "assertion-reason",
          kind: "mcq",
          id: "mean-free-path.exam-ar-diffusion",
          question:
            "**Assertion (A):** Gases diffuse much more slowly than the speeds of their molecules suggest.\n**Reason (R):** Gas molecules undergo very frequent collisions, so their paths are random zigzags.",
          options: ar(0, [
            "Correct. Collisions turn fast straight-line motion into a slow random walk.",
            "R is why diffusion is slow, so it does explain A.",
            "R is true: billions of collisions a second.",
            "A is true: smells take time to spread.",
          ]),
        },
        {
          format: "short-answer",
          kind: "written",
          id: "mean-free-path.exam-freq",
          question: "A gas molecule has a mean free path of $1.0 \\times 10^{-7}$ m and an average speed of 500 m s⁻¹. Find the average time between collisions and the collision frequency.",
          modelAnswer: "Time $= l/v$ $= 10^{-7}/500$ $= 2.0 \\times 10^{-10}$ s.\nFrequency $= 1/t$ $= 5.0 \\times 10^9$ collisions per second.",
        },
        {
          format: "challenge",
          kind: "mcq",
          id: "mean-free-path.exam-diameter",
          question: "Gas B's molecules have half the diameter of gas A's, at the same number density. B's mean free path is:",
          options: [
            { text: "4 times A's", correct: true, feedback: "Yes. $l \\propto 1/d^2$: halving $d$ multiplies $l$ by 4." },
            { text: "2 times A's", feedback: "$l$ depends on $d^2$, the target area." },
            { text: "Half of A's", feedback: "Smaller molecules are harder to hit, so the path gets longer." },
            { text: "The same", feedback: "Molecular size matters through $\\pi d^2$." },
          ],
        },
      ],
    },
    {
      type: "cheatsheet",
      definitions: [
        { term: "Mean free path", meaning: "Average distance a molecule travels between successive collisions." },
      ],
      formulas: [
        { tex: "l = \\frac{1}{\\sqrt{2}\\,n\\pi d^2}", note: "$n$ = number density, $d$ = molecular diameter.", units: "m" },
      ],
      points: [
        "Air at room conditions: $l \\sim 10^{-7}$ m; $\\sim 10^9$–$10^{10}$ collisions per second.",
        "$l \\propto 1/P$ at fixed $T$; $l \\propto 1/d^2$.",
        "Frequent collisions make diffusion slow.",
      ],
      mistakes: [
        "Don't forget the $\\sqrt 2$.",
        "Don't think raising pressure lengthens the mean free path.",
      ],
      examTips: [
        "Collision frequency = $\\bar v/l$.",
        "The $\\sqrt 2$ accounts for other molecules moving too.",
      ],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "mean-free-path.p-define",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "The mean free path of a gas molecule is",
      "options": [
        {
          "text": "the size of a molecule",
          "feedback": "That's its diameter."
        },
        {
          "text": "the average distance a molecule travels between successive collisions",
          "correct": true,
          "feedback": "That's the mean free path."
        },
        {
          "text": "the distance to the container wall",
          "feedback": "It's between collisions with any molecule."
        },
        {
          "text": "the average speed of the molecules",
          "feedback": "It's a distance."
        }
      ]
    },
    {
      "id": "mean-free-path.p-density",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "If the number of molecules per unit volume of a gas is doubled at the same temperature, the mean free path",
      "options": [
        {
          "text": "stays the same",
          "feedback": "The mean free path depends on the number density."
        },
        {
          "text": "becomes a quarter",
          "feedback": "It is inversely proportional to $n$, not $n^2$."
        },
        {
          "text": "doubles",
          "feedback": "More molecules means more collisions and shorter free paths."
        },
        {
          "text": "halves",
          "correct": true,
          "feedback": "$\\lambda = 1/(\\sqrt2\\,n\\pi d^2)$, so $\\lambda \\propto 1/n$."
        }
      ]
    },
    {
      "id": "mean-free-path.p-formula",
      "kind": "written",
      "marks": 2,
      "level": "difficult",
      "question": "Write the expression for the mean free path of a gas molecule. How does it depend on the number density and on the size of the molecules?",
      "modelAnswer": "The mean free path is $\\lambda = \\dfrac{1}{\\sqrt 2\\,n\\pi d^2}$, where $n$ is the number of molecules per unit volume and $d$ their diameter.\nIt is inversely proportional to the number density and to the square of the molecular diameter: denser gases and bigger molecules mean shorter free paths."
    },
    {
      "id": "mean-free-path.p-n2-stp",
      "kind": "written",
      "marks": 3,
      "level": "difficult",
      "question": "Estimate the mean free path of nitrogen molecules at STP, taking the molecular diameter as $3 \\times 10^{-10}$ m and $n = 2.7 \\times 10^{25}$ m⁻³. If the molecules move at about 500 m s⁻¹, about how many collisions does each make per second?",
      "modelAnswer": "The mean free path is $\\lambda = \\dfrac{1}{\\sqrt 2\\,n\\pi d^2} = \\dfrac{1}{1.41 \\times 2.7 \\times 10^{25} \\times 3.14 \\times 9 \\times 10^{-20}}$.\nThis gives $\\lambda \\approx 9 \\times 10^{-8}$ m, a few hundred times the size of a molecule.\nThe number of collisions per second is $v/\\lambda \\approx 500/9 \\times 10^{-8} \\approx 5 \\times 10^9$."
    },
    {
      "id": "mean-free-path.p-mfp-full",
      "kind": "written",
      "marks": 5,
      "level": "average",
      "question": "(a) Define mean free path. (b) Derive an approximate expression for it. (c) What factors does it depend on? (d) Molecules of a gas move at hundreds of metres per second. Why does a smell take a long time to spread across a room?",
      "modelAnswer": "(a) The mean free path is the average distance a molecule travels between two successive collisions.\n(b) A molecule of diameter $d$ collides with any molecule whose centre comes within $d$ of its path, so in time $t$ it sweeps a cylinder of volume $\\pi d^2vt$ and makes $n\\pi d^2vt$ collisions.\nThe distance per collision is then $1/(n\\pi d^2)$; allowing for the motion of the other molecules gives $\\lambda = \\dfrac{1}{\\sqrt 2\\,n\\pi d^2}$.\n(c) The mean free path is shorter when the gas is denser (larger $n$) and when the molecules are bigger (larger $d$).\n(d) Each molecule collides billions of times a second and keeps changing direction, so it moves in a zigzag and spreads only slowly."
    },
    {
      "id": "mean-free-path.p-ar-smell",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "**Assertion (A):** A smell takes a long time to spread across a still room.\n**Reason (R):** Gas molecules move slowly, at a few centimetres per second.",
      "options": [
        {
          "text": "Both A and R are true, and R is the correct explanation of A.",
          "feedback": "R is false."
        },
        {
          "text": "Both A and R are true, but R is not the correct explanation of A.",
          "feedback": "R is false: they move at hundreds of m s⁻¹."
        },
        {
          "text": "A is true, but R is false.",
          "correct": true,
          "feedback": "Correct. A is true because of frequent collisions, but R is false."
        },
        {
          "text": "Both A and R are false.",
          "feedback": "A is true."
        }
      ],
      "form": "assertion-reason"
    },
    {
      "id": "mean-free-path.p-ar-denser",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "**Assertion (A):** The mean free path of gas molecules increases when the gas is compressed.\n**Reason (R):** Compressing a gas reduces the number of molecules per unit volume.",
      "options": [
        {
          "text": "Both A and R are true, and R is the correct explanation of A.",
          "feedback": "Both are false."
        },
        {
          "text": "Both A and R are true, but R is not the correct explanation of A.",
          "feedback": "Both are false."
        },
        {
          "text": "A is true, but R is false.",
          "feedback": "A is false: compression increases $n$, shortening the path."
        },
        {
          "text": "Both A and R are false.",
          "correct": true,
          "feedback": "Correct. Both are false: compression raises $n$, and $\\lambda \\propto 1/n$."
        }
      ],
      "form": "assertion-reason"
    },
    {
      "id": "mean-free-path.p-case-mfp",
      "kind": "case",
      "marks": 4,
      "level": "difficult",
      "passage": "The mean free path of gas molecules is $\\lambda = \\dfrac{1}{\\sqrt2\\,n\\pi d^2}$, where $n$ is the number of molecules per unit volume and $d$ their diameter.",
      "parts": [
        {
          "kind": "mcq",
          "id": "mean-free-path.p-case-mfp-1",
          "question": "Doubling the number density changes $\\lambda$ by a factor of",
          "options": [
            {
              "text": "√2",
              "feedback": "It's $1/n$."
            },
            {
              "text": "1/4",
              "feedback": "It's $1/n$."
            },
            {
              "text": "1/2",
              "correct": true,
              "feedback": "$\\lambda \\propto 1/n$."
            },
            {
              "text": "2",
              "feedback": "More molecules, shorter path."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "mean-free-path.p-case-mfp-2",
          "question": "Molecules twice as large (diameter) have a mean free path",
          "options": [
            {
              "text": "half as long",
              "feedback": "It's $d^2$."
            },
            {
              "text": "twice as long",
              "feedback": "Bigger molecules collide more."
            },
            {
              "text": "a quarter as long",
              "correct": true,
              "feedback": "$\\lambda \\propto 1/d^2$."
            },
            {
              "text": "unchanged",
              "feedback": "It depends on d."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "mean-free-path.p-case-mfp-3",
          "question": "At STP, with $n \\approx 2.7 \\times 10^{25}$ m⁻³ and $d \\approx 3 \\times 10^{-10}$ m, $\\lambda$ is about",
          "options": [
            {
              "text": "1 m",
              "feedback": "Far too large."
            },
            {
              "text": "$9 \\times 10^{-12}$ m",
              "feedback": "Smaller than a molecule; check the arithmetic."
            },
            {
              "text": "$9 \\times 10^{-8}$ m",
              "correct": true,
              "feedback": "A few hundred molecular diameters."
            },
            {
              "text": "$3 \\times 10^{-10}$ m",
              "feedback": "That's the diameter."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "mean-free-path.p-case-mfp-4",
          "question": "Heating a sealed container of gas (fixed $n$) changes $\\lambda$",
          "options": [
            {
              "text": "making it longer",
              "feedback": "Fixed n means fixed λ."
            },
            {
              "text": "making it zero",
              "feedback": "It's unchanged."
            },
            {
              "text": "making it shorter",
              "feedback": "n doesn't change."
            },
            {
              "text": "not at all",
              "correct": true,
              "feedback": "It depends on n and d, not T."
            }
          ]
        }
      ]
    },
  ],
  // practice-bank:end
};
