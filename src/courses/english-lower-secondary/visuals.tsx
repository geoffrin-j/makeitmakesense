import { useState, type ComponentType } from "react";

/**
 * Lower Secondary English visuals. They reuse the "en-" classes styled in styles.css for Foundation English.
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

/* ---------- Morph split: a word's prefix, root and suffix ---------- */

type Part = { text: string; kind: "prefix" | "root" | "suffix"; meaning: string };
const WORDS: { name: string; parts: Part[]; family: string[] }[] = [
  {
    name: "unpredictable",
    parts: [
      { text: "un", kind: "prefix", meaning: "not" },
      { text: "pre", kind: "prefix", meaning: "before" },
      { text: "dict", kind: "root", meaning: "say (Latin dicere)" },
      { text: "able", kind: "suffix", meaning: "can be (makes an adjective)" },
    ],
    family: ["dictionary", "contradict", "verdict", "dictate"],
  },
  {
    name: "transportation",
    parts: [
      { text: "trans", kind: "prefix", meaning: "across" },
      { text: "port", kind: "root", meaning: "carry (Latin portare)" },
      { text: "ation", kind: "suffix", meaning: "the act of (makes a noun)" },
    ],
    family: ["export", "portable", "porter", "import"],
  },
  {
    name: "biography",
    parts: [
      { text: "bio", kind: "root", meaning: "life (Greek bios)" },
      { text: "graphy", kind: "root", meaning: "writing (Greek graphein)" },
    ],
    family: ["biology", "autograph", "paragraph", "antibiotic"],
  },
  {
    name: "invisibility",
    parts: [
      { text: "in", kind: "prefix", meaning: "not" },
      { text: "vis", kind: "root", meaning: "see (Latin videre)" },
      { text: "ibility", kind: "suffix", meaning: "-ible (can be) + -ity (the state of): makes a noun" },
    ],
    family: ["vision", "visible", "revise", "visitor"],
  },
];

function MorphSplit() {
  const [wi, setWi] = useState(0);
  const [split, setSplit] = useState(false);
  const w = WORDS[wi];
  return (
    <div className="visual en-morph">
      <Tabs label="Word" items={WORDS} index={wi} onPick={(i) => { setWi(i); setSplit(false); }} />
      <button type="button" className="btn btn-quiet" aria-pressed={split} onClick={() => setSplit(!split)}>
        {split ? "Join it back" : "Split the word"}
      </button>
      <p className="en-built" aria-live="polite">
        {split ? w.parts.map((p, i) => <span key={i} className={`en-part ${p.kind === "root" ? "is-root" : ""}`}>{p.text}</span>) : <span>{w.name}</span>}
      </p>
      {split && (
        <>
          <ul className="en-switch-list">
            {w.parts.map((p, i) => (
              <li key={i} className="en-tl-note">
                <strong>{p.text}</strong> ({p.kind}): {p.meaning}
              </li>
            ))}
          </ul>
          <p className="en-tl-note">
            <strong>Same root:</strong> {w.family.join(", ")}
          </p>
        </>
      )}
    </div>
  );
}

/* ---------- Sentence shaper: one moment, five sentence types ---------- */

const TYPES: { name: string; effect: string }[] = [
  { name: "Simple", effect: "One main clause. Short and direct: good for shock, tension or a clear fact." },
  { name: "Compound", effect: "Two main clauses joined by and, but or so. Balances two equal ideas or actions." },
  { name: "Complex", effect: "A main clause plus a subordinate clause. Shows how ideas link: when, because, although." },
  { name: "Compound-complex", effect: "Two main clauses and a subordinate clause. Packs in detail and builds pace." },
  { name: "Minor", effect: "Not a full sentence (no main verb). Very short for a sudden impact; use rarely." },
];
const SCENES: { name: string; versions: string[] }[] = [
  {
    name: "The storm",
    versions: [
      "The lights went out.",
      "The wind screamed, and the lights went out.",
      "As the wind screamed against the windows, the lights went out.",
      "As the wind screamed against the windows, the lights went out and somebody gasped.",
      "Darkness.",
    ],
  },
  {
    name: "The race",
    versions: [
      "Priya crossed the line first.",
      "Priya was exhausted, but she crossed the line first.",
      "Although her legs were burning, Priya crossed the line first.",
      "Although her legs were burning, Priya crossed the line first and the crowd roared.",
      "First!",
    ],
  },
  {
    name: "The letter",
    versions: [
      "The letter had no name on it.",
      "The letter arrived on Monday, but it had no name on it.",
      "The letter, which arrived on Monday, had no name on it.",
      "The letter, which arrived on Monday, had no name on it, so nobody opened it.",
      "No name. No address.",
    ],
  },
];

