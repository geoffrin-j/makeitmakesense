import { useState, type ComponentType } from "react";
import { Choice, Ray, Slider, useClock } from "./visuals-waves";

/**
 * IGCSE Physics Unit 4 (Electricity and magnetism) visuals: magnetic and electric fields, circuits, I–V graphs,
 * resistance of a wire, potential dividers, energy cost, induction, the a.c. generator, fields of currents,
 * the motor effect, the d.c. motor, transformers and power transmission.
 */

const rad = (d: number) => (d * Math.PI) / 180;

/** An arrowhead at (x, y) pointing along (dx, dy). */
function Head({ x, y, dx, dy, s = 8, cls = "wv-head" }: { x: number; y: number; dx: number; dy: number; s?: number; cls?: string }) {
  const l = Math.hypot(dx, dy) || 1;
  const ux = dx / l, uy = dy / l;
  return <polygon points={`${x + ux * s},${y + uy * s} ${x - uy * s * 0.6},${y + ux * s * 0.6} ${x + uy * s * 0.6},${y - ux * s * 0.6}`} className={cls} />;
}

/* ---------- 4.1 Magnetic field of a bar magnet, with a plotting compass ---------- */

// Poles as point sources: N at (+a, 0), S at (−a, 0), centred on (cx, cy).
const MCX = 220, MCY = 125, MA = 55;
function bField(x: number, y: number, flip = false): [number, number] {
  let bx = 0, by = 0;
  for (const [px, q] of [[MCX + MA, 1], [MCX - MA, -1]] as const) {
    const dx = x - px, dy = y - MCY;
    const r3 = Math.pow(dx * dx + dy * dy, 1.5) || 1;
    bx += (q * dx) / r3;
    by += (q * dy) / r3;
  }
  return flip ? [-bx, -by] : [bx, by];
}
function traceLine(x: number, y: number, maxSteps = 600): [number, number][] {
  const pts: [number, number][] = [[x, y]];
  for (let k = 0; k < maxSteps; k++) {
    const [bx, by] = bField(x, y);
    const l = Math.hypot(bx, by) || 1;
    x += (bx / l) * 3;
    y += (by / l) * 3;
    pts.push([x, y]);
    if (Math.abs(x - (MCX - MA)) < 6 && Math.abs(y - MCY) < 14) break;
    if (x < -40 || x > 480 || y < -40 || y > 290) break;
  }
  return pts;
}
// Closed loops from the N pole round to the S pole (top half; the bottom half is the mirror image).
const FIELD_LINES = [-82, -98, -115, -135].map((a) => traceLine(MCX + MA + 8 * Math.cos(rad(a)), MCY + 8 * Math.sin(rad(a))));
function MagnetField() {
  const [mode, setMode] = useState<"compass" | "two">("compass");
  const [ang, setAng] = useState(60);
  const [pair, setPair] = useState<"NS" | "NN">("NS");
  if (mode === "two") {
    return (
      <div className="visual">
        <svg viewBox="0 0 440 250" role="img" aria-label={pair === "NS" ? "A north pole facing a south pole: field lines go straight across the gap and the magnets attract." : "Two north poles facing: field lines push away from each other, leaving a neutral point between them, and the magnets repel."}>
          <rect x={20} y={105} width={130} height={40} className="wv-glass" />
          <rect x={290} y={105} width={130} height={40} className="wv-glass" />
          <text x={135} y={133} textAnchor="middle" className="v-label v-label-strong">N</text>
          <text x={35} y={133} textAnchor="middle" className="v-label">S</text>
          <text x={305} y={133} textAnchor="middle" className="v-label v-label-strong">{pair === "NS" ? "S" : "N"}</text>
          <text x={405} y={133} textAnchor="middle" className="v-label">{pair === "NS" ? "N" : "S"}</text>
          {[-15, -5, 5, 15].map((d) =>
            pair === "NS" ? (
              <g key={d}>
                <line x1={150} y1={125 + d} x2={290} y2={125 + d} className="wv-ray" />
                <Head x={225} y={125 + d} dx={1} dy={0} />
              </g>
            ) : (
              <g key={d}>
                <path d={`M150 ${125 + d} Q205 ${125 + d * 1.2} 210 ${125 + d * 8}`} className="wv-ray" />
                <path d={`M290 ${125 + d} Q235 ${125 + d * 1.2} 230 ${125 + d * 8}`} className="wv-ray" />
              </g>
            ),
          )}
          <text x={220} y={230} textAnchor="middle" className="v-label">{pair === "NS" ? "attract" : "repel"}</text>
        </svg>
        <Choice label="View" options={[["compass", "One magnet"], ["two", "Two magnets"]]} value={mode} onChange={setMode} />
        <Choice label="Poles" options={[["NS", "N facing S"], ["NN", "N facing N"]]} value={pair} onChange={setPair} />
        <p className="v-readout" aria-live="polite">
          {pair === "NS" ? "Unlike poles attract: the field lines run straight across from N to S." : "Like poles repel: the field lines push apart, with a neutral point (no field) between the magnets."} Extended: magnetic forces are due to the interaction of the two magnetic fields.
        </p>
      </div>
    );
  }
  const cx = MCX + 125 * Math.cos(rad(ang)), cy = MCY - 85 * Math.sin(rad(ang));
  const [bx, by] = bField(cx, cy);
  const l = Math.hypot(bx, by) || 1;
  const ux = bx / l, uy = by / l;
  return (
    <div className="visual">
      <svg viewBox="0 0 440 250" role="img" aria-label="The magnetic field of a bar magnet: field lines leave the north pole and curve round into the south pole. A plotting compass points along the field line where it is placed.">
        {FIELD_LINES.flatMap((pts, i) => {
          const d = pts.map(([x, y], k) => `${k ? "L" : "M"}${x.toFixed(1)} ${y.toFixed(1)}`).join(" ");
          const mirror = pts.map(([x, y], k) => `${k ? "L" : "M"}${x.toFixed(1)} ${(2 * MCY - y).toFixed(1)}`).join(" ");
          const mid = pts[Math.floor(pts.length / 2)], nxt = pts[Math.floor(pts.length / 2) + 1] ?? mid;
          return [
            <path key={`a${i}`} d={d} className="v-curve wv-thin" />,
            <path key={`b${i}`} d={mirror} className="v-curve wv-thin" />,
            <Head key={`h${i}`} x={mid[0]} y={mid[1]} dx={nxt[0] - mid[0]} dy={nxt[1] - mid[1]} />,
            <Head key={`g${i}`} x={mid[0]} y={2 * MCY - mid[1]} dx={nxt[0] - mid[0]} dy={-(nxt[1] - mid[1])} />,
          ];
        })}
        <line x1={MCX + MA + 10} y1={MCY} x2={440} y2={MCY} className="v-curve wv-thin" />
        <line x1={0} y1={MCY} x2={MCX - MA - 10} y2={MCY} className="v-curve wv-thin" />
        <Head x={400} y={MCY} dx={1} dy={0} />
        <Head x={40} y={MCY} dx={1} dy={0} />
        <rect x={MCX - MA - 10} y={MCY - 16} width={2 * MA + 20} height={32} className="wv-glass" />
        <text x={MCX + MA - 4} y={MCY + 8} textAnchor="middle" className="v-label v-label-strong">N</text>
        <text x={MCX - MA + 4} y={MCY + 8} textAnchor="middle" className="v-label">S</text>
        <circle cx={cx} cy={cy} r={16} className="v-ball-b" />
        <line x1={cx - ux * 12} y1={cy - uy * 12} x2={cx} y2={cy} className="wv-ray" style={{ opacity: 0.5 }} />
        <line x1={cx} y1={cy} x2={cx + ux * 12} y2={cy + uy * 12} className="wv-ray" />
        <Head x={cx + ux * 10} y={cy + uy * 10} dx={ux} dy={uy} s={7} />
      </svg>
      <Choice label="View" options={[["compass", "One magnet"], ["two", "Two magnets"]]} value={mode} onChange={setMode} />
      <Slider label={`Move the compass round the magnet: ${ang}°`} min={0} max={180} step={10} value={ang} onChange={setAng} />
      <p className="v-readout" aria-live="polite">
        Field lines go from the N pole to the S pole. The compass needle's north end points along the field: the direction of the field is the direction of the force on a N pole. Extended: the lines are closest together near the poles, where the field is strongest.
      </p>
    </div>
  );
}

