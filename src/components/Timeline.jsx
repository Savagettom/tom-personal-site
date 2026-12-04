import { useEffect, useMemo, useRef, useState } from "react";
import { tracks, events, writing, earlier, ui } from "../content.js";
import { tx, toMs, ym, periodText, itemsById, DAY } from "../lib.js";
import DotText from "./DotText.jsx";

const START = Date.UTC(2025, 0, 1);
const MONTHS_EN = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

// The left edge of the plot is a compressed, undated zone for the school
// years: two equal segments, then a small break before 2025 begins.
const SEGMENT = 11;
const PRE = SEGMENT * earlier.length;
const DATED_FROM = PRE + 2;

// Dots that land close together are stacked into up to three levels so each
// one stays visible. Distances assume the narrowest layout (about 0.85px a day).
const PX_PER_DAY = 0.85;

function withOffsets(list, step, size) {
  const placed = [];
  for (const item of [...list].sort((a, b) => toMs(a.date) - toMs(b.date))) {
    const x = (toMs(item.date) / DAY) * PX_PER_DAY;
    const room = (dy) => Math.min(Infinity, ...placed.map((p) => Math.hypot(x - p.x, dy - p.dy)));
    const levels = [0, -step, step];
    const dy = levels.find((level) => room(level) >= size) ?? levels.reduce((best, level) => (room(level) > room(best) ? level : best));
    placed.push({ ...item, x, dy });
  }
  return placed;
}

function Detail({ item, lang }) {
  const isTrack = item.kind === "build" || item.kind === "invest";
  const kind = item.kind === "earlier" ? "build" : item.kind;
  const sub = isTrack
    ? [tx(item.role, lang), tx(item.org, lang)].filter(Boolean).join(lang === "zh" ? "，" : ", ")
    : item.kind === "event"
      ? tx(item.place, lang)
      : item.kind === "writing"
        ? tx(item.venue, lang)
        : tx(item.sub, lang);

  return (
    <div className={`detail ${item.image ? "has-image" : ""}`} aria-live="polite">
      <div className="detail-main">
        <div className="detail-meta">
          <span className="detail-kind">{tx(ui.kinds[kind], lang)}</span>
          {isTrack && (
            <span className="detail-when">
              <DotText text={periodText(item)} />
              {!item.end && <span>{tx(ui.now, lang)}</span>}
            </span>
          )}
          {(item.kind === "event" || item.kind === "writing") && (
            <span className="detail-when">
              <DotText text={ym(toMs(item.date))} />
            </span>
          )}
          {item.kind === "earlier" && <span className="detail-when">{tx(item.when, lang)}</span>}
          {item.status && <span className={`tag tag-${item.status}`}>{tx(ui.status[item.status], lang)}</span>}
          {item.kind === "event" && toMs(item.date) > Date.now() && <span className="tag tag-stealth">{tx(ui.upcoming, lang)}</span>}
          {item.logo && <img className="detail-logo" src={item.logo} alt="" />}
        </div>
        <h3>{tx(item.title, lang)}</h3>
        {sub && <p className="detail-sub">{sub}</p>}
        <p className="detail-blurb">{tx(item.blurb, lang)}</p>
        {item.facts && (
          <ul className="facts">
            {item.facts.map((fact) => (
              <li key={tx(fact, "en")}>{tx(fact, lang)}</li>
            ))}
          </ul>
        )}
        {item.link && (
          <p className="detail-link">
            <a className="text-link" href={item.link.href} target="_blank" rel="noreferrer">
              {tx(item.link.label, lang)}
            </a>
          </p>
        )}
      </div>
      {item.image && <img src={item.image.src} alt={tx(item.image.alt, lang)} loading="lazy" decoding="async" />}
    </div>
  );
}

