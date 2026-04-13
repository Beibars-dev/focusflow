/**
 * Auth Module — Login/Register with session management
 */
import { $, LS } from '../utils.js';
import DataSync from './data-sync.js';
import { startApp } from '../app.js';

const Auth = {
  mode: 'login', user: null,
  init() {
    this.form = $('#authForm');
    this.overlay = $('#authOverlay');
    this.errorEl = $('#authError');
    this.emailInput = $('#authEmail');
    this.checkSession();
    $('#authToggle').addEventListener('click', e => { e.preventDefault(); this.toggleMode() });
    this.form.addEventListener('submit', e => { e.preventDefault(); this.submit() });
    $('#logoutBtn').addEventListener('click', () => this.logout());
  },
  async checkSession() {
    try {
      const r = await fetch('/api/me');
      if (r.ok) { const d = await r.json(); this.onLogin(d.user); return }
    } catch {}
    this.overlay.classList.remove('hidden');
  },
  toggleMode() {
    this.mode = this.mode === 'login' ? 'register' : 'login';
    this.errorEl.textContent = '';
    if (this.mode === 'register') {
      $('#authTitle').textContent = 'Create Account';
      $('#authSubtitle').textContent = 'Start your productivity journey';
      $('#authSubmit').textContent = 'Create Account';
      this.emailInput.classList.remove('hidden'); this.emailInput.required = true;
      $('#authSwitch').innerHTML = 'Already have an account? <a id="authToggle">Sign in</a>';
    } else {
      $('#authTitle').textContent = 'Welcome to FocusFlow';
      $('#authSubtitle').textContent = 'Sign in to sync your progress';
      $('#authSubmit').textContent = 'Sign In';
      this.emailInput.classList.add('hidden'); this.emailInput.required = false;
      $('#authSwitch').innerHTML = 'Don\'t have an account? <a id="authToggle">Create one</a>';
    }
    $('#authToggle').addEventListener('click', e => { e.preventDefault(); this.toggleMode() });
  },
  async submit() {
    const btn = $('#authSubmit'); btn.disabled = true;
    this.errorEl.textContent = '';
    const body = { username: $('#authUsername').value, password: $('#authPassword').value };
    if (this.mode === 'register') body.email = $('#authEmail').value;
    try {
      const r = await fetch('/api/' + (this.mode === 'login' ? 'login' : 'register'), {
        method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body)
      });
      const d = await r.json();
      if (!r.ok) throw new Error(d.error || 'Something went wrong');
      this.onLogin(d.user);
    } catch (e) { this.errorEl.textContent = e.message }
    finally { btn.disabled = false }
  },
  async onLogin(user) {
    this.user = user;
    this.overlay.classList.add('hidden');
    $('#userMenu').style.display = 'flex';
    $('#userName').textContent = user.username;
    $('#userAvatar').textContent = user.username[0].toUpperCase();
    await DataSync.load();
    startApp();
  },
  async logout() {
    await DataSync.save();
    await fetch('/api/logout', { method: 'POST' });
    LS.clear(); location.reload();
  }
};

export default Auth;
