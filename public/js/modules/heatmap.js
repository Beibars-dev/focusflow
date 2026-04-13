/**
 * Heatmap Module — 7x7 activity grid
 */
import { $, LS, todayStr } from '../utils.js';

const Heatmap = {
  init() { this.render() },
  render() {
    const grid = $('#heatmapGrid'); grid.innerHTML = '';
    const daily = LS.get('daily') || {};
    const days = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
    const today = todayStr();
    for (let i = 48; i >= 0; i--) {
      const d = new Date(); d.setDate(d.getDate() - i);
      const ds = d.toISOString().slice(0, 10);
      const s = (daily[ds] || {}).sessions || 0;
      const cell = document.createElement('div');
      let lvl = '';
      if (s >= 6) lvl = 'l4'; else if (s >= 4) lvl = 'l3'; else if (s >= 2) lvl = 'l2'; else if (s >= 1) lvl = 'l1';
      cell.className = 'heatmap-cell ' + lvl + (ds === today ? ' today' : '');
      const dn = days[d.getDay()];
      const mn = d.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
      cell.innerHTML = `<div class="heatmap-tooltip">${dn} ${mn} — ${s} sessions</div>`;
      grid.appendChild(cell);
    }
  }
};

export default Heatmap;
