import { useState } from "react";
import { gateOut, gateShape, type GateType } from "../../lib/gates";

/**
 * IGCSE Computer Science Unit 2 visuals (algorithms, programming, databases, logic). Class names start
 * with "cs-"; styled under .subject-computer-science in styles.css.
 */

function Choice<T extends string | number>({ label, options, value, onChange }: { label: string; options: [T, string][]; value: T; onChange: (v: T) => void }) {
  return (
    <div className="sf-samples" role="group" aria-label={label}>
      {options.map(([k, text]) => (
        <button key={String(k)} type="button" className={`sf-sample ${k === value ? "is-on" : ""}`} aria-pressed={k === value} onClick={() => onChange(k)}>
          {text}
        </button>
      ))}
    </div>
  );
}

function Stepper({ step, last, setStep }: { step: number; last: number; setStep: (n: number) => void }) {
  return (
    <div className="row">
      <button type="button" className="btn btn-quiet" onClick={() => setStep(Math.max(0, step - 1))} disabled={step === 0}>
        Back
      </button>
      <button type="button" className="btn btn-quiet" onClick={() => setStep(step < last ? step + 1 : 0)}>
        {step < last ? "Next step" : "Start again"}
      </button>
    </div>
  );
}

/** Pseudocode with one line highlighted. */
function CodeView({ lines, hot, label }: { lines: string[]; hot: number; label: string }) {
  return (
    <div className="cs-code" role="group" aria-label={label}>
      {lines.map((l, i) => (
        <div key={i} className={`cs-code-line${i === hot ? " is-hot" : ""}`} aria-current={i === hot ? "step" : undefined}>
          <span className="cs-code-n" aria-hidden="true">{i + 1}</span>
          <span className="cs-code-text">{l || " "}</span>
        </div>
      ))}
    </div>
  );
}

/* ---------- Flowchart and pseudocode, side by side ---------- */

const FC_CODE = ["REPEAT", '    OUTPUT "Enter the password"', "    INPUT Password", 'UNTIL Password = "Secret"', 'OUTPUT "Access granted"'];
type FcShape = "start" | "prompt" | "input" | "decide" | "granted" | "stop";
const FC_STEPS: { shape: FcShape; line: number; text: string }[] = [
  { shape: "start", line: -1, text: "Start. The terminator shows where the algorithm begins." },
  { shape: "prompt", line: 1, text: "Output the prompt (parallelogram: output)." },
  { shape: "input", line: 2, text: "The user types \"hello\". It is stored in Password (parallelogram: input)." },
  { shape: "decide", line: 3, text: "Decision: is Password = \"Secret\"? \"hello\" isn't, so follow the No arrow back up. That's the loop." },
  { shape: "prompt", line: 1, text: "Output the prompt again." },
  { shape: "input", line: 2, text: "The user types \"Secret\"." },
  { shape: "decide", line: 3, text: "Is Password = \"Secret\"? Yes: leave the loop." },
  { shape: "granted", line: 4, text: "Output \"Access granted\"." },
  { shape: "stop", line: -1, text: "Stop." },
];

