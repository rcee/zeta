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
  const openAccordion = panelId => {
    const button = document.querySelector(`.accordion-trigger[aria-controls="${panelId}"]`);
    button.setAttribute('aria-expanded', 'true');
    document.getElementById(button.getAttribute('aria-controls')).hidden = false;
  };
  accordionTriggers.forEach(button => button.addEventListener('click', () => {
    const expanded = button.getAttribute('aria-expanded') === 'true';
    button.setAttribute('aria-expanded', String(!expanded));
    document.getElementById(button.getAttribute('aria-controls')).hidden = expanded;
  }));
  const syncActivation = () => {
    const details = document.querySelector('.test-details');
    details.hidden = activationType !== 'test';
    details.querySelector('.email-test-instructions').hidden = activationType !== 'test';
    continueButton.disabled = activationState !== 'available' || selected.size === 0 || !activationType;
  };
  document.querySelectorAll('.activation-card').forEach(button => button.addEventListener('click', () => {
    activationType = button.dataset.type;
    document.querySelectorAll('.activation-card').forEach(item => {
      const active = item === button;
      item.setAttribute('aria-pressed', String(active));
      item.querySelector('.launch-card-action').textContent = active ? 'Selected' : 'Select';
    });
    syncActivation();
  }));
  const expanded = new Set(tree.map(node => node.id));
  const tacticTable = document.querySelector('.activate-table');
  const sizeSettingColumns = () => {
    const headers = [...tacticTable.querySelectorAll('thead th:not(.setting-gutter)')].slice(2);
    const canvas = document.createElement('canvas');
    const context = canvas.getContext('2d');
    const style = getComputedStyle(headers[0]);
    context.font = `${style.fontStyle} ${style.fontWeight} ${style.fontSize} ${style.fontFamily}`;
    const width = Math.ceil(Math.max(...headers.map(header => context.measureText(header.textContent.trim()).width)) + parseFloat(style.paddingLeft) + parseFloat(style.paddingRight));
    document.querySelector('.activation-accordion').style.setProperty('--tactic-setting-width', `${width}px`);
  };
  sizeSettingColumns();
  document.fonts?.ready.then(sizeSettingColumns);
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
    document.querySelector('.choices-section').hidden = selected.size === 0;
    summaryCount.textContent = `${selected.size} ${selected.size === 1 ? 'Tactic' : 'Tactics'} Changed`;
    summaryRows.replaceChildren();
    const addSummaryRow = (node, depth) => {
      if (!leaves(node).some(id => selected.has(id))) return;
      const row = summaryRows.insertRow();
      const emptySelection = row.insertCell();
      emptySelection.setAttribute('aria-hidden', 'true');
      const nameCell = row.insertCell();
      const name = document.createElement('div');
      name.className = 'activate-name';
      name.dataset.depth = depth;
      name.style.setProperty('--depth', depth);
      const spacer = document.createElement('span');
      spacer.className = 'activate-toggle-spacer';
      spacer.setAttribute('aria-hidden', 'true');
      const label = document.createElement('span');
      label.textContent = node.name;
      name.append(spacer, label);
      nameCell.append(name);
      const nameCurrentGutter = row.insertCell();
      nameCurrentGutter.className = 'name-current-gutter';
      nameCurrentGutter.setAttribute('aria-hidden', 'true');
      const current = row.insertCell();
      if (node.children) { current.textContent = '-'; current.className = 'setting-empty'; }
      else current.append(settingStatus('Disabled'));
      const gap1 = row.insertCell(); gap1.className = 'setting-gutter'; gap1.setAttribute('aria-hidden', 'true');
      const emptyRecommended = row.insertCell(); emptyRecommended.setAttribute('aria-hidden', 'true');
      const gap2 = row.insertCell(); gap2.className = 'setting-gutter'; gap2.setAttribute('aria-hidden', 'true');
      const after = row.insertCell();
      if (node.children) { after.textContent = '-'; after.className = 'setting-empty'; }
      else after.append(settingStatus('Enabled'));
      if (node.children) node.children.forEach(child => addSummaryRow(child, depth + 1));
    };
    tree.forEach(node => addSummaryRow(node, 0));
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
        if (checkbox.checked) { openAccordion('activation-review'); openAccordion('activation-choice'); }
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
        if (node.children) { cell.textContent = '-'; cell.classList.add('setting-empty'); return; }
        cell.append(settingStatus(value));
      };
      addSetting('Disabled');
      const gutter = row.insertCell();
      gutter.className = 'setting-gutter';
      gutter.setAttribute('aria-hidden', 'true');
      addSetting('Enabled');
      const secondGutter = row.insertCell();
      secondGutter.className = 'setting-gutter';
      secondGutter.setAttribute('aria-hidden', 'true');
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
    if (selectAll.checked) { openAccordion('activation-review'); openAccordion('activation-choice'); }
  });
  render();
  const views = [document.querySelector('#rec-overview'), document.querySelector('#rec-activate')];
  const statusBadge = document.querySelector('.rec-detail-meta .rec-card-status');
  const overviewButton = document.querySelector('#activate-now');
  const overviewActions = overviewButton.closest('.rec-detail-actions');
  appNav.append(overviewActions);
  const activateMenu = document.createElement('div');
  activateMenu.className = 'rec-activate-menu';
  activateMenu.id = 'rec-activate-menu';
  activateMenu.hidden = true;
  activateMenu.innerHTML = '<button type="button" role="menuitem" data-menu-action="save">Save for Later</button><button type="button" role="menuitem" class="rec-menu-delete" data-menu-action="delete">Delete</button>';
  activateMenu.setAttribute('role', 'menu');
  overviewActions.append(activateMenu);
  const menuTrigger = document.createElement('button');
  menuTrigger.type = 'button';
  menuTrigger.className = 'rec-dropdown-trigger';
  menuTrigger.setAttribute('aria-label', 'More activation actions');
  menuTrigger.setAttribute('aria-haspopup', 'menu');
  menuTrigger.setAttribute('aria-expanded', 'false');
  menuTrigger.setAttribute('aria-controls', 'rec-activate-menu');
  overviewActions.insertBefore(menuTrigger, activateMenu);
  const oldBackButton = appNav.querySelector('[aria-label="Back"]');
  const backButton = oldBackButton.cloneNode(true);
  oldBackButton.replaceWith(backButton);
  const spinner = '<svg class="activation-spinner" viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="M14 8.00005C13.9999 9.26711 13.5988 10.5016 12.854 11.5267C12.1092 12.5517 11.059 13.3147 9.85392 13.7062C8.64886 14.0977 7.3508 14.0976 6.14576 13.7061C4.94073 13.3145 3.89059 12.5515 3.14584 11.5264C2.4011 10.5013 1.99999 9.26677 2 7.99971C2.00001 6.73265 2.40114 5.49812 3.14589 4.47305C3.89065 3.44798 4.9408 2.68499 6.14584 2.29343C7.35088 1.90188 8.64895 1.90186 9.854 2.29338" stroke="currentColor" stroke-width="1.33" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  statusBadge.setAttribute('aria-live', 'polite');
  const showActivation = (active, soften = false) => {
    const activationTitle = document.querySelector('.activation-title');
    activationTitle.textContent = `${activationState === 'active' ? 'Manage' : 'Activate'} Enable Mobile App delivery channel`;
    activationTitle.classList.toggle('activation-now-view', activationState !== 'active');
    views[0].classList.toggle('activation-return', !active && soften);
    views[0].hidden = active;
    views[1].hidden = !active;
    continueButton.hidden = !active;
    overviewActions.hidden = active;
    backButton.setAttribute('aria-label', active ? 'Back to recommendation' : 'Back');
  };
  const overview = document.querySelector('#rec-overview');
  const overviewColumns = overview.querySelector('.rec-detail-columns');
  const side = overview.querySelector('.rec-detail-side');
  const description = overview.querySelector('.rec-intro');
  const aboutSection = description.closest('section');
  const recommendation = document.createElement('section');
  recommendation.className = 'rec-editorial-row';
  recommendation.innerHTML = '<h2>Recommendation</h2>';
  recommendation.append(description);
  const meta = side.querySelector('.rec-detail-meta');
  const statusBar = document.createElement('div');
  statusBar.className = 'rec-status-bar';
  const metaRows = [...meta.querySelectorAll('.rec-detail-meta-row')];
  statusBar.append(metaRows[0], metaRows[2], metaRows[1], metaRows[3]);
  meta.append(statusBar);
  aboutSection.remove();
  const copy = overview.querySelector('.rec-detail-main');
  const copyInner = document.createElement('div');
  copyInner.className = 'rec-copy-inner';
  copyInner.append(...copy.childNodes);
  copy.append(copyInner);
  const forecastGrid = overview.querySelector('.forecast-grid');
  const topRow = document.createElement('div');
  topRow.className = 'rec-top-row olympus-grid';
  const visualization = document.createElement('section');
  visualization.className = 'rec-visualization';
  visualization.setAttribute('aria-label', 'Recommendation metrics');
  visualization.innerHTML = '<div class="rec-metric-views"></div>';
  const header = document.createElement('div');
  header.className = 'rec-chart-header';
  const title = meta.querySelector('.rec-detail-title');
  const titleGroup = document.createElement('div');
  titleGroup.className = 'rec-chart-title';
  const icon = document.createElement('span');
  icon.className = 'chart-heading-icon';
  icon.setAttribute('aria-hidden', 'true');
  icon.style.setProperty('--chart-icon', 'url(assets/goals/phone.svg)');
  const titleText = document.createElement('div');
  titleText.append(title);
  titleGroup.append(icon, titleText);
  header.append(titleGroup);
  meta.prepend(header);
  const metricHeading = document.createElement('h2');
  metricHeading.className = 'rec-metric-heading';
  metricHeading.textContent = sampleActive ? 'Performance' : 'Forecasts';
  const metricHeadingRow = document.createElement('div');
  metricHeadingRow.className = 'rec-metric-heading-row';
  metricHeadingRow.append(metricHeading);
  visualization.prepend(metricHeadingRow);
  const metricViews = visualization.querySelector('.rec-metric-views');
  const forecastView = document.createElement('div');
  forecastView.className = 'rec-forecast-view';
  forecastView.append(forecastGrid);
  const activePerformance = document.createElement('section');
  activePerformance.className = 'active-performance';
  metricViews.append(sampleActive ? activePerformance : forecastView);
  topRow.append(side, visualization);
  overviewColumns.before(topRow);
  const unified = document.createElement('article');
  unified.className = 'rec-unified';
  unified.append(side, recommendation, visualization, copy);
  overview.replaceChildren(unified);
  function showRecommendationMetrics() {
    const isActive = activationState === 'active';
    metricHeading.textContent = isActive ? 'Performance' : 'Forecasts';
    metricViews.replaceChildren(isActive ? activePerformance : forecastView);
  }
  const renderActivePerformance = () => {
    const today = new Intl.DateTimeFormat(undefined, { month: 'short', day: 'numeric', year: 'numeric' }).format(new Date());
    const cards = metrics.map(metric => `<article class="forecast-card statistic-scorecard compact-area-card"><div class="scorecard-heading"><span class="scorecard-icon"><img src="assets/goals/${metric.icon}.svg" alt=""></span><div><h3>${metric.title}</h3></div></div><strong class="compact-area-value">0${metric.unit || ''}</strong><svg class="compact-area-chart" viewBox="0 0 240 70" role="img" aria-label="${metric.title}: zero as of ${today}"><path d="M 4 60 L 236 60" class="compact-area-line"/></svg><span class="compact-area-date">Today</span></article>`).join('');
    activePerformance.innerHTML = `<div class="forecast-grid">${cards}</div>`;
  };
  if (sampleActive) {
    statusBadge.classList.replace('available', 'rec-status-active');
    statusBadge.textContent = 'Active';
    overviewButton.classList.add('rec-manage-button');
    menuTrigger.hidden = true;
    overviewButton.removeAttribute('aria-haspopup');
    overviewButton.removeAttribute('aria-expanded');
    overviewButton.removeAttribute('aria-controls');
    overviewButton.textContent = 'Manage';
    renderActivePerformance();
    showRecommendationMetrics();
  }
  continueButton.addEventListener('click', () => {
    if (activationState !== 'available') return;
    activationState = 'loading';
    continueButton.style.minWidth = `${continueButton.offsetWidth}px`;
    continueButton.innerHTML = spinner;
    continueButton.setAttribute('aria-label', 'Activating recommendation');
    continueButton.setAttribute('aria-busy', 'true');
    continueButton.disabled = true;
    window.setTimeout(() => {
        activationState = 'active';
            continueButton.textContent = 'Activate Now';
        continueButton.removeAttribute('aria-label');
        continueButton.removeAttribute('aria-busy');
        continueButton.style.minWidth = '';
        statusBadge.classList.replace('available', 'rec-status-active');
        statusBadge.textContent = 'Active';
        overviewButton.classList.add('rec-manage-button');
        menuTrigger.hidden = true;
        overviewButton.removeAttribute('aria-haspopup');
        overviewButton.removeAttribute('aria-expanded');
        overviewButton.removeAttribute('aria-controls');
        overviewButton.textContent = 'Manage';
        renderActivePerformance();
        showRecommendationMetrics();
        showActivation(false, true);
    }, 1100);
  });
  backButton.addEventListener('click', () => { if (!views[1].hidden) showActivation(false); else window.history.back(); });
  overviewButton.addEventListener('click', () => {
    showActivation(true);
    backButton.focus();
  });
  menuTrigger.addEventListener('click', () => {
    const open = activateMenu.hidden;
    activateMenu.hidden = !open;
    menuTrigger.setAttribute('aria-expanded', String(open));
    if (open) activateMenu.querySelector('button').focus();
  });
  document.addEventListener('click', event => {
    if (!overviewActions.contains(event.target)) {
      activateMenu.hidden = true;
      menuTrigger.setAttribute('aria-expanded', 'false');
    }
  });
  overviewActions.addEventListener('keydown', event => {
    if (event.key === 'Escape' && !activateMenu.hidden) {
      activateMenu.hidden = true;
      menuTrigger.setAttribute('aria-expanded', 'false');
      menuTrigger.focus();
    }
  });
})();
