"use client";
import { useEffect, useRef, useState } from "react";
import type { QuizBank, QuizQuestion, WorkedExample } from "@/lib/quiz-types";

function shuffled<T>(items: T[]): T[] {
  const out = [...items];
  for (let i = out.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [out[i], out[j]] = [out[j], out[i]]; }
  return out;
}
type Attempt = { question: QuizQuestion; order: number[] };
type Saved = { missed: string[]; best: number; played: number };
const emptySaved: Saved = { missed: [], best: 0, played: 0 };
function matchCandidates(questions: QuizQuestion[]) {
  const terms = new Set<string>(); const meanings = new Set<string>();
  return questions.filter((q) => {
    const meaning = q.options[q.answer];
    if (!q.term || meaning.length >= 180 || terms.has(q.term) || meanings.has(meaning)) return false;
    terms.add(q.term); meanings.add(meaning); return true;
  });
}

export default function QuizPlayer({ bank }: { bank: QuizBank }) {
  const [tab, setTab] = useState<"quiz" | "match" | "steps">("quiz");
  return <>
    <div className="play-tabs" role="group" aria-label="விளையாட்டைத் தேர்ந்தெடு">
      <button type="button" aria-pressed={tab === "quiz"} onClick={() => setTab("quiz")}>✦ வினா விளையாட்டு</button>
      {matchCandidates(bank.questions).length >= 4 && <button type="button" aria-pressed={tab === "match"} onClick={() => setTab("match")}>▦ பொருத்துக</button>}
      {bank.examples.length > 0 && <button type="button" aria-pressed={tab === "steps"} onClick={() => setTab("steps")}>✎ படிப்படியான தீர்வு</button>}
    </div>
    {tab === "quiz" && <QuestionGame bank={bank} />}
    {tab === "match" && <MatchGame questions={bank.questions.filter((q) => q.term)} />}
    {tab === "steps" && <StepGame examples={bank.examples} />}
  </>;
}

