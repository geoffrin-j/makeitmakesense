import { useState, type ComponentType } from "react";

/**
 * Foundation English visuals. Class names start with "en-" and are styled in styles.css.
 * Nothing here animates, so there's nothing to turn off for reduced motion.
 */

type WordClass = "noun" | "pronoun" | "verb" | "adjective" | "adverb" | "preposition" | "conjunction" | "determiner";

const CLASSES: [WordClass, string][] = [
  ["noun", "Nouns"],
  ["pronoun", "Pronouns"],
  ["verb", "Verbs"],
  ["adjective", "Adjectives"],
  ["adverb", "Adverbs"],
  ["preposition", "Prepositions"],
  ["conjunction", "Conjunctions"],
  ["determiner", "Determiners"],
];

/** A sentence as words tagged with their class ("" for punctuation), plus an optional note. */
interface Tagged {
  words: [string, WordClass | ""][];
  note?: string;
}

const t = (spec: string, note?: string): Tagged => ({
  // "The/d tired/j students/n …": d determiner, j adjective, n noun, p pronoun, v verb, a adverb, r preposition, c conjunction.
  words: spec.split(" ").map((w) => {
    const [text, code] = w.split("/");
    const map: Record<string, WordClass> = { n: "noun", p: "pronoun", v: "verb", j: "adjective", a: "adverb", r: "preposition", c: "conjunction", d: "determiner" };
    return [text, code ? map[code] : ""];
  }),
  note,
});

const SETS: { name: string; sentences: Tagged[] }[] = [
  {
    name: "Everyday sentences",
    sentences: [
      t("The/d tired/j students/n quickly/a packed/v their/d bags/n and/c left/v the/d hall/n after/r the/d exam/n ."),
      t("She/p has/v never/a seen/v a/d brighter/j moon/n over/r the/d sea/n ."),
      t("Although/c it/p was/v late/j ,/ we/p kept/v talking/v because/c the/d story/n was/v so/a good/j ."),
    ],
  },
  {
    name: "Same word, different jobs",
    sentences: [
      t("The/d light/n was/v too/a bright/j .", "Light names a thing here: a noun (the light)."),
      t("Light/v the/d candles/n carefully/a .", "Light is an action here: a verb (light the candles)."),
      t("She/p packed/v a/d light/j bag/n .", "Light describes the bag: an adjective."),
      t("Kofi/n is/v a/d fast/j runner/n .", "Fast describes runner (a noun): an adjective."),
      t("Kofi/n runs/v fast/a .", "Fast says how he runs: an adverb."),
      t("I/p have/v lived/v here/a since/r 2019/n .", "Since is followed by a noun (a year): a preposition."),
      t("I/p have/v been/v happier/j since/c I/p moved/v .", "Since is followed by a clause with its own verb (I moved): a conjunction."),
    ],
  },
];

function WordXray() {
  const [setIndex, setSetIndex] = useState(0);
  const [sentence, setSentence] = useState(0);
  const [cls, setCls] = useState<WordClass>("noun");
  const set = SETS[setIndex];
  const s = set.sentences[Math.min(sentence, set.sentences.length - 1)];
  const lit = s.words.filter(([, c]) => c === cls).map(([w]) => w);
  const label = CLASSES.find(([c]) => c === cls)![1].toLowerCase();

  return (
    <div className="visual en-xray">
      <div className="sf-samples" role="group" aria-label="Sentence set">
        {SETS.map((x, i) => (
          <button
            key={x.name}
            type="button"
            className={`sf-sample ${i === setIndex ? "is-on" : ""}`}
            aria-pressed={i === setIndex}
            onClick={() => {
              setSetIndex(i);
              setSentence(0);
            }}
          >
            {x.name}
          </button>
        ))}
      </div>
      <div className="sf-samples" role="group" aria-label="Sentence">
        {set.sentences.map((_, i) => (
          <button key={i} type="button" className={`sf-sample ${i === sentence ? "is-on" : ""}`} aria-pressed={i === sentence} onClick={() => setSentence(i)}>
            {i + 1}
          </button>
        ))}
      </div>
      <p className="en-xray-sentence" aria-live="polite">
        {s.words.map(([w, c], i) => (
          <span key={i}>
            {i > 0 && c !== "" && " "}
            <span className={c === cls ? "en-lit" : undefined}>{w}</span>
          </span>
        ))}
      </p>
      <div className="sf-samples en-classes" role="group" aria-label="Word class to light up">
        {CLASSES.map(([c, name]) => (
          <button key={c} type="button" className={`sf-sample ${c === cls ? "is-on" : ""}`} aria-pressed={c === cls} onClick={() => setCls(c)}>
            {name}
          </button>
        ))}
      </div>
      <p className="en-xray-count" role="status">
        {lit.length === 0 ? `No ${label} in this sentence.` : `${lit.length} ${lit.length === 1 ? label.replace(/s$/, "") : label}: ${lit.join(", ")}`}
      </p>
      {s.note && <p className="en-xray-note">{s.note}</p>}
    </div>
  );
}

