/**
 * XP & Level System Module
 */
import { $, LS } from '../utils.js';

const XP = {
  titles: ['Focus Novice','Focus Apprentice','Focus Warrior','Focus Master','Focus Legend','Focus Sage','Grand Focus'],
  init() { this.render() },
  getData() { return LS.get('xp') || { total: 0 } },
  add(n) { const d = this.getData(); d.total += n; LS.set('xp', d); this.render() },
  render() {
    const d = this.getData(), lv = Math.floor(d.total / 100), xpInLv = d.total % 100;
    const title = this.titles[Math.min(lv, this.titles.length - 1)];
    $('#xpLevel').textContent = `🎯 ${title} Lv. ${lv + 1}`;
    $('#xpFill').style.width = xpInLv + '%';
    $('#xpText').textContent = `${xpInLv} / 100 XP`;
  }
};

export default XP;
