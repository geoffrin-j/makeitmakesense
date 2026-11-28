import { useState } from "react";
import { Choice } from "./visuals-electric";

/** Magnetism, induction and AC visuals for Class 12 Physics (Chapters 4–7). Registered in visuals.tsx. */

const u = 1.6605e-27, e = 1.602e-19;

function Markers() {
  return (
    <defs>
      {([["mg-arrow", "mg-head"], ["mg-arrow-f", "mg-head-f"], ["mg-arrow-b", "mg-head-b"], ["mg-arrow-i", "mg-head-i"]] as const).map(([id, cls]) => (
        <marker key={id} id={id} viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse">
          <path d="M0,0 L10,5 L0,10 z" className={cls} />
        </marker>
      ))}
    </defs>
  );
}

/* ---------- Chapter 4: a charge moving at right angles to a uniform field ---------- */

export function ChargeInField() {
  const [kind, setKind] = useState<"proton" | "alpha">("proton");
  const [v6, setV] = useState(3); // × 10⁶ m/s
  const [B, setB] = useState(0.2); // tesla
  const m = kind === "proton" ? 1.0073 * u : 4.0015 * u;
  const q = kind === "proton" ? e : 2 * e;
  const v = v6 * 1e6;
  const r = (m * v) / (q * B); // metres
  const T = (2 * Math.PI * m) / (q * B);
  const pxPerM = 140 / 0.42; // largest radius on the sliders (alpha, 4 × 10⁶ m/s, 0.2 T) ≈ 0.42 m
  const R = Math.max(6, r * pxPerM);
  const cx = 300; // the particle sits at the bottom of the circle
  const py = Math.min(320, 175 + R), ccy = py - R;
  const marks = [];
  for (let x = 40; x < 600; x += 70) for (let y = 30; y < 340; y += 70) marks.push([x, y]);
  return (
    <div className="visual">
      <Choice label="Particle" options={[["proton", "Proton"], ["alpha", "Alpha particle"]]} value={kind} onChange={setKind} />
      <svg viewBox="0 0 600 350" role="img" aria-label={`A ${kind === "proton" ? "proton" : "alpha particle"} moving at ${v6} million metres per second in a field of ${B} tesla into the page circles anticlockwise with radius ${(r * 100).toFixed(1)} centimetres.`}>
        {marks.map(([x, y]) => (
          <text key={`${x}-${y}`} x={x} y={y + 9} textAnchor="middle" className="mg-cross">×</text>
        ))}
        <circle cx={cx} cy={ccy} r={R} className="mg-path" />
        <line x1={cx} y1={py} x2={cx + 80} y2={py} className="mg-v" markerEnd="url(#mg-arrow)" />
        <line x1={cx} y1={py} x2={cx} y2={py - Math.min(70, R * 0.8)} className="mg-f" markerEnd="url(#mg-arrow-f)" />
        <circle cx={cx} cy={py} r={11} className="mg-particle" />
        <text x={cx + 90} y={py + 9} className="mg-label">v</text>
        <text x={cx + 14} y={py - 30} className="mg-label mg-label-f">F</text>
        <Markers />
      </svg>
      <div className="v-control">
        <label htmlFor="mg-v">Speed: {v6} × 10⁶ m/s</label>
        <input id="mg-v" type="range" min={1} max={4} step={0.5} value={v6} onChange={(ev) => setV(Number(ev.target.value))} />
        <label htmlFor="mg-b">Field B (into the page): {B.toFixed(2)} T</label>
        <input id="mg-b" type="range" min={0.2} max={0.8} step={0.05} value={B} onChange={(ev) => setB(Number(ev.target.value))} />
      </div>
      <p className="v-readout" aria-live="polite">
        Radius r = mv/qB = <strong>{(r * 100).toFixed(1)} cm</strong> · period T = 2πm/qB = <strong>{(T * 1e9).toFixed(0)} ns</strong> (doesn't depend on the speed) · frequency = <strong>{(1 / T / 1e6).toFixed(2)} MHz</strong>. The force qv × B always points to the centre; a negative charge would circle the other way.
      </p>
    </div>
  );
}

/* ---------- Chapter 5: a magnetic dipole (bar magnet) in a uniform field ---------- */

export function MagneticDipole() {
  const [deg, setDeg] = useState(60);
  const [mval, setM] = useState(2); // A m²
  const [B, setB] = useState(0.2); // T
  const th = (deg * Math.PI) / 180;
  const torque = mval * B * Math.sin(th);
  const U = -mval * B * Math.cos(th);
  const cx = 300, cy = 170, L = 120;
  const dx = L * Math.cos(th), dy = -L * Math.sin(th);
  return (
    <div className="visual">
      <svg viewBox="0 0 600 340" role="img" aria-label={`A bar magnet at ${deg} degrees to a uniform field of ${B} tesla. Torque ${torque.toFixed(2)} newton metres, potential energy ${U.toFixed(2)} joules.`}>
        {[50, 120, 190, 260, 300].map((y) => (
          <line key={y} x1={20} y1={y} x2={580} y2={y} className="mg-bline" markerEnd="url(#mg-arrow-b)" />
        ))}
        <text x={560} y={34} textAnchor="end" className="mg-label">B</text>
        <g transform={`rotate(${-deg} ${cx} ${cy})`}>
          <rect x={cx - L} y={cy - 22} width={L} height={44} className="mg-south" />
          <rect x={cx} y={cy - 22} width={L} height={44} className="mg-north" />
        </g>
        <text x={cx + (dx / 2)} y={cy + (dy / 2) + 10} textAnchor="middle" className="mg-pole">N</text>
        <text x={cx - (dx / 2)} y={cy - (dy / 2) + 10} textAnchor="middle" className="mg-pole">S</text>
        <line x1={cx} y1={cy} x2={cx + dx * 1.3} y2={cy + dy * 1.3} className="mg-m" markerEnd="url(#mg-arrow)" />
        <text x={cx + dx * 1.3 + 10} y={cy + dy * 1.3} className="mg-label">m</text>
        <Markers />
      </svg>
      <div className="v-control">
        <label htmlFor="md-t">Angle between m and B: {deg}°</label>
        <input id="md-t" type="range" min={0} max={180} step={5} value={deg} onChange={(ev) => setDeg(Number(ev.target.value))} />
        <label htmlFor="md-m">Magnetic moment m: {mval} A m²</label>
        <input id="md-m" type="range" min={0.5} max={5} step={0.5} value={mval} onChange={(ev) => setM(Number(ev.target.value))} />
        <label htmlFor="md-b">Field B: {B.toFixed(2)} T</label>
        <input id="md-b" type="range" min={0.05} max={0.5} step={0.05} value={B} onChange={(ev) => setB(Number(ev.target.value))} />
      </div>
      <p className="v-readout" aria-live="polite">
        Torque τ = mB sin θ = <strong>{torque.toFixed(2)} N m</strong> · potential energy U = −mB cos θ = <strong>{(Math.abs(U) < 0.005 ? 0 : U).toFixed(2).replace("-", "−")} J</strong>.{" "}
        {deg === 0 ? "Lined up with the field: stable equilibrium, lowest energy." : deg === 180 ? "Opposite to the field: unstable equilibrium, highest energy." : deg === 90 ? "At 90°: the torque is largest." : "The torque turns the magnet towards the field."}
      </p>
    </div>
  );
}

/* ---------- Chapter 6: a rod sliding on rails (motional emf) ---------- */

export function SlidingRod() {
  const [B, setB] = useState(0.5); // T, into the page
  const [v, setV] = useState(2); // m/s
  const l = 0.5, R = 2;
  const emf = B * l * v;
  const I = emf / R;
  const F = B * I * l;
  const P = F * v;
  const x = 200 + v * 50;
  return (
    <div className="visual">
      <svg viewBox="0 0 600 330" role="img" aria-label={`A rod of length 0.5 metres slides at ${v} metres per second on rails in a field of ${B} tesla. Induced emf ${emf.toFixed(2)} volts, current ${I.toFixed(2)} amperes.`}>
        {[130, 200, 270, 340, 410, 480, 550].map((cx) => [100, 165, 230].map((cy) => (
          <text key={`${cx}-${cy}`} x={cx} y={cy + 9} textAnchor="middle" className="mg-cross">×</text>
        )))}
        <line x1={40} y1={60} x2={570} y2={60} className="mg-rail" />
        <line x1={40} y1={270} x2={570} y2={270} className="mg-rail" />
        <rect x={30} y={130} width={24} height={70} className="mg-res" />
        <line x1={42} y1={60} x2={42} y2={130} className="mg-rail" />
        <line x1={42} y1={200} x2={42} y2={270} className="mg-rail" />
        <text x={70} y={175} className="mg-label">R</text>
        <line x1={x} y1={50} x2={x} y2={280} className="mg-rod" />
        <line x1={x + 12} y1={300} x2={x + 92} y2={300} className="mg-v" markerEnd="url(#mg-arrow)" />
        <text x={x + 100} y={308} className="mg-label">v</text>
        <line x1={x - 12} y1={30} x2={x - 92} y2={30} className="mg-f" markerEnd="url(#mg-arrow-f)" />
        <text x={x - 132} y={38} className="mg-label mg-label-f">F</text>
        <line x1={x + 22} y1={240} x2={x + 22} y2={90} className="mg-i" markerEnd="url(#mg-arrow-i)" />
        <text x={x + 32} y={165} className="mg-label mg-label-i">I</text>
        <Markers />
      </svg>
      <div className="v-control">
        <label htmlFor="sr-b">Field B (into the page): {B.toFixed(1)} T</label>
        <input id="sr-b" type="range" min={0.1} max={1} step={0.1} value={B} onChange={(ev) => setB(Number(ev.target.value))} />
        <label htmlFor="sr-v">Speed of the rod: {v} m/s</label>
        <input id="sr-v" type="range" min={0.5} max={5} step={0.5} value={v} onChange={(ev) => setV(Number(ev.target.value))} />
      </div>
      <p className="v-readout" aria-live="polite">
        Rod 0.5 m long, circuit resistance 2 Ω. Induced emf Blv = <strong>{emf.toFixed(2)} V</strong> · current = <strong>{I.toFixed(2)} A</strong>, up the rod (anticlockwise round the loop) · magnetic force on the rod BIl = <strong>{(F * 1000).toFixed(0)} mN</strong>, opposing the motion (Lenz's law) · power you must supply Fv = <strong>{P.toFixed(3)} W</strong>, equal to the heat I²R.
      </p>
    </div>
  );
}

/* ---------- Chapter 7: series LCR circuit, current against frequency ---------- */

export function LcrResonance() {
  const [LmH, setL] = useState(50);
  const [CuF, setC] = useState(5);
  const [R, setR] = useState(10);
  const [f, setF] = useState(500);
  const Vrms = 10;
  const L = LmH * 1e-3, C = CuF * 1e-6;
  const f0 = 1 / (2 * Math.PI * Math.sqrt(L * C));
  const Irms = (freq: number) => {
    const w = 2 * Math.PI * freq;
    return Vrms / Math.sqrt(R * R + (w * L - 1 / (w * C)) ** 2);
  };
  const w = 2 * Math.PI * f;
  const XL = w * L, XC = 1 / (w * C);
  const Z = Math.sqrt(R * R + (XL - XC) ** 2);
  const phi = (Math.atan((XL - XC) / R) * 180) / Math.PI;
  const x0 = 70, x1 = 570, y0 = 280, y1 = 30, fmax = 2000, imax = 2; // fixed axis, so a smaller R visibly gives a taller peak
  const X = (fr: number) => x0 + ((x1 - x0) * fr) / fmax;
  const Y = (i: number) => y0 - ((y0 - y1) * Math.min(i, imax)) / imax;
  let d = "";
  for (let k = 0; k <= 400; k++) {
    const fr = 10 + (k * (fmax - 10)) / 400;
    d += `${k ? "L" : "M"}${X(fr).toFixed(1)},${Y(Irms(fr)).toFixed(1)}`;
  }
  return (
    <div className="visual">
      <svg viewBox="0 0 600 340" role="img" aria-label={`Graph of current against frequency for a series LCR circuit: peak at the resonant frequency ${f0.toFixed(0)} hertz. At ${f} hertz the current is ${Irms(f).toFixed(2)} amperes.`}>
        <line x1={x0} y1={y0} x2={x1} y2={y0} className="mg-axis" />
        <line x1={x0} y1={y0} x2={x0} y2={y1} className="mg-axis" />
        {[0, 500, 1000, 1500, 2000].map((fr) => (
          <text key={fr} x={X(fr)} y={y0 + 30} textAnchor="middle" className="mg-tick">{fr}</text>
        ))}
        {[0, imax / 2, imax].map((i) => (
          <text key={i} x={x0 - 12} y={Y(i) + 8} textAnchor="end" className="mg-tick">{i}</text>
        ))}
        <text x={x1} y={y0 + 58} textAnchor="end" className="mg-tick">frequency (Hz)</text>
        <text x={x0 + 8} y={y1 - 6} className="mg-tick">current (A, rms)</text>
        {f0 <= fmax && <line x1={X(f0)} y1={y0} x2={X(f0)} y2={y1} className="mg-f0" />}
        <path d={d} className="mg-curve" />
        <circle cx={X(f)} cy={Y(Irms(f))} r={10} className="mg-dot" />
      </svg>
      <div className="v-control">
        <label htmlFor="lc-l">Inductance L: {LmH} mH</label>
        <input id="lc-l" type="range" min={10} max={100} step={5} value={LmH} onChange={(ev) => setL(Number(ev.target.value))} />
        <label htmlFor="lc-c">Capacitance C: {CuF} μF</label>
        <input id="lc-c" type="range" min={1} max={20} step={1} value={CuF} onChange={(ev) => setC(Number(ev.target.value))} />
        <label htmlFor="lc-r">Resistance R: {R} Ω</label>
        <input id="lc-r" type="range" min={5} max={100} step={5} value={R} onChange={(ev) => setR(Number(ev.target.value))} />
        <label htmlFor="lc-f">Supply frequency: {f} Hz</label>
        <input id="lc-f" type="range" min={50} max={2000} step={10} value={f} onChange={(ev) => setF(Number(ev.target.value))} />
      </div>
      <p className="v-readout" aria-live="polite">
        Supply 10 V rms. Resonant frequency 1/(2π√LC) = <strong>{f0.toFixed(0)} Hz</strong> (dashed line). At {f} Hz: X<sub>L</sub> = <strong>{XL.toFixed(1)} Ω</strong>, X<sub>C</sub> = <strong>{XC.toFixed(1)} Ω</strong>, impedance Z = <strong>{Z.toFixed(1)} Ω</strong>, current = <strong>{Irms(f).toFixed(2)} A</strong>, current {phi > 0.5 ? `lags the voltage by ${phi.toFixed(0)}°` : phi < -0.5 ? `leads the voltage by ${(-phi).toFixed(0)}°` : "in phase with the voltage (resonance)"}. A smaller R gives a taller, sharper peak.
      </p>
    </div>
  );
}
