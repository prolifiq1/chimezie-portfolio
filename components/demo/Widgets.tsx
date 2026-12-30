"use client";

import { useState, type CSSProperties } from "react";
import { CASH_BALANCE, toTrx, type Rect, type Text, type Values, type Widget } from "@/lib/demos";
import css from "./demo.module.css";

type Props = { v: Values; set: (patch: Partial<Values>) => void };

const u = (n: number) => `${n}cqw`;
export const box = ([x0, y0, x1, y1]: Rect): CSSProperties => ({
  left: u(x0),
  top: u(y0),
  width: u(x1 - x0),
  height: u(y1 - y0),
});

export function Label({ t, v, typed }: { t: Text; v: Values; typed?: boolean }) {
  const text = typeof t.text === "function" ? t.text(v) : t.text;
  const shift = t.align === "right" ? "-100%" : t.align === "center" ? "-50%" : "0";
  return (
    <span
      className={`${css.text} ${typed ? css.typed : ""}`}
      style={{ left: u(t.x), top: u(t.y), fontSize: u(t.size), color: t.color, fontWeight: t.weight ?? 400, transform: `translate(${shift}, -50%)` }}
    >
      {text}
    </span>
  );
}

// Traced from the price line in the original Invester screen, left to right.
const LINE = [92.95, 91.41, 90.94, 88.51, 82.68, 82.38, 82.22, 81.98, 82.18, 82.91, 83.24, 81.15, 82.92, 83.39, 81.19, 77.65, 87.57, 88.39, 84.5, 87.21, 92.37, 89.42, 87.32, 82.34, 84.25, 88.59, 85.4, 83.55, 85.41, 85.63, 84.35, 82.4, 82.51, 79.64, 81.66, 83.45, 83.88, 84.32, 84.75, 85.36, 87.53, 87.16, 90.81, 92.3, 91.35, 87.45, 85.59, 85.35, 88.59, 87.88, 87.28, 87.65, 86.78, 88.32, 88.0, 88.51, 86.94, 87.4, 86.52, 85.27, 85.16, 85.16, 85.16, 85.16, 85.16, 85.16, 85.27, 85.44, 85.62, 85.81, 85.92, 87.66, 88.21, 87.5, 88.49, 89.8, 87.8, 86.91, 86.46, 86.01, 85.57, 85.12, 84.67, 84.42, 85.27, 85.82, 86.35, 87.15, 91.0, 92.56, 91.32, 94.3, 99.39, 98.92, 98.91, 97.68, 95.29, 94.53, 95.18, 95.22, 94.36, 93.94, 95.14, 96.52, 97.11, 97.24, 98.16, 99.32, 98.7, 99.78];
const X0 = 19.2;
const X1 = 93.4;
const RED_FROM = 90;
const lineX = (i: number) => X0 + ((X1 - X0) * i) / (LINE.length - 1);
const points = (from: number, to: number) => LINE.slice(from, to).map((y, i) => `${lineX(from + i).toFixed(2)},${y}`).join(" ");

function Chart() {
  const [i, setI] = useState(80);
  const x = lineX(i);
  const y = LINE[i];
  const price = 19 - (y - 69.2) / 10.77;
  const minutes = Math.round((8 + (x - 24) / 16.25) * 60);
  const time = `${String(Math.floor(minutes / 60)).padStart(2, "0")}:${String(minutes % 60).padStart(2, "0")}`;
  const tip = Math.min(Math.max(x - 13, X0), X1 - 26);
  return (
    <>
      <svg className={css.chart} viewBox="18.7 65.5 75.8 50" style={box([18.7, 65.5, 94.5, 115.5])} aria-hidden>
        <defs>
          <linearGradient id="demo-area" x1="0" x2="0" y1="0" y2="1">
            <stop offset="0" stopColor="#46b86a" stopOpacity=".28" />
            <stop offset="1" stopColor="#46b86a" stopOpacity="0" />
          </linearGradient>
        </defs>
        {[69.2, 80, 90.7, 101.5, 112.2].map((g) => (
          <line key={g} x1={X0} x2={X1} y1={g} y2={g} stroke="#2b3342" strokeWidth=".25" strokeDasharray="1.2 .9" />
        ))}
        <polygon points={`${X0},112 ${points(0, i + 1)} ${x},112`} fill="url(#demo-area)" />
        <polyline className={css.draw} pathLength={1} points={points(0, RED_FROM + 1)} fill="none" stroke="#46b86a" strokeWidth=".5" />
        <polyline className={css.draw} pathLength={1} points={points(RED_FROM, LINE.length)} fill="none" stroke="#f0476c" strokeWidth=".5" />
        <line x1={x} x2={x} y1={y} y2="112" stroke="#46b86a" strokeWidth=".25" strokeDasharray=".8 .8" />
        <circle cx={x} cy={y} r="1.25" fill="#111827" stroke="#46b86a" strokeWidth=".6" />
      </svg>
      <div className={css.tip} style={{ left: u(tip), top: u(66), width: u(26), fontSize: u(3.1) }}>
        <b>${price.toFixed(2)}</b> <span>{time}</span>
      </div>
      <input
        type="range"
        className={css.scrub}
        style={box([X0, 66, X1, 113])}
        min={0}
        max={LINE.length - 1}
        value={i}
        aria-label="Read the price through the morning"
        aria-valuetext={`$${price.toFixed(2)} at ${time}`}
        onChange={(e) => setI(Number(e.target.value))}
        onPointerMove={(e) => {
          const r = e.currentTarget.getBoundingClientRect();
          setI(Math.min(LINE.length - 1, Math.max(0, Math.round(((e.clientX - r.left) / r.width) * (LINE.length - 1)))));
        }}
      />
    </>
  );
}

