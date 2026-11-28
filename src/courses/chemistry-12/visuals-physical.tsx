import { useState } from "react";
import { Choice } from "./visuals";

/**
 * Visuals for the physical chemistry chapters (Solutions, Electrochemistry, Kinetics).
 * Class names start with "sl-" and are scoped under .subject-chemistry in styles.css.
 */

/* ---------- Vapour pressure against composition (Raoult's law and deviations) ---------- */

const PA = 40, PB = 100; // vapour pressures of pure A and pure B, kPa
const MARGULES = { ideal: 0, positive: 1.4, negative: -1.4 } as const;
type Mode = keyof typeof MARGULES;

function pressures(xB: number, mode: Mode) {
  const a = MARGULES[mode], xA = 1 - xB;
  const pA = xA * PA * Math.exp(a * xB * xB);
  const pB = xB * PB * Math.exp(a * xA * xA);
  return { pA, pB, total: pA + pB };
}

export function VapourPressure() {
  const [mode, setMode] = useState<Mode>("ideal");
  const [xB, setXB] = useState(0.4);
  const x0 = 80, x1 = 570, y0 = 290, y1 = 30, pmax = 120;
  const X = (x: number) => x0 + (x1 - x0) * x;
  const Y = (p: number) => y0 - ((y0 - y1) * p) / pmax;
  const path = (f: (x: number) => number) => {
    let d = "";
    for (let k = 0; k <= 100; k++) d += `${k ? "L" : "M"}${X(k / 100).toFixed(1)},${Y(f(k / 100)).toFixed(1)}`;
    return d;
  };
  const now = pressures(xB, mode);
  const raoult = PA * (1 - xB) + PB * xB;
  const yB = now.pB / now.total;
  const dev = now.total - raoult;
  return (
    <div className="visual">
      <Choice label="Kind of solution" options={[["ideal", "Ideal"], ["positive", "Positive deviation"], ["negative", "Negative deviation"]]} value={mode} onChange={setMode} />
      <svg viewBox="0 0 600 360" role="img" aria-label={`Vapour pressure against mole fraction of B for ${mode === "ideal" ? "an ideal solution" : `a solution with ${mode} deviation`}. At x of B ${xB.toFixed(2)}: total pressure ${now.total.toFixed(0)} kilopascals, Raoult's law predicts ${raoult.toFixed(0)}.`}>
        <line x1={x0} y1={y0} x2={x1} y2={y0} className="sl-axis" />
        <line x1={x0} y1={y0} x2={x0} y2={y1} className="sl-axis" />
        <line x1={x1} y1={y0} x2={x1} y2={y1} className="sl-axis" />
        {[0, 0.5, 1].map((x) => (
          <text key={x} x={X(x)} y={y0 + 32} textAnchor="middle" className="sl-tick">{x}</text>
        ))}
        {[0, 40, 80, 120].map((p) => (
          <text key={p} x={x0 - 10} y={Y(p) + 9} textAnchor="end" className="sl-tick">{p}</text>
        ))}
        <text x={(x0 + x1) / 2} y={y0 + 64} textAnchor="middle" className="sl-tick">mole fraction of B, x₂</text>
        <text x={x0 + 8} y={y1 - 4} className="sl-tick">p (kPa)</text>
        {mode !== "ideal" && <path d={path((x) => PA * (1 - x) + PB * x)} className="sl-raoult" />}
        <path d={path((x) => pressures(x, mode).pA)} className="sl-part sl-part-a" />
        <path d={path((x) => pressures(x, mode).pB)} className="sl-part sl-part-b" />
        <path d={path((x) => pressures(x, mode).total)} className="sl-total" />
        <line x1={X(xB)} y1={y0} x2={X(xB)} y2={y1} className="sl-cursor" />
        <circle cx={X(xB)} cy={Y(now.total)} r={10} className="sl-dot" />
        <text x={X(0) + 10} y={Y(PA) - 12} className="sl-tag sl-tag-a">p°A</text>
        <text x={X(1) - 10} y={Y(PB) - 14} textAnchor="end" className="sl-tag sl-tag-b">p°B</text>
      </svg>
      <div className="v-control">
        <label htmlFor="sl-x">Mole fraction of B in the liquid: {xB.toFixed(2)}</label>
        <input id="sl-x" type="range" min={0} max={1} step={0.05} value={xB} onChange={(e) => setXB(Number(e.target.value))} />
      </div>
      <p className="v-readout" aria-live="polite">
        Pure A: 40 kPa, pure B: 100 kPa. Thick line: total pressure; thin lines: p<sub>A</sub> (orange) and p<sub>B</sub> (blue)
        {mode !== "ideal" && "; dotted: Raoult's law"}. Now p<sub>A</sub> = <strong>{now.pA.toFixed(1)}</strong>, p<sub>B</sub> = <strong>{now.pB.toFixed(1)}</strong>, total = <strong>{now.total.toFixed(1)} kPa</strong>
        {mode === "ideal"
          ? ", exactly as Raoult's law predicts."
          : ` against ${raoult.toFixed(1)} kPa from Raoult's law (${dev >= 0 ? "+" : "−"}${Math.abs(dev).toFixed(1)}). ${mode === "positive" ? "A–B attractions are weaker, so molecules escape more easily." : "A–B attractions are stronger, so molecules are held back."}`}{" "}
        Vapour: x(B) = <strong>{yB.toFixed(2)}</strong>, compared with {xB.toFixed(2)} in the liquid.
      </p>
    </div>
  );
}

