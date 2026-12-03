"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import type { SearchItem } from "@/lib/content";

const norm = (s: string) => s.normalize("NFC").toLowerCase();

export default function Search({ items }: { items: SearchItem[] }) {
  const [q, setQ] = useState("");
  const haystack = useMemo(
    () => items.map((it) => norm(`${it.ta} ${it.en} ${it.subjectTa} ${it.subjectEn} ${it.label}`)),
    [items],
  );
  const words = norm(q).split(/\s+/).filter(Boolean);
  const results = words.length
    ? items.filter((_, i) => words.every((w) => haystack[i].includes(w))).slice(0, 20)
    : [];

  return (
    <div className="search" id="search">
      <label htmlFor="search-input">பாடத்தைத் தேடுக <span lang="en">(Search chapters)</span></label>
      <input
        id="search-input"
        type="search"
        value={q}
        onChange={(e) => setQ(e.target.value)}
        placeholder="எ.கா: இயக்கவியல், Kinematics"
        autoComplete="off"
        enterKeyHint="search"
      />
      <div aria-live="polite">
        {words.length > 0 && results.length === 0 && (
          <p className="search-empty">
            பொருத்தமான பாடம் இல்லை. <span lang="en">(No chapter found.)</span>
          </p>
        )}
        {results.length > 0 && (
          <ul className="search-results">
            {results.map((r) => {
              const inner = (
                <>
                  <span className="search-title">{r.ta}</span>
                  <span className="search-sub" lang="en">{r.en}</span>
                  <span className="search-meta">
                    <span className={`dot hue-${r.hue}`} aria-hidden="true" />
                    வகுப்பு {r.cls} · {r.subjectTa} · {r.label}
                    {r.pending && <span className="badge">விரைவில் · PDF</span>}
                  </span>
                </>
              );
              return (
                <li key={r.href + r.ta}>
                  {r.pending ? (
                    <a href={r.href} target="_blank" rel="noopener noreferrer">{inner}</a>
                  ) : (
                    <Link href={r.href} prefetch={false}>{inner}</Link>
                  )}
                </li>
              );
            })}
          </ul>
        )}
      </div>
    </div>
  );
}
