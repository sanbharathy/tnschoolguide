"use client";

import { useEffect } from "react";

/** One click listener for every tap-to-reveal answer inside the notes. */
export default function NotesInteractions() {
  useEffect(() => {
    document.documentElement.classList.add("js");
    function onClick(e: MouseEvent) {
      const btn = (e.target as HTMLElement).closest?.("button.ans");
      if (!btn) return;
      const open = btn.classList.toggle("open");
      btn.setAttribute("aria-expanded", String(open));
    }
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);
  return null;
}
