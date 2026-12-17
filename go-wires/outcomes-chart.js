(() => {
  const allRoot = document.querySelector('#outcomes-all');
  const allMetrics = [
    ['Clicks','3,740','+100%'], ['CTR','3.2%','+0.74 pp'], ['Conversions','210','+68%'],
    ['Revenue','$2,500','+25%'], ['ROAS','1.4×','+0.2×'], ['Customer LTV','$210','+5%']
  ];
  if (allRoot) allRoot.innerHTML = `<div class="all-scorecards olympus-grid">${allMetrics.map(([name,value,change])=>`<article class="indexed-stat"><div class="indexed-stat-value"><span class="indexed-stat-label">${name}</span><strong>${value}</strong><small><img src="assets/goals/kpi-arrow-up.svg" alt=""><b>${change}</b></small></div></article>`).join('')}</div>`;
  // Keep the 12-column grid while choosing the most columns that fit every label.
  const layoutScorecards = container => {
    const cards = [...container.querySelectorAll(':scope > .indexed-stat')];
    if (!cards.length) return;
    const needed = Math.max(...cards.map(card => {
      const style = getComputedStyle(card);
      const content = card.querySelector('.indexed-stat-value');
      return content.scrollWidth + parseFloat(style.paddingLeft) + parseFloat(style.paddingRight) + 2;
    }));
    const gap = parseFloat(getComputedStyle(container).columnGap) || 0;
    const available = container.clientWidth;
    const choices = [6, 4, 3, 2, 1].filter(n => n <= cards.length);
    const columns = choices.find(n => (available - gap * (n - 1)) / n >= needed) || 1;
    container.style.setProperty('--scorecard-span', 12 / columns);
  };
  const allCards = allRoot?.querySelector('.all-scorecards');
  if (allCards) new ResizeObserver(() => layoutScorecards(allCards)).observe(allCards);
  const root = document.querySelector('#outcomes-chart');
  if (!root) return;
  const dates = ['Oct 1, 2025','Nov 19, 2025','Jan 7, 2026','Feb 25, 2026','Apr 15, 2026','Jun 3, 2026','Jul 22, 2026','Sep 9, 2026','Oct 28, 2026','Dec 17, 2026'];
  let observer;
  function render(category = 'Engagement') {
  const metrics = [
    {name:'Clicks', icon:'mouse-pointer-click', value:'3,740', current:3740, change:'+100% since goal start', color:'indexed-clicks', start:'2025-10-01', values:[100,108,116,128,139,151,164,177,188,200]},
    {name:'CTR', icon:'eye', value:'3.2%', current:3.2, percent:true, change:'+0.74 pp since goal start', color:'goal-one', start:'2025-10-01', values:[100,103,108,106,112,118,115,122,126,130]},
    {name:'Conversions', icon:'olympus-goal', value:'210', current:210, change:'+68% since goal start', color:'series-conversions', start:'2025-10-01', values:[100,105,102,112,120,126,138,145,154,168]}
  ];
  const sets = {
    Revenue: [{name:'Revenue', value:'$2,500', current:2500, currency:true, change:'+25% since goal start', color:'series-revenue', start:'2026-01-10', values:[100,102,105,108,111,114,116,119,122,125]}],
    'Revenue Efficiency': [{name:'ROAS', value:'1.4×', current:1.4, ratio:true, change:'+0.2× since goal start', color:'series-roas', start:'2026-03-16', values:[100,102,104,103,106,108,110,112,115,116.67]}],
    'Customer LTV': [{name:'Customer LTV', value:'$210', current:210, currency:true, change:'+5% since goal start', color:'series-ltv', start:'2025-12-01', values:[100,100.5,101,101.5,102,102.5,103,104,104.5,105]}]
  };
  const displayed = category === 'All' ? [...metrics, ...sets.Revenue, ...sets['Revenue Efficiency'], ...sets['Customer LTV']] : (sets[category] || metrics);
  const chartWidth = root.getBoundingClientRect().width || 900;
  const left = 40 * 900 / chartWidth, right = 900 - 14 * 900 / chartWidth;
  const x = i => left + i / 9 * (right - left);
  const y = n => 154 - (n - 80) / 140 * 180;
  const begin = Date.parse('2025-10-01T00:00:00Z');
  const end = Date.parse('2026-12-17T00:00:00Z');
  const position = date => (Date.parse(date + 'T00:00:00Z') - begin) / (end - begin) * 9;
  const points = m => {
    const start = position(m.start);
    const remaining = m.values.length - 1 - start;
    const first = Math.max(1, Math.ceil(start));
    return [{pos:start, value:100, date:m.start}, ...m.values.slice(first).map((v, offset) => {
      const pos = first + offset;
      const progress = (pos - start) / remaining;
      return {pos, value: 100 + (v - 100) * progress / (pos / 9), date: dates[pos]};
    })];
  };
  const curve = pts => pts.map((p,i) => `${i ? 'L' : 'M'} ${x(p.pos)} ${y(p.value)}`).join(' ');
  const curveY = (pts, pos) => {
    const i = pts.findIndex(p => p.pos >= pos);
    if (i <= 0) return y(pts[0].value);
    const a = pts[i-1], b = pts[i];
    return y(a.value + (b.value-a.value) * (pos-a.pos)/(b.pos-a.pos));
  };
  const grid = [100,125,150,175,200].map(n => `<line class="outcomes-gridline" x1="${x(0)}" x2="${x(9)}" y1="${y(n)}" y2="${y(n)}"/><text x="0" y="${y(n)+4}">${n}</text>`).join('');
  const milestones = [
    {category:'Engagement', pos:position('2025-10-01'), metrics:[0,1,2], detail:'Increase Engagement • Start Oct 1, 2025'},
    {category:'Engagement', pos:5.45, metrics:[0,1,2], detail:'Increase Engagement • End Jun 30, 2026'},
    {category:'Engagement', pos:3.04, metrics:[0,1], detail:'Increase Engagement • Start Mar 1, 2026'},
    {category:'Engagement', pos:6.71, metrics:[0,1], detail:'Increase Engagement • End Aug 31, 2026'},
    {category:'Engagement', pos:4.26, metrics:[1,2], detail:'Increase Engagement • Start May 1, 2026'},
    {category:'Revenue', pos:2.03, metrics:[0], detail:'Increase Revenue • Start Jan 10, 2026'},
    {category:'Revenue Efficiency', pos:3.34, metrics:[0], detail:'Increase Revenue Efficiency • Start Mar 16, 2026'},
    {category:'Customer LTV', pos:1.26, metrics:[0], detail:'Increase Customer Lifetime Value • Start Dec 1, 2025'},
    {category:'Customer LTV', pos:7.54, metrics:[0], detail:'Increase Customer Lifetime Value • End Oct 11, 2026'}
  ];
  const markerMatches = (mark, i) => category === 'All'
    ? (mark.category === 'Engagement' ? i < 3 && mark.metrics.includes(i) : i === ({Revenue:3, 'Revenue Efficiency':4, 'Customer LTV':5})[mark.category])
    : mark.category === category && mark.metrics.includes(i);
  if (observer) observer.disconnect();
  root.innerHTML = `<section class="influenced-chart" aria-label="Influenced metrics"><div class="indexed-stats olympus-grid">${category === 'All' ? '' : displayed.map(m=>`<article class="indexed-stat"><div class="indexed-stat-value"><span class="indexed-stat-label">${m.name}</span><strong>${m.value}</strong><small><img src="assets/goals/kpi-arrow-up.svg" alt=""><b>${m.change.split(" since ")[0]}</b> <span>since ${m.change.split(" since ")[1]}</span></small></div></article>`).join('')}</div><svg class="outcomes-svg" viewBox="0 0 900 167" preserveAspectRatio="none" role="img" aria-label="Indexed trends across ${category} goals. Each series begins at its first goal start date at index 100; values and dates are illustrative.">${grid}${displayed.map((m,i)=>`<g data-metric-line="${i}"><path class="outcomes-goal ${m.color}" d="${curve(points(m))}"/>${points(m).map(({value:v,pos,date})=>`<circle class="indexed-hit" cx="${x(pos)}" cy="${y(v)}" r="8"><title>${m.name} · ${date}: ${m.percent ? (m.current*v/m.values.at(-1)).toFixed(2)+'%' : m.ratio ? (m.current*v/m.values.at(-1)).toFixed(2)+'×' : (m.currency ? '$' : '') + Math.round(m.current*v/m.values.at(-1)).toLocaleString()} · Index ${v}</title></circle>`).join('')}<g class="goal-markers">${milestones.filter(mark=>markerMatches(mark,i)).map(mark=>`<circle class="metric-date-dot ${m.color}" cx="${x(mark.pos)}" cy="${curveY(points(m), mark.pos)}" r="4.5" tabindex="0" role="button" aria-label="${mark.detail}"><title>${mark.detail}</title></circle>`).join('')}</g></g>`).join('')}<text x="${x(0)}" y="155">Oct 2025</text><text class="indexed-jan-label" x="${x(1.8)}" y="155" text-anchor="middle">Jan 2026</text><text x="${x(3.6)}" y="155" text-anchor="middle">Apr</text><text x="${x(5.4)}" y="155" text-anchor="middle">Jul</text><text class="indexed-oct-label" x="${x(7.2)}" y="155" text-anchor="middle">Oct</text><text x="${x(9)}" y="155" text-anchor="end">Dec 17, 2026</text></svg><p class="milestone-detail" aria-live="polite" hidden></p><div class="outcomes-legend">${displayed.map((m,i)=>`<button type="button" class="metric-legend-button" data-metric-toggle="${i}" aria-pressed="true"><i class="metric-legend-dot ${m.color}"></i>${m.name} <span>${m.value}</span></button>`).join('')}</div></section>`;
  const stats = root.querySelector('.indexed-stats');
  if (displayed.length >= 3 && category !== 'All') layoutScorecards(stats);
  const svg = root.querySelector('.outcomes-svg');
  const chartLayer = document.createElementNS('http://www.w3.org/2000/svg', 'g');
  while (svg.firstChild) chartLayer.appendChild(svg.firstChild);
  svg.appendChild(chartLayer);
  const resizeChart = () => {
    const box = svg.getBoundingClientRect();
    if (!box.width || !box.height) return;
    if (Math.abs(box.width - chartWidth) > 1) { render(category); return; }
    if (displayed.length >= 3 && category !== 'All') layoutScorecards(stats);
    const sx = box.width / 900, sy = box.height / 167;
    svg.setAttribute('viewBox', `0 0 ${box.width} ${box.height}`);
    chartLayer.setAttribute('transform', `scale(${sx} ${sy})`);
    chartLayer.querySelectorAll('text, circle').forEach(el => {
      const cx = Number(el.getAttribute(el.tagName === 'text' ? 'x' : 'cx')) || 0;
      const cy = Number(el.getAttribute(el.tagName === 'text' ? 'y' : 'cy')) || 0;
      el.setAttribute('transform', `translate(${cx} ${cy}) scale(${1/sx} ${1/sy}) translate(${-cx} ${-cy})`);
    });
  };
  observer = new ResizeObserver(resizeChart);
  observer.observe(svg);
  resizeChart();
  }
  window.renderOutcomesChart = render;
  render('All');
  root.addEventListener('click', event => {
    const toggle = event.target.closest('[data-metric-toggle]');
    if (toggle) { const active = toggle.getAttribute('aria-pressed') === 'true'; toggle.setAttribute('aria-pressed', String(!active)); root.querySelector(`[data-metric-line="${toggle.dataset.metricToggle}"]`).style.display = active ? 'none' : ''; return; }
    const markersToggle = event.target.closest('[data-markers-toggle]');
    if (markersToggle) { const active = markersToggle.getAttribute('aria-pressed') === 'true'; markersToggle.setAttribute('aria-pressed',String(!active)); markersToggle.textContent = active ? 'Show goal dates' : 'Hide goal dates'; root.querySelectorAll('.goal-markers').forEach(group => group.style.display = active ? 'none' : ''); root.querySelector('.milestone-detail').hidden = true; return; }
    const dot = event.target.closest('.metric-date-dot');
    if (dot) { const detail = root.querySelector('.milestone-detail'); detail.textContent = dot.getAttribute('aria-label'); detail.hidden = false; }
  });
  root.addEventListener('keydown', event => { if (event.target.matches('.metric-date-dot') && (event.key === 'Enter' || event.key === ' ')) { event.preventDefault(); event.target.dispatchEvent(new MouseEvent('click',{bubbles:true})); } });
})();