/* ---------- 4.2.1 Electric field patterns (Extended) ---------- */

function ElectricFields() {
  const [kind, setKind] = useState<"plus" | "minus" | "sphere" | "plates">("plus");
  const c = [220, 125];
  const radial = (r0: number, out: boolean) =>
    Array.from({ length: 12 }, (_, k) => {
      const a = (k * Math.PI) / 6;
      const x1 = c[0] + r0 * Math.cos(a), y1 = c[1] + r0 * Math.sin(a), x2 = c[0] + 110 * Math.cos(a), y2 = c[1] + 110 * Math.sin(a);
      const hx = c[0] + 70 * Math.cos(a), hy = c[1] + 70 * Math.sin(a);
      return (
        <g key={k}>
          <line x1={x1} y1={y1} x2={x2} y2={y2} className="wv-ray" />
          <Head x={hx} y={hy} dx={out ? Math.cos(a) : -Math.cos(a)} dy={out ? Math.sin(a) : -Math.sin(a)} />
        </g>
      );
    });
  return (
    <div className="visual">
      <svg viewBox="0 0 440 250" role="img" aria-label={`Electric field pattern: ${kind}. Field lines show the direction of the force on a positive charge.`}>
        {kind === "plates" ? (
          <g>
            <rect x={60} y={40} width={320} height={10} className="wv-glass" />
            <rect x={60} y={200} width={320} height={10} className="wv-glass" />
            <text x={50} y={52} textAnchor="end" className="v-label v-label-strong">+</text>
            <text x={50} y={212} textAnchor="end" className="v-label v-label-strong">−</text>
            {[90, 140, 190, 240, 290, 340].map((x) => (
              <g key={x}>
                <line x1={x} y1={50} x2={x} y2={200} className="wv-ray" />
                <Head x={x} y={130} dx={0} dy={1} />
              </g>
            ))}
          </g>
        ) : (
          <g>
            {radial(kind === "sphere" ? 34 : 12, kind !== "minus")}
            <circle cx={c[0]} cy={c[1]} r={kind === "sphere" ? 34 : 12} className="v-ball-b" />
            <text x={c[0]} y={c[1] + 8} textAnchor="middle" className="v-label v-label-strong">{kind === "minus" ? "−" : "+"}</text>
          </g>
        )}
      </svg>
      <Choice label="Pattern" options={[["plus", "+ charge"], ["minus", "− charge"], ["sphere", "Charged sphere"], ["plates", "Plates"]]} value={kind} onChange={setKind} />
      <p className="v-readout" aria-live="polite">
        {kind === "plates"
          ? "Between oppositely charged parallel plates the field lines are straight, parallel and evenly spaced, from + to −: a uniform field."
          : kind === "sphere"
            ? "Around a charged conducting sphere the field lines are radial, as if all the charge were at the centre, and start at 90° to the surface."
            : kind === "minus"
              ? "Around a negative point charge the lines point inwards: a positive charge would be pulled towards it."
              : "Around a positive point charge the lines point outwards: a positive charge would be pushed away."}{" "}
        Extended: an electric field is a region where a charge feels a force; its direction is the direction of the force on a positive charge.
      </p>
    </div>
  );
}

