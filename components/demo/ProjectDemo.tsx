"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { demos, initialValues, toTrx, type Spot, type Step, type Text, type Values } from "@/lib/demos";
import { Label, WidgetLayer, box } from "./Widgets";
import css from "./demo.module.css";

const src = (name: string) => `/demos/${name}.webp`;
const clamp = (n: number, lo: number, hi: number) => Math.min(Math.max(n, lo), Math.max(lo, hi));
const isField = (s: Spot) => Boolean(s.fill || s.reveal || s.upload);
const centre = (s: Spot): [number, number] => [(s.r[0] + s.r[2]) / 2, (s.r[1] + s.r[3]) / 2];
const PHONE_H = 216.67;

type Layer = { step: Step; key: number; done: number[] };

export default function ProjectDemo({ slug }: { slug: string }) {
  const demo = demos[slug];
  const [layers, setLayers] = useState<Layer[]>([{ step: demo.steps[0], key: 0, done: [] }]);
  const [values, setValues] = useState<Values>(initialValues);
  const [playing, setPlaying] = useState(false);
  const [narrow, setNarrow] = useState(false);
  const [cursor, setCursor] = useState<{ at: [number, number]; press: boolean; onBar?: boolean } | null>(null);
  const [nudge, setNudge] = useState(0);
  const [uploading, setUploading] = useState(false);
  const stage = useRef<HTMLDivElement>(null);

  const top = layers[layers.length - 1];
  const { step, done } = top;
  const phone = demo.device === "phone";
  const path = demo.steps.filter((s) => !s.side);
  const last = step.id === path[path.length - 1].id;
  const position = path.findIndex((s) => s.id === (step.side ? "detail" : step.id));

  useEffect(() => {
    const mq = window.matchMedia("(max-width: 767px)");
    const sync = () => setNarrow(mq.matches);
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, []);

  const patch = useCallback((p: Partial<Values>) => setValues((v) => ({ ...v, ...p })), []);

  const go = useCallback((id: string) => {
    const next = demo.steps.find((s) => s.id === id);
    if (!next) return;
    // The tapped button is about to unmount, so keep keyboard focus in the demo.
    if (stage.current?.contains(document.activeElement)) stage.current.focus({ preventScroll: true });
    setCursor(null);
    setUploading(false);
    setLayers((l) => {
      const now = l[l.length - 1];
      return [now, { step: next, key: now.key + 1, done: [] }];
    });
  }, [demo]);

  const restart = useCallback(() => {
    setValues(initialValues);
    go(demo.steps[0].id);
  }, [demo, go]);

  const canGo = useCallback(
    (s: Spot) => step.spots.every((o, i) => !isField(o) || done.includes(i)) && (!s.ready || s.ready(values)),
    [step, done, values]
  );

  const markDone = useCallback((key: number, i: number) => {
    setLayers((l) => l.map((x) => (x.key === key && !x.done.includes(i) ? { ...x, done: [...x.done, i] } : x)));
  }, []);

  const act = useCallback((s: Spot, i: number) => {
    if (s.upload) return setUploading(true);
    if (isField(s)) return markDone(top.key, i);
    if (!canGo(s)) return setNudge((n) => n + 1);
    if (s.set) patch(s.set);
    if (s.to) go(s.to);
  }, [canGo, go, markDone, patch, top.key]);

  // Timers in "Watch it" outlive renders, so they reach for the latest version.
  const latestAct = useRef(act);
  useEffect(() => {
    latestAct.current = act;
  }, [act]);

  // Upload finishes on its own.
  useEffect(() => {
    if (!uploading) return;
    const i = step.spots.findIndex((s) => s.upload);
    const t = setTimeout(() => {
      markDone(top.key, i);
      setUploading(false);
    }, 1300);
    return () => clearTimeout(t);
  }, [uploading, step, top.key, markDone]);

  const nextIndex = step.spots.findIndex((s, i) => !s.side && !done.includes(i));

  // "Watch it": play this step's value changes once, then tap whatever comes next.
  const played = useRef(-1);
  useEffect(() => {
    if (!playing || uploading) return;
    const timers: ReturnType<typeof setTimeout>[] = [];
    const later = (f: () => void, ms: number) => timers.push(setTimeout(f, ms));
    let t = done.length ? 250 : 1300;
    if (step.auto && played.current !== top.key) {
      const gap = step.auto.length > 6 ? 90 : 420;
      step.auto.forEach((p) => later(() => patch(p), (t += gap)));
      t += 900;
      later(() => (played.current = top.key), t - 50);
    }
    const spot = step.spots[nextIndex];
    if (!spot) {
      later(() => setPlaying(false), t);
    } else {
      if (step.bar) {
        const el = stage.current?.querySelector(`[data-key="${top.key}"] [data-scroll]`);
        later(() => el?.scrollTo({ top: el.scrollHeight, behavior: "smooth" }), 700);
        t += 900;
      }
      const at = centre(spot);
      later(() => setCursor({ at, press: false, onBar: spot.onBar }), t);
      later(() => setCursor({ at, press: true, onBar: spot.onBar }), t + 650);
      later(() => latestAct.current(spot, nextIndex), t + 850);
    }
    return () => timers.forEach(clearTimeout);
    // One run per tap. Depending on `step` or values would replay the step.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [playing, uploading, top.key, done.length]);

  // Stop when the demo leaves the screen.
  useEffect(() => {
    const el = stage.current;
    if (!playing || !el) return;
    const io = new IntersectionObserver(([e]) => !e.isIntersecting && setPlaying(false));
    io.observe(el);
    return () => io.disconnect();
  }, [playing]);

  useEffect(() => {
    if (!playing) setCursor(null);
  }, [playing]);

  // Fetch the next screens ahead of the tap.
  useEffect(() => {
    step.spots.forEach((s) => {
      const n = demo.steps.find((d) => d.id === s.to);
      [n?.img, n?.filled, n?.bar?.img].forEach((name) => name && (new Image().src = src(name)));
    });
  }, [step, demo]);

  const camera = (layer: Layer): React.CSSProperties => {
    if (phone) return {};
    const { step: s } = layer;
    const pending = s.spots.find((o, i) => !o.side && !layer.done.includes(i));
    const target = pending ? centre(pending) : [50, 0];
    const w = narrow ? s.narrow?.w ?? 50 : s.wide?.w ?? 100;
    const viewH = w * (narrow ? 1.15 : 0.625);
    const [cx, cy] = narrow ? s.narrow?.at ?? target : target;
    const x = narrow ? clamp(cx - w / 2, 0, 100 - w) : s.wide?.x ?? 0;
    const y = clamp(!narrow && s.wide?.y !== undefined ? s.wide.y : cy - viewH / 2, 0, s.h - viewH);
    return { width: `${10000 / w}%`, transform: `translate(${-x}%, ${(-y / s.h) * 100}%)` };
  };

  const hotspots = (layer: Layer, onBar: boolean) =>
    layer.key === top.key &&
    step.spots.map((s, i) => {
      if (Boolean(s.onBar) !== onBar || done.includes(i)) return null;
      const waiting = Boolean(s.to) && !canGo(s);
      return (
        <button
          key={`${i}-${nudge}`}
          type="button"
          className={`${css.spot} ${i === nextIndex && !waiting ? css.next : ""} ${nudge && !waiting ? css.nudge : ""}`}
          style={box(s.r)}
          aria-label={s.label}
          aria-disabled={waiting}
          disabled={uploading}
          onClick={(e) => {
            e.stopPropagation();
            setPlaying(false);
            act(s, i);
          }}
        >
          {i === nextIndex && !waiting && !playing && <span className={css.pulse} />}
        </button>
      );
    });

  const pointer = (onBar: boolean) =>
    cursor && Boolean(cursor.onBar) === onBar && (
      <span className={`${css.cursor} ${cursor.press ? css.press : ""}`} style={{ left: `${cursor.at[0]}cqw`, top: `${cursor.at[1]}cqw` }} />
    );

  const receipt: Text[] = [
    { x: 25.9, y: 39.2, size: 1.02, color: "#3d5490", text: `Your action to stake ${toTrx(values.usd).toLocaleString("en-US", { maximumFractionDigits: 2 })} TRX` },
    { x: 25.9, y: 41, size: 1.02, color: "#3d5490", text: "from address 0019293840303hhdj" },
    { x: 25.9, y: 42.8, size: 1.02, color: "#3d5490", text: "was successful." },
  ];

  const renderLayer = (layer: Layer) => {
    const { step: s } = layer;
    const isTop = layer.key === top.key;
    const fields = s.spots.filter(isField).length;
    const allDone = Boolean(s.filled) && fields > 0 && layer.done.length >= fields;
    const scrolls = phone && s.h > PHONE_H + 1;
    return (
      <div
        key={layer.key}
        data-key={layer.key}
        className={`${css.layer} ${isTop && layer.key > 0 ? css[s.enter ?? "fade"] : ""} ${!isTop && step.enter === "push" ? css.leave : ""}`}
        aria-hidden={!isTop}
        {...(isTop ? {} : ({ inert: "" } as object))}
      >
        <div data-scroll className={scrolls ? css.scroll : css.still} style={s.bar ? { paddingBottom: `${s.bar.h}cqw` } : undefined}>
          <div
            className={css.page}
            style={{ aspectRatio: `100 / ${s.h}`, ...camera(layer) }}
            onClick={() => isTop && setNudge((n) => n + 1)}
          >
            <img src={src(s.img)} alt={isTop ? `${s.title} screen` : ""} draggable={false} />
            {s.filled && (
              <>
                {s.spots.map((f, i) =>
                  f.reveal && layer.done.includes(i) ? (
                    <span key={i} className={css.reveal} style={box(f.r)}>
                      <img src={src(s.filled!)} alt="" style={{ width: "100cqw", left: `${-f.r[0]}cqw`, top: `${-f.r[1]}cqw` }} />
                    </span>
                  ) : null
                )}
                <img src={src(s.filled)} alt="" className={css.filled} style={{ opacity: allDone ? 1 : 0 }} />
              </>
            )}
            {s.texts?.map((t, i) => <Label key={i} t={t} v={values} />)}
            {s.id === "confirm" && <img src={src("invester-afrm")} alt="" className={css.logo} style={box([45.7, 82, 54.3, 90.6])} />}
            {slug === "bitpowr" && s.id === "done" && receipt.map((t, i) => <Label key={i} t={t} v={values} />)}
            {s.spots.map((f, i) => (f.fill && layer.done.includes(i) ? <Label key={i} t={f.fill} v={values} typed /> : null))}
            {s.widget && (
              <div onClick={(e) => e.stopPropagation()} onPointerDown={() => setPlaying(false)} onKeyDown={() => setPlaying(false)}>
                <WidgetLayer kind={s.widget} v={values} set={patch} />
              </div>
            )}
            {isTop && uploading && <span className={css.upload} style={box([34, 54.2, 82, 55.2])} />}
            {hotspots(layer, false)}
            {isTop && pointer(false)}
          </div>
        </div>
        {s.bar && (
          <div className={css.dock} style={{ aspectRatio: `100 / ${s.bar.h}` }}>
            <img src={src(s.bar.img)} alt="" draggable={false} />
            {hotspots(layer, true)}
            {isTop && pointer(true)}
          </div>
        )}
      </div>
    );
  };

  const note = typeof step.note === "function" ? step.note(values) : step.note;

  return (
    <div className={`${css.demo} ${phone ? css.withPhone : css.withDesktop}`} role="group" aria-label={`Interactive demo: ${demo.headline}`}>
      <div className={phone ? css.phone : css.desktop}>
        <div ref={stage} tabIndex={-1} className={css.stage}>
          {layers.map(renderLayer)}
        </div>
      </div>

      <div className={css.panel}>
        <ol className={css.steps}>
          {path.map((s, i) => (
            <li key={s.id}>
              <button
                type="button"
                aria-label={`Go to step ${i + 1}: ${s.title}`}
                aria-current={i === position ? "step" : undefined}
                className={i <= position ? css.seen : ""}
                onClick={() => {
                  setPlaying(false);
                  go(s.id);
                }}
              />
            </li>
          ))}
        </ol>
        <div aria-live="polite" className={css.copy}>
          <p className={css.count}>{step.side ? "Optional step" : `${position + 1} of ${path.length}`}</p>
          <h4>{step.title}</h4>
          <p>{note}</p>
        </div>
        <div className={css.controls}>
          <button
            type="button"
            className={css.primary}
            onClick={() => {
              if (playing) return setPlaying(false);
              if (last) restart();
              setPlaying(true);
            }}
          >
            {playing ? "Pause" : last ? "Watch again" : "Watch it"}
          </button>
          <button
            type="button"
            className={css.quiet}
            disabled={top.key === 0}
            onClick={() => {
              setPlaying(false);
              restart();
            }}
          >
            Start over
          </button>
        </div>
      </div>
    </div>
  );
}
