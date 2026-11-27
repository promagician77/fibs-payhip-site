// Tabs, the build map and the heavy-theme toggle. The sales page's own script
// (blocks/blocks.js) is separate, exactly as it would be pasted into Payhip.
const tabs = [...document.querySelectorAll('[role="tab"]')];
function select(tab, focus = true) {
  for (const t of tabs) {
    const on = t === tab;
    t.setAttribute('aria-selected', String(on));
    t.tabIndex = on ? 0 : -1;
    document.getElementById(t.getAttribute('aria-controls')).hidden = !on;
  }
  if (focus) tab.focus();
  const id = tab.id.replace('tab-', '');
  if (location.hash.slice(1) !== id) history.replaceState(null, '', id === 'page' ? location.pathname : `#${id}`);
  window.dispatchEvent(new Event('scroll'));
}
for (const t of tabs) {
  t.addEventListener('click', () => select(t));
  t.addEventListener('keydown', (e) => {
    const i = tabs.indexOf(t);
    const next = { ArrowRight: tabs[(i + 1) % tabs.length], ArrowLeft: tabs[(i - 1 + tabs.length) % tabs.length], Home: tabs[0], End: tabs[tabs.length - 1] }[e.key];
    if (next) { e.preventDefault(); select(next); }
  });
}
const fromHash = () => { const t = document.getElementById(`tab-${location.hash.slice(1)}`); if (t) select(t, false); };
window.addEventListener('hashchange', fromHash);
fromHash();

const store = document.getElementById('store');
const mapBtn = document.getElementById('toggle-map');
mapBtn.addEventListener('click', () => {
  const on = mapBtn.getAttribute('aria-pressed') !== 'true';
  mapBtn.setAttribute('aria-pressed', String(on));
  mapBtn.textContent = on ? 'Hide the build map' : 'Show the build map';
  store.classList.toggle('is-map', on);
});
const heavy = document.getElementById('heavy-theme');
const heavyBtns = [document.getElementById('toggle-heavy'), document.getElementById('toggle-heavy-2')];
function setHeavy(on) {
  heavy.media = on ? 'all' : 'not all';
  for (const b of heavyBtns) { b.setAttribute('aria-pressed', String(on)); b.textContent = on ? 'Remove the heavy theme' : 'Apply a heavy theme'; }
}
for (const b of heavyBtns) b.addEventListener('click', () => setHeavy(b.getAttribute('aria-pressed') !== 'true'));
window.__lab = { setHeavy };
document.documentElement.dataset.ready = '1';
