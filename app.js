'use strict';

// The same public records feed every view, including search.
const {entries, journal, media, slides, comparisons} = window.CATALOGUE;
const $ = selector => document.querySelector(selector);
const main = $('#main');
const dialog = $('#dialog');
const nav = $('#nav');
const menu = $('#menu');
const pages = {
  home:'Home', game:'The Game', 'world-story':'World & Story', atlas:'Atlas', encyclopedia:'Encyclopedia', life:'Life in Emberfall',
  gameplay:'Gameplay', journal:'Journal', roadmap:'Roadmap', gallery:'Gallery'
};
const mediaTypes = {concept:'Concept art',render:'Blender render',modelling:'Modelling screenshot',
  screenshot:'In-game screenshot',wireframe:'Wireframe',video:'In-game footage'};
const {icon, esc, date, number, sentence, eyebrow, link, pair, file, picture, row} = window.EmberfallUI;
const get = (items,id) => items.find(item=>item.id===id);
const credit = m => `${mediaTypes[m.kind]} · ${esc(m.source)}`;
const heroArt = id => get(media,id);
const intro = (label,title,desc='') => `<div class="intro">${eyebrow(label)}<h1>${esc(title)}</h1>${desc?`<p>${esc(desc)}</p>`:''}</div>`;
const sectionHead = (title,destination='') => `<div class="section-head"><h2>${esc(title)}</h2>${destination}</div>`;
let slide = 0;
let currentMedia = 0;
let galleryList = [];
function slideControls(){
  const m=heroArt(slides[slide]);
  return `<div class="controller">${pair('slide')}<span class="progress">${number(slide+1)}
    <span class="ticks">${slides.map((id,i)=>`<button data-pick="${i}" aria-label="Show ${esc(heroArt(id).title)}" aria-pressed="${i===slide}"></button>`).join('')}</span>
    <span>${number(slides.length)}</span></span></div>
    <button class="image-tag" data-show="${m.id}" aria-label="Expand ${esc(m.title)}"><span>${credit(m)}</span>${icon('expand')}</button>`;
}
function changeSlide(i){
  slide=(i+slides.length)%slides.length;
  const m=heroArt(slides[slide]);
  const active=document.activeElement;
  const selector=active.dataset.pick!==undefined?`[data-pick="${active.dataset.pick}"]`:`[data-action="${active.dataset.action}"]`;
  $('#scene').innerHTML=picture(m,false,true);
  $('#slide-controls').innerHTML=slideControls();
  $('#announcement').textContent=`Image ${slide+1} of ${slides.length}. ${m.title}`;
  $(selector)?.focus({preventScroll:true});
}
function journalCards(items){
  return `<div class="cards">${items.map(j=>`<a class="card" href="#journal/${j.id}">
    <div class="crop">${picture(heroArt(j.media),true)}<span class="stamp">${mediaTypes[heroArt(j.media).kind]} · ${date(heroArt(j.media).date)}</span></div>
    <div class="meta">${esc(j.category)} <span>${date(j.date)}</span></div>
    <h3>${esc(j.title)} ${icon('diagonal')}</h3></a>`).join('')}</div>`;
}
const newest = (a,b)=> b.date.localeCompare(a.date);
function home(){
  return `<section class="hero" aria-label="Emberfall architectural renders">
    <div id="scene">${picture(heroArt(slides[slide]),false,true)}</div>
    <div class="shell stage">
      <div class="hero-copy">${eyebrow('In development')}
        <h1><img src="title.svg" alt="Emberfall"></h1>
        <p class="standfirst">An open-world cyberpunk game set in a reimagined North East of England.</p>
        <div class="actions"><a class="cta" href="#world-story">World &amp; Story ${icon('next')}</a>
        <a class="ghost" href="#atlas">Explore the atlas ${icon('diagonal')}</a></div>
      </div>
      <div id="slide-controls">${slideControls()}</div><span id="announcement" class="sr" aria-live="polite"></span>
    </div>
  </section>
  <section class="shell feed">${sectionHead('Development journal',link('journal','View all entries'))}
    ${journalCards(['journal.gate','journal.coupe','journal.towers'].map(id=>get(journal,id)))}
  </section>
  <section class="shell feature-index">${sectionHead('Explore the city',link('encyclopedia','Encyclopedia'))}${cardGrid(['building.hall','building.ironclad','district.japantown'].map(id=>get(entries,id)))}</section>
  <section class="shell vehicle-banner"><a href="#encyclopedia/vehicle.heritage-coupe">${picture(coupeArt('side'))}</a><div>${eyebrow('Blender study  /  R05')}<h2>Heritage Coupe</h2><p>From the first dashboard to the curve of the rear wings.</p>${link('encyclopedia/vehicle.heritage-coupe','Explore the vehicle study')}</div></section>
  <section class="shell promo">${picture(heroArt('art.water-stair'))}
    <div>${eyebrow('World atlas')}<h2>From The Falls to Japantown</h2><p>Find the towers on the waterfront, then follow the crossings and the garden stairs down to the river.</p>
    <a class="cta" href="#atlas">Open the atlas ${icon('map')}</a></div></section>`;
}

