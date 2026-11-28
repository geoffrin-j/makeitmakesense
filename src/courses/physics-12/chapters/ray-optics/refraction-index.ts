import type { Topic } from "../../schema";
import { ar } from "../shared";

export const refractionIndex: Topic = {
  id: "refraction-index",
  title: "Refraction and refractive index",
  summary: "A swimming pool always looks shallower than it is. Light bending at the surface tricks your eye.",
  minutes: 13,
  screens: [
    {
      type: "hook",
      messages: ["You look straight down into a clear pool, 2 m deep. It looks only about 1.5 m deep."],
      question: {
        kind: "mcq",
        id: "refraction-index.pool",
        question: "Why does it look shallower?",
        options: [
          {
            text: "Light from the bottom bends away from the normal as it leaves the water, so it seems to come from a higher point",
            correct: true,
            feedback: "Yes. Your eye traces the bent rays straight back, to an image above the real bottom.",
          },
          { text: "Water magnifies objects", feedback: "It's not magnification: rays bend at the surface, so the bottom's image is raised." },
          { text: "Light travels faster in water", feedback: "Light is slower in water, which is why it bends at the surface." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "When light crosses from one medium to another, part is reflected and part goes in, changing direction: **refraction**. The incident ray, the refracted ray and the normal all lie in one plane.",
        "Snell's law: for a given pair of media, $\\frac{\\sin i}{\\sin r}$ is constant. That constant is the refractive index of the second medium with respect to the first.",
      ],
    },
    {
      type: "name-it",
      term: "Snell's law and refractive index",
      statement:
        "$n_{21}$ is the refractive index of medium 2 with respect to medium 1. If $n_{21} > 1$, the ray bends **towards** the normal (medium 2 is optically denser); if $n_{21} < 1$, it bends away. Also $n_{12} = 1/n_{21}$ and $n_{32} = n_{31} \\times n_{12}$.",
      formula: "\\frac{\\sin i}{\\sin r} = n_{21} = \\frac{n_2}{n_1}",
    },
    {
      type: "predict",
      question: {
        kind: "mcq",
        id: "refraction-index.slab",
        question: "A ray passes through a parallel-sided glass slab in air. How does the ray leaving the slab compare with the one entering?",
        options: [
          {
            text: "Parallel to it, but shifted sideways",
            correct: true,
            feedback: "Yes. It bends in at the first face and bends back by the same amount at the second, so it emerges parallel, with a lateral shift.",
          },
          { text: "Along exactly the same line", feedback: "Only for normal incidence. Otherwise there's a sideways shift." },
          { text: "Bent towards the normal for good", feedback: "It bends back at the second face, ending parallel to the original direction." },
        ],
      },
    },
    {
      type: "name-it",
      term: "Apparent depth",
      statement:
        "Looking along the normal into a denser medium, an object at real depth $h_1$ appears at depth $h_2$, raised towards the surface. For viewing from air into a medium of refractive index $n$:",
      formula: "n = \\frac{\\text{real depth}}{\\text{apparent depth}} = \\frac{h_1}{h_2}",
    },
    {
      type: "chat",
      messages: [
        "Refraction in the atmosphere has a famous effect: the Sun is visible about 2 minutes before it actually rises above the horizon and about 2 minutes after it sets. Air gets denser towards the ground, so sunlight bends down towards us, making the Sun appear higher than it is.",
      ],
    },
    {
      type: "trap",
      messages: ["A coin lies at the bottom of a beaker of water (n = 4/3), 12 cm deep."],
      question: {
        kind: "mcq",
        id: "refraction-index.coin",
        question: "Viewed from directly above, how far does it appear to be raised?",
        options: [
          { text: "3 cm", correct: true, feedback: "Yes. Apparent depth = 12 ÷ (4/3) = 9 cm, so it appears raised by 12 − 9 = 3 cm." },
          { text: "9 cm", feedback: "9 cm is the apparent depth. The question asks how much it is raised: 12 − 9." },
          { text: "16 cm", feedback: "Dividing by n makes it shallower: 12 × 3/4 = 9 cm deep, raised by 3 cm." },
        ],
      },
    },
    {
      type: "worked",
      problem: "Light passes from water ($n_w = 1.33$) into glass ($n_g = 1.50$) at an angle of incidence of 45°. Find the angle of refraction.",
      steps: [
        "$n_w \\sin i = n_g \\sin r$ (Snell's law in the form $n_1 \\sin i = n_2 \\sin r$).",
        "$\\sin r = \\frac{1.33 \\times \\sin 45°}{1.50} = \\frac{1.33 \\times 0.707}{1.50}$ $\\approx 0.627$.",
        "$r = \\sin^{-1}(0.627) \\approx 38.8°$.",
      ],
      answer: "About 39°: the ray bends towards the normal entering the denser glass.",
    },
    {
      type: "explain-it",
      id: "refraction-index.explain-sun",
      prompt: "Explain why the Sun can be seen for a short time before it actually rises above the horizon.",
      modelAnswer:
        "The refractive index of the atmosphere increases towards the Earth's surface because the air is denser lower down. When the Sun is just below the horizon, its light bends gradually towards the normal as it passes through the layers of air, curving down towards the observer. The eye traces the light back along the direction it arrives from, so the Sun appears above the horizon about 2 minutes before it really rises (and remains visible about 2 minutes after it sets).",
    },
    {
      type: "exam",
      questions: [
        {
          format: "1-mark",
          kind: "written",
          id: "refraction-index.exam-define",
          question: "State Snell's law of refraction.",
          modelAnswer: "For a given pair of media and colour of light, the ratio of the sine of the angle of incidence to the sine of the angle of refraction is constant: $\\sin i/\\sin r = n_{21}$.",
        },
        {
          format: "assertion-reason",
          kind: "mcq",
          id: "refraction-index.exam-ar-pool",
          question:
            "**Assertion (A):** A pool of water appears shallower than it really is when viewed from above.\n**Reason (R):** Light from the bottom bends away from the normal as it passes from water into air.",
          options: ar(0, [
            "Correct. The raised image is formed by rays bending away from the normal.",
            "R is the reason.",
            "R is true.",
            "Both are true.",
          ]),
        },
        {
          format: "short-answer",
          kind: "written",
          id: "refraction-index.exam-relative",
          question: "The refractive indices of water and glass with respect to air are 4/3 and 3/2. Find the refractive index of glass with respect to water, and say in which direction a ray bends going from water into glass.",
          modelAnswer: "$n_{gw} = n_{ga}/n_{wa} = (3/2)/(4/3) = 9/8 = 1.125$.\nSince $n_{gw} > 1$, the ray bends towards the normal on entering the glass.",
        },
        {
          format: "challenge",
          kind: "mcq",
          id: "refraction-index.exam-tank",
          question: "A tank holds 20 cm of water (n = 4/3) with 9 cm of oil (n = 3/2) floating on it. Viewed from above, the bottom appears to be at a depth of:",
          options: [
            { text: "21 cm", correct: true, feedback: "Yes. Each layer appears as its thickness ÷ n: 20 × 3/4 + 9 × 2/3 = 15 + 6 = 21 cm." },
            { text: "29 cm", feedback: "That's the real depth. Each layer appears shallower." },
            { text: "23 cm", feedback: "Divide each layer by its own n: 15 + 6 = 21 cm." },
            { text: "19.3 cm", feedback: "Treat each layer separately: water 20 ÷ 4/3 = 15 cm, oil 9 ÷ 3/2 = 6 cm." },
          ],
        },
      ],
    },
    {
      type: "cheatsheet",
      definitions: [
        { term: "Refraction", meaning: "The change in direction of light as it passes obliquely from one medium to another." },
        { term: "Refractive index (n₂₁)", meaning: "The ratio sin i / sin r for light passing from medium 1 to medium 2; equal to n₂/n₁ and to v₁/v₂." },
        { term: "Lateral shift", meaning: "The sideways displacement of a ray that emerges parallel to its original direction after passing through a parallel-sided slab." },
      ],
      formulas: [
        { tex: "n_1\\sin i = n_2\\sin r", note: "Snell's law." },
        { tex: "n = \\frac{\\text{real depth}}{\\text{apparent depth}}", note: "Viewed normally from air." },
      ],
      points: [
        "Into a denser medium: bends towards the normal; into a rarer one: away from it.",
        "$n_{12} = 1/n_{21}$; $n_{32} = n_{31} \\times n_{12}$.",
        "Sun visible ~2 min before sunrise and after sunset (atmospheric refraction).",
      ],
      mistakes: ["Don't multiply by n for apparent depth: divide (viewed from the rarer medium).", "Don't forget the emergent ray from a slab is parallel to the incident ray."],
      examTips: ["For layered liquids, add each layer's apparent depth (thickness ÷ n)."],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "refraction-index.p-towards",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "A ray of light bends towards the normal when it passes",
      "options": [
        {
          "text": "into an optically rarer medium",
          "feedback": "Then it bends away from the normal."
        },
        {
          "text": "from glass into air",
          "feedback": "That's into a rarer medium: away from the normal."
        },
        {
          "text": "along the normal",
          "feedback": "Along the normal it doesn't bend at all."
        },
        {
          "text": "into an optically denser medium",
          "correct": true,
          "feedback": "Light slows down and bends towards the normal."
        }
      ]
    },
    {
      "id": "refraction-index.p-apparent",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "A mark at the bottom of a glass block 15 cm thick (n = 1.5) is viewed from directly above. Find its apparent depth and how much it appears raised.",
      "modelAnswer": "Apparent depth = real depth ÷ n = 15 ÷ 1.5 = 10 cm.\nSo the mark appears raised by 15 − 10 = 5 cm."
    },
    {
      "id": "refraction-index.p-sunrise",
      "kind": "written",
      "marks": 3,
      "level": "average",
      "question": "Explain why the Sun is visible before it actually rises, and why a ray passing through a glass slab emerges parallel to its original direction.",
      "modelAnswer": "The refractive index of the atmosphere increases closer to the Earth, so sunlight bends gradually towards the ground and the Sun appears higher than it really is.\nAs a result it is visible about 2 minutes before actual sunrise (and after sunset).\nIn a glass slab, the ray bends towards the normal at the first face and away from it by the same amount at the parallel second face, so it emerges parallel to the incident ray, only shifted sideways."
    },
    {
      "id": "refraction-index.p-ar-slab",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "**Assertion (A):** A ray of light passing obliquely through a parallel-sided glass slab emerges parallel to the incident ray.\n**Reason (R):** The ray is bent by equal and opposite amounts at the two parallel faces.",
      "options": [
        {
          "text": "Both A and R are true, and R is the correct explanation of A.",
          "correct": true,
          "feedback": "Correct. The net deviation is zero; only a lateral shift remains."
        },
        {
          "text": "Both A and R are true, but R is not the correct explanation of A.",
          "feedback": "R is the reason."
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
      "id": "refraction-index.p-layers",
      "kind": "written",
      "marks": 5,
      "level": "difficult",
      "question": "State Snell's law. A tank contains 12 cm of water (n = 4/3) with 6 cm of oil (n = 1.5) floating on it. Find the apparent depth of the bottom viewed from above, the refractive index of oil with respect to water, and the critical angle at the oil–water boundary for light going from oil into water.",
      "modelAnswer": "Snell's law states that sin i/sin r = n₂₁ is constant for a given pair of media and colour of light.\nEach layer appears shallower by its own refractive index: water 12 ÷ 4/3 = 9 cm and oil 6 ÷ 1.5 = 4 cm.\nSo the bottom appears to be 9 + 4 = 13 cm below the surface, instead of 18 cm.\nThe refractive index of oil with respect to water is n_ow = 1.5/(4/3) = 1.125.\nFor light going from oil into water, sin i_c = 1/1.125 = 0.889, so i_c ≈ 62.7°."
    },
  ],
  // practice-bank:end
};