/* ---------- Word builder: prefix + root + suffix ---------- */

/** Real words from each root: [prefix, suffix, meaning] ("" for none). */
const ROOTS: { root: string; meaning: string; words: [string, string, string][] }[] = [
  {
    root: "port",
    meaning: "carry",
    words: [
      ["", "", "a harbour where ships load and unload (on its own it's a word too)"],
      ["trans", "", "to carry or move from one place to another"],
      ["ex", "", "to send goods out of a country to sell"],
      ["im", "", "to bring goods into a country (here im- means in)"],
      ["re", "", "to carry back news: to tell what happened"],
      ["", "able", "light enough to be carried"],
      ["trans", "able", "able to be moved from place to place"],
      ["ex", "able", "able to be sold abroad"],
      ["im", "able", "able to be brought into a country"],
      ["re", "able", "important or serious enough to be reported"],
      ["", "er", "a person who carries luggage"],
      ["trans", "er", "a vehicle or machine that carries things"],
      ["ex", "er", "a person or company that sells goods abroad"],
      ["im", "er", "a person or company that brings goods in from abroad"],
      ["re", "er", "a person who reports the news"],
    ],
  },
  {
    root: "spect",
    meaning: "look",
    words: [
      ["in", "", "to look at closely"],
      ["in", "or", "a person whose job is to look closely and check"],
      ["", "ator", "a person who watches an event"],
      ["re", "", "to look up to someone; to treat with care"],
      ["re", "ful", "showing respect"],
      ["pro", "", "a look forward: a chance of something happening"],
      ["pro", "or", "a person who searches for gold or minerals"],
      ["retro", "", "looking back on the past (in retrospect)"],
    ],
  },
  {
    root: "dict",
    meaning: "say",
    words: [
      ["pre", "", "to say what will happen before it happens"],
      ["pre", "ion", "a statement about what will happen"],
      ["contra", "ion", "a statement that says the opposite"],
      ["", "ion", "the way a person says words clearly (or their choice of words)"],
      ["contra", "", "to say the opposite of what someone has said"],
      ["", "ionary", "a book that says what words mean"],
      ["", "ate", "to say words aloud for someone to write down"],
      ["ver", "", "the decision said at the end of a trial (ver = true)"],
    ],
  },
  {
    root: "struct",
    meaning: "build",
    words: [
      ["con", "", "to build"],
      ["con", "ion", "the process of building"],
      ["con", "ive", "helpful, building something up (constructive advice)"],
      ["con", "or", "a person or company that builds"],
      ["de", "ion", "the destroying of something"],
      ["de", "ive", "causing damage"],
      ["", "ure", "the way something is built or organised"],
      ["in", "", "to teach someone how to do something"],
      ["in", "or", "a person who teaches a skill"],
      ["in", "ion", "a statement telling someone what to do"],
      ["in", "ive", "giving useful knowledge"],
    ],
  },
  {
    root: "vis",
    meaning: "see",
    words: [
      ["", "ible", "able to be seen"],
      ["in", "ible", "not able to be seen"],
      ["", "ion", "the ability to see; a picture in the mind"],
      ["tele", "ion", "a machine that shows pictures from far away"],
      ["", "ual", "to do with seeing; using pictures"],
      ["re", "ion", "looking again at work to learn or improve it"],
    ],
  },
];

function Picker({ label, options, value, onChange }: { label: string; options: string[]; value: string; onChange: (v: string) => void }) {
  return (
    <div className="en-pick">
      <p className="en-pick-label">{label}</p>
      <div className="sf-samples" role="group" aria-label={label}>
        {options.map((o) => (
          <button key={o || "none"} type="button" className={`sf-sample ${o === value ? "is-on" : ""}`} aria-pressed={o === value} onClick={() => onChange(o)}>
            {o ? (label === "Prefix" ? `${o}-` : `-${o}`) : "none"}
          </button>
        ))}
      </div>
    </div>
  );
}

