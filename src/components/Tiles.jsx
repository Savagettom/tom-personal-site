import { useEffect, useState } from "react";
import { events, places, now, links, ui } from "../content.js";
import { tx, toMs, ym } from "../lib.js";
import DotText from "./DotText.jsx";

const NYC = "America/New_York";

function useMinute() {
  const [time, setTime] = useState(() => new Date());
  useEffect(() => {
    const id = setInterval(() => setTime(new Date()), 15000);
    return () => clearInterval(id);
  }, []);
  return time;
}

function NowTile({ lang }) {
  const time = useMinute();
  const clock = new Intl.DateTimeFormat("en-GB", { timeZone: NYC, hour: "2-digit", minute: "2-digit", hour12: false }).format(time);
  const day = new Intl.DateTimeFormat(lang === "zh" ? "zh-CN" : "en-US", {
    timeZone: NYC,
    weekday: "long",
    month: "long",
    day: "numeric",
  }).format(time);

  return (
    <article className="tile tile-now">
      <h3>{tx(ui.nowIn, lang)}</h3>
      <div className="clock">
        <DotText text={clock} pitch={7} lit />
      </div>
      <p className="clock-day">{day}</p>
      <ul className="now-list">
        {now.lines.map((line) => (
          <li key={tx(line, "en")}>{tx(line, lang)}</li>
        ))}
      </ul>
    </article>
  );
}

function EventTile({ lang, onSelect }) {
  const sorted = [...events].sort((a, b) => toMs(a.date) - toMs(b.date));
  const next = sorted.find((e) => toMs(e.date) > Date.now());
  const latest = next ?? sorted.at(-1);
  return (
    <article className="tile">
      <h3>{tx(next ? ui.nextEvent : ui.latestEvent, lang)}</h3>
      <p className="tile-when">
        <DotText text={ym(toMs(latest.date))} />
        <span>{tx(latest.place, lang)}</span>
      </p>
      <p className="tile-title">{tx(latest.title, lang)}</p>
      {latest.facts && <p className="tile-note">{latest.facts.map((f) => tx(f, lang)).join(lang === "zh" ? "，" : ", ")}</p>}
      <p className="tile-links">
        <button type="button" className="text-link" onClick={() => onSelect(latest.id, true)}>
          {tx(ui.viewOnTimeline, lang)}
        </button>
        <a className="text-link" href={links.cecEvents} target="_blank" rel="noreferrer">
          {tx(ui.allEvents, lang)}
        </a>
      </p>
    </article>
  );
}

const SPOTS = {
  shanghai: { x: 12, y: 76 },
  cleveland: { x: 62, y: 46 },
  newyork: { x: 88, y: 20 },
};

function FootprintTile({ lang }) {
  const [placeId, setPlaceId] = useState("newyork");
  const place = places.find((p) => p.id === placeId);
  return (
    <article className="tile">
      <h3>{tx(ui.footprint, lang)}</h3>
      <div className="map">
        <svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
          <path d="M12 76 Q 36 -14 62 46 L 88 20" fill="none" stroke="currentColor" strokeWidth="1.5" strokeDasharray="1 5" strokeLinecap="round" vectorEffect="non-scaling-stroke" />
        </svg>
        {places.map((p) => (
          <button
            type="button"
            key={p.id}
            className="spot"
            style={{ left: `${SPOTS[p.id].x}%`, top: `${SPOTS[p.id].y}%` }}
            aria-pressed={placeId === p.id}
            onMouseEnter={() => setPlaceId(p.id)}
            onFocus={() => setPlaceId(p.id)}
            onClick={() => setPlaceId(p.id)}
          >
            <span className="spot-dot" aria-hidden="true" />
            <span className="spot-name">{tx(p.name, lang)}</span>
          </button>
        ))}
      </div>
      <p className="tile-note" aria-live="polite">
        {tx(place.note, lang)}
      </p>
    </article>
  );
}

export default function Tiles({ lang, onSelect }) {
  return (
    <section className="section" aria-labelledby="lately-title">
      <h2 id="lately-title">{tx(ui.lately, lang)}</h2>
      <div className="tiles">
        <NowTile lang={lang} />
        <EventTile lang={lang} onSelect={onSelect} />
        <FootprintTile lang={lang} />
      </div>
    </section>
  );
}
