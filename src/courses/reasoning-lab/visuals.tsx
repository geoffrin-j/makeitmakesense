import { useEffect, useId, useRef, useState, type ComponentType } from "react";

/**
 * The Reasoning Lab visuals. Classes start with "rl-" (styles.css).
 * The speed drill makes endless questions of one kind; slow or wrong answers come back a few questions
 * later until they are instant. The clock can be hidden (a timer can cause panic before it helps).
 * Nothing is saved between visits, and nothing animates.
 */

type Mode = "recall" | "compensation" | "multiply" | "percent" | "fives" | "fractions" | "bodmas" | "mixed";

interface Item {
  q: string;
  a: number;
  /** Shown when the answer is wrong or slow: the quick route. */
  how: string;
}

const pick = <T,>(xs: T[]) => xs[Math.floor(Math.random() * xs.length)];
const int = (lo: number, hi: number) => lo + Math.floor(Math.random() * (hi - lo + 1));
const minus = (s: string) => s.replace(/-/g, "−");

const lines = (...xs: string[]) => xs.join("\n");

function recall(): Item {
  const kind = pick(["table", "table", "square", "cube"]);
  if (kind === "square") {
    const n = int(11, 30);
    const r = Math.round(n / 10) * 10, d = n - r, k = Math.abs(d);
    if (d === 0) return { q: `${n}²`, a: n * n, how: `${n}² = ${n} × ${n} = ${n * n}: learn it as a fact.` };
    return {
      q: `${n}²`,
      a: n * n,
      how: lines(
        `Round number ${r}; ${n} is ${k} ${d < 0 ? "below" : "above"} it.`,
        `Step 1: ${r}² = ${r * r}`,
        `Step 2: ${r} × ${k} = ${r * k}, doubled = ${2 * r * k}`,
        `Step 3: ${k}² = ${k * k}`,
        `Step 4: ${r * r} ${d < 0 ? "−" : "+"} ${2 * r * k} + ${k * k} = ${n * n}`,
      ),
    };
  }
  if (kind === "cube") {
    const n = int(2, 15);
    return { q: `${n}³`, a: n ** 3, how: lines(`Step 1: square it: ${n}² = ${n * n}`, `Step 2: multiply once more: ${n * n} × ${n} = ${n ** 3}`) };
  }
  const a = int(11, 19), b = int(3, 19);
  return {
    q: `${a} × ${b}`,
    a: a * b,
    how: lines(`Split ${a} into 10 and ${a - 10}.`, `Step 1: 10 × ${b} = ${10 * b}`, `Step 2: ${a - 10} × ${b} = ${(a - 10) * b}`, `Step 3: add: ${10 * b} + ${(a - 10) * b} = ${a * b}`),
  };
}

function compensation(): Item {
  const round = pick([100, 200, 300, 400, 500, 1000]);
  const off = pick([1, 2, 3, 4]);
  const b = round - off;
  if (Math.random() < 0.5) {
    const a = int(120, 980);
    return {
      q: `${a} + ${b}`,
      a: a + b,
      how: lines(`${b} is ${off} below ${round}.`, `Step 1: ${a} + ${round} = ${a + round}`, `Step 2: we added ${off} too many, so ${a + round} − ${off} = ${a + b}`),
    };
  }
  const a = int(b + 20, b + 900);
  return {
    q: `${a} − ${b}`,
    a: a - b,
    how: lines(`${b} is ${off} below ${round}.`, `Step 1: ${a} − ${round} = ${a - round}`, `Step 2: we took away ${off} too many, so ${a - round} + ${off} = ${a - b}`),
  };
}

function multiply(): Item {
  const b = pick([9, 11, 19, 21, 29, 31, 49, 51, 99, 101]);
  const a = int(12, 64);
  const r = Math.round(b / 10) * 10, d = b - r, k = Math.abs(d);
  return {
    q: `${a} × ${b}`,
    a: a * b,
    how: lines(
      `${b} is ${k} ${d < 0 ? "less" : "more"} than ${r}.`,
      `Step 1: ${a} × ${r} = ${a * r}`,
      `Step 2: that's ${k === 1 ? "one lot" : `${k} lots`} of ${a} ${d < 0 ? "too many" : "too few"} (${a * k})`,
      `Step 3: ${a * r} ${d < 0 ? "−" : "+"} ${a * k} = ${a * b}`,
    ),
  };
}