/* ---------- Osmosis and reverse osmosis ---------- */

export function Osmosis() {
  const [c, setC] = useState(0.2); // mol L⁻¹
  const [p, setP] = useState(0); // applied pressure, bar
  const T = 300, R = 0.083;
  const pi = c * R * T;
  const flow = Math.abs(p - pi) < 0.25 ? "none" : p < pi ? "in" : "out";
  // Solute dots on the right, more for a stronger solution.
  const dots = Array.from({ length: Math.round(c * 40) }, (_, i) => [325 + (((i + 1) * 0.7549) % 1) * 215, 150 + (((i + 1) * 0.5698) % 1) * 125]); // evenly scattered (R2 sequence)
  const arrow = flow === "in" ? "M215,120 L385,120" : "M385,120 L215,120";
  return (
    <div className="visual">
      <svg viewBox="0 0 600 330" role="img" aria-label={`Pure water on the left, a ${c.toFixed(2)} molar solution on the right, separated by a semipermeable membrane. Osmotic pressure ${pi.toFixed(1)} bar; applied pressure ${p} bar. ${flow === "in" ? "Water flows into the solution: osmosis." : flow === "out" ? "Water is forced out of the solution: reverse osmosis." : "No net flow."}`}>
        <rect x={40} y={90} width={260} height={200} className="sl-water" />
        <rect x={300} y={90} width={260} height={200} className="sl-soln" />
        <rect x={40} y={90} width={520} height={200} className="sl-tank" />
        <line x1={300} y1={90} x2={300} y2={290} className="sl-membrane" />
        {dots.map(([x, y], i) => <circle key={i} cx={x} cy={y} r={8} className="sl-solute" />)}
        <rect x={310} y={56} width={240} height={30} className="sl-piston" />
        <line x1={430} y1={10} x2={430} y2={52} className="sl-push" />
        <polygon points="418,40 442,40 430,56" className="sl-push-head" />
        <text x={445} y={34} className="sl-tag">{p} bar</text>
        <text x={170} y={78} textAnchor="middle" className="sl-tag">pure water</text>
        <text x={430} y={318} textAnchor="middle" className="sl-tag">solution</text>
        <text x={170} y={272} textAnchor="middle" className="sl-tick">membrane →</text>
        {flow !== "none" && (
          <>
            <path d={arrow} className="sl-flow" />
            <polygon points={flow === "in" ? "385,106 410,120 385,134" : "215,106 190,120 215,134"} className="sl-flow-head" />
          </>
        )}
        {flow === "none" && <text x={300} y={130} textAnchor="middle" className="sl-tag sl-still">no net flow</text>}
      </svg>
      <div className="v-control">
        <label htmlFor="sl-c">Solution concentration: {c.toFixed(2)} mol L⁻¹</label>
        <input id="sl-c" type="range" min={0.05} max={0.5} step={0.05} value={c} onChange={(e) => setC(Number(e.target.value))} />
        <label htmlFor="sl-p">Extra pressure on the solution: {p} bar</label>
        <input id="sl-p" type="range" min={0} max={15} step={0.5} value={p} onChange={(e) => setP(Number(e.target.value))} />
      </div>
      <p className="v-readout" aria-live="polite">
        At 300 K, π = CRT = {c.toFixed(2)} × 0.083 × 300 = <strong>{pi.toFixed(1)} bar</strong>.{" "}
        {flow === "in" && "The applied pressure is below π, so water flows into the solution: osmosis."}
        {flow === "none" && "The applied pressure equals π, so osmosis is just stopped."}
        {flow === "out" && "The applied pressure is above π, so pure water is pushed out of the solution: reverse osmosis."}
      </p>
    </div>
  );
}

/* ---------- Galvanic cell builder: E°cell and the Nernst equation ---------- */