function QuestionGame({ bank }: { bank: QuizBank }) {
  const storageKey = `tnsg:quiz:${bank.id}`;
  const [saved, setSaved] = useState<Saved>(emptySaved);
  const [chapter, setChapter] = useState("all");
  const [mode, setMode] = useState<"learn" | "challenge">("learn");
  const [count, setCount] = useState(5);
  const [round, setRound] = useState<Attempt[] | null>(null);
  const [at, setAt] = useState(0);
  const [selected, setSelected] = useState<number | null>(null);
  const [checked, setChecked] = useState(false);
  const [hint, setHint] = useState(false);
  const [score, setScore] = useState(0);
  const [wrong, setWrong] = useState<QuizQuestion[]>([]);
  const [remaining, setRemaining] = useState<number | null>(null);
  const [finished, setFinished] = useState(false);
  const deadline = useRef<number | null>(null);
  const focus = useRef<HTMLHeadingElement>(null);
  const chapters = [...new Map(bank.questions.map((q) => [q.chapter, q.chapterTitle])).entries()];
  const missed = bank.questions.filter((q) => saved.missed.includes(q.id));

  useEffect(() => {
    const requested = new URLSearchParams(window.location.search).get("chapter");
    if (requested && bank.questions.some((q) => q.chapter === requested)) setChapter(requested);
    try {
      const value = JSON.parse(localStorage.getItem(storageKey) || "null");
      if (value && Array.isArray(value.missed)) setSaved({ missed: value.missed.filter((x: unknown) => typeof x === "string"), best: Number.isFinite(value.best) ? Math.max(0, Math.min(100, value.best)) : 0, played: Number.isFinite(value.played) ? Math.max(0, Math.floor(value.played)) : 0 });
    } catch { /* Play also works with disabled or damaged storage. */ }
  }, [storageKey]);
  function persist(value: Saved) { setSaved(value); try { localStorage.setItem(storageKey, JSON.stringify(value)); } catch { /* Storage is optional. */ } }
  useEffect(() => {
    if (!round || finished || remaining === null || remaining <= 0) return;
    const tick = () => { if (deadline.current !== null) setRemaining(Math.max(0, Math.ceil((deadline.current - Date.now()) / 1000))); };
    const timer = window.setInterval(tick, 1000);
    document.addEventListener("visibilitychange", tick);
    return () => { clearInterval(timer); document.removeEventListener("visibilitychange", tick); };
  }, [round, finished, remaining === null, remaining === 0]);
  useEffect(() => { if (round && !finished) focus.current?.focus(); }, [at, round, finished]);
  useEffect(() => { if (round && remaining === 0 && !finished) finish(); }, [remaining, round, finished]);

  function start(pool: QuizQuestion[]) {
    const selected = shuffled(pool).slice(0, count);
    if (!selected.length) return;
    setRound(selected.map((question) => ({ question, order: shuffled([0, 1, 2, 3]) })));
    setAt(0); setScore(0); setWrong([]); setSelected(null); setChecked(false); setHint(false); setFinished(false);
    deadline.current = mode === "challenge" ? Date.now() + selected.length * 60000 : null;
    setRemaining(mode === "challenge" ? selected.length * 60 : null);
  }
  function check() {
    if (!round || checked || selected === null) return;
    const question = round[at].question;
    const correct = selected === question.answer;
    if (correct) setScore((s) => s + 1); else setWrong((items) => [...items, question]);
    const ids = new Set(saved.missed);
    if (correct) ids.delete(question.id); else ids.add(question.id);
    persist({ ...saved, missed: [...ids] });
    setChecked(true);
  }
  function finish() {
    if (!round || finished) return;
    const pct = Math.round(score / round.length * 100);
    const unanswered = remaining === 0 ? round.slice(at + (checked ? 1 : 0)).map((r) => r.question) : [];
    const missed = new Set(saved.missed);
    unanswered.forEach((q) => missed.add(q.id));
    if (unanswered.length) setWrong((items) => [...items, ...unanswered]);
    persist({ ...saved, missed: [...missed], best: Math.max(saved.best, pct), played: saved.played + 1 });
    setFinished(true);
  }
  function next() {
    if (!round || !checked) return;
    if (at + 1 >= round.length) finish();
    else { setAt((n) => n + 1); setSelected(null); setChecked(false); setHint(false); }
  }

  if (!round) return <section className="quiz-setup">
    <div className="quiz-setup-main"><p className="eyebrow">உன்னால் முடியும்!</p><h2>ஐந்து கேள்விகளில் தொடங்கலாமா?</h2><p>முதலில் முயன்று பார். விடையுடன் விளக்கமும் கிடைக்கும்.</p>
      <div className="quiz-settings"><label>பாடப்பகுதி<select value={chapter} onChange={(e) => setChapter(e.target.value)}><option value="all">அனைத்துப் பகுதிகளும்</option>{chapters.map(([id, title]) => <option key={id} value={id}>{title}</option>)}</select></label>
        <label>எத்தனை வினாக்கள்?<select value={count} onChange={(e) => setCount(Number(e.target.value))}><option value={5}>5 · சின்ன முயற்சி</option><option value={10}>10 · இன்னும் கொஞ்சம்</option><option value={20}>20 · பெரிய சவால்</option></select></label></div>
      <p className="muted small">இந்தத் தேர்வில் {bank.questions.filter((q) => chapter === "all" || q.chapter === chapter).length} வினாக்கள் உள்ளன.</p>
      <div className="quiz-mode-choice" role="group" aria-label="பயிற்சி முறை"><button type="button" aria-pressed={mode === "learn"} onClick={() => setMode("learn")}>☀ நிதானமாகக் கற்றல் <small>நேர வரம்பு இல்லை</small></button><button type="button" aria-pressed={mode === "challenge"} onClick={() => setMode("challenge")}>◷ நேரச் சவால் <small>ஒரு வினாவுக்கு ஒரு நிமிடம்</small></button></div>
      <button className="button big" type="button" onClick={() => start(bank.questions.filter((q) => chapter === "all" || q.chapter === chapter))}>விளையாடத் தொடங்கு →</button>
    </div><aside className="quiz-progress-ticket"><span aria-hidden="true">★</span><strong>{saved.best}%</strong><p>உன் சிறந்த முயற்சி</p><small>{saved.played} சுற்றுகள் முடிந்தன</small><button type="button" className="button ghost" disabled={!missed.length} onClick={() => start(missed)}>மீண்டும் பார்க்க · {missed.length}</button></aside>
  </section>;

  const expired = remaining === 0;
  if (finished || expired) return <section className="quiz-result" aria-live="polite"><span className="quiz-result-star" aria-hidden="true">✦</span><p className="eyebrow">{expired ? "நேரச் சவால் முடிந்தது" : "ஒரு படி முன்னேறிவிட்டாய்!"}</p><h2>{score}<span> / {round.length}</span></h2>
    <p>{score === round.length ? "அருமை! இந்தச் சுற்றில் எல்லா விடைகளும் சரி." : "முயற்சிதான் முக்கியம். தெரியாததை இப்போது தெரிந்துகொள்ளலாம்."}</p>
    {expired && !finished && <button type="button" className="button ghost" onClick={finish}>இந்த முயற்சியைச் சேமி</button>}
    <div className="cards-actions">{wrong.length > 0 && <button className="button" type="button" onClick={() => start(wrong)}>தவறிய {wrong.length} வினாக்களை மீண்டும் முயல்</button>}
      <button className="button ghost" type="button" onClick={() => { setRound(null); setRemaining(null); }}>வேறு சுற்றைத் தேர்ந்தெடு</button></div>
    {(wrong.length > 0 || expired) && <div className="quiz-review-list"><h3>புரிந்துகொண்டு மீண்டும் முயல்</h3>{round.filter((r, i) => wrong.some((q) => q.id === r.question.id) || (expired && (i > at || i === at && !checked))).map(({ question: q }) => <details key={q.id}><summary>{q.prompt}</summary><p><strong>{q.options[q.answer]}</strong></p><p>{q.explanation}</p><SourceLink source={q.source} /></details>)}</div>}
  </section>;

  const item = round[at]; const q = item.question;
  return <section className="quiz-board">
    <div className="quiz-board-top"><span>வினா {at + 1} / {round.length}</span><span>{score} சரியான விடைகள்</span>{remaining !== null && <span className={remaining < 30 ? "quiz-timer urgent" : "quiz-timer"} aria-label="மீதமுள்ள நேரம்">◷ {Math.floor(remaining / 60)}:{String(remaining % 60).padStart(2, "0")}</span>}</div>
    <div className="quiz-track" role="progressbar" aria-label="சுற்றின் முன்னேற்றம்" aria-valuemin={0} aria-valuemax={round.length} aria-valuenow={at + (checked ? 1 : 0)}><span style={{ width: `${(at + (checked ? 1 : 0)) / round.length * 100}%` }} /></div>
    <div className="quiz-question-card" data-question-id={q.id}><p className="eyebrow">{q.chapterTitle}</p><h2 ref={focus} tabIndex={-1}>{q.prompt}</h2>
      <div className="quiz-options" role="radiogroup" aria-label="ஒரு விடையைத் தேர்ந்தெடு" onKeyDown={(event) => {
        if (checked || !["ArrowRight", "ArrowDown", "ArrowLeft", "ArrowUp"].includes(event.key)) return;
        event.preventDefault();
        const current = selected === null ? 0 : item.order.indexOf(selected);
        const index = (current + (["ArrowRight", "ArrowDown"].includes(event.key) ? 1 : 3)) % 4;
        setSelected(item.order[index]);
        event.currentTarget.querySelectorAll<HTMLButtonElement>("[role=radio]")[index]?.focus();
      }}>{item.order.map((original, i) => <button key={original} type="button" role="radio" aria-checked={selected === original} tabIndex={selected === original || selected === null && i === 0 ? 0 : -1} disabled={checked} onClick={() => setSelected(original)} className={`quiz-option${selected === original ? " selected" : ""}${checked && original === q.answer ? " correct" : ""}${checked && selected === original && original !== q.answer ? " incorrect" : ""}`}><span className="quiz-option-letter">{"ABCD"[i]}</span><span>{q.options[original]}</span>{checked && original === q.answer && <span aria-label="சரியான விடை">✓</span>}{checked && selected === original && original !== q.answer && <span aria-label="தவறான விடை">↻</span>}</button>)}</div>
      {!checked && <div className="quiz-actions"><button className="button" type="button" disabled={selected === null} onClick={check}>விடையைச் சரிபார் ✓</button><button className="quiz-hint-button" type="button" aria-expanded={hint} onClick={() => setHint(!hint)}>ஒரு குறிப்பு வேண்டுமா?</button></div>}
      {hint && !checked && <p className="quiz-hint">✎ {q.hint}</p>}
      {checked && <div className="quiz-feedback" role="status"><h3>{selected === q.answer ? "சரியான விடை! ✦" : "பரவாயில்லை. காரணத்தைப் பார்ப்போம்."}</h3><p>{q.explanation}</p><SourceLink source={q.source} /><button className="button" type="button" onClick={next}>{at + 1 < round.length ? "அடுத்த வினா →" : "என் முடிவைப் பார் ★"}</button></div>}
    </div><button className="quiz-exit" type="button" onClick={() => { setRound(null); setRemaining(null); }}>← சுற்றை மாற்று</button>
  </section>;
}