function SentenceShaper() {
  const [si, setSi] = useState(0);
  const [ti, setTi] = useState(0);
  return (
    <div className="visual en-shaper">
      <Tabs label="Scene" items={SCENES} index={si} onPick={setSi} />
      <div className="en-pick">
        <p className="en-pick-label">Sentence type</p>
        <Tabs label="Sentence type" items={TYPES} index={ti} onPick={setTi} />
      </div>
      <p className="en-switch-text" aria-live="polite">{SCENES[si].versions[ti]}</p>
      <p className="en-tl-note">
        <strong>{TYPES[ti].name}.</strong> {TYPES[ti].effect}
      </p>
    </div>
  );
}

/* ---------- Bias lens: the same event reported three ways ---------- */

const SLANTS = [{ name: "Neutral" }, { name: "For" }, { name: "Against" }];
// Words in [brackets] are the loaded ones.
const EVENTS: { name: string; versions: string[]; notes: string[] }[] = [
  {
    name: "New skate park",
    versions: [
      "The council has approved a skate park on the old car park. It will cost £200,000 and open next year.",
      "The council has [finally] approved a [fantastic] skate park, giving young people a [much-needed] place to go. It will open next year.",
      "The council has [rushed through] a [costly] skate park, [wasting] £200,000 of taxpayers' money on the old car park.",
    ],
    notes: [
      "Facts only: what, where, cost, when. No judging words.",
      "Positive loaded words and a benefit; the cost is left out.",
      "Negative loaded words; the cost is stressed and the benefit left out.",
    ],
  },
  {
    name: "School uniform change",
    versions: [
      "From September, students may wear trainers instead of black shoes.",
      "From September, students will [at last] be [free] to wear [comfortable] trainers instead of black shoes.",
      "From September, standards will [slip] as students are [allowed] to [slouch around] in trainers.",
    ],
    notes: [
      "Reports the change without taking a side.",
      "Freedom and comfort make the change sound overdue.",
      "Slip and slouch suggest decline: the writer disapproves.",
    ],
  },
];

function LoadedText({ text }: { text: string }) {
  return (
    <>
      {text.split(/(\[[^\]]+\])/).map((bit, i) =>
        bit.startsWith("[") ? <strong key={i} className="en-part is-root">{bit.slice(1, -1)}</strong> : <span key={i}>{bit}</span>,
      )}
    </>
  );
}

function BiasLens() {
  const [ei, setEi] = useState(0);
  const [si, setSi] = useState(0);
  const e = EVENTS[ei];
  return (
    <div className="visual en-bias">
      <Tabs label="Story" items={EVENTS} index={ei} onPick={setEi} />
      <div className="en-pick">
        <p className="en-pick-label">Writer's slant</p>
        <Tabs label="Slant" items={SLANTS} index={si} onPick={setSi} />
      </div>
      <p className="en-switch-text" aria-live="polite">
        <LoadedText text={e.versions[si]} />
      </p>
      <p className="en-tl-note">{e.notes[si]}</p>
    </div>
  );
}

/* ---------- Clause mover: where the subordinate clause goes changes the emphasis ---------- */

const POSITIONS = [{ name: "Clause first" }, { name: "Clause last" }, { name: "Clause in the middle" }];
const CLAUSES: { name: string; versions: string[]; notes: string[] }[] = [
  {
    name: "The exam",
    versions: [
      "Although she had revised for weeks, Maya froze when she saw the first question.",
      "Maya froze when she saw the first question, although she had revised for weeks.",
      "Maya, although she had revised for weeks, froze when she saw the first question.",
    ],
    notes: [
      "The reader learns about the revision first, so the freeze lands as a surprise at the end.",
      "The freeze comes first; the revision is added afterwards, almost as an ironic afterthought.",
      "The clause interrupts the sentence, delaying the main verb and building suspense.",
    ],
  },
  {
    name: "The storm",
    versions: [
      "Because the storm had cut the power, the village spent the night in darkness.",
      "The village spent the night in darkness because the storm had cut the power.",
      "The village, because the storm had cut the power, spent the night in darkness.",
    ],
    notes: [
      "Cause first: the reader understands why before seeing the result.",
      "Result first: the darkness gets the emphasis; the explanation follows.",
      "The interruption slows the sentence down, so the darkness feels long in coming.",
    ],
  },
];

function ClauseMover() {
  const [ci, setCi] = useState(0);
  const [pi, setPi] = useState(0);
  const c = CLAUSES[ci];
  return (
    <div className="visual en-clause">
      <Tabs label="Sentence" items={CLAUSES} index={ci} onPick={setCi} />
      <div className="en-pick">
        <p className="en-pick-label">Where the subordinate clause goes</p>
        <Tabs label="Position" items={POSITIONS} index={pi} onPick={setPi} />
      </div>
      <p className="en-switch-text" aria-live="polite">{c.versions[pi]}</p>
      <p className="en-tl-note">{c.notes[pi]}</p>
    </div>
  );
}

/* ---------- Main points: separate main from subsidiary points in a paragraph ---------- */