function WordBuilder() {
  const [ri, setRi] = useState(0);
  const [pre, setPre] = useState("");
  const [suf, setSuf] = useState("");
  const r = ROOTS[ri];
  const prefixes = ["", ...new Set(r.words.map((w) => w[0]).filter(Boolean))];
  const suffixes = ["", ...new Set(r.words.map((w) => w[1]).filter(Boolean))];
  const hit = r.words.find((w) => w[0] === pre && w[1] === suf);
  const spell = (w: [string, string, string]) => w[0] + r.root + w[1];

  return (
    <div className="visual en-builder">
      <div className="en-pick">
        <p className="en-pick-label">Root</p>
        <div className="sf-samples" role="group" aria-label="Root">
          {ROOTS.map((x, i) => (
            <button
              key={x.root}
              type="button"
              className={`sf-sample ${i === ri ? "is-on" : ""}`}
              aria-pressed={i === ri}
              onClick={() => {
                setRi(i);
                setPre("");
                setSuf("");
              }}
            >
              {x.root} ({x.meaning})
            </button>
          ))}
        </div>
      </div>
      <Picker label="Prefix" options={prefixes} value={pre} onChange={setPre} />
      <Picker label="Suffix" options={suffixes} value={suf} onChange={setSuf} />
      <p className="en-built" aria-live="polite">
        {pre && <span className="en-part">{pre}</span>}
        <span className="en-part is-root">{r.root}</span>
        {suf && <span className="en-part">{suf}</span>}
      </p>
      {hit ? (
        <p className="en-verdict is-word">
          <strong>{spell(hit)}</strong>: {hit[2]}.
        </p>
      ) : pre === "" && suf === "" ? (
        <p className="en-verdict">The root on its own isn't a word. Add a prefix, a suffix or both.</p>
      ) : (
        <p className="en-verdict">
          That one isn't in this builder's list, and it may not be a word. Common words from this root: {r.words.map(spell).join(", ")}.
        </p>
      )}
    </div>
  );
}

/* ---------- Tense timeline ---------- */

type Shape = { kind: "point"; at: number } | { kind: "habit" } | { kind: "span"; at: number } | { kind: "perfect"; from: number; to: number };

const TENSES: { name: string; form: string; example: string; use: string; shape: Shape }[] = [
  { name: "Simple past", form: "verb + -ed (or irregular form)", example: "She **walked** to school.", use: "A finished action in the past.", shape: { kind: "point", at: -1 } },
  { name: "Simple present", form: "verb (+ -s with he, she, it)", example: "She **walks** to school.", use: "Habits, facts and things true now.", shape: { kind: "habit" } },
  { name: "Simple future", form: "will + verb", example: "She **will walk** to school.", use: "A prediction or decision about the future.", shape: { kind: "point", at: 1 } },
  { name: "Past continuous", form: "was/were + -ing", example: "She **was walking** to school when it rained.", use: "An action in progress at a time in the past.", shape: { kind: "span", at: -1 } },
  { name: "Present continuous", form: "am/is/are + -ing", example: "She **is walking** to school.", use: "An action in progress now.", shape: { kind: "span", at: 0 } },
  { name: "Future continuous", form: "will be + -ing", example: "She **will be walking** to school at eight.", use: "An action in progress at a time in the future.", shape: { kind: "span", at: 1 } },
  { name: "Past perfect", form: "had + participle", example: "She **had walked** home before it rained.", use: "An action before another past action.", shape: { kind: "perfect", from: -1.7, to: -0.8 } },
  { name: "Present perfect", form: "have/has + participle", example: "She **has walked** to school every day this term.", use: "A past action linked to now.", shape: { kind: "perfect", from: -1.1, to: 0 } },
  { name: "Future perfect", form: "will have + participle", example: "She **will have walked** 500 km by July.", use: "An action complete before a time in the future.", shape: { kind: "perfect", from: 0.2, to: 1.2 } },
];

function Bold({ text }: { text: string }) {
  return (
    <>
      {text.split(/(\*\*[^*]+\*\*)/g).map((part, i) =>
        part.startsWith("**") ? <strong key={i}>{part.slice(2, -2)}</strong> : <span key={i}>{part}</span>,
      )}
    </>
  );
}

