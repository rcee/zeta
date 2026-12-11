const breadcrumb = document.querySelector('.breadcrumb');
breadcrumb?.remove();

const title = document.querySelector('.os-header strong');
const titleText = document.createElement('span');
titleText.className = 'alt-header-title';
titleText.textContent = title.textContent;
title.replaceChildren(titleText);
const parent = document.createElement('a');
parent.className = 'alt-goal-parent';
parent.href = 'goals-landing.html';
parent.textContent = 'All Goals';
const chevron = document.createElement('span');
chevron.className = 'alt-goal-chevron';
chevron.setAttribute('aria-hidden', 'true');
title.append(chevron, parent);