type Half = { key: string; ion: string; metal: string; e0: number; z: number };
const HALVES: Half[] = [
  { key: "Mg", ion: "Mg²⁺", metal: "Mg", e0: -2.36, z: 2 },
  { key: "Zn", ion: "Zn²⁺", metal: "Zn", e0: -0.76, z: 2 },
  { key: "Fe", ion: "Fe²⁺", metal: "Fe", e0: -0.44, z: 2 },
  { key: "Ni", ion: "Ni²⁺", metal: "Ni", e0: -0.25, z: 2 },
  { key: "H", ion: "H⁺", metal: "H₂, Pt", e0: 0, z: 1 },
  { key: "Cu", ion: "Cu²⁺", metal: "Cu", e0: 0.34, z: 2 },
  { key: "Ag", ion: "Ag⁺", metal: "Ag", e0: 0.8, z: 1 },
];
const CONCS = [0.001, 0.01, 0.1, 1];
const fmtC = (c: number) => (c >= 1 ? "1" : String(c));
const v2 = (x: number) => x.toFixed(2).replace("-", "−"); // proper minus sign

export function GalvanicCellBuilder() {
  const [left, setLeft] = useState("Zn");
  const [right, setRight] = useState("Cu");
  const [cl, setCl] = useState(3);
  const [cr, setCr] = useState(3);
  const a = HALVES.find((h) => h.key === left)!, b = HALVES.find((h) => h.key === right)!;
  const same = a.key === b.key;
  // The half-cell with the higher E° is the cathode.
  const [an, ca, cAn, cCa] = a.e0 <= b.e0 ? [a, b, CONCS[cl], CONCS[cr]] : [b, a, CONCS[cr], CONCS[cl]];
  const n = an.z === ca.z ? an.z : an.z * ca.z; // electrons in the balanced cell reaction (1 and 2 → 2)
  const e0 = ca.e0 - an.e0;
  const logQ = (n / an.z) * Math.log10(cAn) - (n / ca.z) * Math.log10(cCa);
  const e = same ? -(0.059 / an.z) * Math.log10(Math.min(cAn, cCa) / Math.max(cAn, cCa)) : e0 - (0.059 / n) * logQ;
  const leftIsAnode = !same && a.e0 <= b.e0;
  const beaker = (x: number, h: Half, conc: number, role: string) => (
    <g>
      <path d={`M${x},120 L${x},250 L${x + 170},250 L${x + 170},120`} className="sl-tank" />
      <rect x={x + 3} y={150} width={164} height={97} className="sl-soln" />
      <rect x={x + 70} y={70} width={30} height={150} className="sl-electrode" />
      <text x={x + 85} y={290} textAnchor="middle" className="sl-tag">{h.ion} {fmtC(conc)} M</text>
      <text x={x + 85} y={322} textAnchor="middle" className="sl-tick">{h.metal}{role && ` · ${role}`}</text>
    </g>
  );
  return (
    <div className="visual">
      <div className="v-control">
        <label htmlFor="gc-l">Left half-cell</label>
        <select id="gc-l" value={left} onChange={(ev) => setLeft(ev.target.value)}>
          {HALVES.map((h) => <option key={h.key} value={h.key}>{h.ion}/{h.metal} (E° = {v2(h.e0)} V)</option>)}
        </select>
        <label htmlFor="gc-r">Right half-cell</label>
        <select id="gc-r" value={right} onChange={(ev) => setRight(ev.target.value)}>
          {HALVES.map((h) => <option key={h.key} value={h.key}>{h.ion}/{h.metal} (E° = {v2(h.e0)} V)</option>)}
        </select>
      </div>
      <svg viewBox="0 0 600 340" role="img" aria-label={same ? `Both half-cells are ${a.ion}/${a.metal}: a concentration cell, ${e.toFixed(3)} volts.` : `Anode ${an.metal}, cathode ${ca.metal}. E° of the cell ${e0.toFixed(2)} volts; at these concentrations ${e.toFixed(3)} volts.`}>
        {beaker(30, a, CONCS[cl], same ? "" : leftIsAnode ? "anode (−)" : "cathode (+)")}
        {beaker(400, b, CONCS[cr], same ? "" : leftIsAnode ? "cathode (+)" : "anode (−)")}
        <path d="M145,140 Q300,60 455,140" className="sl-bridge" />
        <text x={300} y={128} textAnchor="middle" className="sl-tick">salt bridge</text>
        <path d="M115,70 L115,30 L485,30 L485,70" className="sl-wire" />
        <rect x={250} y={8} width={100} height={44} rx={8} className="sl-meter" />
        <text x={300} y={40} textAnchor="middle" className="sl-tag">{Math.abs(e).toFixed(2)} V</text>
        {!same && <text x={leftIsAnode ? 180 : 420} y={24} textAnchor="middle" className="sl-tag sl-still">e⁻ {leftIsAnode ? "→" : "←"}</text>}
      </svg>
      <div className="v-control">
        <label htmlFor="gc-cl">Left concentration: {fmtC(CONCS[cl])} M</label>
        <input id="gc-cl" type="range" min={0} max={3} step={1} value={cl} onChange={(ev) => setCl(Number(ev.target.value))} />
        <label htmlFor="gc-cr">Right concentration: {fmtC(CONCS[cr])} M</label>
        <input id="gc-cr" type="range" min={0} max={3} step={1} value={cr} onChange={(ev) => setCr(Number(ev.target.value))} />
      </div>
      <p className="v-readout" aria-live="polite">
        {same ? (
          <>Same electrode on both sides: E° = 0, but different concentrations still give a <strong>concentration cell</strong> of <strong>{e.toFixed(3)} V</strong>. Electrons flow towards the more concentrated side.</>
        ) : (
          <>
            Anode (oxidised): <strong>{an.metal}</strong>; cathode (reduced): <strong>{ca.ion}</strong>. E°<sub>cell</sub> = {v2(ca.e0)} − ({v2(an.e0)}) = <strong>{v2(e0)} V</strong>. With n = {n}, Nernst gives E = <strong>{e.toFixed(3)} V</strong>
            {Math.abs(e - e0) < 0.0005 ? " (all at 1 M, so E = E°)." : e > e0 ? ": more reactant ions push E above E°." : ": more product ions pull E below E°."}
          </>
        )}
      </p>
    </div>
  );
}