function TenseTimeline() {
  const [i, setI] = useState(0);
  const t = TENSES[i];
  const x = (v: number) => 160 + v * 70;
  const s = t.shape;
  return (
    <div className="visual en-timeline">
      <div className="sf-samples" role="group" aria-label="Tense">
        {TENSES.map((x, k) => (
          <button key={x.name} type="button" className={`sf-sample ${k === i ? "is-on" : ""}`} aria-pressed={k === i} onClick={() => setI(k)}>
            {x.name}
          </button>
        ))}
      </div>
      <svg viewBox="0 0 320 96" className="en-timeline-svg" role="img" aria-label={`${t.name} on a timeline: ${t.use}`}>
        <line x1="10" y1="56" x2="310" y2="56" className="en-tl-axis" />
        <polygon points="310,56 302,51 302,61" className="en-tl-head" />
        <line x1="160" y1="44" x2="160" y2="68" className="en-tl-now" />
        <text x="55" y="86" textAnchor="middle" className="en-tl-label">PAST</text>
        <text x="160" y="86" textAnchor="middle" className="en-tl-label">NOW</text>
        <text x="265" y="86" textAnchor="middle" className="en-tl-label">FUTURE</text>
        {s.kind === "point" && <circle cx={x(s.at)} cy="56" r="7" className="en-tl-mark" />}
        {s.kind === "habit" && [-1.8, -1.2, -0.6, 0, 0.6, 1.2, 1.8].map((v) => <circle key={v} cx={x(v)} cy="56" r="4.5" className="en-tl-mark" />)}
        {s.kind === "span" && (
          <>
            <rect x={x(s.at) - 38} y="49" width="76" height="14" rx="7" className="en-tl-span" />
            <line x1={x(s.at)} y1="34" x2={x(s.at)} y2="49" className="en-tl-ref" />
            <text x={x(s.at)} y="28" textAnchor="middle" className="en-tl-small">at that time</text>
          </>
        )}
        {s.kind === "perfect" && (
          <>
            <circle cx={x(s.from)} cy="56" r="6" className="en-tl-mark" />
            <path d={`M ${x(s.from)} 48 Q ${(x(s.from) + x(s.to)) / 2} 18 ${x(s.to)} 46`} className="en-tl-arc" />
            <polygon points={`${x(s.to)},48 ${x(s.to) - 7},40 ${x(s.to) + 3},38`} className="en-tl-head" />
            <line x1={x(s.to)} y1="46" x2={x(s.to)} y2="66" className="en-tl-ref" />
          </>
        )}
      </svg>
      <p className="en-tl-example">
        <Bold text={t.example} />
      </p>
      <p className="en-tl-note">
        <strong>Form:</strong> {t.form}. <strong>Use:</strong> {t.use}
      </p>
    </div>
  );
}

/* ---------- Sentence joiner ---------- */

const cap = (x: string) => x.charAt(0).toUpperCase() + x.slice(1);

const JOINERS: { id: string; label: string; make: (a: string, b: string) => string; kind: string; meaning: string; ok: boolean }[] = [
  { id: "stop", label: "full stop", make: (a, b) => `${cap(a)}. ${cap(b)}.`, kind: "Two simple sentences", meaning: "Separate ideas: the link is left to the reader.", ok: true },
  { id: "comma", label: "comma only", make: (a, b) => `${cap(a)}, ${b}.`, kind: "Comma splice: not correct", meaning: "A comma can't join two main clauses on its own.", ok: false },
  { id: "and", label: ", and", make: (a, b) => `${cap(a)}, and ${b}.`, kind: "Compound sentence", meaning: "And adds one idea to another.", ok: true },
  { id: "so", label: ", so", make: (a, b) => `${cap(a)}, so ${b}.`, kind: "Compound sentence", meaning: "So shows that the second idea is a result of the first.", ok: true },
  { id: "but", label: ", but", make: (a, b) => `${cap(a)}, but ${b}.`, kind: "Compound sentence", meaning: "But shows a contrast.", ok: true },
  { id: "semi", label: "semicolon", make: (a, b) => `${cap(a)}; ${b}.`, kind: "Compound sentence (semicolon)", meaning: "A semicolon joins two closely linked main clauses.", ok: true },
  { id: "because", label: "because", make: (a, b) => `${cap(b)} because ${a}.`, kind: "Complex sentence", meaning: "Because makes the first idea the reason for the second.", ok: true },
  { id: "because-first", label: "Because …,", make: (a, b) => `Because ${a}, ${b}.`, kind: "Complex sentence (subordinate clause first, then a comma)", meaning: "The reason comes first, building up to the result.", ok: true },
  { id: "although-first", label: "Although …,", make: (a, b) => `Although ${a}, ${b}.`, kind: "Complex sentence (subordinate clause first, then a comma)", meaning: "Although shows a surprising contrast.", ok: true },
  { id: "when-first", label: "When …,", make: (a, b) => `When ${a}, ${b}.`, kind: "Complex sentence (subordinate clause first, then a comma)", meaning: "When shows that one thing happened at the time of the other.", ok: true },
];

