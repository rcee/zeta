const map = document.querySelector('.map');
const originalMap = map.innerHTML;
const toggleButtons = document.querySelectorAll('.version-toggle button');

function showVersion(version) {
  sessionStorage.setItem('go-sitemap-version', version);
  document.querySelector('.version-toggle').hidden = version === '1';
  map.innerHTML = originalMap;
  map.classList.toggle('version-two', version === '2');
  if (version === '2') {
    map.querySelector('.landing').remove();
    const goals = map.querySelector('.goals');
    goals.href = 'goals-landing-v2.html';
    goals.innerHTML = '<strong>Goals Tab and G&amp;O Landing</strong><span>Goal outcome highlights</span><span>Goals entry points</span><span>Recs highlights &amp; entry points</span><span>Create goal entry point</span>';
    const recs = map.querySelector('.recs');
    recs.href = 'recs-landing-v2.html';
    recs.innerHTML = '<strong>Recommendations Tab &amp; Landing</strong><span>Browse, search &amp; filter recs</span><span>Manage all recs entry point</span><span>Goals entry point</span>';
    const paths = map.querySelectorAll('.connections g path');
    paths[3].setAttribute('d', 'M 434 272 H 541 Q 565 272 565 296 V 408');
    paths[4].setAttribute('d', 'M 1105 272 H 1064 Q 1040 272 1040 296 V 408');
    paths[5].setAttribute('d', 'M 1431 272 H 1443 Q 1467 272 1467 296 V 432');
    paths[14].setAttribute('d', 'M 1828 432 V 296 Q 1828 272 1804 272 H 1431');
    paths[0].remove();
    paths[1].remove();
    const svgGroup = map.querySelector('.connections g');
    svgGroup.insertAdjacentHTML('beforeend', '<path d="M 434 272 H 1105" marker-start="url(#arrow)" />');
  }
  toggleButtons.forEach(button => button.setAttribute('aria-pressed', String(button.dataset.version === version)));
  const sitemapLink = document.querySelector('.overlay-sitemap-link');
  sitemapLink.href = version === '2' ? 'sitemap.html?version=2' : 'sitemap.html';
  sitemapLink.setAttribute('aria-label', `Open sitemap ${version}`);
  sitemapLink.querySelector('span').textContent = version;
}

toggleButtons.forEach(button => button.addEventListener('click', () => {
  showVersion(button.dataset.version);
  const url = new URL(location.href);
  if (button.dataset.version === '2') url.searchParams.set('version', '2');
  else url.searchParams.delete('version');
  history.replaceState(null, '', url);
}));
const url = new URL(location.href);
const requestedVersion = url.searchParams.get('version');
const isOverlay = url.searchParams.has('overlay');
showVersion(requestedVersion === '2' || (requestedVersion !== '1' && isOverlay && sessionStorage.getItem('go-sitemap-version') === '2') ? '2' : '1');
if (requestedVersion === '1') {
  url.searchParams.delete('version');
  history.replaceState(null, '', url);
}
