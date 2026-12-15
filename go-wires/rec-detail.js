(() => {
  const metrics = [
    { title: 'Opens', icon: 'mail-open', current: '4.02M', forecast: '4.02M', trend: '0.11%' },
    { title: 'Clicks', icon: 'mouse-pointer-click', current: '53.41K', forecast: '54.02K', trend: '1.14%' },
    { title: 'Open Rate', icon: 'eye', current: '39.74', forecast: '39.79', unit: '%', trend: '0.11%' },
  ];
  const value = (number, unit) => `${number}${unit ? `<span class="forecast-unit">${unit}</span>` : ''}`;
  document.querySelector('.forecast-grid').innerHTML = metrics.map(metric => `<article class="forecast-card"><div class="forecast-header"><span class="forecast-thumbnail"><img src="assets/goals/${metric.icon}.svg" alt=""></span><h3>${metric.title}</h3></div><div class="forecast-content"><div class="forecast-current"><div class="forecast-label">Current</div><div class="forecast-value">${value(metric.current, metric.unit)}</div></div><div class="forecast-divider"><img src="assets/goals/kpi-arrow-down.svg" alt=""></div><div class="forecast-next"><div class="forecast-label">Forecast</div><div class="forecast-value forecast-value-next">${value(metric.forecast, metric.unit)}</div><div class="forecast-trend"><img src="assets/goals/kpi-arrow-up.svg" alt=""><span>${metric.trend}</span></div></div></div></article>`).join('');
  const appNav = document.querySelector('.app-nav');
  const landingLink = document.createElement('a');
  landingLink.className = 'rec-landing-link';
  landingLink.href = 'recs-landing.html';
  landingLink.textContent = 'Recommendations';
  appNav.querySelector('.placeholder-heading').replaceWith(landingLink);
  const chevron = document.createElement('span');
  chevron.className = 'rec-nav-chevron';
  chevron.setAttribute('aria-hidden', 'true');
  const currentRecommendation = document.createElement('span');
  currentRecommendation.className = 'rec-nav-current';
  currentRecommendation.setAttribute('aria-current', 'page');
  currentRecommendation.textContent = 'Enable Mobile App delivery channel';
  landingLink.after(chevron, currentRecommendation);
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
  let activationState = 'available';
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
  const spinner = '<svg class="activation-spinner" viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="M14 8.00005C13.9999 9.26711 13.5988 10.5016 12.854 11.5267C12.1092 12.5517 11.059 13.3147 9.85392 13.7062C8.64886 14.0977 7.3508 14.0976 6.14576 13.7061C4.94073 13.3145 3.89059 12.5515 3.14584 11.5264C2.4011 10.5013 1.99999 9.26677 2 7.99971C2.00001 6.73265 2.40114 5.49812 3.14589 4.47305C3.89065 3.44798 4.9408 2.68499 6.14584 2.29343C7.35088 1.90188 8.64895 1.90186 9.854 2.29338" stroke="currentColor" stroke-width="1.33" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  statusBadge.setAttribute('aria-live', 'polite');
  const showActivation = (active, soften = false) => {
    views[0].classList.toggle('activation-return', !active && soften);
    views[0].hidden = active;
    views[1].hidden = !active;
    continueButton.hidden = !active;
    viewButtons.forEach((button, index) => {
      const selected = index === Number(active);
      button.classList.toggle('active', selected);
      button.setAttribute('aria-pressed', String(selected));
    });
  };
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
        showActivation(false, true);
    }, 1100);
  });
  viewButtons.forEach((button, index) => button.addEventListener('click', () => showActivation(index === 1)));
  overviewButton.addEventListener('click', () => {
    if (activationState !== 'available') return;
    showActivation(true);
    viewButtons[1].focus();
  });
})();
