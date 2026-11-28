import { useMemo, useState } from "react";

/** Electricity visuals for Class 12 Physics (Chapters 1–3). Registered in visuals.tsx. */

export function Choice<T extends string>({ label, options, value, onChange }: { label: string; options: [T, string][]; value: T; onChange: (v: T) => void }) {
  return (
    <div className="sf-samples" role="group" aria-label={label}>
      {options.map(([k, text]) => (
        <button key={k} type="button" className={`sf-sample ${k === value ? "is-on" : ""}`} aria-pressed={k === value} onClick={() => onChange(k)}>
          {text}
        </button>
      ))}
    </div>
  );
}

/* ---------- Field lines of two point charges ---------- */

type Charge = { x: number; y: number; q: number };

function traceLines(charges: Charge[], W: number, H: number): string[] {
  const field = (x: number, y: number) => {
    let ex = 0, ey = 0;
    for (const c of charges) {
      const dx = x - c.x, dy = y - c.y, r2 = dx * dx + dy * dy, r = Math.sqrt(r2);
      ex += (c.q * dx) / (r2 * r);
      ey += (c.q * dy) / (r2 * r);
    }
    return [ex, ey];
  };
  const lines: string[] = [];
  // Trace outwards from positive charges and backwards (against E) from negative ones; stop at any other charge.
  for (const s of charges) {
    const dir = s.q > 0 ? 1 : -1;
    const n = Math.round(8 * Math.abs(s.q));
    for (let k = 0; k < n; k++) {
      const a = (2 * Math.PI * (k + (s.q > 0 ? 0.5 : 0))) / n;
      let x = s.x + 14 * Math.cos(a), y = s.y + 14 * Math.sin(a);
      const pts = [`${x.toFixed(1)},${y.toFixed(1)}`];
      for (let step = 0; step < 900; step++) {
        const [ex, ey] = field(x, y);
        const m = Math.hypot(ex, ey) || 1;
        x += (dir * 3 * ex) / m;
        y += (dir * 3 * ey) / m;
        if (x < -20 || x > W + 20 || y < -20 || y > H + 20) break;
        if (charges.some((c) => c !== s && Math.hypot(x - c.x, y - c.y) < 12)) break;
        if (step % 2 === 0) pts.push(`${x.toFixed(1)},${y.toFixed(1)}`);
      }
      lines.push(pts.join(" "));
    }
  }
  return lines;
}

export function FieldLines() {
  const [q2, setQ2] = useState<"-1" | "+1" | "-2" | "+2">("-1");
  const W = 600, H = 340;
  const charges: Charge[] = useMemo(() => [{ x: 220, y: 170, q: 1 }, { x: 380, y: 170, q: Number(q2) }], [q2]);
  const lines = useMemo(() => traceLines(charges, W, H), [charges]);
  const label: Record<string, string> = {
    "-1": "Equal and opposite charges (a dipole): lines run from + to −.",
    "+1": "Two equal positive charges: lines repel and there is a neutral point midway where E = 0.",
    "-2": "+q and −2q: every line from +q ends on −2q, and more lines arrive at −2q from far away.",
    "+2": "+q and +2q: the neutral point is closer to the smaller charge.",
  };
  return (
    <div className="visual">
      <Choice label="Second charge" options={[["-1", "−q"], ["+1", "+q"], ["-2", "−2q"], ["+2", "+2q"]]} value={q2} onChange={setQ2} />
      <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-label={`Electric field lines of a charge +q and a charge ${q2.replace("-", "−")}q. ${label[q2]}`}>
        {lines.map((p, i) => <polyline key={i} points={p} className="el-line" />)}
        {charges.map((c, i) => (
          <g key={i}>
            <circle cx={c.x} cy={c.y} r={14 + 3 * Math.abs(c.q)} className={c.q > 0 ? "el-pos" : "el-neg"} />
            <text x={c.x} y={c.y + 10} textAnchor="middle" className="el-sign">{c.q > 0 ? "+" : "−"}</text>
          </g>
        ))}
      </svg>
      <p className="v-readout" aria-live="polite">{label[q2]} Lines never cross, start on positive and end on negative charges, and are closer together where the field is stronger.</p>
    </div>
  );
}

/* ---------- Parallel plate capacitor ---------- */

