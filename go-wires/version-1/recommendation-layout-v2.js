(() => {
  const cards = document.querySelectorAll('.recommendation-card');
  if (!cards.length) return;
  const context = document.createElement('canvas').getContext('2d');
  const measureText = element => {
    const style = getComputedStyle(element);
    context.font = `${style.fontStyle} ${style.fontWeight} ${style.fontSize} ${style.fontFamily}`;
    return context.measureText(element.textContent.trim()).width;
  };
  const requiredWidth = metric => {
    const label = metric.querySelector('.rec-metric-label');
    const value = metric.querySelector('strong');
    const trend = metric.querySelector('.rec-trend');
    const trendText = trend?.querySelector('span');
    const trendWidth = trendText ? measureText(trendText) + (trend.querySelector('img') ? 20 : 0) : 0;
    return Math.ceil(Math.max(measureText(label), measureText(value), trendWidth) + 20);
  };
  const update = card => {
    const row = card.querySelector('.rec-metrics');
    if (!row || !row.clientWidth) return;
    const metrics = [...row.querySelectorAll('.rec-metric')];
    const more = [...row.querySelectorAll('.rec-more')];
    if (!metrics.length) return;
    const width = row.clientWidth;
    const gap = parseFloat(getComputedStyle(row).columnGap) || 0;
    let shown = 1;
    for (let count = Math.min(metrics.length, 4); count >= 1; count--) {
      const hidden = metrics.length - count;
      const indicator = hidden ? more.find(el => el.classList.contains(`rec-more-after-${count}`) || el.classList.contains(`rec-more-${hidden}`)) : null;
      const indicatorWidth = indicator ? measureText(indicator) + 18 : 0;
      const available = width - gap * (count - 1 + (indicator ? 1 : 0)) - indicatorWidth;
      const minimum = Math.max(...metrics.slice(0, count).map(requiredWidth));
      if (available / count >= minimum) { shown = count; break; }
    }
    metrics.forEach((metric, i) => { metric.style.display = i < shown ? 'flex' : 'none'; });
    const hidden = metrics.length - shown;
    more.forEach(el => { el.style.display = hidden && (el.classList.contains(`rec-more-after-${shown}`) || el.classList.contains(`rec-more-${hidden}`)) ? 'block' : 'none'; });
  };
  const observer = new ResizeObserver(entries => entries.forEach(({target}) => update(target)));
  cards.forEach(card => { observer.observe(card); update(card); });
  document.fonts?.ready.then(() => cards.forEach(update));
})();
