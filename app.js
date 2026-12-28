'use strict';
const $=s=>document.querySelector(s), $$=s=>Array.from(document.querySelectorAll(s));
const esc=x=>String(x??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const norm=x=>String(x??'').toLowerCase().normalize('NFKD').replace(/[\u0300-\u036f]/g,'').replace(/[^\p{L}\p{N}]/gu,'');
const clamp=(a,b,c)=>Math.min(c,Math.max(a,b));
const paths={
 layers:'M2 7l10-5 10 5-10 5z M2 12l10 5 10-5 M2 17l10 5 10-5',
 o:'M4 21V3h11v18m0-12h5v12M2 21h20M8 7h3M8 11h3M8 15h3',
 map:'M3 6l6-3 6 3 6-3v15l-6 3-6-3-6 3z M9 3v15m6-12v15',
 book:'M6 2.7h11a3 3 0 0 1 3 3v12.6a3 3 0 0 1-3 3H6a2 2 0 0 1-2-2V4.7a2 2 0 0 1 2-2zM9 17.4h6M8 10a4 4 0 1 0 8 0 4 4 0 0 0-8 0m0 0h8M12 6q-3 4 0 8 3-4 0-8',
 chart:'M4 19V9h3v10zM11 19V4h3v15zM18 19v-7h3v7z',
 share:'M12 15V2.8m-4.7 4.7L12 2.8l4.7 4.7 M5 11H3.5v7q0 2.7 2.8 2.7h11.4q2.8 0 2.8-2.7v-7H19',
 more:'M5 12h.01M12 12h.01M19 12h.01',
 locate:'M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0M12 1v4m0 14v4M1 12h4m14 0h4M9.4 12a2.6 2.6 0 1 1 5.2 0 2.6 2.6 0 1 1-5.2 0',
 plus:'M5 12h14M12 5v14',minus:'M5 12h14',fit:'M9 4H4v5M15 4h5v5M4 15v5h5m6 0h5v-5',close:'M5 5l14 14M5 19L19 5',
 chevron:'M6 9l6 6 6-6',check:'M4.5 12.5l5 5L20 6.5',search:'M17.5 10.5a7 7 0 1 1-14 0 7 7 0 1 1 14 0m-2 5 5.5 5.5',
 sliders:'M3 7h2m6 0h10M3 17h10m6 0h2 M5 7a3 3 0 1 1 6 0 3 3 0 0 1-6 0m8 10a3 3 0 1 1 6 0 3 3 0 0 1-6 0',
 stamp:'M4 17v-2a3 3 0 0 1 3-3h2c1-3-1-4-1-6a4 4 0 0 1 8 0c0 2-2 3-1 6h2a3 3 0 0 1 3 3v2zM4 21h16M9 12h6',
 s:'M5 7.5h14l1.4 13.3H3.6zM9 10V6a3 3 0 0 1 6 0v4',
 f:'M3 8h14v7a5 5 0 0 1-5 5H8a5 5 0 0 1-5-5zM17 9h1a3.5 3.5 0 0 1 0 7h-1M7 5V3m6 2V3',
 g:'M7 12a4 4 0 0 1-1-3 6 6 0 0 1 12 0 5 5 0 0 1-1 3 3.5 3.5 0 1 1-3 6h-4a3.5 3.5 0 1 1-3-6z M12 11v10m-3 0h6m-3-6 3-3',
 c:'M2 8l10-5 10 5H2zM3 21h18M5 18h14M6 11v7m4-7v7m4-7v7m4-7v7',
 w:'M12 3v12m-7-3 5-7v7H5zM14 5v7h5zM3 15h18l-3 4H6zM2 21q3-2 5-1t5 0 5 0 5 0',
 n:'M10 17.5V5l10-2v12m-10-6 10-2M10 17.5a3.5 2.6 0 1 1-7 0 3.5 2.6 0 1 1 7 0M20 15.5a3.5 2.6 0 1 1-7 0 3.5 2.6 0 1 1 7 0',
 p:'M3 20h18M5 20V9l7-6 7 6v11M9 20v-7h6v7',
 x:'M19 10a7 7 0 1 0-14 0c0 4 7 11 7 11s7-7 7-11M9.5 10a2.5 2.5 0 1 1 5 0 2.5 2.5 0 1 1-5 0',
 plane:'M22 2l-8 20-4-8-8-4zM10 14 22 2',
 globe:'M2 12a10 10 0 1 1 20 0 10 10 0 1 1-20 0m0 0h20M12 2c-6 6-6 14 0 20 6-6 6-14 0-20',
 compass:'M2 12a10 10 0 1 1 20 0 10 10 0 1 1-20 0m14.5-4.5-2 7-7 2 2-7z',
 dl:'M12 3v12m-5-5 5 5 5-5M4 16v4h16v-4',copy:'M9 8h11v13H9z M15 5V3H4v13h2',
 help:'M2 12a10 10 0 1 1 20 0 10 10 0 1 1-20 0M9 9a3 3 0 1 1 5 2.3Q12 13 12 14.4m0 2.7v.1',
 star:'M12 2l3 6 6.5 1-4.8 4.9 1.2 6.8L12 17.5l-5.9 3.2 1.2-6.8L2.5 9 9 8z',
 reset:'M3 3v6h6M4 9a8.5 8.5 0 1 1 0 7',
 lock:'M5 10h14v11H5zM8 10V7a4 4 0 0 1 8 0v3m-4 4v3'
};
const icon=(name,cl='')=>`<svg class="ico ${cl}" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="${name==='more'?4:1.9}" stroke-linecap="round" stroke-linejoin="round"><path d="${paths[name]||paths.x}"/></svg>`;
$$('[data-i]').forEach(i=>i.outerHTML=icon(i.dataset.i));
let uid=0;
function seal(code){
 const id='seal'+uid++;
 return `<svg class="stampArt" viewBox="0 0 110 110" aria-hidden="true"><defs><path id="${id}" d="M10 57a45 45 0 1 1 90 0"/></defs><g fill="none" stroke="currentColor"><circle cx="55" cy="55" r="52" stroke-width="3.2"/><circle cx="55" cy="55" r="47.5" stroke-width="2" stroke-dasharray="1.8 2.7"/><path d="M22 53a33 33 0 1 1 66 0M30 76q25 25 50 0M22 54h66"/></g><g fill="currentColor" text-anchor="middle" font-family="DM,sans-serif" font-weight="900"><text font-size="11.5" letter-spacing="2.3"><textPath href="#${id}" startOffset="50%">PASSPORT</textPath></text><text x="55" y="73" font-size="23" letter-spacing=".3">${esc(code)}</text><path d="M52 32q3-12 6 0l.6 4 19 9v3l-19-4-.8 5 5 2v2l-8-1-8 1v-2l5-2-.8-5-19 4v-3l19-9z"/><path d="M53 92l2-4 2 4 4 .5-3 3 1 4-4-2-4 2 1-4-3-3zM13 62l2-4 2 4 4 .5-3 3 1 4-4-2-4 2 1-4-3-3zM93 62l2-4 2 4 4 .5-3 3 1 4-4-2-4 2 1-4-3-3z"/></g></svg>`;
}
function award(symbol,earned,ix){
 return `<svg class="award ${earned?'':'lock'}" style="${earned?'color:'+['#ce482d','#13715f','#365a91','#b5691b','#815493','#2c6681'][ix]:''}" viewBox="0 0 100 100" aria-hidden="true"><g fill="none" stroke="currentColor"><circle cx="50" cy="50" r="45" stroke-width="6" stroke-dasharray="5 2"/><circle cx="50" cy="50" r="39.5" stroke-width="1.5"/><circle cx="50" cy="50" r="34" stroke-width="1.5" stroke-dasharray="1 3"/><path transform="translate(24 24) scale(2.15)" d="${paths[earned?symbol:'lock']}" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round"/></g></svg>`;
}
const airplane=`<svg viewBox="0 0 244 154" class="sketch"><path d="M-11 134C66 78 85 155 115 115C141 81 72 82 91 112C109 140 168 106 183 58" fill="none" stroke="#3b6779" stroke-width="2.2" stroke-dasharray="6 6" stroke-linecap="round"/><g transform="translate(198 39) rotate(38)" fill="#fcf8e9" stroke="#203d53" stroke-width="2.25" stroke-linecap="round" stroke-linejoin="round"><path d="M-5 12l-1-10-27 8-1-6L-6-12C-6-46 6-46 6-12L34 4l-1 6L6 2 5 12l-1 9 9 7v4L0 30l-13 2v-4l9-7z"/><path d="M-27 0v8l-6 2-1-6zM27 0v8l6 2 1-6zM-5 21q5 2 10 0l-1 8h-8z" fill="#f35637" stroke="none"/><path d="M-3-18q3-2 6 0M0 4v16"/></g></svg>`;
const compass=`<svg viewBox="0 0 90 105" class="compass" fill="#214058" aria-hidden="true"><text x="45" y="13" text-anchor="middle" style="font:800 14px DM">N</text><g transform="translate(45 60)" stroke="#23455a" fill="none"><circle r="30"/><circle r="27" stroke-width="3" stroke-dasharray="1 6.05"/><path d="M-16-16L16 16M-16 16L16-16"/><path fill="#fffced" d="M0-40 6-6 38 0 6 6 0 38-6 6-38 0-6-6z"/><path d="M0-40 6-6 0 0z" fill="#ea4e32"/><path d="M0 38-6 6 0 0-38 0-6-6 0 0 38 0 6 6 0 0z" fill="#24455b"/><circle r="3.5" fill="#fffced"/></g></svg>`;
const steam=`<g stroke="#223e53" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"><path d="M19 68h72L75 86H35z" fill="#ee5737"/><path d="M53 64H17Q46 36 53 6z" fill="#fffdf6"/><path d="M59 15v49h32z" fill="#ffbd4b"/><path d="M54 7v60M59 37l25 16M46 31H39" fill="none"/><path d="M10 87q7-6 14 0t14 0 14 0 14 0 14 0 14 0m-67 8q7-5 14 0m18 0q7-5 14 0" fill="none" stroke="#398499" stroke-width="3"/></g>`;
const liberty=`<g fill="#62c2a2" stroke="#183c4e" stroke-width="2.3" stroke-linejoin="round" stroke-linecap="round"><path fill="#ffeab6" d="M27 95v-6h5V75h37v14h5v6Z"/><path fill="#e1a753" d="M30 76h42v6H30zm1 13h38"/><path d="m35 75 5-24-15-32 7-4 15 24 10 1 11 11-2 10-2 14z"/><path d="m42 48 10-8 8 6-18 27 5-18-7 7m12 12 5-13m-1-4 7 16M32 27l-5 2M40 43l-6 3" fill="none"/><path d="m64 50 11-5 4 14-11 5z" fill="#f8df9d"/><path d="M43 39v-9l-9-6 10 1-6-10 10 7 2-14 4 14 10-10-5 13 13-2-12 8v9z"/><path d="M45 30q6-4 13 0v5q-6 10-13 0z" fill="#a3ddbb"/><path d="M24 22l-4-9h15l-3 9z" fill="#f7c355"/><path d="M22 12q-1-6 7-11-1 4 3 6l-1 5z" fill="#fb6442"/><path d="M18 96h64m-64-5h6m57 0h5" fill="none"/></g>`;
const bridge=`<g stroke="#213f4e" stroke-width="2.3" stroke-linejoin="round" fill="none"><path d="M3 67h94M3 73h94M7 78q7-4 14 0t14 0 14 0 14 0 14 0 14 0"/><path d="M5 56Q17 52 24 26Q51 91 78 26Q82 47 97 56M10 54v13m7-22v22m18-20v19m8-12v12m9-9v9m9-12v12m7-19v19m19-20v21m6-12v12"/><path d="M20 68V23h12v45h-4V46q-2-8-4 0v22zm52 0V23h12v45h-4V46q-2-8-4 0v22z" fill="#ff9a53"/><path d="M20 33h12m40 0h12M17 23h18m34 0h18"/></g>`;
const globeArt=`<g stroke="#273e55" stroke-width="2.25" fill="none" stroke-linecap="round"><path d="M49 72l-10 9h23L52 72z" fill="#9cc8ba"/><circle cx="50" cy="44" r="28" fill="#fffae5"/><ellipse cx="50" cy="44" rx="15" ry="28"/><ellipse transform="rotate(-24 50 44)" cx="50" cy="44" rx="42" ry="10"/><path d="M22 44h56M50 16v56M26 30q24 10 48 0M26 58q24-10 48 0"/><path fill="#5ebc96" d="M23 40l10-7 6-12 10-2-1 12-6 3v7l-8 5-4-8zm30 5 11-12 7 4 5-3 1 9-8 8-5-2-6 14-4-2z"/></g>`;
const empire=`<g stroke="#1b3c4d" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"><path d="M30 90V58h5V38h7V23h5V12h6v11h5v15h7v20h5v32Z" fill="#ffdfa0"/><path d="M50 12V1M50 31v54M43 43v42M57 43v42M36 66v19M64 66v19M23 91h54"/><path d="M36 40h28M42 25h16" stroke="#f56943"/></g>`;
const palette=['#ffd16d','#74cfb8','#ffab82','#a6c5f4','#bcaee9','#ecaccc'];
const colors=['#bc7524','#258771','#d45e3a','#497db0','#8266ba','#b44279'];
const cats={s:'Shopping',f:'Food & coffee',g:'Outdoors',c:'Culture',w:'Waterfront',n:'Nightlife',p:'Everyday life',x:'Other'};
const codes={nyc:'NYC',sg:'SIN',chennai:'MAA',mumbai:'BOM',tokyo:'TYO',london:'LON',paris:'PAR','san-francisco':'SFO','los-angeles':'LAX',washington:'DC',bangalore:'BLR',delhi:'DEL',dubai:'DXB',chicago:'CHI',boston:'BOS',toronto:'YYZ',rome:'ROM'};
function abbr(id,c){return codes[id]||({'Dubai':'DXB','Mexico City':'MEX','Hong Kong':'HKG','Bangkok':'BKK','São Paulo':'SAO','Rome':'ROM','Delhi':'DEL'}[c.n])||norm(c.n).replace(/[^a-z]/g,'').slice(0,3).toUpperCase()||c.c;}
const alphabet='ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789_-';
const decode=p=>p.split('.').map(str=>{let values=[],n=0,shift=0;for(let c of str){let v=alphabet.indexOf(c);if(v<0)continue;n|=(v&31)<<shift;shift+=5;if(v<32){let t=(n&1)?-(n>>1)-1:n>>1;values.push((values[values.length-2]||0)+t);shift=0;n=0}}let pts=[];for(let i=0;i<values.length;i+=2)pts.push([values[i]/10,values[i+1]/10]);return pts});
function hit(x,y,ring){let odd=false;for(let i=0,j=ring.length-1;i<ring.length;j=i++){const [a,b]=ring[i],[c,d]=ring[j];if((b>y)!=(d>y)&&x<(c-a)*(y-b)/(d-b)+a)odd=!odd}return odd}
function center(poly){
 let ring=poly[0],xs=ring.map(p=>p[0]),ys=ring.map(p=>p[1]),l=Math.min(...xs),r=Math.max(...xs),t=Math.min(...ys),b=Math.max(...ys),cx=(l+r)/2,cy=(t+b)/2;
 let w=0,x=cx,y=cy;
 for(let f of [.5,.38,.62,.25,.75,.16,.84]){
 let Y=t+(b-t)*f,xx=[];
 for(let j=0,i=ring.length-1;j<ring.length;i=j++){const [a,b]=ring[i],[c,d]=ring[j];if((b>Y)!=(d>Y))xx.push(a+(Y-b)*(c-a)/(d-b))}
 xx.sort((a,b)=>a-b);
 for(let z=0;z+1<xx.length;z+=2){
 let score=(xx[z+1]-xx[z])*(1-Math.abs(f-.5)*1.3);
 if(score>w){w=score;x=(xx[z]+xx[z+1])/2;y=Y}}
 }
 return {x,y,w:Math.max(w*.6,Math.sqrt((r-l)*(b-t))*.8),h:b-t,bb:[l,t,r,b]}
}
function svgpath(poly){return poly.map(r=>'M'+r.map(p=>p.join(',')).join('L')+'Z').join('')}
function project(c,x,y){let [X,Y,m,q]=c.o;return [500+(x-X)*1000*q/m,500-(y-Y)*1000/m]}
function unproject(c,x,y){let [X,Y,m,q]=c.o;return [X+(x-500)*m/1000/q,Y-(y-500)*m/1000]}
function dist(x1,y1,x2,y2){return Math.hypot((x1-x2)*Math.cos((y1+y2)*Math.PI/360),y1-y2)*111.19}
function areaList(c){
 return c.a.map(([name,g,data,tags='',alias='',kind=-1,visitor=null,counts=null,label=null],i)=>{
 let poly=Array.isArray(data)?null:decode(data);
 let pos=poly?center(poly):{x:data[0],y:data[1],w:16,h:16,bb:[data[0]-3,data[1]-3,data[0]+3,data[1]+3]};
 return {i,name,g,poly,path:poly?svgpath(poly):'',tags,alias,key:norm(name+' '+alias),kind,visitor,counts,...pos,...(label?{x:label[0],y:label[1]}:{})}
 })
}
let country;try{country=new Intl.DisplayNames(['en'],{type:'region'})}catch{}
function nation(c){try{return country?.of(c)||c}catch{return c}}
function where(c){return [c.st,c.c==='SG'?'Singapore':nation(c.c)].filter(Boolean).join(', ')}


const BASE=['https:','http:'].includes(location.protocol) ? new URL('./',location.href).href : 'https://s3thu76.github.io/roamstamps/';
const PUBLIC_LABEL=BASE ? new URL(BASE).host + new URL(BASE).pathname.replace(/\/$/,'') : 'Roamstamps';
const STORAGE='roamstamps.passport.v1',built=Object.keys(atlas), mobile=()=>matchMedia('(max-width:820px)').matches;
let key='nyc',city,areas=[],page='map',focused=null,region=-1,filter='all',state={last:'nyc',cities:{},maps:{}},localOK=true,timer=null,loadEpoch=0;
const own=(o,k)=>Object.prototype.hasOwnProperty.call(o,k);
try{const data=JSON.parse(localStorage.getItem(STORAGE));if(data?.cities&&data?.maps){state=data;for(const k of Object.keys(data.maps))if(/^d\d+$/.test(k))atlas[k]=data.maps[k]}}catch{localOK=false}
const getVisits=(k=key)=>state.cities[k]||{};
const visited=a=>own(getVisits(),a.name);
const stamps=()=>areas.filter(visited);
const counted=(k=key)=>Object.keys(getVisits(k)).length;
const activeCities=()=>Object.keys(state.cities).filter(k=>atlas[k]&&counted(k));
const pct=(a,b)=>b===0?'0%':a===b?'100%':a>0&&100*a/b<1?'<1%':a<b&&100*a/b>=99.5?'>99%':Math.round(100*a/b)+'%';
setEditions();
layerMode=['regions','reveal','themes'].includes(state.layer)?state.layer:'regions';
function save(){state.last=key; if(own(localGuides,key)&&city)state.editions[key]=city.guide?'guide':'classic';try{localStorage.setItem(STORAGE,JSON.stringify(state));localOK=true}catch{localOK=false;notice('Storage is blocked or full. Use Settings to export your stamps before you leave.',6500)}}
function notice(s,ms=3200){
 const n=$('#notice');n.textContent=s;n.hidden=false;clearTimeout(timer);timer=setTimeout(()=>n.hidden=true,ms)
}
function dialog(title,html){
 $('#modal').innerHTML=`<div class="modalHead"><h2 id="modTitle">${esc(title)}</h2><button class="round" aria-label="Close dialog" id="dismiss">${icon('close')}</button></div>${html}`;
 $('#dismiss').onclick=closeDialog;
 if(!$('#dlg').open)$('#dlg').showModal();
 $('#dlg').scrollTop=0;
}
function closeDialog(){if($('#dlg').open)$('#dlg').close()}
$('#dlg').onclick=e=>{if(e.target===$('#dlg')){let b=e.target.getBoundingClientRect();if(e.clientX<b.left||e.clientX>b.right||e.clientY<b.top||e.clientY>b.bottom)closeDialog()}};
function navigate(next){
 closeDetail();closeDialog();page=next;
 $$('nav button').forEach(b=>b.dataset.view===page?b.setAttribute('aria-current','page'):b.removeAttribute('aria-current'));
 $('#mapView').hidden=page!=='map';$('#paperView').hidden=page==='map';
 if(page==='map'){draw();$('#mapView').scrollTop=0}
 else{$('#paperView').scrollTop=0;renderPaper()}
}
$$('nav button').forEach(b=>b.onclick=()=>navigate(b.dataset.view));
$('#brand').onclick=()=>{navigate('map');resetFilters();fitMap()};
function pick(k,store=true){
 loadEpoch++;pinMode='';if(!own(atlas,k))return;
 key=k;city=atlas[key];areas=areaList(city);state.last=key;mapControls();
 if(city.mode){state.maps[k]=city}
 if(store)save();
 closeDialog();focused=null;closeDetail();page='map';
 const name=city.n;const country=city.c==='SG'?'Southeast Asia':nation(city.c);
 $('#city').innerHTML=`<span class="eyebrow">${esc(country)}</span><span class="title ${name.length>=14?'long':''}"><span>${esc(name)}</span>${icon('chevron')}</span>`;
 $('#city').setAttribute('aria-label','Change city, '+name);
 $('#ink').innerHTML=seal(abbr(k,city));
 $('#search').placeholder='Search '+city.u;
 $('#source').classList.toggle('osm',city.mode==='osm'||!!city.guide);$('#source').innerHTML=(city.mode==='osm'?'<a href="https://openmaptiles.org/" target="_blank" rel="noopener">© OpenMapTiles</a> · <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener">© OpenStreetMap</a> · ':city.guide?(city.approx?'Approx. borders · ':'')+'<a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener">© OpenStreetMap contributors</a> · ':'')+'<button id="credits">Map sources</button>';
 $('#credits').onclick=credits;
 $('#hint span').textContent=defaultHint();
 $('#decor').innerHTML=airplane+compass;
 $('#mapView').hidden=false;$('#paperView').hidden=true;
 $('#mapView').scrollTop=0;
 $$('nav button').forEach(b=>b.dataset.view===page?b.setAttribute('aria-current','page'):b.removeAttribute('aria-current'));
 region=-1;filter='all';$('#search').value='';resetCamera();renderRail();buildSvg();draw();
}
function counts(){
 const n=stamps().length,N=areas.length;
 $('#counts').innerHTML=`<span><b>${n} of ${N}</b> ${esc(city.u)} stamped</span><strong>${esc(pct(n,N))}</strong>`;
 $('#fill').style.width=(N?100*n/N:0)+'%';
 if(!pinMode)$('#hint span').textContent=friendMap?.id===key?'Compare with a friend':n>=3?'See my insights':n?(3-n)+' more to unlock insights':defaultHint();
 $('#hint').classList.toggle('ready',n>=3||friendMap?.id===key);
 $('[data-view="insights"]').classList.toggle('hasResult',n>=3);
}
const featured={nyc:'SoHo|Central Park|Williamsburg|DUMBO|Upper East Side|Greenwich Village|Astoria|Kips Bay|Chelsea|Financial District|Harlem|Bushwick|Flushing|West Village|Park Slope|City Island|St. George',sg:'Orchard|Little India|Chinatown|Kampong Gelam|Kampong Glam|Katong and Marine Parade|Katong & Joo Chiat|Tiong Bahru|Sentosa|Punggol|Hougang|Kovan|Marina South|Changi',tokyo:'Shibuya|Shinjuku|Minato|Chiyoda|Taito',mumbai:'Bandra West|Worli|Colaba|Lower Parel|Bandra West & Khar|Worli & Lower Parel|Colaba & Fort|Dadar & Mahim',chennai:'Anna Nagar|Adyar|Teynampet|Kodambakkam',london:'Soho|Covent Garden|Notting Hill|Chelsea|Shoreditch|Westminster|Camden|Greenwich|Kensington and Chelsea|Hackney|City of London|Southwark',paris:'Louvre|Butte-Montmartre|Panthéon|Opéra|Palais-Bourbon','san-francisco':'Mission|Golden Gate Park|Chinatown|North Beach|Marina'};
function renderRail(preserve=false){
 counts();
 $$('[data-filter]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.filter===filter));
 $('#filter').classList.toggle('filtered',region>=0);
 $('#regionchip').innerHTML=region<0?'':`<button class="mini" style="margin-top:8px;background:${palette[region]}66">${esc(city.g[region])} ${icon('close')}</button>`;
 if(region>=0)$('#regionchip button').onclick=()=>setRegion(-1);
 renderList(preserve)
}
function matches(a,q=norm($('#search').value)){return (region<0||a.g===region)&&(!q||a.key.includes(q)||norm(city.g[a.g]).includes(q))&&(filter==='all'||visited(a)===(filter==='visited'))}
function renderList(preserve=false){
 const l=$('#list'),q=norm($('#search').value),orig=l.scrollTop;
 const order=(featured[key]||'').split('|');
 const sorted=areas.filter(a=>matches(a,q));
 if(q)sorted.sort((a,b)=>Number(norm(b.name)===q)-Number(norm(a.name)===q)||Number(b.key.startsWith(q))-Number(a.key.startsWith(q)));
 else if(filter==='visited')sorted.sort((a,b)=>getVisits()[b.name].time-getVisits()[a.name].time);
 else if(featured[key])sorted.sort((a,b)=>(order.includes(a.name)?order.indexOf(a.name):999)-(order.includes(b.name)?order.indexOf(b.name):999));
 const extra=city.mode?`<div class="meta" style="margin:10px 0">${city.mode==='osm'?'OpenStreetMap pins near the city center.':'Nearby localities from GeoNames. Some may be outside the city.'} Coverage is partial. <button class="textlink" id="reload">Refresh online</button> · <button class="textlink" id="addPin">Add pin</button></div>`:'';
 l.innerHTML=extra+sorted.map(a=>{
 const done=visited(a),note=done?getVisits()[a.name].why:'',tag=note[0]||topic(a)[0]||a.tags[0]||'x';
 return `<button class="place ${done?'done':''} ${focused===a.i?'active':''}" data-id="${a.i}" aria-pressed="${done}" aria-label="${esc((done?'Edit stamp for ':'Stamp ')+a.name)}"><span class="tile" style="--tint:${palette[a.g]}88">${icon(tag)}</span><span class="txt"><b>${esc(a.name)}</b><small>${esc(city.g[a.g])}${note?' · '+esc(cats[note[0]])+(note.length>1?' +'+(note.length-1):''):''}</small></span><span class="mark">${icon(done?'check':'plus')}</span></button>`}).join('')+(sorted.length?'':`<div class="empty">${icon('map')}<h3>${q?'No matching areas':filter==='visited'?'No stamps here yet':filter==='todo'?'Nothing left on this list':'Start with a pin'}</h3><p>${q?'Try a shorter name or clear the filters.':city.mode&&!areas.length?'Add an area you know or try refreshing the map.':'Use the map or a plus next to an area to add a stamp.'}</p><button class="secondary" id="resetFilters">Show all</button></div>`);
 if($('#resetFilters'))$('#resetFilters').onclick=resetFilters;
 if($('#reload')){$('#reload').onclick=()=>onlineCity(+key.slice(1),true);$('#addPin').onclick=customPin}
 l.scrollTop=preserve?orig:0;
}
function flashList(i){const a=$('#list [data-id="'+i+'"]');if(a&&!mobile()){let l=$('#list');if(a.offsetTop-l.offsetTop<l.scrollTop||a.offsetTop-l.offsetTop>l.scrollTop+l.clientHeight-60)l.scrollTop=a.offsetTop-l.offsetTop-12}}
function resetFilters(){region=-1;filter='all';$('#search').value='';closeDetail();renderRail();fitMap()}
$('#search').oninput=()=>{closeDetail();renderList();paint();if(mobile())$('#mapView').scrollTop=$('#stage').offsetTop+$('#stage').offsetHeight};
$('#search').onfocus=()=>{if(mobile())$('#mapView').scrollTop=$('#stage').offsetTop+$('#stage').offsetHeight};
$('#list').addEventListener('click',e=>{const b=e.target.closest('[data-id]');if(!b)return;selectArea(+b.dataset.id,true)});
$('#list').addEventListener('pointerover',e=>{const b=e.target.closest('[data-id]');if(b&&e.pointerType==='mouse')hoverArea(+b.dataset.id)});
$('#list').addEventListener('pointerleave',()=>hoverArea(null));
$$('[data-filter]').forEach(b=>b.onclick=()=>{filter=b.dataset.filter;closeDetail();renderRail();paint()});
function setRegion(i){closeDialog();closeDetail();region=i;renderRail();if(i<0)fitMap();else fitGroup(areas.filter(a=>a.g===i));if(mobile())$('#mapView').scrollTop=0}
$('#filter').onclick=()=>{
 const names=[key==='nyc'?'All boroughs':'All regions',...city.g];
 dialog(key==='nyc'?'Filter by borough':'Filter by region',names.map((g,i)=>{const subset=areas.filter(a=>i===0||a.g===i-1);
 return `<button class="wideitem" data-r="${i-1}"><span class="tile" style="--tint:${i?palette[i-1]:'#e2ebe8'}">${icon('map')}</span><span class="txt"><b>${esc(g)}</b><small>${subset.filter(visited).length} of ${subset.length} stamped</small></span>${region===i-1?icon('check'):''}</button>`}).join(''));
 $$('[data-r]').forEach(b=>b.onclick=()=>setRegion(+b.dataset.r))
};
function closeDetail(){
 if(focused!==null)$('#area'+focused)?.classList.remove('active');
 const wasOpen=focused!==null;focused=null;$('#detail').hidden=true;$('#detail').innerHTML='';
 $('#list .active')?.classList.remove('active');if(wasOpen&&page==='map')drawLabels()
}
let lastScroll=0;
function finishDetail(){closeDetail();if(mobile()&&lastScroll)$('#mapView').scrollTop=lastScroll;lastScroll=0}
function selectArea(i,fromList=false,viewOnly=false){
 lastScroll=fromList&&mobile()?$('#mapView').scrollTop:0;
 closeDialog();closeDetail();hoverArea(null);const a=areas[i];if(!a)return;
 const was=visited(a);
 if(!was&&!viewOnly){
  state.cities[key]??={};state.cities[key][a.name]={time:Date.now(),why:''};save()
 }
 focused=i;renderRail(true);if(fromList){if(mobile())$('#mapView').scrollTop=0;focusArea(a)}else{flashList(i);paint()}
 if(!was&&!viewOnly)drawLabels(i);
 detail(a,!was&&!viewOnly);if(!was&&!viewOnly)celebrate(a);
}
function detail(a,newly=false){
 const box=$('#detail'),done=visited(a),why=done?getVisits()[a.name].why:'';
 box.innerHTML=`<div class="between"><div><div class="eyebrow" style="color:${done?'var(--red)':'var(--sub)'}">${done?(newly?'Just stamped':'Stamped'):'To go'} · ${esc(city.g[a.g])}</div><h3>${esc(a.name)}</h3></div><button class="round iconbtn" id="xDetail" aria-label="Close area">${icon('close')}</button></div>${extraDetail(a)}${done?`<p class="small" style="margin:9px 0 7px">What brought you here? <span style="font-size:.8rem">(optional)</span></p><div class="row wrap">${Object.entries(cats).map(([k,v])=>`<button class="tag" data-reason="${k}" aria-pressed="${why.includes(k)}">${icon(k)}${esc(v)}</button>`).join('')}</div>`:a.tags?`<p class="space">Known for ${esc([...a.tags].map(s=>cats[s].toLowerCase()).join(', '))}.</p>`:''}<div class="between" style="margin-top:14px">${done?`<button class="textlink danger" id="undo">${newly?'Undo stamp':'Remove stamp'}</button><button class="textlink" id="whyMore">Done</button>`:`<a class="textlink" href="https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(a.name+', '+city.n+', '+nation(city.c))}" target="_blank" rel="noopener noreferrer">Open in Maps</a><button class="primary" id="doStamp">${icon('stamp')}Stamp it</button>`}</div>`;
 box.hidden=false;$('#xDetail').onclick=finishDetail;
 if(!done){$('#doStamp').onclick=()=>selectArea(a.i);return}
 $('#whyMore').onclick=finishDetail;
 $('#undo').onclick=()=>{
  delete state.cities[key][a.name];finishDetail();save();renderRail(true);paint();notice(a.name+' stamp removed',1800);
 };
 $$('[data-reason]').forEach(b=>b.onclick=()=>{
  const note=getVisits()[a.name],ch=b.dataset.reason;note.why=note.why.includes(ch)?note.why.replace(ch,''):note.why+ch;b.setAttribute('aria-pressed',String(note.why.includes(ch)));save();renderList(true)
 })
}
window.addEventListener('keydown',e=>{if(e.key==='Escape'&&!$('#dlg').open)closeDetail()});


const world=$('#world'),stage=$('#stage');
let camera={x:500,y:500,z:1},mapW=0,mapH=0,scale=1,bounds=[0,0,1000,1000],currentGlow=null,moveFrame=0;
const touchPoints=new Map();
function resetCamera(){
 bounds=city.mode?[0,0,1000,1000]:[Math.min(...areas.map(a=>a.bb[0])),Math.min(...areas.map(a=>a.bb[1])),Math.max(...areas.map(a=>a.bb[2])),Math.max(...areas.map(a=>a.bb[3]))];
 camera={x:(bounds[0]+bounds[2])/2,y:(bounds[1]+bounds[3])/2,z:1};
 touchPoints.clear()
}
function fitMap(){resetCamera();draw()}
function fitGroup(sub){
 if(!sub.length)return;
 const xs=sub.flatMap(a=>[a.bb[0],a.bb[2]]),ys=sub.flatMap(a=>[a.bb[1],a.bb[3]]);
 const l=Math.min(...xs),r=Math.max(...xs),t=Math.min(...ys),b=Math.max(...ys);
 camera={x:(r+l)/2,y:(b+t)/2,z:clamp(Math.min(mapW/(r-l+45),mapH/(b-t+45))*camera.z/scale*.82,1,18)};
 draw()
}
function focusArea(a){
 camera.x=a.x;camera.y=a.y;
 camera.z=clamp(Math.min(mapW,mapH)*.24/((Math.max(18,a.w,a.h))*scale/camera.z),1.7,9);
 draw();camera.y+=Math.min(90,mapH*.17)/scale;draw()
}
function baseScale(){
 const w=bounds[2]-bounds[0],h=bounds[3]-bounds[1];
 return mobile()?Math.min((mapW-42)/w,(mapH-74)/h):Math.min((mapW-104)/w,(mapH-102)/h)
}
function mapPoint(x,y){return [mapW*.5+(x-camera.x)*scale,mapH*.5+(y-camera.y)*scale-(camera.z<1.16?(mobile()?19:13):0)]}
function paint(){
 const query=norm($('#search').value);
 for(const a of areas){
 let v=visited(a),el=$('#area'+a.i);
 if(!el)continue;
 el.setAttribute('fill',colorOf(a,v));el.classList.toggle('lit',v);
 const faded=!matches(a,query);
 el.setAttribute('opacity',faded && a.i!==focused ? .28 : 1);el.classList.toggle('active',focused===a.i)
 }
 drawLabels()
}
function buildSvg(){
 let base=(city.b||[]).map(p=>`<path d="${svgpath(decode(p))}" fill="#dae3da" stroke="#fffaf3" stroke-width="1.1" vector-effect="non-scaling-stroke"/>`).join('');
 let backs=areas.filter(a=>a.poly).map(a=>`<path d="${a.path}"/>`).join('');
 let paths=areas.map(a=>a.poly?`<path class="district" id="area${a.i}" data-area="${a.i}" d="${a.path}" vector-effect="non-scaling-stroke" fill="${visited(a)?'#e94d35':palette[a.g]}"/>`:`<circle class="district" id="area${a.i}" data-area="${a.i}" cx="${a.x}" cy="${a.y}" r="8" fill="${visited(a)?'#e94d35':palette[a.g]}"/>`).join('');
 world.innerHTML=`<svg xmlns="http://www.w3.org/2000/svg" aria-hidden="true"><g id="transform" stroke-linejoin="round" stroke-linecap="round" fill-rule="evenodd">${base}<g stroke="#6b9eac" stroke-width="8" fill="#5d8997" opacity=".28" transform="translate(0,5)">${backs}</g><g stroke="#fffdf4" fill="#fffdf4" stroke-width="6">${backs}</g><g id="districts" stroke="#fffdf4" stroke-width="1.22">${paths}</g></g><g id="mapLabels" pointer-events="none"></g></svg>`;
 paint()
}
function draw(){
 if(!world.clientWidth||!$('#transform'))return;
 mapW=world.clientWidth;mapH=world.clientHeight;
 camera.z=clamp(camera.z,1,22);
 scale=Math.max(.02,baseScale())*camera.z;
 camera.x=clamp(camera.x,bounds[0],bounds[2]);camera.y=clamp(camera.y,bounds[1],bounds[3]);
 const [dx,dy]=mapPoint(0,0);
 $('#transform').setAttribute('transform','translate('+dx+' '+dy+') scale('+scale+')');
 $('.sketch').style.opacity=$('.compass').style.opacity=camera.z>1.35?'0':'1';
 if(city.mode){$$('#districts circle').forEach(c=>{c.setAttribute('r',Math.min(10,6+camera.z)/scale);c.setAttribute('stroke-width',2/scale)})}
 $('#minus').disabled=camera.z<=1;$('#plus').disabled=camera.z>=22;
 paint()
}
function drawLabels(stamped=-1){
 if(!$('#mapLabels')||mapH<1)return;
 let out='',boxes=[],z=camera.z,small=mobile(),size=small?12:16;
 let visible=(x,y,b=12)=>x>b&&x<mapW-b&&y>b&&y<mapH-b;
 let place=(x,y,w,h,force=false)=>{
  let r=[x-w/2,y-h/2,x+w/2,y+h/2];
  if(!force&&(!visible(r[0],r[1],1)||!visible(r[2],r[3],1)||boxes.some(e=>r[0]<e[2]&&r[2]>e[0]&&r[1]<e[3]&&r[3]>e[1])))return false;
  boxes.push(r);return true;
 };
 const text=(x,y,label,f=size,pin=false,ang=0)=>`<text class="label ${pin?'pintext':''}" style="font-size:${f}px" transform="translate(${x} ${y}) rotate(${ang})" dy=".34em">${esc(label)}</text>`;
 if(key==='nyc'&&z<1.65){
  let S=clamp(Math.min(mapH,mapW)/700,small?.48:.65,1.27);
  let boroughs=[[371,322,'Manhattan',empire,101],[700,132,'The Bronx',null,0],[825,491,'Queens',globeArt,79],[560,682,'Brooklyn',bridge,93],[210,845,'Staten Island',null,0]];
  for(let [cx,cy,name,art,sw] of boroughs){
   let [x,y]=mapPoint(cx,cy);
   if(!visible(x,y))continue;
   if(art&&(!areas.some(a=>visited(a)&&Math.hypot(a.x-cx,a.y-(cy-76))<80))){let w=sw*S;out+=`<g transform="translate(${x-w/2},${y-w-6}) scale(${w/100})" style="filter:drop-shadow(0 2px 0 #fff)">${art}</g>`;place(x,y-w/2,w*.74,w,true)}
   out+=text(x,y,name,small?12:clamp(mapW/53,14,18));place(x,y,8*name.length,20,true);
  }
  for(let [cx,cy,art,sw,ang] of [[339,567,liberty,106,-7],[792,910,steam,79,5]]){
   let [x,y]=mapPoint(cx,cy),w=S*sw;
   if(visible(x,y))out+=`<g transform="translate(${x-w/2} ${y-w*.8}) scale(${w/100}) rotate(${ang} 50 50)" style="filter:drop-shadow(1px 2px 0 #fff)">${art}</g>`
  }
  if(!small&&z<1.2){let [x,y]=mapPoint(638,912);out+=`<text text-anchor="middle" x="${x}" y="${y}" font-family="Georgia,serif" font-style="italic" letter-spacing="2.8" font-size="14" fill="#517e92">Lower Bay</text>`}
 }
 if(key==='sg'&&z<1.65){
  for(let [x,y,t] of [[466,510,'Central'],[762,431,'East'],[211,452,'West'],[440,281,'North'],[619,350,'North-East']]){
   let [a,b]=mapPoint(x,y+(city.guide?53:0));if(place(a,b,t.length*size*.6,18))out+=text(a,b,t);
  }
 }
 let checks='';
 let ordered=[...areas].sort((a,b)=>(b.i===focused)-(a.i===focused)||visited(b)-visited(a)||b.w-a.w);
 let fmt=small?12:14;
 for(let a of ordered){
  const [x,y]=mapPoint(a.x,a.y);if(!visible(x,y,0))continue;
  const done=visited(a),sel=a.i===focused;
  if(done){
   const r=clamp(a.w*scale*.32,city.mode?7:small?4.2:5,sel?13:11);
   let drawIt=place(x,y,r*1.7,r*1.7,sel||z>1.6||!city.mode);
   if(drawIt)checks+=`<g transform="translate(${x} ${y}) scale(${r/11})"><g class="checkmark ${stamped===a.i?'new':''}"><circle r="11" fill="#d93723" stroke="#fffdf4" stroke-width="1.8"/><path d="M-4.8 0l3.3 3.7L5-3.4" fill="none" stroke="#fffdf4" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/></g></g>`;
  }
  if(sel)checks+=`<circle cx="${x}" cy="${y}" r="14" fill="none" stroke="#17344b" stroke-width="2"/>`;
  if((key==='nyc'||key==='sg')&&z<1.65&&!sel)continue;
  let max=small?22:32,label=a.name.length>max?a.name.slice(0,max-1)+'…':a.name;
  let w=label.length*fmt*.55+17;let ly=y+(city.mode||done||sel?23:0);
  if((sel||a.w*scale>Math.min(95,w*.65)||city.mode||z>2.3)&&place(x,ly,w,fmt*1.75,sel))out+=text(x,ly,label,fmt,true)
 }
 $('#mapLabels').innerHTML=out+checks
}
function hoverArea(i){
 if(currentGlow!==null)$('#area'+currentGlow)?.classList.remove('glow');
 currentGlow=i;$('#tooltip').hidden=true;
 if(i!==null)$('#area'+i)?.classList.add('glow')
}
function zoomBy(f,x=mapW/2,y=mapH/2){
 let z=clamp(camera.z*f,1,22);if(z===1){fitMap();return}
 const t=(1-camera.z/z)/scale;
 camera.x+=(x-mapW/2)*t;camera.y+=(y-mapH/2)*t;camera.z=z;draw();
}
$('#plus').onclick=()=>zoomBy(1.53);$('#minus').onclick=()=>zoomBy(1/1.53);$('#fit').onclick=()=>{closeDetail();fitMap()};
world.addEventListener('wheel',e=>{if(mobile()&&camera.z===1&&!e.ctrlKey)return;e.preventDefault();let r=world.getBoundingClientRect();zoomBy(Math.exp(-clamp(e.deltaY,-240,240)*.0029),e.clientX-r.left,e.clientY-r.top)},{passive:false});
let drag=null;
function pinch(){let [p,q]=[...touchPoints.values()];return q?[Math.hypot(q[0]-p[0],q[1]-p[1]),(q[0]+p[0])*.5,(q[1]+p[1])*.5]:null}
world.addEventListener('pointerdown',e=>{
 if(e.button!==0)return;
 hoverArea(null);touchPoints.set(e.pointerId,[e.clientX,e.clientY]);world.setPointerCapture(e.pointerId);
 drag={x:e.clientX,y:e.clientY,moved:touchPoints.size>1,id:e.target.closest('[data-area]')?.dataset.area};world.classList.add('drag')
});
world.addEventListener('pointermove',e=>{
 let r=world.getBoundingClientRect();
 if(!drag||!touchPoints.has(e.pointerId)){
  if(e.pointerType!=='mouse')return;
  let i=e.target.closest('[data-area]')?.dataset.area;
  hoverArea(i===undefined?null:+i);
  if(i!==undefined){let tt=$('#tooltip');tt.textContent=areas[i].name+(topic(areas[i])?' · '+headingFor(topic(areas[i])[0]):'');tt.hidden=false;tt.style.top=Math.max(44,e.clientY-r.top-14)+'px';let w=tt.offsetWidth/2+7;tt.style.left=clamp(e.clientX-r.left,w,r.width-w)+'px'}
  return
 }
 let old=touchPoints.get(e.pointerId),oldP=pinch();
 touchPoints.set(e.pointerId,[e.clientX,e.clientY]);
 if(oldP){let p=pinch();zoomBy(p[0]/Math.max(1,oldP[0]),p[1]-r.left,p[2]-r.top);return}
 if(Math.hypot(drag.x-e.clientX,drag.y-e.clientY)>6)drag.moved=true;
 if(drag.moved){camera.x-=(e.clientX-old[0])/scale;camera.y-=(e.clientY-old[1])/scale;cancelAnimationFrame(moveFrame);moveFrame=requestAnimationFrame(draw)}
});
world.onpointerleave=()=>hoverArea(null);
function endPointer(e){
 if(!touchPoints.has(e.pointerId))return;
 touchPoints.delete(e.pointerId);
 if(!touchPoints.size){
  world.classList.remove('drag');let last=drag;drag=null;
  if(last&&!last.moved&&e.type==='pointerup'){
   if(pinMode){let b=world.getBoundingClientRect(),[x,y]=mapPoint(0,0);finishPin((e.clientX-b.left-x)/scale,(e.clientY-b.top-y)/scale);return}
   if(last.id===undefined){closeDetail();return}
   selectArea(+last.id)
  }
 }
}
world.onpointerup=world.onpointercancel=world.onlostpointercapture=endPointer;
window.addEventListener('resize',draw);
if(window.ResizeObserver)new ResizeObserver(draw).observe(world);


let pinMode='',indexSearch=null,georun=0;
const defaultHint=()=>city.mode?'Tap a pin to stamp it':city.u==='neighborhoods'?'Tap a neighborhood to stamp it':'Tap an area to stamp it';
const quickKeys=['nyc','sg','london','tokyo','mumbai','chennai','paris','chicago','san-francisco','sydney','toronto','berlin','seoul','washington','los-angeles','amsterdam'];
function searchCity(msg=''){
 dialog('Choose a city',`<div class="stack">${msg?`<div class="meta">${esc(msg)}</div>`:''}<button id="findMe" class="secondary">${icon('locate')}Use my location</button><label class="search">${icon('search')}<input type="search" placeholder="Search cities worldwide" id="qCity" aria-label="Search cities worldwide" autocomplete="off" maxlength="90"></label><div class="between"><span id="match" class="eyebrow"></span><button class="textlink" id="allCities">All built-in maps</button></div><div id="cityresults"></div><p class="small">${built.length} built-in maps. Other locations use OpenFreeMap when available. The lookup uses the city center. Your exact position stays in your browser.</p></div>`);
 $('#findMe').onclick=locate;
 $('#allCities').onclick=()=>{$('#qCity').value='';search(true)};
 const search=(all=false)=>{
 const list=$('#cityresults'),q=norm($('#qCity').value);
 let keys=[];
 if(all)keys=[...built].sort((a,b)=>atlas[a].n.localeCompare(atlas[b].n));
 else if(!q)keys=[...new Set([key,...activeCities(),...quickKeys])].filter(k=>own(atlas,k));
 else{
 if(!indexSearch){
 const nations={};
 indexSearch=directory.map(([n,c,x,y,s])=>[norm(n),norm(n+' '+(states[s]||'')+' '+(nations[c]??=nation(c))+' '+c)])
 }
 let hits=[];
 built.forEach(k=>{const h=atlas[k],name=norm(h.n),same=norm(h.aka);let rank=name===q||norm(abbr(k,h))===q?0:name.startsWith(q)?1:name.includes(q)||same.includes(q)?3:norm(where(h)+' '+h.c).includes(q)?5:99;if(rank!==99)hits.push([rank,k])});
 for(let i=0;i<directory.length;i++){
 let s=indexSearch[i],w=s[0]===q?2:s[0].startsWith(q)?4:s[0].includes(q)?6:q.length>2&&s[1].includes(q)?7:99;
 if(w<99)hits.push([w,'d'+i]);
 }
 keys=hits.sort((a,b)=>a[0]-b[0]).slice(0,45).map(t=>t[1]);
 }
 $('#match').textContent=all?built.length+' maps':q?'Search results':activeCities().length?'Your cities & picks':'Popular cities';
 list.innerHTML=keys.map(k=>{
 let d=atlas[k],item=d?null:directory[+k.slice(1)],n=d?d.n:item[0],country=d?where(d):[states[item[4]],nation(item[1])].filter(Boolean).join(', '),num=mapCount(k);
 return `<button class="wideitem" data-city="${k}"><span class="txt"><b>${esc(n)}${k===key?' ✓':''}</b><small>${esc(country)}${num?' · '+num+' stamped':''}</small></span><span class="bubble">${d?(d.guide?'Guide · ':'')+d.a.length+' '+esc(d.u):'Online pins'}</span></button>`
 }).join('')||'<div class="empty">Try another spelling or a larger town nearby.</div>';
 list.scrollTop=0;
 $$('[data-city]').forEach(b=>b.onclick=()=>openCity(b.dataset.city));
 };
 $('#qCity').oninput=()=>search();$('#qCity').onkeydown=e=>{if(e.key==='Enter')$('#cityresults button')?.click()};search();
 if(!mobile())$('#qCity').focus()
}
$('#city').onclick=()=>searchCity();
function openCity(k){georun++;pinMode='';if(own(atlas,k))pick(k);else if(/^d\d+$/.test(k))onlineCity(+k.slice(1))}
function findNear(x,y){
 let nearest=null,km=100;
 for(const k of built){
 const c=atlas[k],[u,v]=project(c,x,y);
 if(u<0||u>1000||v<0||v>1000)continue;
 for(const a of c.a)if(decode(a[2]).reduce((r,poly)=>r!==hit(u,v,poly),false))return [k,a[0],0]
 }
 for(let i=0;i<directory.length;i++){
 const [n,c,xx,yy]=directory[i];if(Math.abs(yy-y)>1)continue;
 const r=dist(x,y,xx,yy);if(r<km){nearest='d'+i;km=r}
 }
 for(const k of built){const c=atlas[k];const r=dist(x,y,c.o[0],c.o[1]);if(r<km||r<Math.min(5,c.o[2]*35)){nearest=k;km=r}}
 return [nearest,null,km]
}
function locate(quiet=false){
 quiet=quiet===true;
 let serial=++georun,epoch=loadEpoch;
 if(!navigator.geolocation||!window.isSecureContext){if(!quiet)searchCity('Location is unavailable here. Open the HTTPS link in your browser or select a city below.');return}
 const done=()=>{$('#geo').disabled=false;$('#geo span').textContent='Use my location'};
 if(!quiet){closeDialog();$('#geo').disabled=true;$('#geo span').textContent='Locating…';notice('Looking for your city…',9500)}
 const error=()=>{done();if(!quiet&&serial===georun&&epoch===loadEpoch){$('#notice').hidden=true;searchCity('Couldn’t get a location. You can pick a city here or enable location access in your browser.')}};
 try{navigator.geolocation.getCurrentPosition(pos=>{
 done();if(serial!==georun||epoch!==loadEpoch)return;
 $('#notice').hidden=true;
 const [k,area,km]=findNear(pos.coords.longitude,pos.coords.latitude);
 if(quiet&&(!area||k===key||activeCities().length||page!=='map'||$('#dlg').open))return;
 if(!k||km>65){if(!quiet)searchCity('No matching city nearby. Pick a city to explore.');return}
 if(area){
  pick(k);if(!quiet){const a=areas.find(a=>a.name===area);if(a&&pos.coords.accuracy<=1200){selectArea(a.i,true,true);notice('Approximate area · '+city.n)}else notice('Located near '+city.n+'. Choose an area to stamp.')}
 }else if(atlas[k]){pick(k);notice('Nearest match · '+city.n+'. Tap the city name to change it.',4500)}
 else{
  const d=directory[+k.slice(1)];dialog('Near '+d[0]+'?',`<div class="stack"><p>The closest directory entry is ${esc(d[0])}, ${esc(nation(d[1]))}. OpenFreeMap will receive a request for tiles around its city center.</p><button id="confirmGeo" class="primary">Open this map</button><button class="secondary" id="elsewhere">Choose another city</button></div>`);$('#confirmGeo').onclick=()=>openCity(k);$('#elsewhere').onclick=()=>searchCity()
 }
 },error,{enableHighAccuracy:false,timeout:9500,maximumAge:120000})}catch{error()}
}
$('#geo').onclick=()=>locate();
function customPin(){
 dialog('Add a pin',`<div class="stack"><p>Enter a neighborhood name, then tap its approximate position on the map.</p><label class="search">${icon('x')}<input id="newPin" maxlength="60" type="text" placeholder="Neighborhood name" autocomplete="off" aria-label="New neighborhood"></label><button class="primary" id="setPin">Choose position</button><small>Your pin is saved in this browser.</small></div>`);
 $('#setPin').onclick=()=>{
 let n=$('#newPin').value.trim();if(!norm(n)||areas.some(a=>norm(a.name)===norm(n))||['prototype','constructor'].includes(norm(n))){$('#newPin').setCustomValidity('Enter a unique place name.');$('#newPin').reportValidity();return}
 pinMode=n;closeDialog();resetFilters();$('#hint span').textContent='Tap to place pin · Cancel';$('#mapView').scrollTop=0
 };
 $('#newPin').oninput=()=>$('#newPin').setCustomValidity('');
}
function finishPin(x,y){
 if(!pinMode||!city.mode)return;
 const [lon,lat]=unproject(city,x,y),added=[...(city.custom||[]),[pinMode,lon,lat]],last=pinMode;pinMode='';
 const data=city.a.map(a=>[a[0],...unproject(city,...a[2])]);
 data.push([last,lon,lat]);atlas[key]=makeCity(+key.slice(1),data,city.mode,added);
 pick(key);selectArea(areas.find(a=>a.name===last).i)
}
// A small protobuf reader for the public OpenMapTiles place layer. No third-party scripts.
const utf8=new TextDecoder();
function fields(bytes,fn){
 let p=0;
 function integer(){let n=0,f=1;for(let j=0;j<10&&p<bytes.length;j++){let b=bytes[p++];n+=(b&127)*f;if(b<128)return n;f*=128}throw Error('Invalid integer')}
 while(p<bytes.length){
  let tag=integer(),wire=tag&7,id=tag>>>3;
  if(wire===0){fn(id,integer())}
  else if(wire===2){let n=integer();if(p+n>bytes.length)throw Error('Bad tile');fn(id,bytes.subarray(p,p+n));p+=n}
  else if(wire===1)p+=8;else if(wire===5)p+=4;else throw Error('Invalid field');
 }
}
function packed(a){
 let n=0,f=1,out=[];
 for(const b of a){n+=(b&127)*f;if(b<128){out.push(n);n=0;f=1}else f*=128}
 return out
}
function readTile(bytes,x,y,z,layer='place'){
 let places=[];
 fields(bytes,(tag,l)=>{
 if(tag!==3)return;
 let name='',features=[],keys=[],values=[],extent=4096;
 fields(l,(tag,o)=>{
  if(tag===1)name=utf8.decode(o);
  if(name!==layer)return;
  if(tag===2)features.push(o);
  if(tag===3)keys.push(utf8.decode(o));
  if(tag===4){let v;fields(o,(t,k)=>{if(t===1)v=utf8.decode(k)});values.push(v)}
  if(tag===5)extent=o;
 });
 if(name!==layer)return;
 for(let feature of features){
  let attr=Object.create(null),g=[],type;
  fields(feature,(tag,v)=>{
   if(tag===2){const m=packed(v);for(let i=0;i<m.length;i+=2)attr[keys[m[i]]]=values[m[i+1]]}
   if(tag===3)type=v;if(tag===4)g=packed(v)
  });
  let n=attr['name:en']||attr.name_en||attr.name;
  if(type!==1||!n||n.length>100||g.length<3||layer==='place'&&!['neighbourhood','neighborhood','suburb','quarter','city_district','borough','district'].includes(attr.class))continue;
  const a=(g[1]>>>1)^-(g[1]&1),b=(g[2]>>>1)^-(g[2]&1);
  let lon=(x+a/extent)/2**z*360-180,lat=Math.atan(Math.sinh(Math.PI*(1-2*(y+b/extent)/2**z)))*180/Math.PI;
  places.push([n,lon,lat,attr.class,attr.subclass])
 }
 });
 return places
}
async function onlineData(lon,lat,signal){
 const res=await fetch('https://tiles.openfreemap.org/planet',{signal,credentials:'omit'});
 if(!res.ok)throw Error('Tile lookup unavailable');
 const url=(await res.json()).tiles[0];
 if(!/^https:\/\/tiles\.openfreemap\.org\//.test(url))throw Error('Unknown tile source');
 let data=new Map(),ok=0;
 async function load(z){
 const size=2**z,xx=Math.floor((lon+180)*size/360),yy=Math.floor((1-Math.asinh(Math.tan(lat*Math.PI/180))/Math.PI)*size/2);
 const work=[[0,0],[1,0],[-1,0],[0,1],[0,-1],[1,1],[1,-1],[-1,1],[-1,-1]];
 async function run(){
  while(work.length&&!signal.aborted){
   const [dx,dy]=work.shift(),x=xx+dx,y=yy+dy;
   try{
    let link=url.replace('{z}',z).replace('{x}',x).replace('{y}',y);
    const response=await fetch(link,{signal,credentials:'omit'});if(!response.ok)continue;
    const bytes=new Uint8Array(await response.arrayBuffer());
    for(const p of readTile(bytes,x,y,z))if(dist(lon,lat,p[1],p[2])<=14&&norm(p[0]))data.set(norm(p[0]),p);
    ok++
   }catch{}
  }
 }
 await Promise.all([run(),run(),run()]);
 }
 await load(12);
 if(data.size<10&&ok>0&&!signal.aborted)await load(14);
 return [...data.values()].sort((a,b)=>dist(lon,lat,a[1],a[2])-dist(lon,lat,b[1],b[2])).slice(0,220)
}
function localNodes(i){
 let [n,c,x,y]=directory[i],near=[];
 for(const [tag,co,a,b] of directory){if(co!==c||tag===n||Math.abs(b-y)>.25)continue;let km=dist(x,y,a,b);if(km<=22&&km>.2)near.push([tag,a,b,km])}
 return near.sort((a,b)=>a[3]-b[3]).slice(0,64)
}
function makeCity(i,rows,mode,custom=[]){
 const [n,c,X,Y,s]=directory[i],q=Math.max(.04,Math.cos(Y*Math.PI/180)),u=mode==='osm'?'pins':'places';
 const unique=new Map();
 for(const p of rows.concat(custom)){let k=norm(p[0]);if(k&&!['prototype','constructor'].includes(k))unique.set(k,p)}
 const nodes=[...unique.values()].sort((a,b)=>a[0].localeCompare(b[0]));
 const m=Math.max(.06,...nodes.map(p=>Math.max(Math.abs((p[1]-X)*q),Math.abs(p[2]-Y))*2.15));
 const g=['Central','East','West','North','South'];
 let h={n,c,st:states[s],u,o:[X,Y,m,q],g,a:[],b:[],mode,custom};
 for(let [name,x,y] of nodes){
 const [a,b]=project(h,x,y),dx=a-500,dy=b-500;
 let r=Math.hypot(dx,dy)<115?0:Math.abs(dx)>Math.abs(dy)?dx>0?1:2:dy>0?4:3;
 h.a.push([name,r,[a,b]])
 }
 return h
}
async function onlineCity(i,refresh=false){
 const d=directory[i];if(!d)return;pinMode='';
 const id='d'+i,old=atlas[id],serial=++loadEpoch;const ctrl=new AbortController();
 const t=setTimeout(()=>ctrl.abort(),13000);
 let cancelled=false;
 const cancel=()=>{cancelled=true;ctrl.abort()};
 dialog(d[0],`<div class="stack"><p>Looking for neighborhood pins around ${esc(d[0])}…</p><button id="offline" class="secondary">Use offline places</button><button class="textlink" id="cancelLookup">Cancel</button></div>`);
 $('#offline').onclick=()=>ctrl.abort();$('#cancelLookup').onclick=()=>{cancel();closeDialog()};
 $('#dlg').addEventListener('close',cancel,{once:true});
 let points=[];try{points=await onlineData(d[2],d[3],ctrl.signal)}catch{}
 clearTimeout(t);$('#dlg').removeEventListener('close',cancel);
 if(serial!==loadEpoch||cancelled||!$('#dlg').open)return;
 let mode=points.length?'osm':'nearby';
 if(!points.length&&refresh&&old){closeDialog();notice('No new pins found. Your current map is unchanged.');return}
 if(!points.length)points=localNodes(i);
 if(old)for(const [name,g,p] of old.a)if(own(getVisits(id),name))points.push([name,...unproject(old,...p)]);
 atlas[id]=makeCity(i,points,mode,old?.custom||[]);
 pick(id);
 notice(mode==='osm'?'Neighborhood pins near the city center · partial coverage':'Online pins unavailable. Showing nearby places from the offline directory.',5000)
}


// Sample public, named amenities at a fixed distance from approximate area centers.
const categoryMap={
 s:'shop marketplace mall department_store grocery clothing_store clothes books shoes gift jewelry fashion convenience supermarket alcohol_shop boutique cosmetics greengrocer florist furniture electronics second_hand hardware optician toys sports',
 f:'restaurant fast_food cafe bakery ice_cream food_court coffee pastry confectionery coffee_shop deli tea',
 c:'theatre theater cinema music museum gallery art_gallery arts_centre attraction castle monument artwork historic library viewpoint zoo aquarium planetarium',
 n:'bar pub biergarten nightclub beer casino dance',
 g:'park playground garden stadium swimming golf sports_centre recreation_ground nature_reserve pitch dog_park outdoor_seating'
};
const venueKeys=new Map(Object.entries(categoryMap).flatMap(([k,s])=>s.split(' ').map(p=>[p,k])));
const hotCache=new Map();
function sampleKey(list){return key+'/'+list.map(a=>a.i).join('-')}
const orderedRecent=a=>[...a.seen].sort((u,v)=>getVisits()[v.name].time-getVisits()[u.name].time).slice(0,8);
function venueIntro(a){
 let list=orderedRecent(a);
 if(!list.length)return '';
 let id=sampleKey(list);
 return `<div class="sheet"><h3>What’s around your stamps?</h3><div id="sample" class="space">${hotCache.get(id)||`<p>Compare the mix of shops, cafés and other named venues within 500 m of each area’s map center.</p><div class="meta space">This optional check requests tiles for your ${list.length===1?'most recent stamp':list.length+' most recent stamps'} from OpenFreeMap. The provider can infer the areas you selected. Your GPS position and activity choices stay private.</div><button class="secondary space" id="venueBtn">${icon('chart')}Compare nearby places</button>`}</div></div>`
}
async function venueCheck(a){
 const box=$('#sample'),todo=orderedRecent(a),id=sampleKey(todo);
 if(!box||!todo.length)return;
 const ctrl=new AbortController(),timeout=setTimeout(()=>ctrl.abort(),24000);
 const fail=()=>{box.innerHTML='<p>No usable venue sample came back. Your stamps are safe. Try again with a connection or add reasons to your stamps.</p><button class="textlink space" id="trySample">Try again</button>';box.querySelector('button').onclick=()=>venueCheck(a)};
 try{
 box.innerHTML='<p>Checking nearby venues…</p><button class="textlink space">Cancel</button>';box.querySelector('button').onclick=()=>ctrl.abort();
 const url=(await (await fetch('https://tiles.openfreemap.org/planet',{credentials:'omit',signal:ctrl.signal})).json()).tiles[0];
 if(!url.startsWith('https://tiles.openfreemap.org/'))throw Error();
 const size=2**14,tx=x=>Math.floor((x+180)*size/360),ty=y=>Math.floor((1-Math.asinh(Math.tan(y*Math.PI/180))/Math.PI)*size/2);
 const tiles=new Map(),jobs=[];
 for(let z of todo){
  const [x,y]=unproject(city,z.x,z.y);if(Math.abs(y)>84)continue;
  const d=.5/111.19,h=d/Math.cos(y*Math.PI/180),keys=[];
  for(let u=tx(x-h);u<=tx(x+h);u++)for(let v=ty(y+d);v<=ty(y-d);v++){
   const key=u+'_'+v;keys.push(key);
   if(!tiles.has(key))tiles.set(key,{u,v})
  }
  jobs.push({z,x,y,keys})
 }
 const queue=[...tiles.values()];
 async function take(){
  while(queue.length&&!ctrl.signal.aborted&&box.isConnected){
   let t=queue.shift();
   try{
    const r=await fetch(url.replace('{z}',14).replace('{x}',t.u).replace('{y}',t.v),{credentials:'omit',signal:ctrl.signal});
    if(!r.ok)continue;
    t.points=readTile(new Uint8Array(await r.arrayBuffer()),t.u,t.v,14,'poi')
   }catch{}
  }
 }
 await Promise.all([take(),take(),take()]);
 if(!box.isConnected)return;
 let comparisons=[],total=0,bins={};
 for(const {x,y,z,keys} of jobs){
  if(!keys.every(k=>tiles.get(k).points))continue;
  const places=new Map();
  for(let tile of keys)for(const [name,px,py,kind,sub] of tiles.get(tile).points){
   let k=venueKeys.get(sub)||venueKeys.get(kind);
   if(k&&dist(x,y,px,py)<=.5)places.set(norm(name)+'-'+px.toFixed(4)+'-'+py.toFixed(4),k)
  }
  if(places.size<5)continue;
  const counts=tally([...places.values()],p=>p),[top,n]=counts[0];
  const tie=n===counts[1]?.[1];
  const label=tie?'Mixed':cats[top];
  if(!tie)bins[top]=(bins[top]||0)+1;
  total+=places.size;
  comparisons.push(`<div style="padding:9px 0;border-bottom:1px solid var(--line)"><b>${esc(z.name)}</b><div class="small">${esc(label)} · ${n} of ${places.size}${tie?' each in the top categories':''}</div></div>`)
 }
 if(!comparisons.length){fail();return}
 let ranked=Object.entries(bins).sort((a,b)=>b[1]-a[1]),lead=ranked[0];
 let title=lead&&lead[1]!==ranked[1]?.[1]?`${cats[lead[0]]} is the largest category around ${lead[1]} of ${comparisons.length} sampled centers.`:'No single category leads across these areas.';
 const html=`<p><b>${title}</b></p><div class="space">${comparisons.join('')}</div><p class="small space">${comparisons.length} of ${todo.length} stamps returned at least five named places in the selected categories. Counts cover 500 m around approximate area centers, so circles can overlap or cross boundaries. Listings vary by location. The sample describes what’s nearby.</p><details class="meta space"><summary>What counts?</summary>Each place is counted once per circle, in one of five categories. Shopping includes grocery stores. Food includes restaurants, bakeries and cafés. Culture includes attractions and galleries. Outdoors includes sports venues. Nightlife includes pubs and clubs. Other listings are excluded.</details><p class="small space">${link('https://openfreemap.org/','OpenFreeMap')} · ${link('https://openmaptiles.org/','© OpenMapTiles')} · ${link('https://www.openstreetmap.org/copyright','© OpenStreetMap')}</p>`;
 if(!ctrl.signal.aborted)hotCache.set(id,html);
 box.innerHTML=html;
 }catch{fail()}finally{clearTimeout(timeout)}
}

const sum=n=>n.reduce((a,b)=>a+b,0);
const tally=(arr,f)=>Object.keys(cats).map(k=>[k,arr.filter(a=>f(a).includes(k)).length]).filter(r=>r[1]).sort((a,b)=>b[1]-a[1]);
function bar(label,n,base,clr,ic='',asPercent=false){
 return `<div><div class="between"><span class="row">${ic?icon(ic):''}${esc(label)}</span><span>${n} / ${base}${asPercent?' · '+esc(pct(n,base)):''}</span></div><div class="track"><span style="width:${100*n/Math.max(1,base)}%;background:${clr}"></span></div></div>`
}
function renderPaper(){
 const a=analyze(),v=page==='passport',unlocked=a.badges.filter(b=>b[3]).length;
 const local=`<button class="secondary" id="switchCity">${icon('globe')}${esc(city.n)} ${icon('chevron')}</button>`;
 let top=`<div class="papertop"><h1>${v?'My passport':'My insights'}</h1>${local}</div>`;
 const title=`<div class="sheet lid">${seal(abbr(key,city))}<div class="eyebrow" style="margin-bottom:10px">${esc(city.n)} · ${esc(pct(a.n,areas.length))} stamped${v?'':' · '+esc(a.basis)}</div><h2>${v?esc(city.n):esc(a.style)}</h2><p>${v?`${a.n} of ${areas.length} ${esc(city.u)} stamped across ${a.touched} of ${a.regions.length} ${a.noun}s.`:esc(a.explain)}</p><div style="clear:both"></div><button class="primary red space" id="cardAction">${icon(a.n?'share':'stamp')}${a.n?'Share card':'Start stamping'}</button></div>`;
 const badges=`<div class="sheet"><div class="between"><h3>Travel badges</h3><b>${unlocked} / 6</b></div><div class="badgebox">${a.badges.map(([s,n,t,w],i)=>`<div>${award(s,w,i)}<b>${n}</b><small class="${w?'won':''}">${w?'Earned · ':''}${t}</small></div>`).join('')}</div></div>`;
 const cityRows=a.cities.sort((x,y)=>counted(y)-counted(x)).map(k=>`<button class="wideitem" data-saved="${k}"><span class="txt"><b>${esc(atlas[k].n)}</b><small>${mapCount(k)} of ${atlas[k].a.length} ${esc(atlas[k].u)}${counted(k)>mapCount(k)?' · '+(counted(k)-mapCount(k))+' on other map':''}</small></span><b>${esc(pct(mapCount(k),atlas[k].a.length))}</b></button>`).join('');
 const all=`<div class="sheet"><div class="eyebrow">All destinations</div><div class="between space" style="gap:8px">${[[a.all,'Stamp'],[a.cities.length,'City'],[a.countries.size,'Country']].map(([n,t])=>`<div><div class="value">${n}</div><small>${n===1?t:t==='Stamp'?'Stamps':t.slice(0,-1)+'ies'}</small></div>`).join('')}</div><div class="space">${cityRows||'<p>Your cities will appear here after your first stamp.</p>'}</div><button id="moreCities" class="secondary full space">${icon('globe')}Explore another city</button></div>`;
 const recent=`<div class="sheet"><h3>Recent stamps</h3>${a.seen.length?`<div class="space">${[...a.seen].sort((x,y)=>getVisits()[y.name].time-getVisits()[x.name].time).slice(0,6).map(z=>`<button class="wideitem" data-recent="${z.i}"><span class="tile" style="--tint:${palette[z.g]}99">${icon('stamp')}</span><span class="txt"><b>${esc(z.name)}</b><small>${esc([...getVisits()[z.name].why].map(k=>cats[k]).join(' · ')||city.g[z.g])}</small></span><small>Edit</small></button>`).join('')}</div>`:'<p>Stamp a place to start your collection.</p>'}<button class="textlink space" id="showStamps">View stamped places</button></div>`;
 const regions=`<div class="sheet"><h3>Coverage by ${a.noun}</h3><p>${a.n} of ${areas.length} ${esc(city.u)} stamped. ${a.touched} of ${a.regions.length} ${a.noun}s reached.</p><div class="barset">${a.regions.map(r=>bar(r.name,r.seen,r.total,colors[r.g],'',true)).join('')}</div><p class="small space">${key==='nyc'?'Each neighborhood or named area counts once, regardless of size.':key==='sg'?'Areas are grouped by planning region.':city.guide?'Places are grouped into regions for this edition.':'Regions use compass directions around the map center.'} ${city.mode?'These pins are a sample. Percentages apply only to this list.':''}</p></div>`;
 const reasons=`<div class="sheet"><h3>What brought you there</h3><p>${a.notes.length?`You’ve added reasons to ${a.notes.length} of your ${a.n} stamps.`:'Tap a stamped place to add a reason. You can pick more than one.'}</p><div class="barset">${a.countBy.map(([k,n],i)=>bar(cats[k],n,a.notes.length,colors[i%5],k,true)).join('')}</div><button class="textlink space" id="editVisits">${a.n?'Edit your stamps':'Go to the map'}</button></div>`;
 const next=`<div class="sheet" style="background:#fbe6b4"><div class="eyebrow">Try somewhere different</div><div id="rec"></div></div>`;
 const social=`<div class="sheet"><div class="eyebrow">Travel together</div><h3 class="mixTitle">Compare with a friend</h3>
 <p>Find the places you have in common, then pick one that’s new to one of you.</p>
 <div class="row wrap space"><button class="secondary" data-task="connect">Paste map link</button><button class="textlink" id="invite">Invite a friend</button></div></div>`;
 const brief=`<div class="meta space">${v?(localOK?'Your passport is saved in this browser. ':'Storage is blocked. ')+'Export it in Settings to move it to another device.':'Area types describe places. Your optional reasons describe what you did. Each stamp counts once.'} <button class="textlink" id="explain">${v?'Settings':'How it works'}</button></div>`;
 $('#paper').innerHTML=top+journeyStrip(a)+`<div class="split"><div class="stack">${title}${v?badges+recent:mixPanel(a)+visitPanel(a)+reasons}</div><div class="stack">${v?all+social+scorePanel(a):scorePanel(a)+next+missesPanel(a)+regions+venueIntro(a)}</div></div>`+brief;
 bindTasks();
 if($('#invite'))$('#invite').onclick=()=>linkDialog();
 $('#switchCity').onclick=()=>searchCity();$('#cardAction').onclick=a.n?shareCard:()=>navigate('map');$('#explain').onclick=v?settings:help;
 if(v){
  $('#moreCities').onclick=()=>searchCity();
  $$('[data-saved]').forEach(b=>b.onclick=()=>pick(b.dataset.saved));
  $$('[data-recent]').forEach(b=>b.onclick=()=>{navigate('map');resetFilters();selectArea(+b.dataset.recent,true)});
  $('#showStamps').onclick=()=>{navigate('map');resetFilters();filter='visited';renderRail();paint()}
 }else{
  if($('#venueBtn'))$('#venueBtn').onclick=()=>venueCheck(a);
  $('#editVisits').onclick=()=>{navigate('map');resetFilters();if(a.n){filter='visited';renderRail();paint()}};
  const pool=suggest(a);let ix=0;
  function another(){
   if(!pool.length){$('#rec').innerHTML=`<h2 class="space">${areas.length?'Map complete!':'No pins nearby'}</h2><button class="textlink space" id="switchNext">Explore another city</button>`;$('#switchNext').onclick=()=>searchCity();return}
   const {z,comment}=pool[ix++%pool.length];
   $('#rec').innerHTML=`<h2 style="margin-top:12px">${esc(z.name)}</h2><p>${esc(comment)}</p><div class="row wrap space"><button class="primary" id="seeNext">${icon('map')}See on map</button>${pool.length>1?'<button class="textlink" id="reroll">Another idea</button>':''}</div>`;
   $('#seeNext').onclick=()=>{navigate('map');resetFilters();selectArea(z.i,true,true)};
   if($('#reroll'))$('#reroll').onclick=another
  }another()
 }
}
function download(file,name){
 const a=document.createElement('a');a.href=URL.createObjectURL(file);a.download=name;document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),30000)
}
function makeCard(a,showPlaces){
 const cn=document.createElement('canvas');cn.width=1200;cn.height=1200;
 const ctx=cn.getContext('2d'),ink='#173449',cream='#fffdf5',red='#dc442e';
 const rect=(x,y,w,h,c)=>{ctx.fillStyle=c;ctx.fillRect(x,y,w,h)};
 const print=(s,x,y,f,c=ink,max=1060,display=false,align='left')=>{
  ctx.font='800 '+f+'px '+(display?'Fraunces, Georgia':'DM, sans-serif');ctx.fillStyle=c;ctx.textAlign=align;ctx.fillText(s,x,y,max)
 };
 rect(0,0,1200,1200,cream);ctx.save();ctx.transform(1,0,-.65,1,0,0);for(let i=0;i<1260;i+=72){rect(i,0,24,21,red);rect(i+36,0,24,21,ink)}ctx.restore();
 print('Roamstamps',62,94,52,ink,640,true);print('MY CITY PASSPORT',1138,87,28,red,460,false,'right');
 rect(0,134,1200,610,'#d0eaf3');
 for(let i=0;i<1200;i+=72)rect(i,134,2,610,'#ffffff77');
 for(let i=150;i<744;i+=72)rect(0,i,1200,2,'#ffffff77');
 ctx.save();let [l,t,r,b]=bounds;let sc=Math.min(990/(r-l),545/(b-t));
 ctx.translate(600,438);ctx.scale(sc,sc);ctx.translate(-(l+r)/2,-(t+b)/2);
 for(let z of areas){
  ctx.fillStyle=showPlaces&&visited(z)?red:palette[z.g];ctx.strokeStyle=cream;ctx.lineWidth=1.8/sc;ctx.lineJoin='round';
  if(z.poly){const path=new Path2D(z.path);ctx.fill(path,'evenodd');ctx.stroke(path)}
  else{ctx.beginPath();ctx.arc(z.x,z.y,10/sc,0,Math.PI*2);ctx.fill();ctx.stroke()}
 }
 if(showPlaces)for(const z of a.seen){ctx.beginPath();ctx.arc(z.x,z.y,6/sc,0,Math.PI*2);ctx.fillStyle=red;ctx.fill();ctx.stroke()}
 ctx.restore();
 ctx.save();ctx.translate(1030,642);ctx.rotate(-.19);ctx.strokeStyle=red;ctx.lineWidth=6;
 for(let r of [86,73]){ctx.beginPath();ctx.arc(0,0,r,0,Math.PI*2);ctx.stroke();ctx.setLineDash([4,6])}
 print(abbr(key,city),0,14,49,red,120,false,'center');print('★ ★ ★',0,-31,16,red,86,false,'center');print('PASSPORT',0,45,16,red,97,false,'center');ctx.restore();
 print(city.n,60,849,91,ink,1080,true);
 print(a.n+' of '+areas.length+' '+city.u+' stamped',62,921,42,ink,925);
 print(pct(a.n,areas.length),1139,921,45,red,205,false,'right');
 rect(65,953,1070,14,'#e5e6de');rect(65,953,areas.length?1070*a.n/areas.length:0,14,red);
 print(a.n>=3?a.style:'Every stamp tells a story.',62,1050,55,ink,1040,true);
 print(a.touched+' '+(key==='nyc'?'borough':'region')+(a.touched===1?'':'s')+' reached  •  '+a.badges.filter(b=>b[3]).length+' of 6 badges',62,1110,32);
 print(PUBLIC_LABEL,62,1164,24,red,650);
 print(city.guide?'© OpenStreetMap · '+city.t[0]:city.mode==='osm'?'OpenFreeMap © OpenMapTiles © OpenStreetMap':city.mode?'GeoNames':(city.t?.[0]||''),1138,1164,18,ink,430,false,'right');
 return cn
}
// Full-city portrait. Keep every visited area inside the frame, even outliers.
function portrait(a,marked){
 const canvas=document.createElement('canvas');canvas.width=1080;canvas.height=1350;
 const cx=canvas.getContext('2d'),navy='#15344a',red='#cd432b',ink='#425e6b',paper='#fffcf2',sea='#cfeaf2',teal='#167260';
 const box=(x,y,w,h,col)=>{cx.fillStyle=col;cx.fillRect(x,y,w,h)};
 const words=(s,x,y,size,max,color=navy,serif=false,align='left',weight=800)=>{
  cx.fillStyle=color;cx.font=weight+' '+size+'px '+(serif?'Fraunces, Georgia, serif':'DM, sans-serif');
  cx.textAlign=align;cx.fillText(String(s),x,y,max)
 };
 const circle=(x,y,r,fill,stroke,width=2)=>{
  cx.beginPath();cx.arc(x,y,r,0,Math.PI*2);
  if(fill){cx.fillStyle=fill;cx.fill()}if(stroke){cx.strokeStyle=stroke;cx.lineWidth=width;cx.stroke()}
 };
 box(0,0,1080,1350,paper);cx.save();cx.transform(1,0,-.7,1,0,0);
 for(let j=0;j<1140;j+=75){box(j,0,26,20,red);box(j+38,0,26,20,navy)}cx.restore();
 words('Roamstamps',52,91,50,610,navy,true);
 words('MY CITY PASSPORT',1028,85,25,345,red,false,'right');
 box(0,126,1080,576,sea);
 for(let i=0;i<=1080;i+=55)box(i,126,1.5,576,'#ffffff90');
 for(let i=126;i<=702;i+=55)box(0,i,1080,1.5,'#ffffff90');
 cx.save();let [l,t,r,b]=bounds;const scale=Math.min(972/Math.max(1,r-l),511/Math.max(1,b-t));
 cx.translate(540,409);cx.scale(scale,scale);cx.translate(-(l+r)/2,-(b+t)/2);
 cx.lineJoin='round';
 function paintPlace(z,highlight){
  const color=highlight?red:palette[z.g];
  if(z.poly){let p=new Path2D(z.path);cx.fillStyle=color;cx.fill(p,'evenodd');cx.strokeStyle=paper;cx.lineWidth=1.85/scale;cx.stroke(p)}
  else circle(z.x,z.y,8/scale,color,paper,1.7/scale)
 }
 for(const z of areas)paintPlace(z,false);
 if(marked){
  for(const z of a.seen)paintPlace(z,true);
  for(const z of a.seen)circle(z.x,z.y,6.2/scale,red,paper,2.1/scale)
 }
 cx.restore();
 cx.save();cx.translate(937,708);cx.rotate(-.18);
 circle(0,0,90,paper,red,5);cx.setLineDash([4,5]);circle(0,0,78,null,red,3);
 words('•   •   •',0,-33,27,95,red,false,'center');
 words(abbr(key,city),0,16,51,133,red,false,'center');
 words('PASSPORT',0,47,18,120,red,false,'center');cx.restore();
 words(city.n,51,803,86,780,navy,true);
 words(a.n+' of '+a.total+' '+city.u+' stamped',55,864,38,795,ink,false,'left',600);
 words(pct(a.n,a.total),1027,864,44,191,red,false,'right');
 box(56,891,968,10,'#e7e7da');box(56,891,a.total?968*a.n/a.total:0,10,red);
 words(a.n>=3?a.style:'The journey begins',52,998,68,980,navy,true);
 const dominant=a.top||a.mix.find(z=>z.gap>0&&z.got>0);
 let fact=dominant&&a.rich?dominant.label+' areas    '+pct(dominant.got,a.described.length)+' of mine  /  '+pct(dominant.num,a.allKnown.length)+' citywide':a.touched+' of '+a.regions.length+' '+a.noun+'s explored';
 let line2=a.visitor!==null?a.busy+' of '+a.vN+' rated areas in the top fifth for visitor appeal':a.badges.filter(z=>z[3]).length+' of 6 travel badges collected';
 const stats=[fact,line2,'Explorer score    '+a.score+' / 100'];
 stats.forEach((s,i)=>{let y=1070+i*66;circle(68,y-11,10,[red,teal,navy][i]);words(s,100,y,35,923,navy,false,'left',700)});
 box(53,1255,974,2,'#d8dcd7');
 words(PUBLIC_LABEL,54,1312,27,493,red);
 const credit=city.guide?'© OpenStreetMap contributors · '+city.t[0]:city.mode==='osm'?'© OpenStreetMap · OpenMapTiles · OpenFreeMap':city.mode?'GeoNames':city.t[0];
 words(credit,1026,1308,18,456,ink,false,'right',600);
 return canvas
}
function shareCard(){
 const a=analyze();
 let format='portrait',image=null;
 const allow=built.includes(key)&&a.n>0;
 dialog('Share your card',`<div class="stack postcard">
 <div class="switcher"><button id="portrait" aria-pressed="true">Portrait · 4∶5</button><button id="square" aria-pressed="false">Square · 1∶1</button></div>
 <img id="cardimg" alt="${esc(city.n)} passport card with ${a.n} stamps">
 <label class="row privacy"><input type="checkbox" id="showPlaces" ${a.n?'':'disabled'}>Highlight my stamped areas on this image</label>
 <div class="row wrap"><a class="primary" id="download">${icon('dl')}Save PNG</a><button class="primary" id="nativeShare" hidden>${icon('share')}Share</button></div>
 <div class="twos"><button class="secondary" id="copyLink">${icon('copy')}${city.mode?'App link':'City link'}</button>${allow?'<button class="secondary" id="mapLink">Share my map</button>':'<button class="secondary" data-task="connect">Compare maps</button>'}</div>
 <small id="cardNote">${city.mode?'Custom pins stay in this browser. Only the picture can show them.':allow?'A city link keeps visits private. A personal map link shows the selected areas to anyone with the link.':'Stamp a place to create a personal map link.'}</small>
 </div>`);
 const preview=$('#cardimg');
 function redraw(){
   if($('#cardimg')!==preview)return;
   const marked=$('#showPlaces').checked;
   $('#portrait').setAttribute('aria-pressed',format==='portrait');
   $('#square').setAttribute('aria-pressed',format==='square');
   image=format==='portrait'?portrait(a,marked):makeCard(a,marked);
   const snap=image,name='Roamstamps-'+abbr(key,city)+'-'+format+'.png';
   preview.src=image.toDataURL('image/png');
   $('#download').download=name;$('#download').href=preview.src;
   $('#nativeShare').hidden=true;
   image.toBlob(b=>{
    if(!b||image!==snap||$('#cardimg')!==preview||!navigator.canShare||!window.File)return;
    const files=[new File([b],name,{type:'image/png'})];
    if(!navigator.canShare({files}))return;
    $('#nativeShare').hidden=false;
    $('#nativeShare').onclick=async()=>{try{await navigator.share({title:'My '+city.n+' passport',files})}catch(e){if(e.name!=='AbortError'&&$('#cardNote'))$('#cardNote').textContent='Save the PNG to share it from your device.'}}
   },'image/png')
 }
 $('#portrait').onclick=()=>{format='portrait';redraw()};
 $('#square').onclick=()=>{format='square';redraw()};
 $('#showPlaces').onchange=redraw;
 $('#copyLink').onclick=()=>linkDialog();
 if(allow)$('#mapLink').onclick=()=>linkDialog(true);
 bindTasks();redraw();
 if(document.fonts?.ready)document.fonts.ready.then(redraw)
}
$('#share').onclick=shareCard;

const license="MIT License\n\nCopyright (c) 2013-2021  Code for America\n\nPermission is hereby granted, free of charge, to any person obtaining a copy\nof this software and associated documentation files (the \"Software\"), to deal\nin the Software without restriction, including without limitation the rights\nto use, copy, modify, merge, publish, distribute, sublicense, and/or sell\ncopies of the Software, and to permit persons to whom the Software is\nfurnished to do so, subject to the following conditions:\n\nThe above copyright notice and this permission notice shall be included in all\ncopies or substantial portions of the Software.\n\nTHE SOFTWARE IS PROVIDED \"AS IS\", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR\nIMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,\nFITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE\nAUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER\nLIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,\nOUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE\nSOFTWARE.\n\n\nCopyright 2014 The DM Sans Project Authors (https://github.com/googlefonts/dm-fonts)\n\nThis Font Software is licensed under the SIL Open Font License, Version 1.1.\nThis license is copied below, and is also available with a FAQ at:\nhttps://scripts.sil.org/OFL\n\n\n-----------------------------------------------------------\nSIL OPEN FONT LICENSE Version 1.1 - 26 February 2007\n-----------------------------------------------------------\n\nPREAMBLE\nThe goals of the Open Font License (OFL) are to stimulate worldwide\ndevelopment of collaborative font projects, to support the font creation\nefforts of academic and linguistic communities, and to provide a free and\nopen framework in which fonts may be shared and improved in partnership\nwith others.\n\nThe OFL allows the licensed fonts to be used, studied, modified and\nredistributed freely as long as they are not sold by themselves. The\nfonts, including any derivative works, can be bundled, embedded, \nredistributed and/or sold with any software provided that any reserved\nnames are not used by derivative works. The fonts and derivatives,\nhowever, cannot be released under any other type of license. The\nrequirement for fonts to remain under this license does not apply\nto any document created using the fonts or their derivatives.\n\nDEFINITIONS\n\"Font Software\" refers to the set of files released by the Copyright\nHolder(s) under this license and clearly marked as such. This may\ninclude source files, build scripts and documentation.\n\n\"Reserved Font Name\" refers to any names specified as such after the\ncopyright statement(s).\n\n\"Original Version\" refers to the collection of Font Software components as\ndistributed by the Copyright Holder(s).\n\n\"Modified Version\" refers to any derivative made by adding to, deleting,\nor substituting -- in part or in whole -- any of the components of the\nOriginal Version, by changing formats or by porting the Font Software to a\nnew environment.\n\n\"Author\" refers to any designer, engineer, programmer, technical\nwriter or other person who contributed to the Font Software.\n\nPERMISSION & CONDITIONS\nPermission is hereby granted, free of charge, to any person obtaining\na copy of the Font Software, to use, study, copy, merge, embed, modify,\nredistribute, and sell modified and unmodified copies of the Font\nSoftware, subject to the following conditions:\n\n1) Neither the Font Software nor any of its individual components,\nin Original or Modified Versions, may be sold by itself.\n\n2) Original or Modified Versions of the Font Software may be bundled,\nredistributed and/or sold with any software, provided that each copy\ncontains the above copyright notice and this license. These can be\nincluded either as stand-alone text files, human-readable headers or\nin the appropriate machine-readable metadata fields within text or\nbinary files as long as those fields can be easily viewed by the user.\n\n3) No Modified Version of the Font Software may use the Reserved Font\nName(s) unless explicit written permission is granted by the corresponding\nCopyright Holder. This restriction only applies to the primary font name as\npresented to the users.\n\n4) The name(s) of the Copyright Holder(s) or the Author(s) of the Font\nSoftware shall not be used to promote, endorse or advertise any\nModified Version, except to acknowledge the contribution(s) of the\nCopyright Holder(s) and the Author(s) or with their explicit written\npermission.\n\n5) The Font Software, modified or unmodified, in part or in whole,\nmust be distributed entirely under this license, and must not be\ndistributed under any other license. The requirement for fonts to\nremain under this license does not apply to any document created\nusing the Font Software.\n\nTERMINATION\nThis license becomes null and void if any of the above conditions are\nnot met.\n\nDISCLAIMER\nTHE FONT SOFTWARE IS PROVIDED \"AS IS\", WITHOUT WARRANTY OF ANY KIND,\nEXPRESS OR IMPLIED, INCLUDING BUT NOT LIMITED TO ANY WARRANTIES OF\nMERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT\nOF COPYRIGHT, PATENT, TRADEMARK, OR OTHER RIGHT. IN NO EVENT SHALL THE\nCOPYRIGHT HOLDER BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER LIABILITY,\nINCLUDING ANY GENERAL, SPECIAL, INDIRECT, INCIDENTAL, OR CONSEQUENTIAL\nDAMAGES, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING\nFROM, OUT OF THE USE OR INABILITY TO USE THE FONT SOFTWARE OR FROM\nOTHER DEALINGS IN THE FONT SOFTWARE.\n\n\nCopyright 2018 The Fraunces Project Authors (https://github.com/undercasetype/Fraunces)\n\nThis Font Software is licensed under the SIL Open Font License, Version 1.1.\nThis license is copied below, and is also available with a FAQ at:\nhttp://scripts.sil.org/OFL\n\n\n-----------------------------------------------------------\nSIL OPEN FONT LICENSE Version 1.1 - 26 February 2007\n-----------------------------------------------------------\n\nPREAMBLE\nThe goals of the Open Font License (OFL) are to stimulate worldwide\ndevelopment of collaborative font projects, to support the font creation\nefforts of academic and linguistic communities, and to provide a free and\nopen framework in which fonts may be shared and improved in partnership\nwith others.\n\nThe OFL allows the licensed fonts to be used, studied, modified and\nredistributed freely as long as they are not sold by themselves. The\nfonts, including any derivative works, can be bundled, embedded, \nredistributed and/or sold with any software provided that any reserved\nnames are not used by derivative works. The fonts and derivatives,\nhowever, cannot be released under any other type of license. The\nrequirement for fonts to remain under this license does not apply\nto any document created using the fonts or their derivatives.\n\nDEFINITIONS\n\"Font Software\" refers to the set of files released by the Copyright\nHolder(s) under this license and clearly marked as such. This may\ninclude source files, build scripts and documentation.\n\n\"Reserved Font Name\" refers to any names specified as such after the\ncopyright statement(s).\n\n\"Original Version\" refers to the collection of Font Software components as\ndistributed by the Copyright Holder(s).\n\n\"Modified Version\" refers to any derivative made by adding to, deleting,\nor substituting -- in part or in whole -- any of the components of the\nOriginal Version, by changing formats or by porting the Font Software to a\nnew environment.\n\n\"Author\" refers to any designer, engineer, programmer, technical\nwriter or other person who contributed to the Font Software.\n\nPERMISSION & CONDITIONS\nPermission is hereby granted, free of charge, to any person obtaining\na copy of the Font Software, to use, study, copy, merge, embed, modify,\nredistribute, and sell modified and unmodified copies of the Font\nSoftware, subject to the following conditions:\n\n1) Neither the Font Software nor any of its individual components,\nin Original or Modified Versions, may be sold by itself.\n\n2) Original or Modified Versions of the Font Software may be bundled,\nredistributed and/or sold with any software, provided that each copy\ncontains the above copyright notice and this license. These can be\nincluded either as stand-alone text files, human-readable headers or\nin the appropriate machine-readable metadata fields within text or\nbinary files as long as those fields can be easily viewed by the user.\n\n3) No Modified Version of the Font Software may use the Reserved Font\nName(s) unless explicit written permission is granted by the corresponding\nCopyright Holder. This restriction only applies to the primary font name as\npresented to the users.\n\n4) The name(s) of the Copyright Holder(s) or the Author(s) of the Font\nSoftware shall not be used to promote, endorse or advertise any\nModified Version, except to acknowledge the contribution(s) of the\nCopyright Holder(s) and the Author(s) or with their explicit written\npermission.\n\n5) The Font Software, modified or unmodified, in part or in whole,\nmust be distributed entirely under this license, and must not be\ndistributed under any other license. The requirement for fonts to\nremain under this license does not apply to any document created\nusing the Font Software.\n\nTERMINATION\nThis license becomes null and void if any of the above conditions are\nnot met.\n\nDISCLAIMER\nTHE FONT SOFTWARE IS PROVIDED \"AS IS\", WITHOUT WARRANTY OF ANY KIND,\nEXPRESS OR IMPLIED, INCLUDING BUT NOT LIMITED TO ANY WARRANTIES OF\nMERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT\nOF COPYRIGHT, PATENT, TRADEMARK, OR OTHER RIGHT. IN NO EVENT SHALL THE\nCOPYRIGHT HOLDER BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER LIABILITY,\nINCLUDING ANY GENERAL, SPECIAL, INDIRECT, INCIDENTAL, OR CONSEQUENTIAL\nDAMAGES, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING\nFROM, OUT OF THE USE OR INABILITY TO USE THE FONT SOFTWARE OR FROM\nOTHER DEALINGS IN THE FONT SOFTWARE.\n";
function link(to,name){return `<a href="${esc(to)}" target="_blank" rel="noopener noreferrer">${esc(name)}</a>`}
function help(){
 dialog('How to explore',`<div class="stack">
 <p><b>Choose a city.</b> Tap its name or use your location. Browser permission is required for a location fix. The app looks up the city on your device and never saves GPS coordinates.</p>
 <p><b>Stamp a place.</b> Tap a shape or a name in the list. Pinch or use the zoom buttons for small areas. Tap a stamp to add a reason or remove it. Visiting a place several times still counts as one stamp.</p>
 <div class="row wrap">${city.g.map((g,i)=>`<span class="mini" style="background:${palette[i]}aa;border:0">${esc(g)}</span>`).join('')}<span class="mini" style="background:#e94d35;color:white;border:0">${icon('check')} Stamped</span></div>
 <p><b>Discover your style.</b> Three stamps unlock an explorer type. A clear favorite among at least two reasons helps identify your style. Otherwise we compare your picks with the city or use your regional spread.</p>
 <p><b>Try Layers.</b> Switch to Reveal to light up places as you stamp them. Nine cities offer a local guide with venue counts and a visitor index. Classic maps are still available. Switching maps keeps visits by name.</p>
 <p><b>Plan and compare.</b> Insights suggests a day out and compares cities. Passport lets you paste a friend’s personal map link. Your own selections stay private unless you choose to share them.</p>
 <p><b>Know the map.</b> Some cities have neighborhood outlines, others use larger administrative areas. Online results are pins around the city center and can include adjacent towns. A percentage always describes the places shown on that map.</p>
 <button class="secondary" id="mapInfo">Map sources & privacy</button><button class="primary" id="howDone">Back to exploring</button></div>`);
 $('#mapInfo').onclick=credits;$('#howDone').onclick=()=>navigate('map')
}
$('#hint').onclick=()=>{if(pinMode){pinMode='';$('#hint span').textContent=defaultHint()}else if(friendMap?.id===key)friendPanel();else if(mapCount(key)>=3)navigate('insights');else help()};
function credits(){
 const sg=`Contains information from the Urban Redevelopment Authority’s Master Plan 2019 Subzone Boundary (No Sea), accessed 28 December 2026 via ${link('https://github.com/yapweijun1996/Singapore-3D-Map-Demo/tree/main/data','Singapore 3D Map Demo')} from ${link('https://data.gov.sg/','data.gov.sg')}, available under the ${link('https://data.gov.sg/open-data-licence','Singapore Open Data Licence v1.0')}. Some subzones are grouped or renamed for this guide.`;
 const osm=`${link('https://openfreemap.org/','OpenFreeMap')} · ${link('https://openmaptiles.org/','© OpenMapTiles')} · ${link('https://www.openstreetmap.org/copyright','© OpenStreetMap contributors')} (ODbL).`;
 const geonames=`${link('https://www.geonames.org/','GeoNames')} via ${link('https://github.com/joelacus/world-cities','World Cities')}, adapted under ${link('https://creativecommons.org/licenses/by/4.0/','CC BY 4.0')}.`;
 const source=city.mode==='osm'?osm:city.mode?geonames:link(city.t[1],city.t[0]);
 dialog('Map sources & privacy',`<div class="stack"><h3>${esc(city.n)}</h3><p>${source} ${city.c==='IN'&&!city.mode?link('https://creativecommons.org/licenses/by/4.0/','CC BY 4.0'):''}${key==='hyderabad'?' '+osm:''}</p>
 <p>${city.guide?esc(city.credit)+(key==='sg'?' '+sg:''):key==='sg'?sg:key==='nyc'?'The five boroughs use simplified community outlines, including parks and named destinations. A few restricted areas are excluded. Neighborhood names and borders can vary.':key==='mumbai'?'Each label names familiar places within a larger municipal ward.':city.mode?'Named places near a city center can include nearby towns. Your added pins are saved locally.':'Boundaries are simplified for this map and may reflect older administrative definitions.'}</p>
 <p>${city.guide?'Local guides use estimated OpenStreetMap venue counts from December 2026. Each category reflects the local mix compared with the city. Sparse areas can be unclassified. Some parks and other obvious landmarks have curated labels. Map completeness varies. '+osm:'Classic map tags are editorial. You can optionally sample nearby businesses from the Insights tab.'} Your reasons come only from your choices.</p>
 <h3>What stays on your device</h3><p>Your passport is stored in this browser. You can also export a backup. There is no background tracking or automatic sync. Opening an online map requests tiles for the city center. The optional venue comparison requests tiles near your chosen stamps. Opening directions shares selected stops with the map provider. If you choose to copy a personal map link, anyone with the link can decode your chosen places. It includes no GPS coordinates, dates or reasons.</p>
 <details class="meta"><summary>Data and licenses</summary><br>Built-in maps use simplified and reprojected outlines from the sources credited on each map. Additional sources include ${link('https://github.com/codeforgermany/click_that_hood/tree/main/public/data','Click That ’Hood and its contributors')}, ${link('https://github.com/datameet/Municipal_Spatial_Data','DataMeet India')} (CC BY 4.0 except where noted) and Global Map Japan via ${link('https://github.com/dataofjapan/land','Data of Japan')}.<br><br>City directory and fallback places · ${geonames}<br><br>Online pins · ${osm}<br><br>${sg}<br><br>Font subsets · Fraunces and DM Sans. <div style="white-space:pre-wrap;margin-top:14px">${esc(license)}</div></details>
 <button class="secondary" id="okInfo">Done</button></div>`);
 $('#okInfo').onclick=closeDialog
}
function settings(){
 dialog('Your passport',`<div class="stack"><p class="meta">${localOK?'Stamps are saved in this browser. Back up your passport before clearing browsing data or changing devices.':'Browser storage is unavailable. Export your passport before you leave.'}</p>
 <div><button class="wideitem" data-task="edition">${icon('layers')}Map layers & editions</button><button class="wideitem" data-task="cities">${icon('globe')}Compare cities</button><button class="wideitem" data-task="connect">${icon('map')}Compare with a friend</button><button class="wideitem" data-task="plan">${icon('compass')}Plan a day</button>${[['how','help','How it works'],['pickCity','globe','Change city'],['export','dl','Export passport'],['restore','share','Import passport'],['info','map','Map sources & privacy'],['clear','reset','Clear stamps in '+city.n]].map(([id,ic,t])=>`<button class="wideitem ${id==='clear'?'danger':''}" id="${id}">${icon(ic)}${esc(t)}</button>`).join('')}</div>
 <small>The backup includes place names, saved pins, stamp dates and your optional reasons. Keep it private.</small></div>`);
 bindTasks();$('#how').onclick=help;$('#pickCity').onclick=()=>searchCity();$('#info').onclick=credits;
 $('#export').onclick=()=>download(new Blob([JSON.stringify({app:'roamstamps',version:1,data:state})],{type:'application/json'}),'Roamstamps-passport.json');
 $('#restore').onclick=()=>$('#import').click();
 $('#clear').disabled=!counted();
 $('#clear').onclick=()=>{
 dialog('Clear this city?',`<div class="stack"><p>Remove all ${counted()} stamps and their reasons from all editions of ${esc(city.n)} on this device? Other cities will stay in your passport.</p><button class="primary red" id="confirmClear">Clear this city</button><button class="secondary" id="keep">Keep my stamps</button></div>`);
 $('#keep').onclick=closeDialog;$('#confirmClear').onclick=()=>{delete state.cities[key];hotCache.clear();save();pick(key);notice('Stamps cleared for '+city.n)}
 }
}
$('#options').onclick=settings;
function mergeBackup(backup){
 if(backup?.app!=='roamstamps'||backup.version!==1||!backup.data?.cities)throw Error();
 let maps={},newCities={},n=0;
 for(const [id,c] of Object.entries(backup.data.maps||{})){
  if(!/^d[0-9]+$/.test(id)||!directory[+id.slice(1)]||!Array.isArray(c.a)||c.a.length>1500||!Array.isArray(c.o)||c.o.length!==4||!c.o.every(Number.isFinite)||c.o[2]<=0||c.o[3]<=0)throw Error();
  const pins=c.a.map(([name,g,p])=>{
   if(!Array.isArray(p)||p.length!==2||!p.every(Number.isFinite)||typeof name!=='string'||!norm(name)||name.length>100)throw Error();
   const [lon,lat]=unproject(c,...p);if(Math.abs(lon)>180||Math.abs(lat)>90)throw Error();return [name,lon,lat]
  });
  const prev=state.maps[id];if(prev)for(const [name,g,p] of prev.a)pins.push([name,...unproject(prev,...p)]);
  const added=pins.filter(p=>c.custom?.some(a=>a[0]===p[0])||prev?.custom?.some(a=>a[0]===p[0]));
  maps[id]=makeCity(+id.slice(1),pins,(prev?.mode||c.mode)==='osm'?'osm':'nearby',added);
 }
 for(let [id,v] of Object.entries(backup.data.cities)){
  const c=own(maps,id)?maps[id]:own(atlas,id)?atlas[id]:null;
  if(!c)continue;
  let entries={};
  for(const [name,val] of Object.entries(v)){
   if(![c,classicMaps[id],localGuides[id]].some(q=>q?.a.some(a=>a[0]===name))||own(getVisits(id),name)||!Number.isFinite(val?.time)||typeof val?.why!=='string'||!/^[sfgcnwpx]{0,8}$/.test(val.why))continue;
   if(['__proto__','constructor','prototype'].includes(name))continue;
   entries[name]={time:val.time,why:[...new Set(val.why)].join('')};n++
  }
  newCities[id]={...getVisits(id),...entries}
 }
 let editions={};
 for(const id of Object.keys(newCities))if(own(localGuides,id)&&!counted(id)){
   editions[id]=backup.data.editions?.[id]==='guide'?'guide':'classic'
 }
 return {maps,newCities,n,editions}
}
$('#import').onchange=async e=>{
 const file=e.target.files?.[0];e.target.value='';if(!file)return;
 try{
 if(file.size>6000000)throw Error();
 const {maps,newCities,n,editions}=mergeBackup(JSON.parse(await file.text()));
 dialog('Import stamps',`<div class="stack"><p>${n?'Add '+n+' new stamps to your passport? Your existing stamps and reasons will be kept.':'No new stamps to add from this file.'}</p><button class="primary" id="apply">${n?'Import stamps':'Done'}</button><button class="textlink" id="abort">Cancel</button></div>`);
 $('#abort').onclick=closeDialog;$('#apply').onclick=()=>{if(!n){closeDialog();return}Object.assign(state.maps,maps);Object.assign(atlas,maps);Object.assign(state.cities,newCities);Object.assign(state.editions,editions);setEditions();pick(key);navigate('passport')}
 }catch{dialog('Couldn’t import file','<p>Choose a Roamstamps passport backup in JSON format. Your stamps have not changed.</p>')}
}


const requestedCity=new URLSearchParams(location.search).get('city');
let startKey=requestedCity&&own(atlas,requestedCity)?requestedCity:own(atlas,state.last)?state.last:'nyc';
const initialEdition=new URLSearchParams(location.search).get('edition');
if(requestedCity===startKey&&['guide','classic'].includes(initialEdition)&&!location.hash.startsWith('#map='))switchEdition(startKey,initialEdition);
pick(startKey,false);
restoreFriend();
window.addEventListener('hashchange',restoreFriend);
if(!localOK)notice('Storage is unavailable. Export your stamps to keep them.',6000);
if(!requestedCity&&!activeCities().length&&navigator.permissions?.query&&window.isSecureContext)navigator.permissions.query({name:'geolocation'}).then(p=>{if(p.state==='granted'&&!activeCities().length&&page==='map'&&!$('#dlg').open)locate(true)}).catch(()=>{});
// A second tab on the same origin can be used to plan another city.
window.addEventListener('storage',e=>{
 if(e.key!==STORAGE||!e.newValue)return;
 try{
 const other=JSON.parse(e.newValue);
 if(!other?.maps||!other?.cities)return;
 const before=JSON.stringify(state.cities[key]);
 const updated=JSON.stringify(state.maps[key])!==JSON.stringify(other.maps[key]);
 state={...other,last:key};state.editions??={};
 for(const k of Object.keys(state.maps))if(/^d\d+$/.test(k))atlas[k]=state.maps[k];
 if(page!=='map'){renderPaper();return}
 if(updated){pick(key,false);return}
 if(before!==JSON.stringify(state.cities[key])){closeDetail();renderRail(true);paint()}
 }catch{}
});
