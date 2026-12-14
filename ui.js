'use strict';
// Presentation helpers for trusted static routes and validated, audience-specific view data.
window.EmberfallUI = (() => {
const icons = {
  next:'M4 12h16m-7-7 7 7-7 7', prev:'M20 12H4m7-7-7 7 7 7',
  diagonal:'M5 19 19 5M6 5h13v13', close:'M5 5l14 14M19 5 5 19',
  search:'M17 10a7 7 0 1 1-14 0 7 7 0 0 1 14 0Zm-2 5 6 6',
  menu:'M2 6h20M2 12h20M2 18h20', expand:'M3 9V3h6m6 0h6v6m0 6v6h-6m-6 0H3v-6',
  book:'M12 6C9 4 5 4 2 5v14c3-1 7-1 10 1 3-2 7-2 10-1V5c-3-1-7-1-10 1v14',
  map:'M2 5l7-3 6 3 7-3v17l-7 3-6-3-7 3zm7-3v17m6-14v17',
  chevron:'m9 5 7 7-7 7', swap:'m9 8-4 4 4 4m6-8 4 4-4 4'
};
const icon = name => `<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" aria-hidden="true"><path d="${icons[name]}"/></svg>`;
const esc = s => String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));

const date = value => new Intl.DateTimeFormat('en-GB',{day:'numeric',month:'long',year:'numeric',timeZone:'UTC'}).format(new Date(value));
const number = n => String(n).padStart(2,'0');
const sentence = s => s.charAt(0).toUpperCase()+s.slice(1).replaceAll('-',' ');
const eyebrow = s => `<p class="eyebrow">${esc(s)}</p>`;
const link = (hash,text) => `<a class="more" href="#${esc(hash)}">${esc(text)} ${icon('next')}</a>`;
const arrow = (action,dir,label) => `<button class="round" data-action="${esc(action)}" aria-label="${esc(label)}">${icon(dir)}</button>`;
const pair = prefix => `${arrow(prefix+'-prev','prev','Previous image')}${arrow(prefix+'-next','next','Next image')}`;
const file = (m,small=false) => `media/${encodeURIComponent(m.slug)}${small?'-sm':''}.webp`;
function picture(m,small=false,eager=false) {
  return `<img src="${file(m,small)}" alt="${esc(m.alt)}" ${eager?'fetchpriority="high"':'loading="lazy"'} decoding="async">`;
}

function row(hash,title,sub){
  return `<a class="row" href="#${esc(hash)}"><span>${esc(title)}<small>${esc(sub)}</small></span>${icon('next')}</a>`;
}
return Object.freeze({icon, esc, date, number, sentence, eyebrow, link, pair, file, picture, row});
})();