const profiles={
  game:{label:'The Game',title:'A future drawn from Tyneside',art:'art.twin-towers',body:[
    'Emberfall is an independent open-world cyberpunk game inspired by Newcastle, Tyneside and the wider North East of England.',
    'After the Third World War, a new capital rose on the Tyne. In Emberfall, the old bridges and stone façades of Tyneside stand alongside towers built at extraordinary speed. The city is home to the Concord, the governing order that emerged after the war.',
    'Emberfall is a solo project. The design process includes AI-assisted concept artwork. Here you can compare Blender renders with screenshots from the development build.'],next:['encyclopedia/history.reconstruction','Read about reconstruction']},
  life:{label:'Life in Emberfall',title:'At street level',art:'art.market-aisle-ingame',body:[
    'In the arcade by the water, tables spill out towards the quay. An orchard crosses the road from Tyne Bridge, suspended between two towers.',
    'Emberfall draws people from across the world. We want the sound of the North East to survive in the way people talk, joke and find their way around the city.',
    'When machines do much of the work, what fills a day? Some people have time to spare. Others are still looking for a way to make ends meet.'],next:['encyclopedia','Browse the encyclopedia']},
  gameplay:{label:'Gameplay',title:'A world to inhabit',art:'art.twin-towers-ingame',body:[
    'We want to make room for quieter moments between stories, from a meal with a friend to watching the city from the river steps. Exploring together is a goal for multiplayer. A solo experience with companions matters just as much.',
    'A playable development build has been used to test walking routes at the waterfront. Some views are taken with an inspection camera. Access to individual rooms and the details of gameplay are still taking shape. No public download is available.'],next:['encyclopedia/vehicle.heritage-coupe','See the first vehicle study']}
};
function profile(key){
  const p=profiles[key],m=heroArt(p.art);
  return `<div class="shell page split"><article>${intro(p.label,p.title)}${p.body.map(t=>`<p>${t}</p>`).join('')}${link(...p.next)}${link('world-story','World & Story')}</article>
    <figure>${picture(m,false,true)}<figcaption>${credit(m)}</figcaption>${m.kind==='screenshot'?runtimeNote():''}</figure></div>`;
}
function roadmap(){
  const stages=[
    ['September 2026','The first studies','Early studies place a skybridge between two blocks. A terrace, benches and planting give the crossing a purpose beyond the view.'],
    ['8–10 December','A waterfront to walk through','The towers and their glazed gallery take shape. Walking tests in a playable development build lead to changes at the approach and the stairs.'],
    ['11–12 December','From the quay to the bridges','Stair halls inside the stone piers meet the garden stairs. High Level Bridge gains two separate rail levels, each with a stationary train.'],
    ['13–14 December','Around the landing','A market, dining rooms and a turning court come together near Millennium Bridge. The new gate frames the walk from the street. These are architectural studies. Shops, traffic and access to upper floors remain open questions.'],
    ['13 December','Heritage Coupe','The fifth Blender study revises the stance, wheel dishes and coachwork. The right-hand-drive vehicle is still being modelled. Driving and game integration remain unverified.'],
    ['Longer term','Time together','Exploring with friends and, further ahead, the possibility of VR are design ambitions. No multiplayer mode or VR release is confirmed.'],
    ['Further ahead','Beyond the waterfront','The rest of the city and the wider North East remain in development. The shape of the wider world is still undecided.']
  ];
  return `<div class="shell page">${intro('Project progress','Roadmap','A short record of progress and open ideas. No release window has been announced.')}
  <div class="timeline">${stages.map(([when,title,desc])=>`<div><strong>${when}</strong><section><h2>${title}</h2><p>${desc}</p></section></div>`).join('')}</div>${link('journal','Read the journal')}</div>`;
}
function journalPage(id){
  if(!id)return `<div class="shell page">${intro('Project notes','Development journal','Notes on making Emberfall, from the first city streets to the shape of the skyline.')}
    ${journalCards([...journal].sort(newest))}</div>`;
  const j=get(journal,id);
  if(!j)return missing();
  const m=heroArt(j.media);
  return `<article class="shell page article">${link('journal','All entries')}
    ${intro(`${j.category}  /  ${date(j.date)}`,j.title)}
    <figure><button data-show="${m.id}">${picture(m,false,true)}</button><figcaption>${credit(m)} · ${date(m.date)}${m.date!==j.date?' · Later view':''}</figcaption></figure>
    <div class="prose">${j.body.map(p=>`<p>${esc(p)}</p>`).join('')}${link('encyclopedia/'+j.entry,get(entries,j.entry).title)}</div>${id==='journal.towers'?comparison(comparisons[1],1):''}</article>`;
}

// Atlas browsing uses parent links. No coordinates or speculative borders are inferred.
const places=entries.filter(e=>e.parentId||e.kind==='world');
const children=id=>places.filter(e=>e.parentId===id);
const statuses=e=>`<dl class="statuses"><div><dt>Subject</dt><dd>${esc(sentence(e.kind))}</dd></div>
  <div><dt>Development</dt><dd>${esc(sentence(e.implementationStatus))}</dd></div></dl>`;