/* ---------- 4.3.2 Series and parallel circuits ---------- */

function Lamp({ x, y, on, vertical = false }: { x: number; y: number; on: number; vertical?: boolean }) {
  return (
    <g>
      <circle cx={x} cy={y} r={13} className="ec-lamp" style={{ fillOpacity: Math.min(1, on) }} />
      <circle cx={x} cy={y} r={13} className="ec-sym" />
      <line x1={x - 9} y1={y - 9} x2={x + 9} y2={y + 9} className="ec-sym" />
      <line x1={x - 9} y1={y + 9} x2={x + 9} y2={y - 9} className="ec-sym" />
      {vertical && null}
    </g>
  );
}
function Meter({ x, y, t, value }: { x: number; y: number; t: string; value?: string }) {
  return (
    <g>
      <circle cx={x} cy={y} r={13} className="ec-meter" />
      <text x={x} y={y + 6} textAnchor="middle" className="v-label wv-small v-label-strong">{t}</text>
      {value && <text x={x} y={y - 18} textAnchor="middle" className="v-label wv-small">{value}</text>}
    </g>
  );
}
function Cell({ x, y }: { x: number; y: number }) {
  return (
    <g>
      <line x1={x - 4} y1={y - 16} x2={x - 4} y2={y + 16} className="ec-sym" />
      <line x1={x + 4} y1={y - 8} x2={x + 4} y2={y + 8} className="ec-sym ec-thick" />
    </g>
  );
}
const R_LAMP = 6;
function SeriesParallel() {
  const [kind, setKind] = useState<"series" | "parallel">("series");
  const [V, setV] = useState(6);
  const [broken, setBroken] = useState<"no" | "yes">("no");
  const b = broken === "yes";
  let I1 = 0, I2 = 0, It = 0, V1 = 0;
  if (kind === "series") {
    It = b ? 0 : V / (2 * R_LAMP);
    I1 = I2 = It;
    V1 = It * R_LAMP;
  } else {
    I1 = V / R_LAMP;
    I2 = b ? 0 : V / R_LAMP;
    It = I1 + I2;
    V1 = V;
  }
  const bright = (i: number) => (i * i * R_LAMP) / ((12 / R_LAMP) ** 2 * R_LAMP);
  const f = (x: number) => x.toFixed(2).replace(/\.?0+$/, "") || "0";
  return (
    <div className="visual">
      <svg viewBox="0 0 440 250" role="img" aria-label={`${kind} circuit of two identical 6 ohm lamps on ${V} volts${b ? " with one lamp broken" : ""}. Current from the supply ${f(It)} amps.`}>
        <line x1={40} y1={210} x2={400} y2={210} className="ec-wire" />
        <line x1={40} y1={40} x2={40} y2={210} className="ec-wire" />
        <line x1={400} y1={40} x2={400} y2={210} className="ec-wire" />
        <rect x={210} y={196} width={20} height={28} className="ec-gap" />
        <Cell x={220} y={210} />
        <text x={220} y={244} textAnchor="middle" className="v-label wv-small">{V} V</text>
        <rect x={80} y={196} width={30} height={28} className="ec-gap" />
        <Meter x={95} y={210} t="A" value={`${f(It)} A`} />
        {kind === "series" ? (
          <g>
            <line x1={40} y1={40} x2={400} y2={40} className="ec-wire" />
            <rect x={135} y={25} width={30} height={30} className="ec-gap" />
            <rect x={275} y={25} width={30} height={30} className="ec-gap" />
            <Lamp x={150} y={40} on={bright(I1)} />
            <Lamp x={290} y={40} on={bright(I2)} />
            {b && <text x={290} y={80} textAnchor="middle" className="v-label wv-small">broken</text>}
            <text x={150} y={80} textAnchor="middle" className="v-label wv-small">{f(V1)} V</text>
            {!b && <text x={290} y={80} textAnchor="middle" className="v-label wv-small">{f(V1)} V</text>}
          </g>
        ) : (
          <g>
            <line x1={40} y1={40} x2={400} y2={40} className="ec-wire" />
            <line x1={40} y1={120} x2={400} y2={120} className="ec-wire" />
            <rect x={205} y={25} width={30} height={30} className="ec-gap" />
            <rect x={205} y={105} width={30} height={30} className="ec-gap" />
            <Lamp x={220} y={40} on={bright(I1)} />
            <Lamp x={220} y={120} on={bright(I2)} />
            <text x={300} y={32} className="v-label wv-small">{f(I1)} A</text>
            <text x={300} y={112} className="v-label wv-small">{b ? "broken: 0 A" : `${f(I2)} A`}</text>
          </g>
        )}
      </svg>
      <Choice label="Circuit" options={[["series", "Series"], ["parallel", "Parallel"]]} value={kind} onChange={setKind} />
      <Choice label="Second lamp" options={[["no", "Both lamps working"], ["yes", "Second lamp broken"]]} value={broken} onChange={setBroken} />
      <Slider label={`Supply: ${V} V`} min={3} max={12} step={3} value={V} onChange={setV} />
      <p className="v-readout" aria-live="polite">
        {kind === "series"
          ? b
            ? "Series: one broken lamp breaks the only path, so the current stops and both lamps go out."
            : `Series: the same current (${f(It)} A) passes through every component. The ${V} V is shared: ${f(V1)} V across each lamp. Total resistance = 6 + 6 = 12 Ω.`
          : b
            ? "Parallel: the working lamp stays on at full brightness. This is why house lights are wired in parallel."
            : `Parallel: each lamp gets the full ${V} V and its own current (${f(I1)} A). The supply current is larger: ${f(I1)} + ${f(I2)} = ${f(It)} A. Combined resistance = 3 Ω, less than either lamp.`}
      </p>
    </div>
  );
}