/* ---------- Molar conductivity against √c: strong and weak electrolytes ---------- */

const KCL0 = 149.9, A_KCL = 94; // Λ°m (S cm² mol⁻¹) and slope for KCl, approximately
const HAC0 = 390.5, KA = 1.8e-5; // ethanoic acid

const lamKcl = (c: number) => KCL0 - A_KCL * Math.sqrt(c);
const alphaHac = (c: number) => (c <= 0 ? 1 : (-KA + Math.sqrt(KA * KA + 4 * KA * c)) / (2 * c));
const lamHac = (c: number) => HAC0 * alphaHac(c);

export function MolarConductivity() {
  const [k, setK] = useState(20); // √c × 100
  const root = k / 100, c = root * root;
  const x0 = 90, x1 = 570, y0 = 290, y1 = 30, rmax = 0.3, lmax = 400;
  const X = (r: number) => x0 + ((x1 - x0) * r) / rmax;
  const Y = (l: number) => y0 - ((y0 - y1) * Math.min(l, lmax)) / lmax;
  const path = (f: (c: number) => number, from: number) => {
    let d = "";
    for (let i = 0; i <= 150; i++) {
      const r = from + ((rmax - from) * i) / 150;
      d += `${i ? "L" : "M"}${X(r).toFixed(1)},${Y(f(r * r)).toFixed(1)}`;
    }
    return d;
  };
  return (
    <div className="visual">
      <svg viewBox="0 0 600 360" role="img" aria-label={`Molar conductivity against square root of concentration. KCl falls in a straight line from 150; ethanoic acid falls steeply from near 390 at very low concentration. At c = ${c.toFixed(4)} M: KCl ${lamKcl(c).toFixed(0)}, ethanoic acid ${lamHac(c).toFixed(0)} S cm² per mol.`}>
        <line x1={x0} y1={y0} x2={x1} y2={y0} className="sl-axis" />
        <line x1={x0} y1={y0} x2={x0} y2={y1} className="sl-axis" />
        {[0, 0.1, 0.2, 0.3].map((r) => <text key={r} x={X(r)} y={y0 + 32} textAnchor="middle" className="sl-tick">{r}</text>)}
        {[0, 100, 200, 300, 400].map((l) => <text key={l} x={x0 - 10} y={Y(l) + 9} textAnchor="end" className="sl-tick">{l}</text>)}
        <text x={(x0 + x1) / 2} y={y0 + 64} textAnchor="middle" className="sl-tick">√c, with c in mol L⁻¹</text>
        <text x={x0 + 8} y={y1 - 4} className="sl-tick">Λm (S cm² mol⁻¹)</text>
        <line x1={X(0)} y1={Y(KCL0)} x2={X(0.05)} y2={Y(lamKcl(0.0025))} className="sl-raoult" />
        <path d={path(lamKcl, 0.05)} className="sl-part sl-part-b sl-thick" />
        <path d={path(lamHac, 0.002)} className="sl-part sl-part-a sl-thick" />
        <text x={X(0.3) - 6} y={Y(lamKcl(0.09)) - 14} textAnchor="end" className="sl-tag sl-tag-b">KCl (strong)</text>
        <text x={X(0.3) - 6} y={Y(lamHac(0.09)) - 14} textAnchor="end" className="sl-tag sl-tag-a">CH₃COOH (weak)</text>
        <line x1={X(root)} y1={y0} x2={X(root)} y2={y1} className="sl-cursor" />
        <circle cx={X(root)} cy={Y(lamKcl(c))} r={9} className="sl-dot" />
        <circle cx={X(root)} cy={Y(lamHac(c))} r={9} className="sl-dot" />
      </svg>
      <div className="v-control">
        <label htmlFor="mc-c">√c = {root.toFixed(2)}, so c = {c.toFixed(4)} mol L⁻¹</label>
        <input id="mc-c" type="range" min={3} max={30} step={1} value={k} onChange={(ev) => setK(Number(ev.target.value))} />
      </div>
      <p className="v-readout" aria-live="polite">
        KCl: Λm ≈ <strong>{lamKcl(c).toFixed(0)}</strong>, a straight line; extended to c = 0 (dotted) it gives Λ°m ≈ 150. Ethanoic acid: Λm ≈ <strong>{lamHac(c).toFixed(1)}</strong>, so it is only <strong>{(alphaHac(c) * 100).toFixed(1)}%</strong> ionised (α = Λm/Λ°m with Λ°m = 390.5). Slide towards zero: the weak acid's curve shoots up and can't be extrapolated.
      </p>
    </div>
  );
}