function directory(id){
 const e=get(places,id);
 if(!e)return missing();
 if(e.kind==='district')return districtPage(e,true);
 if(e.kind==='city'||e.kind==='world')return overview(e,true);
 return encyclopedia(id);
}
let mapObserver;
// Points are percentages of each uncropped view. The two towers share one article.
const maps=window.WATERFRONT;
const findSite=id=>maps.some(v=>v.points.some(p=>p.entry===id));
function atlas(id='waterfront'){
  if(id!=='waterfront'&&!get(places,id))return missing();
  if(id!=='waterfront'&&!findSite(id))return directory(id);
  return `<div class="shell page chart">
    ${sectionHead('World atlas',link('encyclopedia','Encyclopedia'))}
    <div class="trail"><a href="#atlas/world.main">Wider world</a>${icon('chevron')}<a href="#atlas/city.emberfall">City plan</a>${icon('chevron')}<a href="#atlas">Built waterfront</a></div>
    <div class="quick-places"><span>Find</span>${['building.hall','building.ironclad','district.japantown','building.advertising'].map(i=>`<a href="#atlas/${i}">${esc(placeName(i).replace('Headquarters','HQ'))}</a>`).join('')}</div>
    <div class="map-grid"><div class="map-panel">
    <div class="tabs" aria-label="Views of the model">${maps.map((v,i)=>`<button data-frame="${i}">${esc(heroArt(v.media).title)}</button>`).join('')}</div>
    <div class="map-window"><div class="map-layer"></div></div>
    <div class="map-notes"><p class="note">Blender view · 14 December 2026. Markers show building centres and landmark positions. Geographic north is unverified.</p>
    <button class="ghost" id="detail" aria-pressed="false">Zoom in</button><button class="round" id="zoom" aria-label="Expand map">${icon('expand')}</button></div></div>
    <section class="map-key"><label for="pin-choice">Find a landmark</label><select id="pin-choice"></select>
    <div id="pin-story" aria-live="polite"></div></section></div>
    <div class="map-directory">${sectionHead('Places in this view',link('atlas/city.emberfall','All 14 districts'))}
    <p class="note">Nearby markers can overlap. Choose a place below to bring its marker to the front. The two towers share one entry.</p>
    <label class="field">${icon('search')}<input type="search" id="lookup" placeholder="Find a name, district or subject…" aria-label="Find a place in this view"></label>
    <div id="place-list"></div><p id="none-here" hidden>No matches here. Try another view or browse the <a href="#encyclopedia">encyclopedia</a>.</p></div></div>`;
}
function bindAtlas(id){
 const layer=$('.map-layer'),select=$('#pin-choice'),currentFrame=()=>maps[active];
 let focus=id,active=0,frame,index=-1;
 function declutter(){
   const win=layer.parentElement,used=[];
   const priorities=[focus,'building.hall','building.ironclad','building.advertising','building.twin-towers','building.mori','building.river-gate','building.court','building.koi'];
   const priority=(e,i)=>i===index?-2:priorities.includes(e)?priorities.indexOf(e):100;
   const ranked=[...layer.querySelectorAll('button')].sort((a,b)=>priority(frame.points[+a.dataset.pin].entry,+a.dataset.pin)-priority(frame.points[+b.dataset.pin].entry,+b.dataset.pin));
   for(const button of ranked){
     const i=+button.dataset.pin,pt=frame.points[i],x=layer.offsetWidth*pt.x/100,y=layer.offsetHeight*pt.y/100;
     const clashes=used.some(([a,b])=>Math.hypot(x-a,y-b)<(layer.offsetWidth<600?16:25));
     button.hidden=clashes;
     if(!clashes)used.push([x,y]);
   }
   const marker=frame.points[index];
   win.scrollLeft=layer.offsetWidth*marker.x/100-win.clientWidth/2;
   win.scrollTop=layer.offsetHeight*marker.y/100-win.clientHeight/2;
 }
 function pick(i){
   index=i;
   const pt=frame.points[i],e=get(places,pt.entry),f=facts(e.id);
   focus=e.id;
   select.value=String(i);
   for(const b of document.querySelectorAll('[data-pin]'))b.setAttribute('aria-pressed',String(+b.dataset.pin===i));
   galleryList=shots(focus);
   const shot=galleryList[0];
   $('#pin-story').innerHTML=`${shot?`<button class="pin-image" data-show="${shot.id}" aria-label="View ${esc(shot.title)}">${picture(shot,true)}<span>${f.context?'Context · ':''}${badge(shot)}</span></button>`:''}
   ${eyebrow(districtName(focus))}<h1>${esc(e.title)}</h1><p>${esc(e.summary)}</p><small class="pin-state">${esc(f.status)}${galleryList.some(t=>t.kind==='screenshot')?' · In-game view available':''}</small>
   ${link('encyclopedia/'+focus,'Read the entry')}${thumbnails(focus,3)}
   ${f.districts.map(d=>link('atlas/'+d,'Explore '+placeName(d))).join('')}`;
   declutter();
   if(location.protocol!=='file:' && location.hash!=='#atlas/'+focus)history.replaceState(null,'','#atlas/'+focus);
 }
 function draw(n){
   active=n;frame=currentFrame();
   const m=heroArt(frame.media);
   for(const b of document.querySelectorAll('[data-frame]'))b.setAttribute('aria-pressed',String(+b.dataset.frame===n));
   $('#zoom').dataset.show=m.id;layer.innerHTML=picture(m,false,true);
   select.replaceChildren();$('#place-list').replaceChildren();$('#lookup').value='';
   frame.points.forEach((pt,i)=>{
     const e=get(places,pt.entry),label=number(i+1)+' · '+e.title;
     select.add(new Option(label,i));
     const button=document.createElement('button');
     button.className='pin';button.textContent=number(i+1);
     button.title=label;button.setAttribute('aria-label',label);button.dataset.pin=String(i);
     button.style.left=pt.x+'%';button.style.top=pt.y+'%';
     button.onclick=()=>pick(i);
     layer.append(button);
     const card=document.createElement('button');
     card.className='anchor';card.dataset.pin=String(i);card.dataset.name=tidy(keywords(e));
     card.innerHTML=`${picture(shots(e.id)[0],true)}<span><small>${number(i+1)} · ${esc(districtName(e.id))}</small>${esc(e.title)}</span>`;
     card.onclick=()=>{pick(i);$('.map-grid').scrollIntoView({block:'start'});select.focus({preventScroll:true})};
     $('#place-list').append(card);
   });
   let first=frame.points.findIndex(p=>p.entry===focus);
   if(first===-1)first=frame.points.findIndex(p=>p.entry===(n===2?'building.river-gate':'building.twin-towers'));
   pick(Math.max(first,0));
 }
 select.onchange=()=>pick(+select.value);
 $('#detail').onclick=event=>{
   const zoom=layer.classList.toggle('detail');
   event.currentTarget.setAttribute('aria-pressed',String(zoom));
   event.currentTarget.textContent=zoom?'Fit map':'Zoom in';
   declutter();
 };
 $('#lookup').oninput=e=>{
    const q=tidy(e.target.value);
    let visible=0;
    for(const b of document.querySelectorAll('#place-list button')){
     b.hidden=!b.dataset.name.includes(q);if(!b.hidden)visible++;
    }
    $('#none-here').hidden=visible>0;
 };
 for(const b of document.querySelectorAll('[data-frame]'))b.onclick=()=>{$('#none-here').hidden=true;draw(+b.dataset.frame)};
 if(!findSite(focus))focus='building.twin-towers';
 draw(facts(focus).districts[0]==='district.japantown'&&maps[2].points.some(p=>p.entry===focus)?2:0);
 mapObserver=new ResizeObserver(()=>{if(layer.isConnected)declutter()});
 mapObserver.observe(layer);
}
function towerHistory(){
  const phases=[
    ['17 September','An early study shows two simple blocks joined by a high span. The terrace already has railings and benches with built-in planters.'],
    ['9 December','The residential pair, glazed gallery and orchard appear together. Seven extra floors bring the neighbouring commercial roof up to the gallery.'],
    ['10–12 December','Changes to the approach and stairs follow walking tests. Garden stairs, cascades and the stone pier halls connect the quay to Tyne Bridge.'],
    ['14 December','The latest views show the same pair in Blender and in the development build. Access to the upper rooms is still an open question.']
  ];
  return `${sectionHead('From a study to the skyline')}
    <div class="timeline">${phases.map(([d,s])=>`<div><strong>${d} 2026</strong><p>${s}</p></div>`).join('')}</div>
    ${comparison(comparisons[0],0)}
    ${link('gallery/then','See the early render beside today’s towers')}`;
}