const DIELECTRICS: Record<string, [string, number]> = { air: ["Air", 1], paper: ["Paper", 3.5], glass: ["Glass", 6], water: ["Water", 80] };

export function Capacitor() {
  const [areaCm2, setArea] = useState(100); // cm²
  const [dmm, setD] = useState(2); // mm
  const [diel, setDiel] = useState<"air" | "paper" | "glass" | "water">("air");
  const [V, setV] = useState(100); // volts
  const eps0 = 8.854e-12;
  const K = DIELECTRICS[diel][1];
  const A = areaCm2 * 1e-4, d = dmm * 1e-3;
  const C = (K * eps0 * A) / d;
  const Q = C * V;
  const U = 0.5 * C * V * V;
  const E = V / d;
  const fmt = (x: number, unit: string) => {
    const units: [number, string][] = [[1e-12, "p"], [1e-9, "n"], [1e-6, "μ"], [1e-3, "m"], [1, ""]];
    let [f, p] = units[0];
    for (const [ff, pp] of units) if (Math.abs(x) >= ff) [f, p] = [ff, pp];
    return `${(x / f).toPrecision(3)} ${p}${unit}`;
  };
  const plateH = 60 + areaCm2 * 1.2; // drawing height grows with area
  const gap = 20 + dmm * 30;
  const cx = 300, top = 160 - plateH / 2;
  return (
    <div className="visual">
      <Choice label="Material between the plates" options={[["air", "Air"], ["paper", "Paper"], ["glass", "Glass"], ["water", "Water"]]} value={diel} onChange={setDiel} />
      <svg viewBox="0 0 600 320" role="img" aria-label={`Parallel plate capacitor: area ${areaCm2} square centimetres, gap ${dmm} millimetres, filled with ${DIELECTRICS[diel][0].toLowerCase()}. Capacitance ${fmt(C, "F")}.`}>
        {K > 1 && <rect x={cx - gap / 2} y={top} width={gap} height={plateH} className="cp-diel" />}
        <rect x={cx - gap / 2 - 10} y={top} width={10} height={plateH} className="cp-plate-pos" />
        <rect x={cx + gap / 2} y={top} width={10} height={plateH} className="cp-plate-neg" />
        {Array.from({ length: 5 }, (_, i) => {
          const y = top + ((i + 0.5) * plateH) / 5;
          return <line key={i} x1={cx - gap / 2 + 2} y1={y} x2={cx + gap / 2 - 4} y2={y} className="cp-field" />;
        })}
        <text x={cx - gap / 2 - 24} y={top - 10} className="v-label cp-text" textAnchor="middle">+Q</text>
        <text x={cx + gap / 2 + 24} y={top - 10} className="v-label cp-text" textAnchor="middle">−Q</text>
      </svg>
      <div className="v-control">
        <label htmlFor="cp-a">Plate area: {areaCm2} cm²</label>
        <input id="cp-a" type="range" min={20} max={200} step={10} value={areaCm2} onChange={(e) => setArea(Number(e.target.value))} />
        <label htmlFor="cp-d">Plate separation: {dmm} mm</label>
        <input id="cp-d" type="range" min={1} max={6} step={0.5} value={dmm} onChange={(e) => setD(Number(e.target.value))} />
        <label htmlFor="cp-v">Battery voltage: {V} V</label>
        <input id="cp-v" type="range" min={10} max={200} step={10} value={V} onChange={(e) => setV(Number(e.target.value))} />
      </div>
      <p className="v-readout" aria-live="polite">
        C = Kε₀A/d = <strong>{fmt(C, "F")}</strong> · Q = CV = <strong>{fmt(Q, "C")}</strong> · energy ½CV² = <strong>{fmt(U, "J")}</strong> · field between the plates V/d = <strong>{(E / 1000).toFixed(0)} kV/m</strong>
        {K > 1 ? ` (dielectric constant K = ${K})` : ""}.
      </p>
    </div>
  );
}

