(() => {
  const root = document.querySelector('#goal-chart');
  const dates = ['Nov 15', 'Nov 25', 'Dec 5', 'Dec 15', 'Dec 25', 'Jan 4', 'Jan 14'];
  const x = i => 48 + i * 91;
  const labels = dates.map((date,i) => `<text x="${x(i)}" y="201" text-anchor="middle">${date}</text>`).join('');
  const availableCount = [...document.querySelectorAll('.recommendation-grid .recommendation-card[data-status="available"]')].filter(card => card.querySelector('.rec-header-goal')?.textContent.trim() === 'Increase Engagement').length;
  const metrics = [
    {name:'Clicks', current:'269,858.62', change:'↑ 26.0%', points:[100,108,117,126,134,143,151], scenario:[126,140,153,165], forecastValue:'323,402', scenarioValue:'353,386'},
    {name:'Conversions', current:'709.96', change:'↑ 21.0%', points:[100,105,112,121,130,140,148], scenario:[121,137,151,165], forecastValue:'868.38', scenarioValue:'968.13'},
    {name:'CPC', current:'$4.75', change:'↓ 8.0%', points:[100,98,95,92,89,87,84], scenario:[92,86,82,78], forecastValue:'$4.34', scenarioValue:'$4.03'},
    {name:'CPA', current:'$1,120', change:'↓ 5.0%', points:[100,102,98,95,92,89,86], scenario:[95,89,84,80], forecastValue:'$1,013.89', scenarioValue:'$943.16'}
  ];
  const spark = metric => {
    const min = Math.min(...metric.points, ...metric.scenario) - 5, max = Math.max(...metric.points, ...metric.scenario) + 5;
    const point = (v,i) => `${8+i*39},${65-(v-min)/(max-min)*52}`;
    const actual = metric.points.slice(0,4).map(point).join(' ');
    const forecast = metric.points.slice(3).map((v,i)=>point(v,i+3)).join(' ');
    const scenario = metric.scenario.map((v,i)=>point(v,i+3)).join(' ');
    return `<svg class="metric-spark" viewBox="0 0 250 76" role="img" aria-label="Illustrative ${metric.name} trend from November 15 through January 14; forecast begins December 15."><line x1="8" y1="65" x2="242" y2="65" class="metric-gridline"/><line x1="125" y1="6" x2="125" y2="65" class="metric-today"/><polyline points="${actual}" class="metric-line"/><polyline points="${forecast}" class="metric-line metric-forecast"/><polyline points="${scenario}" class="metric-line metric-scenario-line" hidden/></svg>`;
  };
  root.innerHTML = `<div class="metrics-dashboard-heading"><div><strong>Influenced metrics</strong><p>Sample data · Nov 15, 2026 – Jan 14, 2027</p></div><div class="scenario-control"><span>Forecast scenario</span><div class="segmented" role="group" aria-label="Forecast scenario"><button type="button" class="active" aria-pressed="true" data-scenario="current">Current</button><button type="button" aria-pressed="false" data-scenario="available">With available recs</button></div></div></div><p class="scenario-description">Projected results if all ${availableCount} available recommendations are activated.</p><div class="metric-grid">${metrics.map(m => `<section class="metric-cell"><h3>${m.name}</h3><strong class="metric-value">${m.current}</strong><p class="metric-change">${m.change} <span>since goal start</span></p>${spark(m)}<div class="metric-dates"><span>Nov 15</span><span>Today</span><span>Jan 14</span></div><p class="metric-scenario-status" hidden>Current forecast: ${m.forecastValue}<br>With available recs: <strong>${m.scenarioValue}</strong></p></section>`).join('')}</div><p class="metric-chart-key"><span class="metric-key-solid"></span> Actual <span class="metric-key-dashed"></span> Current forecast <span class="metric-key-scenario" hidden></span><span class="metric-scenario-key-label" hidden>Sample scenario</span></p><p class="chart-note">Sample trends and cost rates; current counts sum the five active recommendation values.</p><p class="scenario-unavailable" hidden>Scenario values are illustrative only and are not calculated from individual recommendation forecasts.</p>`;
  root.querySelectorAll('[data-scenario]').forEach(button => button.addEventListener('click', () => {
    const selected = button.dataset.scenario === 'available';
    root.querySelectorAll('[data-scenario]').forEach(option => { const active = option === button; option.classList.toggle('active', active); option.setAttribute('aria-pressed', String(active)); });
    root.querySelectorAll('.metric-scenario-status').forEach(status => { status.hidden = !selected; });
    root.querySelectorAll('.metric-scenario-line, .metric-key-scenario, .metric-scenario-key-label').forEach(element => { element.toggleAttribute('hidden', !selected); });
    root.querySelector('.scenario-unavailable').hidden = !selected;
  }));
  const progress = document.createElement('div');
  progress.id = 'goal-progress-chart';
  const py = value => 176 - value / 2500 * 150;
  const progressPoints = [[0,0],[3,90],[6,310],[9,390],[12,620],[15,750],[18,820],[21,990],[24,1250],[27,1380],[30,1840],[40,1950],[50,2070],[60,2180]];
  const progressGrid = [0, 500, 1000, 1500, 2000, 2500].map(n => `<line x1="48" y1="${py(n)}" x2="594" y2="${py(n)}" class="chart-gridline"/><text x="40" y="${py(n)+4}" text-anchor="end">${n >= 1000 ? (n/1000) + 'k' : n}</text>`).join('');
  const points = (values) => values.map(([day,value]) => `${48 + day * 9.1},${py(value)}`).join(' ');
  progress.innerHTML = `<div class="chart-heading"><strong>Clicks progress</strong><span>Sample data · Nov 15, 2026 – Jan 14, 2027</span></div><p class="chart-caption">1,840 of 2,000 clicks · 92% of target · forecast 2,180</p><svg class="goal-chart-svg" viewBox="0 0 642 210" role="img" aria-label="Sample goal progress: 1,840 clicks today toward a target of 2,000, with 2,180 forecast by January 14.">${progressGrid}${labels}<line x1="48" x2="594" y1="${py(2000)}" y2="${py(2000)}" class="chart-target"/><text x="54" y="${py(2000)-6}" text-anchor="start">Target 2,000</text><polyline class="chart-series" fill="none" stroke="var(--colors-blue-500)" points="${points(progressPoints.filter(([day]) => day <= 30))}"/><polyline class="chart-series chart-forecast" fill="none" stroke="var(--colors-blue-500)" points="${points(progressPoints.filter(([day]) => day >= 30))}"/><circle cx="${x(3)}" cy="${py(1840)}" r="4" fill="var(--colors-blue-500)"/><line class="chart-today" x1="${x(3)}" y1="24" x2="${x(3)}" y2="176"/><text x="${x(3)+5}" y="23">Today</text></svg><div class="chart-legend"><span><span class="chart-dot progress-dot"></span> Clicks</span><span><span class="chart-key-forecast"></span> Forecast</span><span><span class="chart-key-target"></span> Target</span></div><p class="chart-note">Dates and intermediate values are illustrative.</p>`;
  root.before(progress);
  root.hidden = true;
  const toggle = document.querySelector('[aria-label="Goal visualization"]');
  toggle.addEventListener('click', event => {
    if (event.target.tagName !== 'BUTTON') return;
    const showProgress = event.target.textContent === 'Goal Progress';
    root.hidden = showProgress;
    progress.hidden = !showProgress;
  });
})();
