const recommendationIcon = name => `<img src="assets/goals/${name}.svg" alt="">`;
const recMetrics = [
  ['CPC', '$5.47', '13.54%', 'trend-down'],
  ['CPA', '$1.19K', '1.82%', 'trend-up'],
  ['Clicks', '158.62', '17.15%', 'trend-down'],
  ['Conversions', '1.96', '1.78%', 'trend-down-red'],
];
const recommendationGoals = ['Increase Engagement', 'Increase Cost Efficiency', 'Increase Revenue'];
const recommendationTitle = (title, goal) => `<span class="rec-header-text"><strong class="rec-header-title" title="${title}">${title}</strong>${goal ? `<span class="rec-header-goal">${goal}</span>` : ''}</span>`;
const recommendationDescription = text => { const escaped = text.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;').replaceAll('"', '&quot;'); return `<p class="rec-card-description" title="${escaped}">${escaped}</p>`; };
window.recommendationCard = (_, i, activeCount = 3, options = {}) => `<${options.summary ? 'article' : 'a'} ${options.summary ? 'aria-label="Recommendation summary"' : `href="rec-detail.html${i < activeCount ? '?state=active' : ''}"`} class="recommendation-card${options.summary ? ' review-card' : ''}" data-type="Delivery Channel" data-status="${i < activeCount ? 'activated' : 'available'}"><div class="rec-card-header"><span class="rec-card-icon">${recommendationIcon('phone')}</span>${recommendationTitle('Enable Mobile App delivery channel', options.goalDescription ?? recommendationGoals[i % recommendationGoals.length])}<span class="rec-card-status ${i < activeCount ? '' : 'available'}">${i < activeCount ? 'Active' : 'Available'}</span></div>${recommendationDescription('Enable mobile app for this campaign to boost conversions and lower CPA, improving revenue efficiency.')}<div class="rec-metrics" aria-label="Recommendation metrics">${recMetrics.map(([label,value,trend,arrow]) => `<div class="rec-metric"><span class="rec-metric-label">${label}</span><strong>${value}</strong><span class="rec-trend ${arrow === 'trend-down-red' ? 'negative' : ''}">${recommendationIcon(arrow)}<span>${trend}</span></span></div>`).join('')}<span class="rec-more rec-more-3" aria-label="3 more metrics">+3</span><span class="rec-more rec-more-2" aria-label="2 more metrics">+2</span><span class="rec-more rec-more-1" aria-label="1 more metric">+1</span></div><div class="rec-card-footer"><span class="rec-match">Direct Goal Match · 93% Confidence</span></div></${options.summary ? 'article' : 'a'}>`;

const forecastTrend = (item, label, current, forecast, metricIndex) => {
  const references = {
    'Update subject line & lift click rate': [['up', '1.24%', true], ['up', '2.18%', true], ['up', '0.85%', true]],
    'Switch subject line & lift opens, at a cost to click rate': [['down', '0.12%', false], ['up', '0%', true], ['down', '0.01%', false], ['up', '0.08%', true], ['down', '', false], ['down', '17.74%', false]],
  };
  const referenced = references[item.title]?.[metricIndex];
  if (referenced) return referenced;
  const number = value => { const scale = /K$/i.test(value) ? 1000 : /M$/i.test(value) ? 1000000 : 1; return parseFloat(value.replace(/[$,%KM]/gi, '')) * scale; };
  const before = number(current), after = number(forecast);
  if (before === after || !before) return ['none', '0%', null];
  const up = after > before;
  const favorable = /^(CPA|CPC)$/.test(label) ? !up : up;
  return [up ? 'up' : 'down', `${(Math.abs((after - before) / before) * 100).toFixed(2)}%`, favorable];
};
window.sampleRecommendationCard = (item, index) => {
  const count = item.metrics.length;
  const displayStatus = {Planned: "In Planning", Testing: "In Testing", Completed: "Complete"}[item.status] || item.status;
  const metrics = item.metrics.map(([label, current, forecast], metricIndex) => {
    const [direction, change, favorable] = forecastTrend(item, label, current, forecast, metricIndex);
    const arrow = direction === 'none' ? '' : recommendationIcon(favorable ? `trend-${direction}` : 'trend-down-red');
    return `<div class="rec-metric" title="Current: ${current}; forecast: ${forecast}"><span class="rec-metric-label" title="${label}">${label}</span><strong>${current}</strong><span class="rec-trend ${favorable === false ? 'negative' : favorable === null ? 'neutral' : ''} ${!favorable && direction === 'up' ? 'negative-up' : ''}">${arrow}<span>${change}</span></span></div>`;
  }).join('');
  const more = [1, 2, 3, 4].filter(n => count > n).map(n => `<span class="rec-more rec-more-after-${n}" aria-label="${count - n} more metrics">+${count - n}</span>`).join('');
  return `<a href="rec-detail.html" class="recommendation-card sample-rec-card" data-type="${item.type || 'Other'}" data-status="${item.status.toLowerCase()}" data-rec-index="${index}" ${item.status === 'Completed' ? 'hidden' : ''}><div class="rec-card-header"><span class="rec-card-icon">${recommendationIcon(item.icon || 'phone')}</span>${recommendationTitle(item.title, item.goalDescription)}<span class="rec-card-status status-${item.status.toLowerCase()}">${displayStatus}</span></div>${recommendationDescription(item.description)}<div class="rec-metrics${count ? '' : ' rec-metrics-empty'}" aria-label="${count ? 'Recommendation metrics' : 'No campaign forecast provided'}">${metrics}${more}</div>${item.scores ? `<p class="rec-scores">${item.scores}</p>` : ''}<div class="rec-card-footer"><span class="rec-match confidence-${item.confidenceColor}">${item.hideGoalMatch ? '' : `${item.match} Goal Match · `}${item.confidence}% Confidence</span></div></a>`;
};