/** Wheatstone bridge: P (A–B), Q (B–C), R (A–D), S (D–C); galvanometer B–D; 6 V cell across A–C. */
export function Wheatstone() {
  const [P, setP] = useState(100);
  const [Qr, setQ] = useState(100);
  const [R, setR] = useState(50);
  const [S, setS] = useState(80);
  const E = 6, G = 50;
  // Node equations for VB and VD (A at E, C at 0).
  const a11 = 1 / P + 1 / Qr + 1 / G, a12 = -1 / G, b1 = E / P;
  const a21 = -1 / G, a22 = 1 / R + 1 / S + 1 / G, b2 = E / R;
  const det = a11 * a22 - a12 * a21;
  const VB = (b1 * a22 - a12 * b2) / det;
  const VD = (a11 * b2 - a21 * b1) / det;
  const Ig = (VB - VD) / G; // amperes, B → D when positive
  const mA = Ig * 1000;
  const balanced = Math.abs(mA) < 0.005;
  const pts = { A: [300, 40], B: [500, 160], C: [300, 280], D: [100, 160] } as const;
  const mid = (u: readonly number[], v: readonly number[]) => [(u[0] + v[0]) / 2, (u[1] + v[1]) / 2];
  const arms: [keyof typeof pts, keyof typeof pts, string, number][] = [["A", "B", "P", P], ["B", "C", "Q", Qr], ["A", "D", "R", R], ["D", "C", "S", S]];
  const needle = Math.max(-1, Math.min(1, mA / 5)) * 60; // degrees
  const slider = (id: string, name: string, v: number, set: (n: number) => void) => (
    <>
      <label htmlFor={id}>{name} = {v} Ω</label>
      <input id={id} type="range" min={10} max={200} step={10} value={v} onChange={(e) => set(Number(e.target.value))} />
    </>
  );
  return (
    <div className="visual">
      <svg viewBox="66 14 468 300" role="img" aria-label={`Wheatstone bridge with P ${P}, Q ${Qr}, R ${R}, S ${S} ohms. Galvanometer current ${Math.abs(mA).toFixed(2)} milliamperes${balanced ? ": balanced" : ""}.`}>
        {arms.map(([u, v, name, val]) => {
          const [mx, my] = mid(pts[u], pts[v]);
          return (
            <g key={name}>
              <line x1={pts[u][0]} y1={pts[u][1]} x2={pts[v][0]} y2={pts[v][1]} className="wb-wire" />
              <rect x={mx - 46} y={my - 34} width={92} height={68} rx={8} className="wb-res" />
              <text x={mx} y={my - 6} textAnchor="middle" className="wb-text">{name}</text>
              <text x={mx} y={my + 24} textAnchor="middle" className="wb-val">{val} Ω</text>
            </g>
          );
        })}
        <line x1={100} y1={160} x2={250} y2={160} className="wb-wire" />
        <line x1={350} y1={160} x2={500} y2={160} className="wb-wire" />
        <circle cx={300} cy={160} r={48} className={balanced ? "wb-g wb-g-ok" : "wb-g"} />
        <line x1={300} y1={185} x2={300 + 36 * Math.sin((needle * Math.PI) / 180)} y2={185 - 36 * Math.cos((needle * Math.PI) / 180)} className="wb-needle" />
        <text x={300} y={150} textAnchor="middle" className="wb-text">G</text>
        {Object.entries(pts).map(([n, [x, y]]) => (
          <g key={n}>
            <circle cx={x} cy={y} r={7} className="wb-node" />
            <text x={x + (n === "B" ? 22 : n === "D" ? -22 : 24)} y={y + (n === "A" ? -6 : n === "C" ? 24 : 9)} textAnchor="middle" className="wb-text">{n}</text>
          </g>
        ))}
      </svg>
      <div className="v-control">
        {slider("wb-p", "P", P, setP)}
        {slider("wb-q", "Q", Qr, setQ)}
        {slider("wb-r", "R", R, setR)}
        {slider("wb-s", "S", S, setS)}
      </div>
      <p className="v-readout" aria-live="polite">
        Cell 6 V across A and C; galvanometer 50 Ω between B and D. P/Q = <strong>{(P / Qr).toFixed(2)}</strong>, R/S = <strong>{(R / S).toFixed(2)}</strong>.{" "}
        {balanced ? (
          <strong>Balanced: no current through G, so P/Q = R/S.</strong>
        ) : (
          <>Current through G: <strong>{Math.abs(mA).toFixed(2)} mA</strong> from {mA > 0 ? "B to D" : "D to B"}.</>
        )}
      </p>
    </div>
  );
}
