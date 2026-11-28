import type { Topic } from "../../schema";
import { ar } from "../shared";

export const huygensPrinciple: Topic = {
  id: "huygens-principle",
  title: "Wavefronts and Huygens principle",
  summary: "Drop a stone in a pond: rings spread out. Huygens said every point on a ring acts as a new source, and that predicts where the next ring will be.",
  minutes: 12,
  screens: [
    {
      type: "hook",
      messages: ["Drop a pebble into a still pond. Circular ripples spread out. Far from the splash, a short stretch of a big ripple looks almost straight."],
      question: {
        kind: "mcq",
        id: "huygens-principle.ripples",
        question: "What do all the points on one ripple circle have in common?",
        options: [
          {
            text: "They are all at the same stage of oscillation (the same phase)",
            correct: true,
            feedback: "Yes. A surface of points oscillating in the same phase is a wavefront. Far from the source, a small part of a spherical wavefront is nearly flat: a plane wavefront.",
          },
          { text: "They are all moving outwards with the water", feedback: "The water mostly bobs up and down. What spreads out is the disturbance; points on one ring share the same phase." },
          { text: "They are all at rest", feedback: "Every point on the ring is oscillating, and all in step." },
        ],
      },
    },
    {
      type: "name-it",
      term: "Wavefront",
      statement:
        "A surface of constant phase: all points on it oscillate in step. The speed with which a wavefront moves out is the speed of the wave, and the energy travels **perpendicular** to the wavefront (along the rays). A point source gives **spherical** wavefronts; far away, a small part looks **plane**. A convex lens can turn spherical wavefronts into plane ones, and so on.",
    },
    {
      type: "predict",
      question: {
        kind: "mcq",
        id: "huygens-principle.ray",
        question: "How is a ray related to the wavefront?",
        options: [
          { text: "Rays are perpendicular to the wavefronts", correct: true, feedback: "Yes. For a point source the rays are the radii of the spheres; for plane wavefronts they're parallel lines." },
          { text: "Rays lie along the wavefront", feedback: "Energy moves at right angles to the wavefront, along the rays." },
          { text: "They're unrelated", feedback: "A ray is the direction the wavefront moves: perpendicular to it." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "Christiaan Huygens (1678) gave a geometrical way to find where a wavefront will be later.",
        "Treat every point on the present wavefront as a source of small **secondary wavelets** that spread out in all forward directions at the wave's speed. After a time τ each wavelet has radius $v\\tau$.",
      ],
    },
    {
      type: "name-it",
      term: "Huygens principle",
      statement:
        "Every point of a wavefront acts as a source of secondary wavelets, which spread in the forward direction with the speed of the wave. The new wavefront at a later time is the **forward envelope** (common tangent surface) of these wavelets.",
    },
    {
      type: "trap",
      messages: ["Each secondary wavelet is a sphere, so it should also spread backwards."],
      question: {
        kind: "mcq",
        id: "huygens-principle.backwave",
        question: "Why isn't there a backward-travelling wave?",
        options: [
          {
            text: "Huygens simply assumed the wavelets' amplitude is zero backwards; a fuller theory justifies this",
            correct: true,
            feedback: "Yes. The principle takes only the forward envelope. A more rigorous wave theory shows the backward wave does vanish.",
          },
          { text: "The backward wave is reflected", feedback: "There's no reflecting surface. Huygens assumed the backward wavelets have no amplitude." },
          { text: "There is a backward wave, but it's too weak to see", feedback: "In Huygens's construction the backward envelope is ignored altogether; theory confirms it isn't there." },
        ],
      },
    },
    {
      type: "explain-it",
      id: "huygens-principle.explain-plane",
      prompt: "Use Huygens principle to explain how a plane wavefront moves forward in a uniform medium.",
      modelAnswer:
        "Every point on the plane wavefront acts as a source of secondary wavelets. After a time τ each wavelet is a hemisphere of radius vτ in the forward direction. The common tangent (forward envelope) to all these wavelets is a plane parallel to the original one, a distance vτ ahead. So a plane wavefront moves forward as a plane wavefront, perpendicular to its rays, at the speed of the wave.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "1-mark",
          kind: "written",
          id: "huygens-principle.exam-define",
          question: "Define a wavefront.",
          modelAnswer: "A surface on which all points oscillate in the same phase (a surface of constant phase).",
        },
        {
          format: "assertion-reason",
          kind: "mcq",
          id: "huygens-principle.exam-ar-far",
          question:
            "**Assertion (A):** Light from a distant star reaching the Earth has plane wavefronts.\n**Reason (R):** A small part of a very large spherical wavefront is nearly plane.",
          options: ar(0, [
            "Correct. At huge distances the spherical wavefront's curvature is negligible over the Earth.",
            "R explains A.",
            "R is true.",
            "Both are true.",
          ]),
        },
        {
          format: "short-answer",
          kind: "written",
          id: "huygens-principle.exam-shapes",
          question: "What is the shape of the wavefront (a) from a point source near it, (b) from a distant source, (c) emerging from a convex lens with a point source at its focus?",
          modelAnswer: "(a) Spherical.\n(b) Plane, since a small part of a very large sphere is nearly flat.\n(c) Plane: the lens makes the rays parallel.",
        },
        {
          format: "challenge",
          kind: "mcq",
          id: "huygens-principle.exam-line",
          question: "A long, thin line source (like a tube light far longer than its distance from you) produces wavefronts that are:",
          options: [
            { text: "cylindrical", correct: true, feedback: "Yes: points at equal distance from a line lie on a cylinder." },
            { text: "spherical", feedback: "That's for a point source." },
            { text: "plane", feedback: "Close to a line source, equal-phase surfaces are cylinders round the line." },
            { text: "conical", feedback: "Equal distance from a line gives a cylinder." },
          ],
        },
      ],
    },
    {
      type: "cheatsheet",
      definitions: [
        { term: "Wavefront", meaning: "A surface of constant phase: all points on it oscillate in step." },
        { term: "Huygens principle", meaning: "Every point of a wavefront is a source of secondary wavelets moving forward at the wave's speed; the new wavefront is their forward envelope." },
      ],
      points: [
        "Point source: spherical wavefronts; distant source: plane; line source: cylindrical.",
        "Rays are perpendicular to wavefronts; energy travels along the rays.",
        "The backward wavelets are taken to have zero amplitude.",
      ],
      mistakes: ["Don't draw rays along the wavefront."],
      examTips: ["Draw the wavelets and their common tangent when using Huygens' construction."],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "huygens-principle.p-point",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "The wavefronts from a point source of light close to it are",
      "options": [
        {
          "text": "spherical",
          "correct": true,
          "feedback": "Points at equal distances from a point lie on a sphere."
        },
        {
          "text": "plane",
          "feedback": "That's far from the source."
        },
        {
          "text": "conical",
          "feedback": "Equal distance from a point gives a sphere."
        },
        {
          "text": "cylindrical",
          "feedback": "That's for a line source."
        }
      ]
    },
    {
      "id": "huygens-principle.p-ar-rays",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "**Assertion (A):** Rays of light are perpendicular to the wavefronts.\n**Reason (R):** Energy travels in a direction perpendicular to the wavefront.",
      "options": [
        {
          "text": "Both A and R are true, and R is the correct explanation of A.",
          "correct": true,
          "feedback": "Correct. Rays show the direction of energy flow, normal to the wavefront."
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
      "id": "huygens-principle.p-state",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "State Huygens principle.",
      "modelAnswer": "Every point on a wavefront acts as a source of secondary wavelets, which spread out in the forward direction with the speed of the wave.\nThe new wavefront at a later time is the forward envelope (common tangent surface) of these secondary wavelets."
    },
    {
      "id": "huygens-principle.p-wavefronts",
      "kind": "written",
      "marks": 3,
      "level": "average",
      "question": "What is a wavefront? Name the shape of the wavefront for (a) a point source, (b) a line source, (c) light from a distant star. How are rays related to wavefronts?",
      "modelAnswer": "A wavefront is a surface on which all points oscillate in the same phase.\n(a) A point source gives spherical wavefronts, (b) a line source gives cylindrical wavefronts and (c) light from a distant star has plane wavefronts.\nRays are perpendicular to the wavefronts and show the direction in which energy travels."
    },
    {
      "id": "huygens-principle.p-hp-full",
      "kind": "written",
      "marks": 5,
      "level": "average",
      "question": "State Huygens principle. Use it to show (a) how a plane wavefront travels in a uniform medium, (b) why a wavefront bends away from the normal when it enters a rarer medium, and (c) when no refracted wave is possible.",
      "modelAnswer": "Huygens principle: every point of a wavefront is a source of secondary wavelets travelling forward at the wave's speed, and the new wavefront is their forward envelope.\n(a) Wavelets of radius vτ from all points of a plane wavefront have a common tangent plane parallel to it, vτ ahead, so the plane wavefront moves forward unchanged.\n(b) Entering a rarer medium (v₂ > v₁), the wavelet in the second medium grows faster than the incident wavefront moves along the surface, so the refracted wavefront makes a larger angle: sin r = (v₂/v₁) sin i > sin i.\nSo the ray bends away from the normal.\n(c) If sin i > v₁/v₂, sin r would exceed 1, so no tangent can be drawn and there is no refracted wave: total internal reflection, with sin i_c = v₁/v₂ = n₂/n₁."
    },
  ],
  // practice-bank:end
};
