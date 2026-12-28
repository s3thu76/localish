// A snapshot contains only an edition and a compact set of built-in area indices.
// This version freezes the row order. Do not reuse v2 for a reordered catalog.
const defaultAddress='https://s3thu76.github.io/roamstamps/';
const siteBase=()=>BASE||defaultAddress;
function cityAddress(id=key,c=city){
 if(!built.includes(id))return siteBase();
 return siteBase()+'?city='+encodeURIComponent(id)+(classicMaps[id]?'&edition='+(c.guide?'guide':'classic'):'')
}
function mapAddress(id=key,c=city,v=getVisits(id)){
 if(!built.includes(id))return '';
 const bytes=new Uint8Array(Math.ceil(c.a.length/8));
 c.a.forEach(([n],i)=>{if(own(v,n))bytes[i>>3]|=1<<(i&7)});
 if(!bytes.some(Boolean))return '';
 return cityAddress(id,c)+'#map=v2.'+btoa(String.fromCharCode(...bytes)).replaceAll('+','-').replaceAll('/','_').replace(/=+$/,'')
}
function parseMap(url){
 try{
  if(typeof url!=='string'||url.length>4000)return null;
  const u=new URL(url.trim()),id=u.searchParams.get('city'),edition=u.searchParams.get('edition');
  if(!built.includes(id)||!['https:','http:','file:'].includes(u.protocol))return null;
  if(classicMaps[id]&&!['classic','guide'].includes(edition))return null;
  const c=edition==='classic'?classicMaps[id]:edition==='guide'?localGuides[id]:atlas[id];
  const m=/^#map=v2\.([A-Za-z0-9_-]+)$/.exec(u.hash);if(!m||!c)return null;
  const s=atob(m[1].replaceAll('-','+').replaceAll('_','/'));
  if(s.length!==Math.ceil(c.a.length/8))return null;
  const group=new Set();
  for(let i=0;i<s.length*8;i++)if(s.charCodeAt(i>>3)&(1<<(i&7))){
    if(i>=c.a.length)return null;group.add(i)
  }
  if(!group.size)return null;
  return {id,c,group}
 }catch{return null}
}
function openFriendForm(){
 dialog('Compare with a friend',`<div class="stack"><p>Ask a friend to choose Share card, then Share my map. Paste their Roamstamps map link here.</p>
 <input id="otherMap" type="url" maxlength="4000" aria-label="Friend’s map link" autocomplete="off" spellcheck="false" placeholder="Paste map link">
 <button class="primary" id="compareNow">Compare maps</button><small id="otherError" role="status">Only stamped areas are compared. Your passport stays separate.</small>
 ${friendMap?'<button class="secondary" data-task="friends">View open comparison</button>':''}</div>`);
 $('#compareNow').onclick=()=>{
   const snapshot=parseMap($('#otherMap').value);
   if(!snapshot){$('#otherError').textContent='That link has no readable Roamstamps snapshot. Ask for a personal map link instead of a city link.';return}
   friendMap=snapshot;counts();friendPanel()
 };
 $('#otherMap').onkeydown=e=>{if(e.key==='Enter')$('#compareNow').click()};bindTasks()
}
function forgetFriend(){
 friendMap=null;
 try{if(location.hash.startsWith('#map='))history.replaceState(null,'',location.pathname+location.search)}catch{}
 closeDialog();if(page!=='map')renderPaper();else{renderRail(true);paint()}
}
function friendPanel(active=0){
 if(!friendMap){openFriendForm();return}
 const {id,c,group}=friendMap;
 const list=areaList(c),mine=getVisits(id);
 const shared=Object.fromEntries(list.filter(z=>group.has(z.i)).map(z=>[z.name,{why:''}]));
 const peer=tripMetrics(id,c,list,shared),local=tripMetrics(id,c,list,mine);
 const groups=[[],[],[],[]],colors=['#f1eedb','#097460','#df442b','#365cb3'],names=['All marked','In common','Only them','Only you'];
 list.forEach(z=>{
  z.status=group.has(z.i)?(own(mine,z.name)?1:2):(own(mine,z.name)?3:0);
  if(z.status){groups[z.status].push(z);groups[0].push(z)}
 });
 const common=groups[1].length, union=groups[0].length;
 const rows=groups[active];
 const different=atlas[id]!==c;
 const x=Math.min(...list.map(z=>z.bb[0]))-24,y=Math.min(...list.map(z=>z.bb[1]))-24;
 const width=Math.max(...list.map(z=>z.bb[2]))-x+24,height=Math.max(...list.map(z=>z.bb[3]))-y+24;
 const dots=rows.length>64?'':rows.map(z=>`<circle cx="${z.x}" cy="${z.y}" r="${rows.length<15?13:8}" fill="${colors[z.status]}" stroke="#fffdf6" stroke-width="4" data-farea="${z.i}"><title>${esc(z.name)}</title></circle>`).join('');
 const map=`<svg viewBox="${x} ${y} ${width} ${height}" role="img" aria-label="${esc(c.n)} map, ${esc(names[active])}" class="sharedSVG">${list.map(z=>`<path data-farea="${z.i}" d="${z.path}" fill="${colors[active&&active!==z.status?0:z.status]}" stroke="${z.status?'#fffdf6':'#99adb4'}" stroke-width="1.8" fill-rule="evenodd"><title>${esc(z.name)}</title></path>`).join('')}${dots}</svg>`;
 dialog(c.n+' together',`<div class="stack">
 <div class="friendTitle"><div><div class="eyebrow">Friend’s snapshot</div><h3>${esc(peer.n>=3?peer.style:peer.n+(peer.n===1?' place stamped':' places stamped'))}</h3></div><div><strong>${pct(peer.n,list.length)}</strong><small>${peer.n} of ${list.length}</small></div></div>
 <div class="peerMap">${map}</div>
 <div><b>${local.n?common+' in common · '+pct(common,union)+' overlap':'Start your own map'}</b><p class="small">${local.n?'You’ve marked '+local.n+' of the '+union+' places on your combined maps.':'Tap a place to find it. Choose “Stamp it” if you’ve been there.'}${different?' Matching names on your friend’s map edition.':''}</p></div>
 <div class="peerFilters">${names.map((n,i)=>`<button data-compare="${i}" aria-pressed="${i===active}"><i style="background:${colors[i]}"></i>${n} · ${groups[i].length}</button>`).join('')}</div>
 <div class="peerList">${rows.map(z=>`<button class="wideitem" data-farea="${z.i}"><i style="background:${colors[z.status]}"></i>${esc(z.name)}${icon('chevron')}</button>`).join('')||'<p class="meta">No places in this group yet.</p>'}</div>
 <button class="primary" id="myMap">${local.n?'Go to my map':'Start my map'}</button>
 <small>This snapshot includes marked areas only. Open the comparison again from Passport. This tab keeps your friend’s map separate.</small>
 <button class="textlink" id="release">Close comparison</button></div>`);
 $$('[data-compare]').forEach(b=>b.onclick=()=>friendPanel(+b.dataset.compare));
 const focus=i=>{
   if(classicMaps[id])switchEdition(id,c.guide?'guide':'classic');
   pick(id,false);if(i!==null)jumpToPlace(areas[i]);
 };
 $('#myMap').onclick=()=>focus(null);$('#release').onclick=forgetFriend;
 $$('[data-farea]').forEach(b=>b.onclick=()=>focus(+b.dataset.farea));
}
function restoreFriend(){
 if(!location.hash.startsWith('#map=')){if(friendMap)forgetFriend();return}
 friendMap=parseMap(location.href);
 if(friendMap){counts();friendPanel()}else notice('This map link is incomplete or outdated. Your stamps are unchanged.',5600)
}
function copyURL(url,btn,note,input){
 input.hidden=false;input.value=url;input.focus();input.select();
 const fallback=()=>{note.textContent='Select and copy the link above.'};
 if(!navigator.clipboard?.writeText){fallback();return}
 navigator.clipboard.writeText(url).then(()=>{btn.textContent='Copied';note.textContent='Link copied.'}).catch(fallback)
}
function linkDialog(personal=false){
 const url=personal?mapAddress():cityAddress(),can=!!mapAddress();
 dialog(personal?'Share my map':'Invite a friend',`<div class="stack">
 ${personal?`<div class="meta">Anyone with this link can see the ${mapCount(key)} stamped places on your ${esc(city.n)} map and compare them with their own. The link excludes visit reasons, dates, saved pins and GPS coordinates.</div><p class="small">This is a snapshot. Future edits stay on your device. A link that has already been shared cannot be revoked.</p>`:`<p>${city.mode?'Send a link to Roamstamps. Custom pin maps stay on this device.':'Share a link to '+esc(city.n)+' without sharing your visits.'}</p>`}
 <button class="primary" id="copyURL">${icon('copy')}${personal?'Copy personal map link':city.mode?'Copy app link':'Copy city link'}</button>
 <input type="text" readonly id="publicURL" aria-label="Link to share" hidden><small id="copyStatus" role="status"></small>
 ${personal?'<button class="secondary" id="safeURL">Share without my stamps</button>':can?'<button class="secondary" id="makeURL">Share my map</button>':''}
 <button class="textlink" data-task="connect">Compare a friend’s link</button></div>`);
 $('#copyURL').onclick=()=>copyURL(url,$('#copyURL'),$('#copyStatus'),$('#publicURL'));
 if($('#makeURL'))$('#makeURL').onclick=()=>linkDialog(true);
 if($('#safeURL'))$('#safeURL').onclick=()=>linkDialog();
 bindTasks()
}
