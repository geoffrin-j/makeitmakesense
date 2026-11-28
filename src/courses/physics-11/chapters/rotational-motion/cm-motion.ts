import type { Topic } from "../../schema";
import { ar } from "../shared";

export const cmMotion: Topic = {
  id: "cm-motion",
  title: "Motion of the centre of mass",
  summary: "A Diwali rocket bursts into sparks mid-air. The sparks' centre of mass carries on along the same arc.",
  minutes: 12,
  screens: [
    {
      type: "hook",
      messages: ["A firework shell flies in a parabola and bursts at the top into many pieces flying every which way. Ignore air."],
      question: {
        kind: "mcq",
        id: "cm-motion.burst",
        question: "What path does the centre of mass of all the pieces follow?",
        options: [
          {
            text: "The same parabola the shell would have followed without bursting",
            correct: true,
            feedback: "Yes. The explosion's forces are internal. Only gravity acts from outside, so the CM carries on as if nothing happened.",
          },
          { text: "It stops at the burst point", feedback: "The pieces fly off in all directions, but their average position keeps moving along the original path." },
          { text: "It's impossible to say", feedback: "It's easy: only external forces affect the CM, and gravity is the only one." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "The burst comes from internal forces: the pieces push on each other in equal and opposite pairs. Those pairs can't change the total momentum, so only the outside force, gravity, steers the centre of mass.",
      ],
    },
    {
      type: "name-it",
      term: "Motion of the centre of mass",
      statement:
        "The centre of mass of a system moves as if all its mass were concentrated there and all the external forces acted there. Internal forces cancel in pairs (third law) and drop out.",
      formula: "M\\vec A_{cm} = \\vec F_{ext}",
    },
    {
      type: "chat",
      messages: [
        "Total momentum of a system: $\\vec P = \\sum m_i\\vec v_i = M\\vec V_{cm}$. Then $d\\vec P/dt = \\vec F_{ext}$. So if the net external force is zero, $\\vec P$ is constant and the CM moves with constant velocity, however the parts move about.",
      ],
    },
    {
      type: "predict",
      messages: ["A radioactive nucleus at rest decays into two fragments that fly apart."],
      question: {
        kind: "mcq",
        id: "cm-motion.decay",
        question: "How do the fragments move relative to each other?",
        options: [
          { text: "In exactly opposite directions", correct: true, feedback: "Yes. Total momentum was zero and stays zero: the CM stays at rest, so the fragments go back to back." },
          { text: "In the same direction", feedback: "Then total momentum would be non-zero, but no external force acted. They must go in opposite directions." },
          { text: "At right angles", feedback: "Two momenta that add to zero must be equal and opposite." },
        ],
      },
    },
    {
      type: "trap",
      messages: ["You stand at one end of a boat floating on still water (no water friction) and walk to the other end."],
      question: {
        kind: "mcq",
        id: "cm-motion.boat",
        question: "What does the boat do?",
        options: [
          {
            text: "It moves backward, so the centre of mass of you + boat stays put",
            correct: true,
            feedback: "Yes. No horizontal external force, and the system started at rest, so its CM can't move. As you go forward, the boat slides back.",
          },
          { text: "Nothing; your walking is internal", feedback: "Internal forces can't move the CM, but they can move the parts. You move one way, the boat the other." },
        ],
      },
    },
    {
      type: "worked",
      problem: "A 50 kg person stands at one end of a 200 kg boat at rest on still water and walks 4 m to the other end. How far does the boat move? (Ignore water resistance.)",
      steps: [
        "No horizontal external force, and everything starts at rest, so the centre of mass of person + boat stays put.",
        "Let the boat move back $d$. The person moves $4 - d$ forward relative to the shore.",
        "CM stays fixed: $50(4 - d) = 200\\,d$, so $200 = 250\\,d$.",
      ],
      answer: "The boat moves 0.8 m back; the person moves 3.2 m forward relative to the shore.",
    },
    {
      type: "explain-it",
      id: "cm-motion.explain-internal",
      prompt: "Why do internal forces not affect the motion of the centre of mass of a system?",
      modelAnswer:
        "Summing $m_i\\vec a_i = \\vec F_i$ over all particles gives $M\\vec A_{cm}$ on the left. On the right, each internal force (A on B) comes with an equal and opposite partner (B on A) by Newton's third law, so all internal forces cancel in pairs. Only external forces are left: $M\\vec A_{cm} = \\vec F_{ext}$. So the CM's motion depends only on external forces.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "1-mark",
          kind: "written",
          id: "cm-motion.exam-momentum",
          question: "Write the total linear momentum of a system in terms of the velocity of its centre of mass.",
          modelAnswer: "$\\vec P = M\\vec V_{cm}$, where $M$ is the total mass.",
        },
        {
          format: "assertion-reason",
          kind: "mcq",
          id: "cm-motion.exam-ar-shell",
          question:
            "**Assertion (A):** After a shell explodes in mid-air, its centre of mass continues on the same parabolic path (air resistance neglected).\n**Reason (R):** The forces of the explosion are internal to the system.",
          options: ar(0, ["Correct.", "R explains A: only gravity, an external force, affects the CM.", "R is true.", "A is true."]),
        },
        {
          format: "short-answer",
          kind: "written",
          id: "cm-motion.exam-conservation",
          question: "State the law of conservation of linear momentum for a system of particles and explain its link with the centre of mass.",
          modelAnswer:
            "If the net external force on a system is zero, its total linear momentum $\\vec P$ remains constant. Since $\\vec P = M\\vec V_{cm}$, the centre of mass then moves with constant velocity (or stays at rest), even though individual particles may move in complicated ways.",
        },
        {
          format: "challenge",
          kind: "mcq",
          id: "cm-motion.exam-boat",
          question: "A 60 kg person walks 4 m along a 140 kg boat at rest on still water. How far does the boat move (no water friction)?",
          options: [
            { text: "1.2 m backward", correct: true, feedback: "Yes. The CM stays fixed: $60(4 - d) = 140d$, so $d = 240/200 = 1.2$ m." },
            { text: "4 m backward", feedback: "The boat is heavier, so it moves less. The CM stays put: $60(4 - d) = 140d$." },
            { text: "1.7 m backward", feedback: "That's $60 \\times 4/140$. The person's displacement relative to the shore is $4 - d$, not 4." },
            { text: "It doesn't move", feedback: "Internal forces can move the parts, keeping the CM fixed." },
          ],
        },
      ],
    },
    {
      type: "cheatsheet",
      definitions: [
        { term: "Motion of the centre of mass", meaning: "The centre of mass of a system moves as if all its mass were concentrated there and all the external forces acted on it: $M\\vec A = \\vec F_{ext}$." },
        { term: "Internal forces", meaning: "Forces that the particles of a system exert on each other; they cancel in pairs and do not change the motion of the centre of mass." },
      ],
      formulas: [
        { tex: "M\\vec A = \\vec F_{ext}", note: "CM moves as a particle of mass $M$ under the net external force." },
        { tex: "\\vec P = M\\vec V", note: "Total momentum.", units: "kg m s⁻¹" },
      ],
      points: [
        "Internal forces don't affect the motion of the CM.",
        "Exploding shell: CM continues on the original parabola.",
        "No external force ⇒ CM velocity constant.",
      ],
      mistakes: [
        "Don't let internal forces change the CM's motion.",
        "Don't think an explosion changes the CM's path (with no external force).",
      ],
      examTips: [
        "Use CM motion for explosions and people moving on boats.",
        "State that internal forces cancel in pairs (third law).",
      ],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "cm-motion.p-internal",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "Can internal forces change the velocity of the centre of mass of a system?",
      "options": [
        {
          "text": "Only for rigid bodies",
          "feedback": "This holds for any system."
        },
        {
          "text": "Yes, in an explosion",
          "feedback": "The centre of mass of the pieces keeps its path."
        },
        {
          "text": "Yes, if they are large enough",
          "feedback": "Size doesn't matter; they cancel in pairs."
        },
        {
          "text": "No, only external forces can",
          "correct": true,
          "feedback": "Internal forces cancel in pairs."
        }
      ]
    },
    {
      "id": "cm-motion.p-shell-burst",
      "kind": "written",
      "marks": 2,
      "level": "difficult",
      "question": "A shell fired from a gun explodes in mid-air into fragments. What path does the centre of mass of the fragments follow, and why?",
      "modelAnswer": "The centre of mass keeps following the same parabola that the shell would have followed.\nThe explosion forces are internal and cancel in pairs; the only external force is still gravity."
    },
    {
      "id": "cm-motion.p-boat-walk",
      "kind": "written",
      "marks": 3,
      "level": "difficult",
      "question": "A 60 kg man stands at one end of a 120 kg boat at rest on still water. He walks 4 m along the boat. How far does the boat move, and how far does the man move relative to the shore? Ignore water resistance.",
      "modelAnswer": "No external horizontal force acts, so the centre of mass of man and boat stays fixed: $60x_m + 120x_b = 0$.\nThe man moves 4 m relative to the boat, so $x_m - x_b = 4$; solving gives $x_b \\approx -1.33$ m.\nSo the boat moves about 1.33 m backwards, and the man moves about 2.67 m forwards relative to the shore."
    },
    {
      "id": "cm-motion.p-cm-motion-full",
      "kind": "written",
      "marks": 5,
      "level": "average",
      "question": "(a) Show that the centre of mass of a system moves as if all the mass were there and all external forces acted on it: $M\\vec A = \\vec F_{ext}$. (b) Show that the total momentum is $M\\vec V$. (c) What happens to the centre of mass when a stationary bomb explodes?",
      "modelAnswer": "(a) The position of the centre of mass is defined by $M\\vec R = \\sum m_i\\vec r_i$; differentiating twice gives $M\\vec A = \\sum m_i\\vec a_i = \\sum \\vec F_i$.\nThe forces on each particle include internal forces, which cancel in pairs by the third law.\nSo only the external forces are left: $M\\vec A = \\vec F_{ext}$.\n(b) Differentiating once instead gives $M\\vec V = \\sum m_i\\vec v_i$, which is the total momentum of the system.\n(c) The bomb's centre of mass is at rest and the explosion forces are internal, so the centre of mass stays at rest while the pieces fly apart."
    },
    {
      "id": "cm-motion.p-ar-explosion",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "**Assertion (A):** After a shell explodes in mid-air, its centre of mass keeps moving along the original parabola.\n**Reason (R):** The forces of the explosion are internal.",
      "options": [
        {
          "text": "Both A and R are true, and R is the correct explanation of A.",
          "correct": true,
          "feedback": "Correct. Only gravity, an external force, acts on the centre of mass."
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
      "id": "cm-motion.p-case-boat",
      "kind": "case",
      "marks": 4,
      "level": "difficult",
      "passage": "A 50 kg person stands at one end of a 150 kg boat at rest on still water. The person walks 4 m along the boat towards the other end. Ignore water resistance.",
      "parts": [
        {
          "kind": "mcq",
          "id": "cm-motion.p-case-boat-1",
          "question": "During the walk, the centre of mass of person and boat",
          "options": [
            {
              "text": "moves 1 m forwards",
              "feedback": "The total momentum stays zero."
            },
            {
              "text": "moves 4 m forwards",
              "feedback": "Internal forces can't move it."
            },
            {
              "text": "moves backwards",
              "feedback": "It stays put."
            },
            {
              "text": "stays where it was",
              "correct": true,
              "feedback": "No external horizontal force acts."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "cm-motion.p-case-boat-2",
          "question": "The boat moves",
          "options": [
            {
              "text": "not at all",
              "feedback": "It must move to keep the centre of mass fixed."
            },
            {
              "text": "1 m backwards",
              "correct": true,
              "feedback": "$50x_m + 150x_b = 0$ with $x_m - x_b = 4$."
            },
            {
              "text": "1.33 m backwards",
              "feedback": "Solve with masses 50 and 150."
            },
            {
              "text": "4 m backwards",
              "feedback": "The boat is three times heavier."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "cm-motion.p-case-boat-3",
          "question": "Relative to the shore, the person moves",
          "options": [
            {
              "text": "1 m forwards",
              "feedback": "4 − 1 = 3."
            },
            {
              "text": "3 m forwards",
              "correct": true,
              "feedback": "4 m relative to the boat, minus the boat's 1 m."
            },
            {
              "text": "5 m forwards",
              "feedback": "The boat moves the other way."
            },
            {
              "text": "4 m forwards",
              "feedback": "The boat moves back."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "cm-motion.p-case-boat-4",
          "question": "When the person stops walking, the boat",
          "options": [
            {
              "text": "keeps drifting back",
              "feedback": "Momentum must stay zero."
            },
            {
              "text": "spins",
              "feedback": "No torque was applied."
            },
            {
              "text": "stops too",
              "correct": true,
              "feedback": "Total momentum is still zero."
            },
            {
              "text": "moves forward",
              "feedback": "Nothing pushes it forward."
            }
          ]
        }
      ]
    },
  ],
  // practice-bank:end
};
