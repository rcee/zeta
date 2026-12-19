const asset = (name) => `assets/goals/${name}.svg`;
const icon = (name) => `<img src="${asset(name)}" alt="">`;
const nav = [['house','Home'],['sparkles','Athena'],['search-rail','Search'],['library','Library'],['grip','Applications'],['brain','Intelligence'],['target','Goals']];
const rail = nav.map(([name,label],i) => `${i===1||i===3?'<span class="rail-divider"></span>':''}<button class="rail-button ${name==='target'?'selected':''}" type="button" aria-label="${label}">${icon(name)}</button>`).join('');
const segmented = (label, options, selected=0) => `<div class="segmented" role="group" aria-label="${label}">${options.map((x,i)=>`<button type="button" class="${i===selected?'active':''}" aria-pressed="${i===selected}">${x}</button>`).join('')}</div>`;
const landing = `<div class="content landing"><h1>Outcomes</h1><section class="viz all-viz" aria-label="Outcomes"><div class="viz-toggles">${segmented('Time range',['Year-To-Date','All Time'])}${segmented('Metrics',['Primary Metrics','All Metrics'])}</div><span>Influenced Metrics Visualizations</span></section><section class="goals-section"><h2>Browse Goals</h2><div class="toolbar"><div class="segmented view-toggle" role="group" aria-label="Goal view"><button type="button" aria-pressed="false" aria-label="Table view">${icon('table')}</button><button type="button" class="active" aria-pressed="true" aria-label="Grid view">${icon('grid')}</button></div><span class="toolbar-divider"></span><div class="tool-group"><button type="button" id="search-button" aria-label="Search goals">${icon('search')}</button><button type="button" id="filter-button" aria-label="Filter goals">${icon('filter')}</button><button type="button" aria-label="More options" disabled>${icon('ellipsis')}</button></div></div><div class="goal-grid">${Array.from({length:5},(_, index)=>window.goalCard(false, index === 1 ? true : index === 2 ? "efficiency" : index === 3 ? "draft" : index === 4 ? "complete" : false)).join('')}</div></section></div>`;
const recommendationActionBar = (activeCount, availableCount, detailPage = false) => `<div class="related-toolbar"><div class="segmented rec-status" role="group" aria-label="Recommendation status"><button type="button" class="active" aria-pressed="true" data-status="all">All <span class="count">${activeCount + availableCount}</span></button><button type="button" aria-pressed="false" data-status="activated">Activated <span class="count">${activeCount}</span></button><button type="button" aria-pressed="false" data-status="available">Available to Activate <span class="count">${availableCount}</span></button></div><div class="segmented view-toggle rec-view" role="group" aria-label="Recommendation view"><button type="button" aria-pressed="false" aria-label="Table view">${icon('table')}</button><button type="button" class="active" aria-pressed="true" aria-label="Grid view">${icon('grid')}</button></div><span class="toolbar-divider"></span><div class="tool-group"><button type="button" ${detailPage ? 'id="rec-search-button"' : ''} aria-label="Search recommendations">${icon('search')}</button><button type="button" ${detailPage ? 'id="rec-filter-button"' : ''} aria-label="Filter recommendations">${icon('filter')}</button><button type="button" aria-label="More options" disabled>${icon('ellipsis')}</button></div></div>`;
const recommendationLandingToolbar = () => `<div class="rec-landing-actions"><div class="related-toolbar"><div class="segmented view-toggle rec-view" role="group" aria-label="Recommendation view"><button type="button" class="active" aria-pressed="true" aria-label="Grid view">${icon('grid')}</button><button type="button" aria-pressed="false" aria-label="Table view">${icon('table')}</button></div></div><div class="rec-filter-bar"><div class="rec-filter-left"><div class="rec-filter-menu-wrap"><button class="rec-filter-add" type="button" aria-expanded="false" aria-controls="rec-filter-menu"><img src="assets/goals/filter-plus.svg" alt=""><span>Filter <span class="filter-badge filter-category-count">2</span></span></button><div class="rec-filter-menu" id="rec-filter-menu" hidden><label><input type="checkbox" data-category="status">Status</label><label><input type="checkbox" data-category="goal">Goals</label><label><input type="checkbox" data-category="type">Type</label></div></div><div class="rec-filter-chips"></div><button type="button" class="rec-filter-clear">Clear</button></div></div></div>`;
const recommendationStatusTabs = () => `<div class="segmented recommendation-status-tabs" role="group" aria-label="Recommendation status">${[['all','All'],['available','Available to Activate'],['active','Active'],['planned','Saved'],['testing','In Testing'],['tested','Tested'],['completed','Complete']].map(([status,label], index) => `<button type="button" class="${index === 0 ? 'active' : ''}" aria-pressed="${index === 0}" data-status="${status}">${label}</button>`).join('')}</div>`;
const isRecommendations = document.body.dataset.page === 'recommendations';
const mixedRecommendationCards = () => {
  const pool = Array.from({length:56}, (_, i) => { const index = i < 49 ? i % 7 : (i % 2 ? 0 : 4); return index === 6 ? { title: 'creative-placeholder' } : { ...window.recommendationSamples[index] }; });
  let seed = 6173;
  const shuffle = items => { for (let i = items.length - 1; i > 0; i--) { seed = (seed * 16807) % 2147483647; const j = seed % (i + 1); [items[i], items[j]] = [items[j], items[i]]; } return items; };
  shuffle(pool);
  const complete = [];
  for (let i = 0; i < 2; i++) complete.push(pool.splice(pool.findIndex(item => item.title === 'creative-placeholder'), 1)[0]);
  const otherTitles = shuffle([0, 1, 2, 3, 4, 5]).slice(0, 5).map(i => window.recommendationSamples[i].title);
  otherTitles.forEach(title => complete.push(pool.splice(pool.findIndex(item => item.title === title), 1)[0]));
  const statuses = shuffle([...Array(7).fill('Active'), ...Array(26).fill('Available'), ...Array(7).fill('Planned'), ...Array(7).fill('Testing'), ...Array(2).fill('Tested')]);
  const mixed = pool.map((item, i) => ({ ...item, status: statuses[i] })).concat(complete.map(item => ({ ...item, status: 'Completed' })));
  const cards = shuffle(mixed).map(item => { if (item.title === 'creative-placeholder') { seed = (seed * 16807) % 2147483647; return { ...window.recommendationSamples[seed % window.recommendationSamples.length], status: item.status }; } return item; });
  const noGoal = new Set(shuffle(cards.map((item, i) => item.status === 'Completed' ? -1 : i).filter(i => i >= 0)).slice(0, 5));
  const goals = ['Increase Engagement', 'Increase Cost Efficiency', 'Increase Revenue'];
  return cards.map((item, i) => { seed = (seed * 16807) % 2147483647; return window.sampleRecommendationCard({ ...item, goalDescription: noGoal.has(i) ? '' : goals[seed % goals.length] }, i); }).join('');
};
const detail = `<div class="content detail"><div class="detail-card"><div class="detail-header"><div class="detail-title"><span class="chart-heading-icon" aria-hidden="true" style="--chart-icon:url(assets/goals/mouse-pointer-click.svg)"></span><div><h1>Increase Engagement</h1><p class="detail-title-subtitle">Nov 15, 2026 – Jan 14, 2027</p></div></div>${segmented('Impact view',['Performance','Progress'],0)}</div><div class="detail-meta olympus-grid" aria-label="Goal information"><div><span>Status</span><div class="goal-statuses"><span class="badge">Active</span><span class="badge">On Track</span></div></div><div><span>Primary Metric</span><strong>Clicks</strong></div><div><span>Target</span><strong>2,000 Clicks</strong></div><div><span>Time Remaining</span><strong>30 Days</strong></div><div><span>Updated</span><strong>Today</strong></div></div><section class="detail-impact" aria-label="Impact"><div id="detail-progress" hidden></div><div id="detail-performance"><div id="outcomes-chart"></div></div></section></div><section class="recommendations rec-landing-section"><h2>Related Recommendations</h2>${recommendationLandingToolbar()}<div class="recommendation-grid olympus-grid">${window.recommendationCard(null, 0, 0)}${mixedRecommendationCards()}</div></section></div>`;
  const recommendationsLanding = isRecommendations ? `<div class="content landing olympus-grid"><section class="viz all-viz rec-outcomes-panel olympus-grid-full" aria-label="Recommendations outcomes"><div class="outcomes-metric-header rec-outcomes-header"><div class="chart-heading"><div><h2 id="recommendations-outcomes-heading">Turn Recommendations Into Outcomes</h2><div class="outcomes-header-context"><p>Athena’s tailored recommendations are here to help achieve your goals.</p></div></div></div>${recommendationStatusTabs()}</div></section><section class="goals-section rec-landing-section olympus-grid-full"><h2 id="recommendations-grid-heading">All Recommendations</h2>${recommendationLandingToolbar()}<div class="recommendation-grid olympus-grid">${window.recommendationCard(null, 0, 0)}${mixedRecommendationCards()}</div></section></div>` : '';