/* ---------- 4.2.4 Current–voltage graphs (Extended) ---------- */

type Comp = "resistor" | "lamp" | "diode";
function iOf(c: Comp, v: number): number {
  if (c === "resistor") return v / 10;
  if (c === "lamp") return Math.sign(v) * 0.32 * Math.pow(Math.abs(v) / 6, 0.55);
  return v <= 0.6 ? 0 : Math.min(0.6, (v - 0.6) * 0.35);
}
function IvGraph() {
  const [c, setC] = useState<Comp>("resistor");
  const [v, setV] = useState(3);
  const sx = (x: number) => 220 + x * 30, sy = (y: number) => 125 - y * 160;
  const pts = Array.from({ length: 121 }, (_, k) => -6 + k * 0.1).map((x) => `${sx(x).toFixed(1)},${sy(iOf(c, x)).toFixed(1)}`).join(" ");
  const i = iOf(c, v);
  return (
    <div className="visual">
      <svg viewBox="0 0 440 250" role="img" aria-label={`Current–voltage graph for a ${c}. At ${v} volts the current is ${i.toFixed(2)} amps.`}>
        <line x1={30} y1={125} x2={410} y2={125} className="v-axis" />
        <line x1={220} y1={20} x2={220} y2={235} className="v-axis" />
        <text x={410} y={115} textAnchor="end" className="v-label wv-small">V</text>
        <text x={228} y={32} className="v-label wv-small">I</text>
        <polyline points={pts} className="v-curve" />
        <circle cx={sx(v)} cy={sy(i)} r={6} className="v-ball-a" />
      </svg>
      <Choice label="Component" options={[["resistor", "Resistor"], ["lamp", "Filament lamp"], ["diode", "Diode"]]} value={c} onChange={setC} />
      <Slider label={`Voltage: ${v} V`} min={-6} max={6} step={1} value={v} onChange={setV} />
      <p className="v-readout" aria-live="polite">
        I = {i.toFixed(2)} A{v !== 0 && i !== 0 ? `, so R = V ÷ I = ${(v / i).toFixed(1)} Ω` : ""}.{" "}
        {c === "resistor"
          ? "A straight line through the origin: the current is proportional to the voltage, so the resistance is constant."
          : c === "lamp"
            ? "The curve gets less steep: as the filament heats up its resistance increases."
            : "Current flows only one way (forward, above about 0.6 V). In reverse the resistance is very high, so almost no current flows."}
      </p>
    </div>
  );
}

/* ---------- 4.2.4 Resistance of a wire ---------- */

function WireResistance() {
  const [L, setL] = useState(1);
  const [A, setA] = useState(1);
  const R = 2 * L / A;
  return (
    <div className="visual">
      <svg viewBox="0 0 440 200" role="img" aria-label={`A wire ${L} metres long with a cross-sectional area of ${A} square millimetres has a resistance of ${R.toFixed(1)} ohms.`}>
        <rect x={40} y={90 - A * 6} width={L * 120} height={A * 12} rx={A * 6} className="wv-glass" />
        <text x={40} y={60 - A * 6} className="v-label wv-small">length {L} m, area {A} mm²</text>
        <text x={40} y={170} className="v-label v-label-strong">R = {R.toFixed(1)} Ω</text>
      </svg>
      <Slider label={`Length: ${L} m`} min={0.5} max={3} step={0.5} value={L} onChange={setL} />
      <Slider label={`Cross-sectional area: ${A} mm²`} min={0.5} max={4} step={0.5} value={A} onChange={setA} />
      <p className="v-readout" aria-live="polite">
        A longer wire has more resistance; a thicker wire has less. Extended: R is proportional to the length (double the length, double R) and inversely proportional to the cross-sectional area (double the area, half R).
      </p>
    </div>
  );
}

/* ---------- 4.3.3 Potential divider ---------- */

type Lower = "fixed" | "ldr" | "ntc";
function PotentialDivider() {
  const [kind, setKind] = useState<Lower>("fixed");
  const [k, setK] = useState(5);
  const R1 = 10;
  const R2 = kind === "fixed" ? [1, 2, 5, 10, 15, 20, 30, 40, 50, 60][k] : kind === "ldr" ? 100 * Math.pow(0.01, k / 9) : 30 * Math.pow(1 / 30, k / 9);
  const Vout = (6 * R2) / (R1 + R2);
  const label = kind === "fixed" ? `R₂ = ${R2} kΩ` : kind === "ldr" ? `light level ${k}/9` : `temperature ${10 + k * 10} °C`;
  return (
    <div className="visual">
      <svg viewBox="0 0 440 250" role="img" aria-label={`Potential divider on a 6 volt supply: R1 = 10 kilohms at the top, ${kind} at the bottom with resistance ${R2.toFixed(1)} kilohms. Output voltage across the lower part: ${Vout.toFixed(2)} volts.`}>
        <line x1={150} y1={30} x2={150} y2={220} className="ec-wire" />
        <line x1={60} y1={30} x2={150} y2={30} className="ec-wire" />
        <line x1={60} y1={220} x2={150} y2={220} className="ec-wire" />
        <line x1={60} y1={30} x2={60} y2={220} className="ec-wire" />
        <rect x={45} y={110} width={30} height={30} className="ec-gap" />
        <g transform="rotate(90 60 125)"><Cell x={60} y={125} /></g>
        <text x={30} y={130} textAnchor="end" className="v-label wv-small">6 V</text>
        <rect x={140} y={50} width={20} height={50} className="ec-res" />
        <text x={170} y={82} className="v-label wv-small">R₁ = 10 kΩ</text>
        <rect x={140} y={150} width={20} height={50} className="ec-res" />
        {kind === "ntc" && <polyline points="132,200 168,150 176,150" className="ec-sym" fill="none" />}
        {kind === "ldr" && (
          <g>
            <circle cx={150} cy={175} r={28} className="ec-sym" fill="none" />
            <Ray x1={100} y1={140} x2={124} y2={160} />
          </g>
        )}
        <text x={190} y={180} className="v-label wv-small">{kind === "fixed" ? "R₂" : kind === "ldr" ? "LDR" : "thermistor"}: {R2.toFixed(1)} kΩ</text>
        <line x1={150} y1={125} x2={330} y2={125} className="ec-wire" />
        <line x1={150} y1={220} x2={330} y2={220} className="ec-wire" />
        <circle cx={330} cy={125} r={4} className="v-ball-a" />
        <circle cx={330} cy={220} r={4} className="v-ball-a" />
        <text x={335} y={112} textAnchor="end" className="v-label v-label-strong">V(out) = {Vout.toFixed(2)} V</text>
      </svg>
      <Choice label="Lower resistor" options={[["fixed", "Resistor"], ["ldr", "LDR"], ["ntc", "Thermistor"]]} value={kind} onChange={(x) => { setKind(x); setK(5); }} />
      <Slider label={label} min={0} max={9} step={1} value={k} onChange={setK} />
      <p className="v-readout" aria-live="polite">
        The supply voltage is shared in the ratio of the resistances: the bigger resistor gets the bigger share (V₁ ÷ V₂ = R₁ ÷ R₂).{" "}
        {kind === "ldr" ? "An LDR's resistance falls as light gets brighter, so V(out) falls in bright light." : kind === "ntc" ? "An NTC thermistor's resistance falls as it gets hotter, so V(out) falls as the temperature rises." : "Increase R₂ and its share of the 6 V increases."}
      </p>
    </div>
  );
}

