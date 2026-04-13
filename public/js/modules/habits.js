/**
 * Habits Module — Daily habit tracker with add/remove
 */
import { $, LS, todayStr, dateOffset } from '../utils.js';

const Habits = {
  defaults: ['Drink water 💧', 'Exercise 🏃', 'Read 📖', 'Meditate 🧘', 'No phone before bed 📵'],
  init() {
    const today = todayStr();
    let data = LS.get('habits');
    if (!data) data = this.defaults.map(n => ({ name: n, streak: 0, lastDone: null }));
    data.forEach(h => { if (h.lastDone && h.lastDone !== today && h.lastDone !== dateOffset(-1)) h.doneToday = false });
    data.forEach(h => { h.doneToday = h.lastDone === today });
    LS.set('habits', data); this.render();
    $('#habitInput').addEventListener('keydown', e => {
      if (e.key === 'Enter' && e.target.value.trim()) { this.add(e.target.value.trim()); e.target.value = '' }
    });
  },
  add(name) {
    const data = LS.get('habits') || [];
    data.push({ name, streak: 0, lastDone: null, doneToday: false });
    LS.set('habits', data); this.render();
  },
  remove(i) {
    const data = LS.get('habits') || [];
    data.splice(i, 1);
    LS.set('habits', data); this.render();
  },
  toggle(i) {
    const data = LS.get('habits'), today = todayStr();
    if (!data[i].doneToday) {
      const yesterday = dateOffset(-1);
      if (data[i].lastDone === yesterday || data[i].lastDone === today) data[i].streak++;
      else data[i].streak = 1;
      data[i].lastDone = today; data[i].doneToday = true;
    } else {
      data[i].streak = Math.max(0, data[i].streak - 1);
      data[i].doneToday = false; data[i].lastDone = null;
    }
    LS.set('habits', data); this.render();
  },
  render() {
    const wrap = $('#habitsList'), data = LS.get('habits') || []; wrap.innerHTML = '';
    data.forEach((h, i) => {
      const d = document.createElement('div'); d.className = 'habit-item';
      d.innerHTML = `<button class="habit-check ${h.doneToday ? 'done' : ''}">✓</button><span class="habit-name">${h.name}</span><span class="habit-streak">🔥 ${h.streak}d</span><button class="task-del habit-del-btn">✕</button>`;
      d.querySelector('.habit-check').addEventListener('click', () => this.toggle(i));
      d.querySelector('.habit-del-btn').addEventListener('click', () => this.remove(i));
      wrap.appendChild(d);
    });
  }
};

export default Habits;