const PAIRS: { a: string; b: string; fits: string[] }[] = [
  { a: "the road was icy", b: "the bus was late", fits: ["stop", "and", "so", "semi", "because", "because-first"] },
  { a: "she trained every day", b: "she didn't make the team", fits: ["stop", "but", "semi", "although-first"] },
  { a: "the bell rang", b: "everyone left the room", fits: ["stop", "and", "so", "semi", "because", "because-first", "when-first"] },
];

function SentenceJoiner() {
  const [pi, setPi] = useState(0);
  const [ji, setJi] = useState(2);
  const pair = PAIRS[pi];
  const j = JOINERS[ji];
  const fits = pair.fits.includes(j.id);
  return (
    <div className="visual en-joiner">
      <div className="en-pick">
        <p className="en-pick-label">Two ideas</p>
        <div className="sf-samples" role="group" aria-label="Pair of ideas">
          {PAIRS.map((p, i) => (
            <button key={i} type="button" className={`sf-sample ${i === pi ? "is-on" : ""}`} aria-pressed={i === pi} onClick={() => setPi(i)}>
              {cap(p.a)} / {p.b}
            </button>
          ))}
        </div>
      </div>
      <div className="en-pick">
        <p className="en-pick-label">Join with</p>
        <div className="sf-samples" role="group" aria-label="Joining word or punctuation">
          {JOINERS.map((x, i) => (
            <button key={x.id} type="button" className={`sf-sample ${i === ji ? "is-on" : ""}`} aria-pressed={i === ji} onClick={() => setJi(i)}>
              {x.label}
            </button>
          ))}
        </div>
      </div>
      <p className={`en-joined${j.ok ? "" : " is-wrong"}`} aria-live="polite">
        {j.make(pair.a, pair.b)}
      </p>
      <p className="en-tl-note">
        <strong>{j.kind}.</strong> {j.meaning}
        {j.ok && !fits && j.id !== "stop" && " It's correct grammar, but does that link make sense for these two ideas?"}
      </p>
    </div>
  );
}

/* ---------- Conditional builder ---------- */

const CONDITIONALS: { name: string; ifPart: string; result: string; pattern: string; likely: number; meaning: string }[] = [
  { name: "Zero", ifPart: "If you heat ice,", result: "it melts.", pattern: "if + present, present", likely: 4, meaning: "Always true: a fact or general rule." },
  { name: "First", ifPart: "If it rains tomorrow,", result: "we'll stay inside.", pattern: "if + present, will + verb", likely: 3, meaning: "A real possibility in the future." },
  { name: "Second", ifPart: "If I had wings,", result: "I would fly to school.", pattern: "if + past, would + verb", likely: 1, meaning: "Unlikely or imaginary, now or in the future." },
  { name: "Third", ifPart: "If we had left earlier,", result: "we would have caught the train.", pattern: "if + had + participle, would have + participle", likely: 0, meaning: "Impossible: imagining a different past that can't change." },
];
const LIKELY = ["Can't happen now (the past is fixed)", "Unlikely or imaginary", "", "Likely, possible", "Always true"];

function ConditionalBuilder() {
  const [i, setI] = useState(1);
  const c = CONDITIONALS[i];
  return (
    <div className="visual en-cond">
      <div className="sf-samples" role="group" aria-label="Conditional type">
        {CONDITIONALS.map((x, k) => (
          <button key={x.name} type="button" className={`sf-sample ${k === i ? "is-on" : ""}`} aria-pressed={k === i} onClick={() => setI(k)}>
            {x.name} conditional
          </button>
        ))}
      </div>
      <p className="en-joined" aria-live="polite">
        <span className="en-cond-if">{c.ifPart}</span> <span className="en-cond-result">{c.result}</span>
      </p>
      <p className="en-tl-note">
        <strong>Pattern:</strong> {c.pattern}
      </p>
      <div className="en-meter" role="img" aria-label={`How likely: ${LIKELY[c.likely]}`}>
        {[0, 1, 2, 3, 4].map((n) => (
          <span key={n} className={n <= c.likely ? "is-on" : ""} />
        ))}
      </div>
      <p className="en-tl-note">{c.meaning}</p>
    </div>
  );
}

/* ---------- Punctuation switch: the same words, with and without a mark ---------- */

