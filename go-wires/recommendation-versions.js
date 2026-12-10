(() => {
  const menu = document.querySelector('.appearance-menu');
  const current = location.pathname.endsWith('/recs-landing-v1.html') ? '1' : '2';
  const row = document.createElement('div');
  row.className = 'appearance-row';
  row.innerHTML = `<span>Page Version</span><div class="appearance-options" role="group" aria-label="Page Version"><button type="button" data-version="1" aria-pressed="${current === '1'}">1</button><button type="button" data-version="2" aria-pressed="${current === '2'}">2</button></div>`;
  menu.prepend(row);
  row.addEventListener('click', event => {
    const button = event.target.closest('[data-version]');
    if (!button || button.dataset.version === current) return;
    location.href = button.dataset.version === '1' ? 'recs-landing-v1.html' : 'recs-landing.html';
  });
})();
