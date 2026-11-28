import { useEffect, useId, useRef, useState, type ComponentType } from "react";
import { unit2Visuals } from "./visuals-u2";

/**
 * IGCSE Computer Science visuals. Class names start with "cs-" and are styled under
 * .subject-computer-science in styles.css. Every animation stops when the reader prefers reduced motion.
 */

function useReducedMotion() {
  const [reduce] = useState(() => typeof matchMedia !== "undefined" && matchMedia("(prefers-reduced-motion: reduce)").matches);
  return reduce;
}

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

const toBits = (n: number, len = 8) => Array.from({ length: len }, (_, i) => (n >> (len - 1 - i)) & 1);
const fromBits = (b: number[]) => b.reduce((a, x) => a * 2 + x, 0);
const hex = (n: number, digits = 2) => n.toString(16).toUpperCase().padStart(digits, "0");
const group = (b: number[]) => b.slice(0, 4).join("") + " " + b.slice(4).join("");

/** A row of tappable bits with place values above, in two nibbles (optionally each nibble's hex digit below). */
function BitRow({ bits, places, onToggle, label, lost, hexBelow }: { bits: number[]; places: string[]; onToggle?: (i: number) => void; label: string; lost?: boolean[]; hexBelow?: boolean }) {
  const groups = bits.length === 8 ? [[0, 4], [4, 8]] : [[0, bits.length]];
  return (
    <div className="cs-bits" role="group" aria-label={label}>
      {groups.map(([from, to]) => (
        <div key={from} className="cs-nibble">
          <div className="cs-nibble-bits">
            {bits.slice(from, to).map((b, k) => {
              const i = from + k;
              return (
                <div key={i} className="cs-bit-col">
                  <span className="cs-place">{places[i]}</span>
                  {onToggle ? (
                    <button type="button" className={`cs-bit${b ? " is-on" : ""}`} aria-pressed={!!b} aria-label={`Bit worth ${places[i]}: ${b}`} onClick={() => onToggle(i)}>
                      {b}
                    </button>
                  ) : (
                    <span className={`cs-bit${b ? " is-on" : ""}${lost?.[i] ? " is-lost" : ""}`}>{b}</span>
                  )}
                </div>
              );
            })}
          </div>
          {hexBelow && <span className="cs-hex">{hex(fromBits(bits.slice(from, to)), 1)}</span>}
        </div>
      ))}
    </div>
  );
}

const PLACES = ["128", "64", "32", "16", "8", "4", "2", "1"];

/* ---------- Binary, denary and hexadecimal ---------- */

function BinaryBits() {
  const [n, setN] = useState(77);
  const bits = toBits(n);
  const nib = [fromBits(bits.slice(0, 4)), fromBits(bits.slice(4))];
  const sum = bits.map((b, i) => (b ? PLACES[i] : "")).filter(Boolean).join(" + ") || "0";
  return (
    <div className="visual cs-visual">
      <BitRow bits={bits} places={PLACES} label="Eight bits" onToggle={(i) => setN(n ^ (1 << (7 - i)))} hexBelow />
      <p className="v-readout" aria-live="polite">
        Binary <strong>{group(bits)}</strong> = denary <strong>{n}</strong> ({sum}) = hex <strong>{hex(n)}</strong>.
        Each group of 4 bits (a nibble) is one hex digit: {group(bits).split(" ")[0]} = {hex(nib[0], 1)}, {group(bits).split(" ")[1]} = {hex(nib[1], 1)}.
      </p>
      <div className="row">
        <button type="button" className="btn btn-quiet" onClick={() => setN(0)}>All 0</button>
        <button type="button" className="btn btn-quiet" onClick={() => setN(255)}>All 1</button>
      </div>
    </div>
  );
}

/* ---------- Adding two 8-bit numbers ---------- */

function Stepper({ label, value, onChange }: { label: string; value: number; onChange: (v: number) => void }) {
  const id = useId();
  return (
    <div className="v-control">
      <label htmlFor={id}>{label}: {value}</label>
      <input id={id} type="range" min={0} max={255} value={value} onChange={(e) => onChange(Number(e.target.value))} />
    </div>
  );
}

