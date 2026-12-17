(() => {
  const appearance = document.createElement('div');
  appearance.className = 'appearance';
  appearance.innerHTML = `<div class="appearance-menu" role="group" aria-label="Preview appearance" hidden>
    <div class="appearance-row"><span>Version</span><div class="appearance-options"><button type="button" data-version="1" aria-pressed="false">1</button><button type="button" data-version="2" aria-pressed="false">2</button></div></div>
    <div class="appearance-row"><span>Theme</span><div class="appearance-options"><button type="button" disabled aria-pressed="false">Zeta</button><button type="button" aria-pressed="true">AthenaOS</button></div></div>
    <div class="appearance-row"><span>Mode</span><div class="appearance-options"><button type="button" data-mode="light" aria-pressed="true">Light</button><button type="button" data-mode="dark" aria-pressed="false">Dark</button></div></div>
    <div class="appearance-row"><span>Annotations</span><div class="appearance-options"><button type="button" disabled aria-pressed="true">Off</button><button type="button" disabled aria-pressed="false">On</button></div></div>
  </div><button class="appearance-trigger" type="button" aria-label="Preview appearance" aria-expanded="false"><img src="assets/goals/chevron-right.svg" alt=""></button>`;
  document.body.append(appearance);
  const menu = appearance.querySelector('.appearance-menu');
  const trigger = appearance.querySelector('.appearance-trigger');
  const modeButtons = appearance.querySelectorAll('[data-mode]');
  const isVersionOne = /\/version-1\//.test(location.pathname);
  const currentVersion = isVersionOne ? '1' : '2';
  appearance.querySelectorAll('[data-version]').forEach(button => {
    button.setAttribute('aria-pressed', String(button.dataset.version === currentVersion));
    button.addEventListener('click', () => {
      if (button.dataset.version === currentVersion) return;
      const destination = new URL(location.href);
      destination.pathname = isVersionOne
        ? destination.pathname.replace(/\/version-1\//, '/')
        : destination.pathname.replace(/\/([^/]*)$/, '/version-1/$1');
      location.assign(destination.href);
    });
  });
  function setMode(mode) {
    document.body.dataset.appearance = `athena-${mode}`;
    modeButtons.forEach(button => button.setAttribute('aria-pressed', String(button.dataset.mode === mode)));
    try { sessionStorage.setItem('go-wires-mode', mode); } catch (_) { /* Storage may be unavailable. */ }
  }
  let mode = 'light';
  try { if (sessionStorage.getItem('go-wires-mode') === 'dark') mode = 'dark'; } catch (_) { /* Use light by default. */ }
  setMode(mode);
  modeButtons.forEach(button => button.addEventListener('click', () => setMode(button.dataset.mode)));
  let timer;
  function setOpen(open) {
    menu.hidden = !open;
    appearance.classList.toggle('is-open', open);
    trigger.setAttribute('aria-expanded', String(open));
    clearTimeout(timer);
    if (open) resetTimer();
  }
  function resetTimer() {
    clearTimeout(timer);
    timer = setTimeout(() => { if (!appearance.contains(document.activeElement)) setOpen(false); }, 5000);
  }
  trigger.addEventListener('click', () => setOpen(menu.hidden));
  ['mousemove', 'click', 'keydown'].forEach(event => appearance.addEventListener(event, () => { if (!menu.hidden) resetTimer(); }));
  appearance.addEventListener('focusout', event => { if (!appearance.contains(event.relatedTarget) && !menu.hidden) resetTimer(); });
})();
