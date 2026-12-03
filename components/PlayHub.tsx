"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import type { PlayListing } from "@/lib/quiz-types";

export default function PlayHub({ subjects }: { subjects: PlayListing[] }) {
  const [grade, setGrade] = useState("11");
  const [query, setQuery] = useState("");
  const [readyOnly, setReadyOnly] = useState(false);
  useEffect(() => {
    const requested = new URLSearchParams(window.location.search).get("class");
    if (requested && /^(?:[1-9]|1[0-2])$/.test(requested)) setGrade(requested);
  }, []);
  function pickGrade(id: string) {
    setGrade(id);
    const url = new URL(window.location.href);
    url.searchParams.set("class", id);
    window.history.replaceState(null, "", url);
  }
  const ready = subjects.filter((s) => s.questionCount > 0);
  const shown = subjects.filter((s) => s.cls === grade && (!readyOnly || s.questionCount > 0) && `${s.ta} ${s.en}`.toLowerCase().includes(query.toLowerCase()))
    .sort((a, b) => Number(b.questionCount > 0) - Number(a.questionCount > 0));
  const papers: Record<string, string> = { "10": "SSLC", "11": "HSE1", "12": "HSE2" };
  return <>
    <section className="play-hero">
      <div><p className="eyebrow">சின்ன முயற்சி. பெரிய புரிதல்.</p><h1>படித்து<span>விளையாடு<span aria-hidden="true"> ✦</span></span></h1>
        <p>ஒரு கேள்வி. ஒரு புதிய புரிதல்.<br />தவறான விடையும் அடுத்த முயற்சிக்கு உதவும்.</p>
        <p className="play-hero-en" lang="en">Try a question. Find your next “I get it!”</p>
      </div>
      <div className="play-ticket" aria-label={`${ready.length} subjects ready to play`}><span aria-hidden="true">★</span><strong>{ready.reduce((n, s) => n + s.questionCount, 0)}</strong><span>பயிற்சி வினாக்கள்</span><small>{ready.length} பாடங்களில் விளையாடலாம்</small></div>
    </section>
    <div className="play-mode-strip"><span>① விடையைத் தேர்ந்தெடு</span><span>② விளக்கத்தைப் புரிந்துகொள்</span><span>③ மீண்டும் முயன்று வெல்</span></div>
    <section aria-labelledby="pick-grade"><div className="section-head"><h2 id="pick-grade">உன் வகுப்பு எது?</h2><span className="muted small">Choose your class</span></div>
      <div className="play-grades">{Array.from({ length: 12 }, (_, i) => String(i + 1)).map((id) => <button key={id} type="button" aria-pressed={grade === id} onClick={() => pickGrade(id)}>{id}</button>)}</div>
    </section>
    <section aria-labelledby="pick-subject"><div className="section-head"><h2 id="pick-subject">வகுப்பு {grade} · ஒரு பாடத்தைத் தேர்ந்தெடு</h2></div>
      <div className="play-filters"><label><span className="visually-hidden">பாடத்தைத் தேடு (Search subject)</span><input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="பாடத்தைத் தேடு · Search subject" type="search" /></label>
        <label className="play-ready-toggle"><input type="checkbox" checked={readyOnly} onChange={(e) => setReadyOnly(e.target.checked)} /> விளையாடத் தயாரானவை</label></div>
      <div className="play-subject-grid">{shown.map((s) => <Link href={`/play/${s.cls}/${s.subject}/`} key={s.id} className={`play-subject-card hue-${s.subject}`}>
        <span className="play-card-top"><span aria-hidden="true">{s.questionCount ? "✦" : "✎"}</span><span className={s.questionCount ? "play-ready" : "play-pending"}>{s.draft ? "முன்னோட்டம்" : s.questionCount ? "விளையாடலாம்" : "தயாராகிறது"}</span></span>
        <h3>{s.ta}</h3><span className="muted small" lang="en">{s.en}</span>
        <span className="play-card-bottom">{s.questionCount ? `${s.questionCount} வினாக்கள்${s.exampleCount ? ` · ${s.exampleCount} தீர்வுகள்` : ""}` : "பாடநூல் பயிற்சி"}<span aria-hidden="true"> ↗</span></span>
      </Link>)}</div>
      {!shown.length && <p className="play-empty">இந்தத் தேர்வில் பாடங்கள் இல்லை. வேறு வகுப்பை அல்லது தேடலை முயற்சி செய்.</p>}
    </section>
    {papers[grade] && <section className="play-exam-panel"><div><p className="eyebrow">அடுத்த படி</p><h2>தேர்வுத் தாளில் முயற்சி செய்வோமா?</h2><p>2026 அரசுப் பொதுத் தேர்வு வினாத்தாள்கள் · தமிழ் &amp; English</p></div>
      <a className="button" href={`https://tnegadge.s3.ap-south-1.amazonaws.com/notification/questbank/${papers[grade]}_2026_Q.pdf`} target="_blank" rel="noopener noreferrer">வினாத்தாளைத் திற ↗</a>
    </section>}
    <p className="muted small">விளையாட்டு முன்னேற்றம் உன் உலாவியில் மட்டும் சேமிக்கப்படும். பெயர், மின்னஞ்சல், பதிவு எதுவும் தேவையில்லை.</p>
  </>;
}