const CHIPS: [number, number, number][] = [[10, 6.4, 22.2], [20, 24.4, 40.1], [50, 42.2, 57.9], [70, 60, 75.7], [100, 77.9, 93.7]];

function Chips({ v, set }: Props) {
  return (
    <>
      <img src="/demos/invester-afrm.webp" alt="" className={css.logo} style={box([16, 93.7, 24.6, 102.3])} />
      {CHIPS.map(([p, x0, x1]) => {
        const amount = (CASH_BALANCE * p) / 100;
        return (
          <button
            key={p}
            type="button"
            className={css.chip}
            style={box([x0, 159.4, x1, 168.2])}
            aria-pressed={Math.abs(v.amount - amount) < 0.01}
            aria-label={`Invest ${p}% of cash balance`}
            onClick={() => set({ amount })}
          />
        );
      })}
    </>
  );
}

function Dual({ name, y, max, step, value, onChange, format }: {
  name: string; y: number; max: number; step: number; value: [number, number];
  onChange: (n: [number, number]) => void; format: (n: number) => string;
}) {
  const [lo, hi] = value;
  // Native thumbs stop half a thumb short of each end, so the bar follows the same maths.
  const at = (n: number) => 4.3 + 3.1 + (91.2 - 6.2) * (n / max);
  return (
    <>
      <span className={css.track} style={box([4.3, y - 0.9, 95.5, y + 0.9])} />
      <span className={css.range} style={box([at(lo), y - 1.1, at(hi), y + 1.1])} />
      {[lo, hi].map((n, k) => (
        <input
          key={k}
          type="range"
          className={css.thumb}
          style={box([4.3, y - 4, 95.5, y + 4])}
          min={0}
          max={max}
          step={step}
          value={n}
          aria-label={`${k ? "Maximum" : "Minimum"} ${name}`}
          aria-valuetext={format(n)}
          onChange={(e) => {
            const next = Number(e.target.value);
            onChange(k ? [lo, Math.max(next, lo + step)] : [Math.min(next, hi - step), hi]);
          }}
        />
      ))}
    </>
  );
}

function Sliders({ v, set }: Props) {
  const title = { x: 4.3, size: 3.9, color: "#0b1220", weight: 600 };
  return (
    <>
      <Label v={v} t={{ ...title, y: 149, text: `Price Range: $${v.price[0]} - $${v.price[1]}/mo` }} />
      <Dual name="price" y={157.3} max={8000} step={100} value={v.price} onChange={(price) => set({ price })} format={(n) => `$${n} a month`} />
      <Label v={v} t={{ ...title, y: 172.3, text: `Bedrooms: ${v.beds[0]} - ${v.beds[1]}` }} />
      <Dual name="bedrooms" y={180.3} max={6} step={1} value={v.beds} onChange={(beds) => set({ beds })} format={(n) => `${n} bedrooms`} />
    </>
  );
}

const KEYS: [string, number, number][] = [
  ["1", 0, 0], ["2", 1, 0], ["3", 2, 0], ["4", 0, 1], ["5", 1, 1], ["6", 2, 1], ["7", 0, 2], ["8", 1, 2], ["9", 2, 2], ["0", 1, 3], ["Delete", 2, 3],
];