function BinaryAdder() {
  const [a, setA] = useState(59);
  const [b, setB] = useState(78);
  const A = toBits(a), B = toBits(b);
  // Carries into each column (index 0 = leftmost), worked from the right.
  const carries = new Array(9).fill(0);
  const out = new Array(8).fill(0);
  for (let i = 7; i >= 0; i--) {
    const s = A[i] + B[i] + carries[i + 1];
    out[i] = s % 2;
    carries[i] = s >= 2 ? 1 : 0;
  }
  const overflow = carries[0] === 1;
  const sum = a + b;
  return (
    <div className="visual cs-visual">
      <div className="cs-sum" aria-hidden="true">
        <div className="cs-sum-row cs-carry">
          <span className="cs-sum-label">carry</span>
          {carries.slice(1).map((c, i) => <span key={i}>{c && i < 7 ? 1 : ""}</span>)}
        </div>
        <div className="cs-sum-row"><span className="cs-sum-label">{a}</span>{A.map((x, i) => <span key={i}>{x}</span>)}</div>
        <div className="cs-sum-row"><span className="cs-sum-label">+ {b}</span>{B.map((x, i) => <span key={i}>{x}</span>)}</div>
        <div className={`cs-sum-row cs-total${overflow ? " is-bad" : ""}`}>
          <span className="cs-sum-label">{overflow ? "1 lost" : "="}</span>
          {out.map((x, i) => <span key={i}>{x}</span>)}
        </div>
      </div>
      <Stepper label="First number" value={a} onChange={setA} />
      <Stepper label="Second number" value={b} onChange={setB} />
      <p className="v-readout" aria-live="polite">
        {a} + {b} = {sum}.{" "}
        {overflow ? (
          <strong>Overflow: {sum} is more than 255, so a 9th bit is needed. It is lost, and the register shows {sum - 256}.</strong>
        ) : (
          <>The answer fits in 8 bits: {out.join("")}.</>
        )}
      </p>
    </div>
  );
}

/* ---------- Logical shifts ---------- */

function BinaryShift() {
  const [n, setN] = useState(13);
  const [lost, setLost] = useState<string>("");
  const [last, setLast] = useState<{ from: number; dir: "left" | "right" } | null>(null);
  const shift = (dir: "left" | "right") => {
    const bits = toBits(n);
    const gone = dir === "left" ? bits[0] : bits[7];
    const next = dir === "left" ? (n << 1) & 255 : n >> 1;
    setLost(`${gone}`);
    setLast({ from: n, dir });
    setN(next);
  };
  return (
    <div className="visual cs-visual">
      <BitRow bits={toBits(n)} places={PLACES} label="Register" onToggle={(i) => (setN(n ^ (1 << (7 - i))), setLast(null))} />
      <div className="row">
        <button type="button" className="btn btn-quiet" onClick={() => shift("left")}>← Shift left</button>
        <button type="button" className="btn btn-quiet" onClick={() => shift("right")}>Shift right →</button>
      </div>
      <p className="v-readout" aria-live="polite">
        Denary value: <strong>{n}</strong>.{" "}
        {last &&
          (last.dir === "left"
            ? `Left shift: ${last.from} × 2 = ${last.from * 2}${last.from * 2 > 255 ? `, but that needs 9 bits: the 1 shifted off the left was lost, so the register holds ${n}` : ""}. A 0 came in on the right; the bit lost from the left was ${lost}.`
            : `Right shift: ${last.from} ÷ 2 = ${last.from / 2}${last.from % 2 ? `, but the 1 shifted off the right was lost, so the register holds ${n} (rounded down)` : ""}. A 0 came in on the left.`)}
      </p>
    </div>
  );
}

/* ---------- Two's complement ---------- */

function TwosComplement() {
  const [bits, setBits] = useState(toBits(244));
  const places = ["−128", "64", "32", "16", "8", "4", "2", "1"];
  const value = -128 * bits[0] + fromBits(bits.slice(1));
  const parts = bits.map((b, i) => (b ? places[i] : "")).filter(Boolean).join(" + ") || "0";
  return (
    <div className="visual cs-visual">
      <BitRow bits={bits} places={places} label="Two's complement byte" onToggle={(i) => setBits(bits.map((b, k) => (k === i ? 1 - b : b)))} />
      <p className="v-readout" aria-live="polite">
        {bits.join("")} = {parts.replace(/\+ −/g, "− ")} = <strong>{value}</strong>. {bits[0] ? "The first bit is 1, so the number is negative." : "The first bit is 0, so the number is positive."}
      </p>
      <div className="row">
        <button type="button" className="btn btn-quiet" onClick={() => setBits(bits.map((b) => 1 - b))}>Invert all bits</button>
        <button type="button" className="btn btn-quiet" onClick={() => setBits(toBits((fromBits(bits) + 1) & 255))}>Add 1</button>
      </div>
      <p className="v-readout">Invert then add 1 changes a number into its negative (try it).</p>
    </div>
  );
}

/* ---------- Sampling sound ---------- */