function Flowchart() {
  const [step, setStep] = useState(0);
  const cur = FC_STEPS[step];
  const cls = (s: FcShape) => `cs-fc-shape${cur.shape === s ? " is-hot" : ""}`;
  const k = 7;
  const io = (cx: number, cy: number, w: number, h: number) =>
    `M${cx - w / 2 + k} ${cy - h / 2} H${cx + w / 2 + k} L${cx + w / 2 - k} ${cy + h / 2} H${cx - w / 2 - k} Z`;
  return (
    <div className="visual cs-visual">
      <div className="cs-fc">
        <svg viewBox="0 0 220 330" className="cs-fc-svg" role="img" aria-label="Flowchart of the password algorithm">
          <defs>
            <marker id="cs-fc-ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto">
              <path d="M0 0 L10 5 L0 10 z" className="cs-fc-head" />
            </marker>
          </defs>
          {[[110, 34, 110, 56], [110, 84, 110, 106], [110, 134, 110, 160], [110, 216, 110, 242], [110, 270, 110, 292]].map(([x1, y1, x2, y2], i) => (
            <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} className="cs-fc-flow" markerEnd="url(#cs-fc-ah)" />
          ))}
          <path d="M60 188 H18 V70 H48" className="cs-fc-flow" markerEnd="url(#cs-fc-ah)" />
          <text x="40" y="182" className="cs-fc-label">No</text>
          <text x="118" y="232" className="cs-fc-label">Yes</text>
          <rect x="70" y="10" width="80" height="24" rx="12" className={cls("start")} />
          <text x="110" y="26" className="cs-fc-text">Start</text>
          <path d={io(110, 70, 116, 28)} className={cls("prompt")} />
          <text x="110" y="74" className="cs-fc-text">OUTPUT prompt</text>
          <path d={io(110, 120, 116, 28)} className={cls("input")} />
          <text x="110" y="124" className="cs-fc-text">INPUT Password</text>
          <path d="M110 160 L160 188 L110 216 L60 188 Z" className={cls("decide")} />
          <text x="110" y="186" className="cs-fc-text">Password =</text>
          <text x="110" y="197" className="cs-fc-text">"Secret"?</text>
          <path d={io(110, 256, 136, 28)} className={cls("granted")} />
          <text x="110" y="260" className="cs-fc-text">OUTPUT "Access granted"</text>
          <rect x="70" y="294" width="80" height="24" rx="12" className={cls("stop")} />
          <text x="110" y="310" className="cs-fc-text">Stop</text>
        </svg>
        <CodeView lines={FC_CODE} hot={cur.line} label="Pseudocode" />
      </div>
      <p className="v-readout" aria-live="polite">{cur.text}</p>
      <Stepper step={step} last={FC_STEPS.length - 1} setStep={setStep} />
    </div>
  );
}

/* ---------- Linear search and bubble sort ---------- */

const LIST = [7, 3, 9, 1, 6, 4];
type SearchStep = { i: number; found: boolean; text: string };
function linearSteps(target: number): SearchStep[] {
  const out: SearchStep[] = [];
  for (let i = 0; i < LIST.length; i++) {
    const found = LIST[i] === target;
    out.push({ i, found, text: `Compare item ${i + 1} (${LIST[i]}) with ${target}: ${found ? "found! Stop searching." : "not a match, move on."}` });
    if (found) return out;
  }
  out.push({ i: -1, found: false, text: `End of the list reached: ${target} is not in the list.` });
  return out;
}
type SortStep = { list: number[]; pair: [number, number] | null; swapped: boolean; pass: number; sortedFrom: number; text: string };
function bubbleSteps(): SortStep[] {
  const a = [...LIST];
  const out: SortStep[] = [{ list: [...a], pair: null, swapped: false, pass: 0, sortedFrom: a.length, text: "Start: the list is unsorted." }];
  let last = a.length;
  for (let pass = 1; last > 1; pass++) {
    let any = false;
    for (let i = 0; i < last - 1; i++) {
      const swap = a[i] > a[i + 1];
      if (swap) [a[i], a[i + 1]] = [a[i + 1], a[i]];
      any ||= swap;
      out.push({ list: [...a], pair: [i, i + 1], swapped: swap, pass, sortedFrom: last, text: `Pass ${pass}: compare positions ${i + 1} and ${i + 2}. ${swap ? "Wrong order, so swap." : "Already in order."}` });
    }
    last--;
    out.push({ list: [...a], pair: null, swapped: false, pass, sortedFrom: last, text: any ? `End of pass ${pass}: the largest remaining value has bubbled to position ${last + 1}.` : `Pass ${pass} made no swaps, so the list is sorted. Stop.` });
    if (!any) break;
  }
  return out;
}
const BUBBLE = bubbleSteps();

