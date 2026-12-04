import { useCallback, useEffect, useState } from "react";
import { profile, writing, about, links, ui } from "./content.js";
import { tx, toMs, ym } from "./lib.js";
import DotText from "./components/DotText.jsx";
import Timeline from "./components/Timeline.jsx";
import TrackLists from "./components/TrackLists.jsx";
import Tiles from "./components/Tiles.jsx";

// Chinese has no spaces, so a long headline can break in the middle of a word.
// Splitting after each comma lets it wrap only between clauses.
const clauses = (text) => text.split(/(?<=[，、；])/);

function initialLang() {
  try {
    const saved = window.localStorage.getItem("lang");
    if (saved === "zh" || saved === "en") return saved;
  } catch {
    // Storage can be unavailable; fall through to the browser language.
  }
  return (navigator.language || "zh").toLowerCase().startsWith("zh") ? "zh" : "en";
}

export default function App() {
  const [lang, setLang] = useState(initialLang);
  const [selectedId, setSelectedId] = useState("cec");
  const [previewId, setPreviewId] = useState(null);
  const currentId = previewId ?? selectedId;

  useEffect(() => {
    document.documentElement.lang = lang === "zh" ? "zh-CN" : "en";
    try {
      window.localStorage.setItem("lang", lang);
    } catch {
      // Not being able to remember the language is fine.
    }
  }, [lang]);

  const select = useCallback((id, scroll = false) => {
    setSelectedId(id);
    setPreviewId(null);
    if (scroll) document.getElementById("timeline")?.scrollIntoView({ block: "start" });
  }, []);

  const shared = { lang, currentId, selectedId, onPreview: setPreviewId, onSelect: select };
  const posts = [...writing].sort((a, b) => toMs(b.date) - toMs(a.date));

  return (
    <div className="shell">
      <a className="skip-link" href="#main">
        {tx(ui.skip, lang)}
      </a>

      <header className="top">
        <a className="wordmark" href="#top">
          {profile.name}
          <span>{profile.nameZh}</span>
        </a>
        <nav className="top-nav" aria-label={lang === "zh" ? "页面导航" : "Page"}>
          <a href="#writing">{tx(ui.writingTitle, lang)}</a>
          <a href="#about">{tx(ui.aboutTitle, lang)}</a>
          <a href="#contact">{tx(ui.contactTitle, lang)}</a>
          <button type="button" className="lang" onClick={() => setLang(lang === "zh" ? "en" : "zh")} aria-label={tx(ui.langLabel, lang)}>
            {tx(ui.langButton, lang)}
          </button>
        </nav>
      </header>

      <main id="main">
        <section className="hero" id="top">
          <img
            className="avatar"
            src={profile.portrait}
            alt={lang === "zh" ? "Tom Wang 的头像" : "Portrait of Tom Wang"}
            width="208"
            height="234"
          />
          <div>
            <h1>
              {clauses(tx(profile.headline, lang)).map((part) => (
                <span key={part}>{part}</span>
              ))}
            </h1>
            <p className="bio">{tx(profile.bio, lang)}</p>
          </div>
        </section>

        <Timeline {...shared} />
        <TrackLists {...shared} />
        <Tiles lang={lang} onSelect={select} />

        <section className="section" id="writing" aria-labelledby="writing-title">
          <h2 id="writing-title">{tx(ui.writingTitle, lang)}</h2>
          <ul className="posts">
            {posts.map((post) => (
              <li key={post.id}>
                <span className="post-when">
                  <DotText text={ym(toMs(post.date))} />
                </span>
                <div>
                  <p className="post-title">
                    {post.link ? (
                      <a className="text-link" href={post.link.href} target="_blank" rel="noreferrer">
                        {tx(post.title, lang)}
                      </a>
                    ) : (
                      tx(post.title, lang)
                    )}
                  </p>
                  <p className="post-blurb">{tx(post.blurb, lang)}</p>
                  <p className="post-venue">{tx(post.venue, lang)}</p>
                </div>
              </li>
            ))}
          </ul>
          <p className="xhs">
            {tx(ui.xhsNote, lang)}{" "}
            <a className="text-link" href={links.xhs} target="_blank" rel="noreferrer">
              {tx(ui.xhs, lang)}
            </a>
          </p>
        </section>

        <section className="section about" id="about" aria-labelledby="about-title">
          <div>
            <h2 id="about-title">{tx(ui.aboutTitle, lang)}</h2>
            <p className="about-text">{tx(about.text, lang)}</p>
            <ul className="edu">
              {about.education.map((row) => (
                <li key={tx(row.what, "en")}>
                  <span>{tx(row.what, lang)}</span>
                  {row.when && <DotText text={row.when} />}
                </li>
              ))}
            </ul>
          </div>
          <div id="contact">
            <h2>{tx(ui.contactTitle, lang)}</h2>
            <p className="about-text">{tx(ui.contactText, lang)}</p>
            <ul className="contact">
              <li>
                <span>{tx(ui.email, lang)}</span>
                <a className="text-link" href={`mailto:${links.email}`}>
                  {links.email}
                </a>
              </li>
              <li>
                <span>LinkedIn</span>
                <a className="text-link" href={links.linkedin} target="_blank" rel="noreferrer">
                  in/tomwang111
                </a>
              </li>
              <li>
                <span>{lang === "zh" ? "小红书" : "Xiaohongshu"}</span>
                <a className="text-link" href={links.xhs} target="_blank" rel="noreferrer">
                  @野蛮人Tom
                </a>
              </li>
            </ul>
          </div>
        </section>
      </main>

      <footer className="foot">
        <span>© {new Date().getFullYear()} Tom Wang</span>
        <a href="llms.txt">llms.txt</a>
        <a href={links.repo} target="_blank" rel="noreferrer">
          {tx(ui.source, lang)}
        </a>
      </footer>
    </div>
  );
}
