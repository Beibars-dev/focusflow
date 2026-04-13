/**
 * Weather Module — wttr.in API integration
 */
import { $ } from '../utils.js';

const Weather = {
  init() { this.fetch() },
  async fetch() {
    try {
      const r = await fetch('https://wttr.in/?format=j1');
      if (!r.ok) return;
      const d = await r.json();
      const cur = d.current_condition[0];
      const area = d.nearest_area[0];
      const temp = cur.temp_C;
      const desc = cur.weatherDesc[0].value;
      const code = parseInt(cur.weatherCode);
      const icon = this.getIcon(code);
      const city = area.areaName[0].value + ', ' + area.country[0].value;
      $('#weatherWidget').style.display = 'flex';
      $('#weatherIcon').textContent = icon;
      $('#weatherTemp').textContent = `${temp}°C · ${desc}`;
      $('#weatherLoc').textContent = city;
      $('#weatherTip').textContent = this.getTip(temp, code);
    } catch {}
  },
  getIcon(code) {
    if (code <= 113) return '☀️'; if (code <= 176) return '🌤'; if (code <= 200) return '⛅';
    if (code <= 230) return '🌧'; if (code <= 320) return '🌨'; if (code <= 395) return '⛈'; return '🌥';
  },
  getTip(temp, code) {
    if (temp > 30) return '🔥 Hot outside — stay cool and hydrated while focusing!';
    if (temp < 5) return '🧣 Cold day — perfect for deep indoor focus sessions!';
    if (code > 200) return '🌧 Rainy vibes — ideal weather for concentration!';
    if (code <= 113) return '☀️ Beautiful day — take your break outside!';
    return '🌿 Nice weather — balance indoor work with fresh air breaks!';
  }
};

export default Weather;
