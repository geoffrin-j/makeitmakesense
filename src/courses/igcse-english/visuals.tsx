import { useState, type ComponentType } from "react";

/**
 * IGCSE First Language English visuals. They reuse the "en-" and "sf-" classes in styles.css.
 * Nothing here animates, so there's nothing to turn off for reduced motion.
 */

function Tabs<T extends { name: string }>({ label, items, index, onPick }: { label: string; items: T[]; index: number; onPick: (i: number) => void }) {
  return (
    <div className="sf-samples" role="group" aria-label={label}>
      {items.map((x, i) => (
        <button key={x.name} type="button" className={`sf-sample ${i === index ? "is-on" : ""}`} aria-pressed={i === index} onClick={() => onPick(i)}>
          {x.name}
        </button>
      ))}
    </div>
  );
}

/* ---------- Inference ladder: from the words, to what they say, to what they suggest, to an answer ---------- */

const RUNGS = ["The words", "What they say", "What they suggest", "An exam answer"];
const QUOTES: { name: string; question: string; rungs: [string, string, string, string] }[] = [
  {
    name: "The kitchen",
    question: "What does this suggest about the family?",
    rungs: [
      "\"Six chairs stood round the table, but only two places were ever laid now.\"",
      "There are six chairs; two places are set for meals.",
      "The family used to be bigger. People have left or died, and the house feels empty.",
      "The family has shrunk: the empty chairs suggest people have moved away or died, leaving the two who remain lonely.",
    ],
  },
  {
    name: "The new boss",
    question: "What impression does the writer give of Mr Osei?",
    rungs: [
      "\"Mr Osei learned every cleaner's name in his first week and was usually the last to leave.\"",
      "He knew the cleaners' names quickly; he often left work last.",
      "He respects everyone, not just senior staff, and he is hard-working and committed.",
      "He seems respectful of all his staff, learning even the cleaners' names, and dedicated, as he is \"usually the last to leave\".",
    ],
  },
  {
    name: "The letter",
    question: "What does this suggest about Asha's feelings?",
    rungs: [
      "\"Asha read the letter twice, folded it very small and pushed it to the bottom of her bag.\"",
      "She read it twice, folded it small and hid it in her bag.",
      "The news upset or embarrassed her; she wants to hide it, or not think about it.",
      "The letter has upset her: reading it \"twice\" suggests shock, and hiding it suggests she wants to keep it secret or forget it.",
    ],
  },
];

function InferenceLadder() {
  const [qi, setQi] = useState(0);
  const [step, setStep] = useState(0);
  const q = QUOTES[qi];
  return (
    <div className="visual en-ladder">
      <Tabs label="Quotation" items={QUOTES} index={qi} onPick={(i) => { setQi(i); setStep(0); }} />
      <p className="en-tl-note">
        <strong>Question:</strong> {q.question}
      </p>
      <ol className="en-switch-list" aria-live="polite">
        {q.rungs.slice(0, step + 1).map((r, i) => (
          <li key={RUNGS[i]}>
            <p className="en-pick-label">{RUNGS[i]}</p>
            <p className={i === step ? "en-switch-text" : "en-tl-note"}>{r}</p>
          </li>
        ))}
      </ol>
      {step < 3 ? (
        <button type="button" className="btn btn-quiet" onClick={() => setStep(step + 1)}>
          Next: {RUNGS[step + 1].toLowerCase()}
        </button>
      ) : (
        <button type="button" className="btn btn-quiet" onClick={() => setStep(0)}>
          Start again
        </button>
      )}
    </div>
  );
}

export const visuals: Record<string, ComponentType> = {
  "inference-ladder": InferenceLadder,
};