const coupeId='vehicle.heritage-coupe';
const runtimeNote=()=>`<details class="dev-note"><summary>Developer Edition · About these early captures</summary><p>Captured in Emberfall's Developer Edition using our current development engine. These early builds are used to explore, test and refine the world. The final game is targeting a substantially higher level of visual fidelity, environmental detail and gameplay functionality.</p></details>`;
const coupeArt=key=>heroArt('art.coupe-'+key);
const angles=['front','rear','side'];
function coachwork(){
 const timeline=[
  ['controls','First components','The steering, pedals and centre console establish a right-hand driving position.'],
  ['early','First exterior','A narrow early body brings the wings and lamps together.'],
  ['geometry','R02 · Proportions','The wheelbase changes. The roof, bumpers and arches follow.'],
  ['clay','R03 · A new shell','Without paint, the shape of the front wings is easier to read.'],
  ['preview','R04 · Material study','Celadon returns in a temporary preview of the refined surfaces.'],
  ['cage','R05 · Coachwork','The control edges show how the shoulders and openings take shape beneath the finish.']
 ];
 return `<article class="shell page coachwork">
    ${link('encyclopedia','Encyclopedia')}
    <div class="vehicle-lead"><div>${eyebrow('Vehicle study  /  R05')}
    <h1>Heritage Coupe</h1><p>A low roof, wide arches and a pale celadon finish. Emberfall’s first detailed vehicle study takes its cues from the craft of a hand-built collector’s car.</p>
    <div class="vehicle-facts"><span>Right-hand drive</span><span>R05 · 13 December 2026</span></div></div>
    <div><div id="coach-angle">${plate(coupeArt('front'))}</div>
    <div class="tabs">${angles.map((a,n)=>`<button data-angle="${a}" aria-pressed="${n===0}">${sentence(a)}</button>`).join('')}</div></div></div>
    <div class="prose"><h2>Following the curve</h2>
    <p>Look past the round headlamps to the three openings in the lower bumper. From there the wings flare out over deep-dished wheels. At the back, a narrow strip of red light runs below the low spoiler.</p>
    <p>The current Blender revision focuses on matching the concept and refining the coachwork. The name is provisional. Driving and in-game integration are still ahead.</p></div>
    <div class="compare-title"><label for="pair">Compare the studies</label>
    <select id="pair">${comparisons.map((c,i)=>c.left.startsWith('art.coupe-')?`<option value="${i}">${esc(c.title)}</option>`:'').join('')}</select></div>
    <div id="chosen-pair">${comparison(comparisons[13],13)}</div>
    <div class="vehicle-lead earlier"><div>${plate(coupeArt('cockpit'))}</div><section>${eyebrow('From the archive  /  R02')}<h2>Inside the earlier cabin</h2>
    <p>Five analogue-style instruments sit behind the wheel. Rose-tan upholstery, woven panels and physical switches give the right-hand-drive cabin a mechanical feel.</p>
    <p>This is the historical R02 interior. There is no verified standalone view of the R05 cabin.</p></section></div>
    ${sectionHead('From components to coachwork')}
    <div class="cards">${timeline.map(([key,title,copy])=>`<button data-show="${coupeArt(key).id}" class="card"><div class="crop">${picture(coupeArt(key),true)}</div><div class="meta">${credit(coupeArt(key))}</div><h3>${title}</h3><p>${copy}</p></button>`).join('')}</div>
    <div class="prose"><h2>Next on the model</h2>
    <p>The reflections over the rear wings, the edge of the spoiler and the way the lamps meet the body are still being refined. The door panels need separating from the body before their movement can be checked.</p>
    ${link('journal/journal.coupe','Shaping the Heritage Coupe')}${link('gallery/'+coupeId,'See all vehicle studies')}${link('encyclopedia/technology.transport','Getting around Emberfall')}</div>
 </article>`;
}
function bindCoachwork(){
 if(!$('#coach-angle'))return;
 galleryList=media.filter(m=>m.entry===coupeId);
 document.querySelectorAll('[data-angle]').forEach(button=>button.onclick=()=>{
   document.querySelectorAll('[data-angle]').forEach(b=>b.setAttribute('aria-pressed',String(b===button)));
   $('#coach-angle').innerHTML=plate(coupeArt(button.dataset.angle));
 });
}