function percent(): Item {
  const p = pick([5, 10, 15, 20, 25, 30, 35, 40, 45, 60, 65, 75]);
  const n = int(2, 40) * 20;
  const ten = n / 10;
  const a = (p * n) / 100;
  let how: string;
  if (p === 25) how = lines(`25% is a quarter.`, `${n} ÷ 4 = ${n / 4}`);
  else if (p === 75) how = lines(`75% is three quarters.`, `Step 1: a quarter: ${n} ÷ 4 = ${n / 4}`, `Step 2: three quarters: 3 × ${n / 4} = ${a}`);
  else if (p % 10 === 0) how = lines(`Step 1: 10% of ${n} = ${ten}`, `Step 2: ${p}% is ${p / 10} lots of 10%: ${p / 10} × ${ten} = ${a}`);
  else if (p === 5) how = lines(`Step 1: 10% of ${n} = ${ten}`, `Step 2: 5% is half of that: ${ten / 2}`);
  else
    how = lines(
      `${p}% = ${p - 5}% + 5%.`,
      `Step 1: 10% of ${n} = ${ten}, so ${p - 5}% = ${(p - 5) / 10} × ${ten} = ${((p - 5) * n) / 100}`,
      `Step 2: 5% is half of 10% = ${ten / 2}`,
      `Step 3: ${((p - 5) * n) / 100} + ${ten / 2} = ${a}`,
    );
  return { q: `${p}% of ${n}`, a, how };
}

function fives(): Item {
  const n = int(1, 12);
  return {
    q: `${n}5²`,
    a: (10 * n + 5) ** 2,
    how: lines(`Step 1: cover the 5, leaving ${n}`, `Step 2: ${n} × ${n + 1} = ${n * (n + 1)}`, `Step 3: write 25 after it: ${(10 * n + 5) ** 2}`),
  };
}

const FRACTIONS: [string, number, string][] = [
  ["1/2", 50, "a half is 50%"], ["1/4", 25, "a quarter is 25%"], ["3/4", 75, "a quarter is 25%, so 3 quarters = 3 × 25%"],
  ["1/5", 20, "a fifth is 20%"], ["2/5", 40, "1/5 = 20%, so 2/5 = 2 × 20%"], ["3/5", 60, "1/5 = 20%, so 3/5 = 3 × 20%"],
  ["4/5", 80, "1/5 = 20%, so 4/5 = 4 × 20%"], ["1/8", 12.5, "1/8 is half of 1/4: half of 25%"], ["3/8", 37.5, "1/8 = 12.5%, so 3/8 = 3 × 12.5%"],
  ["5/8", 62.5, "1/8 = 12.5%, so 5/8 = 5 × 12.5%"], ["7/8", 87.5, "1/8 = 12.5%, so 7/8 = 7 × 12.5%"], ["1/10", 10, "a tenth is 10%"],
  ["3/10", 30, "1/10 = 10%, so 3/10 = 3 × 10%"], ["1/20", 5, "1/20 is half of 1/10: half of 10%"], ["1/25", 4, "100 ÷ 25 = 4, so 1/25 = 4%"],
];

function fractions(): Item {
  const [f, a, how] = pick(FRACTIONS);
  return { q: `${f} as a %`, a, how: `${how} = ${a}%` };
}

function bodmas(): Item {
  // a + b × (c − d) ÷ e − f², built so every step is a whole number.
  for (;;) {
    const c = int(5, 15), d = int(1, c - 1), b = int(2, 9), e = pick([2, 3, 4, 5]), a = int(2, 30), f = int(2, 5);
    if ((b * (c - d)) % e) continue;
    const m = (b * (c - d)) / e;
    const ans = a + m - f * f;
    if (ans < 0) continue;
    return {
      q: `${a} + ${b} × (${c} − ${d}) ÷ ${e} − ${f}²`,
      a: ans,
      how: minus(
        lines(
          `Brackets: ${c} − ${d} = ${c - d}`,
          `Power: ${f}² = ${f * f}`,
          `× and ÷, left to right: ${b} × ${c - d} = ${b * (c - d)}, then ÷ ${e} = ${m}`,
          `+ and −, left to right: ${a} + ${m} = ${a + m}, then − ${f * f} = ${ans}`,
        ),
      ),
    };
  }
}

