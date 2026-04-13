/**
 * Stats Module — Session stats and streak tracking
 */
import { $, LS, todayStr } from '../utils.js';

const Stats = {
  init() { this.render() },
  addSession() {
    const today = todayStr();
    let daily = LS.get('daily') || {};
    if (!daily[today]) daily[today] = { sessions: 0, minutes: 0 };
    daily[today].sessions++; daily[today].minutes += 25;
    LS.set('daily', daily);
    let streak = this.calcStreak(daily); LS.set('streak', streak);
    this.render();
  },
  calcStreak(daily) {
    let s = 0, d = new Date();
    while (true) {
      const ds = d.toISOString().slice(0, 10);
      if (daily[ds] && daily[ds].sessions > 0) s++;
      else break;
      d.setDate(d.getDate() - 1);
    }
    return s;
  },
  render() {
    const daily = LS.get('daily') || {}, today = todayStr();
    const td = daily[today] || { sessions: 0, minutes: 0 };
    const tasks = LS.get('tasks') || [];
    const done = tasks.filter(t => t.done).length;
    const streak = LS.get('streak') || 0;
    $('#statSessions').textContent = td.sessions;
    $('#statStreak').textContent = streak;
    $('#statTasks').textContent = done;
    $('#statMinutes').textContent = td.minutes;
  }
};

export default Stats;
