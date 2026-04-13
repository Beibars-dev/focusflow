/**
 * Workouts Module — Exercise tracker with Chart.js
 */
import { $, LS, todayStr } from '../utils.js';
import XP from './xp.js';

const Workouts = {
  chart: null,
  init() {
    this.list = LS.get('workouts') || [];
    this.render(); this.renderStats(); this.renderChart();
    $('#workoutAddBtn').addEventListener('click', () => $('#workoutForm').classList.toggle('show'));
    $('#wfSave').addEventListener('click', () => this.addExercise());
    $('#wfName').addEventListener('keydown', e => { if (e.key === 'Enter') this.addExercise() });
  },
  addExercise() {
    const name = $('#wfName').value.trim();
    if (!name) return;
    this.list.push({
      id: Date.now(), type: $('#wfType').value, name,
      sets: parseInt($('#wfSets').value) || 1,
      reps: parseInt($('#wfReps').value) || 1,
      weight: parseInt($('#wfWeight').value) || 0,
      date: todayStr()
    });
    this.save(); this.render(); this.renderStats(); this.renderChart();
    $('#wfName').value = ''; $('#wfSets').value = ''; $('#wfReps').value = ''; $('#wfWeight').value = '';
    XP.add(5);
  },
  remove(id) {
    this.list = this.list.filter(x => x.id !== id);
    this.save(); this.render(); this.renderStats(); this.renderChart();
  },
  save() { LS.set('workouts', this.list) },
  render() {
    const log = $('#workoutLog'); log.innerHTML = '';
    const today = todayStr();
    const todayList = this.list.filter(w => w.date === today);
    if (!todayList.length) { log.innerHTML = '<div style="font-size:.78rem;color:var(--text-dim);padding:8px 0">No exercises logged today. Click "+ Log Exercise" to start!</div>'; return }
    todayList.forEach(w => {
      const d = document.createElement('div'); d.className = 'workout-entry';
      const meta = w.weight ? `${w.sets}×${w.reps} · ${w.weight}kg` : `${w.sets}×${w.reps}`;
      d.innerHTML = `<div class="workout-icon">${w.type}</div><div class="workout-info"><div class="workout-name">${w.name}</div><div class="workout-meta">${meta}</div></div><button class="workout-del">✕</button>`;
      d.querySelector('.workout-del').addEventListener('click', () => this.remove(w.id));
      log.appendChild(d);
    });
  },
  renderStats() {
    const today = todayStr(); const todayList = this.list.filter(w => w.date === today);
    const totalSets = todayList.reduce((s, w) => s + w.sets, 0);
    const totalVol = todayList.reduce((s, w) => s + (w.sets * w.reps * Math.max(w.weight, 1)), 0);
    $('#workoutStats').innerHTML = `
      <div class="ws-card"><div class="ws-val">${todayList.length}</div><div class="ws-label">Exercises</div></div>
      <div class="ws-card"><div class="ws-val">${totalSets}</div><div class="ws-label">Total Sets</div></div>
      <div class="ws-card"><div class="ws-val">${totalVol.toLocaleString()}</div><div class="ws-label">Volume</div></div>
    `;
  },
  renderChart() {
    const labels = []; const data = [];
    for (let i = 6; i >= 0; i--) {
      const d = new Date(); d.setDate(d.getDate() - i);
      const ds = d.toISOString().slice(0, 10);
      labels.push(d.toLocaleDateString('en-US', { weekday: 'short' }));
      data.push(this.list.filter(w => w.date === ds).length);
    }
    if (this.chart) this.chart.destroy();
    const ctx = $('#workoutChart').getContext('2d');
    this.chart = new Chart(ctx, {
      type: 'bar',
      data: { labels, datasets: [{ label: 'Exercises', data, backgroundColor: 'rgba(0,201,167,0.5)', borderColor: '#00c9a7', borderWidth: 1, borderRadius: 6 }] },
      options: {
        responsive: true, maintainAspectRatio: false,
        plugins: { legend: { display: false } },
        scales: {
          x: { grid: { display: false }, ticks: { color: 'rgba(255,255,255,0.4)', font: { size: 10 } } },
          y: { beginAtZero: true, grid: { color: 'rgba(255,255,255,0.04)' }, ticks: { color: 'rgba(255,255,255,0.3)', font: { size: 10 }, stepSize: 1 } }
        }
      }
    });
  }
};

export default Workouts;