const MAKERS: Record<Exclude<Mode, "mixed">, () => Item> = { recall, compensation, multiply, percent, fives, fractions, bodmas };
const TARGET: Record<Mode, number> = { recall: 3, compensation: 6, multiply: 8, percent: 8, fives: 4, fractions: 3, bodmas: 20, mixed: 10 };
const NAMES: Record<Mode, string> = {
  recall: "tables, squares and cubes", compensation: "compensation sums", multiply: "multiplication shortcuts", percent: "percentages",
  fives: "squares ending in 5", fractions: "fractions to percentages", bodmas: "order of operations", mixed: "everything from Phase 1",
};

const make = (mode: Mode): Item => (mode === "mixed" ? MAKERS[pick(Object.keys(MAKERS) as Exclude<Mode, "mixed">[])]() : MAKERS[mode]());

function parse(raw: string): number | undefined {
  const t = raw.replace(/[\s,₹]/g, "").replace(/%$/, "").replace(/[−–]/g, "-");
  if (!/^-?(\d+\.?\d*|\.\d+)$/.test(t)) return undefined;
  return Number(t);
}

const ROUND = 10;

export function SpeedDrill({ mode }: { mode: Mode }) {
  const id = useId();
  const [item, setItem] = useState<Item>(() => make(mode));
  const [queue, setQueue] = useState<{ item: Item; due: number }[]>([]);
  const [count, setCount] = useState(0);
  const [instant, setInstant] = useState(0);
  const [value, setValue] = useState("");
  const [result, setResult] = useState<{ ok: boolean; secs: number; item: Item } | null>(null);
  const [showClock, setShowClock] = useState(true);
  const [now, setNow] = useState(() => Date.now());
  const started = useRef(Date.now());
  const input = useRef<HTMLInputElement>(null);
  const target = TARGET[mode];
  const done = count >= ROUND && !result;

  useEffect(() => {
    if (!showClock || result || done) return;
    const t = setInterval(() => setNow(Date.now()), 250);
    return () => clearInterval(t);
  }, [showClock, result, done]);

  const check = () => {
    const v = parse(value);
    if (v === undefined) return;
    const secs = (Date.now() - started.current) / 1000;
    const ok = Math.abs(v - item.a) < 1e-9;
    const fast = ok && secs <= target;
    setResult({ ok, secs, item });
    setCount((c) => c + 1);
    if (fast) setInstant((n) => n + 1);
    // Slow or wrong: ask again three questions later.
    if (!fast) setQueue((q) => [...q, { item, due: count + 4 }]);
  };

  const next = () => {
    const ready = queue.find((x) => x.due <= count);
    if (ready) {
      setQueue((q) => q.filter((x) => x !== ready));
      setItem(ready.item);
    } else setItem(make(mode));
    setValue("");
    setResult(null);
    started.current = Date.now();
    setNow(Date.now());
    setTimeout(() => input.current?.focus(), 0);
  };

  const restart = () => {
    setCount(0);
    setInstant(0);
    setQueue([]);
    setItem(make(mode));
    setValue("");
    setResult(null);
    started.current = Date.now();
  };

  const elapsed = Math.max(0, (now - started.current) / 1000);
  return (
    <div className="visual rl-drill">
      <div className="rl-drill-head">
        <span>
          Speed drill: {NAMES[mode]} · aim for {target} s or less
        </span>
        <label className="rl-toggle">
          <input type="checkbox" checked={showClock} onChange={(e) => setShowClock(e.target.checked)} /> Show the clock
        </label>
      </div>
      {done ? (
        <div className="rl-drill-end" aria-live="polite">
          <p>
            <strong>
              {instant} of {ROUND}
            </strong>{" "}
            were right and within {target} s.
            {queue.length > 0 ? ` ${queue.length} still need practice: they come back first next round.` : " Every one was instant."}
          </p>
          <button type="button" className="btn" onClick={restart}>
            Another round
          </button>
        </div>
      ) : (
        <>
          <p className="rl-drill-q" aria-live="polite">
            {item.q} = ?
          </p>
          {showClock && !result && <p className="rl-clock">{elapsed.toFixed(0)} s</p>}
          <form
            className="rl-drill-form"
            onSubmit={(e) => {
              e.preventDefault();
              if (result) next();
              else check();
            }}
          >
            <label htmlFor={id} className="sr-only">
              Your answer to {item.q}
            </label>
            <input
              id={id}
              ref={input}
              className="rl-drill-input"
              inputMode="decimal"
              autoComplete="off"
              value={value}
              disabled={!!result}
              onChange={(e) => setValue(e.target.value)}
            />
            <button type="submit" className="btn" disabled={!result && parse(value) === undefined}>
              {result ? "Next" : "Check"}
            </button>
          </form>
          {result && (
            <div className={`rl-drill-result ${result.ok ? "is-ok" : "is-wrong"}`} aria-live="polite">
              <p>
                <strong>
                  {result.ok ? (result.secs <= target ? "Right, and quick." : `Right, in ${result.secs.toFixed(1)} s.`) : `Not quite: it's ${result.item.a}.`}
                </strong>{" "}
                {result.ok && result.secs <= target ? "" : "It will come back in a few questions."}
              </p>
              {!(result.ok && result.secs <= target) && (
                <div className="rl-route">
                  <p>Quick route:</p>
                  {result.item.how.split("\n").map((l, i) => (
                    <p key={i}>{l}</p>
                  ))}
                </div>
              )}
            </div>
          )}
          <p className="rl-drill-count">
            Question {Math.min(count + (result ? 0 : 1), ROUND)} of {ROUND}
          </p>
        </>
      )}
    </div>
  );
}