function SearchSort() {
  const [mode, setMode] = useState<"search" | "sort">("search");
  const [target, setTarget] = useState(6);
  const [step, setStep] = useState(0);
  if (mode === "search") {
    const steps = linearSteps(target);
    const cur = steps[Math.min(step, steps.length - 1)];
    return (
      <div className="visual cs-visual">
        <Choice label="Method" options={[["search", "Linear search"], ["sort", "Bubble sort"]]} value={mode} onChange={(m) => (setMode(m), setStep(0))} />
        <Choice label="Search for" options={[[6, "Find 6"], [1, "Find 1"], [5, "Find 5"]]} value={target} onChange={(t) => (setTarget(t), setStep(0))} />
        <div className="cs-list" aria-hidden="true">
          {LIST.map((v, i) => (
            <span key={i} className={`cs-item${i === cur.i ? (cur.found ? " is-found" : " is-hot") : i < cur.i || cur.i === -1 ? " is-done" : ""}`}>
              <small>{i + 1}</small>
              {v}
            </span>
          ))}
        </div>
        <p className="v-readout" aria-live="polite">
          {cur.text} <span className="muted">Comparisons: {cur.i === -1 ? LIST.length : cur.i + 1}.</span>
        </p>
        <Stepper step={Math.min(step, steps.length - 1)} last={steps.length - 1} setStep={setStep} />
      </div>
    );
  }
  const cur = BUBBLE[Math.min(step, BUBBLE.length - 1)];
  const swaps = BUBBLE.slice(0, step + 1).filter((s) => s.swapped).length;
  const comps = BUBBLE.slice(0, step + 1).filter((s) => s.pair).length;
  return (
    <div className="visual cs-visual">
      <Choice label="Method" options={[["search", "Linear search"], ["sort", "Bubble sort"]]} value={mode} onChange={(m) => (setMode(m), setStep(0))} />
      <div className="cs-list" aria-hidden="true">
        {cur.list.map((v, i) => (
          <span key={i} className={`cs-item${cur.pair?.includes(i) ? (cur.swapped ? " is-swap" : " is-hot") : i >= cur.sortedFrom ? " is-found" : ""}`}>
            <small>{i + 1}</small>
            {v}
          </span>
        ))}
      </div>
      <p className="v-readout" aria-live="polite">
        {cur.text} <span className="muted">Comparisons: {comps} · swaps: {swaps}.</span>
      </p>
      <Stepper step={step} last={BUBBLE.length - 1} setStep={setStep} />
    </div>
  );
}

/* ---------- Trace table stepper ---------- */

type Vars = Record<string, string | number>;
interface TStep { line: number; set?: Vars; out?: string; note?: string }
interface TProgram { name: string; lines: string[]; vars: string[]; steps: TStep[] }

function totalling(): TProgram {
  const lines = ["Total ← 0", "Count ← 0", "REPEAT", "    INPUT Number", "    Total ← Total + Number", "    Count ← Count + 1", "UNTIL Count = 3", "OUTPUT Total"];
  const steps: TStep[] = [{ line: 0, set: { Total: 0 } }, { line: 1, set: { Count: 0 } }];
  let total = 0, count = 0;
  for (const n of [4, 7, 2]) {
    steps.push({ line: 2, note: "Start of the loop body." });
    steps.push({ line: 3, set: { Number: n }, note: `The user inputs ${n}.` });
    total += n;
    steps.push({ line: 4, set: { Total: total } });
    count++;
    steps.push({ line: 5, set: { Count: count } });
    steps.push({ line: 6, note: `Is Count = 3? ${count === 3 ? "Yes: leave the loop." : "No: go round again."}` });
  }
  steps.push({ line: 7, out: String(total) });
  return { name: "Totalling", lines, vars: ["Total", "Count", "Number"], steps };
}

function maximum(): TProgram {
  const data = [5, 12, 8, 15, 3];
  const lines = ["Max ← Values[1]", "FOR Index ← 2 TO 5", "    IF Values[Index] > Max", "      THEN", "        Max ← Values[Index]", "    ENDIF", "NEXT Index", "OUTPUT Max"];
  const steps: TStep[] = [{ line: 0, set: { Max: data[0] }, note: `Values holds ${data.join(", ")}. Start with the first value.` }];
  let max = data[0];
  for (let i = 2; i <= 5; i++) {
    steps.push({ line: 1, set: { Index: i } });
    const v = data[i - 1];
    const bigger = v > max;
    steps.push({ line: 2, note: `Is Values[${i}] (${v}) > Max (${max})? ${bigger ? "Yes." : "No."}` });
    if (bigger) {
      max = v;
      steps.push({ line: 4, set: { Max: max } });
    }
    steps.push({ line: 6, note: i < 5 ? "Next index." : "Index has reached 5: the loop ends." });
  }
  steps.push({ line: 7, out: String(max) });
  return { name: "Maximum", lines, vars: ["Max", "Index"], steps };
}

