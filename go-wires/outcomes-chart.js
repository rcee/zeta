(() => {
  const allRoot = document.querySelector('#outcomes-all');
  const allMetrics = [
    ['Clicks','3,740','+100%'], ['CTR','3.3%','+0.84 pp'], ['Conversions','260','+90%'],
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
    // Five cards can occupy the 12-column grid as 2 + 3 + 2 + 3 + 2 columns.
    // Only use this arrangement when even the narrower cards fit their content.
    const fiveFit = container.classList.contains('all-scorecards') && cards.length === 5 && ((available - gap * 11) / 12 * 2 + gap >= needed);
    cards.forEach((card, i) => { card.style.gridColumn = fiveFit ? `span ${[2, 3, 2, 3, 2][i]}` : ''; });
    if (fiveFit) return;
    const choices = [6, 4, 3, 2, 1].filter(n => n <= cards.length);
    const columns = choices.find(n => (available - gap * (n - 1)) / n >= needed) || 1;
    container.style.setProperty('--scorecard-span', 12 / columns);
  };
  const allCards = allRoot?.querySelector('.all-scorecards');
  if (allCards) new ResizeObserver(() => layoutScorecards(allCards)).observe(allCards);
  const root = document.querySelector('#outcomes-chart');
  if (!root) return;
  const dates = document.body.dataset.page === 'detail' ? ['Nov 15, 2026','Nov 19, 2026','Nov 22, 2026','Nov 26, 2026','Nov 29, 2026','Dec 3, 2026','Dec 6, 2026','Dec 10, 2026','Dec 13, 2026','Dec 17, 2026'] : ['Oct 1, 2025','Nov 19, 2025','Jan 7, 2026','Feb 25, 2026','Apr 15, 2026','Jun 3, 2026','Jul 22, 2026','Sep 9, 2026','Oct 28, 2026','Dec 17, 2026'];
  let observer;
  function render(category = 'Engagement') {
  const metrics = [
    {name:'Clicks', icon:'mouse-pointer-click', value:'3,740', current:3740, change:'+100% since goal start', color:'indexed-clicks', start:'2025-10-01', values:[100,108,116,128,139,151,164,177,188,200]},
    {name:'CTR', icon:'eye', value:'3.3%', current:3.3, percent:true, change:'+0.84 pp since goal start', color:'goal-one', start:'2025-10-01', values:[100,103,108,106,112,118,115,122,130,134]},
    {name:'Conversions', icon:'olympus-goal', value:'260', current:260, change:'+90% since goal start', color:'series-conversions', start:'2025-10-01', values:[100,105,102,112,120,132,145,160,175,190]}
  ];
  const sets = {
    Revenue: [{name:'Revenue', value:'$2,500', current:2500, currency:true, change:'+25% since goal start', color:'series-revenue', start:'2026-01-10', values:[100,102,105,108,111,114,116,119,122,125]}],
    'Revenue Efficiency': [{name:'ROAS', value:'1.4×', current:1.4, ratio:true, change:'+0.2× since goal start', color:'series-roas', start:'2026-03-16', values:[100,102,104,103,106,108,110,112,115,116.67]}],
    'Customer LTV': [{name:'Customer LTV', value:'$210', current:210, currency:true, change:'+5% since goal start', color:'series-ltv', start:'2025-12-01', values:[100,100.5,101,101.5,102,102.5,103,104,104.5,105]}]
  };
  const submetrics = {
    Revenue: [
      {name:'Conversions', value:'125', current:125, change:'+25% since goal start', color:'series-conversions', start:'2026-01-10', values:[100,102,105,108,111,114,116,119,122,125]},
      {name:'Conversion Rate', value:'2.5%', current:2.5, percent:true, change:'+0.3 pp since goal start', color:'goal-one', start:'2026-01-10', values:[100,102,103,105,106,108,109,110,112,114]}
    ],
    'Revenue Efficiency': [
      {name:'CPA', value:'$20', current:20, currency:true, change:'−10% since goal start', color:'series-conversions', start:'2026-03-16', values:[100,99,98,97,96,95,94,93,91,90]},
      {name:'CPC', value:'$1.25', current:1.25, currency:true, decimal:true, change:'−8% since goal start', color:'goal-one', start:'2026-03-16', values:[100,99,98,98,97,96,95,94,93,92]},
      {name:'Conversion Rate', value:'2.5%', current:2.5, percent:true, change:'+0.3 pp since goal start', color:'indexed-clicks', start:'2026-03-16', values:[100,101,102,104,105,107,109,111,113,114]}
    ],
    'Customer LTV': [
      {name:'Incremental Revenue', value:'$500', current:500, currency:true, change:'+20% since goal start', color:'series-revenue', start:'2025-12-01', values:[100,102,104,106,108,110,112,115,118,120]}
    ]
  };
  const isGoalDetail = document.body.dataset.page === 'detail';
  const activeGoalMetrics = [
    {...metrics[0], value:'1,840', current:1840, forecast:2180, start:'2026-11-15', change:'+100% since goal start'},
    {...metrics[1], value:'3.4%', current:3.4, forecast:3.8, start:'2026-11-15', change:'+0.8 pp since goal start'},
    {...metrics[2], value:'110', current:110, forecast:130, start:'2026-11-15', change:'+57% since goal start'}
  ];
  const statuses = !isGoalDetail && window.goalChartStatuses ? window.goalChartStatuses : new Set(['active','inactive','draft','complete']);
  const sampleGoals = [
    {category:'Engagement',status:'active',start:'2026-11-15',end:'2027-01-14',clicks:1840,baseClicks:920,impressions:54118,ctrStart:2.6,conversions:110,baseConversions:70},
    {category:'Engagement',status:'complete',start:'2025-10-01',end:'2026-06-30',clicks:1100,baseClicks:550,impressions:33846,ctrStart:2.5,conversions:90,baseConversions:50},
    {category:'Engagement',status:'complete',start:'2026-03-01',end:'2026-08-31',clicks:800,baseClicks:400,impressions:24615,ctrStart:2.5,conversions:60,baseConversions:35},
    {category:'Revenue',status:'active',start:'2026-01-10',end:'2027-03-17'},
    {category:'Revenue Efficiency',status:'inactive',start:'2026-03-16',end:null},
    {category:'Customer LTV',status:'complete',start:'2025-12-01',end:'2026-10-11'}
  ];
  const selectedGoals = sampleGoals.filter(g => statuses.has(g.status) && (category === 'All' || g.category === category));
  const engagementGoals = selectedGoals.filter(g => g.category === 'Engagement');
  const has = name => selectedGoals.some(g => g.category === name);
  const today = '2026-12-17';
  const rangeStart = selectedGoals.length ? selectedGoals.map(g=>g.start).sort()[0] : today;
  const rangeEnd = selectedGoals.some(g=>g.status !== 'complete') ? today : (selectedGoals.map(g=>g.end).filter(Boolean).sort().at(-1) || today);
  if (!isGoalDetail && !selectedGoals.length) {
    if (observer) observer.disconnect();
    if (allRoot) allRoot.innerHTML = '';
    root.innerHTML = '';
    const empty = document.querySelector('.outcomes-empty');
    if (empty) { empty.hidden = false; empty.textContent = 'No outcomes for the selected goals.'; }
    const context = document.querySelector('.outcomes-header-context p');
    if (context) context.textContent = 'No goals match the selected status';
    return;
  }
  if (!isGoalDetail) {
    const empty = document.querySelector('.outcomes-empty'); if (empty) empty.hidden = true;
    const context = document.querySelector('.outcomes-header-context p');
    if (context) { const fmt = d => new Date(d+'T00:00:00Z').toLocaleDateString('en-US',{month:'short',day:'numeric',year:'numeric',timeZone:'UTC'}); context.textContent = `Influenced metrics · ${fmt(rangeStart)} to ${rangeEnd === today ? 'today' : fmt(rangeEnd)} · Indexed to 100`; }
    if (engagementGoals.length) {
      const total = key => engagementGoals.reduce((sum,g)=>sum+g[key],0);
      const clicks=total('clicks'), baseClicks=total('baseClicks'), impressions=total('impressions'), conversions=total('conversions'), baseConversions=total('baseConversions');
      const ctr=clicks/impressions*100, baseCtr=engagementGoals.reduce((sum,g)=>sum+g.ctrStart*g.impressions,0)/impressions;
      const start=engagementGoals.map(g=>g.start).sort()[0];
      const beginTime=Date.parse(start+'T00:00:00Z'), endTime=Date.parse(rangeEnd+'T00:00:00Z');
      const history = kind => Array.from({length:10},(_,i)=> {
        const when=beginTime+(endTime-beginTime)*i/9;
        const included=engagementGoals.filter(g=>when>=Date.parse(g.start+'T00:00:00Z'));
        if (!included.length) return 100;
        let currentSum=0, baseSum=0;
        included.forEach(g=>{
          const startTime=Date.parse(g.start+'T00:00:00Z');
          const stopTime=Date.parse((g.end && g.end < today ? g.end : today)+'T00:00:00Z');
          const fraction=Math.max(0,Math.min(1,(when-startTime)/(stopTime-startTime)));
          const base=kind==='clicks'?g.baseClicks:kind==='conversions'?g.baseConversions:g.ctrStart*g.impressions;
          const target=kind==='clicks'?g.clicks:kind==='conversions'?g.conversions:g.clicks*100;
          baseSum+=base; currentSum+=base+(target-base)*fraction;
        });
        return {index:currentSum/baseSum*100, actual:kind === 'ctr' ? currentSum/included.reduce((sum,g)=>sum+g.impressions,0) : currentSum};
      });
      const histories=['clicks','ctr','conversions'].map(history);
      metrics[0]={...metrics[0],current:clicks,value:clicks.toLocaleString(),start,change:`+${Math.round((clicks/baseClicks-1)*100)}% since goal start`,values:histories[0].map(p=>p.index),actualValues:histories[0].map(p=>p.actual)};
      metrics[1]={...metrics[1],current:ctr,value:`${ctr.toFixed(1)}%`,start,change:`+${(ctr-baseCtr).toFixed(2)} pp since goal start`,values:histories[1].map(p=>p.index),actualValues:histories[1].map(p=>p.actual)};
      metrics[2]={...metrics[2],current:conversions,value:conversions.toLocaleString(),start,change:`+${Math.round((conversions/baseConversions-1)*100)}% since goal start`,values:histories[2].map(p=>p.index),actualValues:histories[2].map(p=>p.actual)};
    }
  }
  const allSeries = [...(engagementGoals.length ? metrics.map(m=>({...m,goalCategory:'Engagement'})) : []), ...['Revenue','Revenue Efficiency','Customer LTV'].flatMap(name=>has(name) ? sets[name].map(m=>({...m,goalCategory:name})) : [])];
  const displayed = isGoalDetail && category === 'Engagement' ? activeGoalMetrics : category === 'All' ? allSeries : category === 'Engagement' ? metrics : (sets[category] ? [...sets[category], ...(submetrics[category] || [])] : metrics);
  if (!isGoalDetail && allRoot && category === 'All') {
    allRoot.innerHTML = `<div class="all-scorecards olympus-grid">${displayed.map(m=>`<article class="indexed-stat"><div class="indexed-stat-value"><span class="indexed-stat-label">${m.name}</span><strong>${m.value}</strong><small><img src="assets/goals/kpi-arrow-up.svg" alt=""><b>${m.change.split(' since ')[0]}</b></small></div></article>`).join('')}</div>`;
    layoutScorecards(allRoot.querySelector('.all-scorecards'));
  }
  const chartWidth = root.getBoundingClientRect().width || 900;
  const left = 40 * 900 / chartWidth, right = 900 - (isGoalDetail ? 44 : 14) * 900 / chartWidth;
  const x = i => left + i / 9 * (right - left);
  const isFiltered = !isGoalDetail && (category !== 'All' || selectedGoals.length !== sampleGoals.length);
  const chartValues = displayed.flatMap(m => m.values);
  const step = 5;
  const axisMin = isFiltered ? Math.floor((Math.min(...chartValues) - step) / step) * step : 80;
  const axisMax = isFiltered ? Math.ceil((Math.max(...chartValues) + step) / step) * step : 220;
  const tickStep = isFiltered ? (axisMax-axisMin <= 50 ? 5 : Math.ceil((axisMax-axisMin) / 5 / step) * step) : 25;
  const y = n => isGoalDetail ? 120 - n / 2500 * 120 : isFiltered ? (154 - 20 / 140 * 180) - (n-axisMin)/(axisMax-axisMin)*(100 / 140 * 180) : 154 - (n - 80) / 140 * 180;
  const begin = Date.parse((isGoalDetail ? '2026-11-15' : rangeStart) + 'T00:00:00Z');
  const end = Date.parse((!isGoalDetail ? rangeEnd : '2026-12-17') + 'T00:00:00Z');
  const position = date => (Date.parse(date + 'T00:00:00Z') - begin) / (end - begin) * 9;
  const localDates = Array.from({length:10}, (_, i) => new Date(begin + (end - begin) * i / 9).toLocaleDateString('en-US', {month:'short', day:'numeric', year:'numeric', timeZone:'UTC'}));
  const points = m => {
    if (!isGoalDetail && (isFiltered || category === 'All')) {
      if (category === 'All') {
        const start = Math.max(0, position(m.start));
        return m.values.map((value,i) => { const pos=start+(9-start)*i/9; return {pos,value,actual:m.actualValues?.[i],date:new Date(begin+(end-begin)*pos/9).toLocaleDateString('en-US',{month:'short',day:'numeric',year:'numeric',timeZone:'UTC'})}; });
      }
      return m.values.map((value, pos) => ({pos, value, actual:m.actualValues?.[pos], date:localDates[pos]}));
    }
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
  const filteredTicks = isFiltered ? Array.from({length:Math.floor((axisMax-axisMin)/tickStep)+1}, (_,i)=>axisMin+i*tickStep) : [];
  const grid = (isGoalDetail ? [0,500,1000,1500,2000,2500] : isFiltered ? filteredTicks : [100,125,150,175,200]).map(n => `<line class="outcomes-gridline" x1="${x(0)}" x2="${x(9)}" y1="${y(n)}" y2="${y(n)}"/><text x="0" y="${y(n)+4}">${n}</text>`).join('');
  const goalDates = [
    {category:'Engagement', status:'complete', name:'Increase Engagement', range:'Oct 2025 – Jun 2026', start:'2025-10-01', end:'2026-06-30'},
    {category:'Engagement', status:'complete', name:'Increase Engagement', range:'Mar – Aug 2026', start:'2026-03-01', end:'2026-08-31'},
    {category:'Engagement', status:'active', name:'Increase Engagement', range:'Nov 2026 – Jan 2027', start:'2026-11-15', end:'2027-01-14', active:true},
    {category:'Revenue', status:'active', name:'Increase Revenue', range:'Jan 2026 – Mar 2027', start:'2026-01-10', end:'2027-03-17', active:true},
    {category:'Revenue Efficiency', status:'inactive', name:'Increase Revenue Efficiency', range:'Mar – Dec 2026', start:'2026-03-16', end:null},
    {category:'Customer LTV', status:'complete', name:'Increase Customer Lifetime Value', range:'Dec 2025 – Oct 2026', start:'2025-12-01', end:'2026-10-11'}
  ];
  const milestones = goalDates.filter(goal => isGoalDetail || statuses.has(goal.status)).flatMap(goal => [goal.start && { ...goal, date:goal.start, event:'Goal Start' }, goal.end && { ...goal, date:goal.end, event:'Goal End' }, goal.active && { ...goal, date:'2026-12-17', event:'Today' }].filter(Boolean)).map(mark => ({...mark, pos:position(mark.date)})).filter(mark => mark.pos >= 0 && mark.pos <= 9);
  const markerMatches = (mark, i) => isGoalDetail ? false : category === 'All'
    ? displayed[i].goalCategory === mark.category
    : mark.category === category;
  const showLandingToday = !isGoalDetail && selectedGoals.some(g=>g.status === 'active');
  const landingTodayLine = showLandingToday ? `<line class="goal-marker-line" x1="${x(9)}" x2="${x(9)}" y1="${isFiltered ? y(axisMax) : y(200)}" y2="${isFiltered ? y(axisMin) : y(100)}" aria-hidden="true"/>` : '';
  const detailToday = 9 * 32 / 60;
  const detailSeries = (m, i) => {
    const scale = value => i === 1 ? y(value * 500) : y(value);
    const initial = i === 0 ? 920 : i === 1 ? 2.6 : 70;
    const trend = [0,.08,.18,.28,.4,.52,.65,.76,.88,1];
    const actual = trend.map((fraction, j) => ({pos:j * detailToday / 9, value:initial + (m.current-initial)*fraction}));
    const path = actual.map((p,j)=>`${j ? 'L' : 'M'} ${x(p.pos)} ${scale(p.value)}`).join(' ');
    const fmt = n => i === 1 ? `${n.toFixed(1)}%` : `${Math.round(n).toLocaleString()} ${m.name.toLowerCase()}`;
    const marker = (pos, value, label) => `<circle class="metric-date-dot ${m.color}" cx="${x(pos)}" cy="${scale(value)}" r="3" tabindex="0" role="button" data-goal-name="Increase Engagement" data-goal-range="Nov 2026 – Jan 2027" data-goal-event="${pos === 0 ? 'Goal Start' : pos === 9 ? 'Goal End' : 'Today'}" aria-label="${label}"></circle>`;
    return `${i === 0 ? `<line class="goal-marker-line" x1="${x(detailToday)}" x2="${x(detailToday)}" y1="${y(2500)}" y2="${y(0)}" aria-hidden="true"/>` : ''}<path class="outcomes-goal ${m.color}" d="${path}"/><path class="outcomes-goal ${m.color} outcomes-forecast" d="M ${x(detailToday)} ${scale(m.current)} L ${x(9)} ${scale(m.forecast)}"/><g class="goal-markers">${marker(0,initial,`Goal start · Nov 15, 2026 · ${m.name}: ${fmt(initial)}`)}${marker(detailToday,m.current,`Today · Dec 17, 2026 · ${m.name}: ${fmt(m.current)}`)}${marker(9,m.forecast,`Goal end · Jan 14, 2027 · ${m.name} forecast: ${fmt(m.forecast)}`)}</g>`;
  };
  const detailRightAxis = isGoalDetail ? [0,1,2,3,4,5].map(n=>`<text x="${x(9)+8}" y="${y(n*500)+4}">${n}%</text>`).join('') : '';
  const categoryLabels = [0,2.25,4.5,6.75,9].map((pos,i) => { const date = new Date(begin + (end-begin)*pos/9); const label = date.toLocaleDateString('en-US', {month:'short', year: i === 0 || i === 4 ? 'numeric' : undefined, timeZone:'UTC'}); return `<text class="chart-date-label" x="${x(pos)}" y="155" text-anchor="${i === 0 ? 'start' : i === 4 ? 'end' : 'middle'}">${label}</text>`; }).join('');
  if (observer) observer.disconnect();
  root.innerHTML = `<section class="influenced-chart" aria-label="Influenced metrics"><div class="indexed-stats olympus-grid">${category === 'All' ? '' : displayed.map(m=>`<article class="indexed-stat"><div class="indexed-stat-value"><span class="indexed-stat-label">${m.name}</span><strong>${m.value}</strong><small><img src="assets/goals/kpi-arrow-up.svg" ${m.change.startsWith("−") ? 'style="transform:rotate(180deg)"' : ''} alt=""><b>${m.change.split(" since ")[0]}</b> <span>since ${m.change.split(" since ")[1]}</span></small></div></article>`).join('')}</div><svg class="outcomes-svg" viewBox="0 0 900 167" preserveAspectRatio="none" role="img" aria-label="${isGoalDetail ? "Illustrative clicks and conversions use the left axis; CTR uses the right percentage axis. Forecasts begin after December 17." : `Indexed trends across ${category} goals. Each series begins at its first goal start date at index 100; values and dates are illustrative.`}">${grid}${landingTodayLine}<line class="marker-hover-guide" x1="0" x2="0" y1="${isGoalDetail ? y(2500) : isFiltered ? y(axisMax) : y(200)}" y2="${isGoalDetail ? y(0) : isFiltered ? y(axisMin) : y(100)}" visibility="hidden" aria-hidden="true"/>${detailRightAxis}${displayed.map((m,i)=>`<g data-metric-line="${i}">${isGoalDetail ? detailSeries(m,i) : `<path class="outcomes-goal ${m.color}" d="${curve(points(m))}"/>${points(m).map(({value:v,pos,date,actual})=>`<circle class="indexed-hit" cx="${x(pos)}" cy="${y(v)}" r="8"><title>${m.name} · ${date}: ${m.percent ? ((actual ?? m.current*v/m.values.at(-1))).toFixed(2)+'%' : m.ratio ? ((actual ?? m.current*v/m.values.at(-1))).toFixed(2)+'×' : (m.currency ? '$' : '') + (m.decimal ? ((actual ?? m.current*v/m.values.at(-1))).toFixed(2) : Math.round((actual ?? m.current*v/m.values.at(-1))).toLocaleString())} · Index ${v}</title></circle>`).join('')}<g class="goal-markers">${milestones.filter(mark=>markerMatches(mark,i)).map(mark=>`<circle class="metric-date-dot ${m.color}" cx="${x(mark.pos)}" cy="${curveY(points(m), mark.pos)}" r="3" tabindex="0" role="button" data-goal-name="${mark.name}" data-goal-range="${mark.range}" data-goal-event="${mark.event}" aria-label="${mark.event === 'Today' ? 'Today · Dec 17, 2026' : `${mark.name} · ${mark.range} · ${mark.event}`}"></circle>`).join('')}</g>`}</g>`).join('')}${isGoalDetail ? `<text class="detail-date-label" x="${x(0)}" y="155">Nov 15, 2026</text><text class="detail-date-label detail-intermediate-date" x="${x(detailToday / 2)}" y="155" text-anchor="middle">Dec 1</text><text class="detail-date-label" x="${x(detailToday)}" y="155" text-anchor="middle">Dec 17</text><text class="detail-date-label detail-intermediate-date" x="${x((detailToday + 9) / 2)}" y="155" text-anchor="middle">Dec 31</text><text class="detail-date-label" x="${x(9)}" y="155" text-anchor="end">Jan 14, 2027</text>` : isFiltered ? categoryLabels : `<text class="chart-date-label" x="${x(0)}" y="155">Oct 2025</text><text class="indexed-jan-label chart-date-label" x="${x(1.8)}" y="155" text-anchor="middle">Jan 2026</text><text class="chart-date-label" x="${x(3.6)}" y="155" text-anchor="middle">Apr</text><text class="chart-date-label" x="${x(5.4)}" y="155" text-anchor="middle">Jul</text><text class="indexed-oct-label chart-date-label" x="${x(7.2)}" y="155" text-anchor="middle">Oct</text><text class="chart-date-label" x="${x(9)}" y="155" text-anchor="end">Dec 17, 2026</text>`}</svg><p class="milestone-detail" aria-live="polite" hidden></p><div class="outcomes-legend">${displayed.map((m,i)=>`<button type="button" class="metric-legend-button" data-metric-toggle="${i}" aria-pressed="true"><i class="metric-legend-dot ${m.color}"></i>${m.name} <span>${m.value}</span></button>`).join('')}</div></section>`;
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
    if (category === 'All' && allRoot?.querySelector('.all-scorecards')) layoutScorecards(allRoot.querySelector('.all-scorecards'));
    const sx = box.width / 900, sy = box.height / 167;
    svg.setAttribute('viewBox', `0 0 ${box.width} ${box.height}`);
    chartLayer.setAttribute('transform', `scale(${sx} ${sy})`);
    if (isGoalDetail) chartLayer.querySelectorAll('.detail-date-label').forEach(label => label.setAttribute('y', String(y(0) + 23 / sy)));
    if (!isGoalDetail) chartLayer.querySelectorAll('.chart-date-label').forEach(label => label.setAttribute('y', String((isFiltered ? y(axisMin) : y(100)) + 23 / sy)));
    chartLayer.querySelectorAll('text, circle').forEach(el => {
      const cx = Number(el.getAttribute(el.tagName === 'text' ? 'x' : 'cx')) || 0;
      const cy = Number(el.getAttribute(el.tagName === 'text' ? 'y' : 'cy')) || 0;
      el.setAttribute('transform', `translate(${cx} ${cy}) scale(${1/sx} ${1/sy}) translate(${-cx} ${-cy})`);
    });
    {
      const label = chartLayer.querySelector(isGoalDetail ? '.detail-date-label' : '.chart-date-label');
      const legend = root.querySelector('.outcomes-legend');
      if (label && legend) legend.style.marginTop = `${16 - (svg.getBoundingClientRect().bottom - label.getBoundingClientRect().bottom)}px`;
    }
  };
  observer = new ResizeObserver(resizeChart);
  observer.observe(svg);
  resizeChart();
  }
  window.renderOutcomesChart = render;
  render(document.body.dataset.page === 'detail' ? 'Engagement' : 'All');
  root.addEventListener('click', event => {
    const toggle = event.target.closest('[data-metric-toggle]');
    if (toggle) { const active = toggle.getAttribute('aria-pressed') === 'true'; toggle.setAttribute('aria-pressed', String(!active)); root.querySelector(`[data-metric-line="${toggle.dataset.metricToggle}"]`).style.display = active ? 'none' : ''; return; }
    const markersToggle = event.target.closest('[data-markers-toggle]');
    if (markersToggle) { const active = markersToggle.getAttribute('aria-pressed') === 'true'; markersToggle.setAttribute('aria-pressed',String(!active)); markersToggle.textContent = active ? 'Show goal dates' : 'Hide goal dates'; root.querySelectorAll('.goal-markers').forEach(group => group.style.display = active ? 'none' : ''); root.querySelector('.milestone-detail').hidden = true; return; }
    const dot = event.target.closest('.metric-date-dot');
    if (dot) dot.focus();
  });
  {
    const showMarker = event => {
      const dot = event.target.closest('.metric-date-dot');
      if (!dot) return;
      const detail = root.querySelector('.milestone-detail');
      const bounds = root.getBoundingClientRect(), mark = dot.getBoundingClientRect();
      const guide = root.querySelector('.marker-hover-guide');
      const xPos = dot.getAttribute('cx');
      root.querySelectorAll('.metric-date-dot').forEach(marker => marker.classList.toggle('is-date-active', Math.abs(Number(marker.getAttribute('cx')) - Number(xPos)) < 0.01));
      guide.setAttribute('x1', xPos); guide.setAttribute('x2', xPos); guide.setAttribute('visibility', 'visible');
      const name = dot.dataset.goalName, range = dot.dataset.goalRange, kind = dot.dataset.goalEvent;
      const rows = [name, range, kind];
      detail.replaceChildren(...rows.map((value,i) => { const el = document.createElement(i === 0 ? 'strong' : 'span'); el.textContent = value; return el; }));
      detail.hidden = false;
      const halfWidth = detail.offsetWidth / 2;
      detail.style.left = `${Math.max(halfWidth, Math.min(mark.left - bounds.left + mark.width / 2, bounds.width - halfWidth))}px`;
      detail.style.top = `${mark.top - bounds.top}px`;
    };
    const hideMarker = event => { if (event.target.matches('.metric-date-dot')) { root.querySelector('.milestone-detail').hidden = true; root.querySelector('.marker-hover-guide').setAttribute('visibility','hidden'); root.querySelectorAll('.metric-date-dot.is-date-active').forEach(marker => marker.classList.remove('is-date-active')); } };
    root.addEventListener('pointerover', showMarker); root.addEventListener('pointerout', hideMarker);
    root.addEventListener('focusin', showMarker); root.addEventListener('focusout', hideMarker);
  }
  root.addEventListener('keydown', event => { if (event.target.matches('.metric-date-dot') && (event.key === 'Enter' || event.key === ' ')) { event.preventDefault(); event.target.dispatchEvent(new MouseEvent('click',{bubbles:true})); } });
})();
