(() => {
  const metrics = [
    { title: 'Opens', icon: 'mail-open', current: '4.02M', forecast: '4.02M', trend: '0.11%' },
    { title: 'Clicks', icon: 'mouse-pointer-click', current: '53.41K', forecast: '54.02K', trend: '1.14%' },
    { title: 'Open Rate', icon: 'eye', current: '39.74', forecast: '39.79', unit: '%', trend: '0.11%' },
  ];
  const value = (number, unit) => `${number}${unit ? `<span class="forecast-unit">${unit}</span>` : ''}`;
  document.querySelector('.forecast-grid').innerHTML = metrics.map(metric => `<article class="forecast-card"><div class="forecast-header"><span class="forecast-thumbnail"><img src="assets/goals/${metric.icon}.svg" alt=""></span><h3>${metric.title}</h3></div><div class="forecast-content"><div class="forecast-current"><div class="forecast-label">Current</div><div class="forecast-value">${value(metric.current, metric.unit)}</div></div><div class="forecast-divider"><img src="assets/goals/kpi-arrow-down.svg" alt=""></div><div class="forecast-next"><div class="forecast-label">Forecast</div><div class="forecast-value forecast-value-next">${value(metric.forecast, metric.unit)}</div><div class="forecast-trend"><img src="assets/goals/kpi-arrow-up.svg" alt=""><span>${metric.trend}</span></div></div></div></article>`).join('');
  document.querySelector('.review-card-slot').outerHTML = window.recommendationCard(null, 0, 0, { summary: true });
  const relatedGoal = document.querySelector('.related-goal-card');
  relatedGoal.innerHTML = window.goalCard();
  const columns = document.querySelector('.rec-detail-columns');
  columns.prepend(columns.querySelector('.rec-detail-main'));
  document.querySelector('.app-nav').classList.add('has-sections');
  document.querySelector('.app-nav').append(document.querySelector('.rec-detail-tabs'));
  const continueButton = document.createElement('button');
  continueButton.type = 'button';
  continueButton.className = 'primary-button rec-continue';
  continueButton.textContent = 'Continue';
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
  let activationStep = 1;
  let activationType = null;
  const configureView = document.querySelector('.activation-configure');
  const choiceView = document.querySelector('.activation-choice');
  const reviewView = document.querySelector('.activation-review');
  const stepItems = document.querySelectorAll('.activation-step');
  const stepTriggers = document.querySelectorAll('.step-trigger');
  const syncActivation = () => {
    configureView.hidden = activationStep !== 1;
    choiceView.hidden = activationStep !== 2;
    reviewView.hidden = activationStep !== 3;
    stepTriggers.forEach((button, index) => { button.disabled = index >= activationStep - 1; });
    continueButton.textContent = activationStep === 3 ? 'Activate Recommendation' : 'Continue';
    stepItems.forEach((step, index) => {
      step.classList.toggle('current', index === activationStep - 1);
      step.classList.toggle('completed', index < activationStep - 1);
      if (index === activationStep - 1) step.setAttribute('aria-current', 'step');
      else step.removeAttribute('aria-current');
      step.querySelector('.step-icon').classList.toggle('step-check', index < activationStep - 1);
    });
    continueButton.disabled = activationStep === 1 ? selected.size === 0 : activationStep === 2 ? !activationType : false;
  };
  continueButton.addEventListener('click', () => {
    if (activationStep === 1 && selected.size) { activationStep = 2; syncActivation(); }
    else if (activationStep === 2 && activationType) { activationStep = 3; syncActivation(); }
  });
  stepTriggers.forEach((button, index) => button.addEventListener('click', () => { activationStep = index + 1; syncActivation(); }));
  document.querySelectorAll('.activation-card').forEach(button => button.addEventListener('click', () => {
    activationType = button.dataset.type;
    document.querySelectorAll('.activation-card').forEach(item => {
      const active = item === button;
      item.setAttribute('aria-pressed', String(active));
      item.querySelector('.activation-select').textContent = active ? 'Selected' : 'Select';
    });
    syncActivation();
  }));
  const expanded = new Set(tree.map(node => node.id));
  const tbody = document.querySelector('.activate-table tbody');
  const selectAll = document.querySelector('[data-select-all]');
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
      row.insertCell().textContent = node.children ? '-' : 'Mobile App delivery channel disabled';
      row.insertCell().textContent = node.children ? '-' : 'Enable Mobile App delivery channel';
      tbody.append(row);
      if (node.children && expanded.has(node.id)) node.children.forEach(child => addRow(child, depth + 1));
    };
    tree.forEach(node => addRow(node, 0));
    updateCheckbox(selectAll, allLeaves);
    syncActivation();
  }
  selectAll.addEventListener('change', () => {
    allLeaves.forEach(id => selectAll.checked ? selected.add(id) : selected.delete(id));
    render();
  });
  render();
  const views = [document.querySelector('#rec-overview'), document.querySelector('#rec-activate')];
  document.querySelectorAll('.rec-detail-tabs button').forEach((button, index, buttons) => {
    button.addEventListener('click', () => {
      views.forEach((view, viewIndex) => { view.hidden = viewIndex !== index; });
      continueButton.hidden = index !== 1;
      buttons.forEach((item, buttonIndex) => {
        item.classList.toggle('active', buttonIndex === index);
        item.setAttribute('aria-pressed', String(buttonIndex === index));
      });
    });
  });
})();
