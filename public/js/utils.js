/**
 * utils.js — Shared utility helpers used by all modules
 */
export const $ = s => document.querySelector(s);
export const $$ = s => document.querySelectorAll(s);

export const LS = {
  get(k) { try { return JSON.parse(localStorage.getItem('focusflow_' + k)) } catch { return null } },
  set(k, v) { localStorage.setItem('focusflow_' + k, JSON.stringify(v)) },
  clear() { Object.keys(localStorage).filter(k => k.startsWith('focusflow_')).forEach(k => localStorage.removeItem(k)) }
};

/** Returns today as YYYY-MM-DD */
export function todayStr() { return new Date().toISOString().slice(0, 10) }

/** Returns date string offset days from today */
export function dateOffset(d) { const t = new Date(); t.setDate(t.getDate() + d); return t.toISOString().slice(0, 10) }