function SoundSampling() {
  const id1 = useId(), id2 = useId();
  const [rate, setRate] = useState(8);
  const [res, setRes] = useState(3);
  const W = 400, H = 180, x0 = 20, y0 = 20;
  const wave = (t: number) => 0.6 * Math.sin(2 * Math.PI * t) + 0.3 * Math.sin(6 * Math.PI * t + 1);
  const levels = 2 ** res;
  const q = (v: number) => {
    const k = Math.round(((v + 0.9) / 1.8) * (levels - 1));
    return (Math.min(levels - 1, Math.max(0, k)) / (levels - 1)) * 1.8 - 0.9;
  };
  const sx = (t: number) => x0 + t * W;
  const sy = (v: number) => y0 + H / 2 - (v / 0.9) * (H / 2 - 4);
  const smooth = Array.from({ length: 201 }, (_, i) => `${sx(i / 200)},${sy(wave(i / 200))}`).join(" ");
  const n = rate;
  const steps: string[] = [];
  for (let i = 0; i < n; i++) {
    const t = i / n, v = q(wave(t));
    steps.push(`${sx(t)},${sy(v)}`, `${sx((i + 1) / n)},${sy(v)}`);
  }
  const bits = rate * res;
  return (
    <div className="visual cs-visual">
      <svg viewBox="0 0 440 220" role="img" aria-label={`A sound wave sampled ${rate} times with ${res}-bit resolution (${levels} levels). The stored version is a stepped line.`}>
        {Array.from({ length: levels }, (_, k) => (
          <line key={k} x1={x0} x2={x0 + W} y1={sy((k / (levels - 1)) * 1.8 - 0.9)} y2={sy((k / (levels - 1)) * 1.8 - 0.9)} className="cs-level" />
        ))}
        <polyline points={smooth} className="cs-wave" />
        <polyline points={steps.join(" ")} className="cs-steps" />
        {Array.from({ length: n }, (_, i) => <circle key={i} cx={sx(i / n)} cy={sy(q(wave(i / n)))} r={3.5} className="cs-dot" />)}
      </svg>
      <div className="v-control">
        <label htmlFor={id1}>Sample rate: {rate} samples in this stretch of sound</label>
        <input id={id1} type="range" min={4} max={48} step={2} value={rate} onChange={(e) => setRate(Number(e.target.value))} />
      </div>
      <div className="v-control">
        <label htmlFor={id2}>Sample resolution: {res} bits ({levels} levels)</label>
        <input id={id2} type="range" min={1} max={6} value={res} onChange={(e) => setRes(Number(e.target.value))} />
      </div>
      <p className="v-readout" aria-live="polite">
        Data stored: {rate} samples × {res} bits = <strong>{bits} bits</strong>. More samples and more bits per sample bring the steps closer to the real wave: a more accurate recording, and a bigger file.
      </p>
    </div>
  );
}

/* ---------- Pixels: resolution and colour depth ---------- */

// A 16 × 16 picture of a sun over hills, as brightness values 0–1.
const PIC = Array.from({ length: 16 }, (_, y) =>
  Array.from({ length: 16 }, (_, x) => {
    const sun = Math.hypot(x - 10.5, y - 4.5) < 3 ? 0.95 : 0;
    const hill = y > 10 + 2 * Math.sin(x / 2.5) ? 0.35 : 0;
    const sky = 0.75 - y * 0.03;
    return sun || hill || sky;
  }),
);

function PixelImage() {
  const [size, setSize] = useState<4 | 8 | 16>(16);
  const [depth, setDepth] = useState<1 | 2 | 4>(2);
  const levels = 2 ** depth;
  const cell = 160 / size;
  const step = 16 / size;
  const shade = (v: number) => Math.round(v * (levels - 1)) / (levels - 1);
  const cells: { x: number; y: number; v: number }[] = [];
  for (let y = 0; y < size; y++)
    for (let x = 0; x < size; x++) {
      let s = 0;
      for (let dy = 0; dy < step; dy++) for (let dx = 0; dx < step; dx++) s += PIC[y * step + dy][x * step + dx];
      cells.push({ x, y, v: shade(s / (step * step)) });
    }
  const bits = size * size * depth;
  return (
    <div className="visual cs-visual">
      <svg viewBox="0 0 200 180" role="img" aria-label={`A picture of a sun over hills at ${size} by ${size} pixels with ${depth}-bit colour depth (${levels} shades).`}>
        <g transform="translate(20 10)">
          {cells.map((c, i) => (
            <rect key={i} x={c.x * cell} y={c.y * cell} width={cell + 0.3} height={cell + 0.3} className="cs-pixel" style={{ opacity: 0.08 + 0.92 * c.v }} />
          ))}
        </g>
      </svg>
      <Choice label="Resolution" options={[[4, "4 × 4"], [8, "8 × 8"], [16, "16 × 16"]]} value={size} onChange={setSize} />
      <Choice label="Colour depth" options={[[1, "1 bit"], [2, "2 bits"], [4, "4 bits"]]} value={depth} onChange={setDepth} />
      <p className="v-readout" aria-live="polite">
        {size} × {size} = {size * size} pixels, each {depth} bit{depth > 1 ? "s" : ""} ({levels} shades). File size = {size * size} × {depth} = <strong>{bits} bits</strong> ({bits / 8} bytes).
      </p>
    </div>
  );
}