function SourceLink({ source }: { source: { label: string; url: string } }) {
  const external = source.url.startsWith("https://");
  return <a className="quiz-source" href={source.url} target={external ? "_blank" : undefined} rel={external ? "noopener noreferrer" : undefined}>பாடத்தில் பார் ↗ <span>{source.label}</span></a>;
}

function MatchGame({ questions }: { questions: QuizQuestion[] }) {
  const [deck, setDeck] = useState<QuizQuestion[]>([]);
  const [right, setRight] = useState<QuizQuestion[]>([]);
  const [chosen, setChosen] = useState<string | null>(null);
  const [found, setFound] = useState<string[]>([]);
  const [feedback, setFeedback] = useState("");
  function start() {
    const unique = matchCandidates(questions);
    const cards = shuffled(unique).slice(0, 4);
    setDeck(cards); setRight(shuffled(cards)); setFound([]); setChosen(null); setFeedback("");
  }
  if (!deck.length) return <section className="quiz-setup"><div className="quiz-setup-main"><p className="eyebrow">இரண்டு பக்கங்கள். ஒரே பொருள்.</p><h2>சொல்லையும் பொருளையும் பொருத்து</h2><p>இடப்புறத்தில் ஒரு சொல்லைத் தட்டி, வலப்புறத்தில் அதன் பொருளைத் தேர்ந்தெடு.</p><button type="button" className="button big" onClick={start}>4 பொருத்தங்களைக் கண்டுபிடி →</button></div></section>;
  return <section className="match-board"><div className="section-head"><h2>பொருத்துக</h2><strong>{found.length} / {deck.length} ✓</strong></div><div className="match-columns"><div aria-label="சொற்கள்">{deck.map((q) => <button type="button" key={q.id} disabled={found.includes(q.id)} aria-pressed={chosen === q.id} className={found.includes(q.id) ? "matched" : chosen === q.id ? "selected" : ""} onClick={() => { setChosen(q.id); setFeedback(""); }}>{q.term}{found.includes(q.id) && " ✓"}</button>)}</div>
    <div aria-label="பொருள்கள்">{right.map((q) => <button type="button" key={q.id} disabled={!chosen || found.includes(q.id)} className={found.includes(q.id) ? "matched" : ""} onClick={() => { if (chosen === q.id) { setFound((x) => [...x, q.id]); setChosen(null); setFeedback("சரியான பொருத்தம்! ✦"); } else setFeedback("இன்னொரு பொருளை முயன்று பார்."); }}>{q.options[q.answer]}{found.includes(q.id) && " ✓"}</button>)}</div></div>
    <p className="match-feedback" role="status">{found.length === deck.length ? "அனைத்தையும் பொருத்திவிட்டாய்! ★" : feedback || "முதலில் ஒரு சொல்லைத் தேர்ந்தெடு."}</p><button className="button ghost" type="button" onClick={start}>புதிய சொற்களுடன் மீண்டும் ↻</button></section>;
}

