(() => {
  const allRoot = document.querySelector('#outcomes-all');
  const allMetrics = [
    ['Clicks','3,740','+100%'], ['CTR','3.2%','+0.74 percentage points'], ['Conversions','210','+68%'],
    ['Revenue','$2,500','+25%'], ['ROAS','1.4×','+0.2×'], ['Customer lifetime value','$210','+5%']
  ];
  if (allRoot) allRoot.innerHTML = `<div class="all-scorecards olympus-grid">${allMetrics.map(([name,value,change])=>`<article class="indexed-stat"><div class="indexed-stat-value"><span class="indexed-stat-label">${name}</span><strong>${value}</strong><small><img src="assets/goals/kpi-arrow-up.svg" alt=""><b>${change}</b></small></div></article>`).join('')}</div>`;
  const root = document.querySelector('#outcomes-chart');
  if (!root) return;
  const dates = ['Oct 2025','Nov 2025','Jan 2026','Mar 2026','Apr 2026','Jun 2026','Jul 2026','Sep 2026','Oct 2026','Dec 2026'];
  const metrics = [
    {name:'Clicks', icon:'mouse-pointer-click', value:'3,740', current:3740, change:'+100% since Oct 2025', color:'indexed-clicks', values:[100,108,116,128,139,151,164,177,188,200]},
    {name:'CTR', icon:'eye', value:'3.2%', current:3.2, percent:true, change:'+0.74 pp since Oct 2025', color:'goal-one', values:[100,103,108,106,112,118,115,122,126,130]},
    {name:'Conversions', icon:'olympus-goal', value:'210', current:210, change:'+68% since Oct 2025', color:'goal-three', values:[100,105,102,112,120,126,138,145,154,168]}
  ];
  const x = i => 68 + i / 9 * 770;
  const y = n => 154 - (n - 80) / 140 * 180;
  const curve = values => {
    const p = values.map((v,i) => [x(i),y(v)]);
    return `M ${p[0].join(' ')} ` + p.slice(1).map((point,i) => {
      const prev=p[i], before=p[Math.max(i-1,0)], after=p[Math.min(i+2,p.length-1)], width=point[0]-prev[0];
      const a=(point[1]-before[1])/(point[0]-before[0]), b=(after[1]-prev[1])/(after[0]-prev[0]);
      return `C ${prev[0]+width/3} ${prev[1]+a*width/3}, ${point[0]-width/3} ${point[1]-b*width/3}, ${point[0]} ${point[1]}`;
    }).join(' ');
  };
  const curveY = (values, position) => {
    const i = Math.min(Math.floor(position), values.length - 2), t = position - i;
    const prev = y(values[i]), next = y(values[i+1]);
    const before = y(values[Math.max(0,i-1)]), after = y(values[Math.min(values.length-1,i+2)]);
    const a = (next-before)/(i === 0 ? 1 : 2), b = (after-prev)/(i+2 >= values.length ? 1 : 2);
    return (2*t*t*t-3*t*t+1)*prev + (t*t*t-2*t*t+t)*a + (-2*t*t*t+3*t*t)*next + (t*t*t-t*t)*b;
  };
  const grid = [100,125,150,175,200].map(n => `<line class="outcomes-gridline" x1="68" x2="838" y1="${y(n)}" y2="${y(n)}"/><text x="0" y="${y(n)+4}">${n}</text>`).join('');
  const milestones = [{pos:0, metrics:[0,1,2], label:"Goal 1 started", detail:"Increase Engagement Start Date · Oct 1, 2025"}, {pos:5.4,metrics:[0,1,2],label:"Goal 1 completed",detail:"Increase Engagement End Date · Jun 30, 2026"}, {pos:3,metrics:[0,1],label:"Goal 2 started",detail:"Increase Engagement Start Date · Mar 1, 2026"}, {pos:6.6,metrics:[0,1],label:"Goal 2 completed",detail:"Increase Engagement End Date · Aug 31, 2026"}, {pos:4.2,metrics:[1,2],label:"Goal 3 started",detail:"Increase Engagement Start Date · May 1, 2026"}, {pos:9,metrics:[1,2],label:"Goal 3 planned end",detail:"Increase Engagement End Date · Dec 31, 2026 (planned)"}];
  root.innerHTML = `<section class="influenced-chart" aria-label="Influenced metrics"><div class="indexed-stats olympus-grid">${metrics.map(m=>`<article class="indexed-stat"><div class="indexed-stat-value"><span class="indexed-stat-label">${m.name}</span><strong>${m.value}</strong><small><img src="assets/goals/kpi-arrow-up.svg" alt=""><b>${m.change.split(" since ")[0]}</b> <span>since ${m.change.split(" since ")[1]}</span></small></div></article>`).join('')}</div><svg class="outcomes-svg" viewBox="0 0 900 167" preserveAspectRatio="none" role="img" aria-label="Indexed trends for clicks, CTR and conversions across Engagement goals. All begin at 100; values and dates are illustrative.">${grid}${metrics.map((m,i)=>`<g data-metric-line="${i}"><path class="outcomes-goal ${m.color}" d="${curve(m.values)}"/>${m.values.map((v,j)=>`<circle class="indexed-hit" cx="${x(j)}" cy="${y(v)}" r="8"><title>${m.name} · ${dates[j]}: ${m.percent ? (m.current*v/m.values.at(-1)).toFixed(2)+'%' : Math.round(m.current*v/m.values.at(-1)).toLocaleString()} · Index ${v}</title></circle>`).join('')}<g class="goal-markers">${milestones.filter(mark=>mark.metrics.includes(i)).map(mark=>`<circle class="metric-date-dot ${m.color}" cx="${x(mark.pos)}" cy="${curveY(m.values, mark.pos)}" r="3" tabindex="0" role="button" aria-label="${m.name} · ${mark.detail}"><title>${m.name} · ${mark.detail}</title></circle>`).join('')}</g></g>`).join('')}<text x="68" y="155">Oct 2025</text><text class="indexed-jan-label" x="${x(1.8)}" y="155" text-anchor="middle">Jan 2026</text><text x="${x(3.6)}" y="155" text-anchor="middle">Apr</text><text x="${x(5.4)}" y="155" text-anchor="middle">Jul</text><text class="indexed-oct-label" x="${x(7.2)}" y="155" text-anchor="middle">Oct</text><text x="838" y="155" text-anchor="end">Dec 2026</text></svg><p class="milestone-detail" aria-live="polite" hidden></p><div class="outcomes-legend">${metrics.map((m,i)=>`<button type="button" class="metric-legend-button" data-metric-toggle="${i}" aria-pressed="true"><i class="metric-legend-dot ${m.color}"></i>${m.name} <span>${m.value}</span></button>`).join('')}</div></section>`;
  const svg = root.querySelector('.outcomes-svg');
  const chartLayer = document.createElementNS('http://www.w3.org/2000/svg', 'g');
  while (svg.firstChild) chartLayer.appendChild(svg.firstChild);
  svg.appendChild(chartLayer);
  const resizeChart = () => {
    const box = svg.getBoundingClientRect();
    if (!box.width || !box.height) return;
    const sx = box.width / 900, sy = box.height / 167;
    svg.setAttribute('viewBox', `0 0 ${box.width} ${box.height}`);
    chartLayer.setAttribute('transform', `scale(${sx} ${sy})`);
    chartLayer.querySelectorAll('text, circle').forEach(el => {
      const cx = Number(el.getAttribute(el.tagName === 'text' ? 'x' : 'cx')) || 0;
      const cy = Number(el.getAttribute(el.tagName === 'text' ? 'y' : 'cy')) || 0;
      el.setAttribute('transform', `translate(${cx} ${cy}) scale(${1/sx} ${1/sy}) translate(${-cx} ${-cy})`);
    });
  };
  new ResizeObserver(resizeChart).observe(svg);
  resizeChart();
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