/* ---------- Run length encoding ---------- */

const RLE_START = "WWWWWBBWWWWWWBBB".split("");
function Rle() {
  const [row, setRow] = useState(RLE_START);
  const runs: [number, string][] = [];
  for (const c of row) {
    const last = runs[runs.length - 1];
    if (last && last[1] === c) last[0]++;
    else runs.push([1, c]);
  }
  const code = runs.map(([n, c]) => `${n}${c}`).join(" ");
  return (
    <div className="visual cs-visual">
      <div className="cs-rle" role="group" aria-label="A row of 16 pixels">
        {row.map((c, i) => (
          <button key={i} type="button" className={`cs-rle-px${c === "B" ? " is-dark" : ""}`} aria-label={`Pixel ${i + 1}: ${c === "B" ? "black" : "white"}`} onClick={() => setRow(row.map((x, k) => (k === i ? (x === "B" ? "W" : "B") : x)))} />
        ))}
      </div>
      <p className="v-readout" aria-live="polite">
        RLE: <strong>{code}</strong>. {row.length} values become {runs.length} pairs ({runs.length * 2} values).{" "}
        {runs.length * 2 < row.length ? "Saved space." : "No saving: too many short runs."} Decoding gives back the exact same row, so RLE is lossless.
      </p>
      <div className="row">
        <button type="button" className="btn btn-quiet" onClick={() => setRow(RLE_START)}>Reset</button>
        <button type="button" className="btn btn-quiet" onClick={() => setRow(row.map((_, i) => (i % 2 ? "B" : "W")))}>Stripes</button>
      </div>
    </div>
  );
}

/* ---------- Packet switching ---------- */

const NODES: Record<string, [number, number]> = { A: [30, 110], R1: [130, 40], R2: [130, 180], R3: [270, 40], R4: [270, 180], B: [390, 110] };
const LINKS: [string, string][] = [["A", "R1"], ["A", "R2"], ["R1", "R3"], ["R1", "R4"], ["R2", "R4"], ["R2", "R3"], ["R3", "B"], ["R4", "B"], ["R1", "R2"], ["R3", "R4"]];
// Each packet's route and how long it takes (seconds).
const ROUTES: { path: string[]; time: number }[] = [
  { path: ["A", "R1", "R3", "B"], time: 2.4 },
  { path: ["A", "R2", "R4", "B"], time: 3.6 },
  { path: ["A", "R1", "R4", "B"], time: 2.0 },
  { path: ["A", "R2", "R3", "B"], time: 3.0 },
  { path: ["A", "R1", "R2", "R4", "B"], time: 4.2 },
];
const MSG = ["HE", "LL", "O ", "WO", "RLD"];

function along(path: string[], f: number): [number, number] {
  const segs = path.length - 1;
  const k = Math.min(segs - 1e-9, f * segs);
  const i = Math.floor(k), t = k - i;
  const [x1, y1] = NODES[path[i]], [x2, y2] = NODES[path[i + 1]];
  return [x1 + (x2 - x1) * t, y1 + (y2 - y1) * t];
}