/* ---------- Concentration against time: zero and first order ---------- */

export function ConcTime() {
  const [order, setOrder] = useState<"zero" | "first">("first");
  const [kk, setKk] = useState(4); // slider 1–10
  const [plot, setPlot] = useState<"c" | "ln">("c");
  const R0 = 1.0, tmax = 100;
  const k = order === "zero" ? kk * 0.002 : kk * 0.01; // mol L⁻¹ s⁻¹ or s⁻¹
  const conc = (t: number) => (order === "zero" ? Math.max(R0 - k * t, 0) : R0 * Math.exp(-k * t));
  const half = order === "zero" ? R0 / (2 * k) : 0.693 / k;
  const lnMode = plot === "ln" && order === "first";
  const x0 = 90, x1 = 570, y0 = 290, y1 = 30;
  const lnMin = -k * tmax; // ln[R] runs from 0 down to −k·tmax
  const X = (t: number) => x0 + ((x1 - x0) * t) / tmax;
  const Y = (v: number) => (lnMode ? y1 + ((y0 - y1) * v) / Math.min(lnMin, -1) : y0 - (y0 - y1) * v);
  let d = "";
  for (let i = 0; i <= 200; i++) {
    const t = (tmax * i) / 200, c = conc(t);
    d += `${i ? "L" : "M"}${X(t).toFixed(1)},${Y(lnMode ? Math.log(c) : c).toFixed(1)}`;
  }
  const halves = order === "first" ? [1, 2, 3, 4].map((n) => n * half).filter((t) => t <= tmax) : half <= tmax ? [half] : [];
  return (
    <div className="visual">
      <Choice label="Order" options={[["zero", "Zero order"], ["first", "First order"]]} value={order} onChange={(v) => { setOrder(v); if (v === "zero") setPlot("c"); }} />
      {order === "first" && <Choice label="Plot" options={[["c", "[R] against t"], ["ln", "ln[R] against t"]]} value={plot} onChange={setPlot} />}
      <svg viewBox="0 0 600 360" role="img" aria-label={`${lnMode ? "ln[R]" : "[R]"} against time for a ${order}-order reaction with k = ${k.toFixed(3)}. Half-life ${half.toFixed(0)} seconds.`}>
        <line x1={x0} y1={lnMode ? y1 : y0} x2={x1} y2={lnMode ? y1 : y0} className="sl-axis" />
        <line x1={x0} y1={y0} x2={x0} y2={y1} className="sl-axis" />
        {[0, 50, 100].map((t) => <text key={t} x={X(t)} y={(lnMode ? y1 : y0) + (lnMode ? -10 : 32)} textAnchor="middle" className="sl-tick">{t}</text>)}
        {lnMode
          ? [0, Math.round(Math.min(lnMin, -1))].map((v) => <text key={v} x={x0 - 10} y={Y(v) + 9} textAnchor="end" className="sl-tick">{String(v).replace("-", "−")}</text>)
          : [0, 0.5, 1].map((v) => <text key={v} x={x0 - 10} y={Y(v) + 9} textAnchor="end" className="sl-tick">{v}</text>)}
        <text x={(x0 + x1) / 2} y={y0 + 64} textAnchor="middle" className="sl-tick">time (s)</text>
        <text x={x0 + 8} y={lnMode ? y0 + 30 : y1 - 4} className="sl-tick">{lnMode ? "ln[R]" : "[R] (mol L⁻¹)"}</text>
        {!lnMode && <line x1={x0} y1={Y(0.5)} x2={x1} y2={Y(0.5)} className="sl-cursor" />}
        <path d={d} className="sl-total" />
        {!lnMode && halves.map((t, i) => <circle key={i} cx={X(t)} cy={Y(conc(t))} r={9} className="sl-dot" />)}
      </svg>
      <div className="v-control">
        <label htmlFor="ct-k">Rate constant k = {k.toFixed(3)} {order === "zero" ? "mol L⁻¹ s⁻¹" : "s⁻¹"}</label>
        <input id="ct-k" type="range" min={1} max={10} step={1} value={kk} onChange={(ev) => setKk(Number(ev.target.value))} />
      </div>
      <p className="v-readout" aria-live="polite">
        Starting at [R]₀ = 1.0 mol L⁻¹.{" "}
        {order === "zero"
          ? <>Zero order: [R] = [R]₀ − kt, a straight line. Half-life t½ = [R]₀/2k = <strong>{half.toFixed(0)} s</strong>; the reactant is all gone at {(R0 / k).toFixed(0)} s.</>
          : lnMode
            ? <>First order: ln[R] = ln[R]₀ − kt, a straight line of slope −k = <strong>−{k.toFixed(3)} s⁻¹</strong>.</>
            : <>First order: [R] = [R]₀e<sup>−kt</sup>. Half-life t½ = 0.693/k = <strong>{half.toFixed(1)} s</strong>, the same for every halving (red dots).</>}
      </p>
    </div>
  );
}

