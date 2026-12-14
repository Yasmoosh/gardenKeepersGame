const $=s=>document.querySelector(s),app=$('#app'),dlg=$('dialog'),KEY='garden-guardians:demo';
const NAMES=['עצים וצל','שימוש חוזר בעץ','הקומפוסטר','בלשי חרקים','מאביקים וצמחי צוף','כלי גינה'];
const LBL=['עצים וצל','שימוש חוזר','קומפוסטר','בלשי חרקים','מאביקים','כלי גינה'];
const LOCK='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 10V7a5 5 0 0110 0v3" fill="none" stroke="#8d8d8d" stroke-width="2.4"/><rect x="4.5" y="10" width="15" height="11" rx="3" fill="#B8B8B8" stroke="#8d8d8d" stroke-width="1.5"/><circle cx="12" cy="15" r="1.7" fill="#6d6d6d"/></svg>';
const CAM='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 8h3l1.5-2h7L17 8h3v11H4z" fill="#FFF3E0"/><circle cx="12" cy="13.5" r="3.6" fill="#F0501C"/></svg>';
const PAD='<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="4" y="3" width="16" height="18" rx="4" fill="#FFF3E0"/><g fill="#F0501C"><circle cx="9" cy="8" r="1.5"/><circle cx="15" cy="8" r="1.5"/><circle cx="9" cy="12.5" r="1.5"/><circle cx="15" cy="12.5" r="1.5"/><circle cx="12" cy="17" r="1.5"/></g></svg>';
const fresh=()=>({track:null,done:[],next:null});
let st=fresh(),scanner,want=null;
try{st={...st,...JSON.parse(localStorage.getItem(KEY))}}catch(e){}
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(st))}catch(e){}};
const D=i=>S[i].t[st.track];
const bee=(p,x)=>`<div class="bee"><img src="a/${p}.png" alt="בזיל"><p>${x}</p></div>`;
const key=(fresh)=>`<div class="key"><img src="a/key0.png" alt="מפתח הגינה: ${st.done.length} מתוך 6">${st.done.map(i=>`<img class="${i===fresh?'new':''}" src="a/key${i+1}.png" alt="">`).join('')}</div>`;
const trackName=()=>st.track?'מסלול בוגרים':'מסלול צעירים';
function on(sel,f){app.querySelectorAll(sel).forEach((e,n)=>e.onclick=()=>f(e,n))}
function ask(html,buttons){dlg.innerHTML=html;buttons.forEach(([t,f])=>{const b=document.createElement('button');b.textContent=t;b.style.margin='4px';b.onclick=()=>{dlg.close();f&&f()};dlg.append(b)});dlg.showModal()}
async function stop(){const s=scanner;scanner=null;if(s){try{await s.stop()}catch(e){}}}
const bar=()=>`<div class="bar"><button class="keyslot" aria-label="מפתח הגינה: ${st.done.length} מתוך 6. לחצו להגדלה"><span class="k">${key()}</span><span class="cnt">${st.done.length}/6</span></button><img class="logo" src="a/logo.png" alt="שומרי הגינה"><button id="back" class="backbtn" aria-label="חזרה לבחירת מסלול"><span><svg viewBox="0 0 24 24" width="30" height="30" aria-hidden="true"><path d="M20 12H5M11 5l-7 7 7 7" fill="none" stroke="#3E2723" stroke-width="4.4" stroke-linecap="round" stroke-linejoin="round"/></svg></span><small>חזרה</small></button><span class="pill">${trackName()}</span></div>`;
function show(main,foot='',cls=''){
 stop();
 const hub=cls==='hub'||cls==='home';
 app.innerHTML=`<div class="scr ${cls}">${cls==='home'?'':bar()}${hub?`<div class="layer">${main}</div>`:`<main>${main}</main>`}${foot?`<footer>${foot}</footer>`:''}</div>`;
 if(cls!=='home'){on('.keyslot',()=>ask(`<div style="height:55vh">${key()}</div>`,[['סגירה']]));
  on('#back',()=>ask('<p>החלפת מסלול תמחק את כל ההתקדמות. להמשיך?</p>',[['ביטול'],['כן, לאפס',()=>{st=fresh();save();home()}]]))}
 if(hub)layout();else scrollTo(0,0)
}
function layout(){
 const sc=$('.scr.hub');if(!sc)return;
 const W=sc.clientWidth,H=sc.clientHeight,bar=$('.bar'),ft=$('footer'),cb=$('.cblock'),R=sc.getBoundingClientRect();
 const top=(bar?bar.getBoundingClientRect().bottom-R.top+24:112),bot=H-(ft?ft.offsetHeight:100)-8,pw=118;
 const at=(i,x,y)=>{const e=sc.querySelector(`.pin[data-i="${i}"]`);e.style.left=Math.max(pw/2,Math.min(W-pw/2,x))+'px';e.style.top=y+'px'};
 let blockL,blockTop=0;
 if(H>=820){
  const step=Math.min(104,(bot-top)/6),cx=W/2-14;
  const O={0:[-34,-4],5:[45,4],1:[-18,0],3:[38,2],2:[-46,10],4:[-6,6]};
  [0,5,1,3,2,4].forEach((i,n)=>at(i,cx+O[i][0],top+step*n+step/2+O[i][1]));
  blockL=cx+8+pw/2+8
 }else{
  const step=Math.min(108,(bot-top)/4),cl=W/2-pw/2-3,cr=W/2+pw/2+3;
  const O={0:[-6,0],1:[6,0],2:[-16,0],4:[4,4],5:[4,0],3:[10,14]};
  [0,1,2,4].forEach((i,n)=>at(i,cl+O[i][0],top+step*n+step/2+O[i][1]));
  [5,3].forEach((i,n)=>at(i,cr+O[i][0],top+step*n+step/2+O[i][1]));
  blockL=W/2+4;blockTop=top+step*2
 }
 if(cb){cb.style.width=Math.max(120,W-blockL-8)+'px';cb.style.bottom=H-bot+'px'}
}
addEventListener('resize',layout);
function home(){
 show(`<img class="logo" src="a/logo.png" alt="שומרי הגינה"><img class="hb" src="a/hello.png" alt="בזיל"><p class="say">איזה מסלול תבחרו היום?</p>`,
 '<button class="cta">מסלול צעירים (<bdi dir="ltr">6–8</bdi>)</button><button class="cta green">מסלול בוגרים (<bdi dir="ltr">9–12</bdi>)</button>','home');
 on('.cta',(e,n)=>{st.track=n;save();intro()})
}
function intro(){
 const x=['שלום! אני בזיל. ששת החלקים של מפתח הגינה הסודי התפזרו בין הערוגות. תעזרו לי למצוא את כולם?','ברוכים הבאים לגינה הקהילתית! שומרי הגינה מטפחים כאן טבע עירוני חי ומשתמשים בחומרים חכמים. מצאו את 6 התחנות ופצחו את הרמזים!'][st.track];
 show(`<div style="text-align:center"><img src="a/hello.png" alt="" style="width:55%"></div><div class="card">${x}</div>`,'<button class="cta">יוצאים לדרך</button>');
 on('.cta',()=>want===null?hub():open_(want))
}
function hub(){
 if(st.done.length===6)return finish();
 const pins=S.map((s,i)=>{const d=st.done.includes(i);return`<button class="pin ${d?'done':''}" data-i="${i}" aria-label="${NAMES[i]}${d?', הושלמה':', נעולה'}"><span class="tile">${d?`<img src="a/p${i+1}.png" alt=""><span class="chk">✓</span>`:LOCK}</span><span class="lbl">${LBL[i]}</span></button>`}).join('');
 show(`${pins}<div class="cblock"><div class="say2">לחצו על כל תחנה שתרצו על מנת לקבל רמז להגעתה</div><img src="a/search.png" alt="בזיל"></div>`,
 `<button class="cta big"><span>${CAM}</span><span style="text-align:center">מצאתי תחנה!<small>(סריקה / הכנסת קוד)</small></span><span>${PAD}</span></button>`,'hub');
 layout();
 on('.pin',(e)=>{const i=+e.dataset.i;st.done.includes(i)?ask(`<h2>הידעת?</h2><p>${D(i).done}</p>`,[['סגירה']]):ask(`<h2>${NAMES[i]}</h2><p><b>רמז להגעה:</b><br>${D(i).find}</p>`,[['הבנתי']])});
 on('.cta',entry)
}
function byCode(c){const i=S.findIndex(s=>s.code===c);if(i<0)return false;open_(i);return true}
function entry(){
 show(`<h2>הגעתם לתחנה?</h2><p>סרקו את הקוד שעל השלט</p><div id="cam"></div><button id="scan" class="full">📷 פתיחת המצלמה</button><p id="msg" role="status">או הקלידו את 3 הספרות:</p><input inputmode="numeric" maxlength="3" aria-label="קוד תחנה">`,'<button id="map" class="full">חזרה למפה</button>');
 const msg=t=>$('#msg').textContent=t;
 $('input').oninput=e=>{if(e.target.value.length===3&&!byCode(e.target.value))msg('הקוד לא מוכר. בדקו את השלט ונסו שוב.')};
 on('#map',hub);
 on('#scan',async b=>{b.hidden=true;try{scanner=new Html5Qrcode('cam');await scanner.start({facingMode:'environment'},{fps:10,qrbox:220},t=>{let c=t;try{c=new URL(t).searchParams.get('s')}catch(e){}if(!byCode(c))msg('זה לא קוד של תחנה בגינה.')})}catch(e){scanner=null;b.hidden=false;msg('המצלמה לא נפתחה. הקלידו את 3 הספרות:')}})
}
function open_(i){
 want=null;
 if(st.done.includes(i))return reward(i);
 show(`<h2 class="ribbon">${S[i].name}</h2>${bee(i===3?'safe':'task','משימת שטח')}<div class="card" style="font-size:21px">${D(i).task}</div>`,'<button class="cta">ביצענו! לשאלה</button><button id="map">חזרה למפה</button>');
 on('.cta',()=>question(i));on('#map',hub)
}
function question(i){
 const d=D(i);let pick=null,at=d.items?d.items.map(()=>null):[];
 const order=(d.items||d.opts).map((x,n)=>n).sort(()=>Math.random()-.5);
 function draw(note){
  const chip=n=>`<button class="chip ${pick===n?'sel':''}" data-i="${n}">${d.items[n][0]}</button>`;
  const body=d.type==='mc'?order.map(n=>`<button class="opt ${pick===n?'sel':''}" data-n="${n}">${d.opts[n]}</button>`).join(''):
   `<p>גררו, או לחצו על פריט ואז על המקום שלו.</p><div>${order.filter(n=>at[n]===null).map(chip).join('')}</div>`+d.zones.map((z,k)=>`<div class="zone" data-z="${k}"><b>${z}</b><br>${order.filter(n=>at[n]===k).map(chip).join('')}</div>`).join('');
  show(`<div class="card"><h2>${d.q}</h2></div>${body}<div id="help" role="status">${note||''}</div>`,'<button id="hint">💡 צריכים רמז?</button><button class="cta">בדיקת תשובה</button>');
  on('#hint',()=>help());on('.cta',check);
  if(d.type==='mc')on('.opt',e=>{pick=+e.dataset.n;app.querySelectorAll('.opt').forEach(o=>o.classList.toggle('sel',o===e))});
  else drag()
 }
 const help=()=>$('#help').innerHTML=bee('hint',d.help);
 function move(n,z){at[n]=z;pick=null;draw()}
 function drag(){
  app.querySelectorAll('.chip').forEach(c=>c.onpointerdown=e=>{
   const n=+c.dataset.i,x=e.clientX,y=e.clientY;let g;c.setPointerCapture(e.pointerId);
   c.onpointermove=m=>{if(!g&&Math.hypot(m.clientX-x,m.clientY-y)<8)return;if(!g){g=c.cloneNode(true);g.classList.add('ghost');document.body.append(g)}g.style.left=m.clientX+'px';g.style.right='auto';g.style.top=m.clientY+'px';g.style.transform='translate(-50%,-50%)'};
   c.onpointercancel=()=>{g&&g.remove();draw()};
   c.onpointerup=u=>{if(g){g.remove();const z=document.elementFromPoint(u.clientX,u.clientY)?.closest('.zone');move(n,z?+z.dataset.z:null)}else{const zn=c.closest('.zone');if(pick!==null&&pick!==n&&zn)return move(pick,+zn.dataset.z);pick=pick===n?null:n;app.querySelectorAll('.chip').forEach(o=>o.classList.toggle('sel',+o.dataset.i===pick))}}
  });
  app.querySelectorAll('.zone').forEach(z=>z.addEventListener('click',ev=>{if(!ev.target.closest('.chip')&&pick!==null)move(pick,+z.dataset.z)}))
 }
 function check(){
  if(d.type==='mc'){
   if(pick===null)return;
   if(pick===d.ok)return reward(i,true);
   const o=app.querySelector(`.opt[data-n="${pick}"]`);o.disabled=true;o.classList.remove('sel');pick=null
  }else{
   if(at.includes(null))return $('#help').textContent='עוד לא שיבצתם את כל הפריטים.';
   const bad=at.filter((z,n)=>z!==d.items[n][1]).length;
   if(!bad)return reward(i,true);
   at=at.map((z,n)=>z===d.items[n][1]?z:null);draw('<b>כמעט! מה שלא התאים חזר למעלה.</b>')
  }
  if(st.track===0)help();else if(d.type==='mc')$('#help').textContent='לא בדיוק. נסו תשובה אחרת.'
 }
 draw()
}
function reward(i,isNew){
 if(isNew&&!st.done.includes(i)){st.done.push(i);save()}
 show(`${bee('win',isNew?'כל הכבוד! מצאתם חלק מפתח!':'את התחנה הזו כבר השלמתם.')}<div style="height:240px">${key(isNew?i:-1)}</div><div class="card"><h2>הידעת?</h2>${D(i).done}</div>`,
 `<button class="cta">${st.done.length===6?'לפתיחת האוצר':'חזרה למפה'}</button>`);
 on('.cta',hub)
}
function finish(){
 const x=['יש! מצאתם את כל 6 חלקי המפתח! אתם שומרי גינה אלופים!','פיצחתם את כל 6 התחנות! הוכחתם שאתם מבינים איך הגינה חיה, נושמת וממחזרת את עצמה.'][st.track];
 show(`${bee('win',x)}<div style="height:300px">${key()}</div><p>כתבו שם פרטי לתעודה (נשאר רק בטלפון):</p><input id="name" maxlength="14" style="letter-spacing:0;font-size:24px"><canvas width="800" height="600" style="width:100%" hidden></canvas>`,'<button class="cta">יצירת תעודה</button>');
 on('.cta',()=>{
  const c=$('canvas'),g=c.getContext('2d'),img=new Image(),name=$('#name').value.trim()||'חברי הגינה';
  img.onload=()=>{g.fillStyle='#FBF8F0';g.fillRect(0,0,800,600);g.strokeStyle='#2E7D32';g.lineWidth=18;g.strokeRect(20,20,760,560);g.direction='rtl';g.textAlign='center';g.fillStyle='#3E2723';g.font='800 56px Rubik';g.fillText('תעודת שומרי הגינה',400,120);g.font='800 64px Rubik';g.fillText(name,400,230);const h=290,w=img.width*h/img.height;g.drawImage(img,400-w/2,270,w,h);c.hidden=false;
   const a=document.createElement('a');a.href=c.toDataURL();a.download='certificate.png';a.textContent='שמירת התעודה';a.className='cta';a.style.cssText='display:block;text-align:center;text-decoration:none;line-height:56px;margin-top:12px;border-radius:28px';c.after(a);$('.cta').disabled=true};
  img.src='a/win.png'})
}
function start(){
 const i=S.findIndex(s=>s.code===new URLSearchParams(location.search).get('s'));
 if(i>=0){want=i;history.replaceState(null,'',location.pathname)}
 if(st.track===null)return home();
 i>=0?open_(i):hub()
}
const ASSETS=['bg.jpg','logo.png','hello.png','search.png','task.png','hint.png','win.png','safe.png',...[0,1,2,3,4,5,6].map(i=>`key${i}.png`),...[1,2,3,4,5,6].map(i=>`p${i}.png`)];
function loading(){
 app.innerHTML='<div class="ld"><div class="ldp"><b>טוען את הגינה...</b><div class="trk" role="progressbar" aria-label="טוען" aria-valuemin="0" aria-valuemax="100"><i></i></div></div></div>';
 const el=$('.ld'),pn=$('.ldp'),fill=$('.trk i'),trk=$('.trk');
 const place=()=>{const W=el.clientWidth,H=el.clientHeight,k=Math.max(W/720,H/1280),ox=(W-720*k)/2,oy=(H-1280*k)/2;Object.assign(pn.style,{left:97*k+ox+'px',top:1066*k+oy+'px',width:526*k+'px',height:176*k+'px'})};
 place();addEventListener('resize',place);
 let got=0;const done=()=>{got++};ASSETS.forEach(f=>{const i=new Image();i.onload=i.onerror=done;i.src='a/'+f});
 const t0=performance.now();let p=0;
 (function tick(){const t=performance.now()-t0,goal=Math.min(got/ASSETS.length,t/2600);p+=(goal-p)*.12;
  fill.style.width=Math.round(p*100)+'%';trk.setAttribute('aria-valuenow',Math.round(p*100));
  if(p>.985&&got>=ASSETS.length){removeEventListener('resize',place);start()}else requestAnimationFrame(tick)})()
}
loading();