function PacketSwitching() {
  const reduce = useReducedMotion();
  const [t, setT] = useState<number | null>(reduce ? 99 : null);
  const start = useRef(0);
  useEffect(() => {
    if (t === null || reduce || t > 5) return;
    const raf = requestAnimationFrame((now) => {
      if (!start.current) start.current = now;
      setT((now - start.current) / 1000);
    });
    return () => cancelAnimationFrame(raf);
  }, [t, reduce]);
  const send = () => {
    start.current = 0;
    setT(reduce ? 99 : 0);
  };
  const time = t ?? 0;
  const arrived = ROUTES.map((r, i) => ({ i, at: r.time })).filter((r) => t !== null && time >= r.at).sort((a, b) => a.at - b.at);
  const all = arrived.length === ROUTES.length;
  return (
    <div className="visual cs-visual">
      <svg viewBox="0 0 420 220" role="img" aria-label="A network: computer A connects through four routers to computer B. Five packets of one message each take a different route and arrive out of order.">
        {LINKS.map(([a, b]) => (
          <line key={a + b} x1={NODES[a][0]} y1={NODES[a][1]} x2={NODES[b][0]} y2={NODES[b][1]} className="cs-link" />
        ))}
        {Object.entries(NODES).map(([k, [x, y]]) => (
          <g key={k}>
            <rect x={x - 22} y={y - 14} width={44} height={28} rx={k.startsWith("R") ? 14 : 5} className={k.startsWith("R") ? "cs-router" : "cs-host"} />
            <text x={x} y={y + 5} textAnchor="middle" className="cs-node-label">{k}</text>
          </g>
        ))}
        {t !== null &&
          ROUTES.map((r, i) => {
            if (time >= r.time) return null;
            const [x, y] = along(r.path, time / r.time);
            return (
              <g key={i}>
                <rect x={x - 9} y={y - 9} width={18} height={18} rx={3} className="cs-packet" />
                <text x={x} y={y + 4} textAnchor="middle" className="cs-packet-label">{i + 1}</text>
              </g>
            );
          })}
      </svg>
      <div className="row">
        <button type="button" className="btn btn-quiet" onClick={send}>{t === null ? "Send the message" : "Send again"}</button>
      </div>
      <p className="v-readout" aria-live="polite">
        {t === null
          ? "The message HELLO WORLD is split into 5 packets, numbered 1 to 5."
          : `Arrival order: ${arrived.map((a) => a.i + 1).join(", ") || "…"}. ${
              all ? `All packets have arrived, so B reorders them by packet number: ${MSG.join("")}.` : "Each packet takes its own route, chosen by the routers."
            }`}
      </p>
    </div>
  );
}

/* ---------- Parity check ---------- */

function ParityCheck() {
  const [mode, setMode] = useState<"even" | "odd">("even");
  const [data] = useState([1, 0, 1, 1, 0, 0, 1]);
  const ones = data.reduce((a, b) => a + b, 0);
  const parity = mode === "even" ? ones % 2 : 1 - (ones % 2);
  const sent = [parity, ...data];
  const [flips, setFlips] = useState<number[]>([]);
  const got = sent.map((b, i) => (flips.includes(i) ? 1 - b : b));
  const count = got.reduce((a, b) => a + b, 0);
  const ok = mode === "even" ? count % 2 === 0 : count % 2 === 1;
  const places = ["P", "", "", "", "", "", "", ""];
  return (
    <div className="visual cs-visual">
      <Choice label="Parity" options={[["even", "Even parity"], ["odd", "Odd parity"]]} value={mode} onChange={(m) => (setMode(m), setFlips([]))} />
      <p className="v-readout">Sent (P = parity bit): <strong>{sent.join("")}</strong></p>
      <BitRow bits={got} places={places} label="Received byte: tap a bit to flip it (interference)" onToggle={(i) => setFlips(flips.includes(i) ? flips.filter((x) => x !== i) : [...flips, i])} />
      <p className="v-readout" aria-live="polite">
        Received: {count} ones, which is {count % 2 ? "odd" : "even"}.{" "}
        {ok ? (
          flips.length ? <strong>Check passed, but {flips.length} bits changed: an even number of flips isn't detected.</strong> : <strong>Check passed: no error found.</strong>
        ) : (
          <strong>Error detected: the count doesn't match {mode} parity. Ask for the byte again.</strong>
        )}
      </p>
    </div>
  );
}

/* ---------- Fetch–decode–execute ---------- */