/* ---------- Maxwell–Boltzmann distribution, activation energy and catalyst ---------- */

const RK = 8.314e-3; // kJ mol⁻¹ K⁻¹
const mbf = (E: number, T: number) => { const rt = RK * T; return 2 * Math.sqrt(E / Math.PI) * rt ** -1.5 * Math.exp(-E / rt); };
function fracAbove(Ea: number, T: number) {
  let s = 0; const dE = 0.02;
  for (let E = Ea; E < Ea + 60 * RK * T; E += dE) s += mbf(E + dE / 2, T) * dE;
  return s;
}

export function MaxwellBoltzmann() {
  const [T, setT] = useState(300);
  const [cat, setCat] = useState<"off" | "on">("off");
  const Ea = cat === "on" ? 5 : 8; // kJ mol⁻¹ (scaled down so the tail is visible)
  const Emax = 20, x0 = 70, x1 = 570, y0 = 290, y1 = 30;
  const fmax = mbf(RK * 250 / 2, 250) * 1.05;
  const X = (E: number) => x0 + ((x1 - x0) * E) / Emax;
  const Y = (f: number) => y0 - ((y0 - y1) * f) / fmax;
  let d = "", area = `M${X(Ea)},${y0}`;
  for (let i = 0; i <= 200; i++) {
    const E = (Emax * i) / 200 + 1e-6, p = `${X(E).toFixed(1)},${Y(mbf(E, T)).toFixed(1)}`;
    d += `${i ? "L" : "M"}${p}`;
    if (E >= Ea) area += `L${p}`;
  }
  area += `L${X(Emax)},${y0}Z`;
  const f = fracAbove(Ea, T), f300 = fracAbove(8, 300);
  return (
    <div className="visual">
      <Choice label="Catalyst" options={[["off", "No catalyst"], ["on", "With catalyst"]]} value={cat} onChange={setCat} />
      <svg viewBox="0 0 600 360" role="img" aria-label={`Maxwell–Boltzmann energy distribution at ${T} K with activation energy marked${cat === "on" ? " (lowered by a catalyst)" : ""}. Fraction of molecules above it: ${(f * 100).toFixed(1)} per cent.`}>
        <line x1={x0} y1={y0} x2={x1} y2={y0} className="sl-axis" />
        <line x1={x0} y1={y0} x2={x0} y2={y1} className="sl-axis" />
        <path d={area} className="sl-shade" />
        <path d={d} className="sl-total" />
        <line x1={X(Ea)} y1={y0} x2={X(Ea)} y2={y1 + 20} className="sl-ea" />
        <text x={X(Ea) + 8} y={y1 + 40} className="sl-tag sl-still">Eₐ</text>
        {cat === "on" && <line x1={X(8)} y1={y0} x2={X(11)} y2={y1 + 60} className="sl-cursor" />}
        <text x={(x0 + x1) / 2} y={y0 + 36} textAnchor="middle" className="sl-tick">kinetic energy →</text>
        <text x={x0 + 8} y={y1 - 4} className="sl-tick">fraction of molecules</text>
      </svg>
      <div className="v-control">
        <label htmlFor="mb-t">Temperature: {T} K</label>
        <input id="mb-t" type="range" min={250} max={500} step={10} value={T} onChange={(ev) => setT(Number(ev.target.value))} />
      </div>
      <p className="v-readout" aria-live="polite">
        Shaded: molecules with energy ≥ Eₐ, which can react. At {T} K that's <strong>{(f * 100).toFixed(1)}%</strong>, which is <strong>{(f / f300).toFixed(1)}×</strong> the fraction at 300 K without a catalyst.
        {cat === "on" ? " The catalyst lowers Eₐ (dashed line: old Eₐ), so far more molecules qualify at the same temperature." : " Raising T flattens the curve and moves it right, so the tail beyond Eₐ grows quickly."}
      </p>
    </div>
  );
}