/* ---------- Timed set: a fixed number of questions against the clock, reviewed at the end ---------- */

const fmtTime = (s: number) => `${Math.floor(s / 60)}:${String(Math.max(0, Math.floor(s % 60))).padStart(2, "0")}`;

export function TimedSet({ mode, count, seconds, pass }: { mode: Mode; count: number; seconds: number; pass?: number }) {
  const id = useId();
  const [stage, setStage] = useState<"ready" | "running" | "done">("ready");
  const [timed, setTimed] = useState(true);
  const [items, setItems] = useState<Item[]>([]);
  const [answers, setAnswers] = useState<string[]>([]);
  const [value, setValue] = useState("");
  const [startAt, setStartAt] = useState(0);
  const [endAt, setEndAt] = useState(0);
  const [now, setNow] = useState(() => Date.now());
  const input = useRef<HTMLInputElement>(null);
  const k = answers.length;
  const left = seconds - (now - startAt) / 1000;

  useEffect(() => {
    if (stage !== "running") return;
    const t = setInterval(() => setNow(Date.now()), 250);
    return () => clearInterval(t);
  }, [stage]);

  const finish = (list: string[]) => {
    setAnswers(list);
    setEndAt(Date.now());
    setStage("done");
  };

  useEffect(() => {
    if (stage === "running" && timed && left <= 0) finish(answers);
  }, [stage, timed, left, answers]);

  const start = () => {
    const list: Item[] = [];
    const seen = new Set<string>();
    while (list.length < count) {
      const it = make(mode);
      if (!seen.has(it.q)) { seen.add(it.q); list.push(it); }
    }
    setItems(list);
    setAnswers([]);
    setValue("");
    setStartAt(Date.now());
    setNow(Date.now());
    setStage("running");
    setTimeout(() => input.current?.focus(), 0);
  };

  const submit = () => {
    const list = [...answers, value];
    setValue("");
    if (list.length >= count) finish(list);
    else {
      setAnswers(list);
      setTimeout(() => input.current?.focus(), 0);
    }
  };

  if (stage === "ready") {
    return (
      <div className="visual rl-drill rl-timed">
        <p className="rl-timed-title">
          Timed set: {count} questions on {NAMES[mode]} in {fmtTime(seconds)}
        </p>
        <p>
          Answers aren't marked until the end, as in an exam. Skip a question by leaving it blank.
          {pass ? ` Pass mark: ${pass} or more right within the time.` : ""}
        </p>
        <label className="rl-toggle">
          <input type="checkbox" checked={!timed} onChange={(e) => setTimed(!e.target.checked)} /> Practise without the clock first
        </label>
        <button type="button" className="btn" onClick={start}>
          Start
        </button>
      </div>
    );
  }

  if (stage === "running") {
    const it = items[k];
    return (
      <div className="visual rl-drill rl-timed">
        <div className="rl-drill-head">
          <span>
            Question {k + 1} of {count}
          </span>
          {timed && <span className={`rl-countdown${left < 30 ? " is-low" : ""}`} role="timer">{fmtTime(left)} left</span>}
        </div>
        <p className="rl-drill-q">{it.q} = ?</p>
        <form
          className="rl-drill-form"
          onSubmit={(e) => {
            e.preventDefault();
            submit();
          }}
        >
          <label htmlFor={id} className="sr-only">
            Your answer to {it.q}
          </label>
          <input id={id} ref={input} className="rl-drill-input" inputMode="decimal" autoComplete="off" value={value} onChange={(e) => setValue(e.target.value)} />
          <button type="submit" className="btn">
            {k + 1 === count ? "Finish" : value.trim() ? "Next" : "Skip"}
          </button>
        </form>
        <button type="button" className="btn-text rl-stop" onClick={() => finish([...answers, value])}>
          Stop and see my results
        </button>
      </div>
    );
  }

  const right = items.filter((it, i) => parse(answers[i] ?? "") !== undefined && Math.abs(parse(answers[i])! - it.a) < 1e-9).length;
  const used = Math.min(seconds, (endAt - startAt) / 1000);
  return (
    <div className="visual rl-drill rl-timed">
      <p className="rl-timed-title" aria-live="polite">
        {right} of {count} right{timed ? ` in ${fmtTime(used)}` : ` (untimed, ${fmtTime((endAt - startAt) / 1000)})`}.
        {pass && timed ? (right >= pass ? " That's a pass." : ` The pass mark is ${pass}: worth another go.`) : ""}
      </p>
      <ol className="rl-review">
        {items.map((it, i) => {
          const a = answers[i];
          const ok = a !== undefined && parse(a) !== undefined && Math.abs(parse(a)! - it.a) < 1e-9;
          return (
            <li key={i} className={ok ? "is-ok" : "is-wrong"}>
              <span className="rl-review-q">
                {it.q} = {it.a}
              </span>{" "}
              {ok ? "✓" : a === undefined ? "(not reached)" : a.trim() ? `you wrote ${a}` : "(skipped)"}
              {!ok && it.how.split("\n").map((l, j) => (
                <span key={j} className="rl-review-how">
                  {l}
                </span>
              ))}
            </li>
          );
        })}
      </ol>
      <button type="button" className="btn" onClick={start}>
        New set
      </button>
    </div>
  );
}

