(() => {
  const oldShell = document.querySelector('.wireframe');
  const heading = oldShell.querySelector('.page-heading h1').textContent;
  const originalContent = oldShell.querySelector('.page-content');
  const createLabel = oldShell.querySelector('.create-placeholder')?.textContent.trim();
  const icons = [['house', 'Home'], ['sparkles', 'Athena'], ['search-rail', 'Search'], ['library', 'Library'], ['grip', 'Applications'], ['brain', 'Intelligence'], ['target', 'Goals']];
  const image = name => `<img src="assets/goals/${name}.svg" alt="">`;
  const nav = icons.map(([name, label], index) => `${index === 1 || index === 3 ? '<span class="rail-divider"></span>' : ''}<button class="rail-button ${name === 'target' ? 'selected' : ''}" type="button" aria-label="${label}">${image(name)}</button>`).join('');
  const shell = document.createElement('div');
  shell.className = 'os-shell';
  shell.innerHTML = `<aside class="os-sidebar"><img class="os-logo" src="assets/goals/athena.svg" alt="Athena"><nav class="os-rail" aria-label="Athena navigation">${nav}</nav><img class="os-avatar" src="assets/goals/avatar.png" alt="Account"></aside><div class="os-window"><header class="os-header"><strong>Goals &amp; Outcomes</strong><button class="icon-button" type="button" aria-label="Open side panel">${image('panel')}</button></header><div class="app-nav"><div class="nav-title"><button class="history" type="button" aria-label="Back">${image('back')}</button><button class="history" type="button" aria-label="Forward" disabled>${image('forward')}</button><span class="placeholder-heading"></span></div><span class="placeholder-action"></span></div><main class="os-content placeholder-screen"></main></div>`;
  shell.querySelector('.app-nav [aria-label="Back"]').addEventListener('click', () => window.history.back());
  shell.querySelector('.placeholder-heading').textContent = heading;
  if (location.pathname.endsWith('/manage-all-recs.html')) {
    shell.querySelector('.app-nav').classList.add('has-sections');
    shell.querySelector('.placeholder-heading').textContent = 'Recommendations';
    shell.querySelector('.placeholder-action').outerHTML = '<nav class="app-nav-tabs" aria-label="Recommendations views"><a href="recs-landing.html">Browse</a><a class="active" href="manage-all-recs.html" aria-current="page">Manage</a></nav>';
  }
  if (createLabel) {
    const button = document.createElement('a');
    button.className = 'primary-button';
    button.href = 'create-goal.html';
    button.textContent = createLabel;
    shell.querySelector('.placeholder-action').replaceWith(button);
  } else shell.querySelector('.placeholder-action')?.remove();
  originalContent.classList.add('placeholder-content');
  shell.querySelector('.placeholder-screen').append(originalContent);
  oldShell.replaceWith(shell);
})();