document.querySelector('#app').innerHTML = `<div class="os-shell"><aside class="os-sidebar"><img class="os-logo" src="${asset('athena')}" alt="Athena"><nav class="os-rail" aria-label="Athena navigation">${rail}</nav><img class="os-avatar" src="assets/goals/avatar.png" alt="Account"></aside><div class="os-window"><header class="os-header"><strong>Goals &amp; Outcomes</strong><button class="icon-button" type="button" aria-label="Open side panel">${icon('panel')}</button></header><div class="app-nav ${isRecommendations?'has-sections':''}"><div class="nav-title"><button class="history" type="button" aria-label="Back">${icon('back')}</button><button class="history" type="button" aria-label="Forward" disabled>${icon('forward')}</button>${!isRecommendations && document.body.dataset.page === 'detail' ? '<a class="nav-parent-link" href="goals-landing.html">Goals</a>' : `<span>${isRecommendations?'Recommendations':'All Goals'}</span>`}</div>${isRecommendations?'':document.body.dataset.page==='landing'?'<a class="primary-button" href="create-goal.html">Add Goal</a>':'<button type="button" class="primary-button">Manage Goal</button>'}</div><main class="os-content">${isRecommendations?recommendationsLanding:document.body.dataset.page==='landing'?landing:detail}</main></div></div>`;
if (document.body.dataset.page === 'detail') {
  const sample = document.createElement('div');
  sample.innerHTML = window.goalCard(false, false);
  const progress = sample.querySelector('.goal-progress');
  progress.setAttribute('role', 'progressbar');
  progress.setAttribute('aria-label', 'Progress to Clicks target');
  progress.setAttribute('aria-valuemin', '0');
  progress.setAttribute('aria-valuemax', '100');
  progress.setAttribute('aria-valuenow', '92');
  document.querySelector('#detail-progress').append(progress);
  const script = document.createElement('script');
  script.src = 'outcomes-chart.js?v=detail-axis-spacing-1';
  script.onload = () => window.renderOutcomesChart('Engagement');
  document.body.append(script);
  document.querySelectorAll('[aria-label="Impact view"] button').forEach(button => button.addEventListener('click', () => {
    const performance = button.textContent === 'Performance';
    document.querySelector('#detail-progress').hidden = performance;
    document.querySelector('#detail-performance').hidden = !performance;
    if (performance && window.renderOutcomesChart) window.renderOutcomesChart('Engagement');
  }));
}
document.querySelector('.app-nav [aria-label="Back"]').addEventListener('click', () => window.history.back());
const cardGrids = document.querySelectorAll('.goal-grid, .recommendation-grid');
const updateCardColumns = grid => {
  const width = grid.clientWidth;
  const gap = parseFloat(getComputedStyle(grid).columnGap) || 0;
  const visibleCards = grid.querySelectorAll(':scope > :not([hidden])').length;
  const desired = Math.ceil((width + gap) / (500 + gap));
  const fitting = Math.floor((width + gap) / (260 + gap));
  const columns = Math.max(1, Math.min(desired, fitting, visibleCards));
  grid.style.setProperty('--card-columns', columns);
  if (grid.classList.contains('olympus-grid')) {
    if (document.body.dataset.page === 'detail' && grid.classList.contains('recommendation-grid')) {
      const gridColumnWidth = Math.max(0, (width - gap * 11) / 12);
      const cardSpan = Math.max(1, Math.min(12, Math.floor((500 + gap) / (gridColumnWidth + gap))));
      grid.style.setProperty('--olympus-column-span', cardSpan);
    } else {
      grid.style.setProperty('--olympus-column-span', 12 / Math.min(columns, 4));
    }
  }
};
const gridObserver = new ResizeObserver(entries => entries.forEach(({target}) => updateCardColumns(target)));
cardGrids.forEach(grid => { updateCardColumns(grid); gridObserver.observe(grid); });
document.querySelectorAll('.segmented').forEach(group => group.addEventListener('click', event => { const button=event.target.closest('button'); if(!button)return; if(group.classList.contains('view-toggle') && button.getAttribute('aria-label')==='Table view')return; group.querySelectorAll('button').forEach(item=>{item.classList.toggle('active',item===button);item.setAttribute('aria-pressed',item===button)}); if(group.classList.contains('rec-status') && !isRecommendations){document.querySelectorAll('.recommendation-card').forEach(card=>{card.hidden=button.dataset.status==='all' ? false : card.dataset.status!==(button.dataset.status==='activated'?'active':button.dataset.status) && !(button.dataset.status==='activated' && card.dataset.status==='activated');}); cardGrids.forEach(updateCardColumns);} if(group.classList.contains('view-toggle') && !group.classList.contains('rec-view'))document.querySelector('.goal-grid').classList.toggle('list-view',button.getAttribute('aria-label')==='Table view'); }));

