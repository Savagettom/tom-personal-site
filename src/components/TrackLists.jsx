import { tracks, earlier, smallBuilds, ui } from "../content.js";
import { tx, toMs, periodText } from "../lib.js";
import DotText from "./DotText.jsx";

function Row({ item, lang, currentId, onPreview, onSelect }) {
  const sub = item.sub
    ? tx(item.sub, lang)
    : [tx(item.role, lang), tx(item.org, lang)].filter(Boolean).join(lang === "zh" ? "，" : ", ");
  return (
    <li>
      <button
        type="button"
        className="row"
        data-current={currentId === item.id || undefined}
        onMouseEnter={() => onPreview(item.id)}
        onMouseLeave={() => onPreview(null)}
        onFocus={() => onPreview(item.id)}
        onBlur={() => onPreview(null)}
        onClick={() => onSelect(item.id, true)}
        title={tx(ui.viewOnTimeline, lang)}
      >
        <span className={`row-mark ${item.logo ? "has-logo" : ""} ${item.status === "stealth" ? "is-stealth" : ""} ${item.track === "invest" ? "" : "is-build"}`} aria-hidden="true">
          {item.logo ? <img src={item.logo} alt="" /> : tx(item.mark, lang)}
        </span>
        <span className="row-head">
          <span className="row-name">{tx(item.title, lang)}</span>
          {item.status && <span className={`tag tag-${item.status}`}>{tx(ui.status[item.status], lang)}</span>}
        </span>
        <span className="row-when">
          {item.when ? (
            <span>{tx(item.when, lang)}</span>
          ) : (
            <>
              <DotText text={periodText(item)} />
              {!item.end && <span>{tx(ui.now, lang)}</span>}
            </>
          )}
        </span>
        <span className="row-sub">{sub}</span>
      </button>
    </li>
  );
}

export default function TrackLists(props) {
  const { lang } = props;
  const byNewest = (a, b) => toMs(b.start) - toMs(a.start);
  const build = tracks.filter((t) => t.track === "build").sort(byNewest);
  const invest = tracks.filter((t) => t.track === "invest").sort(byNewest);

  return (
    <section className="section lists" aria-label={lang === "zh" ? "两条线的全部经历" : "Everything on both tracks"}>
      <div>
        <h2>
          <span className="bullet bullet-build" aria-hidden="true" />
          {tx(ui.build, lang)}
        </h2>
        <ul className="rows">
          {build.map((item) => (
            <Row key={item.id} item={item} {...props} />
          ))}
          {[...earlier].reverse().map((item) => (
            <Row key={item.id} item={item} {...props} />
          ))}
        </ul>
        <h3 className="small-title">{tx(ui.smallBuilds, lang)}</h3>
        <ul className="small-builds">
          {smallBuilds.map((b) => (
            <li key={b.name}>
              {b.href ? (
                <a className="text-link" href={b.href} target="_blank" rel="noreferrer">
                  {b.name}
                </a>
              ) : (
                <strong>{b.name}</strong>
              )}
              <span>{tx(b.what, lang)}</span>
            </li>
          ))}
        </ul>
      </div>
      <div>
        <h2>
          <span className="bullet bullet-invest" aria-hidden="true" />
          {tx(ui.invest, lang)}
        </h2>
        <ul className="rows">
          {invest.map((item) => (
            <Row key={item.id} item={item} {...props} />
          ))}
        </ul>
      </div>
    </section>
  );
}
