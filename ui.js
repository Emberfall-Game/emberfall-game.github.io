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
const dimensions={
  "japan-01": [
    1920,
    1080
  ],
  "japan-02": [
    1920,
    1080
  ],
  "japan-03": [
    1920,
    1080
  ],
  "japan-04": [
    1920,
    1080
  ],
  "japan-05": [
    1920,
    1080
  ],
  "japan-06": [
    3200,
    1800
  ],
  "japan-07": [
    1920,
    1080
  ],
  "japan-08": [
    1920,
    1080
  ],
  "japan-09": [
    1920,
    1080
  ],
  "japan-10": [
    1920,
    1080
  ],
  "japan-11": [
    1920,
    1080
  ],
  "japan-12": [
    1920,
    1080
  ],
  "japan-13": [
    1920,
    1080
  ],
  "japan-14": [
    1920,
    1080
  ],
  "japan-15": [
    1920,
    1080
  ],
  "japan-16": [
    1920,
    1080
  ],
  "japan-17": [
    1920,
    1080
  ],
  "japan-18": [
    1920,
    1080
  ],
  "japan-19": [
    1920,
    1080
  ]
,"twin-towers": [1920, 1080], "twin-towers-ingame": [1920, 1080], "skybridge": [1920, 1080], "skybridge-ingame": [1920, 1080], "garden-court": [1920, 1080], "tyne-arch": [1920, 1080], "two-crossings": [1920, 1080], "two-crossings-ingame": [1920, 1080], "rail-gallery": [1920, 1080], "pier-hall": [1920, 1080], "pier-hall-ingame": [1920, 1080], "water-stair": [1920, 1080], "water-stair-ingame": [1920, 1080], "riverwalk": [1920, 1080], "market-aisle": [1920, 1080], "market-aisle-ingame": [1920, 1080], "tea-salon": [1920, 1080], "orchard-gate": [1920, 1080], "waterfront-return": [1920, 1080], "roofline-return": [1920, 1080], "river-return": [1920, 1080], "first-residences": [1440, 1920], "first-waterfront": [1920, 1080], "first-roofline": [1920, 1080], "first-river": [1920, 1080], "river-elevation": [1920, 1080], "junction-view": [1920, 1080], "beneath-the-arch": [1920, 1080], "quayside-plan": [1920, 1080], "falls-plan": [1920, 1080], "landing-plan": [1920, 1080], "wider-assembly": [1920, 1080], "coupe-front": [1920, 1080], "coupe-rear": [1920, 1080], "coupe-side": [1920, 1080], "coupe-cockpit": [1920, 1080], "coupe-concept": [1672, 941], "coupe-controls": [1280, 720], "coupe-early": [864, 486], "coupe-geometry": [1920, 1080], "coupe-clay": [1920, 1080], "coupe-preview": [1620, 1080], "coupe-cage": [1920, 1080], "coupe-proof-front-before": [892, 503], "coupe-proof-front-after": [892, 503], "coupe-proof-rear-before": [892, 502], "coupe-proof-rear-after": [892, 502], "orchard-court": [1920, 1080], "viaduct": [1920, 1080], "riverside-gallery": [1920, 1080], "lantern-bridge": [1920, 1080], "stepped-tower": [1920, 1080], "sakura-no-mori": [1920, 1080], "minamo-market": [1920, 1080], "titanium-glass": [1920, 1080], "baltic-mill": [1920, 1080], "ironclad-entrance": [1920, 1080], "river-threshold": [1920, 1080], "koi-hall": [1920, 1080], "cascade-hall": [1920, 1080], "ironclad-archive": [1080, 1920], "concord-archive": [1920, 1080], "bridge-quarter": [1920, 1080], "concord-entrance": [1920, 1080], "concord-entrance-ingame": [1920, 1080], "concord-reception": [1920, 1080], "advertising-junction": [1920, 1080], "advertising-junction-ingame": [1920, 1080], "river-gate": [1920, 1080], "river-gate-ingame": [1920, 1080], "cascade-court": [1920, 1080], "cascade-court-ingame": [1920, 1080], "sakura-gaoka": [1920, 1080], "sakura-gaoka-ingame": [1920, 1080], "mori-tower": [1920, 1080], "mori-tower-ingame": [1920, 1080], "mori-lounge": [1920, 1080], "mori-gallery": [1920, 1080], "commercial-arcade": [1920, 1080], "quay-coffee": [1920, 1080], "market-gallery": [1920, 1080], "riverwalk-crossing": [1920, 1080], "terrace-returns": [1920, 1080], "kasen-ingame": [1920, 1080], "rail-gallery-ingame": [1920, 1080], "operations-yard": [1920, 1080], "operations-workshops": [1920, 1080], "operations-gate": [1920, 1080], "operations-mill": [1920, 1080], "plan-district1": [1280, 720], "plan-estates": [1280, 720], "plan-v03": [1280, 720], "plan-ouseburn": [1280, 720], "plan-lanternwest": [1280, 720], "market-approach": [1080, 1920], "market-street": [1920, 1080], "market-traders": [1920, 1080], "market-court": [1920, 1080], "coupe-eight-front": [1920, 1080], "coupe-eight-cabin": [1920, 1080], "coupe-eight-elevation": [1920, 1080], "coupe-seven-eye": [1920, 1080], "coupe-six-front": [1920, 1080], "atlas-city-centre": [2160, 1620], "atlas-tyne-region": [2200, 1500], "atlas-south-west": [1920, 1080], "atlas-east-skyline": [1920, 1080], "atlas-japantown": [2160, 1920], "atlas-from-tyne": [1920, 1080], "atlas-terraces": [1920, 1080], "atlas-central": [1920, 1080], "atlas-market-court": [1920, 1080], "atlas-velvet": [1920, 1080], "atlas-market-lane": [1920, 1080], "atlas-village": [1920, 1080], "atlas-rail-cutting": [1920, 1080], "atlas-station": [2048, 1152], "atlas-little-earth": [2072, 1456], "atlas-swan-house": [1920, 1080], "atlas-bazaar": [1920, 1080], "atlas-three-districts": [1920, 1080], "atlas-connections": [2115, 1560], "atlas-manors": [1920, 1080]};
function picture(m,small=false,eager=false) {
  return `<img width="${dimensions[m.slug][0]}" height="${dimensions[m.slug][1]}" src="${file(m,small)}" alt="${esc(m.alt)}" ${eager?'fetchpriority="high"':'loading="lazy"'} decoding="async">`;
}

function row(hash,title,sub){
  return `<a class="row" href="#${esc(hash)}"><span>${esc(title)}<small>${esc(sub)}</small></span>${icon('next')}</a>`;
}
return Object.freeze({icon, esc, date, number, sentence, eyebrow, link, pair, file, picture, row});
})();