interface Regs { PC: number; MAR: string; MDR: string; CIR: string; ACC: string }
const MEMORY: [number, string][] = [[0, "LDA 5"], [1, "ADD 6"], [2, "STO 7"], [5, "12"], [6, "30"], [7, ""]];
const FDE: { stage: string; text: string; regs: Partial<Regs>; bus?: string; hot: (keyof Regs)[] }[] = [
  { stage: "Start", text: "The PC holds 0: the address of the first instruction.", regs: { PC: 0, MAR: "", MDR: "", CIR: "", ACC: "" }, hot: ["PC"] },
  { stage: "Fetch", text: "The address in the PC is copied to the MAR and sent to RAM along the address bus.", regs: { MAR: "0" }, bus: "Address bus: 0", hot: ["MAR"] },
  { stage: "Fetch", text: "A read signal goes along the control bus. The instruction at address 0 comes back along the data bus to the MDR.", regs: { MDR: "LDA 5" }, bus: "Control bus: read · Data bus: LDA 5", hot: ["MDR"] },
  { stage: "Fetch", text: "The instruction is copied from the MDR to the CIR, and the PC is incremented to 1.", regs: { CIR: "LDA 5", PC: 1 }, hot: ["CIR", "PC"] },
  { stage: "Decode", text: "The control unit decodes the instruction in the CIR: load the value stored at address 5 into the accumulator.", regs: {}, hot: ["CIR"] },
  { stage: "Execute", text: "Address 5 goes to the MAR and along the address bus; the value 12 comes back along the data bus to the MDR, and is put in the ACC.", regs: { MAR: "5", MDR: "12", ACC: "12" }, bus: "Address bus: 5 · Data bus: 12", hot: ["MAR", "MDR", "ACC"] },
  { stage: "Fetch", text: "Next cycle: the PC (1) is copied to the MAR; the instruction ADD 6 comes back to the MDR and is copied to the CIR; the PC becomes 2.", regs: { MAR: "1", MDR: "ADD 6", CIR: "ADD 6", PC: 2 }, bus: "Address bus: 1 · Data bus: ADD 6", hot: ["MAR", "MDR", "CIR", "PC"] },
  { stage: "Decode", text: "The control unit decodes ADD 6: add the value at address 6 to the accumulator.", regs: {}, hot: ["CIR"] },
  { stage: "Execute", text: "The value 30 is fetched from address 6 into the MDR. The ALU adds it to the ACC: 12 + 30 = 42.", regs: { MAR: "6", MDR: "30", ACC: "42" }, bus: "Address bus: 6 · Data bus: 30", hot: ["MAR", "MDR", "ACC"] },
];

function FdeCycle() {
  const [step, setStep] = useState(0);
  const regs = FDE.slice(0, step + 1).reduce<Regs>((r, s) => ({ ...r, ...s.regs }), { PC: 0, MAR: "", MDR: "", CIR: "", ACC: "" });
  const cur = FDE[step];
  const names: [keyof Regs, string][] = [["PC", "Program counter"], ["MAR", "Memory address register"], ["MDR", "Memory data register"], ["CIR", "Current instruction register"], ["ACC", "Accumulator"]];
  return (
    <div className="visual cs-visual">
      <div className="cs-fde">
        <div className="cs-fde-cpu">
          <p className="cs-fde-title">CPU</p>
          {names.map(([k, label]) => (
            <div key={k} className={`cs-reg${cur.hot.includes(k) ? " is-hot" : ""}`}>
              <span className="cs-reg-name" title={label}>{k}</span>
              <span className="cs-reg-val">{String(regs[k]) || "–"}</span>
            </div>
          ))}
        </div>
        <div className="cs-fde-ram">
          <p className="cs-fde-title">RAM</p>
          {MEMORY.map(([a, v]) => (
            <div key={a} className={`cs-reg${regs.MAR === String(a) && step > 0 ? " is-hot" : ""}`}>
              <span className="cs-reg-name">{a}</span>
              <span className="cs-reg-val">{v || "–"}</span>
            </div>
          ))}
        </div>
      </div>
      <p className="cs-fde-bus">{cur.bus ?? " "}</p>
      <p className="v-readout" aria-live="polite">
        <strong>{cur.stage}.</strong> {cur.text}
      </p>
      <div className="row">
        <button type="button" className="btn btn-quiet" onClick={() => setStep(Math.max(0, step - 1))} disabled={step === 0}>Back</button>
        <button type="button" className="btn btn-quiet" onClick={() => setStep(step < FDE.length - 1 ? step + 1 : 0)}>{step < FDE.length - 1 ? "Next step" : "Start again"}</button>
      </div>
    </div>
  );
}

/* ---------- Compiler and interpreter ---------- */

const PROGRAM: { code: string; fixed: string; error?: string; output?: string }[] = [
  { code: 'name ← "Ana"', fixed: 'name ← "Ana"' },
  { code: 'OUTPUT "Hello ", name', fixed: 'OUTPUT "Hello ", name', output: "Hello Ana" },
  { code: 'OUPUT "Welcome"', fixed: 'OUTPUT "Welcome"', error: "Line 3: unknown command OUPUT", output: "Welcome" },
  { code: "total ← 5 + 3", fixed: "total ← 5 + 3" },
  { code: "OUTPUT total +", fixed: "OUTPUT total", error: "Line 5: expression incomplete after +", output: "8" },
];

