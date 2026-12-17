(() => {
  const metrics = [
    { title: 'Opens', icon: 'mail-open', current: '4.02M', forecast: '4.02M', trend: '0.11%' },
    { title: 'Clicks', icon: 'mouse-pointer-click', current: '53.41K', forecast: '54.02K', trend: '1.14%' },
    { title: 'Open Rate', icon: 'eye', current: '39.74', forecast: '39.79', unit: '%', trend: '0.11%' },
  ];
  const value = (number, unit) => `${number}${unit || ''}`;
  document.querySelector('.forecast-grid').innerHTML = metrics.map(metric => `<article class="forecast-card statistic-scorecard"><div class="scorecard-heading"><span class="scorecard-icon"><img src="assets/goals/${metric.icon}.svg" alt=""></span><h3>${metric.title}</h3></div><div class="scorecard-values"><div class="scorecard-stat"><span class="scorecard-label">Current</span><strong class="scorecard-current">${value(metric.current, metric.unit)}</strong></div><span class="scorecard-arrow" aria-hidden="true"></span><div class="scorecard-stat"><span class="scorecard-label">Forecast</span><strong class="scorecard-value">${value(metric.forecast, metric.unit)}</strong><span class="scorecard-trend"><img src="assets/goals/kpi-arrow-up.svg" alt="Increase"> ${metric.trend}</span></div></div></article>`).join('');
  const appNav = document.querySelector('.app-nav');
  const landingLink = document.createElement('a');
  landingLink.className = 'rec-landing-link';
  landingLink.href = 'recs-landing.html';
  landingLink.textContent = 'Recommendations';
  appNav.querySelector('.placeholder-heading').replaceWith(landingLink);
  appNav.classList.add('has-sections');
  const tabs = document.createElement('div');
  tabs.className = 'rec-detail-tabs';
  tabs.innerHTML = '<div class="segmented" role="group" aria-label="Recommendation detail views"><button type="button" class="active" aria-pressed="true">Overview</button><button type="button" aria-pressed="false">Activate</button></div>';
  appNav.append(tabs);
  const viewButtons = tabs.querySelectorAll('button');
  const continueButton = document.createElement('button');
  continueButton.type = 'button';
  continueButton.className = 'primary-button rec-continue';
  continueButton.textContent = 'Activate Now';
  continueButton.disabled = true;
  continueButton.hidden = true;
  document.querySelector('.app-nav').append(continueButton);
  const campaigns = [
    { name: 'ZCA-2923 - JobsOhio Business Attraction FY27', children: [
      { name: 'Standard Display', children: ['C-Suite + Aerospace & Aviation - Web', 'C-Suite - Web', 'C-Suite + Healthcare - Web', 'C-Suite + Advanced Manufacturing - Web', 'C-Suite + Military & Federal - Web', 'C-Suite + Information Technology - Web'] },
      { name: 'Added Value Display', children: ['C-Suite + Healthcare - Web', 'C-Suite + Military & Federal - Web'] },
    ] },
    { name: 'ZCA-2862 - JobsOhio Talent FY27 - Consideration (CPA)', children: [
      { name: 'Display - Consideration', children: ['Media RTG - OLV', 'Skilled NOT Psychographics', 'Professional NOT Psychographics', 'Media RTG - CTV'] },
    ] },
  ];
  const normalize = (item, id) => typeof item === 'string'
    ? { name: item, id }
    : { ...item, id, children: item.children.map((child, index) => normalize(child, `${id}-${index}`)) };
  const tree = campaigns.map((campaign, index) => normalize(campaign, `${index}`));
  const leaves = node => node.children ? node.children.flatMap(leaves) : [node.id];
  const allLeaves = tree.flatMap(leaves);
  const selected = new Set();
  let activationType = null;
  const sampleActive = new URLSearchParams(location.search).get('state') === 'active';
  let activationState = sampleActive ? 'active' : 'available';
  const accordionTriggers = document.querySelectorAll('.accordion-trigger');
  const openAccordion = index => {
    const button = accordionTriggers[index];
    button.setAttribute('aria-expanded', 'true');
    document.getElementById(button.getAttribute('aria-controls')).hidden = false;
  };
  accordionTriggers.forEach(button => button.addEventListener('click', () => {
    const expanded = button.getAttribute('aria-expanded') === 'true';
    button.setAttribute('aria-expanded', String(!expanded));
    document.getElementById(button.getAttribute('aria-controls')).hidden = expanded;
  }));
  const syncActivation = () => {
    continueButton.disabled = activationState !== 'available' || selected.size === 0 || !activationType;
  };
  document.querySelectorAll('.activation-card').forEach(button => button.addEventListener('click', () => {
    activationType = button.dataset.type;
    document.querySelectorAll('.activation-card').forEach(item => {
      const active = item === button;
      item.setAttribute('aria-pressed', String(active));
    });
    openAccordion(2);
    syncActivation();
  }));
  const expanded = new Set(tree.map(node => node.id));
  const tbody = document.querySelector('.activate-table tbody');
  const selectAll = document.querySelector('[data-select-all]');
  const summaryCount = document.querySelector('.changes-count');
  const summaryRows = document.querySelector('.changes-rows');
  const settingStatus = value => {
    const status = document.createElement('span');
    status.className = value === 'Enabled' ? 'setting-status setting-enabled' : 'setting-status setting-disabled';
    const icon = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    icon.setAttribute('viewBox', '0 0 24 24');
    icon.setAttribute('fill', 'none');
    icon.setAttribute('stroke', 'currentColor');
    icon.setAttribute('stroke-width', '2');
    icon.setAttribute('stroke-linecap', 'round');
    icon.setAttribute('stroke-linejoin', 'round');
    icon.setAttribute('aria-hidden', 'true');
    icon.innerHTML = value === 'Enabled' ? '<path d="M20 6 9 17l-5-5"/>' : '<circle cx="12" cy="12" r="10"/><path d="m4.93 4.93 14.14 14.14"/>';
    const label = document.createElement('span');
    label.textContent = value;
    status.append(icon, label);
    return status;
  };
  const renderSummary = () => {
    summaryCount.textContent = `· ${selected.size} ${selected.size === 1 ? 'tactic' : 'tactics'}`;
    summaryRows.replaceChildren();
    tree.forEach(campaign => {
      const groups = campaign.children.map(group => ({ group, tactics: group.children.filter(tactic => selected.has(tactic.id)) })).filter(item => item.tactics.length);
      if (!groups.length) return;
      const campaignRow = summaryRows.insertRow();
      campaignRow.className = 'changes-campaign-row';
      const campaignCell = document.createElement('th');
      campaignCell.scope = 'row';
      campaignCell.textContent = campaign.name;
      campaignRow.append(campaignCell);
      campaignRow.insertCell();
      groups.forEach(({ group, tactics }) => {
        const groupRow = summaryRows.insertRow();
        groupRow.className = 'changes-group-row';
        groupRow.insertCell().textContent = group.name;
        groupRow.insertCell();
        tactics.forEach(tactic => {
          const row = summaryRows.insertRow();
          row.insertCell().textContent = tactic.name;
          const cell = row.insertCell();
          const transition = document.createElement('span');
          transition.className = 'changes-transition';
          const arrow = document.createElement('span');
          arrow.textContent = '→';
          arrow.setAttribute('aria-label', 'to');
          transition.append(settingStatus('Disabled'), arrow, settingStatus('Enabled'));
          cell.append(transition);
        });
      });
    });
  };
  const updateCheckbox = (checkbox, ids) => {
    const count = ids.filter(id => selected.has(id)).length;
    checkbox.checked = count === ids.length;
    checkbox.indeterminate = count > 0 && count < ids.length;
  };
  function render() {
    tbody.replaceChildren();
    const addRow = (node, depth) => {
      const row = document.createElement('tr');
      const selectionCell = row.insertCell();
      const checkbox = document.createElement('input');
      checkbox.type = 'checkbox';
      checkbox.setAttribute('aria-label', `Select ${node.name}`);
      updateCheckbox(checkbox, leaves(node));
      checkbox.addEventListener('change', () => {
        leaves(node).forEach(id => checkbox.checked ? selected.add(id) : selected.delete(id));
        render();
        if (checkbox.checked) openAccordion(1);
        tbody.querySelector(`[data-node="${node.id}"] input`)?.focus();
      });
      selectionCell.append(checkbox);
      const nameCell = row.insertCell();
      const name = document.createElement('div');
      name.className = 'activate-name';
      name.style.setProperty('--depth', depth);
      if (node.children) {
        const toggle = document.createElement('button');
        toggle.type = 'button';
        toggle.className = 'activate-toggle';
        toggle.setAttribute('aria-expanded', String(expanded.has(node.id)));
        toggle.setAttribute('aria-label', `${expanded.has(node.id) ? 'Collapse' : 'Expand'} ${node.name}`);
        const icon = document.createElement('img');
        icon.alt = '';
        icon.src = `assets/goals/tree-chevron-${expanded.has(node.id) ? 'down' : 'right'}.svg`;
        toggle.append(icon);
        toggle.addEventListener('click', () => {
          expanded.has(node.id) ? expanded.delete(node.id) : expanded.add(node.id);
          render();
          tbody.querySelector(`[data-node="${node.id}"] .activate-toggle`)?.focus();
        });
        name.append(toggle);
      } else {
        const spacer = document.createElement('span');
        spacer.className = 'activate-toggle-spacer';
        name.append(spacer);
      }
      const label = document.createElement('span');
      label.textContent = node.name;
      label.addEventListener('mouseenter', () => { label.title = label.scrollWidth > label.clientWidth ? node.name : ''; });
      name.append(label);
      nameCell.append(name);
      row.dataset.node = node.id;
      row.classList.toggle('activate-group', Boolean(node.children));
      const addSetting = value => {
        const cell = row.insertCell();
        if (node.children) { cell.textContent = '—'; return; }
        cell.append(settingStatus(value));
      };
      addSetting('Disabled');
      addSetting('Enabled');
      addSetting(selected.has(node.id) ? 'Enabled' : 'Disabled');
      tbody.append(row);
      if (node.children && expanded.has(node.id)) node.children.forEach(child => addRow(child, depth + 1));
    };
    tree.forEach(node => addRow(node, 0));
    updateCheckbox(selectAll, allLeaves);
    renderSummary();
    syncActivation();
  }
  selectAll.addEventListener('change', () => {
    allLeaves.forEach(id => selectAll.checked ? selected.add(id) : selected.delete(id));
    render();
    if (selectAll.checked) openAccordion(1);
  });
  render();
  const views = [document.querySelector('#rec-overview'), document.querySelector('#rec-activate')];
  const statusBadge = document.querySelector('.rec-detail-meta .rec-card-status');
  const overviewButton = document.querySelector('#activate-now');
  const overviewActions = overviewButton.closest('.rec-detail-actions');
  const spinner = '<svg class="activation-spinner" viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="M14 8.00005C13.9999 9.26711 13.5988 10.5016 12.854 11.5267C12.1092 12.5517 11.059 13.3147 9.85392 13.7062C8.64886 14.0977 7.3508 14.0976 6.14576 13.7061C4.94073 13.3145 3.89059 12.5515 3.14584 11.5264C2.4011 10.5013 1.99999 9.26677 2 7.99971C2.00001 6.73265 2.40114 5.49812 3.14589 4.47305C3.89065 3.44798 4.9408 2.68499 6.14584 2.29343C7.35088 1.90188 8.64895 1.90186 9.854 2.29338" stroke="currentColor" stroke-width="1.33" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  statusBadge.setAttribute('aria-live', 'polite');
  const showActivation = (active, soften = false) => {
    views[0].classList.toggle('activation-return', !active && soften);
    views[0].hidden = active;
    views[1].hidden = !active;
    continueButton.hidden = !active || activationState === 'active';
    overviewActions.hidden = active;
    viewButtons.forEach((button, index) => {
      const selected = index === Number(active);
      button.classList.toggle('active', selected);
      button.setAttribute('aria-pressed', String(selected));
    });
  };
  const overview = document.querySelector('#rec-overview');
  const overviewColumns = overview.querySelector('.rec-detail-columns');
  const side = overview.querySelector('.rec-detail-side');
  const description = overview.querySelector('.rec-intro');
  const aboutSection = description.closest('section');
  const title = side.querySelector('.rec-detail-title');
  const intro = document.createElement('div');
  intro.className = 'rec-overview-intro';
  intro.append(title, description);
  aboutSection.remove();
  const copy = overview.querySelector('.rec-detail-main');
  const copyInner = document.createElement('div');
  copyInner.className = 'rec-copy-inner';
  copyInner.append(...copy.childNodes);
  copy.append(copyInner);
  const forecastGrid = overview.querySelector('.forecast-grid');
  const visualization = document.createElement('section');
  visualization.className = 'rec-visualization';
  visualization.setAttribute('aria-label', 'Recommendation metrics');
  visualization.innerHTML = `<div class="segmented rec-metric-tabs" role="group" aria-label="Recommendation metrics view"><button type="button" data-metric-view="forecasts" aria-pressed="true" class="active">Forecasts</button><button type="button" data-metric-view="performance" aria-pressed="false">Performance</button></div><div class="rec-metric-views"><div class="rec-forecast-view"></div><section class="active-performance metric-view-inactive" aria-hidden="true" inert></section></div>`;
  visualization.querySelector('.rec-forecast-view').prepend(forecastGrid);
  const activePerformance = visualization.querySelector('.active-performance');
  const unified = document.createElement('article');
  unified.className = 'rec-unified';
  unified.append(intro, visualization, copy);
  overview.replaceChildren(unified, side);
  const metricButtons = [...visualization.querySelectorAll('[data-metric-view]')];
  const forecastView = visualization.querySelector('.rec-forecast-view');
  function showMetricView(view) {
    const isPerformance = view === 'performance';
    forecastView.classList.toggle('metric-view-inactive', isPerformance);
    forecastView.inert = isPerformance;
    forecastView.setAttribute('aria-hidden', String(isPerformance));
    activePerformance.classList.toggle('metric-view-inactive', !isPerformance);
    activePerformance.inert = !isPerformance;
    activePerformance.setAttribute('aria-hidden', String(!isPerformance));
    metricButtons.forEach(button => { const selected = button.dataset.metricView === view; button.classList.toggle('active', selected); button.setAttribute('aria-pressed', String(selected)); });
  }
  metricButtons.forEach(button => button.addEventListener('click', () => showMetricView(button.dataset.metricView)));
  activePerformance.innerHTML = '<h2>Performance since activation</h2><p class="performance-description">Performance will be available after activation.</p>';
  const historyMetrics = [
    { name:'Opens', current:'4.04M', change:'↑ 0.5%', forecast:'4.02M', values:[32,34,36,37,38,40,41] },
    { name:'Clicks', current:'54.2K', change:'↑ 1.5%', forecast:'54.02K', values:[51,52,52,53,55,57,59] },
    { name:'Open Rate', current:'39.9%', change:'↑ 0.4%', forecast:'39.79%', values:[39,40,39,40,41,42,42] }
  ];
  const performanceChart = metric => {
    const min = Math.min(...metric.values)-3, max = Math.max(...metric.values)+3;
    const points = metric.values.map((n,i) => `${10+i*36},${62-(n-min)/(max-min)*50}`).join(' ');
    return `<svg class="rec-performance-chart" viewBox="0 0 236 80" role="img" aria-label="Illustrative ${metric.name} performance from November 17 to December 15. Activated December 1."><line x1="10" x2="226" y1="62" y2="62" class="rec-chart-grid"/><line x1="118" x2="118" y1="5" y2="62" class="rec-chart-activation"/><polyline points="${points}" class="rec-chart-line"/></svg>`;
  };
  function renderActiveOverview(hasHistory, tacticCount) {
    const summary = `Mobile App delivery was enabled for ${tacticCount} ${tacticCount === 1 ? 'tactic' : 'tactics'} on ${hasHistory ? 'Dec 1, 2026' : 'Dec 15, 2026'}.`;
    const cards = historyMetrics.map(metric => `<article class="performance-card"><h3>${metric.name}</h3>${hasHistory ? `<strong class="performance-value">${metric.current}</strong><p class="performance-change">${metric.change} <span>since activation · Dec 1–15</span></p>${performanceChart(metric)}<div class="performance-dates"><span>Nov 17</span><span>Activated Dec 1</span><span>Dec 15</span></div>` : '<p class="performance-empty">Performance data isn’t available yet.</p>'}<p class="performance-original">Originally forecast: <strong>${metric.forecast}</strong><br><span>Forecast at activation · through Jan 14, 2027</span></p></article>`).join('');
    activePerformance.innerHTML = `<p class="performance-summary">${summary}</p><h2>Performance since activation</h2><p class="performance-description">Affected tactics · illustrative sample data</p><div class="performance-grid">${cards}</div>`;
  }
  if (sampleActive) {
    statusBadge.classList.replace('available', 'rec-status-active');
    statusBadge.textContent = 'Active';
    overviewButton.classList.add('rec-manage-button');
    overviewButton.textContent = 'Manage';
    viewButtons[1].textContent = 'Manage';
    renderActiveOverview(true, 4);
    showMetricView('performance');
  }
  continueButton.addEventListener('click', () => {
    if (activationState !== 'available') return;
    activationState = 'loading';
    viewButtons[1].style.minWidth = `${viewButtons[1].offsetWidth}px`;
    viewButtons[1].innerHTML = spinner;
    viewButtons[1].setAttribute('aria-label', 'Activating recommendation');
    viewButtons[1].setAttribute('aria-busy', 'true');
    continueButton.style.minWidth = `${continueButton.offsetWidth}px`;
    continueButton.innerHTML = spinner;
    continueButton.setAttribute('aria-label', 'Activating recommendation');
    continueButton.setAttribute('aria-busy', 'true');
    continueButton.disabled = true;
    window.setTimeout(() => {
        activationState = 'active';
        viewButtons[1].textContent = 'Manage';
        viewButtons[1].removeAttribute('aria-label');
        viewButtons[1].removeAttribute('aria-busy');
        viewButtons[1].style.minWidth = '';
        continueButton.textContent = 'Activate Now';
        continueButton.removeAttribute('aria-label');
        continueButton.removeAttribute('aria-busy');
        continueButton.style.minWidth = '';
        statusBadge.classList.replace('available', 'rec-status-active');
        statusBadge.textContent = 'Active';
        overviewButton.classList.add('rec-manage-button');
        overviewButton.textContent = 'Manage';
        renderActiveOverview(false, selected.size);
        showMetricView('performance');
        showActivation(false, true);
    }, 1100);
  });
  viewButtons.forEach((button, index) => button.addEventListener('click', () => showActivation(index === 1)));
  overviewButton.addEventListener('click', () => {
    showActivation(true);
    viewButtons[1].focus();
  });
})();