const SWITCH_SETS: { name: string; items: { off: string; on: string; offMeans: string; onMeans: string }[] }[] = [
  {
    name: "Commas",
    items: [
      { off: "Let's eat Grandma!", on: "Let's eat, Grandma!", offMeans: "Grandma is the meal.", onMeans: "Grandma is being invited to eat." },
      { off: "I love cooking my family and my dog.", on: "I love cooking, my family and my dog.", offMeans: "A very worrying hobby.", onMeans: "Three things the writer loves." },
      { off: "The students who were late missed the test.", on: "The students, who were late, missed the test.", offMeans: "Only the late students missed it.", onMeans: "All the students were late and missed it." },
    ],
  },
  {
    name: "Speech marks",
    items: [
      { off: "Ama said the teacher is late.", on: "\"Ama,\" said the teacher, \"is late.\"", offMeans: "Ama is speaking; the teacher is late.", onMeans: "The teacher is speaking; Ama is late." },
      { off: "The passenger said the pilot was asleep.", on: "\"The passenger,\" said the pilot, \"was asleep.\"", offMeans: "The pilot was asleep (worrying).", onMeans: "The passenger was asleep (fine)." },
    ],
  },
  {
    name: "Hyphens",
    items: [
      { off: "a man eating shark", on: "a man-eating shark", offMeans: "A man is eating a shark.", onMeans: "A shark that eats people." },
      { off: "twenty five-dollar bills", on: "twenty-five dollar bills", offMeans: "20 bills, each worth $5.", onMeans: "25 bills, each worth $1." },
      { off: "We had to recover the sofa.", on: "We had to re-cover the sofa.", offMeans: "We had to get the sofa back.", onMeans: "We had to put new fabric on the sofa." },
    ],
  },
];

function PunctuationSwitch() {
  const [si, setSi] = useState(0);
  const [on, setOn] = useState(false);
  const set = SWITCH_SETS[si];
  return (
    <div className="visual en-switch">
      <div className="sf-samples" role="group" aria-label="Punctuation">
        {SWITCH_SETS.map((x, i) => (
          <button
            key={x.name}
            type="button"
            className={`sf-sample ${i === si ? "is-on" : ""}`}
            aria-pressed={i === si}
            onClick={() => {
              setSi(i);
              setOn(false);
            }}
          >
            {x.name}
          </button>
        ))}
      </div>
      <button type="button" className="btn btn-quiet" aria-pressed={on} onClick={() => setOn(!on)}>
        Punctuation: {on ? "on" : "off"}
      </button>
      <ul className="en-switch-list" aria-live="polite">
        {set.items.map((it) => (
          <li key={it.off}>
            <p className="en-switch-text">{on ? it.on : it.off}</p>
            <p className="en-tl-note">{on ? it.onMeans : it.offMeans}</p>
          </li>
        ))}
      </ul>
    </div>
  );
}

/* ---------- Apostrophe builder ---------- */

const OWNERS: { owner: string; form: string; rule: string }[] = [
  { owner: "the girl", form: "the girl's", rule: "One owner: add 's." },
  { owner: "the girls", form: "the girls'", rule: "A plural ending in s: add just an apostrophe." },
  { owner: "the children", form: "the children's", rule: "A plural not ending in s: add 's." },
  { owner: "the boss", form: "the boss's", rule: "One owner whose name ends in s: add 's (you say the extra syllable)." },
  { owner: "the bosses", form: "the bosses'", rule: "A plural ending in s: add just an apostrophe." },
  { owner: "the women", form: "the women's", rule: "A plural not ending in s: add 's." },
  { owner: "James", form: "James's", rule: "A name ending in s: James's (James' is also accepted; be consistent)." },
  { owner: "my parents", form: "my parents'", rule: "A plural ending in s: add just an apostrophe." },
];

function ApostropheBuilder() {
  const [i, setI] = useState(0);
  const o = OWNERS[i];
  const k = o.form.lastIndexOf("'");
  return (
    <div className="visual en-apos">
      <p className="en-pick-label">Who owns the coats?</p>
      <div className="sf-samples" role="group" aria-label="Owner">
        {OWNERS.map((x, n) => (
          <button key={x.owner} type="button" className={`sf-sample ${n === i ? "is-on" : ""}`} aria-pressed={n === i} onClick={() => setI(n)}>
            {x.owner}
          </button>
        ))}
      </div>
      <p className="en-built" aria-live="polite">
        <span>{o.form.slice(0, k)}</span>
        <span className="en-part is-root">{o.form.slice(k)}</span>
        <span>&nbsp;coats</span>
      </p>
      <p className="en-tl-note">{o.rule} Check: write the owner first ({o.owner}), then add the apostrophe.</p>
    </div>
  );
}