function loops(): TProgram {
  const lines = ["X ← 1", "Count ← 0", "WHILE X < 20 DO", "    X ← X * 3", "    Count ← Count + 1", "ENDWHILE", "OUTPUT X, Count"];
  const steps: TStep[] = [{ line: 0, set: { X: 1 } }, { line: 1, set: { Count: 0 } }];
  let x = 1, c = 0;
  for (;;) {
    const go = x < 20;
    steps.push({ line: 2, note: `Is X (${x}) < 20? ${go ? "Yes: run the body." : "No: skip to after ENDWHILE. The condition is tested first."}` });
    if (!go) break;
    x *= 3;
    steps.push({ line: 3, set: { X: x } });
    c++;
    steps.push({ line: 4, set: { Count: c } });
    steps.push({ line: 5, note: "Back to the WHILE to test the condition again." });
  }
  steps.push({ line: 6, out: `${x}, ${c}` });
  return { name: "Loops", lines, vars: ["X", "Count"], steps };
}

const PROGRAMS = [totalling(), maximum(), loops()];

/** Trace-table rows up to a step: a value goes in the current row unless that column (or OUTPUT) is already filled. */
function traceRows(p: TProgram, upTo: number): (string | number | undefined)[][] {
  const cols = [...p.vars, "OUTPUT"];
  const rows: (string | number | undefined)[][] = [];
  let row: (string | number | undefined)[] | null = null;
  for (const s of p.steps.slice(0, upTo + 1)) {
    const entries: [number, string | number][] = Object.entries(s.set ?? {}).map(([k, v]) => [cols.indexOf(k), v]);
    if (s.out !== undefined) entries.push([cols.length - 1, s.out]);
    for (const [c, v] of entries) {
      if (!row || row[c] !== undefined) {
        row = new Array(cols.length).fill(undefined);
        rows.push(row);
      }
      row[c] = v;
    }
  }
  return rows;
}

