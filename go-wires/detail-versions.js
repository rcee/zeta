(() => {
  const isGoal = location.pathname.endsWith('/goal-detail.html') || location.pathname.endsWith('/goal-detail-alt.html');
  const current = location.pathname.endsWith('-alt.html') ? '2' : '1';
  const pages = isGoal ? ['goal-detail.html', 'goal-detail-alt.html'] : ['rec-detail.html', 'rec-detail-alt.html'];
  const row = document.createElement('div');
  row.className = 'appearance-row';
  row.innerHTML = `<span>Page Version</span><div class="appearance-options" role="group" aria-label="Page Version"><button type="button" data-version="1" aria-pressed="${current === '1'}">1</button><button type="button" data-version="2" aria-pressed="${current === '2'}">2</button></div>`;
  document.querySelector('.appearance-menu').prepend(row);
  row.addEventListener('click', event => {
    const button = event.target.closest('[data-version]');
    if (!button || button.dataset.version === current) return;
    location.href = pages[Number(button.dataset.version) - 1];
  });
})();
