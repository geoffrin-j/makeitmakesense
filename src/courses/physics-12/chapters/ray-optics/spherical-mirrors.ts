import type { Topic } from "../../schema";
import { ar } from "../shared";

export const sphericalMirrors: Topic = {
  id: "spherical-mirrors",
  title: "Reflection by spherical mirrors",
  summary: "A steel spoon shows you upside down in its bowl and the right way up on its back. A sign convention and f = R/2 explain both.",
  minutes: 13,
  screens: [
    {
      type: "hook",
      messages: ["Look into the bowl of a shiny steel spoon held at arm's length: you're upside down. Flip it over and look at the back: you're the right way up, and smaller."],
      question: {
        kind: "mcq",
        id: "spherical-mirrors.spoon",
        question: "What is the bowl of the spoon acting as?",
        options: [
          { text: "A concave mirror", correct: true, feedback: "Yes. The inside curves in, like a cave: a concave mirror. The back is a convex mirror." },
          { text: "A convex mirror", feedback: "The bowl curves inwards towards you: that's concave. The back is convex." },
          { text: "A plane mirror", feedback: "A plane mirror never turns you upside down. The bowl is curved: concave." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "Light travels in straight lines (**rays**) as long as the objects it meets are much larger than its wavelength. At a mirror, the angle of reflection equals the angle of incidence, measured from the **normal**; for a spherical mirror the normal at any point is along the radius, through the centre of curvature C.",
        "The middle of the mirror is the **pole** P; the line through P and C is the **principal axis**. We'll only use **paraxial** rays: rays close to the axis, making small angles with it.",
      ],
    },
    {
      type: "name-it",
      term: "Cartesian sign convention",
      statement:
        "Measure all distances from the **pole** (or the optical centre of a lens). Distances in the direction of the **incident light** are **positive**; against it, **negative**. Heights **above** the principal axis are positive, below are negative. With light coming from the left, an object in front of a mirror has a negative $u$.",
    },
    {
      type: "predict",
      question: {
        kind: "mcq",
        id: "spherical-mirrors.sign-f",
        question: "Light comes from the left. A concave mirror's focus lies in front of it, on the left. Is its focal length positive or negative?",
        options: [
          { text: "Negative", correct: true, feedback: "Yes. F is against the direction of incident light, so $f < 0$ for a concave mirror. A convex mirror's F is behind it: $f > 0$." },
          { text: "Positive", feedback: "Distances against the incident light are negative. F of a concave mirror is on the incoming side." },
          { text: "Neither: f has no sign", feedback: "Every distance gets a sign. For a concave mirror, F is on the incident side: negative." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "Paraxial rays parallel to the axis meet (concave) or seem to spread from (convex) one point: the **principal focus** F. Its distance from P is the **focal length** $f$.",
        "Why is F halfway to C? A ray parallel to the axis hits the mirror at M with angle of incidence θ to the normal MC. The reflected ray also makes θ with MC, so triangle MCF is isosceles: FM = FC. For small θ, FM ≈ FP, so FP = FC = R/2.",
      ],
    },
    {
      type: "name-it",
      term: "Focal length of a spherical mirror",
      statement: "For paraxial rays, the focal length is half the radius of curvature (same sign).",
      formula: "f = \\frac{R}{2}",
    },
    {
      type: "derivation",
      title: "f = R/2 for a spherical mirror",
      steps: [
        "Let a ray parallel to the principal axis strike a concave mirror at M. CM is the normal at M; let the angle of incidence be θ, so ∠MCP = θ.",
        "The reflected ray passes through F, making angle θ with the normal, so ∠MFP = 2θ.",
        "Draw MD perpendicular to the axis. In the small-angle (paraxial) limit, $\\tan\\theta \\approx \\theta = \\frac{MD}{CD}$ and $\\tan 2\\theta \\approx 2\\theta = \\frac{MD}{FD}$.",
        "So $\\frac{MD}{FD} = 2\\frac{MD}{CD}$, giving $FD = \\frac{CD}{2}$.",
        "For small apertures D is very close to P, so FD ≈ FP = $f$ and CD ≈ CP = $R$. Hence $f = R/2$.",
      ],
      result: "f = \\frac{R}{2}",
    },
    {
      type: "trap",
      messages: ["A shiny steel ball bearing has a radius of 1 cm. Its surface acts as a convex mirror."],
      question: {
        kind: "mcq",
        id: "spherical-mirrors.ball",
        question: "What is its focal length, by the sign convention?",
        options: [
          { text: "+0.5 cm", correct: true, feedback: "Yes. R = +1 cm (C is behind the surface, along the incident light), so $f = R/2 = +0.5$ cm." },
          { text: "−0.5 cm", feedback: "For a convex mirror both C and F lie behind the mirror, in the direction of the incident light: positive." },
          { text: "+1 cm", feedback: "That's R. The focal length is half of it." },
          { text: "+2 cm", feedback: "$f = R/2$, not $2R$." },
        ],
      },
    },
    {
      type: "worked",
      problem: "A concave make-up mirror has a radius of curvature of 36 cm, and a convex shop-security mirror has a radius of curvature of 3.0 m. Find each focal length with the Cartesian sign convention.",
      steps: [
        "Concave: the centre of curvature is in front, against the incident light, so $R = -36$ cm.",
        "$f = \\frac{R}{2} = -18$ cm: a real focus 18 cm in front.",
        "Convex: the centre of curvature is behind the mirror, so $R = +3.0$ m.",
        "$f = \\frac{R}{2} = +1.5$ m: a virtual focus behind the mirror.",
      ],
      answer: "−18 cm (concave) and +1.5 m (convex).",
    },
    {
      type: "explain-it",
      id: "spherical-mirrors.explain-sign",
      prompt: "State the Cartesian sign convention and use it to say why a concave mirror has a negative focal length and a convex mirror a positive one.",
      modelAnswer:
        "All distances are measured from the pole of the mirror. Distances measured in the direction of the incident light are positive and those against it are negative; heights above the principal axis are positive and below it negative. With light incident from the left, the focus of a concave mirror lies in front of the mirror, against the direction of the incident light, so f is negative. The focus of a convex mirror lies behind the mirror, in the direction of the incident light, so f is positive.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "1-mark",
          kind: "written",
          id: "spherical-mirrors.exam-f",
          question: "A concave mirror has a radius of curvature of 40 cm. Write its focal length with sign.",
          modelAnswer: "$f = R/2 = -40/2 = -20$ cm.",
        },
        {
          format: "assertion-reason",
          kind: "mcq",
          id: "spherical-mirrors.exam-ar-paraxial",
          question:
            "**Assertion (A):** The relation $f = R/2$ holds only for paraxial rays.\n**Reason (R):** The derivation uses the approximation $\\tan\\theta \\approx \\theta$, valid only for small angles.",
          options: ar(0, [
            "Correct. Rays far from the axis don't meet at exactly R/2.",
            "R is exactly why the result is limited to paraxial rays.",
            "R is true.",
            "Both are true.",
          ]),
        },
        {
          format: "short-answer",
          kind: "written",
          id: "spherical-mirrors.exam-derive",
          question: "Show that the focal length of a spherical mirror is half its radius of curvature.",
          modelAnswer:
            "A ray parallel to the axis strikes the mirror at M, where CM is the normal; the angle of incidence is θ, so ∠MCP = θ and the reflected ray through F makes ∠MFP = 2θ.\nWith MD perpendicular to the axis, for small angles θ = MD/CD and 2θ = MD/FD, so FD = CD/2.\nFor paraxial rays D is very close to P, so f = FP ≈ FD and R = CP ≈ CD, giving f = R/2.",
        },
        {
          format: "challenge",
          kind: "mcq",
          id: "spherical-mirrors.exam-water",
          question: "A concave mirror of focal length $f$ in air is immersed in water ($n = 1.33$). Its focal length becomes:",
          options: [
            { text: "$f$, unchanged", correct: true, feedback: "Yes. Reflection doesn't depend on the medium: $f = R/2$ depends only on the mirror's shape." },
            { text: "$1.33f$", feedback: "That would matter for a lens (refraction). A mirror only reflects." },
            { text: "$f/1.33$", feedback: "Reflection angles don't depend on refractive index; $f = R/2$ still." },
            { text: "infinite", feedback: "The mirror still focuses light at R/2." },
          ],
        },
      ],
    },
    {
      type: "cheatsheet",
      definitions: [
        { term: "Pole, centre of curvature, principal axis", meaning: "P is the centre of the mirror's surface; C is the centre of the sphere it is part of; the principal axis is the line through P and C." },
        { term: "Principal focus", meaning: "The point where paraxial rays parallel to the principal axis meet (concave) or appear to diverge from (convex) after reflection." },
        { term: "Paraxial rays", meaning: "Rays close to the principal axis, making small angles with it." },
      ],
      formulas: [{ tex: "f = \\frac{R}{2}", note: "Paraxial rays; same sign as R.", units: "m" }],
      points: [
        "Sign convention: measure from the pole; along incident light +, against −; above the axis +, below −.",
        "Concave mirror: f and R negative. Convex mirror: f and R positive.",
        "The normal at any point of a spherical mirror passes through C.",
      ],
      mistakes: ["Don't forget the sign of f.", "Don't use $f = R/2$ for wide rays far from the axis."],
      examTips: ["State the paraxial approximation in the derivation of f = R/2."],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "spherical-mirrors.p-f-concave",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "A concave mirror has a radius of curvature of 30 cm. Its focal length, with sign, is",
      "options": [
        {
          "text": "−60 cm",
          "feedback": "f = R/2, not 2R."
        },
        {
          "text": "+15 cm",
          "feedback": "A concave mirror's focus is on the incident side: negative."
        },
        {
          "text": "−15 cm",
          "correct": true,
          "feedback": "f = R/2, and the focus of a concave mirror is in front (negative)."
        },
        {
          "text": "−30 cm",
          "feedback": "That's R. f = R/2."
        }
      ]
    },
    {
      "id": "spherical-mirrors.p-focus",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "Define the principal focus of a concave mirror. How is its focal length related to its radius of curvature?",
      "modelAnswer": "The principal focus is the point on the principal axis where paraxial rays parallel to the axis meet after reflection from a concave mirror.\nIts focal length is half the radius of curvature: f = R/2."
    },
    {
      "id": "spherical-mirrors.p-ar-allrays",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "**Assertion (A):** The relation f = R/2 holds for paraxial rays.\n**Reason (R):** The relation f = R/2 holds equally for rays far from the principal axis.",
      "options": [
        {
          "text": "Both A and R are true, and R is the correct explanation of A.",
          "feedback": "R is false: wide rays focus closer to the mirror (spherical aberration)."
        },
        {
          "text": "Both A and R are true, but R is not the correct explanation of A.",
          "feedback": "R is false."
        },
        {
          "text": "A is true, but R is false.",
          "correct": true,
          "feedback": "Correct. A is true; R is false: the derivation uses small-angle approximations."
        },
        {
          "text": "Both A and R are false.",
          "feedback": "A is true."
        }
      ],
      "form": "assertion-reason"
    },
    {
      "id": "spherical-mirrors.p-real-convex",
      "kind": "written",
      "marks": 2,
      "level": "difficult",
      "question": "Can a convex mirror ever form a real image? Explain.",
      "modelAnswer": "Not of a real object, since the reflected rays always diverge.\nYes, if converging light falls on it, heading for a point behind the mirror within its focal length (a virtual object); the reflected rays then meet in front of the mirror and form a real image."
    },
  ],
  // practice-bank:end
};