export default function Timeline({ lang, currentId, selectedId, onPreview, onSelect }) {
  const [nowMs] = useState(() => Date.now());
  const [head, setHead] = useState(null);
  const plotRef = useRef(null);
  const scrollRef = useRef(null);

  const end = nowMs + 26 * DAY;
  const span = end - START;
  const pct = (ms) => DATED_FROM + Math.max(0, Math.min(1, (ms - START) / span)) * (100 - DATED_FROM);
  const nowPct = pct(nowMs);

  const ticks = useMemo(() => {
    const out = [];
    for (let year = 2025; ; year++) {
      for (let q = 0; q < 4; q++) {
        const ms = Date.UTC(year, q * 3, 1);
        if (ms > end) return out;
        out.push({ ms, year: q === 0 ? year : null, month: q * 3 });
      }
    }
  }, [end]);

  const bars = useMemo(() => [...tracks].sort((a, b) => toMs(a.start) - toMs(b.start)), []);
  const eventDots = useMemo(() => withOffsets(events, 14, 12), []);
  const writingDots = useMemo(() => withOffsets(writing, 9, 11), []);

  // On narrow screens the timeline scrolls sideways; start at the present.
  useEffect(() => {
    const el = scrollRef.current;
    if (el) el.scrollLeft = el.scrollWidth;
  }, []);

  function onPointerMove(event) {
    if (event.pointerType !== "mouse") return;
    const rect = plotRef.current.getBoundingClientRect();
    const left = ((event.clientX - rect.left) / rect.width) * 100;
    const ms = START + ((left - DATED_FROM) / (100 - DATED_FROM)) * span;
    if (left < DATED_FROM || ms > nowMs) return setHead(null);
    setHead({ left, label: ym(ms) });
  }

  const handlers = (id) => ({
    onMouseEnter: () => onPreview(id),
    onMouseLeave: () => onPreview(null),
    onFocus: () => onPreview(id),
    onBlur: () => onPreview(null),
    onClick: () => onSelect(id),
    "aria-pressed": selectedId === id,
    "data-current": currentId === id || undefined,
  });

  const rowOf = (t) => (t.track === "build" ? t.row + 1 : 4);
  const current = itemsById[currentId];

  return (
    <section className="timeline" id="timeline" aria-label={lang === "zh" ? "经历时间线" : "Timeline"}>
      <p className="tl-hint">{tx(ui.timelineHint, lang)}</p>

      <div className="tl-scroll" ref={scrollRef}>
        <div className="tl-grid" onPointerMove={onPointerMove} onPointerLeave={() => setHead(null)}>
          <div className="tl-plot" ref={plotRef} aria-hidden="true">
            <span className="tl-pre" style={{ width: `${PRE}%` }} />
            {earlier.slice(1).map((p) => (
              <span key={p.id} className="tl-tick" style={{ left: `${p.segment * SEGMENT}%` }} />
            ))}
            {ticks.map((tick) => (
              <span key={tick.ms} className={`tl-tick ${tick.year ? "is-year" : ""}`} style={{ left: `${pct(tick.ms)}%` }} />
            ))}
            <span className="tl-now" style={{ left: `${nowPct}%` }} />
            {head && (
              <span className="tl-head" style={{ left: `${head.left}%` }}>
                <span className="tl-head-chip">
                  <DotText text={head.label} />
                </span>
              </span>
            )}
          </div>

          <div className="tl-lane-back" aria-hidden="true" />
          <div className="tl-lane is-build" style={{ gridRow: "1 / span 3" }}>
            <span className="bullet bullet-build" aria-hidden="true" />
            {tx(ui.build, lang)}
          </div>
          <div className="tl-lane" style={{ gridRow: 4 }}>
            <span className="bullet bullet-invest" aria-hidden="true" />
            {tx(ui.invest, lang)}
          </div>
          <div className="tl-lane" style={{ gridRow: 5 }}>
            {tx(ui.events, lang)}
            <span className="tl-count">{events.length}</span>
          </div>
          <div className="tl-lane" style={{ gridRow: 6 }}>
            {tx(ui.writing, lang)}
            <span className="tl-count">{writing.length}</span>
          </div>

          {[1, 2, 3, 4].map((row) => (
            <div className="tl-row" key={row} style={{ gridRow: row }}>
              {row === 1 &&
                earlier.map((p, i) => (
                  <button
                    type="button"
                    key={p.id}
                    className="tl-bar is-build is-early"
                    style={{ left: `${p.segment * SEGMENT + 0.5}%`, width: `${SEGMENT - 1}%`, "--i": i }}
                    {...handlers(p.id)}
                  >
                    <span>{tx(p.short, lang)}</span>
                  </button>
                ))}
              {bars.map((t, i) => {
                if (rowOf(t) !== row) return null;
                const left = pct(toMs(t.start));
                const right = pct(t.end ? Math.min(toMs(t.end), nowMs) : nowMs);
                return (
                  <button
                    type="button"
                    key={t.id}
                    className={`tl-bar is-${t.track} ${t.status === "stealth" ? "is-stealth" : ""} ${t.end ? "" : "is-open"}`}
                    style={{ left: `${left}%`, width: `${right - left}%`, "--i": i + earlier.length }}
                    {...handlers(t.id)}
                  >
                    <span>{tx(t.short, lang)}</span>
                  </button>
                );
              })}
            </div>
          ))}

          <div className="tl-row" style={{ gridRow: 5 }}>
            {eventDots.map((e, i) => (
              <button
                type="button"
                key={e.id}
                className={`tl-dot ${toMs(e.date) > nowMs ? "is-upcoming" : ""}`}
                style={{ left: `${pct(toMs(e.date))}%`, "--dy": `${e.dy}px`, "--i": i }}
                aria-label={`${tx(e.title, lang)}, ${ym(toMs(e.date))}${toMs(e.date) > nowMs ? `, ${tx(ui.upcoming, lang)}` : ""}`}
                {...handlers(e.id)}
              />
            ))}
          </div>
          <div className="tl-row" style={{ gridRow: 6 }}>
            {writingDots.map((w, i) => (
              <button
                type="button"
                key={w.id}
                className="tl-dot tl-mark"
                style={{ left: `${pct(toMs(w.date))}%`, "--dy": `${w.dy}px`, "--i": i + events.length }}
                aria-label={`${tx(w.title, lang)}, ${ym(toMs(w.date))}`}
                {...handlers(w.id)}
              />
            ))}
          </div>

          <div className="tl-axis" style={{ gridRow: 7 }} aria-hidden="true">
            {earlier.map((p) => (
              <span key={p.id} className="tl-axis-label is-school" style={{ left: `${(p.segment + 0.5) * SEGMENT}%` }}>
                {tx(p.when, lang)}
              </span>
            ))}
            <span className="tl-break" style={{ left: `${PRE}%`, width: `${DATED_FROM - PRE}%` }} />
            {ticks.map((tick) => (
              <span key={tick.ms} className={`tl-axis-label ${tick.year ? "is-year" : ""}`} style={{ left: `${pct(tick.ms)}%` }}>
                {tick.year ? <DotText text={tick.year} /> : lang === "zh" ? `${tick.month + 1}月` : MONTHS_EN[tick.month]}
              </span>
            ))}
            <span className="tl-axis-now" style={{ left: `${nowPct}%` }}>
              {tx(ui.now, lang)}
            </span>
          </div>
        </div>
      </div>

      {current && <Detail item={current} lang={lang} />}
    </section>
  );
}
