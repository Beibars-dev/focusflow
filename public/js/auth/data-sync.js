/**
 * DataSync Module — Syncs localStorage ↔ server database
 */
import { LS } from '../utils.js';
import Auth from './auth.js';

const DataSync = {
  keys: ['tasks', 'activeTask', 'habits', 'daily', 'streak', 'xp', 'seeded', 'workouts'],
  timer: null,
  init() {
    this.timer = setInterval(() => this.save(), 30000);
    window.addEventListener('beforeunload', () => this.save());
  },
  async load() {
    try {
      const r = await fetch('/api/data'); if (!r.ok) return;
      const { data } = await r.json();
      if (data) {
        this.keys.forEach(k => { if (data[k] !== undefined) LS.set(k, data[k]) });
      }
    } catch {}
  },
  async save() {
    if (!Auth.user) return;
    const data = {};
    this.keys.forEach(k => { const v = LS.get(k); if (v !== null) data[k] = v });
    try {
      await fetch('/api/data', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ data }) });
    } catch {}
  }
};

export default DataSync;
