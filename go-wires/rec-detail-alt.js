document.querySelector('.rec-detail-breadcrumb')?.remove();

const title = document.querySelector('.os-header strong');
const titleText = document.createElement('span');
titleText.className = 'alt-header-title';
titleText.textContent = title.textContent;
title.replaceChildren(titleText);
const parent = document.createElement('a');
parent.className = 'alt-rec-parent';
parent.href = 'recs-landing.html';
parent.textContent = 'All Recommendations';
const chevron = document.createElement('span');
chevron.className = 'alt-rec-chevron';
chevron.setAttribute('aria-hidden', 'true');
title.append(chevron, parent);
