// Map editions share the passport by place name. Keep the older boundaries and
// every legacy entry available. Never infer a visit from an overlapping polygon.
const classicMaps=Object.fromEntries(Object.keys(localGuides).map(id=>[id,atlas[id]]));
const profileKeys=['s','f','n','c','o','p','g'];
const themesIndex={
 s:['Shopping','The Window Shopper','#b43668','shops'], f:['Food & coffee','The Second Dinner','#c65c20','places to eat'],
 n:['Nightlife','The Last Train Home','#7852a6','nightlife spots'],c:['Culture','The Gallery Hopper','#326698','cultural venues'],
 o:['Offices','The Office Escapee','#386888','offices'],p:['Everyday life','The Honorary Local','#55766a','everyday services'],
 g:['Parks','The Bench Collector','#087561','parks'], w:['Waterfront','The Waterfront Wanderer','#25769a','waterfront spots'],x:['Other','The Curious Wanderer','#6b637c','other places']
};
const personalTypes={s:'The Treasure Hunter',f:'The Food Scout',n:'The Night Owl',c:'The Culture Seeker',p:'The Local',g:'The Trail Seeker',w:'The Waterfront Wanderer',x:'The Curious Wanderer'};
function setEditions(){
 state.editions??={};
 for(const id of Object.keys(classicMaps)){
   state.editions[id]??=counted(id)>0?'classic':'guide';
   atlas[id]=state.editions[id]==='classic'?classicMaps[id]:localGuides[id];
 }
}
function mapCount(k){if(!own(atlas,k))return 0;const v=getVisits(k);return atlas[k].a.reduce((s,r)=>s+(own(v,r[0])?1:0),0)}
function switchEdition(id,edition,persist=false){
 if(!own(localGuides,id))return;
 atlas[id]=edition==='classic'?classicMaps[id]:localGuides[id];
 if(persist)state.editions[id]=edition;
}
function editionName(c){return c.guide?'Local guide':'Classic map'}
function topic(z,c=city){return c.guide?profileKeys[z.kind]||'':z.tags}
function headingFor(k,c=city){return k==='g'&&!c.guide?'Outdoors':themesIndex[k]?.[0]||'Other'}
const weightedTopics=(rows,fn)=>Object.keys(themesIndex).map(k=>[k,rows.reduce((sum,z)=>sum+(fn(z).includes(k)?1:0),0)]).filter(t=>t[1]).sort((a,b)=>b[1]-a[1]);
function audience(list){
 const all=list.filter(z=>Number.isFinite(z.visitor)).sort((a,b)=>a.visitor-b.visitor);
 for(let i=0;i<all.length;){
   let j=i+1;while(j<all.length&&all[j].visitor===all[i].visitor)j++;
   for(let p=i;p<j;p++)all[p].rank=(i+j)/(2*all.length);
   i=j;
 }
 return all.length;
}
function tripMetrics(id,c,list,visits){
 const seen=list.filter(z=>own(visits,z.name)),n=seen.length;
 const notes=seen.filter(a=>visits[a.name].why),countBy=weightedTopics(notes,a=>visits[a.name].why);
 const tag=z=>topic(z,c), described=seen.filter(tag),allKnown=list.filter(tag),themes=weightedTopics(described,tag);
 const base=weightedTopics(allKnown,tag),byKey=new Map(themes);
 const mix=base.map(([k,num])=>{
  const got=byKey.get(k)||0,u=got/(described.length||1),b=num/allKnown.length;
  return {k,got,num,u,b,gap:u-b,label:headingFor(k,c),color:themesIndex[k][2]};
 }).sort((a,b)=>b.gap-a.gap||b.got-a.got||b.num-a.num);
 const rich=described.length>=3&&allKnown.length>=6;
 const top=rich?mix.find(x=>x.got>=2&&x.gap>=.1):null;
 const low=rich?mix.filter(x=>x.k!=='o'&&x.gap<-.03).reverse():[];
 const regions=c.g.map((name,g)=>({name,g,seen:seen.filter(a=>a.g===g).length,total:list.filter(a=>a.g===g).length})).filter(r=>r.total).sort((a,b)=>b.seen-a.seen||a.g-b.g);
 const touched=regions.filter(r=>r.seen).length, noun=id==='nyc'?'borough':'region';
 const rated=c.guide?audience(list):0;
 const knownVisitors=seen.filter(a=>Number.isFinite(a.rank)),vN=knownVisitors.length;
 const visitor=vN>=3?Math.round(100*knownVisitors.reduce((s,z)=>s+z.rank,0)/vN):null;
 const busy=knownVisitors.filter(z=>z.rank>=.8).length;
 const total=list.length, coverage=total?n/total:0;
 // Diminishing returns let small discoveries count while keeping 100 for a complete map.
 const points=[Math.floor(65*Math.sqrt(coverage)),Math.floor(25*touched/(regions.length||1)),Math.floor(10*Math.min(1,n/(Math.min(total,10)||1)))];
 const score=points.reduce((a,b)=>a+b,0);
 let style='The Explorer',explain=n?'Stamp '+(3-n)+' more '+(n===2?'place':'places')+' to reveal your explorer style.':'Stamp three places on the map to reveal your explorer style.',basis='First steps';
 let lead=countBy[0],topicLead=themes[0];
 if(n>=3){
   if(n===total){style='Basically the Mayor';explain='Every place on this map has your stamp. Which city is next?';basis='Coverage'}
   else if(lead&&lead[1]>=2&&lead[1]>(countBy[1]?.[1]||0)){
    style=personalTypes[lead[0]];explain='You chose '+cats[lead[0]].toLowerCase()+' for '+lead[1]+' of the '+notes.length+' places where you gave a reason.';basis='Your reasons';
   }else if(coverage>=.65){style='The Completionist';explain='You’ve collected '+n+' of '+total+' stamps in '+c.n+'. Only '+(total-n)+' to go.';basis='Coverage'}
   else if(visitor!==null&&visitor>=85&&busy/vN>=.7&&(!top||top.gap<.45)){
    style='The Postcard Collector';explain=busy+' of your '+vN+' rated areas rank in the city’s top fifth for visitor appeal.';basis='Visitor mix';
   }else if(top){
    style=themesIndex[top.k][1];
    explain=top.label+' stands out in '+top.got+' of your '+described.length+' classified areas ('+pct(top.got,described.length)+'), compared with '+pct(top.num,allKnown.length)+' on this map.';
    basis='Area mix';
   }else if(!c.guide&&topicLead&&topicLead[1]>=2&&topicLead[1]>(themes[1]?.[1]||0)){
    style=personalTypes[topicLead[0]];explain=topicLead[1]+' of your '+described.length+' tagged areas are known for '+cats[topicLead[0]].toLowerCase()+'.';basis='Area themes';
   }else if(rich&&c.guide){style='The All-Rounder';explain='Your '+described.length+' classified places cover a mix of area types. No one theme dominates.';basis='Area mix'}
   else if(touched>=3){style='The City Roamer';explain='Your '+n+' stamps span '+touched+' '+noun+'s. '+regions[0].name+' leads with '+regions[0].seen+'.';basis='Geography'}
   else if(regions[0].seen/n>=.65){style='The Neighborhood Regular';explain=regions[0].name+' accounts for '+regions[0].seen+' of your '+n+' stamps.';basis='Geography'}
   else{style='The All-Rounder';explain='Your stamps cover '+touched+' '+noun+'s. There is room for a little of everything.';basis='Geography'}
 }
 return {id,c,n,seen,total,notes,countBy,described,allKnown,themes,mix,top,low,rich,regions,touched,noun,visitor,busy,vN,rated,score,points,style,explain,basis}
}
function analyze(){
 const a=tripMetrics(key,city,areas,getVisits());
 const cities=activeCities(),all=cities.reduce((s,k)=>s+counted(k),0),countries=new Set(cities.map(k=>atlas[k].c));
 const badges=[['stamp','First stamp','Stamp one place',all>=1],['compass','Getting around','5 stamps in one city',cities.some(k=>counted(k)>=5)],['map','Branching out','3 regions in one city',cities.some(k=>[atlas[k],classicMaps[k],localGuides[k]].filter(Boolean).some(c=>new Set(c.a.filter(row=>own(getVisits(k),row[0])).map(row=>row[1])).size>=3))],['book','Storyteller','Add 3 different reasons',new Set(cities.flatMap(k=>Object.values(getVisits(k)).flatMap(z=>[...z.why]))).size>=3],['plane','City hopper','Stamp 2 cities',cities.length>=2],['globe','Globetrotter','Stamp 3 countries',countries.size>=3]];
 return Object.assign(a,{cities,all,countries,badges});
}
function entryDistance(a,b,c=city){return dist(...unproject(c,a.x,a.y),...unproject(c,b.x,b.y))}
function suggest(a){
 const pool=areas.filter(z=>!visited(z));
 const preferred=a.countBy[0]?.[0]||a.top?.k||a.themes[0]?.[0];
 const known=new Set(a.described.flatMap(z=>[...topic(z)]));
 const ratios=city.g.map((_,i)=>{const r=a.regions.find(r=>r.g===i);return r?r.seen/r.total:0});
 const priority=new Map(a.low.map((t,i)=>[t.k,Math.max(1,6-i)]));
 const center={x:500,y:500};
 return pool.map(z=>{
  const tag=topic(z),more=[...tag].find(k=>priority.has(k)),fresh=[...tag].find(k=>!known.has(k));
  const nearest=a.n?a.seen.reduce((near,q)=>Math.min(near,entryDistance(z,q)),Infinity):entryDistance(z,center);
  const category=more||fresh||tag[0]||'';
  const priorityPoints=(priority.get(more)||0)+(fresh?1.8:0)+(tag&&preferred&&!tag.includes(preferred)?1:0);
  const strength=z.counts?Math.log10(z.counts.slice(0,6).reduce((s,b)=>s+b,0)+1):0;
  const score=(a.n?priorityPoints+(ratios[z.g]===0?2.7:0)-ratios[z.g]*2:0)+(tag?1:0)+strength*.45-Math.log(1+nearest)*1.3;
  const area=city.g[z.g]==='The Bronx'?'the Bronx':city.g[z.g];
  const ideas={f:'Try a new spot for food or coffee.',s:'Explore the local shops.',g:'Take a break outdoors.',p:'See more of daily life in '+area+'.',c:'Explore the local arts and culture.',w:'Head for the waterfront.',n:'See where the city goes out at night.'};
  let comment=a.n&&ideas[more||fresh]?ideas[more||fresh]:!a.n?'Start in '+area+'.':!ratios[z.g]? 'Explore a new part of '+area+'.':'A new place to explore in '+area+'.';
  const j=profileKeys.indexOf(category),num=z.counts?.[j];
  if(city.guide&&j>=0&&j<6&&num>=3)comment+=' About '+num+' '+themesIndex[category][3]+' mapped here.';
  else if(tag&&!more&&!fresh&&ideas[category])comment+=' '+ideas[category];
  return {z,score,comment,category}
 }).sort((a,b)=>b.score-a.score||a.z.i-b.z.i);
}
function dayPlan(pool,seed=0){
 if(!pool.length)return [];
 // Prefer a morning-friendly activity if the map has enough information.
 const fresh=pool.length===areas.length;
 const morning=p=>p.score+(['n','o'].includes(p.category)?-4:fresh&&['g','c','w'].includes(p.category)?1.35:0);
 const ordered=[...pool].sort((a,b)=>morning(b)-morning(a));
 const start=ordered[seed%ordered.length],plan=[start],used=new Set([start.category]);
 // Favor a lunch stop and a different afternoon activity within the same cluster.
 const limit=city.mode?12:Math.max(5,Math.min(14,city.o[2]*111*.22));
 while(plan.length<3){
   const last=plan[plan.length-1].z,lunch=plan.length===1;
   const options=pool.filter(p=>!plan.includes(p)).map(p=>{
     const km=entryDistance(last,p.z),food=p.z.counts?.[1]||0,tags=topic(p.z);
     const meal=(tags.includes('f')?2:0)+(food>=4?Math.min(4,Math.log10(1+food)*1.8):0);
     const breakTime=/[gcw]/.test(tags)?3.5:tags.includes('s')?1.8:0;
     const variety=p.category&&!used.has(p.category)?2.8:0;
     const crossRegion=last.g===p.z.g?0:plan.some(q=>q.z.g===p.z.g)?3.2:1.3;
     const value=p.score*.28+variety+(lunch?meal:breakTime)-km*1.15-Math.max(0,km-3)*1.3-crossRegion;
     return {p,km,value}
   }).filter(o=>o.km<=limit).sort((a,b)=>b.value-a.value);
   if(!options.length)break;
   const pick=options[0].p;used.add(pick.category);plan.push(pick)
 }
 return plan.map((p,i)=>{
   if(i===1){
     const food=p.z.counts?.[1]||0;
     if(food>=4)return {...p,period:'Lunch',comment:'Look for lunch here. About '+food+' places to eat are mapped in this area.'};
     if(topic(p.z).includes('f'))return {...p,period:'Lunch',comment:'Explore a neighborhood known for food and coffee.'};
   }
   const area=city.g[p.z.g]==='The Bronx'?'the Bronx':city.g[p.z.g];
   const ideas={g:'Take a break outdoors.',c:'Explore the local arts and culture.',f:'Stop for coffee or a bite to eat.',w:'Take a walk by the water.',s:'Browse the local shops.',p:'Get a feel for everyday life here.'};
   let comment=p.comment;
   if(i||!ideas[p.category]){
     const intro=i===2?'Finish in ':i===1?'Continue in ':'Begin in ';
     comment=ideas[p.category]||intro+area+'.';
     const j=profileKeys.indexOf(p.category),n=j>=0&&j<6?p.z.counts?.[j]:null;
     if(n>=3&&!['n','o'].includes(p.category))comment+=' About '+n+' '+themesIndex[p.category][3]+' mapped here.';
     if(p.category==='n'&&i===2)comment+=' This area is known for nightlife.';
   }
   return {...p,period:['Morning','Midday','Afternoon'][i],comment}
 })
}
