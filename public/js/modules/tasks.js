/**
 * Tasks Module — Task manager with Pomodoro counter
 */
import { $, LS } from '../utils.js';
import Stats from './stats.js';

const Tasks = {
  list: [], activeId: null,
  init() {
    this.list = LS.get('tasks') || [];
    this.activeId = LS.get('activeTask');
    this.renderAll();
    $('#taskInput').addEventListener('keydown', e => {
      if (e.key === 'Enter' && e.target.value.trim()) { this.add(e.target.value.trim()); e.target.value = '' }
    });
  },
  add(text) {
    this.list.push({ id: Date.now(), text, done: false, pomos: 0 });
    this.save(); this.renderAll();
  },
  toggle(id) {
    const t = this.list.find(x => x.id === id); if (!t) return;
    t.done = !t.done; this.save(); this.renderAll(); Stats.render();
    if (t.done) this.confetti();
  },
  remove(id) { this.list = this.list.filter(x => x.id !== id); this.save(); this.renderAll() },
  setActive(id) { this.activeId = id; LS.set('activeTask', id); this.renderAll() },
  incrementActive() {
    if (!this.activeId) return;
    const t = this.list.find(x => x.id === this.activeId);
    if (t) { t.pomos++; this.save(); this.renderAll() }
  },
  save() { LS.set('tasks', this.list) },
  renderAll() {
    const ul = $('#taskList'); ul.innerHTML = '';
    this.list.forEach(t => {
      const li = document.createElement('li');
      li.className = 'task-item' + (t.done ? ' completed' : '') + (t.id === this.activeId ? ' active' : '');
      li.innerHTML = `<input type="checkbox" ${t.done ? 'checked' : ''}><span class="task-text">${t.text}</span><span class="task-pomo">🍅${t.pomos}</span><button class="task-del">✕</button>`;
      li.querySelector('input').addEventListener('change', () => this.toggle(t.id));
      li.querySelector('.task-del').addEventListener('click', e => { e.stopPropagation(); this.remove(t.id) });
      li.addEventListener('click', e => { if (e.target.tagName !== 'INPUT' && !e.target.classList.contains('task-del')) this.setActive(t.id) });
      ul.appendChild(li);
    });
    const active = this.list.find(x => x.id === this.activeId);
    $('#timerActiveTask').textContent = active ? `🎯 ${active.text}` : 'No active task';
  },
  confetti() {
    const colors = ['#7c6af7', '#00c9a7', '#f5a623', '#e74c3c', '#3498db', '#f39c12'];
    for (let i = 0; i < 20; i++) {
      const p = document.createElement('div'); p.className = 'confetti-particle';
      p.style.left = Math.random() * window.innerWidth + 'px';
      p.style.top = Math.random() * window.innerHeight / 2 + 'px';
      p.style.background = colors[Math.floor(Math.random() * colors.length)];
      p.style.setProperty('--tx', (Math.random() - 0.5) * 200 + 'px');
      p.style.setProperty('--ty', Math.random() * 300 + 100 + 'px');
      p.style.setProperty('--tr', Math.random() * 720 + 'deg');
      document.body.appendChild(p); setTimeout(() => p.remove(), 1100);
    }
  }
};

export default Tasks;