const updated=new Set(["city.emberfall","building.commercial","building.frame","building.steps","landmark.tyne","landmark.high-level","landmark.swing","landmark.millennium","space.landing","building.tea","building.market","landmark.gate","building.court","building.koi","space.quayside","building.hall","building.arcade","history.concord","district.japantown","corporation.vireon","building.sakura","building.mori","space.mori-lounge","space.mori-gallery","landmark.mori-screens","building.river-gate","street.bridge-quarter","space.turning","building.ironclad","building.baltic","building.advertising","space.junction","landmark.viaduct","landmark.island","poi.hover-train","poi.heritage-train","business.coffee","space.orchard","landmark.lantern","space.terraces","landmark.riverwalk","building.riverside","space.reception","district.chinatown","district.vireon","district.halcyon","district.northern-heights","district.parkside","district.sidings","district.lowside","district.industrial","district.core-line","corporation.ironclad","culture.police","corporation.halcyon","corporation.core-line","technology.printing","economy.income","economy.charters","economy.standing","technology.murmuration","character.companions","narrative.premise","mechanic.exploration"]);
const {tags,details,guide}=window.GUIDE;
const facts=id=>details[id];
const shots=id=>facts(id).images.map(heroArt);
const placeName=id=>get(entries,id).title;
const districts=entries.filter(e=>e.kind==='district').sort((a,b)=>a.title.localeCompare(b.title,'en-GB'));
const districtName=id=>facts(id).districts.map(placeName).join(' · ');
const placeIds=['building.twin-towers','building.hall','building.ironclad','district.japantown','building.advertising','vehicle.heritage-coupe','history.concord','economy.income','building.mori','building.river-gate','building.court','building.koi'];
const nameOrder=(a,b)=>a.title.localeCompare(b.title,'en-GB');
const subjects=id=>facts(id).groups.map(n=>tags[n]);
const tidy=x=>x.normalize('NFKD').toLowerCase().replace(/[^a-z0-9]+/g,'');
const keywords=e=>[e.title,...facts(e.id).aliases,e.summary,e.kind,districtName(e.id),...subjects(e.id)].join(' ');
const humanDate=m=>m.kind==='concept'?'Reference recorded '+date(m.date):date(m.date);
const badge=m=>`${m.source==='From the archive'?'Historical ':''}${mediaTypes[m.kind]}`;
function storyPage(){
 return `<section class="intro-banner" id="reading-start">${picture(heroArt('art.twin-towers'),false,true)}
   <div class="shell">${eyebrow('An introduction to Emberfall')}<h1>World &amp; Story</h1><p>Emberfall is an open-world cyberpunk game set in a reimagined North East of England. A new capital has grown up around the Tyne. What would it be like to call it home?</p>
   <small>Blender render · The Falls Twin Towers · 14 December 2026</small></div></section>
   <div class="shell chapter-layout"><aside class="chapter-toc" aria-label="Chapters"><div class="meta">In this guide</div>
   ${guide.map((s,i)=>`<button data-part="${i}"><b>${number(i+1)}</b>${esc(s.label)}</button>`).join('')}<button data-part="start">Back to top ↑</button></aside>
   <article class="chapter-main">${guide.map((s,i)=>{
    const m=heroArt('art.'+s.photo);
    return `<section id="part-${i}" tabindex="-1"><h2>${esc(s.title)}</h2>
      ${s.body.map(t=>`<p>${esc(t)}</p>`).join('')}
      <figure><button data-show="${m.id}" aria-label="Expand ${esc(m.title)}">${picture(m)}</button><figcaption>${esc(s.caption)} · ${badge(m)} · ${date(m.date)}</figcaption></figure>
      ${m.kind==='screenshot'?runtimeNote():''}
      ${link('encyclopedia/'+s.entry,placeName(s.entry))}</section>`;
   }).join('')}
   <div class="world-next"><a class="cta" href="#atlas">Explore the waterfront ${icon('map')}</a>${link('encyclopedia','Browse the encyclopedia')}${link('journal','Development journal')}${link('roadmap','Roadmap')}</div></article></div>`;
}
function bindStory(){
 galleryList=guide.map(s=>heroArt('art.'+s.photo));
 document.querySelectorAll('[data-part]').forEach(b=>b.onclick=()=>{
  const start=b.dataset.part==='start';
  const destination=start?main:$('#part-'+b.dataset.part);
  document.querySelectorAll('[data-part]').forEach(s=>s.removeAttribute('aria-current'));
  if(!start)b.setAttribute('aria-current','true');
  if(start)window.scrollTo(0,0);
  else destination.scrollIntoView({block:'start'});
  destination.focus({preventScroll:true});
 });
}
function trail(e,atlasMode=false){
 const parents=[];
 let cursor=e;
 while(cursor.parentId){
   cursor=get(entries,cursor.parentId);
   if(cursor.kind!=='world')parents.unshift(cursor);
 }
 return `<div class="trail">${[atlasMode?'<a href="#atlas">World atlas</a>':'<a href="#encyclopedia">Encyclopedia</a>',
    ...parents.map(p=>`<a href="#${atlasMode?'atlas':'encyclopedia'}/${p.id}">${esc(p.title)}</a>`),`<span>${esc(e.title)}</span>`].join(icon('chevron'))}</div>`;
}
function card(e,mode='encyclopedia',recent=false){
 const f=facts(e.id),m=shots(e.id)[0];
 return `<a href="#${mode}/${e.id}" class="ref-card">
    ${m?`<div class="crop">${picture(m,true)}<span class="stamp">${f.context?'Context · ':''}${esc(badge(m))}</span></div>`:''}
    <div class="ref-info"><small class="meta">${esc(districtName(e.id)||subjects(e.id)[0])}</small><h3>${esc(e.title)} ${icon('diagonal')}</h3>
    <p>${esc(e.summary)}</p><small>${esc(f.status)}${recent?` · ${updated.has(e.id)?'Revised':'Reviewed'} ${date(f.date)}`:''}</small></div></a>`;
}
const cardGrid=(list,mode)=>`<div class="ref-grid">${list.map(e=>card(e,mode)).join('')}</div>`;
const libraryState={query:'',selected:new Set(),district:'',kind:'',sort:'featured'};
function library(){
 const filters=tags.map((tag,n)=>`<label><input type="checkbox" name="subject" value="${n}" ${libraryState.selected.has(n)?'checked':''}><span>${esc(tag)}</span><small>${entries.filter(e=>facts(e.id).groups.includes(n)).length}</small></label>`).join('');
 return `<section class="shell page library"><div class="lib-title"><h1>Encyclopedia</h1>${link('world-story','New here? Read World & Story')}</div>
   <div class="find-grid"><label class="field">${icon('search')}<input type="search" id="filter" value="${esc(libraryState.query)}" placeholder="Search people, places and ideas…" aria-label="Search entries"></label>
   <select id="district" aria-label="District"><option value="">All districts</option>${districts.map(d=>`<option value="${d.id}">${esc(d.title)}</option>`).join('')}</select>
   <select id="sort" aria-label="Sort entries"><option value="featured">Featured first</option><option value="az">Name A–Z</option><option value="za">Name Z–A</option><option value="recent">Recently updated</option></select></div>
   <div class="ref-layout"><aside class="facets"><details id="facet-list" ${innerWidth>800?'open':''}><summary>Categories</summary>
   <p class="note">Choose one or more</p>${filters}
   <select id="kind" aria-label="Filter by type"><option value="">All entry types</option>${[...new Set(entries.map(e=>e.kind))].sort().map(k=>`<option value="${k}">${esc(sentence(k))}</option>`).join('')}</select></details>
   <button id="reset" class="more">Clear filters ${icon('close')}</button></aside>
   <div><div class="result-line"><small id="total" aria-live="polite"></small><button id="recent">Recently updated ${icon('next')}</button></div>
   <div id="results" class="ref-grid"></div></div></div></section>`;
}
function filterEntries(){
 const state=libraryState;
 state.query=$('#filter').value;
 const q=tidy(state.query);
 state.district=$('#district').value;
 state.kind=$('#kind').value;
 state.sort=$('#sort').value;
 state.selected=new Set([...document.querySelectorAll('input[name="subject"]:checked')].map(c=>+c.value));
 const ranked=e=>placeIds.includes(e.id)?placeIds.indexOf(e.id):100;
 const list=entries.filter(e=>{
  const f=facts(e.id);
  return (!q||tidy(keywords(e)).includes(q))&&(!state.district||f.districts.includes(state.district))&&
      (!state.kind||e.kind===state.kind)&&(!state.selected.size||f.groups.some(i=>state.selected.has(i)));
 });
 const order=state.sort;
 list.sort((a,b)=>order==='az'?nameOrder(a,b):order==='za'?nameOrder(b,a):order==='recent'?
    Number(updated.has(b.id))-Number(updated.has(a.id))||facts(b.id).date.localeCompare(facts(a.id).date)||nameOrder(a,b):
    ranked(a)-ranked(b)||nameOrder(a,b));
 $('#results').innerHTML=list.map(e=>card(e,'encyclopedia',order==='recent')).join('')||empty;
 $('#total').textContent=list.length+(list.length===1?' entry':' entries')+(order==='recent'?' · New and revised entries first':'');
 $('#reset').hidden=!(q||state.district||state.kind||state.selected.size||order!=='featured');
}
function bindLibrary(){
 for(const name of ['district','sort','kind']){
  $('#'+name).value=libraryState[name];
  $('#'+name).onchange=filterEntries;
 }
 $('#filter').oninput=filterEntries;
 document.querySelectorAll('input[name="subject"]').forEach(box=>box.onchange=filterEntries);
 $('#recent').onclick=()=>{$('#sort').value='recent';filterEntries()};
 $('#reset').onclick=()=>{
  document.querySelectorAll('input[name="subject"]').forEach(c=>c.checked=false);
  $('#filter').value='';$('#kind').value='';$('#district').value='';$('#sort').value='featured';filterEntries();
 };
 filterEntries();
}
function districtPage(e,atlasMode){
 const id=e.id,m=shots(id)[0];
 const list=entries.filter(p=>p.id!==id&&facts(p.id).districts.includes(id));
 const sections=[
  ['Buildings and landmarks',p=>p.kind==='building'||p.id==='building.advertising'],
  ['Shops, businesses and organisations',p=>subjects(p.id).includes(tags[4])||p.kind==='corporation'],
  ['Bridges, streets and transport',p=>subjects(p.id).includes(tags[2])||['street','landmark'].includes(p.kind)],
  ['Gardens, interiors and public spaces',p=>p.kind==='space']
 ];
 const used=new Set();
 const groups=sections.map(([name,test])=>{
   const items=list.filter(p=>!used.has(p.id)&&test(p)&&!(name.startsWith('Buildings')&&subjects(p.id).includes(tags[4])&&[ 'building.market','building.tea','building.sakura','building.arcade'].includes(p.id)));
   for(const p of items)used.add(p.id);
   return [name,items];
 });
 groups.push(['Related subjects',list.filter(p=>!used.has(p.id))]);
 const target=id==='district.japantown'?'building.river-gate':id==='district.falls'?'building.twin-towers':null;
 return `<section class="shell page area-page">${trail(e,atlasMode)}
   <div class="place-lead ${m?'':'textual'}"><article>${eyebrow('District  /  '+facts(id).status)}
   <h1>${esc(e.title)}</h1><p>${esc(e.summary)}</p>
   ${target?link('atlas/'+target,'Find landmarks on the waterfront'):link('atlas/city.emberfall','Explore the city plan')}
   </article>${m?plate(m):''}</div>
   ${list.length?`<div class="group-menu">${groups.map(([t,a],i)=>a.length?`<button data-group="${i}">${esc(t)} · ${a.length}</button>`:'').join('')}</div>`:''}
   ${groups.map(([title,items],i)=>items.length?`<section class="area-group" id="group-${i}" tabindex="-1">${sectionHead(title)}${cardGrid(items.sort(nameOrder))}</section>`:'').join('')}
   ${!list.length?'<p class="note">This district appears in the city plan. Its individual buildings and routes are still being developed.</p>':''}
   <p class="note">Names and uses are working descriptions. The atlas shows model positions, without defining boundaries or access.</p>
   <div class="world-next">${link('atlas/city.emberfall','All city districts')}${link('world-story','World & Story')}</div></section>`;
}
function overview(e,atlasMode){
 const city=e.id==='city.emberfall';
 return `<article class="shell page area-page">${trail(e,atlasMode)}${intro(city?'City plan':'Geography',e.title,e.summary)}
  <div class="world-next">${link('world-story','Read World & Story')}${link('atlas','Explore the built waterfront')}</div>
  ${city?`<p class="note">Fourteen districts are named in the city plan. The Falls and Japantown have the most detailed architectural studies. The images below show the current model only.</p>
  ${cardGrid([...districts].sort((a,b)=>(+!!shots(b.id).length)-(+!!shots(a.id).length)||nameOrder(a,b)),atlasMode?'atlas':'encyclopedia')}`:
  `<div class="place-lead">${plate(heroArt('art.wider-assembly'))}<div><h2>Beyond the Tyne</h2><p>Rail towns, a Tynemouth-inspired coast, moorland, a possible second city inspired by Durham and the hazardous land towards London are ideas for the wider world.</p><p>The overhead image shows the waterfront model and its surroundings. No wider region is mapped here.</p>${link('atlas/city.emberfall','Explore all 14 city districts')}</div></div>`}</article>`;
}
function thumbnails(id,limit=4){
 const list=shots(id);
 return list.length>1?`<div class="other-photos">${list.slice(1,limit+1).map(m=>`<button data-show="${m.id}" title="${esc(m.title)} · ${badge(m)}" aria-label="Expand ${esc(m.title)}">${picture(m,true)}</button>`).join('')}</div>`:'';
}
function encyclopedia(id){
 if(!id)return library();
 const e=get(entries,id);
 if(!e)return missing();
 if(id===coupeId)return coachwork();
 if(e.kind==='district')return districtPage(e,false);
 if(['world','city'].includes(e.kind))return overview(e,false);
 const f=facts(id),photos=shots(id),m=photos[0];
 galleryList=photos;
 const connections=new Map();
 if(e.parentId) connections.set(e.parentId,'Part of');
 children(id).forEach(c=>connections.set(c.id,'Contains'));
 e.relations.forEach(r=>connections.set(r.target,sentence(r.type)));
 entries.filter(p=>p.relations.some(r=>r.target===id)&&!connections.has(p.id)).forEach(p=>connections.set(p.id,'Related'));
 const related=journal.filter(j=>j.entry===id);
 const game=photos.some(p=>p.kind==='screenshot');
 return `<article class="shell page area-page">${trail(e)}
  <div class="place-lead ${m?'':'textual'}"><div>${eyebrow(districtName(id)||subjects(id)[0])}<h1>${esc(e.title)}</h1>
  <p>${esc(e.summary)}</p><div class="facts-line">${esc(f.status)}${game&&!f.context?' · In-game view available':''}</div>
  ${findSite(id)?link('atlas/'+id,'Show on the atlas'):''}
  ${photos.length>1?link('gallery/'+id,photos.length+' related images'):''}</div>
  ${m?`<div>${plate(m)}${f.context?'<p class="note">Context view · This image illustrates the wider setting.</p>':''}${thumbnails(id,5)}</div>`:''}</div>
  ${game&&id!=='building.twin-towers'?runtimeNote():''}
  ${id==='building.twin-towers'?`<div class="narrow centre">${towerHistory()}</div>`:''}
  ${connections.size?`${sectionHead('Connections')}${cardGrid([...connections].map(([target])=>get(entries,target)))}`:''}
  ${related.length?`${sectionHead('Journal')}${related.map(j=>row('journal/'+j.id,j.title,date(j.date))).join('')}`:''}
  <div class="world-next">${link('encyclopedia','All entries')}${link('world-story','Read World & Story')}</div></article>`;
}

