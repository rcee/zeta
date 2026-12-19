const formatOutcomeDate = date => new Intl.DateTimeFormat('en-US', {month:'short', day:'numeric', year:'numeric'}).format(date);
const outcomeDateRange = category => {
  const ranges = {
    All: ['2025-10-01', null],
    Engagement: ['2025-10-01', null],
    Revenue: ['2026-01-10', null],
    'Revenue Efficiency': ['2026-03-16', null],
    'Customer LTV': ['2025-12-01', '2026-10-11']
  };
  const [start, end] = ranges[category] || ranges.All;
  const localDate = value => { const [year, month, day] = value.split('-').map(Number); return new Date(year, month - 1, day); };
  return `Influenced metrics · ${formatOutcomeDate(localDate(start))} to ${category === 'All' ? 'today' : formatOutcomeDate(end ? localDate(end) : new Date())} · Indexed to 100`;
};
const asset = (name) => `assets/goals/${name}.svg`;
const icon = (name) => `<img src="${asset(name)}" alt="">`;
const nav = [['house','Home'],['sparkles','Athena'],['search-rail','Search'],['library','Library'],['grip','Applications'],['brain','Intelligence'],['target','Goals']];
const rail = nav.map(([name,label],i) => `${i===1||i===3?'<span class="rail-divider"></span>':''}<button class="rail-button ${name==='target'?'selected':''}" type="button" aria-label="${label}">${icon(name)}</button>`).join('');
const segmented = (label, options, selected=0) => `<div class="segmented" role="group" aria-label="${label}">${options.map((x,i)=>`<button type="button" class="${i===selected?'active':''}" aria-pressed="${i===selected}">${x}</button>`).join('')}</div>`;
const landing = `<div class="content landing olympus-grid"><section class="viz all-viz olympus-grid-full" aria-label="Outcomes"><div class="outcomes-metric-header"><div class="chart-heading"><span class="chart-heading-icon" aria-hidden="true" style="--chart-icon:url(assets/goals/olympus-goal.svg)"></span><div><h2 id="outcomes-category-heading">Outcomes for All Goals</h2><div class="outcomes-header-context"><p>${outcomeDateRange('All')}</p></div></div></div>${segmented('Primary goal metric',['All','Engagement','Revenue','Revenue Efficiency','Customer LTV'])}</div><div id="outcomes-all"></div><div id="outcomes-chart"></div><p class="outcomes-empty" hidden>Sample data is not available for this goal metric.</p></section><section class="goals-section olympus-grid-full"><div class="goals-browse-header"><h2 id="goals-browse-heading">All Goals</h2></div><div class="rec-landing-actions"><div class="rec-filter-bar"><div class="rec-filter-left"><div class="rec-filter-menu-wrap"><button class="rec-filter-add" type="button" aria-expanded="false" aria-controls="goal-filter-menu"><img src="assets/goals/filter-plus.svg" alt=""><span>Filter <span class="filter-badge filter-category-count"></span></span></button><div class="rec-filter-menu" id="goal-filter-menu" hidden><label><input type="checkbox" data-category="status" checked>Status</label></div></div><div class="rec-filter-chips"></div><button type="button" class="rec-filter-clear">Clear</button></div></div><div class="related-toolbar"><div class="segmented view-toggle rec-view" role="group" aria-label="Goal view"><button type="button" class="active" aria-pressed="true" aria-label="Grid view">${icon('grid')}</button><button type="button" aria-pressed="false" aria-label="Table view">${icon('table')}</button></div></div></div><div class="goal-grid olympus-grid">${[false,true,"efficiency","draft","complete","engagement-complete-1","engagement-complete-2"].map((variant,index)=>window.goalCard(false,variant).replace('class="goal-card"', `class="goal-card olympus-grid-span" data-goal-status="${["active", "active", "inactive", "draft", "complete", "complete", "complete"][index]}" data-goal-category="${["Engagement", "Revenue", "Revenue Efficiency", "Other", "Customer LTV", "Engagement", "Engagement"][index]}"`)).join('')}</div></section></div>`;
const recommendationActionBar = (activeCount, availableCount, detailPage = false) => `<div class="related-toolbar"><div class="segmented rec-status" role="group" aria-label="Recommendation status"><button type="button" class="active" aria-pressed="true" data-status="all">All <span class="count">${activeCount + availableCount}</span></button><button type="button" aria-pressed="false" data-status="activated">Activated <span class="count">${activeCount}</span></button><button type="button" aria-pressed="false" data-status="available">Available to Activate <span class="count">${availableCount}</span></button></div><div class="segmented view-toggle rec-view" role="group" aria-label="Recommendation view"><button type="button" aria-pressed="false" aria-label="Table view">${icon('table')}</button><button type="button" class="active" aria-pressed="true" aria-label="Grid view">${icon('grid')}</button></div><span class="toolbar-divider"></span><div class="tool-group"><button type="button" ${detailPage ? 'id="rec-search-button"' : ''} aria-label="Search recommendations">${icon('search')}</button><button type="button" ${detailPage ? 'id="rec-filter-button"' : ''} aria-label="Filter recommendations">${icon('filter')}</button><button type="button" aria-label="More options" disabled>${icon('ellipsis')}</button></div></div>`;
const detail = `<div class="content detail"><div class="detail-overview"><aside class="goal-info"><div class="goal-statuses"><span class="badge">Active</span><span class="badge">On Track</span></div><div class="goal-dates"><span>30 Days Remaining</span><small>Sep. 6 - Dec. 31, 2026</small></div><p>Placeholder text set your goals, explore tailored recommendations, and track outcomes in one place. Goals &amp; Outcomes helps you understand progress, identify opportunities, and make informed decisions about what to do next.</p><p>Each goal brings together the metrics that matter, the recommendations that support it, and a view of progress over time. Explore the details, compare potential outcomes, and choose the actions that align with your priorities.</p><span class="updated">Updated today</span></aside><section class="viz detail-viz" aria-label="Goal visualization"><div class="viz-top">${segmented('Goal visualization',['Goal Progress','Influenced Metrics'])}</div><span>Visualizations<br>(goal metrics, target, forecast)</span></section></div><section class="recommendations"><h2>Related Recommendations</h2>${recommendationActionBar(3, 17, true)}<div class="recommendation-grid">${Array.from({length:20},window.recommendationCard).join('')}</div></section></div>`;
const recommendationLandingToolbar = () => `<div class="related-toolbar"><div class="segmented rec-status" role="group" aria-label="Recommendation status">${[['all','All',50],['activated','Active',8],['available','Available to Activate',26],['planned','Saved',7],['testing','In Testing',7],['tested','Tested',2],['completed','Complete',7]].map(([status,label,count],i) => `<button type="button" class="${i === 0 ? 'active' : ''}" aria-pressed="${i === 0}" data-status="${status}">${label} <span class="count">${count}</span></button>`).join('')}</div><div class="segmented view-toggle rec-view" role="group" aria-label="Recommendation view"><button type="button" class="active" aria-pressed="true" aria-label="Grid view">${icon('grid')}</button><button type="button" aria-pressed="false" aria-label="Table view">${icon('table')}</button></div></div>`;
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
  const goals = ['Increase Engagement', 'Increase Cost Efficency', 'Increase Revenue'];
  return cards.map((item, i) => { seed = (seed * 16807) % 2147483647; return window.sampleRecommendationCard({ ...item, goalDescription: noGoal.has(i) ? '' : goals[seed % goals.length] }, i); }).join('');
};
const recommendationsLanding = isRecommendations ? `<div class="content landing"><section class="goals-section rec-landing-section"><h2>All Recommendations</h2>${recommendationLandingToolbar()}<div class="recommendation-grid">${window.recommendationCard(null, 0, 0)}${mixedRecommendationCards()}</div></section></div>` : '';
document.querySelector('#app').innerHTML = `<div class="os-shell"><aside class="os-sidebar"><img class="os-logo" src="${asset('athena')}" alt="Athena"><nav class="os-rail" aria-label="Athena navigation">${rail}</nav><img class="os-avatar" src="assets/goals/avatar.png" alt="Account"></aside><div class="os-window"><header class="os-header"><strong>Goals &amp; Outcomes</strong><button class="icon-button" type="button" aria-label="Open side panel">${icon('panel')}</button></header><div class="app-nav ${isRecommendations?'has-sections':''}"><div class="nav-title"><button class="history" type="button" aria-label="Back">${icon('back')}</button><button class="history" type="button" aria-label="Forward" disabled>${icon('forward')}</button><span>${isRecommendations?'All Recommendations':document.body.dataset.page==='landing'?'Goals':'Goal Name'}</span></div>${isRecommendations?'<nav class="app-nav-tabs" aria-label="Recommendations views"><a class="active" href="recs-landing.html" aria-current="page">Browse</a><a href="manage-all-recs.html">Manage</a></nav>':document.body.dataset.page==='landing'?'<a class="primary-button new-goal-button" href="create-goal.html"><img src="assets/goals/plus.svg" alt=""><span>New Goal</span></a>':'<button type="button" class="primary-button">Manage Goal</button>'}</div><main class="os-content">${isRecommendations?recommendationsLanding:document.body.dataset.page==='landing'?landing:detail}</main></div></div>`;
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
    if (grid.classList.contains('goal-grid')) {
      const gridColumnWidth = Math.max(0, (width - gap * 11) / 12);
      const cardSpan = grid.classList.contains('list-view')
        ? 12
        : Math.max(1, Math.min(12, Math.floor((500 + gap) / (gridColumnWidth + gap))));
      grid.style.setProperty('--olympus-column-span', cardSpan);
    } else {
      grid.style.setProperty('--olympus-column-span', 12 / Math.min(columns, 4));
    }
  }
};
const gridObserver = new ResizeObserver(entries => entries.forEach(({target}) => updateCardColumns(target)));
cardGrids.forEach(grid => { updateCardColumns(grid); gridObserver.observe(grid); });
document.querySelectorAll('.segmented').forEach(group => group.addEventListener('click', event => { const button=event.target.closest('button'); if(!button)return; if(group.classList.contains('view-toggle') && button.getAttribute('aria-label')==='Table view')return; group.querySelectorAll('button').forEach(item=>{item.classList.toggle('active',item===button);item.setAttribute('aria-pressed',item===button)}); if(group.classList.contains('rec-status')){document.querySelectorAll('.recommendation-card').forEach(card=>{card.hidden=button.dataset.status==='all' ? (isRecommendations && card.dataset.status==='completed') : card.dataset.status!==(button.dataset.status==='activated'?'active':button.dataset.status) && !(button.dataset.status==='activated' && card.dataset.status==='activated');}); cardGrids.forEach(updateCardColumns);} if(group.classList.contains('view-toggle') && !group.classList.contains('rec-view'))document.querySelector('.goal-grid').classList.toggle('list-view',button.getAttribute('aria-label')==='Table view'); }));

const metricToggle = document.querySelector('[aria-label="Primary goal metric"]');
if (metricToggle) metricToggle.addEventListener('click', event => {
  const button = event.target.closest('button');
  if (!button) return;
  const category = button.textContent.trim();
  const all = category === 'All';
  const chartIcons = {All:'olympus-goal', Engagement:'mouse-pointer-click', Revenue:'dollar-sign', 'Revenue Efficiency':'banknote', 'Customer LTV':'user'};
  document.querySelector('.outcomes-metric-header .chart-heading-icon').style.setProperty('--chart-icon', `url(assets/goals/${chartIcons[category]}.svg)`);
  document.querySelector('#outcomes-all').hidden = !all;
  document.querySelector('#outcomes-chart').hidden = false;
  document.querySelector('.outcomes-empty').hidden = true;
  const context = document.querySelector('.outcomes-header-context');
  const name = category === 'Customer LTV' ? 'Customer Lifetime Value' : category;
  document.querySelector('#outcomes-category-heading').textContent = all ? 'Outcomes for All Goals' : `Outcomes for ${name} Goals`;
  context.hidden = false;
  context.querySelector('p').textContent = outcomeDateRange(category);
  window.applyGoalFilters();
});
