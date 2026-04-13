/**
 * Clock Module — Live clock and greeting
 */
import { $ } from '../utils.js';

const Clock = {
  init() { this.update(); setInterval(() => this.update(), 1000) },
  update() {
    const now = new Date(), h = now.getHours();
    const t = now.toLocaleTimeString('en-US', { hour12: false });
    $('#liveClock').textContent = t;
    let g, cls;
    if (h >= 5 && h < 12) { g = 'Good morning ☀️'; cls = 'time-morning' }
    else if (h >= 12 && h < 17) { g = 'Good afternoon 🌤'; cls = 'time-afternoon' }
    else if (h >= 17 && h < 21) { g = 'Good evening 🌙'; cls = 'time-evening' }
    else { g = 'Late night mode 🌑'; cls = 'time-night' }
    $('#greeting').textContent = g;
    document.body.className = document.body.className.replace(/time-\w+/g, '');
    if (!document.body.classList.contains(cls)) document.body.classList.add(cls);
  }
};

export default Clock;