const PARAS: { name: string; sentences: { text: string; main: boolean; note: string }[] }[] = [
  {
    name: "City trees",
    sentences: [
      { text: "Trees make cities healthier places to live.", main: true, note: "The main claim." },
      { text: "A single large tree can shade a whole pavement.", main: false, note: "An example of the cooling benefit." },
      { text: "They cool streets during heatwaves.", main: true, note: "A main benefit." },
      { text: "My grandfather planted the oak outside our flat in 1990.", main: false, note: "A personal anecdote: cut it." },
      { text: "They also absorb traffic pollution.", main: true, note: "A second main benefit." },
    ],
  },
  {
    name: "Teen sleep",
    sentences: [
      { text: "Many teenagers do not get enough sleep.", main: true, note: "The main claim." },
      { text: "One student said she often scrolls until 1 a.m.", main: false, note: "An example: it illustrates, so it can go." },
      { text: "Screens late at night delay sleep.", main: true, note: "A main cause." },
      { text: "Early school starts make the problem worse.", main: true, note: "A second main cause." },
      { text: "Interestingly, cats sleep for up to sixteen hours a day.", main: false, note: "Off the point." },
    ],
  },
];

function MainPoints() {
  const [pi, setPi] = useState(0);
  const [show, setShow] = useState(false);
  const p = PARAS[pi];
  return (
    <div className="visual en-main">
      <Tabs label="Paragraph" items={PARAS} index={pi} onPick={(i) => { setPi(i); setShow(false); }} />
      <button type="button" className="btn btn-quiet" aria-pressed={show} onClick={() => setShow(!show)}>
        {show ? "Show the paragraph" : "Show the main points"}
      </button>
      <ul className="en-switch-list" aria-live="polite">
        {p.sentences.map((s) => (
          <li key={s.text}>
            {show ? (
              <>
                <p className={s.main ? "en-switch-text" : "en-tl-note"}>{s.main ? <strong>{s.text}</strong> : <s>{s.text}</s>}</p>
                <p className="en-tl-note">{s.note}</p>
              </>
            ) : (
              <p className="en-tl-note">{s.text}</p>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}

/* ---------- Evidence weigher: how strong is each piece of evidence for a claim? ---------- */

const CLAIMS: { name: string; claim: string; evidence: { text: string; strength: number; why: string }[] }[] = [
  {
    name: "Homework",
    claim: "Homework improves exam results.",
    evidence: [
      { text: "A three-year study of 2,000 pupils in 40 schools found a modest link between homework and results.", strength: 3, why: "A large, long-running study across many schools; it reports the size of the effect honestly." },
      { text: "Our head teacher says homework works.", strength: 2, why: "An authority, but one person's opinion with no data." },
      { text: "My cousin did loads of homework and got top grades.", strength: 1, why: "A single anecdote: it may not apply to anyone else." },
      { text: "Everyone knows homework helps.", strength: 0, why: "A generalisation with no evidence at all." },
    ],
  },
  {
    name: "Green spaces",
    claim: "Parks improve people's mental health.",
    evidence: [
      { text: "Several independent studies in different countries link time in green spaces with lower stress.", strength: 3, why: "Repeated, independent findings from several places." },
      { text: "A park company's survey says visitors feel happier.", strength: 2, why: "Real data, but the source gains from the result." },
      { text: "I always feel better after a walk in the park.", strength: 1, why: "Personal experience: vivid but limited." },
      { text: "Parks are obviously good for you.", strength: 0, why: "An assertion presented as fact." },
    ],
  },
];
const STRENGTH = ["No real evidence", "Weak", "Moderate", "Strong"];

function EvidenceWeigher() {
  const [ci, setCi] = useState(0);
  const [ei, setEi] = useState(0);
  const c = CLAIMS[ci];
  const e = c.evidence[ei];
  return (
    <div className="visual en-evidence">
      <Tabs label="Claim" items={CLAIMS} index={ci} onPick={(i) => { setCi(i); setEi(0); }} />
      <p className="en-tl-note">
        <strong>Claim:</strong> {c.claim}
      </p>
      <div className="en-pick">
        <p className="en-pick-label">Pick a piece of evidence</p>
        <Tabs label="Evidence" items={c.evidence.map((x, i) => ({ name: `Evidence ${i + 1}`, x }))} index={ei} onPick={setEi} />
      </div>
      <p className="en-switch-text" aria-live="polite">{e.text}</p>
      <div className="en-meter" role="img" aria-label={`Strength: ${STRENGTH[e.strength]}`}>
        {[0, 1, 2].map((n) => (
          <span key={n} className={n < e.strength ? "is-on" : ""} />
        ))}
      </div>
      <p className="en-tl-note">
        <strong>{STRENGTH[e.strength]}.</strong> {e.why}
      </p>
    </div>
  );
}

export const visuals: Record<string, ComponentType> = {
  "evidence-weigher": EvidenceWeigher,
  "clause-mover": ClauseMover,
  "main-points": MainPoints,
  "morph-split": MorphSplit,
  "sentence-shaper": SentenceShaper,
  "bias-lens": BiasLens,
};
