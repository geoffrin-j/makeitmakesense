import type { Topic } from "../../schema";
import { ar } from "../shared";

export const microscope: Topic = {
  id: "microscope",
  title: "The microscope",
  summary: "Bring an object closer and it looks bigger, until your eye can't focus. A lens lets you bring it closer still.",
  minutes: 15,
  screens: [
    {
      type: "hook",
      messages: ["Hold this text closer and closer to your eye. It looks bigger, but below about 25 cm it starts to blur."],
      question: {
        kind: "mcq",
        id: "microscope.near-point",
        question: "Why does a magnifying glass help?",
        options: [
          {
            text: "It lets the object sit much closer to the eye while forming an image at a distance the eye can focus on",
            correct: true,
            feedback: "Yes. The object subtends a bigger angle at the eye, which is what 'looks bigger' really means, but the image is at a comfortable distance.",
          },
          { text: "It makes the object physically larger", feedback: "The object doesn't change. The angle it subtends at the eye increases." },
          { text: "It collects more light", feedback: "Brightness isn't the point: the angle subtended at the eye increases." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "How big something looks depends on the **angle it subtends at the eye**. The closest distance at which a normal eye sees clearly is the **near point**, $D \\approx 25$ cm. So the largest angle you get without help is for the object at 25 cm.",
        "A **simple microscope** is a converging lens of short focal length. Place the object at or inside its focal length, and the lens forms a magnified, erect, virtual image.",
      ],
    },
    {
      type: "name-it",
      term: "Simple microscope (magnifier)",
      statement:
        "With the image at the near point D, the magnification is $m = 1 + \\frac{D}{f}$. With the object at F and the image at infinity (relaxed eye), the **angular magnification** is $m = \\frac{D}{f}$.",
      formula: "m = 1 + \\frac{D}{f} \\ \\text{(image at D)}, \\qquad m = \\frac{D}{f} \\ \\text{(image at } \\infty)",
    },
    {
      type: "derivation",
      title: "Magnifying power of a simple microscope",
      steps: [
        "Let the object of height $h$ be at distance $|u|$ inside the focal length, so the virtual image forms at the near point: $v = -D$.",
        "Thin lens formula: $\\frac{1}{-D} - \\frac{1}{u} = \\frac{1}{f}$, so $\\frac{1}{u} = -\\frac{1}{D} - \\frac{1}{f}$.",
        "Magnification: $m = \\frac{v}{u} = -D\\left(-\\frac{1}{D} - \\frac{1}{f}\\right) = 1 + \\frac{D}{f}$.",
        "With the object at F, the image is at infinity. The image subtends $\\theta_i = h/f$, while the object at the near point would subtend $\\theta_o = h/D$; the angular magnification is $\\theta_i/\\theta_o = D/f$.",
      ],
      result: "m = 1 + \\frac{D}{f}\\ (\\text{image at } D), \\qquad m = \\frac{D}{f}\\ (\\text{image at } \\infty)",
    },
    {
      type: "predict",
      question: {
        kind: "mcq",
        id: "microscope.simple-m",
        question: "A magnifier of focal length 5 cm forms an image at the near point (25 cm). Its magnification is:",
        options: [
          { text: "6", correct: true, feedback: "Yes. $1 + 25/5 = 6$." },
          { text: "5", feedback: "That's for the image at infinity: $D/f$. At the near point add 1." },
          { text: "1.2", feedback: "Divide D by f: 25/5 = 5, then add 1." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "A single lens can't give very large magnification (very short focal lengths are hard to make well). The **compound microscope** uses two converging lenses: an **objective** of short focal length near the object, and an **eyepiece** that the eye looks through.",
        "The objective forms a real, inverted, magnified image just inside the eyepiece's focal point. The eyepiece, acting as a simple magnifier, makes a further magnified virtual image of it. The final image is inverted relative to the object.",
      ],
    },
    {
      type: "name-it",
      term: "Magnifying power of a compound microscope",
      statement:
        "Total magnification $m = m_o m_e$. The objective's magnification is $m_o \\approx \\frac{L}{f_o}$, where the **tube length** L is the distance between the second focal point of the objective and the first focal point of the eyepiece. With the final image at infinity, $m_e = \\frac{D}{f_e}$:",
      formula: "m = \\frac{L}{f_o} \\times \\frac{D}{f_e}",
    },
    {
      type: "trap",
      messages: ["A microscope maker wants more magnification."],
      question: {
        kind: "mcq",
        id: "microscope.design",
        question: "Which change helps?",
        options: [
          { text: "Shorter focal lengths for both lenses", correct: true, feedback: "Yes. $m = \\frac{L}{f_o}\\frac{D}{f_e}$: smaller $f_o$ and $f_e$ give a larger m." },
          { text: "Longer focal length for the objective", feedback: "$f_o$ is in the denominator: longer $f_o$ means less magnification." },
          { text: "A shorter tube", feedback: "L is in the numerator: a shorter tube reduces the magnification." },
        ],
      },
    },
    {
      type: "worked",
      problem: "A compound microscope has an objective of focal length 1.0 cm and an eyepiece of focal length 2.5 cm, with a tube length of 15 cm. Find its magnifying power with the final image at infinity (D = 25 cm).",
      steps: [
        "$m_o = \\frac{L}{f_o} = \\frac{15}{1.0} = 15$.",
        "$m_e = \\frac{D}{f_e} = \\frac{25}{2.5} = 10$.",
        "$m = m_o m_e = 15 \\times 10$.",
      ],
      answer: "Magnifying power 150.",
    },
    {
      type: "explain-it",
      id: "microscope.explain-compound",
      prompt: "Explain how the image is formed in a compound microscope.",
      modelAnswer:
        "The object is placed just beyond the focal point of the objective, a converging lens of short focal length. The objective forms a real, inverted and magnified image of it inside the microscope tube. This image lies at or just within the focal point of the eyepiece, which acts as a simple magnifier and forms a large virtual image, at the near point or at infinity. The total magnification is the product of the magnifications of the objective and the eyepiece, and the final image is inverted relative to the object.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "1-mark",
          kind: "written",
          id: "microscope.exam-define",
          question: "Define the magnifying power of a simple microscope.",
          modelAnswer: "The ratio of the angle subtended at the eye by the image to the angle subtended by the object when placed at the near point (25 cm).",
        },
        {
          format: "assertion-reason",
          kind: "mcq",
          id: "microscope.exam-ar-short",
          question:
            "**Assertion (A):** The objective of a compound microscope has a short focal length.\n**Reason (R):** The magnification of the objective is approximately $L/f_o$.",
          options: ar(0, [
            "Correct. A short $f_o$ gives a large objective magnification.",
            "R is the reason.",
            "R is true.",
            "Both are true.",
          ]),
        },
        {
          format: "short-answer",
          kind: "written",
          id: "microscope.exam-simple",
          question: "A magnifying glass has a focal length of 10 cm. Find its magnification when the image is at (a) the near point, 25 cm, (b) infinity.",
          modelAnswer: "(a) $m = 1 + D/f = 1 + 25/10 = 3.5$.\n(b) $m = D/f = 25/10 = 2.5$.",
        },
        {
          format: "challenge",
          kind: "mcq",
          id: "microscope.exam-mo",
          question: "In a compound microscope the objective forms its image 16 cm away for an object 0.8 cm in front of it. The objective's magnification is:",
          options: [
            { text: "−20", correct: true, feedback: "Yes. $m_o = v/u = 16/(-0.8) = -20$: real and inverted." },
            { text: "+20", feedback: "The objective's image is real and inverted: m is negative." },
            { text: "−12.8", feedback: "Divide, don't multiply: 16 ÷ 0.8." },
            { text: "−0.05", feedback: "That's u/v. Use $m = v/u$." },
          ],
        },
      ],
    },
    {
      type: "cheatsheet",
      definitions: [
        { term: "Near point (D)", meaning: "The closest distance at which a normal eye sees an object clearly, about 25 cm." },
        { term: "Magnifying power", meaning: "The ratio of the angle subtended at the eye by the image to the angle subtended by the object at the near point." },
      ],
      formulas: [
        { tex: "m = 1 + \\frac{D}{f}", note: "Simple microscope, image at D." },
        { tex: "m = \\frac{D}{f}", note: "Simple microscope, image at infinity." },
        { tex: "m = m_o m_e \\approx \\frac{L}{f_o}\\cdot\\frac{D}{f_e}", note: "Compound microscope, final image at infinity." },
      ],
      points: [
        "Simple microscope: object inside F; virtual, erect, magnified image.",
        "Compound microscope: objective gives a real, inverted, magnified image; eyepiece magnifies it; final image inverted.",
        "Both lenses of short focal length; $f_o < f_e$.",
      ],
      mistakes: ["Don't forget the '1 +' when the image is at the near point."],
      examTips: ["Draw the ray diagram with both lenses and label the intermediate image."],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "microscope.p-ar-erect",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "**Assertion (A):** A simple microscope forms an erect image.\n**Reason (R):** The near point of a normal eye is about 25 cm.",
      "options": [
        {
          "text": "Both A and R are true, and R is the correct explanation of A.",
          "feedback": "Both are true, but the near point doesn't explain why the image is erect (the object is inside F)."
        },
        {
          "text": "Both A and R are true, but R is not the correct explanation of A.",
          "correct": true,
          "feedback": "Correct. Both are true, but R does not explain A."
        },
        {
          "text": "A is true, but R is false.",
          "feedback": "R is true."
        },
        {
          "text": "Both A and R are false.",
          "feedback": "A is true: the image is virtual and erect."
        }
      ],
      "form": "assertion-reason"
    },
    {
      "id": "microscope.p-magnifier",
      "kind": "written",
      "marks": 3,
      "level": "easy",
      "question": "A magnifying glass has a focal length of 5 cm. Find its magnifying power when the image is formed (a) at the near point (25 cm), (b) at infinity. Describe the image.",
      "modelAnswer": "(a) With the image at the near point, m = 1 + D/f = 1 + 25/5 = 6.\n(b) With the image at infinity, m = D/f = 25/5 = 5.\nIn both cases the image is virtual, erect and magnified."
    },
    {
      "id": "microscope.p-compound",
      "kind": "written",
      "marks": 5,
      "level": "easy",
      "question": "Explain the working of a compound microscope, write the expression for its magnifying power with the final image at infinity, and calculate it for f_o = 2 cm, f_e = 4 cm, tube length 16 cm (D = 25 cm).",
      "modelAnswer": "The objective, of short focal length, forms a real, inverted, magnified image of a small object placed just beyond its focus.\nThis image lies at the focal point of the eyepiece, which acts as a simple magnifier and forms the final image at infinity.\nThe magnifying power is m = m_o × m_e = (L/f_o)(D/f_e), where L is the tube length.\nHere m_o = 16/2 = 8 and m_e = 25/4 = 6.25.\nSo the magnifying power is 8 × 6.25 = 50, and the final image is inverted."
    },
    {
      "id": "microscope.p-compound-2",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "A compound microscope has f_o = 2 cm, f_e = 4 cm and tube length 16 cm. Find its magnifying power for the final image at infinity (D = 25 cm).",
      "modelAnswer": "m_o = L/f_o = 16/2 = 8 and m_e = D/f_e = 25/4 = 6.25.\nSo m = m_o × m_e = 8 × 6.25 = 50."
    },
    {
      "id": "microscope.p-case-micro",
      "kind": "case",
      "marks": 4,
      "level": "average",
      "passage": "A school microscope has an objective of focal length 1.5 cm and an eyepiece of focal length 5 cm. The tube length is 15 cm. Take D = 25 cm.",
      "parts": [
        {
          "kind": "mcq",
          "id": "microscope.p-case-micro-1",
          "question": "The magnification of the objective is about",
          "options": [
            {
              "text": "22.5",
              "feedback": "Divide L by f_o."
            },
            {
              "text": "5",
              "feedback": "That's D/f_e."
            },
            {
              "text": "10",
              "correct": true,
              "feedback": "L/f_o = 15/1.5."
            },
            {
              "text": "0.1",
              "feedback": "That's f_o/L."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "microscope.p-case-micro-2",
          "question": "With the final image at infinity, the total magnifying power is",
          "options": [
            {
              "text": "15",
              "feedback": "Multiply the two magnifications."
            },
            {
              "text": "500",
              "feedback": "m_e = 25/5 = 5."
            },
            {
              "text": "50",
              "correct": true,
              "feedback": "10 × 25/5."
            },
            {
              "text": "60",
              "feedback": "That's with the image at the near point."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "microscope.p-case-micro-3",
          "question": "With the final image at the near point, it becomes",
          "options": [
            {
              "text": "50",
              "feedback": "That's at infinity."
            },
            {
              "text": "60",
              "correct": true,
              "feedback": "10 × (1 + 25/5) = 10 × 6."
            },
            {
              "text": "40",
              "feedback": "It increases at the near point."
            },
            {
              "text": "51",
              "feedback": "Add 1 to m_e, not to the total."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "microscope.p-case-micro-4",
          "question": "The final image seen is",
          "options": [
            {
              "text": "real and inverted",
              "feedback": "The eyepiece forms a virtual image."
            },
            {
              "text": "real and erect",
              "feedback": "The final image is virtual."
            },
            {
              "text": "virtual and inverted",
              "correct": true,
              "feedback": "Inverted by the objective, kept so by the eyepiece."
            },
            {
              "text": "virtual and erect",
              "feedback": "The objective inverts it."
            }
          ]
        }
      ]
    },
    {
      "id": "microscope.p-halve",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "If the focal length of the objective of a compound microscope is halved (other things unchanged), its magnifying power",
      "options": [
        {
          "text": "becomes four times",
          "feedback": "Only f_o changed: factor 2."
        },
        {
          "text": "is unchanged",
          "feedback": "m depends on f_o."
        },
        {
          "text": "halves",
          "feedback": "f_o is in the denominator."
        },
        {
          "text": "doubles",
          "correct": true,
          "feedback": "m ∝ 1/f_o."
        }
      ]
    },
    {
      "id": "microscope.p-near-point",
      "kind": "written",
      "marks": 3,
      "level": "difficult",
      "question": "A compound microscope has f_o = 1.5 cm, f_e = 5 cm and tube length 15 cm. Find its magnifying power when the final image is at the near point (D = 25 cm).",
      "modelAnswer": "The objective magnification is m_o = L/f_o = 15/1.5 = 10.\nWith the final image at the near point, m_e = 1 + D/f_e = 1 + 25/5 = 6.\nSo the magnifying power is m = m_o × m_e = 10 × 6 = 60."
    },
    {
      "id": "microscope.p-derive-simple",
      "kind": "written",
      "marks": 5,
      "level": "difficult",
      "question": "Derive the magnifying power of a simple microscope when the image is at the near point, and give it for the image at infinity. Explain why a compound microscope is used for higher magnifications.",
      "modelAnswer": "The image is virtual and at the near point, so v = −D, and the lens formula gives 1/(−D) − 1/u = 1/f.\nSo 1/u = −1/D − 1/f, and the magnification is m = v/u = −D(−1/D − 1/f) = 1 + D/f.\nWith the object at F and the image at infinity, the angular magnification is m = D/f.\nA large m needs a very short focal length, which is hard to make without serious lens defects.\nA compound microscope multiplies two magnifications, m = (L/f_o)(D/f_e), so it gives high magnification with lenses of reasonable focal length."
    },
  ],
  // practice-bank:end
};