const empty='<p class="note">No matches. Try another word or a broader selection.</p>';
function plate(m){
  return `<figure><button data-show="${m.id}">${picture(m)}</button><figcaption>${credit(m)} · ${m.kind==='concept'?'Reference recorded ':''}${date(m.date)}</figcaption></figure>`;
}
function comparison(c,i,inGallery=false){
  const left=heroArt(c.left),right=heroArt(c.right);
  const matched=right.kind==='screenshot',revisit=right.slug.endsWith('-return');
  const coach=left.slug.startsWith('coupe-proof-');
  const note=coach?'Blender renders · The same studio camera, lighting and exposure show how the coachwork changed between R04 and R05.':
    left.kind==='concept'?'The original AI-generated concept and the R05 Blender model. Compare the wings, the depth of the wheels and the three openings below the lamps.':
    matched?'Matching camera positions on 14 December 2026. The Blender view uses presentation lighting. The game view uses an inspection camera. Lighting, lens shift and exposure differ.':
    revisit?'The camera from 9 December revisits the model on 14 December 2026. Lighting and lens rendering can change the appearance.':
    i===9?'Follow the display frames along the quay. Seven storeys bring the roof up to the gallery. The framing differs slightly.':
    i===10?'The first view is a portrait of the pair. The wider view places the gallery above the road from Tyne Bridge.':
    i===11?'The second view looks back from the other direction. Look for the illuminated displays next to the residences.':
    'Two views beneath the bridge. The camera has moved, so the images are shown side by side.';
  return `<section class="comparison">
    ${matched||revisit||coach?`<div class="compare">${picture(right)}<div class="overlay">${picture(left)}</div>
      <span>${esc(c.leftLabel)}</span><span>${esc(c.rightLabel)}</span>
      <i>${icon('swap')}</i>
      <input aria-label="Compare ${esc(c.leftLabel)} and ${esc(c.rightLabel)}" type="range" value="50" min="0" max="100" data-compare="${i}"></div>
      <p class="note">${revisit?'Blender renders · ':''}${note} Drag the divider or use the arrow keys.</p>${matched&&!inGallery?runtimeNote():''}`:
    `<div class="two-plates">${plate(left)}${plate(right)}</div><p class="note">${note}</p>`}</section>`;
}
function gallery(id){
  const early=id==='then',entry=early?null:get(entries,id);
  if(id&&!entry&&!early)return missing();
  galleryList=entry?shots(entry.id):[...media].sort(newest);
  return `<div class="shell page collection">${intro('Visual archive',entry?entry.title:'Gallery')}
    ${entry?link('gallery','All images'):`<div class="compare-title"><label for="pair">Compare views</label>
    <select id="pair">${comparisons.map((c,i)=>`<option value="${i}" ${i===(early?10:0)?'selected':''}>${number(i+1)} · ${esc(c.title)}</option>`).join('')}</select></div>
    <div id="chosen-pair">${comparison(comparisons[early?10:0],early?10:0,true)}</div>`}
    ${galleryList.some(m=>m.kind==='screenshot')?runtimeNote():''}<div class="compare-title"><h2>Image archive</h2><select id="medium" aria-label="Filter images">
    <option value="">All images</option><option value="render">Blender renders</option><option value="screenshot">In-game screenshots</option><option value="concept">Concept art</option><option value="wireframe">Wireframes</option><option value="vehicle">Vehicle studies</option><option value="archive">Historical views</option><option value="map">Atlas views</option></select></div>
    <div class="gallery">${tiles()}</div></div>`;
}
function tiles(){
  return galleryList.map(m=>`<button data-show="${m.id}"><div class="crop">${picture(m,true)}<i>${icon('expand')}</i></div>
    <strong>${esc(m.title)}</strong><small>${credit(m)} · ${m.kind==='concept'?'Reference recorded ':''}${date(m.date)}</small></button>`).join('')||empty;
}
function bindArchive(){
  if($('#pair'))$('#pair').onchange=e=>{
    const i=+e.target.value;
    $('#chosen-pair').innerHTML=comparison(comparisons[i],i,true);
  };
  if($('#medium')){
    const all=[...galleryList];
    $('#medium').onchange=e=>{
      const kind=e.target.value;
      galleryList=all.filter(m=>!kind||m.kind===kind||kind==='map'&&maps.some(v=>v.media===m.id)||kind==='vehicle'&&m.entry===coupeId||kind==='archive'&&(m.source.startsWith('Historical')||m.source==='From the archive'||m.source==='Early study'));
      $('.gallery').innerHTML=tiles();
    };
  }
}

