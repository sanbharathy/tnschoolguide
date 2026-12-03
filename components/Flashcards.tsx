"use client";

import { useState } from "react";
import type { Term } from "@/lib/markdown";

function shuffled<T>(a: T[]) {
  const b = [...a];
  for (let i = b.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [b[i], b[j]] = [b[j], b[i]];
  }
  return b;
}

/** Tap-to-flip word cards made from the chapter's own glossary table. */
export default function Flashcards({ terms }: { terms: Term[] }) {
  const [deck, setDeck] = useState<Term[] | null>(null);
  const [at, setAt] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const [known, setKnown] = useState(0);
  const [again, setAgain] = useState<Term[]>([]);

  function start(cards: Term[]) {
    setDeck(shuffled(cards));
    setAt(0);
    setFlipped(false);
    setKnown(0);
    setAgain([]);
  }
  function answer(knew: boolean) {
    if (!deck) return;
    if (knew) setKnown((k) => k + 1);
    else setAgain((a) => [...a, deck[at]]);
    setFlipped(false);
    setAt((i) => i + 1);
  }

  if (!deck) {
    return (
      <div className="cards-intro">
        <p>
          இப்பாடத்தின் {terms.length} கலைச்சொற்களை விளையாட்டாக நினைவில் நிறுத்துங்கள். அட்டையைத் தட்டினால் ஆங்கிலச்
          சொல்லும் பொருளும் தெரியும். <span lang="en">(Tap a card to flip it.)</span>
        </p>
        <button type="button" className="button big" onClick={() => start(terms)}>
          விளையாடத் தொடங்கு <span lang="en">(Start)</span>
        </button>
      </div>
    );
  }

  if (at >= deck.length) {
    return (
      <div className="cards-intro cards-end" aria-live="polite">
        <p className="cards-score">
          <span aria-hidden="true">★</span> {known}/{deck.length} சொற்கள் தெரியும்!
        </p>
        <div className="cards-actions">
          {again.length > 0 && (
            <button type="button" className="button big" onClick={() => start(again)}>
              தெரியாத {again.length} சொற்களை மீண்டும் பார்
            </button>
          )}
          <button type="button" className="button ghost" onClick={() => start(terms)}>
            முதலிலிருந்து <span lang="en">(Restart)</span>
          </button>
        </div>
      </div>
    );
  }

  const card = deck[at];
  return (
    <div className="flash">
      <p className="flash-count" aria-live="polite">
        அட்டை {at + 1} / {deck.length}
        <span className="flash-dots" aria-hidden="true">
          <span style={{ width: `${(at / deck.length) * 100}%` }} />
        </span>
      </p>
      <button
        type="button"
        className={flipped ? "flash-card is-flipped" : "flash-card"}
        onClick={() => setFlipped((f) => !f)}
        aria-label={flipped ? `${card.en}. ${card.meaning}. மீண்டும் தட்டினால் தமிழ்ச் சொல்.` : `${card.ta}. பொருள் காண தட்டவும்.`}
      >
        <span className="flash-face flash-front">
          <span className="flash-word">{card.ta}</span>
          <span className="flash-hint">தட்டிப் பார் 👆</span>
        </span>
        <span className="flash-face flash-back">
          <span className="flash-word" lang="en">{card.en}</span>
          {card.meaning && <span className="flash-meaning">{card.meaning}</span>}
        </span>
      </button>
      <div className="cards-actions">
        <button type="button" className="button ghost" onClick={() => answer(false)}>
          மீண்டும் பார்க்கணும் <span lang="en">(Again)</span>
        </button>
        <button type="button" className="button" onClick={() => answer(true)}>
          தெரியும் ✓ <span lang="en">(Know it)</span>
        </button>
      </div>
    </div>
  );
}