/* ---------- Register dial: one message at four levels of formality ---------- */

const REGISTERS: { label: string; who: string; note: string }[] = [
  { label: "Slang", who: "close friends", note: "Slang, contractions, no full sentences, sometimes dialect." },
  { label: "Informal", who: "friends and family", note: "Contractions and everyday words, but standard grammar." },
  { label: "Neutral", who: "most people", note: "Polite, clear, everyday standard English." },
  { label: "Formal", who: "officials and strangers", note: "Full forms, precise vocabulary, polite and impersonal phrasing." },
];
const MESSAGES: { topic: string; versions: string[] }[] = [
  {
    topic: "Missing practice",
    versions: [
      "Can't make practice, gutted, gonna be well behind lol",
      "Sorry, I can't make practice today. I'm gutted!",
      "I'm sorry, but I won't be able to come to practice today.",
      "I regret that I will be unable to attend today's practice session.",
    ],
  },
  {
    topic: "Asking for help",
    versions: [
      "Yo, this homework's doing my head in, help?",
      "Hi! I'm really stuck on the homework. Can you help?",
      "Could you help me with the homework? I'm finding it difficult.",
      "I would be grateful for some guidance with the homework, as I am finding it challenging.",
    ],
  },
  {
    topic: "Noise complaint",
    versions: [
      "Your music is mad loud, turn it down innit",
      "Hey, your music's really loud. Could you turn it down a bit?",
      "Please could you turn your music down? It's quite loud.",
      "I would be grateful if you could reduce the volume of your music, as it is causing a disturbance.",
    ],
  },
];

function RegisterDial() {
  const [mi, setMi] = useState(0);
  const [ri, setRi] = useState(0);
  const r = REGISTERS[ri];
  return (
    <div className="visual en-register">
      <div className="sf-samples" role="group" aria-label="Message">
        {MESSAGES.map((m, i) => (
          <button key={m.topic} type="button" className={`sf-sample ${i === mi ? "is-on" : ""}`} aria-pressed={i === mi} onClick={() => setMi(i)}>
            {m.topic}
          </button>
        ))}
      </div>
      <div className="en-pick">
        <p className="en-pick-label">Register</p>
        <div className="sf-samples" role="group" aria-label="Register">
          {REGISTERS.map((x, i) => (
            <button key={x.label} type="button" className={`sf-sample ${i === ri ? "is-on" : ""}`} aria-pressed={i === ri} onClick={() => setRi(i)}>
              {x.label}
            </button>
          ))}
        </div>
      </div>
      <div className="en-meter" role="img" aria-label={`Formality: ${r.label}`}>
        {[0, 1, 2, 3].map((n) => (
          <span key={n} className={n <= ri ? "is-on" : ""} />
        ))}
      </div>
      <p className="en-switch-text" aria-live="polite">{MESSAGES[mi].versions[ri]}</p>
      <p className="en-tl-note">
        <strong>For {r.who}.</strong> {r.note}
      </p>
    </div>
  );
}

/* ---------- PEE builder: Point, Evidence, Explain ---------- */

const PEE_SETS: { text: string; question: string; parts: [string, string, string] }[] = [
  {
    text: "The old lighthouse keeper climbed the stairs slowly, gripping the rail, and paused at every landing to catch his breath.",
    question: "What impression do you get of the lighthouse keeper?",
    parts: [
      "The lighthouse keeper seems old and physically frail.",
      "He climbs \"slowly, gripping the rail\" and pauses \"to catch his breath\".",
      "\"Gripping\" suggests he needs the rail to stay steady, and stopping at every landing shows how exhausting the climb is for him, so the reader feels sympathy for his struggle.",
    ],
  },
  {
    text: "The market roared with life: traders bellowed prices, scooters wove between the stalls and the air was thick with spices.",
    question: "How does the writer make the market seem lively?",
    parts: [
      "The writer makes the market seem loud and full of energy.",
      "It \"roared with life\" and traders \"bellowed\" their prices.",
      "\"Roared\" makes the whole market sound like a living animal, and \"bellowed\" suggests shouting at full volume, so the reader can almost hear the noise and excitement.",
    ],
  },
];
const PEE_LABELS = ["Point", "Evidence", "Explain"];
const PEE_VERDICT = ["Nothing yet: add a point that answers the question.", "A point alone: it answers, but proves nothing.", "Point + evidence: proved, but not explained.", "Point, evidence and explanation: a strong answer."];

