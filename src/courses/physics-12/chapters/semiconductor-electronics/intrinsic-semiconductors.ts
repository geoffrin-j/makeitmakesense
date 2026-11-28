import type { Topic } from "../../schema";
import { ar } from "../shared";

export const intrinsicSemiconductors: Topic = {
  id: "intrinsic-semiconductors",
  title: "Intrinsic semiconductors",
  summary: "When an electron breaks free in pure silicon, it leaves a gap behind. That gap moves too, like a positive charge: a hole.",
  minutes: 12,
  screens: [
    {
      type: "hook",
      messages: ["A row of cars in a traffic jam, with one empty space. Each car moves forward one place to fill the gap ahead of it."],
      question: {
        kind: "mcq",
        id: "intrinsic-semiconductors.gap",
        question: "Which way does the empty space travel?",
        options: [
          {
            text: "Backwards, opposite to the cars",
            correct: true,
            feedback: "Yes. As electrons hop forward to fill a vacancy, the vacancy moves the other way, behaving like a positive charge moving opposite to the electrons. That's a hole.",
          },
          { text: "Forwards, with the cars", feedback: "Each car fills the gap ahead, so the gap moves back." },
          { text: "It stays still", feedback: "Every time a car moves up, the gap shifts back by one." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "Silicon and germanium have four valence electrons. In the crystal each atom shares one electron with each of its four neighbours: **covalent bonds**. At 0 K all electrons are locked in bonds.",
        "At room temperature, thermal energy breaks a few bonds. Each freed electron leaves behind a vacancy with an effective charge +e: a **hole**. A neighbouring bound electron can jump into the hole, so the hole moves.",
      ],
    },
    {
      type: "name-it",
      term: "Intrinsic semiconductor",
      statement:
        "A pure semiconductor. Electrons and holes are created only in pairs, so the number density of free electrons equals that of holes: the **intrinsic carrier concentration** $n_i$.",
      formula: "n_e = n_h = n_i",
    },
    {
      type: "predict",
      question: {
        kind: "mcq",
        id: "intrinsic-semiconductors.current",
        question: "When a voltage is applied, the total current in an intrinsic semiconductor is due to:",
        options: [
          { text: "Both free electrons and holes", correct: true, feedback: "Yes. I = I_e + I_h: electrons move towards the positive end and holes towards the negative end; both make current in the same direction." },
          { text: "Free electrons only", feedback: "Holes contribute too, moving the opposite way, which adds to the current." },
          { text: "Holes only", feedback: "Free electrons in the conduction band carry current too." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "Electrons and holes also **recombine** all the time. At a fixed temperature, the rate at which pairs are created equals the rate at which they recombine, so $n_i$ stays steady. At higher temperatures more pairs exist, so the conductivity rises.",
      ],
    },
    {
      type: "trap",
      messages: ["A student says a hole is a positively charged particle, like a proton, moving through the crystal."],
      question: {
        kind: "mcq",
        id: "intrinsic-semiconductors.hole",
        question: "Is that right?",
        options: [
          {
            text: "No: a hole is a missing electron in a bond; its motion is really bound electrons moving the other way",
            correct: true,
            feedback: "Yes. It behaves like a +e charge, but no positive particle moves.",
          },
          { text: "Yes: holes are protons that have broken free", feedback: "Protons stay in the nuclei. A hole is a vacancy." },
          { text: "Yes: holes are positrons", feedback: "No antimatter is involved; it's a missing electron." },
        ],
      },
    },
    {
      type: "explain-it",
      id: "intrinsic-semiconductors.explain",
      prompt: "What is a hole? Explain how electrons and holes are produced in an intrinsic semiconductor and how they conduct.",
      modelAnswer:
        "In pure silicon each atom forms covalent bonds with four neighbours. At room temperature thermal energy breaks some bonds; each freed electron goes into the conduction band, leaving a vacancy in the bond called a hole, which behaves like a positive charge +e. A bound electron from a neighbouring bond can move into the hole, so the hole effectively moves in the opposite direction. Electrons and holes are produced in pairs, so n_e = n_h = n_i. With an applied voltage, free electrons drift one way and holes the other, and both contribute to the current.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "1-mark",
          kind: "written",
          id: "intrinsic-semiconductors.exam-ni",
          question: "In an intrinsic semiconductor, how is the number of free electrons related to the number of holes?",
          modelAnswer: "They are equal: n_e = n_h = n_i.",
        },
        {
          format: "assertion-reason",
          kind: "mcq",
          id: "intrinsic-semiconductors.exam-ar-pairs",
          question:
            "**Assertion (A):** In an intrinsic semiconductor, the number of electrons equals the number of holes.\n**Reason (R):** Each broken covalent bond produces one free electron and one hole.",
          options: ar(0, [
            "Correct. They are produced in pairs.",
            "R explains A.",
            "R is true.",
            "Both are true.",
          ]),
        },
        {
          format: "short-answer",
          kind: "written",
          id: "intrinsic-semiconductors.exam-temp",
          question: "Explain why the conductivity of an intrinsic semiconductor increases with temperature.",
          modelAnswer: "At higher temperatures more covalent bonds are broken by thermal energy, so more electron–hole pairs are produced.\nThe larger number of charge carriers increases the conductivity, outweighing the slight decrease in their mobility.",
        },
        {
          format: "challenge",
          kind: "mcq",
          id: "intrinsic-semiconductors.exam-current",
          question: "In an intrinsic semiconductor with a voltage applied, holes move:",
          options: [
            { text: "towards the negative terminal", correct: true, feedback: "Yes. They act like positive charges." },
            { text: "towards the positive terminal", feedback: "That's the free electrons." },
            { text: "not at all", feedback: "They drift towards the negative terminal." },
            { text: "in random directions only", feedback: "With a field, they drift towards the negative end." },
          ],
        },
      ],
    },
    {
      type: "cheatsheet",
      definitions: [
        { term: "Intrinsic semiconductor", meaning: "A pure semiconductor, in which n_e = n_h = n_i." },
        { term: "Hole", meaning: "A vacancy left in a covalent bond when an electron breaks free; it behaves as a charge +e." },
      ],
      formulas: [{ tex: "n_e = n_h = n_i", note: "Intrinsic semiconductor." }],
      points: [
        "Si and Ge: 4 valence electrons, covalent bonds with 4 neighbours.",
        "At 0 K: insulator. At room temperature: thermal electron–hole pairs.",
        "Total current = electron current + hole current.",
        "Generation balances recombination at steady temperature.",
      ],
      mistakes: ["Don't call a hole a real positive particle."],
      examTips: ["Describe both the bond picture and the band picture."],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "intrinsic-semiconductors.p-equal",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "In an intrinsic semiconductor,",
      "options": [
        {
          "text": "electrons far outnumber holes",
          "feedback": "That's n-type."
        },
        {
          "text": "holes far outnumber electrons",
          "feedback": "That's p-type."
        },
        {
          "text": "there are no holes",
          "feedback": "Every freed electron leaves a hole."
        },
        {
          "text": "the number of free electrons equals the number of holes",
          "correct": true,
          "feedback": "They are created in pairs."
        }
      ]
    },
    {
      "id": "intrinsic-semiconductors.p-ar-zero",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "**Assertion (A):** Pure silicon behaves as an insulator at 0 K.\n**Reason (R):** At 0 K the conduction band of silicon is completely full.",
      "options": [
        {
          "text": "Both A and R are true, and R is the correct explanation of A.",
          "feedback": "R is false: at 0 K the conduction band is empty."
        },
        {
          "text": "Both A and R are true, but R is not the correct explanation of A.",
          "feedback": "R is false."
        },
        {
          "text": "A is true, but R is false.",
          "correct": true,
          "feedback": "Correct. A is true; R is false: the valence band is full and the conduction band empty, so there are no carriers."
        },
        {
          "text": "Both A and R are false.",
          "feedback": "A is true."
        }
      ],
      "form": "assertion-reason"
    },
    {
      "id": "intrinsic-semiconductors.p-hole",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "What is a hole in a semiconductor? How does it move?",
      "modelAnswer": "A hole is the vacancy left in a covalent bond when an electron breaks free; it behaves like a positive charge +e.\nA bound electron from a neighbouring bond jumps into it, so the hole moves in the opposite direction to the electrons."
    },
    {
      "id": "intrinsic-semiconductors.p-case-pure",
      "kind": "case",
      "marks": 4,
      "level": "easy",
      "passage": "A pure germanium crystal at room temperature has about 2.4 × 10¹⁹ free electrons per m³. Germanium has four valence electrons per atom and an energy gap of about 0.7 eV.",
      "parts": [
        {
          "kind": "mcq",
          "id": "intrinsic-semiconductors.p-case-pure-1",
          "question": "The number of holes per m³ is",
          "options": [
            {
              "text": "4.8 × 10¹⁹",
              "feedback": "They're equal."
            },
            {
              "text": "zero",
              "feedback": "Each freed electron leaves a hole."
            },
            {
              "text": "2.4 × 10¹⁹",
              "correct": true,
              "feedback": "n_h = n_e in an intrinsic semiconductor."
            },
            {
              "text": "much more than 2.4 × 10¹⁹",
              "feedback": "They're equal."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "intrinsic-semiconductors.p-case-pure-2",
          "question": "Each germanium atom forms",
          "options": [
            {
              "text": "eight bonds",
              "feedback": "Four."
            },
            {
              "text": "one ionic bond",
              "feedback": "Covalent bonds."
            },
            {
              "text": "four covalent bonds",
              "correct": true,
              "feedback": "With its four neighbours."
            },
            {
              "text": "no bonds",
              "feedback": "Four covalent bonds."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "intrinsic-semiconductors.p-case-pure-3",
          "question": "Compared with silicon (1.1 eV) at the same temperature, germanium has",
          "options": [
            {
              "text": "fewer free carriers",
              "feedback": "Smaller gap, more carriers."
            },
            {
              "text": "the same number",
              "feedback": "The gap differs."
            },
            {
              "text": "more free carriers",
              "correct": true,
              "feedback": "Its smaller gap is easier to cross."
            },
            {
              "text": "no free carriers",
              "feedback": "It has many."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "intrinsic-semiconductors.p-case-pure-4",
          "question": "When cooled towards 0 K, germanium becomes",
          "options": [
            {
              "text": "n-type",
              "feedback": "It stays intrinsic."
            },
            {
              "text": "a metal",
              "feedback": "It loses its carriers."
            },
            {
              "text": "an insulator",
              "correct": true,
              "feedback": "No carriers."
            },
            {
              "text": "a superconductor",
              "feedback": "It becomes insulating."
            }
          ]
        }
      ]
    },
    {
      "id": "intrinsic-semiconductors.p-ar-current",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "**Assertion (A):** The current in an intrinsic semiconductor is carried by both electrons and holes.\n**Reason (R):** Holes move in the opposite direction to electrons in an applied field.",
      "options": [
        {
          "text": "Both A and R are true, and R is the correct explanation of A.",
          "feedback": "Both are true, but R describes their directions rather than explaining why both carry current."
        },
        {
          "text": "Both A and R are true, but R is not the correct explanation of A.",
          "correct": true,
          "feedback": "Correct. Both are true, but R doesn't explain A (both exist because pairs are created)."
        },
        {
          "text": "A is true, but R is false.",
          "feedback": "R is true."
        },
        {
          "text": "Both A and R are false.",
          "feedback": "A is true."
        }
      ],
      "form": "assertion-reason"
    },
    {
      "id": "intrinsic-semiconductors.p-temp-ni",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "Why does the conductivity of an intrinsic semiconductor increase with temperature, while that of a metal decreases?",
      "modelAnswer": "In a semiconductor, heating breaks more covalent bonds, greatly increasing the number of electron–hole pairs, which outweighs the reduced mobility.\nIn a metal, the number of free electrons is fixed; heating only increases collisions with vibrating ions, so the resistance rises."
    },
    {
      "id": "intrinsic-semiconductors.p-case-hole-motion",
      "kind": "case",
      "marks": 4,
      "level": "average",
      "passage": "In a bar of pure silicon connected across a battery, a bond breaks at point X, releasing an electron and leaving a hole. The electron moves towards the positive terminal.",
      "parts": [
        {
          "kind": "mcq",
          "id": "intrinsic-semiconductors.p-case-hole-motion-1",
          "question": "The hole moves",
          "options": [
            {
              "text": "not at all",
              "feedback": "It moves as electrons fill it."
            },
            {
              "text": "towards the negative terminal",
              "correct": true,
              "feedback": "It acts like a positive charge."
            },
            {
              "text": "towards the positive terminal",
              "feedback": "That's the electron."
            },
            {
              "text": "out of the bar",
              "feedback": "It drifts through the bar."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "intrinsic-semiconductors.p-case-hole-motion-2",
          "question": "The hole moves because",
          "options": [
            {
              "text": "a proton travels through the crystal",
              "feedback": "Nuclei don't move."
            },
            {
              "text": "of gravity",
              "feedback": "Electric field."
            },
            {
              "text": "the silicon atoms move",
              "feedback": "The atoms stay put."
            },
            {
              "text": "bound electrons from neighbouring bonds jump into it",
              "correct": true,
              "feedback": "The vacancy shifts the other way."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "intrinsic-semiconductors.p-case-hole-motion-3",
          "question": "The electron current and hole current",
          "options": [
            {
              "text": "cancel each other",
              "feedback": "They add."
            },
            {
              "text": "are always equal to zero",
              "feedback": "They carry the current."
            },
            {
              "text": "add up, in the same conventional direction",
              "correct": true,
              "feedback": "Opposite charges moving opposite ways."
            },
            {
              "text": "flow only at 0 K",
              "feedback": "Carriers exist only above 0 K."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "intrinsic-semiconductors.p-case-hole-motion-4",
          "question": "In this pure bar, the number of holes compared with free electrons is",
          "options": [
            {
              "text": "much larger",
              "feedback": "Equal in intrinsic material."
            },
            {
              "text": "zero",
              "feedback": "Holes exist."
            },
            {
              "text": "equal",
              "correct": true,
              "feedback": "Pairs."
            },
            {
              "text": "much smaller",
              "feedback": "Equal."
            }
          ]
        }
      ]
    },
    {
      "id": "intrinsic-semiconductors.p-intrinsic-full",
      "kind": "written",
      "marks": 5,
      "level": "average",
      "question": "Describe the structure of an intrinsic semiconductor such as silicon. Explain the generation of electron–hole pairs, the motion of holes, recombination, and how the current is carried.",
      "modelAnswer": "Each silicon atom has four valence electrons and forms covalent bonds with four neighbours in the crystal; at 0 K all electrons are bound and the crystal is an insulator.\nAt room temperature thermal energy breaks some bonds, freeing electrons into the conduction band and leaving holes (vacancies with effective charge +e) in the valence band, so n_e = n_h = n_i.\nA bound electron from a neighbouring bond can fill a hole, so the hole effectively moves in the opposite direction.\nElectrons and holes also recombine; at a steady temperature generation and recombination balance, keeping n_i constant.\nIn an applied field, electrons drift towards the positive end and holes towards the negative end, and both contribute to the current: I = I_e + I_h."
    },
    {
      "id": "intrinsic-semiconductors.p-ar-hole-charge",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "**Assertion (A):** A hole behaves like a positive charge.\n**Reason (R):** A hole is a positron trapped in the crystal.",
      "options": [
        {
          "text": "Both A and R are true, and R is the correct explanation of A.",
          "feedback": "R is false: a hole is a missing electron."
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
      "id": "intrinsic-semiconductors.p-insulator-0k",
      "kind": "written",
      "marks": 3,
      "level": "difficult",
      "question": "Explain why pure silicon is an insulator at 0 K and a poor conductor at room temperature, and how adding light can increase its conductivity.",
      "modelAnswer": "At 0 K all electrons are held in covalent bonds (valence band full, conduction band empty), so there are no free carriers and it insulates.\nAt room temperature thermal energy breaks a few bonds, giving a small number of electron–hole pairs (about 10¹⁶ m⁻³), so it conducts weakly.\nLight with photon energy greater than 1.1 eV can break more bonds, creating extra electron–hole pairs and increasing the conductivity."
    },
    {
      "id": "intrinsic-semiconductors.p-case-temperature",
      "kind": "case",
      "marks": 4,
      "level": "difficult",
      "passage": "The intrinsic carrier density of silicon rises from about 1.5 × 10¹⁶ m⁻³ at 300 K to about 10²⁰ m⁻³ at 500 K. A doped sample has 10²¹ m⁻³ donors.",
      "parts": [
        {
          "kind": "mcq",
          "id": "intrinsic-semiconductors.p-case-temperature-1",
          "question": "At 300 K, the doped sample's carriers are mainly",
          "options": [
            {
              "text": "ions",
              "feedback": "Ions don't move."
            },
            {
              "text": "holes",
              "feedback": "It's n-type."
            },
            {
              "text": "electrons from the donors",
              "correct": true,
              "feedback": "10²¹ ≫ 1.5 × 10¹⁶."
            },
            {
              "text": "thermally generated pairs",
              "feedback": "Far fewer than the donor electrons."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "intrinsic-semiconductors.p-case-temperature-2",
          "question": "At 500 K, the thermally generated carriers",
          "options": [
            {
              "text": "are negligible",
              "feedback": "They've grown a million-fold."
            },
            {
              "text": "vanish",
              "feedback": "They increase with temperature."
            },
            {
              "text": "are all holes",
              "feedback": "Pairs: electrons and holes."
            },
            {
              "text": "become comparable to the donor electrons",
              "correct": true,
              "feedback": "10²⁰ vs 10²¹."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "intrinsic-semiconductors.p-case-temperature-3",
          "question": "At still higher temperatures the sample would behave",
          "options": [
            {
              "text": "exactly as at 300 K",
              "feedback": "Thermal carriers dominate."
            },
            {
              "text": "more and more like an intrinsic semiconductor",
              "correct": true,
              "feedback": "n_i dominates."
            },
            {
              "text": "like an insulator",
              "feedback": "It conducts better."
            },
            {
              "text": "like a p-type semiconductor",
              "feedback": "n_e ≈ n_h."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "intrinsic-semiconductors.p-case-temperature-4",
          "question": "This is why semiconductor devices",
          "options": [
            {
              "text": "contain no dopants",
              "feedback": "Dopants are essential."
            },
            {
              "text": "stop working properly if they overheat",
              "correct": true,
              "feedback": "Doping no longer controls the carriers."
            },
            {
              "text": "work better when hotter",
              "feedback": "They lose their designed behaviour."
            },
            {
              "text": "are cooled to 0 K in use",
              "feedback": "They'd insulate."
            }
          ]
        }
      ]
    },
  ],
  // practice-bank:end
};
