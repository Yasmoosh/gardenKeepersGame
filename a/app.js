const $=s=>document.querySelector(s),app=$('#app'),dlg=$('dialog'),KEY='garden-guardians:demo';
const NAMES=['עצים וצל','שימוש חוזר בעץ','הקומפוסטר','בלשי חרקים','מאביקים וצמחי צוף','כלי גינה'];
const LBL=['עצים וצל','שימוש חוזר','קומפוסטר','בלשי חרקים','מאביקים','כלי גינה'];
const LOCK='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 10V7a5 5 0 0110 0v3" fill="none" stroke="#8d8d8d" stroke-width="2.4"/><rect x="4.5" y="10" width="15" height="11" rx="3" fill="#B8B8B8" stroke="#8d8d8d" stroke-width="1.5"/><circle cx="12" cy="15" r="1.7" fill="#6d6d6d"/></svg>';
const CAM='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 8h3l1.5-2h7L17 8h3v11H4z" fill="#FFF3E0"/><circle cx="12" cy="13.5" r="3.6" fill="#F0501C"/></svg>';
const PAD='<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="4" y="3" width="16" height="18" rx="4" fill="#FFF3E0"/><g fill="#F0501C"><circle cx="9" cy="8" r="1.5"/><circle cx="15" cy="8" r="1.5"/><circle cx="9" cy="12.5" r="1.5"/><circle cx="15" cy="12.5" r="1.5"/><circle cx="12" cy="17" r="1.5"/></g></svg>';
const fresh=()=>({track:null,done:[],next:null,log:{}});
let st=fresh(),scanner,want=null;
try{st={...st,...JSON.parse(localStorage.getItem(KEY))}}catch(e){}
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(st));return true}catch(e){return false}};
const D=i=>S[i].t[st.track];
const bee=(p,x)=>`<div class="bee"><img src="photos/${p}.png" alt="בזיל"><p>${x}</p></div>`;
const key=(fresh)=>`<div class="key"><img src="photos/key0.png" alt="מפתח הגינה: ${st.done.length} מתוך 6">${st.done.map(i=>`<img class="${i===fresh?'new':''}" src="photos/key${i+1}.png" alt="">`).join('')}</div>`;
const trackName=()=>st.track?'מסלול בוגרים':'מסלול צעירים';
function on(sel,f){app.querySelectorAll(sel).forEach((e,n)=>e.onclick=()=>f(e,n))}
function ask(html,buttons){dlg.innerHTML=html;buttons.forEach(([t,f])=>{const b=document.createElement('button');b.textContent=t;b.style.margin='4px';b.onclick=()=>{dlg.close();f&&f()};dlg.append(b)});dlg.showModal()}
async function stop(){const s=scanner;scanner=null;if(s){try{await s.stop()}catch(e){}}}
const bar=()=>`<div class="bar"><button class="keyslot" aria-label="מפתח הגינה: ${st.done.length} מתוך 6. לחצו להגדלה"><span class="k">${key()}</span><span class="cnt">${st.done.length}/6</span></button><img class="logo" src="photos/logo.png" alt="שומרי הגינה"><button id="back" class="backbtn" aria-label="חזרה לבחירת מסלול"><span><svg viewBox="0 0 24 24" width="30" height="30" aria-hidden="true"><path d="M20 12H5M11 5l-7 7 7 7" fill="none" stroke="#3E2723" stroke-width="4.4" stroke-linecap="round" stroke-linejoin="round"/></svg></span><small>חזרה</small></button><span class="pill">${trackName()}</span></div>`;
function show(main,foot='',cls=''){
 stop();leaveMission();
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
 show(`<img class="logo" src="photos/logo.png" alt="שומרי הגינה"><img class="hb" src="photos/hello.png" alt="בזיל"><p class="say">איזה מסלול תבחרו היום?</p>`,
 '<button class="cta">מסלול צעירים (<bdi dir="ltr">6–8</bdi>)</button><button class="cta green">מסלול בוגרים (<bdi dir="ltr">9–12</bdi>)</button>','home');
 on('.cta',(e,n)=>{st.track=n;save();intro()})
}
const HAND='<svg viewBox="0 0 40 32" aria-hidden="true"><path d="M14 5H2M6 1L2 5l4 4" fill="none" stroke="#F0501C" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/><path d="M19 20V6a2.600 2.600 0 015.200 0v8.500l7.300 1.700q3 .8 2.600 4l-1 7.300q-.4 3-3.400 3h-7.200q-2 0-3.200-1.600l-6-8q-1.300-2 .5-3.200 1.700-1 3.200.4z" fill="#FFD9A0" stroke="#3E2723" stroke-width="2.200" stroke-linejoin="round"/></svg>';
function intro(){
 let n=0;
 const x=[['זזזום! אני בזיל, דבורת בר, ואני שומרת על המפתח של הגינה.','אבל אוי! בלילה נשבה רוח חזקה, והמפתח נשבר לשישה חלקים!','בלי המפתח, השער לא ייפתח מחר ולא נוכל לחזור לשחק. תעזרו לי למצוא את החלקים?'],
 ['זזזום... טוב שהגעתם! אני בזיל, דבורת בר, ואני שומרת על המפתח של הגינה. אתמול בלילה השתוללה כאן סערה, והמפתח נשבר לשישה חלקים. היום השער עוד פתוח, אבל בלי מפתח שלם הוא לא ייפתח שוב.','כל חלק מחכה בתחנה אחרת, ויתגלה רק למי שיודע להתבונן. אתרו את שש התחנות, פתרו את האתגרים והשלימו את המפתח, כדי שכולנו נוכל לחזור לכאן ולשחק. שומרי הגינה, יוצאים לדרך!']][st.track],end=x.length-1;
 show(`<div class="story"><div class="basil"></div><div class="card intro ${st.track?'':'big'}">${x.map(t=>`<span>${t}</span>`).join('')}</div></div>
 <div class="steps-row"><div class="dots" role="img">${x.map(()=>'<i></i>').join('')}</div><button class="swipe" aria-label="חזרה לבועה הקודמת">${HAND}<span>החליקו שמאלה כדי לחזור</span></button></div>`,'<button class="cta"></button>');
 basil($('.basil'));
 const box=$('.intro'),story=$('.story'),spans=[...box.children],dots=$('.dots'),back=$('.swipe'),cta=$('.cta');
 /* כמו גלריה בעברית: הבועה הקודמת מימין, הבאה משמאל */
 const place=(dx=0)=>spans.forEach((e,k)=>e.style.transform=`translateX(${(n-k)*box.clientWidth+dx}px)`);
 const go=k=>{
  n=k;place();
  spans.forEach((e,j)=>{e.classList.toggle('now',j===n);e.setAttribute('aria-hidden',j!==n)});
  [...dots.children].forEach((e,j)=>e.classList.toggle('now',j===n));dots.setAttribute('aria-label',`בועה ${n+1} מתוך ${x.length}`);
  back.classList.toggle('show',n>0);cta.textContent=n===end?'יוצאים לדרך':'המשך'
 };
 const say=()=>spans[n].setAttribute('aria-live','polite');
 cta.onclick=()=>{if(n===end)return want===null?hub():open_(want);go(n+1);say()};
 back.onclick=()=>{if(n)go(n-1);say()};
 let d=null;
 const drop=ok=>{if(!d)return;const dx=d.dx,on=d.on;d=null;box.classList.remove('drag');if(!on)return;ok&&dx>=50&&n<end?go(n+1):ok&&dx<=-50&&n>0?go(n-1):place()};
 story.onpointerdown=e=>{if(!e.isPrimary||e.button||e.clientX<24||e.clientX>innerWidth-24)return;d={x:e.clientX,y:e.clientY,dx:0,on:false}};
 story.onpointermove=e=>{
  if(!d||!e.isPrimary)return;
  const dx=e.clientX-d.x,dy=e.clientY-d.y;
  if(!d.on){if(Math.hypot(dx,dy)<8)return;if(Math.abs(dy)>Math.abs(dx)){d=null;return}d.on=true;box.classList.add('drag');try{story.setPointerCapture(e.pointerId)}catch(q){}}
  d.dx=dx;const stuck=dx>0?n===end:n===0;place(stuck?Math.max(-28,Math.min(28,dx*.25)):dx)
 };
 story.onpointerup=()=>drop(true);story.onpointercancel=()=>drop(false);
 const fit=()=>{box.classList.add('drag');place();requestAnimationFrame(()=>box.classList.remove('drag'))};
 addEventListener('resize',fit);cleanups.push(()=>removeEventListener('resize',fit));
 box.classList.add('drag');go(0);requestAnimationFrame(()=>box.classList.remove('drag'))
}
/* הסרטון של בזיל: נטען מראש, ובמקרה של תקלה או "הפחתת תנועה" מוצג הציור */
const calm=()=>matchMedia('(prefers-reduced-motion:reduce)').matches;
let clip;
function loadClip(){
 if(clip||calm())return;
 clip=document.createElement('video');clip.muted=clip.loop=clip.playsInline=clip.autoplay=true;
 ['muted','playsinline'].forEach(a=>clip.setAttribute(a,''));clip.setAttribute('aria-label','בזיל מנופפת לשלום');
 clip.poster='photos/hello.png';clip.preload='auto';clip.src='photos/basil.mp4'
}
function basil(box){
 const still=()=>{box.innerHTML='<img src="photos/hello.png" alt="בזיל">'};
 loadClip();if(!clip||clip.error||calm())return still();
 clip.onerror=still;box.append(clip);clip.currentTime=0;
 const p=clip.play();if(p)p.catch(()=>{if(box.isConnected)still()})
}
function hub(){
 if(st.done.length===6)return finish();
 const pins=S.map((s,i)=>{const d=st.done.includes(i);return`<button class="pin ${d?'done':''}" data-i="${i}" aria-label="${NAMES[i]}${d?', הושלמה':', נעולה'}"><span class="tile">${d?`<img src="photos/p${i+1}.png" alt=""><span class="chk">✓</span>`:LOCK}</span><span class="lbl">${LBL[i]}</span></button>`}).join('');
 show(`${pins}<div class="cblock"><div class="say2">לחצו על כל תחנה שתרצו על מנת לקבל רמז להגעתה</div><img src="photos/${calm()?'search.png':'fly.webp'}" alt="בזיל" onerror="this.onerror=null;this.src='photos/search.png'"></div>`,
 `<button class="cta big"><span>${CAM}</span><span style="text-align:center">מצאתי תחנה!<small>(סריקה / הכנסת קוד)</small></span><span>${PAD}</span></button>`,'hub');
 layout();
 on('.pin',(e)=>{const i=+e.dataset.i;st.done.includes(i)?ask(`<div class="knowtxt"><h2>הידעת?</h2><p>${D(i).done}</p></div>`,[['סגירה']]):ask(`<h2>${NAMES[i]}</h2><p><b>רמז להגעה:</b><br>${D(i).find}</p>`,[['הבנתי']])});
 on('.cta',entry)
}
function byCode(c){const i=S.findIndex(s=>s.code===c);if(i<0)return false;open_(i);return true}
function entry(){
 show(`<h2>הגעתם לתחנה?</h2><p>סרקו את הקוד שעל השלט</p><div id="cam"></div><button id="scan" class="full">📷 פתיחת המצלמה</button><p id="msg" role="status">או הקלידו את 3 הספרות:</p><form id="code"><input inputmode="numeric" maxlength="3" autocomplete="off" enterkeyhint="go" aria-label="קוד תחנה"><button class="cta" disabled>אישור</button></form>`,'<button id="map" class="full">חזרה למפה</button>');
 const msg=t=>$('#msg').textContent=t;
 const inp=$('#code input'),ok=$('#code .cta');
 inp.oninput=()=>{inp.value=inp.value.replace(/\D/g,'');ok.disabled=inp.value.length!==3;msg('או הקלידו את 3 הספרות:')};
 $('#code').onsubmit=e=>{e.preventDefault();if(inp.value.length===3&&!byCode(inp.value))msg('הקוד לא מוכר. בדקו את השלט ונסו שוב.')};
 /* כשהמקלדת של הטלפון נפתחת, השדה והכפתור נשארים גלויים מעליה */
 const vv=window.visualViewport,see=()=>{if(document.activeElement===inp)$('#code').scrollIntoView({block:'center'})};
 if(vv){vv.addEventListener('resize',see);cleanups.push(()=>vv.removeEventListener('resize',see))}
 on('#map',hub);
 on('#scan',async b=>{b.hidden=true;try{scanner=new Html5Qrcode('cam');await scanner.start({facingMode:'environment'},{fps:10,qrbox:220},t=>{let c=t;try{c=new URL(t).searchParams.get('s')}catch(e){}if(!byCode(c))msg('זה לא קוד של תחנה בגינה.')})}catch(e){scanner=null;b.hidden=false;msg('המצלמה לא נפתחה. הקלידו את 3 הספרות:')}})
}
/* מתאים את מסך ההצלחה לגובה הטלפון, כדי שלא יהיה צורך לגלול. מצמצם לפי הסדר ורק כמה שצריך: רווחים, בזיל, מפתח, טקסט */
function fitPrize(){
 const sc=$('.scr.prize');if(!sc)return;
 const set=(gap,bee,kw,fs)=>{sc.dataset.gap=gap;sc.dataset.bee=bee;sc.style.setProperty('--kw',kw+'%');sc.style.setProperty('--fs',fs+'px')};
 const fits=()=>sc.offsetHeight<=innerHeight;
 const steps=[[0,0,28,23],[1,0,28,23],[1,1,28,23],[1,2,28,23]];
 for(let k=26;k>=18;k-=2)steps.push([1,2,k,23]);
 for(let f=22;f>=18;f--)steps.push([1,2,18,f]);
 for(const s of steps){set(...s);if(fits())return}
}
function reward(i,isNew){
 if(isNew&&!st.done.includes(i)){st.done.push(i);save()}
 show(`${bee('win',isNew?'כל הכבוד! מצאתם חלק מפתח!':'את התחנה הזו כבר השלמתם.')}<div class="duo"><div class="card know knowtxt"><div class="khead"><h2>הידעת?</h2>${sayBtn()}</div><p>${D(i).done}</p></div><div class="side">${key(isNew?i:-1)}</div></div>`,
 `<button class="cta">${st.done.length===6?'להשלמת המפתח':'חזרה למפה'}</button>`,'prize');
 fitPrize();addEventListener('resize',fitPrize);cleanups.push(()=>removeEventListener('resize',fitPrize));document.fonts.ready.then(fitPrize);
 on('.cta',hub);bindSay(()=>D(i).done,`${i+1}-fact`)
}
function finish(){
 const x=['יש! המפתח שלם, והגינה תישאר פתוחה! עכשיו אפשר לחזור ולשחק בה. אתם שומרי גינה אלופים!','הצלחתם! ששת החלקים התחברו, והמפתח של הגינה שלם שוב. בדרך גיליתם איך הגינה חיה, נושמת וממחזרת את עצמה. השער יישאר פתוח, ואתם מוזמנים לחזור בכל פעם שתרצו. מעכשיו אתם שומרי הגינה!'][st.track];
 show(`${bee('win',x)}<div class="endkey">${key()}</div>
 <form class="card cert"><h2>התעודה שלכם מוכנה!</h2><label for="name">כתבו שם פרטי לתעודה (נשאר רק בטלפון):</label><input id="name" maxlength="30" autocomplete="off" enterkeyhint="done"><button class="cta">הורדת התעודה</button><p id="msg" role="status"></p></form>
 <button class="cta green" id="diary">יומן הגינה שלי</button>`);
 const inp=$('#name'),b=$('.cert .cta'),msg=t=>$('#msg')&&($('#msg').textContent=t);let busy=false;
 inp.value=certName;b.disabled=!certName.trim();certParts();
 inp.oninput=()=>{certName=inp.value;b.disabled=busy||!certName.trim();msg('')};
 $('#diary').onclick=journal;
 $('.cert').onsubmit=async e=>{
  e.preventDefault();const name=certName.trim();if(busy||!name)return;
  busy=true;b.disabled=true;b.textContent='מכינים את התעודה...';msg('');
  try{await giveCert(await makeCert(name),msg)}catch(q){msg('התעודה לא נשמרה. נסו שוב.')}
  busy=false;b.textContent='הורדת התעודה';b.disabled=!certName.trim()
 };
 const vv=window.visualViewport,see=()=>{if(document.activeElement===inp)b.scrollIntoView({block:'center'})};
 if(vv){vv.addEventListener('resize',see);cleanups.push(()=>vv.removeEventListener('resize',see))}
}
/* ---------- התעודה: נוצרת ברקע ויורדת למכשיר, בלי להופיע במסך ---------- */
let certName='';
const pic=src=>new Promise((ok,no)=>{const i=new Image();i.onload=()=>ok(i);i.onerror=no;i.src=src});
/* certificate.jpg הוא התעודה המעוצבת (2000x1500). המשחק מוסיף עליה רק את השם, מעל הקו, בפונט Assistant */
let certFont;
const loadCertFont=()=>certFont=certFont||Promise.all([['he','U+0590-05FF,U+20AA'],['en','U+0000-00FF,U+2010-2027']].map(([f,r])=>new FontFace('CertName',`url(a/assistant-${f}.woff2)`,{weight:'700',unicodeRange:r}).load().then(x=>document.fonts.add(x)).catch(()=>{}))).then(()=>document.fonts.load('700 96px Assistant','שם abc')).catch(()=>{});
const certParts=()=>Promise.all([pic('photos/certificate.jpg'),Promise.race([loadCertFont(),wait(3000)])]);
async function makeCert(name){
 const [img]=await certParts();
 const draw=img=>new Promise((ok,no)=>{
  const c=document.createElement('canvas'),g=c.getContext('2d'),font=z=>g.font=`700 ${z}px CertName, Assistant, sans-serif`;c.width=2000;c.height=1500;
  g.drawImage(img,0,0,2000,1500);g.direction='rtl';g.textAlign='center';g.fillStyle='#5A2D14';
  let z=100;font(z);while(g.measureText(name).width>660&&z>34)font(z-=2);
  g.fillText(name,1000,944,680);
  c.toBlob(b=>b?ok(b):no(new Error('blob')),'image/jpeg',.93)
 });
 try{return await draw(img)}catch(e){
  /* כשפותחים את המשחק ישירות מהמחשב, הדפדפן חוסם שמירה של תמונה מקובץ. במקרה הזה משתמשים בעותק שב-certificate-copy.js */
  if(!window.CERT_COPY)await new Promise((ok,no)=>{const s=document.createElement('script');s.src='a/certificate-copy.js';s.onload=ok;s.onerror=no;document.head.append(s)});
  return draw(await pic(window.CERT_COPY))
 }
}
async function giveCert(blob,msg){
 const file='תעודת שומרי הגינה.jpg',ua=navigator.userAgent;
 const share=/iP(hone|ad|od)/.test(ua)||(/Mac/.test(ua)&&navigator.maxTouchPoints>1)||/FBA[NV]|Instagram|; wv\)/.test(ua);
 if(share&&navigator.canShare){
  const f=new File([blob],file,{type:'image/jpeg'});
  if(navigator.canShare({files:[f]})){
   msg("בחרו 'שמירת תמונה' כדי לשמור את התעודה");
   try{await navigator.share({files:[f]});return}catch(e){if(e.name==='AbortError'){msg('');return}}
  }
 }
 const a=document.createElement('a'),u=URL.createObjectURL(blob);a.href=u;a.download=file;document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(u),60000);
 msg('התעודה ירדה למכשיר!')
}
function start(){
 const i=S.findIndex(s=>s.code===new URLSearchParams(location.search).get('s'));
 if(i>=0){want=i;history.replaceState(null,'',location.pathname)}
 if(st.track===null)return home();
 i>=0?open_(i):hub()
}
const ASSETS=['bg.jpg','logo.png','hello.png','search.png','task.png','hint.png','win.png','safe.png',...[0,1,2,3,4,5,6].map(i=>`key${i}.png`),...[1,2,3,4,5,6].map(i=>`p${i}.png`)];
function loading(){
 loadClip();if(!calm())new Image().src='photos/fly.webp';
 app.innerHTML='<div class="ld"><div class="ldp"><b>טוען את הגינה...</b><div class="trk" role="progressbar" aria-label="טוען" aria-valuemin="0" aria-valuemax="100"><i></i></div></div></div>';
 const el=$('.ld'),pn=$('.ldp'),fill=$('.trk i'),trk=$('.trk');
 const place=()=>{const W=el.clientWidth,H=el.clientHeight,k=Math.max(W/720,H/1280),ox=(W-720*k)/2,oy=(H-1280*k)/2;Object.assign(pn.style,{left:97*k+ox+'px',top:1066*k+oy+'px',width:526*k+'px',height:176*k+'px'})};
 place();addEventListener('resize',place);
 let got=0;const done=()=>{got++};ASSETS.forEach(f=>{const i=new Image();i.onload=i.onerror=done;i.src='photos/'+f});
 const t0=performance.now();let p=0;
 (function tick(){const t=performance.now()-t0,goal=Math.min(got/ASSETS.length,t/2600);p+=(goal-p)*.12;
  fill.style.width=Math.round(p*100)+'%';trk.setAttribute('aria-valuenow',Math.round(p*100));
  if(p>.985&&got>=ASSETS.length){removeEventListener('resize',place);start()}else requestAnimationFrame(tick)})()
}
loading();