if (isRecommendations || document.body.dataset.page === 'detail') {
  const bar = document.querySelector('.rec-filter-bar');
  const menu = bar.querySelector('.rec-filter-menu');
  const add = bar.querySelector('.rec-filter-add');
  const chips = bar.querySelector('.rec-filter-chips');
  const categories = {
    status: { label: 'Status', options: [['all','All',50],['active','Active',8],['available','Available to Activate',26],['planned','Saved',7],['testing','In Testing',7],['tested','Tested',2],['invalid','Invalid',0],['completed','Complete',7]] },
    goal: { label: 'Goals', options: [['all','All',52],['Increase Engagement','Increase Engagement'],['Increase Revenue','Increase Revenue'],['Increase Cost Efficiency','Increase Cost Efficiency'],['None','Non-Goal Related']] },
    type: { label: 'Type', options: ['All','Subject Line','Churn','Creative','Ad Type','Viewability','Audience','Location','Other','LTV','Send Time','Delivery Channel','SSP','Brand Safety','Budget'].map(label => [label === 'All' ? 'all' : label, label]) }
  };
  const baselineCards = [...document.querySelectorAll('.recommendation-grid .recommendation-card')];
  categories.goal.options.forEach(option => { if (option[0] !== 'all') option[2] = baselineCards.filter(card => (card.querySelector('.rec-header-goal')?.textContent.trim() || 'None') === option[0]).length; });
  const currentStatuses = isRecommendations ? ['active', 'available', 'planned', 'testing', 'tested', 'completed', 'invalid'] : ['active', 'available', 'planned', 'testing', 'tested', 'invalid'];
  const enabled = new Set(['status', 'goal', 'type']);
  const applied = { status: new Set(isRecommendations ? [] : ['active', 'available', 'planned', 'testing', 'tested', 'invalid']), goal: new Set(document.body.dataset.page === 'detail' ? ['Increase Engagement'] : []), type: new Set() };
  const allCards = [...document.querySelectorAll('.recommendation-grid .recommendation-card')];
  const statusOf = card => card.dataset.status === 'activated' ? 'active' : card.dataset.status;
  const goalOf = card => card.querySelector('.rec-header-goal')?.textContent.trim() || 'None';
  const typeOf = card => card.dataset.type || 'Other';
  const matchesType = card => !applied.type.size || applied.type.has(typeOf(card));
  const matchesStatus = card => !applied.status.size || applied.status.has(statusOf(card));
  const matchesGoal = card => !applied.goal.size || applied.goal.has(goalOf(card));
  const statusOptionCount = value => allCards.filter(card => matchesGoal(card) && matchesType(card) && (value === 'all' ? currentStatuses.includes(statusOf(card)) : statusOf(card) === value)).length;
  const goalOptionCount = value => allCards.filter(card => matchesStatus(card) && matchesType(card) && (value === 'all' || goalOf(card) === value)).length;
  const typeOptionCount = value => allCards.filter(card => matchesStatus(card) && matchesGoal(card) && (value === 'all' || typeOf(card) === value)).length;
  const resultCount = () => allCards.filter(card => matchesStatus(card) && matchesGoal(card) && matchesType(card)).length;
  let openCategory = null;
  function closePanels() { menu.hidden = true; add.setAttribute('aria-expanded', 'false'); openCategory = null; chips.querySelectorAll('.rec-filter-popover').forEach(panel => panel.hidden = true); chips.querySelectorAll('.rec-filter-chip-open').forEach(button => button.setAttribute('aria-expanded', 'false')); }
  function filterCards() {
    document.querySelectorAll('.recommendation-grid .recommendation-card').forEach(card => {
      const status = card.dataset.status === 'activated' ? 'active' : card.dataset.status;
      const goal = card.querySelector('.rec-header-goal')?.textContent.trim() || 'None';
      card.hidden = (applied.status.size && !applied.status.has(status)) || (applied.goal.size && !applied.goal.has(goal)) || (applied.type.size && !applied.type.has(typeOf(card)));
    });
    cardGrids.forEach(updateCardColumns);
    const statusTabs = document.querySelector('.recommendation-status-tabs');
    if (statusTabs) {
      const selected = !applied.status.size || currentStatuses.every(status => applied.status.has(status)) ? 'all' : applied.status.size === 1 ? [...applied.status][0] : null;
      statusTabs.querySelectorAll('button').forEach(button => { const active = button.dataset.status === selected; button.classList.toggle('active', active); button.setAttribute('aria-pressed', String(active)); });
      const activeStatus = statusTabs.querySelector('button.active')?.textContent.trim();
      const heading = document.querySelector('#recommendations-grid-heading');
      if (heading) heading.textContent = activeStatus ? `${activeStatus} Recommendations` : 'Recommendations';
    }
    bar.querySelector('.filter-category-count').textContent = enabled.size ? `(${resultCount()})` : '';
    bar.querySelector('.filter-category-count').hidden = enabled.size === 0;
  }
  function renderChips() {
    chips.replaceChildren();
    for (const key of ['status','goal','type']) {
      if (!enabled.has(key)) continue;
      const config = categories[key];
      const wrapper = document.createElement('div'); wrapper.className = 'rec-filter-chip-wrap';
      wrapper.innerHTML = `<div class="rec-filter-chip"><button type="button" class="rec-filter-chip-open" aria-expanded="false" aria-controls="rec-popover-${key}">${config.label}</button><button type="button" class="rec-filter-chip-remove" aria-label="Remove ${config.label} filter"><img src="assets/goals/filter-x.svg" alt=""></button></div><div class="rec-filter-popover" id="rec-popover-${key}" role="group" aria-label="${config.label} filter" hidden><div class="rec-filter-options ${key === 'type' ? 'rec-filter-type-options' : ''}">${config.options.map(([value,label,count]) => `<label><input type="checkbox" value="${value}" ${value === 'all' ? (key === 'status' ? !applied.status.size || currentStatuses.every(status => applied.status.has(status)) : !applied[key].size) ? 'checked' : '' : (applied[key].has(value) || key === 'status' && !applied.status.size) ? 'checked' : ''}><span>${label}</span><span class="filter-count">${key === 'goal' ? goalOptionCount(value) : key === 'type' ? typeOptionCount(value) : statusOptionCount(value)}</span></label>`).join('')}</div><div class="rec-filter-actions"><button type="button" class="rec-filter-apply">Apply</button></div></div>`;
      const trigger = wrapper.querySelector('.rec-filter-chip-open');
      const panel = wrapper.querySelector('.rec-filter-popover');
      const updateAllState = () => {
        const all = panel.querySelector('input[value="all"]');
        const options = [...panel.querySelectorAll('input:not([value="all"])')].filter(input => currentStatuses.includes(input.value));
        const selected = options.filter(input => input.checked).length;
        if (key !== 'status' && selected) all.checked = selected === options.length;
        all.indeterminate = false;
      };
      updateAllState();
      trigger.addEventListener('click', () => {
        const show = panel.hidden; closePanels();
        if (show) { panel.querySelectorAll('input').forEach(input => { input.checked = input.value === 'all' ? (key === 'status' ? !applied.status.size || currentStatuses.every(status => applied.status.has(status)) : !applied[key].size) : applied[key].has(input.value) || (key === 'status' && !applied.status.size); }); updateAllState(); openCategory = key; panel.hidden = false; trigger.setAttribute('aria-expanded','true'); }
      });
      wrapper.querySelector('.rec-filter-chip-remove').addEventListener('click', () => { enabled.delete(key); applied[key].clear(); closePanels(); filterCards(); renderChips(); });
      panel.addEventListener('change', event => {
        const all = panel.querySelector('input[value="all"]');
        const others = [...panel.querySelectorAll('input:not([value="all"])')];
        if (key === 'status') {
          const current = others.filter(input => currentStatuses.includes(input.value));
          if (event.target === all) current.forEach(input => { input.checked = all.checked; });
          else if (all.checked && !event.target.checked) {
            others.forEach(input => { input.checked = input === event.target; });
            all.checked = false;
          } else all.checked = current.every(input => input.checked);
          updateAllState();
          return;
        }
        if (event.target === all && all.checked) others.forEach(input => { input.checked = false; });
        else if (event.target !== all && event.target.checked) all.checked = false;
        if (!others.some(input => input.checked)) all.checked = true;
        updateAllState();
      });
      panel.querySelector('.rec-filter-apply').addEventListener('click', () => {
        applied[key] = new Set([...panel.querySelectorAll('input:checked')].map(input => input.value).filter(value => value !== 'all'));
        if (key === 'status' && !applied.status.size) applied.status.add('__none__');
        closePanels(); filterCards(); renderChips();
      });
      chips.append(wrapper);
    }
    menu.querySelectorAll('[data-category]').forEach(input => { input.checked = enabled.has(input.dataset.category); });
    bar.querySelector('.rec-filter-clear').hidden = enabled.size === 0;
    bar.querySelector('.filter-category-count').textContent = enabled.size ? `(${resultCount()})` : '';
    bar.querySelector('.filter-category-count').hidden = enabled.size === 0;
  }
  add.addEventListener('click', () => { const show = menu.hidden; closePanels(); menu.hidden = !show; add.setAttribute('aria-expanded',String(show)); });
  menu.addEventListener('change', event => {
    const key = event.target.dataset.category; if (!key) return;
    if (event.target.checked) enabled.add(key); else { enabled.delete(key); applied[key].clear(); filterCards(); }
    renderChips();
  });
  bar.querySelector('.rec-filter-clear').addEventListener('click', () => { enabled.clear(); applied.status.clear(); applied.goal.clear(); applied.type.clear(); closePanels(); filterCards(); renderChips(); });
  const statusTabs = document.querySelector('.recommendation-status-tabs');
  statusTabs?.addEventListener('click', event => {
    const button = event.target.closest('button[data-status]');
    if (!button) return;
    enabled.add('status');
    applied.status = button.dataset.status === 'all' ? new Set() : new Set([button.dataset.status]);
    closePanels();
    filterCards();
    renderChips();
  });
  document.addEventListener('click', event => { if (!bar.contains(event.target)) closePanels(); });
  document.addEventListener('keydown', event => { if (event.key === 'Escape' && (!menu.hidden || openCategory)) { closePanels(); add.focus(); } });
  renderChips(); filterCards();
}