function Keypad({ v, set }: Props) {
  const press = (k: string) => {
    if (k === "Delete") return set({ fund: v.fund.slice(0, -1) });
    const next = (v.fund + k).replace(/^0+/, "");
    if (next.length <= 4) set({ fund: next });
  };
  return (
    <>
      <Label v={v} t={{ x: 48, y: 63, size: 9, color: v.fund ? "#fff" : "#6b6b70", weight: 600, align: "center", text: `$${Number(v.fund || 0).toLocaleString("en-US")}.00` }} />
      {KEYS.map(([k, col, row]) => (
        <button
          key={k}
          type="button"
          className={css.key}
          aria-label={k}
          style={box([0.8 + col * 33.1, 143.4 + row * 13.9, 32.2 + col * 33.1, 155.8 + row * 13.9])}
          onClick={() => press(k)}
        />
      ))}
    </>
  );
}

function Stake({ v, set }: Props) {
  return (
    <>
      {(["Bandwidth", "Energy"] as const).map((r, i) => (
        <button
          key={r}
          type="button"
          aria-pressed={v.resource === r}
          className={css.resource}
          style={{ ...box(i ? [51, 40.4, 67.4, 43.7] : [32.7, 40.4, 49.2, 43.7]), fontSize: u(1.15) }}
          onClick={() => set({ resource: r })}
        >
          {r}
        </button>
      ))}
      <input
        className={css.field}
        style={{ ...box([39.9, 50.6, 67.3, 53.8]), fontSize: u(1), color: "#5b76ad", paddingLeft: u(1) }}
        value={v.usd}
        inputMode="decimal"
        aria-label="Amount to stake in US dollars"
        maxLength={7}
        onChange={(e) => set({ usd: e.target.value.replace(/[^\d.]/g, "").replace(/(\..*)\./g, "$1") })}
      />
      <Label v={v} t={{ x: 32.7, y: 55.2, size: 0.9, color: "#5b6f9c", text: `TRON value: ${toTrx(v.usd).toFixed(6)}` }} />
    </>
  );
}

const BARS = [[369, 421, 765], [474, 526, 769], [580, 631, 729], [684, 736, 628], [790, 842, 735], [894, 947, 755], [1001, 1054, 776], [1107, 1160, 785], [1213, 1265, 763], [1319, 1371, 789]];

function Bars() {
  return (
    <>
      {BARS.map(([a, b, y], i) => (
        <span key={a} className={css.bar} style={{ ...box([a / 14.4, y / 14.4, b / 14.4, 797 / 14.4]), animationDelay: `${0.25 + i * 0.05}s` }} />
      ))}
    </>
  );
}

function TerminalLabel({ v, set }: Props) {
  return (
    <input
      className={css.field}
      style={{ ...box([35.2, 34.6, 64.9, 37.7]), fontSize: u(1.15), color: "#111", paddingLeft: u(0.7) }}
      value={v.label}
      placeholder="Terminal Label"
      aria-label="New terminal label"
      maxLength={24}
      onChange={(e) => set({ label: e.target.value })}
    />
  );
}

function Terminal({ v, set }: Props) {
  const [pin, setPin] = useState(false);
  const rows: [string, boolean, () => void, number][] = [
    ["Terminal PIN", pin, () => setPin(!pin), 20.15],
    ["Enable contactless", v.contactless, () => set({ contactless: !v.contactless }), 22.95],
  ];
  return (
    <>
      <span className={css.saved} style={box([51.5, 34.9, 66, 37.4])} />
      <Label v={v} t={{ x: 63.6, y: 36.15, size: 0.95, color: "#111", weight: 600, align: "right", text: v.label.trim() || "Hydrogen" }} />
      <Label v={v} t={{ x: 91.6, y: 20.25, size: 0.95, color: "#111", align: "right", text: "••••" }} />
      {rows.map(([name, on, flip, y]) => (
        <button key={name} type="button" role="switch" aria-checked={on} aria-label={name} className={css.switch} style={box([94.1, y - 0.75, 96.7, y + 0.75])} onClick={flip} />
      ))}
    </>
  );
}

export function WidgetLayer({ kind, ...p }: Props & { kind: Widget }) {
  switch (kind) {
    case "chart": return <Chart />;
    case "chips": return <Chips {...p} />;
    case "sliders": return <Sliders {...p} />;
    case "keypad": return <Keypad {...p} />;
    case "stake": return <Stake {...p} />;
    case "bars": return <Bars />;
    case "label": return <TerminalLabel {...p} />;
    case "terminal": return <Terminal {...p} />;
  }
}