/* ---------- 3d series trends (Sc to Zn) ---------- */

const SYM = ["Sc", "Ti", "V", "Cr", "Mn", "Fe", "Co", "Ni", "Cu", "Zn"];
const TRENDS = {
  radius: { label: "Metallic radius (pm)", unit: "pm", v: [164, 147, 135, 129, 137, 126, 125, 125, 128, 137], min: 100, max: 170 },
  atom: { label: "Enthalpy of atomisation (kJ mol⁻¹)", unit: "kJ mol⁻¹", v: [326, 473, 515, 397, 281, 416, 425, 430, 339, 126], min: 0, max: 550 },
  ie1: { label: "First ionisation enthalpy (kJ mol⁻¹)", unit: "kJ mol⁻¹", v: [631, 656, 650, 653, 717, 762, 758, 736, 745, 906], min: 500, max: 1000 },
  ie2: { label: "Second ionisation enthalpy (kJ mol⁻¹)", unit: "kJ mol⁻¹", v: [1235, 1309, 1414, 1592, 1509, 1561, 1644, 1752, 1958, 1734], min: 1000, max: 2000 },
  ie3: { label: "Third ionisation enthalpy (kJ mol⁻¹)", unit: "kJ mol⁻¹", v: [2393, 2657, 2833, 2990, 3260, 2962, 3243, 3402, 3556, 3829], min: 2000, max: 4000 },
} as const;
type TrendKey = keyof typeof TRENDS;
const NOTES: Record<TrendKey, string> = {
  radius: "Radius falls gently from Sc to Ni (added 3d electrons shield poorly), then rises slightly at Cu and Zn.",
  atom: "Highest near the middle (V, Fe–Ni: many unpaired d electrons in metallic bonding); dip at Mn (stable 3d⁵); lowest at Zn (3d¹⁰).",
  ie1: "Rises only slowly across the series; Zn is high because it loses an electron from a full 4s².",
  ie2: "Cr and Cu stand out: removing the second electron breaks the stable 3d⁵ of Cr⁺ or 3d¹⁰ of Cu⁺.",
  ie3: "Mn is high (Mn²⁺ is 3d⁵) while Fe dips (Fe²⁺ → Fe³⁺ reaches 3d⁵).",
};

export function TransitionTrends() {
  const [key, setKey] = useState<TrendKey>("atom");
  const [sel, setSel] = useState(4);
  const t = TRENDS[key];
  const x0 = 70, x1 = 580, y0 = 280, y1 = 30, bw = (x1 - x0) / SYM.length;
  const Y = (v: number) => y0 - ((y0 - y1) * (v - t.min)) / (t.max - t.min);
  return (
    <div className="visual">
      <Choice label="Property" options={[["radius", "Radius"], ["atom", "Atomisation"], ["ie1", "1st IE"], ["ie2", "2nd IE"], ["ie3", "3rd IE"]]} value={key} onChange={setKey} />
      <svg viewBox="0 0 600 330" role="img" aria-label={`${t.label} for the 3d metals: ${SYM.map((s, i) => `${s} ${t.v[i]}`).join(", ")}.`}>
        <line x1={x0} y1={y0} x2={x1} y2={y0} className="sl-axis" />
        {[t.min, t.max].map((v) => <text key={v} x={x0 - 8} y={Y(v) + 9} textAnchor="end" className="sl-tick">{v}</text>)}
        {t.v.map((v, i) => (
          <g key={i} onClick={() => setSel(i)} style={{ cursor: "pointer" }}>
            <rect x={x0 + i * bw + 6} y={Y(v)} width={bw - 12} height={y0 - Y(v)} className={i === sel ? "sl-bar sl-bar-on" : "sl-bar"} />
            <text x={x0 + i * bw + bw / 2} y={y0 + 34} textAnchor="middle" className="sl-tag">{SYM[i]}</text>
          </g>
        ))}
      </svg>
      <div className="v-control">
        <label htmlFor="tt-el">Element: {SYM[sel]}</label>
        <input id="tt-el" type="range" min={0} max={9} step={1} value={sel} onChange={(ev) => setSel(Number(ev.target.value))} />
      </div>
      <p className="v-readout" aria-live="polite">
        {t.label}: <strong>{SYM[sel]} {t.v[sel]} {t.unit}</strong>. {NOTES[key]}
      </p>
    </div>
  );
}