/* ---------- 4.2.5 Cost of electricity ---------- */

const APPLIANCES: [string, string, number][] = [["kettle", "Kettle", 2.0], ["heater", "Heater", 3.0], ["tv", "Television", 0.1], ["lamp", "LED lamp", 0.01]];
function KwhCost() {
  const [a, setA] = useState("kettle");
  const [h, setH] = useState(2);
  const P = APPLIANCES.find((x) => x[0] === a)![2];
  const E = P * h;
  return (
    <div className="visual">
      <svg viewBox="0 0 440 150" role="img" aria-label={`${a} of power ${P} kilowatts used for ${h} hours uses ${E} kilowatt-hours.`}>
        <rect x={20} y={40} width={Math.min(400, E * 40) || 1} height={36} className="v-bar-k" />
        <text x={20} y={30} className="v-label wv-small">energy used: {E.toFixed(2)} kW h</text>
        <text x={20} y={110} className="v-label">{P} kW × {h} h = {E.toFixed(2)} kW h</text>
        <text x={20} y={140} className="v-label v-label-strong">cost at 20 cents per kW h: {(E * 20).toFixed(1)} cents</text>
      </svg>
      <Choice label="Appliance" options={APPLIANCES.map(([k, n, p]) => [k, `${n} ${p} kW`] as [string, string])} value={a} onChange={setA} />
      <Slider label={`Time switched on: ${h} h`} min={0.5} max={10} step={0.5} value={h} onChange={setH} />
      <p className="v-readout" aria-live="polite">
        1 kW h is the energy transferred by a 1 kW appliance in 1 hour (3.6 million joules). Energy in kW h = power in kW × time in hours; cost = kW h × price per kW h.
      </p>
    </div>
  );
}

/* ---------- 4.5.1 Electromagnetic induction ---------- */

function InductionCoil() {
  const t = useClock();
  const [move, setMove] = useState<"in" | "still" | "out">("in");
  const [speed, setSpeed] = useState(2);
  const [turns, setTurns] = useState(6);
  const phase = (t * 0.4 * speed) % 1;
  const x = move === "in" ? 40 + phase * 110 : move === "out" ? 150 - phase * 110 : 110;
  const emf = move === "still" ? 0 : (move === "in" ? 1 : -1) * speed * turns / 6;
  const needle = Math.max(-60, Math.min(60, emf * 18));
  return (
    <div className="visual">
      <svg viewBox="0 0 440 250" role="img" aria-label={`A magnet ${move === "still" ? "held still in" : move === "in" ? "pushed into" : "pulled out of"} a coil of ${turns} turns. The meter reads ${emf.toFixed(1)}.`}>
        <rect x={x} y={105} width={90} height={30} className="wv-glass" />
        <text x={x + 78} y={127} textAnchor="middle" className="v-label v-label-strong">N</text>
        <text x={x + 12} y={127} textAnchor="middle" className="v-label">S</text>
        {Array.from({ length: turns }, (_, k) => (
          <ellipse key={k} cx={200 + k * (120 / turns)} cy={120} rx={8} ry={40} className="ec-sym" fill="none" />
        ))}
        <path d="M200 160 L200 215 L345 215 M320 160 L345 160 L345 215" className="ec-wire" fill="none" />
        <circle cx={380} cy={190} r={34} className="ec-meter" />
        <line x1={380} y1={205} x2={380 + 28 * Math.sin(rad(needle))} y2={205 - 28 * Math.cos(rad(needle))} className="wv-ray" />
        <text x={380} y={244} textAnchor="middle" className="v-label wv-small">meter</text>
      </svg>
      <Choice label="Magnet" options={[["in", "Push in"], ["still", "Hold still"], ["out", "Pull out"]]} value={move} onChange={setMove} />
      <Slider label={`Speed: ${speed}`} min={1} max={4} step={1} value={speed} onChange={setSpeed} />
      <Slider label={`Turns on the coil: ${turns}`} min={3} max={12} step={3} value={turns} onChange={setTurns} />
      <p className="v-readout" aria-live="polite">
        {move === "still"
          ? "No movement, no change in the field through the coil: no e.m.f. is induced."
          : `Moving the magnet changes the field linking the coil, so an e.m.f. is induced and the meter deflects ${move === "in" ? "one way" : "the other way"}. A faster movement, more turns or a stronger magnet give a bigger e.m.f. Extended: the induced current makes a field that opposes the change (the coil's near end becomes ${move === "in" ? "N, repelling the magnet" : "S, attracting the magnet back"}).`}
      </p>
    </div>
  );
}

