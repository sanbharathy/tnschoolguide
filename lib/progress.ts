"use client";

import { useSyncExternalStore } from "react";

// Reading progress lives only in the student's own browser. No account, no server.
const DONE = "tnsg:done";
const LAST = "tnsg:last";
const EVENT = "tnsg-change";

function get(key: string) {
  try {
    return localStorage.getItem(key) ?? "";
  } catch {
    return "";
  }
}
function set(key: string, value: string) {
  try {
    localStorage.setItem(key, value);
  } catch {}
  window.dispatchEvent(new Event(EVENT));
}
function subscribe(cb: () => void) {
  window.addEventListener("storage", cb);
  window.addEventListener(EVENT, cb);
  return () => {
    window.removeEventListener("storage", cb);
    window.removeEventListener(EVENT, cb);
  };
}
function useStored(key: string) {
  return useSyncExternalStore(subscribe, () => get(key), () => "");
}
function parse<T>(raw: string, fallback: T): T {
  try {
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}

export function useDone() {
  const list = parse<string[]>(useStored(DONE), []);
  const done = new Set(list);
  const toggle = (id: string) => {
    const next = new Set(parse<string[]>(get(DONE), []));
    if (next.has(id)) next.delete(id);
    else next.add(id);
    set(DONE, JSON.stringify([...next]));
  };
  return { done, toggle };
}

export type LastRead = { href: string; title: string; subject: string; label: string; hue: string };

export function useLastRead() {
  return parse<LastRead | null>(useStored(LAST), null);
}
export function rememberLastRead(v: LastRead) {
  set(LAST, JSON.stringify(v));
}
