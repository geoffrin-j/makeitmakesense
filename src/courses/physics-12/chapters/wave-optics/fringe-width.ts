import type { Topic } from "../../schema";
import { ar } from "../shared";

export const fringeWidth: Topic = {
  id: "fringe-width",
  title: "Fringe width and the interference pattern",
  summary: "The spacing between bright stripes is set by three things you can change: the colour, the screen distance and the slit separation.",
  minutes: 13,
  screens: [
    {
      type: "hook",
      messages: ["In a double-slit experiment the fringes are too close together to count."],
      question: {
        kind: "mcq",
        id: "fringe-width.spread",
        question: "Which change spreads them out?",
        options: [
          { text: "Move the slits closer together", correct: true, feedback: "Yes. Fringe width β = λD/d: smaller d, wider fringes. Moving the screen back or using redder light also helps." },
          { text: "Move the screen closer", feedback: "That reduces D and squeezes the fringes together." },
          { text: "Use violet light instead of red", feedback: "Shorter λ gives narrower fringes." },
        ],
      },
    },
    {
      type: "name-it",
      term: "Fringe width",
      statement:
        "The distance between two neighbouring bright (or dark) fringes. From $x_n = n\\lambda D/d$, consecutive bright fringes differ by:",
      formula: "\\beta = x_{n+1} - x_n = \\frac{\\lambda D}{d}",
    },
    {
      type: "visual",
      visual: "ydse",
      caption: "Change the colour, slit separation and screen distance, and watch the fringe width change.",
    },
    {
      type: "predict",
      question: {
        kind: "mcq",
        id: "fringe-width.water",
        question: "The whole apparatus is immersed in water (n = 4/3). The fringe width:",
        options: [
          { text: "decreases to 3/4 of its value", correct: true, feedback: "Yes. The wavelength in water is λ/n, so β becomes β/n = ¾β." },
          { text: "increases to 4/3 of its value", feedback: "Light's wavelength shrinks in water, so the fringes get closer." },
          { text: "stays the same", feedback: "β depends on λ, which changes in water." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "With **white light**, each colour makes its own fringe pattern. At the centre all colours are bright together, so the central fringe is **white**. On either side, the closest fringes are coloured: violet (smallest β) appears first, red further out. After a few fringes the colours overlap and the screen looks evenly white.",
        "All fringes have equal width (for small angles), and in the ideal pattern equal brightness, since $I = 4I_0\\cos^2(\\pi x/\\beta)$.",
      ],
    },
    {
      type: "trap",
      messages: ["One slit is made a little wider, so it lets through more light than the other."],
      question: {
        kind: "mcq",
        id: "fringe-width.unequal",
        question: "What happens to the pattern?",
        options: [
          {
            text: "Same fringe width, but the dark fringes are no longer completely dark",
            correct: true,
            feedback: "Yes. Unequal amplitudes can't cancel completely: I_min = (a₁ − a₂)² > 0. The contrast falls; β = λD/d is unchanged.",
          },
          { text: "The fringes get wider", feedback: "β depends on λ, D, d, not the slit brightness." },
          { text: "The fringes disappear", feedback: "They remain, with poorer contrast." },
        ],
      },
    },
    {
      type: "worked",
      problem: "In a double-slit experiment with light of 500 nm, the slits are 0.25 mm apart and the screen is 1.5 m away. Find the fringe width. If the slit separation is halved and the screen moved to 1.0 m, what is the new fringe width?",
      steps: [
        "$\\beta = \\frac{\\lambda D}{d} = \\frac{500 \\times 10^{-9} \\times 1.5}{0.25 \\times 10^{-3}}$ $= 3.0 \\times 10^{-3}$ m.",
        "New: $\\beta' = \\frac{500 \\times 10^{-9} \\times 1.0}{0.125 \\times 10^{-3}}$ $= 4.0 \\times 10^{-3}$ m.",
      ],
      answer: "3.0 mm, then 4.0 mm.",
    },
    {
      type: "explain-it",
      id: "fringe-width.explain-white",
      prompt: "Describe the interference pattern obtained in Young's experiment with white light.",
      modelAnswer:
        "Each colour forms its own fringe pattern with fringe width β = λD/d. At the centre the path difference is zero for every colour, so all colours are bright together and the central fringe is white. On either side, coloured fringes appear: violet, with the smallest β, nearest the centre and red farthest out. After a few fringes the patterns of different colours overlap so much that the screen looks uniformly white.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "1-mark",
          kind: "written",
          id: "fringe-width.exam-d",
          question: "How does the fringe width change if the distance between the slits is doubled?",
          modelAnswer: "It is halved, since β = λD/d.",
        },
        {
          format: "assertion-reason",
          kind: "mcq",
          id: "fringe-width.exam-ar-white",
          question:
            "**Assertion (A):** With white light, the central fringe in Young's experiment is white.\n**Reason (R):** At the centre the path difference is zero for all wavelengths.",
          options: ar(0, [
            "Correct. Every colour is bright at the centre, so they combine to white.",
            "R explains A.",
            "R is true.",
            "Both are true.",
          ]),
        },
        {
          format: "short-answer",
          kind: "written",
          id: "fringe-width.exam-find-lambda",
          question: "In a double-slit experiment, the distance from the centre of one bright fringe to the centre of the 10th bright fringe after it is 12 mm, on a screen 1.5 m from slits 0.5 mm apart. Find the wavelength of the light.",
          modelAnswer: "Ten fringe widths make 12 mm, so β = 1.2 mm.\nλ = βd/D = 1.2 × 10⁻³ × 0.5 × 10⁻³/1.5 = 4.0 × 10⁻⁷ m = 400 nm.",
        },
        {
          format: "challenge",
          kind: "mcq",
          id: "fringe-width.exam-angular",
          question: "The angular width of a fringe (β/D) in Young's experiment is 0.20° for light of 600 nm. For light of 450 nm it is:",
          options: [
            { text: "0.15°", correct: true, feedback: "Yes. Angular width λ/d ∝ λ: 0.20 × 450/600." },
            { text: "0.27°", feedback: "Shorter wavelength gives a smaller angular width." },
            { text: "0.20°", feedback: "Angular width = λ/d depends on λ." },
            { text: "0.11°", feedback: "Scale linearly: 0.20 × 0.75." },
          ],
        },
      ],
    },
    {
      type: "cheatsheet",
      definitions: [{ term: "Fringe width", meaning: "The distance between two consecutive bright (or dark) fringes." }],
      formulas: [
        { tex: "\\beta = \\frac{\\lambda D}{d}", note: "Fringe width.", units: "m" },
        { tex: "\\theta = \\frac{\\beta}{D} = \\frac{\\lambda}{d}", note: "Angular fringe width." },
      ],
      points: [
        "β increases with λ and D, decreases with d.",
        "In a medium of index n, β becomes β/n.",
        "White light: white centre, coloured fringes (violet nearest), then uniform white.",
        "Unequal slit intensities: same β, poorer contrast.",
      ],
      mistakes: ["Don't confuse the fringe width (bright to next bright) with the distance of the nth fringe from the centre.", "Don't forget that β gets smaller in a denser medium."],
      examTips: ["Convert mm and nm to metres before substituting."],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "fringe-width.p-double-d",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "In Young's experiment, if the distance between the slits is doubled, the fringe width",
      "options": [
        {
          "text": "doubles",
          "feedback": "d is in the denominator."
        },
        {
          "text": "is halved",
          "correct": true,
          "feedback": "β = λD/d."
        },
        {
          "text": "becomes four times",
          "feedback": "β ∝ 1/d."
        },
        {
          "text": "is unchanged",
          "feedback": "β depends on d."
        }
      ]
    },
    {
      "id": "fringe-width.p-beta",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "In Young's experiment λ = 600 nm, d = 0.20 mm and D = 1.0 m. Find the fringe width. What is it if d is changed to 0.40 mm?",
      "modelAnswer": "β = λD/d = 600 × 10⁻⁹ × 1.0/(0.20 × 10⁻³) = 3.0 × 10⁻³ m = 3.0 mm.\nWith d = 0.40 mm the fringe width halves to 1.5 mm."
    },
    {
      "id": "fringe-width.p-water",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "Fringes 3.0 mm wide are formed in air. If the whole apparatus is immersed in water (n = 4/3), the fringe width becomes",
      "options": [
        {
          "text": "1.33 mm",
          "feedback": "Divide by n: 3.0/1.33."
        },
        {
          "text": "3.0 mm",
          "feedback": "β depends on λ in the medium."
        },
        {
          "text": "4.0 mm",
          "feedback": "λ decreases in water: β decreases."
        },
        {
          "text": "2.25 mm",
          "correct": true,
          "feedback": "β/n = 3.0 × 3/4."
        }
      ]
    },
    {
      "id": "fringe-width.p-ar-red",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "**Assertion (A):** Fringes become wider when red light is used instead of violet in Young's experiment.\n**Reason (R):** Fringe width is directly proportional to the wavelength.",
      "options": [
        {
          "text": "Both A and R are true, and R is the correct explanation of A.",
          "correct": true,
          "feedback": "Correct. Red has a longer wavelength."
        },
        {
          "text": "Both A and R are true, but R is not the correct explanation of A.",
          "feedback": "R explains A."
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
      "id": "fringe-width.p-white",
      "kind": "written",
      "marks": 3,
      "level": "average",
      "question": "Describe and explain the pattern seen in Young's experiment when white light is used.",
      "modelAnswer": "Each colour forms its own fringes, with fringe width β = λD/d depending on its wavelength.\nAt the centre the path difference is zero for all colours, so the central fringe is white.\nOn either side a few coloured fringes appear, violet (shortest λ) nearest the centre and red farthest; beyond them the colours overlap and the screen looks uniformly white."
    },
    {
      "id": "fringe-width.p-case-sodium",
      "kind": "case",
      "marks": 4,
      "level": "average",
      "passage": "Sodium light (λ = 589 nm) illuminates two slits 0.50 mm apart. Fringes are observed on a screen 1.2 m away.",
      "parts": [
        {
          "kind": "mcq",
          "id": "fringe-width.p-case-sodium-1",
          "question": "The fringe width is about",
          "options": [
            {
              "text": "0.14 mm",
              "feedback": "Check the powers of ten."
            },
            {
              "text": "14 mm",
              "feedback": "Check the powers of ten."
            },
            {
              "text": "1.4 mm",
              "correct": true,
              "feedback": "589 × 10⁻⁹ × 1.2/0.5 × 10⁻³ = 1.41 × 10⁻³ m."
            },
            {
              "text": "0.71 mm",
              "feedback": "Multiply by D = 1.2, not divide."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "fringe-width.p-case-sodium-2",
          "question": "The angular fringe width is about",
          "options": [
            {
              "text": "1.4 × 10⁻³ rad",
              "feedback": "That's β in metres; divide by D."
            },
            {
              "text": "0.12 rad",
              "feedback": "Check the powers of ten."
            },
            {
              "text": "1.2 × 10⁻³ rad",
              "correct": true,
              "feedback": "λ/d = 589 × 10⁻⁹/0.5 × 10⁻³."
            },
            {
              "text": "5.9 × 10⁻⁷ rad",
              "feedback": "That's λ."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "fringe-width.p-case-sodium-3",
          "question": "If the screen is moved to 2.4 m, the angular fringe width",
          "options": [
            {
              "text": "halves",
              "feedback": "λ/d is independent of D."
            },
            {
              "text": "becomes zero",
              "feedback": "It's unchanged."
            },
            {
              "text": "doubles",
              "feedback": "β doubles, but β/D doesn't change."
            },
            {
              "text": "is unchanged",
              "correct": true,
              "feedback": "λ/d doesn't depend on D."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "fringe-width.p-case-sodium-4",
          "question": "The distance between the central bright fringe and the 5th dark fringe is about",
          "options": [
            {
              "text": "7.1 mm",
              "feedback": "The 5th dark fringe is at 4.5β, not 5β."
            },
            {
              "text": "5.7 mm",
              "feedback": "That's 4β."
            },
            {
              "text": "1.4 mm",
              "feedback": "That's one fringe width."
            },
            {
              "text": "6.4 mm",
              "correct": true,
              "feedback": "(4 + ½)β = 4.5 × 1.41 mm."
            }
          ]
        }
      ]
    },
    {
      "id": "fringe-width.p-fw-full",
      "kind": "written",
      "marks": 5,
      "level": "average",
      "question": "Derive the fringe width in Young's experiment. How does it change if (a) the screen is moved away, (b) the apparatus is put in water, (c) the slits are moved closer? Calculate it for λ = 600 nm, d = 0.2 mm, D = 1 m.",
      "modelAnswer": "The path difference at x from the centre is xd/D, so bright fringes lie at x_n = nλD/d.\nThe fringe width is β = x_{n+1} − x_n = λD/d.\n(a) Moving the screen away increases D, so β increases; (b) in water the wavelength becomes λ/n, so β becomes β/n.\n(c) Moving the slits closer reduces d, so β increases.\nHere β = 600 × 10⁻⁹ × 1/(0.2 × 10⁻³) = 3 × 10⁻³ m = 3 mm."
    },
    {
      "id": "fringe-width.p-ar-equal",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "**Assertion (A):** In Young's experiment, all the fringes are of equal width.\n**Reason (R):** The fringe width depends on the order n of the fringe.",
      "options": [
        {
          "text": "Both A and R are true, and R is the correct explanation of A.",
          "feedback": "R is false: β = λD/d doesn't depend on n."
        },
        {
          "text": "Both A and R are true, but R is not the correct explanation of A.",
          "feedback": "R is false."
        },
        {
          "text": "A is true, but R is false.",
          "correct": true,
          "feedback": "Correct. A is true; R is false."
        },
        {
          "text": "Both A and R are false.",
          "feedback": "A is true."
        }
      ],
      "form": "assertion-reason"
    },
    {
      "id": "fringe-width.p-angular",
      "kind": "written",
      "marks": 3,
      "level": "difficult",
      "question": "In Young's experiment with light of 500 nm, the angular width of a fringe is 0.10°. Find the slit separation. What would the angular width be in water (n = 4/3)?",
      "modelAnswer": "The angular width is θ = λ/d, with θ = 0.10° = 1.745 × 10⁻³ rad.\nSo d = λ/θ = 500 × 10⁻⁹/1.745 × 10⁻³ ≈ 2.9 × 10⁻⁴ m (0.29 mm).\nIn water the wavelength is λ/n, so the angular width becomes 0.10° × 3/4 = 0.075°."
    },
  ],
  // practice-bank:end
};