/* ---------- 4.5.2 The a.c. generator (Extended) ---------- */

function AcGenerator() {
  const [a, setA] = useState(0);
  // Angle a: 0° = coil plane parallel to the field (sides cutting the field fastest: e.m.f. maximum).
  const emf = Math.cos(rad(a));
  const px = (deg: number) => 230 + (deg / 360) * 190;
  const graph = Array.from({ length: 73 }, (_, k) => k * 5).map((d) => `${px(d).toFixed(1)},${(125 - 70 * Math.cos(rad(d))).toFixed(1)}`).join(" ");
  const cx = 110, cy = 125, L = 60;
  return (
    <div className="visual">
      <svg viewBox="0 0 440 250" role="img" aria-label={`A coil rotating between magnetic poles, seen end-on, at ${a} degrees. The e.m.f. is ${emf >= 0 ? "" : "minus "}${Math.abs(emf).toFixed(2)} of its peak.`}>
        <rect x={10} y={70} width={26} height={110} className="wv-glass" />
        <rect x={184} y={70} width={26} height={110} className="wv-glass" />
        <text x={23} y={132} textAnchor="middle" className="v-label v-label-strong">N</text>
        <text x={197} y={132} textAnchor="middle" className="v-label">S</text>
        {[90, 110, 140, 160].map((y) => <line key={y} x1={36} y1={y} x2={184} y2={y} className="v-guide" />)}
        <line x1={cx - L * Math.cos(rad(a))} y1={cy - L * Math.sin(rad(a))} x2={cx + L * Math.cos(rad(a))} y2={cy + L * Math.sin(rad(a))} className="ec-coil" />
        <circle cx={cx - L * Math.cos(rad(a))} cy={cy - L * Math.sin(rad(a))} r={6} className="v-ball-a" />
        <circle cx={cx + L * Math.cos(rad(a))} cy={cy + L * Math.sin(rad(a))} r={6} className="v-ball-b" />
        <line x1={230} y1={125} x2={425} y2={125} className="v-axis" />
        <line x1={230} y1={40} x2={230} y2={210} className="v-axis" />
        <text x={236} y={40} className="v-label wv-small">e.m.f.</text>
        <text x={425} y={145} textAnchor="end" className="v-label wv-small">angle</text>
        <polyline points={graph} className="v-curve wv-thin" />
        <circle cx={px(a)} cy={125 - 70 * emf} r={6} className="v-ball-a" />
      </svg>
      <Slider label={`Angle the coil has turned: ${a}°`} min={0} max={360} step={15} value={a} onChange={setA} />
      <p className="v-readout" aria-live="polite">
        {Math.abs(emf) > 0.97
          ? "The coil's plane is parallel to the field: its sides cut the field lines fastest, so the e.m.f. is at a peak (or trough)."
          : Math.abs(emf) < 0.03
            ? "The coil's plane is at 90° to the field: its sides move along the field lines, cutting none, so the e.m.f. is zero."
            : "Between: the e.m.f. is part of its peak value."}{" "}
        Extended: each half turn the e.m.f. reverses, giving alternating current. Slip rings and brushes connect the turning coil to the outside circuit.
      </p>
    </div>
  );
}

/* ---------- 4.5.3 Magnetic field of a current ---------- */

function CurrentField() {
  const [kind, setKind] = useState<"out" | "in" | "solenoid">("out");
  const [I, setI] = useState(2);
  const [rev, setRev] = useState<"a" | "b">("a");
  if (kind === "solenoid") {
    const right = rev === "a";
    return (
      <div className="visual">
        <svg viewBox="0 0 440 250" role="img" aria-label={`A solenoid. Inside, the field lines are straight and parallel; outside they loop round like a bar magnet's. The ${right ? "right" : "left"} end is the north pole.`}>
          {[100, 115, 135, 150].map((y) => (
            <g key={y}>
              <line x1={90} y1={y} x2={350} y2={y} className="wv-ray" />
              <Head x={225} y={y} dx={right ? 1 : -1} dy={0} />
            </g>
          ))}
          {[1, 2].map((k) => (
            <g key={k}>
              <path d={`M350 ${100 - k * 4} C ${400 + k * 15} ${70 - k * 25}, ${40 - k * 15} ${70 - k * 25}, 90 ${100 - k * 4}`} className="wv-ray" fill="none" />
              <path d={`M350 ${150 + k * 4} C ${400 + k * 15} ${180 + k * 25}, ${40 - k * 15} ${180 + k * 25}, 90 ${150 + k * 4}`} className="wv-ray" fill="none" />
            </g>
          ))}
          {Array.from({ length: 10 }, (_, k) => (
            <ellipse key={k} cx={110 + k * 24} cy={125} rx={7} ry={38} className="ec-sym" fill="none" />
          ))}
          <text x={right ? 380 : 60} y={132} textAnchor="middle" className="v-label v-label-strong">N</text>
          <text x={right ? 60 : 380} y={132} textAnchor="middle" className="v-label">S</text>
        </svg>
        <Choice label="Conductor" options={[["out", "Wire: current out"], ["in", "Wire: current in"], ["solenoid", "Solenoid"]]} value={kind} onChange={setKind} />
        <Choice label="Current" options={[["a", "Current one way"], ["b", "Current reversed"]]} value={rev} onChange={setRev} />
        <p className="v-readout" aria-live="polite">
          A solenoid's field is like a bar magnet's: strong and uniform inside (lines close together and parallel), weaker outside. Reversing the current swaps the N and S poles. Extended: a bigger current (or more turns) makes a stronger field.
        </p>
      </div>
    );
  }
  const out = kind === "out";
  const radii = Array.from({ length: 5 }, (_, k) => 18 + (k * (k + 1) * 8) / Math.sqrt(I));
  return (
    <div className="visual">
      <svg viewBox="0 0 440 250" role="img" aria-label={`A straight wire carrying current ${out ? "out of" : "into"} the page. The field lines are circles round the wire, ${out ? "anticlockwise" : "clockwise"}, getting further apart further from the wire.`}>
        {radii.filter((r) => r < 120).map((r, k) => (
          <g key={k}>
            <circle cx={220} cy={125} r={r} className="wv-ray" fill="none" />
            <Head x={220 + r} y={125} dx={0} dy={out ? -1 : 1} />
            <Head x={220 - r} y={125} dx={0} dy={out ? 1 : -1} />
          </g>
        ))}
        <circle cx={220} cy={125} r={9} className="v-ball-b" />
        {out ? <circle cx={220} cy={125} r={3} className="v-ball-a" /> : <g><line x1={214} y1={119} x2={226} y2={131} className="ec-sym" /><line x1={214} y1={131} x2={226} y2={119} className="ec-sym" /></g>}
      </svg>
      <Choice label="Conductor" options={[["out", "Wire: current out"], ["in", "Wire: current in"], ["solenoid", "Solenoid"]]} value={kind} onChange={setKind} />
      <Slider label={`Current: ${I} A`} min={1} max={4} step={1} value={I} onChange={setI} />
      <p className="v-readout" aria-live="polite">
        The field lines are circles centred on the wire. Current {out ? "out of the page (•): anticlockwise" : "into the page (×): clockwise"} (right-hand grip rule). Reversing the current reverses the field. Extended: the field is strongest close to the wire, and a bigger current gives a stronger field (lines closer together).
      </p>
    </div>
  );
}