function openDialog(content,mode){
  dialog.className=mode;
  dialog.innerHTML=`<button data-action="close" aria-label="Close" class="round close">${icon('close')}</button>${content}`;
  if(!dialog.open)dialog.showModal();
}
function showMedia(id){
  if(!galleryList.some(m=>m.id===id))galleryList=[...media].sort(newest);
  currentMedia=galleryList.findIndex(m=>m.id===id);
  const m=galleryList[currentMedia];
  const action=document.activeElement?.dataset.action;
  openDialog(`${m.kind==='video'?`<video src="media/${m.slug}.mp4" poster="${file(m)}" controls preload="metadata" aria-label="${esc(m.alt)}"></video>`:picture(m,false,true)}
    <div class="modal-caption"><div aria-live="polite"><h2 id="modal-title">${esc(m.title)}</h2>
    <small>${credit(m)} · ${m.kind==='concept'?'Reference recorded ':''}${date(m.date)}${m.kind==='screenshot'?' · Inspection camera':''}</small></div><div class="controller">${pair('media')}</div></div>
    ${link('encyclopedia/'+m.entry,'Related entry')}${m.kind==='screenshot'?runtimeNote():''}`,'lightbox');
  (dialog.querySelector(`[data-action="${action}"]`)||dialog.querySelector('.close')).focus({preventScroll:true});
}
function advanceMedia(n){
  if(dialog.className==='lightbox'&&dialog.open)showMedia(galleryList[(currentMedia+n+galleryList.length)%galleryList.length].id);
}
function siteSearch(){
  openDialog(`<h2 id="modal-title">Search Emberfall</h2><label class="field">${icon('search')}
    <input type="search" id="query" aria-label="Search pages, entries and journal" placeholder="Search pages, entries and journal"></label>
    <div id="hits" aria-live="polite"></div>`,'finder');
  const items=[
    ...Object.entries({...pages,encyclopedia:'Encyclopedia'}).map(([hash,title])=>[hash,title,'Page','']),
    ...entries.map(e=>['encyclopedia/'+e.id,e.title,'Encyclopedia',keywords(e)]),
    ...guide.map((s,i)=>['world-story/'+(i+1),s.title,'World & Story',s.body.join(' ')]),
    ...journal.map(j=>['journal/'+j.id,j.title,'Journal',j.body.join(' ')]),
    ...media.map(m=>['gallery/'+m.entry,m.title,'Gallery',m.alt])
  ];
  const update=()=>{
    const q=$('#query').value.trim().toLowerCase();
    $('#hits').innerHTML=items.filter(item=>tidy(item.join(' ')).includes(tidy(q))).map(item=>row(...item)).join('')||empty;
  };
  $('#query').oninput=update;
  $('#query').focus();
  update();
}
function toggleMenu(open){
  nav.classList.toggle('open',open);
  menu.setAttribute('aria-expanded',String(open));
  menu.innerHTML=icon(open?'close':'menu');
}
function missing(){
  return `<div class="page shell">${intro('Unavailable','Page not found','This link does not lead to a published entry.')}${link('home','Return home')}</div>`;
}
function render(){
  mapObserver?.disconnect();
  if(location.hash==='#main'){location.replace('#home');return}
  if(dialog.open)dialog.close();
  toggleMenu(false);
  galleryList=[];
  const [section,id,extra]=(location.hash.slice(1)||'home').split('/');
  const active=section;
  nav.innerHTML=Object.entries(pages).map(([hash,title])=>`<a href="#${hash}" ${hash===active?'aria-current="page"':''}>${title}</a>`).join('');
  const routes={home,'world-story':storyPage,atlas,encyclopedia,roadmap,journal:journalPage,gallery};
  let view=missing();
  if(extra===undefined && (!id || ['atlas','encyclopedia','journal','gallery'].includes(section) || (section==='world-story'&&/^[1-8]$/.test(id)))){
    if(Object.hasOwn(routes,section))view=routes[section](id);
    else if(Object.hasOwn(profiles,section))view=profile(section);
  }
  main.innerHTML=view;
  const title=main.querySelector('h1')?.textContent;
  document.title=title ? `${title} · Emberfall` : 'Emberfall · A future drawn from Tyneside';
  if($('#filter'))bindLibrary();
  if($('.chapter-main'))bindStory();
  for(const b of document.querySelectorAll('[data-group]'))b.onclick=()=>{const el=$('#group-'+b.dataset.group);el.scrollIntoView();el.focus({preventScroll:true})};
  if($('.map-layer'))bindAtlas(id);
  bindArchive();bindCoachwork();
  window.scrollTo(0,0);
  main.focus({preventScroll:true});
  if(section==='world-story'&&id&&$('.chapter-main'))$('[data-part="'+(Number(id)-1)+'"]')?.click();
}
main.addEventListener('input',e=>{
  if(e.target.matches('[data-compare]'))e.target.parentElement.style.setProperty('--split',e.target.value+'%');
});
$('#search').innerHTML=icon('search');
$('#search').onclick=()=>{toggleMenu(false);siteSearch()};
menu.onclick=()=>toggleMenu(!nav.classList.contains('open'));
dialog.onclose=()=>{if(!dialog.open) dialog.replaceChildren()};
dialog.onclick=e=>{if(e.target===dialog){
  const b=dialog.getBoundingClientRect();
  if(e.clientX<b.left||e.clientX>b.right||e.clientY<b.top||e.clientY>b.bottom)dialog.close();
}};
document.addEventListener('click',event=>{
  const el=event.target.closest('button,a');
  if(!el)return;
  if(el.matches('a')){
    if(el.matches('.skip')){event.preventDefault();main.focus();return}
    if(dialog.open)dialog.close();
    toggleMenu(false);
    if(el.hash===location.hash)render();
    return;
  }
  if(el.dataset.show)showMedia(el.dataset.show);
  if(el.dataset.pick!==undefined)changeSlide(Number(el.dataset.pick));
  switch(el.dataset.action){
    case 'close':dialog.close();break;
    case 'slide-next':changeSlide(slide+1);break;
    case 'slide-prev':changeSlide(slide-1);break;
    case 'media-next':advanceMedia(1);break;
    case 'media-prev':advanceMedia(-1);break;
  }
});
document.addEventListener('keydown',e=>{
  if(e.key==='Escape'&&nav.classList.contains('open')){toggleMenu(false);menu.focus()}
  if(e.key==='ArrowLeft')advanceMedia(-1);
  if(e.key==='ArrowRight')advanceMedia(1);
});
window.addEventListener('hashchange',render);
render();
