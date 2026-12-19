(() => {
  const bar = document.querySelector('.rec-filter-bar');
  const grid = document.querySelector('.goal-grid');
  const cards = [...grid.querySelectorAll('.goal-card')];
  const add = bar.querySelector('.rec-filter-add');
  const menu = bar.querySelector('.rec-filter-menu');
  const chips = bar.querySelector('.rec-filter-chips');
  const clear = bar.querySelector('.rec-filter-clear');
  const current = ['active', 'inactive', 'draft', 'complete'];
  const options = [['all', 'All'], ['active', 'Active'], ['inactive', 'Inactive'], ['draft', 'Draft'], ['complete', 'Complete']];
  let enabled = true;
  let selected = new Set(current);

  function close() {
    menu.hidden = true;
    add.setAttribute('aria-expanded', 'false');
    const panel = chips.querySelector('.rec-filter-popover');
    if (panel) panel.hidden = true;
    const trigger = chips.querySelector('.rec-filter-chip-open');
    if (trigger) trigger.setAttribute('aria-expanded', 'false');
  }
  function render() {
    const category = document.querySelector('[aria-label="Primary goal metric"] .active').textContent.trim();
    const inCategory = card => category === 'All' || card.dataset.goalCategory === category;
    cards.forEach(card => { card.hidden = !inCategory(card) || (enabled && !selected.has(card.dataset.goalStatus)); });
    updateCardColumns(grid);
    const visible = cards.filter(card => !card.hidden).length;
    window.goalChartStatuses = new Set(enabled ? selected : current);
    window.renderOutcomesChart(category);
    const name = category === 'Customer LTV' ? 'Customer Lifetime Value' : category;
    document.querySelector('#goals-browse-heading').textContent = category === 'All' ? `All Goals` : `${name} Goals`;
    const count = bar.querySelector('.filter-category-count');
    count.textContent = `(${visible})`;
    count.hidden = !enabled;
    clear.hidden = !enabled;
    menu.querySelector('input').checked = enabled;
    chips.replaceChildren();
    if (!enabled) return;
    const wrapper = document.createElement('div');
    wrapper.className = 'rec-filter-chip-wrap';
    wrapper.innerHTML = `<div class="rec-filter-chip"><button type="button" class="rec-filter-chip-open" aria-expanded="false" aria-controls="goal-popover-status">Status</button><button type="button" class="rec-filter-chip-remove" aria-label="Remove Status filter"><img src="assets/goals/filter-x.svg" alt=""></button></div><div class="rec-filter-popover" id="goal-popover-status" role="group" aria-label="Status filter" hidden><div class="rec-filter-options">${options.map(([value, label]) => `<label><input type="checkbox" value="${value}" ${(value === 'all' ? current.every(status => selected.has(status)) : selected.has(value)) ? 'checked' : ''}><span>${label}</span><span class="filter-count">${cards.filter(card => inCategory(card) && (value === 'all' ? current.includes(card.dataset.goalStatus) : card.dataset.goalStatus === value)).length}</span></label>`).join('')}</div><div class="rec-filter-actions"><button type="button" class="rec-filter-apply">Apply</button></div></div>`;
    chips.append(wrapper);
    const trigger = wrapper.querySelector('.rec-filter-chip-open');
    const panel = wrapper.querySelector('.rec-filter-popover');
    trigger.addEventListener('click', () => { const show = panel.hidden; close(); panel.hidden = !show; trigger.setAttribute('aria-expanded', String(show)); });
    wrapper.querySelector('.rec-filter-chip-remove').addEventListener('click', () => { enabled = false; close(); render(); });
    panel.addEventListener('change', event => {
      const all = panel.querySelector('input[value="all"]');
      const active = current.map(status => panel.querySelector(`input[value="${status}"]`));
      if (event.target === all) active.forEach(input => { input.checked = all.checked; });
      else all.checked = active.every(input => input.checked);
      all.indeterminate = false;
    });
    panel.querySelector('.rec-filter-apply').addEventListener('click', () => {
      selected = new Set([...panel.querySelectorAll('input:checked')].map(input => input.value).filter(value => value !== 'all'));
      close(); render();
    });
  }
  add.addEventListener('click', () => { const show = menu.hidden; close(); menu.hidden = !show; add.setAttribute('aria-expanded', String(show)); });
  menu.addEventListener('change', event => { if (event.target.dataset.category !== 'status') return; enabled = event.target.checked; if (enabled) selected = new Set(current); render(); });
  clear.addEventListener('click', () => { enabled = false; close(); render(); });
  document.addEventListener('click', event => { if (!bar.contains(event.target)) close(); });
  document.addEventListener('keydown', event => { if (event.key === 'Escape') close(); });
  window.applyGoalFilters = render;
  render();
})();