/* ---------- 4.5.4 Force on a current-carrying conductor ---------- */

function MotorForce() {
  const [cur, setCur] = useState<"out" | "in">("out");
  const [field, setField] = useState<"right" | "left">("right");
  // Field from N to S. F = I × B; current out of page (+z), B to the right (+x) → force up the screen.
  const up = (cur === "out") === (field === "right");
  return (
    <div className="visual">
      <svg viewBox="0 0 440 250" role="img" aria-label={`A wire carrying current ${cur === "out" ? "out of" : "into"} the page between magnetic poles with the field to the ${field}. The force on the wire is ${up ? "upwards" : "downwards"}.`}>
        <rect x={20} y={70} width={50} height={110} className="wv-glass" />
        <rect x={370} y={70} width={50} height={110} className="wv-glass" />
        <text x={45} y={132} textAnchor="middle" className="v-label v-label-strong">{field === "right" ? "N" : "S"}</text>
        <text x={395} y={132} textAnchor="middle" className="v-label v-label-strong">{field === "right" ? "S" : "N"}</text>
        {[90, 110, 140, 160].map((y) => (
          <g key={y}>
            <line x1={70} y1={y} x2={370} y2={y} className="v-guide" />
            <Head x={field === "right" ? 330 : 110} y={y} dx={field === "right" ? 1 : -1} dy={0} cls="ec-head-soft" />
          </g>
        ))}
        <circle cx={220} cy={125} r={14} className="v-ball-b" />
        {cur === "out" ? <circle cx={220} cy={125} r={4} className="v-ball-a" /> : <g><line x1={211} y1={116} x2={229} y2={134} className="ec-sym" /><line x1={211} y1={134} x2={229} y2={116} className="ec-sym" /></g>}
        <Ray x1={220} y1={up ? 105 : 145} x2={220} y2={up ? 25 : 225} at={0.9} cls="wv-dir" />
        <text x={232} y={up ? 40 : 220} className="v-label v-label-strong">force</text>
      </svg>
      <Choice label="Current" options={[["out", "Current out (•)"], ["in", "Current in (×)"]]} value={cur} onChange={setCur} />
      <Choice label="Field" options={[["right", "Field to the right"], ["left", "Field to the left"]]} value={field} onChange={setField} />
      <p className="v-readout" aria-live="polite">
        A current-carrying wire in a magnetic field feels a force at right angles to both the current and the field. Reversing the current or the field reverses the force; reversing both leaves it the same. Extended: Fleming's left-hand rule: First finger = Field, seCond finger = Current, thuMb = Motion (force).
      </p>
    </div>
  );
}

/* ---------- 4.5.5 The d.c. motor ---------- */

