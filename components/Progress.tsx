"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { rememberLastRead, useDone, useLastRead, type LastRead } from "@/lib/progress";

/** Small star stamp on a chapter row once the student marks it done. */
export function DoneMark({ id }: { id: string }) {
  const { done } = useDone();
  if (!done.has(id)) return null;
  return (
    <span className="stamp" title="படித்து முடித்தது">
      <span aria-hidden="true">★</span>
      <span className="visually-hidden">படித்து முடித்தது (done)</span>
    </span>
  );
}

export function SubjectProgress({ ids, compact }: { ids: string[]; compact?: boolean }) {
  const { done } = useDone();
  const n = ids.filter((id) => done.has(id)).length;
  if (compact && n === 0) return null;
  const pct = ids.length ? Math.round((n / ids.length) * 100) : 0;
  return (
    <span className={compact ? "meter compact" : "meter"}>
      <span className="meter-track" aria-hidden="true">
        <span className="meter-fill" style={{ width: `${pct}%` }} />
      </span>
      <span className="meter-text">
        {n}/{ids.length} முடிந்தது{n > 0 && n === ids.length ? " 🎉" : ""}
      </span>
    </span>
  );
}

const CONFETTI = Array.from({ length: 16 }, (_, i) => i);

export function MarkDone({ id, nextHref, nextTitle }: { id: string; nextHref?: string; nextTitle?: string }) {
  const { done, toggle } = useDone();
  const [burst, setBurst] = useState(false);
  const isDone = done.has(id);
  return (
    <div className={isDone ? "finish is-done" : "finish"}>
      <button
        type="button"
        className="button big"
        aria-pressed={isDone}
        onClick={() => {
          if (!isDone) {
            setBurst(true);
            setTimeout(() => setBurst(false), 1400);
          }
          toggle(id);
        }}
      >
        {isDone ? "★ படித்து முடித்தேன்!" : "இந்தப் பாடத்தைப் படித்து முடித்தேன்"}
        <span lang="en">{isDone ? " (Done. Tap to undo)" : " (Mark as done)"}</span>
      </button>
      {burst && (
        <span className="confetti" aria-hidden="true">
          {CONFETTI.map((i) => <i key={i} style={{ ["--i" as string]: i }} />)}
        </span>
      )}
      {isDone && nextHref && (
        <p className="finish-next">
          அருமை! அடுத்து: <Link href={nextHref} prefetch={false}>{nextTitle} →</Link>
        </p>
      )}
    </div>
  );
}

/** Remembers the chapter being read so the home page can offer "continue". */
export function RememberChapter(props: LastRead) {
  const { href, title, subject, label, hue } = props;
  useEffect(() => {
    rememberLastRead({ href, title, subject, label, hue });
  }, [href, title, subject, label, hue]);
  return null;
}

export function ContinueCard() {
  const last = useLastRead();
  const { done } = useDone();
  if (!last) return null;
  return (
    <Link href={last.href} prefetch={false} className={`continue hue-${last.hue}`}>
      <span className="continue-kicker">
        தொடர்ந்து படி <span lang="en">Continue reading</span>
      </span>
      <span className="continue-title">{last.title}</span>
      <span className="continue-meta">
        {last.subject} · {last.label}
        {done.size > 0 && <> · இதுவரை {done.size} {done.size === 1 ? "பாடம் முடிந்தது" : "பாடங்கள் முடிந்தன"} ★</>}
      </span>
      <span className="continue-arrow" aria-hidden="true">→</span>
    </Link>
  );
}

export function Greeting() {
  const [text, setText] = useState("வணக்கம்!");
  useEffect(() => {
    const h = new Date().getHours();
    setText(h < 12 ? "காலை வணக்கம்!" : h < 17 ? "மதிய வணக்கம்!" : "மாலை வணக்கம்!");
  }, []);
  return <span className="greeting">{text} <span aria-hidden="true">👋</span></span>;
}