function TraceStepper() {
  const [which, setWhich] = useState(0);
  const [step, setStep] = useState(0);
  const p = PROGRAMS[which];
  const cur = p.steps[step];
  const rows = traceRows(p, step);
  const cols = [...p.vars, "OUTPUT"];
  return (
    <div className="visual cs-visual">
      <Choice label="Algorithm" options={PROGRAMS.map((x, i) => [i, x.name] as [number, string])} value={which} onChange={(i) => (setWhich(i), setStep(0))} />
      <CodeView lines={p.lines} hot={cur.line} label="Algorithm" />
      <div className="rt-table-wrap">
        <table className="rt-table cs-trace">
          <thead>
            <tr>
              {cols.map((c) => (
                <th key={c} scope="col">{c}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((r, i) => (
              <tr key={i} className={i === rows.length - 1 ? "is-last" : undefined}>
                {r.map((v, k) => (
                  <td key={k}>{v ?? ""}</td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="v-readout" aria-live="polite">
        <strong>Line {cur.line + 1}.</strong> {cur.note ?? (cur.out !== undefined ? `Output: ${cur.out}.` : `${Object.entries(cur.set ?? {}).map(([k, v]) => `${k} becomes ${v}`).join(", ")}.`)}
      </p>
      <Stepper step={step} last={p.steps.length - 1} setStep={setStep} />
    </div>
  );
}

/* ---------- SQL query builder ---------- */

interface Book { BookID: string; Title: string; Author: string; Year: number; Price: number; OnLoan: boolean }
const BOOKS: Book[] = [
  { BookID: "B001", Title: "The Hobbit", Author: "Tolkien", Year: 1937, Price: 8.99, OnLoan: true },
  { BookID: "B002", Title: "Wonder", Author: "Palacio", Year: 2012, Price: 6.5, OnLoan: false },
  { BookID: "B003", Title: "Holes", Author: "Sachar", Year: 1998, Price: 5.99, OnLoan: true },
  { BookID: "B004", Title: "Matilda", Author: "Dahl", Year: 1988, Price: 4.99, OnLoan: false },
  { BookID: "B005", Title: "The BFG", Author: "Dahl", Year: 1982, Price: 5.49, OnLoan: true },
];
const FIELDS: [string, string][] = [["title", "Title"], ["ta", "Title, Author"], ["tp", "Title, Price"], ["count", "COUNT(BookID)"], ["sum", "SUM(Price)"]];
const WHERES: [string, string, (b: Book) => boolean][] = [
  ["none", "(no WHERE)", () => true],
  ["loan", "OnLoan = TRUE", (b) => b.OnLoan],
  ["dahl", "Author = 'Dahl'", (b) => b.Author === "Dahl"],
  ["cheap", "Price < 6.00", (b) => b.Price < 6],
  ["new", "Year > 1990", (b) => b.Year > 1990],
  ["or", "Author = 'Dahl' OR Price > 8.00", (b) => b.Author === "Dahl" || b.Price > 8],
  ["and", "OnLoan = TRUE AND Year < 1990", (b) => b.OnLoan && b.Year < 1990],
];
const ORDERS: [string, string][] = [["none", "(no ORDER BY)"], ["title", "Title ASC"], ["priced", "Price DESC"], ["year", "Year ASC"]];
const fmt = (k: keyof Book, b: Book) => (k === "Price" ? b.Price.toFixed(2) : String(b[k]));

function SqlQuery() {
  const [fields, setFields] = useState("title");
  const [where, setWhere] = useState("loan");
  const [order, setOrder] = useState("none");
  const w = WHERES.find((x) => x[0] === where)!;
  const agg = fields === "count" || fields === "sum";
  let rows = BOOKS.filter(w[2]);
  if (!agg && order !== "none") {
    const key: keyof Book = order === "title" ? "Title" : order === "priced" ? "Price" : "Year";
    const dir = order === "priced" ? -1 : 1;
    rows = [...rows].sort((a, b) => (a[key] < b[key] ? -dir : a[key] > b[key] ? dir : 0));
  }
  const cols: (keyof Book)[] = fields === "ta" ? ["Title", "Author"] : fields === "tp" ? ["Title", "Price"] : ["Title"];
  const fieldText = FIELDS.find((f) => f[0] === fields)![1];
  const sql = [`SELECT ${fieldText}`, "FROM Books", ...(where !== "none" ? [`WHERE ${w[1]}`] : []), ...(!agg && order !== "none" ? [`ORDER BY ${ORDERS.find((o) => o[0] === order)![1]}`] : [])];
  sql[sql.length - 1] += ";";
  const matched = new Set(BOOKS.filter(w[2]).map((b) => b.BookID));
  return (
    <div className="visual cs-visual">
      <label className="cs-sql-pick">
        SELECT
        <select value={fields} onChange={(e) => setFields(e.target.value)}>
          {FIELDS.map(([k, t]) => <option key={k} value={k}>{t}</option>)}
        </select>
      </label>
      <label className="cs-sql-pick">
        WHERE
        <select value={where} onChange={(e) => setWhere(e.target.value)}>
          {WHERES.map(([k, t]) => <option key={k} value={k}>{t}</option>)}
        </select>
      </label>
      <label className="cs-sql-pick">
        ORDER BY
        <select value={order} disabled={agg} onChange={(e) => setOrder(e.target.value)}>
          {ORDERS.map(([k, t]) => <option key={k} value={k}>{t}</option>)}
        </select>
      </label>
      <CodeView lines={sql} hot={-1} label="SQL query" />
      <div className="rt-table-wrap">
        <table className="rt-table cs-books">
          <caption>Books (matching records highlighted)</caption>
          <thead>
            <tr>{(["BookID", "Title", "Author", "Year", "Price", "OnLoan"] as (keyof Book)[]).map((k) => <th key={k} scope="col">{k}</th>)}</tr>
          </thead>
          <tbody>
            {BOOKS.map((b) => (
              <tr key={b.BookID} className={matched.has(b.BookID) ? "is-match" : undefined}>
                {(["BookID", "Title", "Author", "Year", "Price", "OnLoan"] as (keyof Book)[]).map((k) => <td key={k}>{k === "OnLoan" ? (b.OnLoan ? "TRUE" : "FALSE") : fmt(k, b)}</td>)}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="v-readout" aria-live="polite">
        <strong>Result:</strong>{" "}
        {fields === "count"
          ? `${rows.length}`
          : fields === "sum"
            ? rows.reduce((a, b) => a + b.Price, 0).toFixed(2)
            : rows.length
              ? rows.map((b) => cols.map((k) => fmt(k, b)).join(", ")).join(" · ")
              : "no records match"}
      </p>
    </div>
  );
}

/* ---------- Logic gates ---------- */

const GATES: GateType[] = ["NOT", "AND", "OR", "NAND", "NOR", "XOR"];

function GateSymbol({ type, a, b, out }: { type: GateType; a: boolean; b: boolean; out: boolean }) {
  const g = gateShape(type, 70, 25, 60, 44);
  const w = (on: boolean) => `cs-wire${on ? " is-on" : ""}`;
  return (
    <svg viewBox="0 0 200 95" className="cs-gate-svg" role="img" aria-label={`${type} gate symbol`}>
      {g.inputs.map(([x, y], i) => (
        <g key={i}>
          <line x1={22} y1={y} x2={x} y2={y} className={w(i === 0 ? a : b)} />
          <text x={14} y={y + 4} className="cs-gate-label">{i === 0 ? "A" : "B"}</text>
        </g>
      ))}
      <line x1={g.output[0]} y1={g.output[1]} x2={178} y2={g.output[1]} className={w(out)} />
      <text x={184} y={g.output[1] + 4} className="cs-gate-label">X</text>
      {g.extra && <path d={g.extra} className="cs-gate-body is-line" />}
      <path d={g.body} className="cs-gate-body" />
      {g.bubble && <circle cx={g.bubble.cx} cy={g.bubble.cy} r={g.bubble.r} className="cs-gate-body" />}
    </svg>
  );
}

function LogicGates() {
  const [type, setType] = useState<GateType>("AND");
  const [a, setA] = useState(false);
  const [b, setB] = useState(false);
  const out = gateOut(type, a, b);
  const rows: boolean[][] = type === "NOT" ? [[false], [true]] : [[false, false], [false, true], [true, false], [true, true]];
  const bit = (v: boolean) => (v ? "1" : "0");
  return (
    <div className="visual cs-visual">
      <Choice label="Gate" options={GATES.map((g) => [g, g] as [GateType, string])} value={type} onChange={setType} />
      <GateSymbol type={type} a={a} b={b} out={out} />
      <div className="row cs-switches">
        <button type="button" className={`cs-switch${a ? " is-on" : ""}`} aria-pressed={a} onClick={() => setA(!a)}>A = {bit(a)}</button>
        {type !== "NOT" && (
          <button type="button" className={`cs-switch${b ? " is-on" : ""}`} aria-pressed={b} onClick={() => setB(!b)}>B = {bit(b)}</button>
        )}
        <span className={`cs-out${out ? " is-on" : ""}`} aria-live="polite">X = {bit(out)}</span>
      </div>
      <div className="rt-table-wrap">
        <table className="rt-table cs-truth">
          <thead>
            <tr>
              <th scope="col">A</th>
              {type !== "NOT" && <th scope="col">B</th>}
              <th scope="col">X</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((r) => {
              const hot = r[0] === a && (type === "NOT" || r[1] === b);
              return (
                <tr key={r.map(bit).join("")} className={hot ? "is-hot" : undefined}>
                  {r.map((v, i) => <td key={i}>{bit(v)}</td>)}
                  <td>{bit(gateOut(type, r[0], r[1] ?? false))}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}

/* ---------- Logic circuits ---------- */

type Src = "A" | "B" | "C" | number;
interface CGate { type: GateType; x: number; y: number; in: Src[] }
interface Circuit { name: string; expr: string; gates: CGate[] }
const CIRCUITS: Circuit[] = [
  { name: "(A AND B) OR NOT C", expr: "X = (A AND B) OR NOT C", gates: [{ type: "AND", x: 60, y: 14, in: ["A", "B"] }, { type: "NOT", x: 60, y: 76, in: ["C"] }, { type: "OR", x: 140, y: 44, in: [0, 1] }] },
  { name: "(A OR B) AND NOT C", expr: "X = (A OR B) AND NOT C", gates: [{ type: "OR", x: 60, y: 14, in: ["A", "B"] }, { type: "NOT", x: 60, y: 76, in: ["C"] }, { type: "AND", x: 140, y: 44, in: [0, 1] }] },
  { name: "(A XOR B) NAND C", expr: "X = (A XOR B) NAND C", gates: [{ type: "XOR", x: 60, y: 14, in: ["A", "B"] }, { type: "NAND", x: 140, y: 44, in: [0, "C"] }] },
];

function evalCircuit(c: Circuit, v: Record<"A" | "B" | "C", boolean>): boolean[] {
  const outs: boolean[] = [];
  for (const g of c.gates) {
    const ins = g.in.map((s) => (typeof s === "number" ? outs[s] : v[s]));
    outs.push(gateOut(g.type, ins[0], ins[1] ?? false));
  }
  return outs;
}

function LogicCircuit() {
  const [which, setWhich] = useState(0);
  const [v, setV] = useState({ A: false, B: false, C: false });
  const c = CIRCUITS[which];
  const outs = evalCircuit(c, v);
  const X = outs[outs.length - 1];
  const shapes = c.gates.map((g) => gateShape(g.type, g.x, g.y, 46, 34));
  const w = (on: boolean) => `cs-wire${on ? " is-on" : ""}`;
  const bit = (b: boolean) => (b ? "1" : "0");
  const last = shapes[shapes.length - 1];
  return (
    <div className="visual cs-visual">
      <Choice label="Circuit" options={CIRCUITS.map((x, i) => [i, x.name] as [number, string])} value={which} onChange={setWhich} />
      <svg viewBox="0 0 240 130" className="cs-gate-svg" role="img" aria-label={`Logic circuit for ${c.expr}`}>
        {c.gates.map((g, gi) =>
          g.in.map((s, k) => {
            const [px, py] = shapes[gi].inputs[k];
            if (typeof s === "number") {
              const [ox, oy] = shapes[s].output;
              const mx = (ox + px) / 2;
              return <path key={`${gi}-${k}`} d={`M${ox} ${oy} H${mx} V${py} H${px}`} className={w(outs[s])} />;
            }
            return (
              <g key={`${gi}-${k}`}>
                <line x1={20} y1={py} x2={px} y2={py} className={w(v[s])} />
                <text x={10} y={py + 4} className="cs-gate-label">{s}</text>
              </g>
            );
          }),
        )}
        <line x1={last.output[0]} y1={last.output[1]} x2={222} y2={last.output[1]} className={w(X)} />
        <text x={226} y={last.output[1] + 4} className="cs-gate-label">X</text>
        {shapes.map((g, i) => (
          <g key={i}>
            {g.extra && <path d={g.extra} className="cs-gate-body is-line" />}
            <path d={g.body} className="cs-gate-body" />
            {g.bubble && <circle cx={g.bubble.cx} cy={g.bubble.cy} r={g.bubble.r} className="cs-gate-body" />}
          </g>
        ))}
      </svg>
      <p className="v-readout">{c.expr}</p>
      <div className="row cs-switches">
        {(["A", "B", "C"] as const).map((k) => (
          <button key={k} type="button" className={`cs-switch${v[k] ? " is-on" : ""}`} aria-pressed={v[k]} onClick={() => setV({ ...v, [k]: !v[k] })}>
            {k} = {bit(v[k])}
          </button>
        ))}
        <span className={`cs-out${X ? " is-on" : ""}`} aria-live="polite">X = {bit(X)}</span>
      </div>
      <div className="rt-table-wrap">
        <table className="rt-table cs-truth">
          <thead>
            <tr>
              <th scope="col">A</th>
              <th scope="col">B</th>
              <th scope="col">C</th>
              <th scope="col">X</th>
            </tr>
          </thead>
          <tbody>
            {Array.from({ length: 8 }, (_, n) => {
              const r = { A: !!(n & 4), B: !!(n & 2), C: !!(n & 1) };
              const o = evalCircuit(c, r);
              const hot = r.A === v.A && r.B === v.B && r.C === v.C;
              return (
                <tr key={n} className={hot ? "is-hot" : undefined}>
                  <td>{bit(r.A)}</td>
                  <td>{bit(r.B)}</td>
                  <td>{bit(r.C)}</td>
                  <td>{bit(o[o.length - 1])}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export const unit2Visuals = {
  flowchart: Flowchart,
  "search-sort": SearchSort,
  "trace-stepper": TraceStepper,
  "sql-query": SqlQuery,
  "logic-gates": LogicGates,
  "logic-circuit": LogicCircuit,
};