function PeeBuilder() {
  const [si, setSi] = useState(0);
  const [n, setN] = useState(0);
  const set = PEE_SETS[si];
  return (
    <div className="visual en-pee">
      <div className="sf-samples" role="group" aria-label="Example">
        {PEE_SETS.map((_, i) => (
          <button
            key={i}
            type="button"
            className={`sf-sample ${i === si ? "is-on" : ""}`}
            aria-pressed={i === si}
            onClick={() => {
              setSi(i);
              setN(0);
            }}
          >
            Example {i + 1}
          </button>
        ))}
      </div>
      <p className="en-tl-note">
        <strong>Text:</strong> {set.text}
      </p>
      <p className="en-pick-label">{set.question}</p>
      <div className="sf-samples" role="group" aria-label="Parts of the answer">
        {PEE_LABELS.map((l, i) => (
          <button key={l} type="button" className={`sf-sample ${i < n ? "is-on" : ""}`} aria-pressed={i < n} onClick={() => setN(i + 1 === n ? i : i + 1)}>
            {i < n ? "✓ " : "+ "}
            {l}
          </button>
        ))}
      </div>
      <p className="en-switch-text" aria-live="polite">
        {n === 0
          ? "…"
          : set.parts.slice(0, n).map((p, i) => (
              <span key={i} className={`en-pee-part is-${i}`}>
                {p}{" "}
              </span>
            ))}
      </p>
      <div className="en-meter" role="img" aria-label={PEE_VERDICT[n]}>
        {[0, 1, 2].map((k) => (
          <span key={k} className={k < n ? "is-on" : ""} />
        ))}
      </div>
      <p className="en-tl-note">{PEE_VERDICT[n]}</p>
    </div>
  );
}

/* ---------- Story mountain ---------- */

const MOUNTAIN: { stage: string; does: string; example: string }[] = [
  { stage: "Opening", does: "Introduces the main character, setting and a hook.", example: "Zara loved the old lighthouse, where her grandfather had once kept the lamp burning." },
  { stage: "Build-up", does: "Events start; something begins to change.", example: "One stormy evening she noticed a light flashing from the abandoned tower." },
  { stage: "Problem", does: "Something goes wrong: the conflict.", example: "Climbing up to look, she heard the door slam below and the lock click shut." },
  { stage: "Climax", does: "The point of highest tension.", example: "As waves smashed the rocks, she saw a fishing boat heading straight for them, and grabbed the dusty lamp." },
  { stage: "Resolution", does: "The problem is sorted (or not), and the story settles.", example: "The lamp flared, the boat turned in time, and at dawn the fishermen freed her, calling her the new keeper." },
];
const MX = [20, 80, 140, 200, 280];
const MY = [96, 66, 42, 14, 90];

function StoryMountain() {
  const [i, setI] = useState(0);
  const m = MOUNTAIN[i];
  return (
    <div className="visual en-mountain">
      <svg viewBox="0 0 300 110" className="en-timeline-svg" role="img" aria-label={`Story mountain: ${m.stage}`}>
        <polyline points={MX.map((x, k) => `${x},${MY[k]}`).join(" ")} className="en-tl-arc" />
        <line x1="10" y1="100" x2="290" y2="100" className="en-tl-axis" />
        {MX.map((x, k) => (
          <circle key={k} cx={x} cy={MY[k]} r={k === i ? 7 : 4.5} className={k === i ? "en-tl-mark" : "en-tl-dot"} />
        ))}
      </svg>
      <div className="sf-samples" role="group" aria-label="Stage">
        {MOUNTAIN.map((x, k) => (
          <button key={x.stage} type="button" className={`sf-sample ${k === i ? "is-on" : ""}`} aria-pressed={k === i} onClick={() => setI(k)}>
            {k + 1}. {x.stage}
          </button>
        ))}
      </div>
      <p className="en-switch-text" aria-live="polite">{m.example}</p>
      <p className="en-tl-note">
        <strong>{m.stage}:</strong> {m.does}
      </p>
    </div>
  );
}

export const visuals: Record<string, ComponentType> = {
  "word-xray": WordXray,
  "word-builder": WordBuilder,
  "tense-timeline": TenseTimeline,
  "sentence-joiner": SentenceJoiner,
  "conditional-builder": ConditionalBuilder,
  "punctuation-switch": PunctuationSwitch,
  "apostrophe-builder": ApostropheBuilder,
  "register-dial": RegisterDial,
  "pee-builder": PeeBuilder,
  "story-mountain": StoryMountain,
};