function StepGame({ examples }: { examples: WorkedExample[] }) {
  const [at, setAt] = useState(0); const [visible, setVisible] = useState(0);
  const e = examples[at];
  return <section className="step-board"><p className="eyebrow">முதலில் நீ முயன்று பார்</p><h2>ஒரு படியாகப் புரிந்துகொள்வோம்</h2>
    <label className="step-select">எடுத்துக்காட்டு<select value={at} onChange={(event) => { setAt(Number(event.target.value)); setVisible(0); }}>{examples.map((item, i) => <option key={item.id} value={i}>{item.chapterTitle} · {item.title.slice(0, 90)}</option>)}</select></label>
    <div className="step-question"><h3>{e.title}</h3><SourceLink source={e.source} /></div>
    <ol className="step-list">{e.steps.slice(0, visible).map((s, i) => <li key={i}><span>{i + 1}</span><p>{s}</p></li>)}</ol>
    {visible < e.steps.length ? <button type="button" className="button" onClick={() => setVisible((n) => n + 1)}>{visible ? "அடுத்த படியைப் பார் →" : "முதல் படியைப் பார் →"}</button> : <div className="quiz-feedback" role="status"><h3>தீர்வைப் புரிந்துகொண்டாயா? ✦</h3>{e.answer && <p><strong>விடை: {e.answer}</strong></p>}<button type="button" className="button ghost" onClick={() => setVisible(0)}>மறைத்து மீண்டும் முயல் ↻</button></div>}
  </section>;
}
