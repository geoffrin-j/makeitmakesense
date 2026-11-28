import type { Topic } from "../../schema";
import { ar } from "../shared";

export const sphericalSurface: Topic = {
  id: "spherical-surface",
  title: "Refraction at a spherical surface",
  summary: "A curved boundary between air and glass forms images all by itself. It's the building block of every lens.",
  minutes: 14,
  screens: [
    {
      type: "hook",
      messages: ["A small fish swims at the centre of a spherical glass bowl full of water. You look at it from the side."],
      question: {
        kind: "mcq",
        id: "spherical-surface.fishbowl",
        question: "How does the fish look compared with its real size?",
        options: [
          {
            text: "Larger, because the curved water surface bends the light like a lens",
            correct: true,
            feedback: "Yes. A single curved boundary between two media can form an image. Here it magnifies the fish.",
          },
          { text: "Exactly its real size, since it's at the centre", feedback: "Rays from the centre do pass straight out, but the image is still magnified (by the factor n)." },
          { text: "Smaller", feedback: "A convex water surface magnifies objects inside it." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "Take a convex spherical surface of radius $R$ separating medium 1 ($n_1$) from medium 2 ($n_2$), with its centre of curvature C in medium 2. A point object O sits on the axis in medium 1.",
        "A paraxial ray from O hits the surface at N; the normal there is along NC. Applying Snell's law at N, and treating all angles as small, links the object distance $u$, the image distance $v$ and $R$.",
      ],
    },
    {
      type: "name-it",
      term: "Refraction at a spherical surface",
      statement: "For paraxial rays, with all distances signed by the Cartesian convention (light travelling from medium 1 to medium 2):",
      formula: "\\frac{n_2}{v} - \\frac{n_1}{u} = \\frac{n_2 - n_1}{R}",
    },
    {
      type: "derivation",
      title: "Refraction at a convex spherical surface",
      steps: [
        "O is a point object on the axis, I its image, C the centre of curvature; N is where a ray from O meets the surface, and NM is perpendicular to the axis. Let ∠NOM = α, ∠NCM = β, ∠NIM = γ.",
        "For paraxial rays: $\\alpha \\approx \\frac{MN}{OM}$, $\\beta \\approx \\frac{MN}{MC}$, $\\gamma \\approx \\frac{MN}{MI}$.",
        "In triangle NOC, the exterior angle is $i = \\alpha + \\beta$. In triangle NCI, $\\beta = r + \\gamma$, so $r = \\beta - \\gamma$.",
        "Snell's law for small angles: $n_1 i = n_2 r$, so $n_1(\\alpha + \\beta) = n_2(\\beta - \\gamma)$.",
        "Substitute: $n_1\\left(\\frac{MN}{OM} + \\frac{MN}{MC}\\right) = n_2\\left(\\frac{MN}{MC} - \\frac{MN}{MI}\\right)$, which gives $\\frac{n_1}{OM} + \\frac{n_2}{MI} = \\frac{n_2 - n_1}{MC}$.",
        "M is very close to the pole, so with signs $OM = -u$, $MI = +v$, $MC = +R$: $-\\frac{n_1}{u} + \\frac{n_2}{v} = \\frac{n_2 - n_1}{R}$.",
      ],
      result: "\\frac{n_2}{v} - \\frac{n_1}{u} = \\frac{n_2 - n_1}{R}",
    },
    {
      type: "predict",
      messages: ["Put $R = \\infty$ (a flat surface) and look from air ($n_2 = 1$) at an object in water ($n_1 = n$)."],
      question: {
        kind: "mcq",
        id: "spherical-surface.flat",
        question: "What does the formula reduce to?",
        options: [
          {
            text: "$v = u/n$: the object appears closer to the surface, as in apparent depth",
            correct: true,
            feedback: "Yes. $\\frac{1}{v} - \\frac{n}{u} = 0$ gives $v = u/n$: real depth ÷ n. One formula covers both.",
          },
          { text: "$v = nu$: the object looks deeper", feedback: "Solve $\\frac{1}{v} = \\frac{n}{u}$: $v = u/n$, smaller than $u$." },
          { text: "No image forms at a flat surface", feedback: "A flat surface still forms a virtual image: the apparent depth." },
        ],
      },
    },
    {
      type: "trap",
      messages: ["A glass rod (n = 1.5) has one end ground into a convex hemisphere of radius 5 cm. A point object is 20 cm in front of it, in air."],
      question: {
        kind: "mcq",
        id: "spherical-surface.rod",
        question: "Where is the image?",
        options: [
          { text: "30 cm inside the rod (real)", correct: true, feedback: "Yes. $\\frac{1.5}{v} = \\frac{0.5}{5} + \\frac{1}{-20} = 0.1 - 0.05 = 0.05$, so $v = 30$ cm." },
          { text: "6 cm inside the rod", feedback: "Keep $u = -20$ cm: $\\frac{1}{u}$ is negative, so $\\frac{1.5}{v} = 0.1 - 0.05$." },
          { text: "20 cm inside the rod", feedback: "Solve $\\frac{1.5}{v} = 0.05$: $v = 30$ cm." },
        ],
      },
    },
    {
      type: "worked",
      problem: "One end of a long glass rod (n = 1.5) is ground into a convex surface of radius 8 cm. A small bulb in air is placed on the axis (a) 40 cm and (b) 10 cm from the surface. Where is the image each time?",
      steps: [
        "Light goes from air ($n_1 = 1$) into glass ($n_2 = 1.5$); $R = +8$ cm.",
        "(a) $u = -40$ cm: $\\frac{1.5}{v} = \\frac{0.5}{8} - \\frac{1}{40}$ $= 0.0625 - 0.025$ $= 0.0375$.",
        "$v = +40$ cm: a real image inside the rod, 40 cm from the surface.",
        "(b) $u = -10$ cm: $\\frac{1.5}{v} = 0.0625 - 0.1$ $= -0.0375$.",
        "$v = -40$ cm: a virtual image on the air side, 40 cm from the surface.",
      ],
      answer: "(a) Real, 40 cm inside the rod; (b) virtual, 40 cm in front of the surface.",
    },
    {
      type: "explain-it",
      id: "spherical-surface.explain-paraxial",
      prompt: "Why is the formula for refraction at a spherical surface valid only for paraxial rays?",
      modelAnswer:
        "The derivation replaces the angles by their tangents (α ≈ MN/OM and so on), treats the foot M of the perpendicular as coinciding with the pole, and uses Snell's law in the small-angle form n₁i = n₂r. These approximations are accurate only when the rays are close to the axis and make small angles with it. For wider rays the image is blurred and the formula no longer holds exactly.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "1-mark",
          kind: "written",
          id: "spherical-surface.exam-formula",
          question: "Write the relation between object distance, image distance and radius of curvature for refraction at a spherical surface.",
          modelAnswer: "$\\frac{n_2}{v} - \\frac{n_1}{u} = \\frac{n_2 - n_1}{R}$, for light going from medium 1 to medium 2.",
        },
        {
          format: "assertion-reason",
          kind: "mcq",
          id: "spherical-surface.exam-ar-flat",
          question:
            "**Assertion (A):** The apparent-depth relation can be obtained from the formula for refraction at a spherical surface.\n**Reason (R):** A flat surface is a spherical surface with an infinite radius of curvature.",
          options: ar(0, [
            "Correct. Putting R = ∞ makes the right side zero and gives v = u/n.",
            "R is how A is obtained.",
            "R is true.",
            "Both are true.",
          ]),
        },
        {
          format: "short-answer",
          kind: "written",
          id: "spherical-surface.exam-bubble",
          question: "A small air bubble inside a glass sphere (n = 1.5, radius 10 cm) is 4 cm from the surface nearest the viewer, along the diameter. Where does it appear to be? (Light travels from glass to air; $R = -10$ cm.)",
          modelAnswer:
            "Here $n_1 = 1.5$, $n_2 = 1$, $u = -4$ cm, $R = -10$ cm: $\\frac{1}{v} = \\frac{1 - 1.5}{-10} + \\frac{1.5}{-4} = 0.05 - 0.375 = -0.325$.\nSo $v \\approx -3.1$ cm: the bubble appears about 3.1 cm inside the surface (a virtual image).",
        },
        {
          format: "challenge",
          kind: "mcq",
          id: "spherical-surface.exam-parallel",
          question: "Parallel rays in air fall on a convex glass surface (n = 1.5, R = 10 cm). They meet inside the glass at:",
          options: [
            { text: "30 cm", correct: true, feedback: "Yes. With $u = \\infty$: $\\frac{1.5}{v} = \\frac{0.5}{10}$, so $v = 30$ cm." },
            { text: "20 cm", feedback: "That's the lens-maker style $R/(n-1)$ without the factor $n_2$. Here $v = n_2R/(n_2 - n_1)$." },
            { text: "10 cm", feedback: "That's R. Solve $1.5/v = 0.05$." },
            { text: "15 cm", feedback: "Solve $1.5/v = 0.05$: 30 cm." },
          ],
        },
      ],
    },
    {
      type: "cheatsheet",
      formulas: [{ tex: "\\frac{n_2}{v} - \\frac{n_1}{u} = \\frac{n_2 - n_1}{R}", note: "Light from medium 1 to 2; paraxial rays; signed distances." }],
      points: [
        "Derived from Snell's law with small-angle approximations, i = α + β and r = β − γ.",
        "R = ∞ (flat surface) gives the apparent-depth relation v = u/n.",
        "For parallel incident rays, the focal point is at v = n₂R/(n₂ − n₁).",
      ],
      mistakes: ["Don't swap n₁ and n₂: n₁ is the medium the light comes from.", "Don't forget the sign of R (positive if C is on the outgoing side)."],
      examTips: ["Draw the diagram with O, N, M, C, I and label α, β, γ before writing the steps."],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "spherical-surface.p-flat",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "Putting R = ∞ in the formula for refraction at a spherical surface gives the relation for",
      "options": [
        {
          "text": "the mirror equation",
          "feedback": "That's for reflection."
        },
        {
          "text": "the lens maker's formula",
          "feedback": "That needs two curved surfaces."
        },
        {
          "text": "apparent depth at a plane surface",
          "correct": true,
          "feedback": "v = u/n for viewing from air."
        },
        {
          "text": "the critical angle",
          "feedback": "That comes from sin r = 1 in Snell's law."
        }
      ]
    },
    {
      "id": "spherical-surface.p-parallel",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "Parallel rays in air fall on the convex surface of a long glass rod (n = 1.5, R = 12 cm). Where do they meet inside the glass?",
      "modelAnswer": "With u = ∞, n₂/v = (n₂ − n₁)/R gives 1.5/v = 0.5/12.\nSo v = 1.5 × 12/0.5 = 36 cm inside the rod."
    },
    {
      "id": "spherical-surface.p-case-rod",
      "kind": "case",
      "marks": 4,
      "level": "average",
      "passage": "One end of a long glass rod (n = 1.5) is ground into a convex hemispherical surface of radius 10 cm. A small lamp is placed on the axis in air in front of this end. Use n₂/v − n₁/u = (n₂ − n₁)/R.",
      "parts": [
        {
          "kind": "mcq",
          "id": "spherical-surface.p-case-rod-1",
          "question": "With the lamp 30 cm from the surface, the image forms inside the rod at",
          "options": [
            {
              "text": "45 cm",
              "feedback": "Remember the factor 1.5 on the left."
            },
            {
              "text": "30 cm",
              "feedback": "Solve 1.5/v = 0.05 − 0.0333."
            },
            {
              "text": "90 cm",
              "correct": true,
              "feedback": "1.5/v = 0.05 − 1/30 = 1/60."
            },
            {
              "text": "60 cm",
              "feedback": "That's 1/(1/60); multiply by 1.5."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "spherical-surface.p-case-rod-2",
          "question": "Moving the lamp to 20 cm from the surface makes the refracted rays",
          "options": [
            {
              "text": "diverge from a point in air",
              "feedback": "At exactly 20 cm the rays become parallel."
            },
            {
              "text": "meet at 20 cm",
              "feedback": "Check: the right side becomes zero."
            },
            {
              "text": "parallel (image at infinity)",
              "correct": true,
              "feedback": "1.5/v = 0.05 − 0.05 = 0."
            },
            {
              "text": "meet at 30 cm",
              "feedback": "That's for parallel incident light."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "spherical-surface.p-case-rod-3",
          "question": "For parallel incident light, the image is at",
          "options": [
            {
              "text": "10 cm",
              "feedback": "That's R."
            },
            {
              "text": "20 cm",
              "feedback": "That's n₁R/(n₂ − n₁), the first focal length on the air side."
            },
            {
              "text": "30 cm inside the rod",
              "correct": true,
              "feedback": "1.5/v = 0.5/10."
            },
            {
              "text": "15 cm",
              "feedback": "Solve 1.5/v = 0.05."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "spherical-surface.p-case-rod-4",
          "question": "This formula is valid only for",
          "options": [
            {
              "text": "normal incidence only",
              "feedback": "It holds for any paraxial ray."
            },
            {
              "text": "concave surfaces",
              "feedback": "It holds for both, with signs."
            },
            {
              "text": "paraxial rays",
              "correct": true,
              "feedback": "Small-angle approximations are used."
            },
            {
              "text": "all rays",
              "feedback": "Wide rays don't meet at the same point."
            }
          ]
        }
      ]
    },
    {
      "id": "spherical-surface.p-derive-surface",
      "kind": "written",
      "marks": 5,
      "level": "average",
      "question": "Derive the relation n₂/v − n₁/u = (n₂ − n₁)/R for refraction at a convex spherical surface separating media of refractive indices n₁ and n₂.",
      "modelAnswer": "Let a point object O on the axis in medium n₁ form an image I in medium n₂; a ray from O meets the surface at N, with C the centre of curvature and NM perpendicular to the axis.\nWith ∠NOM = α, ∠NCM = β, ∠NIM = γ, for paraxial rays α ≈ MN/OM, β ≈ MN/MC and γ ≈ MN/MI.\nFrom the triangles, the angle of incidence is i = α + β and the angle of refraction is r = β − γ.\nSnell's law for small angles gives n₁i = n₂r, so n₁(α + β) = n₂(β − γ), which leads to n₁/OM + n₂/MI = (n₂ − n₁)/MC.\nWith OM = −u, MI = +v and MC = +R, this becomes n₂/v − n₁/u = (n₂ − n₁)/R."
    },
    {
      "id": "spherical-surface.p-ar-always-real",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "**Assertion (A):** The image formed by refraction at a single spherical surface is always real.\n**Reason (R):** The formula for refraction at a spherical surface holds for all rays, however far from the axis.",
      "options": [
        {
          "text": "Both A and R are true, and R is the correct explanation of A.",
          "feedback": "A is false: images can be virtual (e.g. apparent depth)."
        },
        {
          "text": "Both A and R are true, but R is not the correct explanation of A.",
          "feedback": "A is false."
        },
        {
          "text": "A is true, but R is false.",
          "feedback": "A is false."
        },
        {
          "text": "Both A and R are false.",
          "correct": true,
          "feedback": "Correct. Both are false: images can be virtual, and the formula holds only for paraxial rays."
        }
      ],
      "form": "assertion-reason"
    },
    {
      "id": "spherical-surface.p-rod-two",
      "kind": "written",
      "marks": 3,
      "level": "difficult",
      "question": "A glass rod (n = 1.5) has a convex hemispherical end of radius 10 cm. Find where the image forms for a point object in air (a) 30 cm and (b) 20 cm from the curved surface.",
      "modelAnswer": "Use n₂/v − n₁/u = (n₂ − n₁)/R, with n₁ = 1, n₂ = 1.5 and R = +10 cm.\n(a) For u = −30 cm, 1.5/v = 0.05 − 1/30 = 1/60, so v = 90 cm inside the rod (a real image).\n(b) For u = −20 cm, 1.5/v = 0.05 − 0.05 = 0, so the refracted rays are parallel and the image is at infinity."
    },
  ],
  // practice-bank:end
};