const timedSet = (mode: Mode, count: number, seconds: number, pass?: number): ComponentType => {
  const T = () => <TimedSet mode={mode} count={count} seconds={seconds} pass={pass} />;
  T.displayName = `TimedSet(${mode})`;
  return T;
};

const drill = (mode: Mode): ComponentType => {
  const D = () => <SpeedDrill mode={mode} />;
  D.displayName = `SpeedDrill(${mode})`;
  return D;
};

export const visuals: Record<string, ComponentType> = {
  "drill-recall": drill("recall"),
  "drill-compensation": drill("compensation"),
  "drill-multiply": drill("multiply"),
  "drill-percent": drill("percent"),
  "drill-fives": drill("fives"),
  "drill-fractions": drill("fractions"),
  "drill-bodmas": drill("bodmas"),
  "drill-mixed": drill("mixed"),
  "timed-recall": timedSet("recall", 12, 60),
  "timed-compensation": timedSet("compensation", 10, 90),
  "timed-multiply": timedSet("multiply", 10, 120),
  "timed-percent": timedSet("percent", 10, 120),
  "timed-fives": timedSet("fives", 10, 60),
  "timed-fractions": timedSet("fractions", 12, 60),
  "timed-bodmas": timedSet("bodmas", 6, 180),
  // The Phase 1 checkpoint as the book sets it: 14 mixed questions in 7 minutes, pass 11.
  "timed-phase1": timedSet("mixed", 14, 420, 11),
};
