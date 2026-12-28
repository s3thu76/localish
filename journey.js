// Passport, map display and city comparisons
let friendMap=null;
let layerMode='regions';
function colorOf(z,done){
 const accent=themesIndex[topic(z)[0]]?.[2];
 if(layerMode==='reveal')return done?accent||'#d94d32':'#c4d5da';
 if(layerMode==='themes')return accent||'#b6c8d0';
 return done?'#e94d35':palette[z.g];
}
function mapControls(){
 const can=areas.some(z=>topic(z));
 if(!can&&layerMode==='themes')layerMode='regions';
 $('#mapView').dataset.layer=layerMode;
 $('#layers span').textContent=layerMode==='reveal'?'Reveal':layerMode==='themes'?'Themes':'Layers';
 $('#layers').onclick=layersPanel;
 $('#layers').setAttribute('aria-label','Map layers and editions');
}
function layersPanel(){
 const choices=[['regions','Passport','See each region in color and your stamps in red.'],['reveal','Reveal','Light up the places you visit. The rest stay muted.']];
 const kinds=new Set(areas.map(z=>topic(z)[0]).filter(Boolean));
 if(kinds.size)choices.push(['themes','Area types','Color neighborhoods by their main theme.']);
 const maps=own(localGuides,key)?`<h3>Map edition</h3>
 <p class="small">Stamps with the same name appear in both editions. Other stamps stay on their original map and in your passport.</p>
 ${[localGuides[key],classicMaps[key]].map(c=>`<button class="wideitem" data-edition="${c.guide?'guide':'classic'}" aria-pressed="${c===city}"><span class="txt"><b>${editionName(c)} · ${c.a.length} ${c.u}</b><small>${c.guide?'Venue mix and visitor profile'+(c.approx?' · Approximate borders':''):'Original outlines and saved visits'}</small></span>${icon(c===city?'check':'chevron')}</button>`).join('')}`:'';
 dialog('Map layers',`<div class="stack"><div>${choices.map(([k,l,d])=>`<button class="wideitem" data-layer="${k}" aria-pressed="${k===layerMode}"><span class="txt"><b>${l}</b><small>${d}</small></span>${icon(k===layerMode?'check':'chevron')}</button>`).join('')}</div>
 ${kinds.size?`<div class="row wrap">${[...kinds].map(k=>`<span class="swatch"><i style="background:${themesIndex[k][2]}"></i>${headingFor(k)}</span>`).join('')}<span class="swatch"><i style="background:#b6c8d0"></i>Unclassified</span></div>`:''}
 ${maps} <button class="textlink" id="howData">Map sources & privacy</button></div>`);
 $$('button[data-layer]').forEach(b=>b.onclick=()=>{layerMode=b.dataset.layer;state.layer=layerMode;save();mapControls();closeDialog();if(page==='map')paint();else navigate('map')});
 $$('[data-edition]').forEach(b=>b.onclick=()=>{switchEdition(key,b.dataset.edition,true);pick(key);notice(editionName(city)+' · '+mapCount(key)+' saved here')});
 $('#howData').onclick=credits;
}
function celebrate(z){
 const el=$('#area'+z.i);if(!el)return;
 el.classList.remove('fresh');el.getBoundingClientRect();el.classList.add('fresh');
 const n=mapCount(key);
 if(n===3)notice('Explorer style unlocked! Open Insights.',3500);
 else if(n===5)notice('Badge earned · Getting around',2600);
 else if(n===1&&activeCities().length===1)notice('First stamp · Two more unlock your style',2900);
}
function extraDetail(z){
 const t=topic(z);
 if(!t)return '';
 let k=t[0],name=headingFor(k);
 const j=profileKeys.indexOf(k),n=z.counts?.[j];
 let fact=city.guide?(j>=0&&j<6&&n?` · ${n} ${themesIndex[k][3]} mapped`:k==='g'?' · Green space':''):' · Area theme';
 return `<div class="classnote"><span class="swatch"><i style="background:${themesIndex[k][2]}"></i>${name}</span>${fact}</div>`;
}
function journeyStrip(a){
 let hidden=counted()-a.n;
 return `<div class="row wrap toolbar">${friendMap?`<button class="secondary" data-task="friends">${icon('map')}Compare with a friend</button>`:''}
 ${own(localGuides,key)?`<button class="secondary" data-task="edition">${icon('layers')}${editionName(city)}${city.approx?' · Approximate':''}${hidden?' · '+hidden+' more on other map':''}</button>`:''}
 <button class="secondary" data-task="cities">${icon('globe')}Compare cities</button>
 <button class="secondary" data-task="plan">${icon('compass')}Plan a day</button></div>`;
}
function scorePanel(a){
 const names=['Map coverage','Regions reached','First ten stamps'];
 return `<div class="sheet ticket">
 <div class="between"><div class="eyebrow">Explorer score</div><span class="tinyseal">${esc(abbr(key,city))}</span></div>
 <div class="scoreTop"><div class="scoreRing" style="--arc:${a.score}%"><div><strong>${a.score}</strong><small>/ 100</small></div></div>
 <div class="scoreLabels">${a.points.map((n,i)=>`<div class="between"><span>${names[i]}</span><b>${n} / ${[65,25,10][i]}</b></div>`).join('')}</div></div>
 <details class="light"><summary>How your score works</summary><p>Earn up to 65 points for coverage, 25 for reaching different regions and 10 for your first ten stamps. Early discoveries earn more coverage points. Each place counts once.</p><p>Coverage points equal 65 times the square root of the fraction stamped. Region points track the share of regions reached. Each part rounds down. Smaller maps use all available places for the last ten points.</p></details></div>`;
}
function mixPanel(a){
 if(!a.rich)return `<div class="sheet"><h3>How you explore</h3><p>${a.allKnown.length>=6?`Stamp at least three classified areas to compare your mix with the city. You have ${a.described.length} so far.`:'This map has limited venue data. Add reasons for visiting to see your interests, or compare nearby places below.'}</p>${own(localGuides,key)&&!city.guide?'<button class="textlink space" data-task="edition">Try the local guide</button>':''}</div>`;
 const lead=a.top||a.mix[0],positive=lead?.gap>.005;
 const head=positive?`<b>${lead.label}</b> appears in ${pct(lead.got,a.described.length)} of your classified areas, against ${pct(lead.num,a.allKnown.length)} citywide.`:'Your mix is close to this map’s overall split.';
 return `<div class="sheet"><div class="eyebrow">Your map vs. ${esc(city.n)}</div><h3 class="mixTitle">What stands out?</h3><p>${head}</p>
 <div class="legend"><span><i></i>Your areas</span><span><i></i>City</span></div>
 <div class="mixTable">${a.mix.map(x=>`<div><div class="between"><b>${x.label}</b><span>${pct(x.got,a.described.length)} <span class="muted">vs ${pct(x.num,a.allKnown.length)}</span></span></div>
 <div class="mixBar"><span style="background:${x.color};width:${x.u*100}%"></span><i style="left:${x.b*100}%"></i></div></div>`).join('')}</div>
 <details class="light"><summary>${a.described.length} of ${a.n} stamps classified</summary><p>We compared ${a.described.length} of your places with ${a.allKnown.length} of ${a.total} places on this map. ${city.guide?'Each place gets one theme based on what stands out relative to the city. A shopping area can have more restaurants than shops. Sparse counts are excluded unless a park or curated label applies.':'These handpicked tags can overlap, so percentages can add up to more than 100%.'}</p><p>Your reasons are kept separate. They take priority for your explorer style when a clear favorite appears at least twice.</p></details></div>`;
}
function visitPanel(a){
 if(!city.guide)return '';
 if(a.visitor===null)return `<div class="sheet"><h3>Tourist or local?</h3><p>Stamp three places with visitor data to unlock this comparison. You have ${a.vN}.</p></div>`;
 const name=a.visitor>=67?'On the postcard trail':a.visitor<=39?'Living like a local':'A bit of both';
 return `<div class="sheet visit"><div class="eyebrow">Tourist or local?</div><h3 class="mixTitle">${name}</h3>
 <div class="spectrum"><span style="left:${a.visitor}%"></span></div><div class="between"><b>Local</b><b>${a.visitor} / 100</b><b>Tourist</b></div>
 <p>${a.busy} of your ${a.vN} rated areas fall in the top fifth for visitor appeal.</p>
 <details class="light"><summary>How we estimate this</summary><p>We rank ${a.rated} areas by their mix of accommodations and attractions relative to everyday services, smoothing small counts toward the city average. Your number is the average percentile of your rated areas. This is a description of the places on your map. Actual visitor traffic may differ.</p></details></div>`;
}
function missesPanel(a){
 if(!a.n||a.n===areas.length)return '';
 const gaps=a.low.slice(0,2);
 const outside=a.regions.filter(z=>!z.seen);
 return `<div class="sheet gapcard"><h3>What you’re missing</h3>${gaps.map(x=>`<p><b>${x.label}</b> · ${x.got} of ${a.described.length} on your map, against ${pct(x.num,a.allKnown.length)} citywide.</p>`).join('')}
 <p>${outside.length?'No stamps yet in '+esc(outside.map(r=>r.name).join(', '))+'.':!gaps.length?'You’ve reached every region. Try somewhere new within one you know.':''}</p>
 <button class="primary space" data-task="plan">${icon('compass')}Plan a day</button></div>`;
}
function jumpToPlace(z){
 navigate('map');resetFilters();selectArea(z.i,true,true)
}
function showDay(seed=0){
 const a=analyze(),pool=suggest(a);
 if(!pool.length){
  dialog('Plan a day',`<div class="stack"><p>${a.n?'You’ve stamped every place on this map. Try another destination.':'There are no places on this map yet. Add a pin or try another city.'}</p><button class="secondary" id="nextTown">Explore another city</button></div>`);
  $('#nextTown').onclick=()=>searchCity();return
 }
 const plan=dayPlan(pool,seed);
 const coords=plan.map(p=>unproject(city,p.z.x,p.z.y).reverse().map(n=>n.toFixed(5)).join(','));
 const to=coords.length===1?'https://www.google.com/maps/search/?api=1&query='+encodeURIComponent(coords[0]):'https://www.google.com/maps/dir/?api=1&origin='+encodeURIComponent(coords[0])+'&destination='+encodeURIComponent(coords[coords.length-1])+(coords.length===3?'&waypoints='+encodeURIComponent(coords[1]):'');
 dialog('A day in '+city.n,`<div class="stack"><p>${a.n?'Start with a part of the city you’ve missed. Each stop is still unstamped.':'Here’s a starting route. Add stamps to personalize your next outing.'}</p>
 <div class="route">${plan.map(({z,comment},i)=>`<button class="routeItem" data-stop="${z.i}"><span class="routeNum">${i+1}</span><span class="txt"><small>${['Morning','Lunch','Afternoon'][i]}${i?' · '+entryDistance(plan[i-1].z,z).toFixed(1)+' km from last stop':''}</small><b>${esc(z.name)}</b><span>${esc(comment)}</span></span>${icon('chevron')}</button>`).join('')}</div>
 <small>Straight-line distances between approximate centers. Check routes and access before visiting. Opening Maps shares these stops with Google.</small>
 <a class="primary" target="_blank" rel="noopener noreferrer" href="${esc(to)}">${icon('map')}Open in Google Maps</a>
 ${pool.length>1?'<button class="secondary" id="changePlan">Try a different start</button>':''}</div>`);
 $$('[data-stop]').forEach(b=>b.onclick=()=>jumpToPlace(areas[+b.dataset.stop]));
 if($('#changePlan'))$('#changePlan').onclick=()=>showDay(seed+1);
}
function compareCities(left=key,right){
 const opts=[...new Set([key,...activeCities(),...Object.keys(localGuides),...built])];
 right=right||opts.find(k=>k!==left&&counted(k))||opts.find(k=>k!==left);
 const select=(k,id,label)=>`<label><small>${label}</small><select aria-label="${label}" id="${id}">${opts.map(k2=>`<option value="${esc(k2)}" ${k2===k?'selected':''}>${esc(atlas[k2].n)}${counted(k2)?' · '+mapCount(k2):''}</option>`).join('')}</select></label>`;
 const results=[left,right].map(id=>tripMetrics(id,atlas[id],areaList(atlas[id]),getVisits(id)));
 const duo=(name,fn)=>`<div class="metric"><b>${name}</b>${results.map(r=>`<span>${esc(fn(r))}</span>`).join('')}</div>`;
 const [a,b]=results;
 const intro=!a.n||!b.n?'Stamp places in both cities to compare your habits.':a.n<3||b.n<3?'Three stamps in each city reveal both explorer styles.':a.style===b.style?`You’re ${a.style} in both cities.`:`In ${a.c.n}, you’re ${a.style}. In ${b.c.n}, you’re ${b.style}.`;
 const stats=duo('Stamps',r=>r.n+' / '+r.total)+duo('Coverage',r=>pct(r.n,r.total))+duo('Score',r=>r.score+' / 100')+duo('Regions',r=>r.touched+' / '+r.regions.length)+duo('Top reason',r=>!r.countBy.length?'—':r.countBy[0][1]===r.countBy[1]?.[1]?'Tie':cats[r.countBy[0][0]])+duo('Stands out',r=>r.top?.label||'—')+duo('Visitor index',r=>r.visitor===null?'—':r.visitor+' / 100');
 dialog('Compare cities',`<div class="stack"><div class="twos">${select(left,'compareA','First city')}${select(right,'compareB','Second city')}</div><div class="meta">${esc(intro)}</div>
 <div class="metrics"><div class="metric"><b></b>${results.map(r=>`<b>${esc(r.c.n)}</b>`).join('')}</div>${stats}</div>
 <small>Each map has different boundaries. Area and visitor comparisons use each city’s own baseline. A dash means no clear pattern or insufficient data.</small>
 <div class="twos">${results.map(r=>`<button class="secondary" data-jump="${esc(r.id)}">Explore ${esc(r.c.n)}</button>`).join('')}</div></div>`);
 $('#compareA').onchange=e=>compareCities(e.target.value,e.target.value===right?left:right);
 $('#compareB').onchange=e=>compareCities(e.target.value===left?right:left,e.target.value);
 $$('[data-jump]').forEach(b=>b.onclick=()=>pick(b.dataset.jump));
}
function bindTasks(){
 $$('[data-task]').forEach(b=>b.onclick=()=>({plan:()=>showDay(),cities:()=>compareCities(),edition:layersPanel,friends:friendPanel,connect:openFriendForm})[b.dataset.task]());
}