function CompilerInterpreter() {
  const [mode, setMode] = useState<"interpreter" | "compiler">("interpreter");
  const [fixed, setFixed] = useState(false);
  const [ran, setRan] = useState(false);
  const lines = PROGRAM.map((l) => ({ ...l, text: fixed ? l.fixed : l.code, err: fixed ? undefined : l.error }));
  let result: { done: number[]; stop?: number; out: string[]; errors: string[]; exe: boolean } = { done: [], out: [], errors: [], exe: false };
  if (ran) {
    if (mode === "interpreter") {
      for (let i = 0; i < lines.length; i++) {
        if (lines[i].err) { result.stop = i; result.errors = [lines[i].err!]; break; }
        result.done.push(i);
        if (lines[i].output) result.out.push(lines[i].output!);
      }
    } else {
      const errors = lines.filter((l) => l.err).map((l) => l.err!);
      result = errors.length ? { done: [], out: [], errors, exe: false } : { done: lines.map((_, i) => i), out: lines.filter((l) => l.output).map((l) => l.output!), errors: [], exe: true };
    }
  }
  return (
    <div className="visual cs-visual">
      <Choice label="Translator" options={[["interpreter", "Interpreter"], ["compiler", "Compiler"]]} value={mode} onChange={(m) => (setMode(m), setRan(false))} />
      <ol className="cs-code">
        {lines.map((l, i) => (
          <li key={i} className={`${result.done.includes(i) ? "is-run" : ""}${result.stop === i || (ran && mode === "compiler" && l.err) ? " is-error" : ""}`}>
            <code>{l.text}</code>
          </li>
        ))}
      </ol>
      <div className="row">
        <button type="button" className="btn btn-quiet" onClick={() => setRan(true)}>{mode === "compiler" ? "Compile and run" : "Run"}</button>
        <button type="button" className="btn btn-quiet" onClick={() => (setFixed(!fixed), setRan(false))}>{fixed ? "Put the errors back" : "Fix the errors"}</button>
      </div>
      <p className="v-readout" aria-live="polite">
        {!ran
          ? fixed ? "The errors are fixed." : "Lines 3 and 5 contain errors."
          : mode === "interpreter"
            ? result.stop !== undefined
              ? `The interpreter translated and ran lines 1–${result.stop}, printing "${result.out.join(" / ")}", then stopped at the first error: ${result.errors[0]}. Line 5's error isn't found until line 3 is fixed.`
              : `Every line was translated and run one at a time: ${result.out.join(" / ")}. Nothing is saved: it must be translated again next time.`
            : result.exe
              ? `The whole program was translated first, producing an executable file. Running it prints: ${result.out.join(" / ")}. It can be run again without translating.`
              : `The compiler checked the whole program before running anything, and reported every error: ${result.errors.join("; ")}. No executable is produced until they are fixed.`}
      </p>
    </div>
  );
}

/* ---------- DNS lookup and page retrieval ---------- */

const DNS_STEPS: { from: string; to: string; msg: string; text: string }[] = [
  { from: "", to: "browser", msg: "", text: "The user types https://www.example.com/news.html into the browser's address bar." },
  { from: "browser", to: "dns1", msg: "www.example.com?", text: "The browser sends the domain name to a domain name server (DNS) to find its IP address." },
  { from: "dns1", to: "dns2", msg: "www.example.com?", text: "This DNS doesn't have the address stored, so it asks another DNS." },
  { from: "dns2", to: "dns1", msg: "93.184.216.34", text: "The second DNS finds the matching IP address and sends it back." },
  { from: "dns1", to: "browser", msg: "93.184.216.34", text: "The IP address is returned to the browser (and stored by the first DNS for next time)." },
  { from: "browser", to: "server", msg: "GET /news.html", text: "The browser sends a request (HTTP or HTTPS) to the web server at that IP address." },
  { from: "server", to: "browser", msg: "HTML files", text: "The web server sends the web page's HTML files back to the browser." },
  { from: "", to: "browser", msg: "", text: "The browser renders the HTML and displays the web page." },
];
const DNS_NODES: Record<string, [number, number, string]> = { browser: [60, 60, "Browser"], dns1: [210, 30, "DNS 1"], dns2: [360, 30, "DNS 2"], server: [300, 150, "Web server"] };