/* ---------- 3d ions: d electrons, unpaired electrons, magnetic moment, colour ---------- */

const IONS: { ion: string; d: number; colour: string; swatch: string }[] = [
  { ion: "Sc³⁺", d: 0, colour: "colourless", swatch: "transparent" },
  { ion: "Ti⁴⁺", d: 0, colour: "colourless", swatch: "transparent" },
  { ion: "Ti³⁺", d: 1, colour: "purple", swatch: "#8e44ad" },
  { ion: "V³⁺", d: 2, colour: "green", swatch: "#2e8b57" },
  { ion: "Cr³⁺", d: 3, colour: "violet", swatch: "#7d3c98" },
  { ion: "Mn³⁺", d: 4, colour: "violet", swatch: "#8e44ad" },
  { ion: "Mn²⁺", d: 5, colour: "pale pink", swatch: "#f5b7c5" },
  { ion: "Fe³⁺", d: 5, colour: "yellow", swatch: "#e1b12c" },
  { ion: "Fe²⁺", d: 6, colour: "pale green", swatch: "#a3d9a5" },
  { ion: "Co²⁺", d: 7, colour: "pink", swatch: "#e57399" },
  { ion: "Ni²⁺", d: 8, colour: "green", swatch: "#27ae60" },
  { ion: "Cu²⁺", d: 9, colour: "blue", swatch: "#2e86de" },
  { ion: "Cu⁺", d: 10, colour: "colourless", swatch: "transparent" },
  { ion: "Zn²⁺", d: 10, colour: "colourless", swatch: "transparent" },
];

export function IonMagnetism() {
  const [i, setI] = useState(6);
  const { ion, d, colour, swatch } = IONS[i];
  const occ = [0, 0, 0, 0, 0];
  for (let k = 0; k < d; k++) occ[k % 5]++; // Hund's rule: singly fill all five, then pair
  const n = occ.filter((x) => x === 1).length;
  const mu = Math.sqrt(n * (n + 2));
  const sup = (k: number) => String(k).split("").map((c) => "⁰¹²³⁴⁵⁶⁷⁸⁹"[Number(c)]).join("");
  return (
    <div className="visual">
      <div className="v-control">
        <label htmlFor="im-ion">Ion: {ion} (3d{sup(d)})</label>
        <input id="im-ion" type="range" min={0} max={IONS.length - 1} step={1} value={i} onChange={(ev) => setI(Number(ev.target.value))} />
      </div>
      <svg viewBox="0 10 445 200" role="img" aria-label={`${ion}: 3d${d}, ${n} unpaired electrons, spin-only moment ${mu.toFixed(2)} BM, ${colour} in water.`}>
        <text x={20} y={74} className="sl-tag">3d</text>
        {occ.map((e, k) => (
          <g key={k}>
            <rect x={80 + k * 72} y={30} width={62} height={62} rx={6} className="cc-box" />
            {e >= 1 && <text x={80 + k * 72 + (e === 2 ? 20 : 31)} y={76} textAnchor="middle" className="cc-arrow">↑</text>}
            {e === 2 && <text x={80 + k * 72 + 42} y={76} textAnchor="middle" className="cc-arrow">↓</text>}
          </g>
        ))}
        <rect x={80} y={120} width={350} height={74} rx={14} fill={swatch === "transparent" ? "none" : swatch} className="sl-tube" />
        <text x={255} y={168} textAnchor="middle" className="sl-tag">{colour} in water</text>
      </svg>
      <p className="v-readout" aria-live="polite">
        <strong>{ion}</strong>: [Ar] 3d{sup(d)}, <strong>{n}</strong> unpaired electron{n === 1 ? "" : "s"}, spin-only μ = √({n} × {n + 2}) = <strong>{mu.toFixed(2)} BM</strong> ({n ? "paramagnetic" : "diamagnetic"}).{" "}
        {d === 0 || d === 10 ? "No d–d transition is possible, so it is colourless." : `A d–d transition absorbs visible light, so it looks ${colour}.`}
      </p>
    </div>
  );
}