function DcMotor() {
  const t = useClock();
  const [I, setI] = useState(2);
  const [turns, setTurns] = useState(2);
  const [mag, setMag] = useState(2);
  const torque = I * turns * mag;
  const ang = (t * torque * 30) % 360;
  const w = 70 * Math.cos(rad(ang));
  return (
    <div className="visual">
      <svg viewBox="0 0 440 250" role="img" aria-label={`A d.c. motor: a coil turning between magnets. Turning effect ${torque}.`}>
        <rect x={20} y={60} width={50} height={120} className="wv-glass" />
        <rect x={370} y={60} width={50} height={120} className="wv-glass" />
        <text x={45} y={128} textAnchor="middle" className="v-label v-label-strong">N</text>
        <text x={395} y={128} textAnchor="middle" className="v-label">S</text>
        <polygon points={`${220 - w},70 ${220 + w},70 ${220 + w},170 ${220 - w},170`} className="ec-coil-face" />
        <line x1={220} y1={170} x2={220} y2={200} className="ec-wire" />
        <path d="M205 200 A15 15 0 0 1 218 186 M222 186 A15 15 0 0 1 235 200" className="ec-sym" fill="none" />
        <rect x={180} y={196} width={14} height={12} className="ec-res" />
        <rect x={246} y={196} width={14} height={12} className="ec-res" />
        <text x={220} y={240} textAnchor="middle" className="v-label wv-small">split-ring commutator and brushes</text>
      </svg>
      <Slider label={`Current: ${I}`} min={1} max={3} step={1} value={I} onChange={setI} />
      <Slider label={`Turns on the coil: ${turns}`} min={1} max={3} step={1} value={turns} onChange={setTurns} />
      <Slider label={`Strength of the magnets: ${mag}`} min={1} max={3} step={1} value={mag} onChange={setMag} />
      <p className="v-readout" aria-live="polite">
        The turning effect on the coil increases with more turns, a bigger current or a stronger magnetic field (now {torque}). Extended: every half turn the split-ring commutator reverses the current in the coil, so the forces keep turning it the same way; the brushes connect the spinning coil to the supply.
      </p>
    </div>
  );
}

/* ---------- 4.5.6 Transformer and power transmission ---------- */

function Transformer() {
  const [Np, setNp] = useState(400);
  const [Ns, setNs] = useState(100);
  const Vp = 240;
  const Vs = (Vp * Ns) / Np;
  return (
    <div className="visual">
      <svg viewBox="0 0 440 230" role="img" aria-label={`A transformer with ${Np} primary turns and ${Ns} secondary turns. 240 volts in gives ${Vs.toFixed(0)} volts out.`}>
        <rect x={120} y={30} width={200} height={170} className="wv-glass" />
        <rect x={160} y={70} width={120} height={90} className="ec-hole" />
        {Array.from({ length: Np / 50 }, (_, k, n = Np / 50) => <ellipse key={k} cx={140} cy={115 + (k - (n - 1) / 2) * Math.min(12, 150 / n)} rx={28} ry={5} className="ec-sym" fill="none" />)}
        {Array.from({ length: Ns / 50 }, (_, k, n = Ns / 50) => <ellipse key={k} cx={300} cy={115 + (k - (n - 1) / 2) * Math.min(12, 150 / n)} rx={28} ry={5} className="ec-sym" fill="none" />)}
        <text x={60} y={110} textAnchor="middle" className="v-label wv-small">primary</text>
        <text x={60} y={134} textAnchor="middle" className="v-label v-label-strong">240 V</text>
        <text x={385} y={110} textAnchor="middle" className="v-label wv-small">secondary</text>
        <text x={385} y={134} textAnchor="middle" className="v-label v-label-strong">{Vs.toFixed(0)} V</text>
        <text x={220} y={222} textAnchor="middle" className="v-label wv-small">soft-iron core</text>
      </svg>
      <Slider label={`Primary turns Nₚ: ${Np}`} min={100} max={800} step={100} value={Np} onChange={setNp} />
      <Slider label={`Secondary turns Nₛ: ${Ns}`} min={100} max={800} step={100} value={Ns} onChange={setNs} />
      <p className="v-readout" aria-live="polite">
        Vₚ ÷ Vₛ = Nₚ ÷ Nₛ, so Vₛ = 240 × {Ns} ÷ {Np} = <strong>{Vs.toFixed(0)} V</strong>: a {Ns > Np ? "step-up" : Ns < Np ? "step-down" : "1 : 1"} transformer. Extended: the alternating current in the primary makes a changing magnetic field in the iron core, which induces an alternating e.m.f. in the secondary. A transformer only works with a.c.
      </p>
    </div>
  );
}

function PowerLines() {
  const [kv, setKv] = useState(25);
  const P = 1e6, R = 10; // 1 MW sent through cables of 10 Ω
  const I = P / (kv * 1000);
  const loss = I * I * R;
  return (
    <div className="visual">
      <svg viewBox="0 0 440 170" role="img" aria-label={`1 megawatt sent at ${kv} kilovolts: current ${I.toFixed(0)} amps, power lost in the cables ${(loss / 1000).toFixed(1)} kilowatts.`}>
        <rect x={20} y={30} width={400} height={30} className="v-bar-u" />
        <rect x={20} y={30} width={Math.max(2, (loss / P) * 400)} height={30} className="v-bar-k" />
        <text x={20} y={22} className="v-label wv-small">power lost in the cables: {(loss / 1000).toFixed(1)} kW ({((loss / P) * 100).toFixed(1)}% of 1 MW)</text>
        <text x={20} y={100} className="v-label">I = P ÷ V = {I.toFixed(0)} A</text>
        <text x={20} y={140} className="v-label">loss = I²R = {I.toFixed(0)}² × 10 Ω</text>
      </svg>
      <Slider label={`Transmission voltage: ${kv} kV`} min={5} max={400} step={5} value={kv} onChange={setKv} />
      <p className="v-readout" aria-live="polite">
        Transformers step the voltage up for transmission. For the same power, a higher voltage means a smaller current. Extended: the power lost as heat in the cables is P = I²R, so ten times the voltage gives one tenth of the current and one hundredth of the loss. Thinner, cheaper cables can be used too.
      </p>
    </div>
  );
}

export const electricVisuals: Record<string, ComponentType> = {
  "magnet-field": MagnetField,
  "electric-fields": ElectricFields,
  "series-parallel": SeriesParallel,
  "iv-graph": IvGraph,
  "wire-resistance": WireResistance,
  "potential-divider": PotentialDivider,
  "kwh-cost": KwhCost,
  "induction-coil": InductionCoil,
  "ac-generator": AcGenerator,
  "current-field": CurrentField,
  "motor-force": MotorForce,
  "dc-motor": DcMotor,
  transformer: Transformer,
  "power-lines": PowerLines,
};
