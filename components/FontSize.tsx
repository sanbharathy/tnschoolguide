"use client";

const STEPS = [1, 1.12, 1.25];

export default function FontSize() {
  function cycle() {
    const root = document.documentElement;
    const now = Number(root.style.getPropertyValue("--fs")) || 1;
    const next = STEPS[(STEPS.findIndex((s) => Math.abs(s - now) < 0.01) + 1) % STEPS.length];
    root.style.setProperty("--fs", String(next));
    try {
      localStorage.setItem("tnsg:fs", String(next));
    } catch {}
  }
  return (
    <button type="button" className="icon-btn" onClick={cycle} aria-label="எழுத்து அளவை மாற்று (text size)">
      <span aria-hidden="true" className="fs-glyph">அ<small>அ</small></span>
    </button>
  );
}