function DnsLookup() {
  const [step, setStep] = useState(0);
  const st = DNS_STEPS[step];
  const a = st.from ? DNS_NODES[st.from] : null, b = DNS_NODES[st.to];
  return (
    <div className="visual cs-visual">
      <svg viewBox="0 0 420 190" role="img" aria-label={st.text}>
        {Object.entries(DNS_NODES).map(([k, [x, y, label]]) => (
          <g key={k}>
            <rect x={x - 48} y={y - 16} width={96} height={32} rx={8} className={k === st.to || k === st.from ? "cs-host" : "cs-router"} />
            <text x={x} y={y + 5} textAnchor="middle" className="cs-node-label">{label}</text>
          </g>
        ))}
        {a && (
          <g>
            <line x1={a[0]} y1={a[1]} x2={b[0]} y2={b[1]} className="cs-arrow" markerEnd="url(#cs-ah)" />
            <text x={(a[0] + b[0]) / 2} y={(a[1] + b[1]) / 2 + 26} textAnchor="middle" className="cs-msg">{st.msg}</text>
          </g>
        )}
        <defs>
          <marker id="cs-ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
            <path d="M0 0 L10 5 L0 10 z" className="cs-ah" />
          </marker>
        </defs>
      </svg>
      <p className="v-readout" aria-live="polite">
        <strong>Step {step + 1} of {DNS_STEPS.length}.</strong> {st.text}
      </p>
      <div className="row">
        <button type="button" className="btn btn-quiet" onClick={() => setStep(Math.max(0, step - 1))} disabled={step === 0}>Back</button>
        <button type="button" className="btn btn-quiet" onClick={() => setStep(step < DNS_STEPS.length - 1 ? step + 1 : 0)}>{step < DNS_STEPS.length - 1 ? "Next step" : "Start again"}</button>
      </div>
    </div>
  );
}

/* ---------- An automated greenhouse ---------- */

function AutomatedGreenhouse() {
  const id1 = useId(), id2 = useId();
  const [outside, setOutside] = useState(32);
  const [preset, setPreset] = useState(26);
  const reading = outside;
  const open = reading > preset;
  const heat = reading < preset - 6;
  const action = open ? "send a signal to the motor to open the windows" : heat ? "send a signal to switch the heater on" : "do nothing: the temperature is close enough to the preset value";
  return (
    <div className="visual cs-visual">
      <svg viewBox="0 0 420 170" role="img" aria-label={`Greenhouse at ${reading} °C with a preset of ${preset} °C. The windows are ${open ? "open" : "closed"} and the heater is ${heat ? "on" : "off"}.`}>
        <path d="M40 150 V80 L130 30 L220 80 V150 Z" className="cs-house" />
        <path d={open ? "M130 30 L168 6" : "M130 30 L175 55"} className="cs-window" />
        <rect x={60} y={120} width={36} height={22} rx={4} className={heat ? "cs-heater is-on" : "cs-heater"} />
        <text x={78} y={162} textAnchor="middle" className="cs-msg">heater</text>
        <circle cx={190} cy={110} r={9} className="cs-host" />
        <text x={190} y={135} textAnchor="middle" className="cs-msg">sensor</text>
        <g transform="translate(250 40)">
          {["Sensor reads", "Microprocessor compares", "Actuator acts"].map((t, i) => (
            <g key={t} transform={`translate(0 ${i * 40})`}>
              <rect width={160} height={30} rx={8} className="cs-router" />
              <text x={80} y={19} textAnchor="middle" className="cs-msg">{i === 0 ? `${reading} °C` : i === 1 ? `${reading} vs ${preset} °C` : open ? "open windows" : heat ? "heater on" : "no action"}</text>
            </g>
          ))}
        </g>
      </svg>
      <div className="v-control">
        <label htmlFor={id1}>Temperature in the greenhouse: {outside} °C</label>
        <input id={id1} type="range" min={8} max={40} value={outside} onChange={(e) => setOutside(Number(e.target.value))} />
      </div>
      <div className="v-control">
        <label htmlFor={id2}>Preset temperature: {preset} °C</label>
        <input id={id2} type="range" min={18} max={32} value={preset} onChange={(e) => setPreset(Number(e.target.value))} />
      </div>
      <p className="v-readout" aria-live="polite">
        The temperature sensor sends {reading} °C to the microprocessor (via an ADC). It compares this with the preset {preset} °C and decides to <strong>{action}</strong>. Then it takes the next reading: the loop repeats continuously.
      </p>
    </div>
  );
}

export const visuals: Record<string, ComponentType> = {
  "binary-bits": BinaryBits,
  "binary-adder": BinaryAdder,
  "binary-shift": BinaryShift,
  "twos-complement": TwosComplement,
  "sound-sampling": SoundSampling,
  "pixel-image": PixelImage,
  rle: Rle,
  "packet-switching": PacketSwitching,
  "parity-check": ParityCheck,
  "fde-cycle": FdeCycle,
  "compiler-interpreter": CompilerInterpreter,
  "dns-lookup": DnsLookup,
  "automated-greenhouse": AutomatedGreenhouse,
  ...unit2Visuals,
};
