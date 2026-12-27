/* משימות השטח: שלב התיעוד (צילום / הקלטה / כתיבה / תצפית) ושלב השאלה (בחירה / מיון / התאמה / רצף).
   התוכן עצמו נמצא ב-data.js, האיורים ב-art.js. */
const esc=t=>String(t).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const shuffle=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=Math.random()*(i+1)|0;[a[i],a[j]]=[a[j],a[i]]}return a};
const ICON={
 cam:'<svg viewBox="0 0 48 48" aria-hidden="true"><g stroke="#3E2723" stroke-width="2.4" stroke-linejoin="round"><path d="M6 15h8l4-6h12l4 6h8v25H6Z" fill="#FFCA28"/><circle cx="24" cy="27" r="9" fill="#fff"/><circle cx="24" cy="27" r="5" fill="#4FB0E8"/></g></svg>',
 mic:'<svg viewBox="0 0 48 48" aria-hidden="true"><g stroke="#3E2723" stroke-width="2.4" stroke-linecap="round" fill="none"><path d="M11 23a13 13 0 0026 0M24 36v8M16 44h16"/><rect x="17" y="4" width="14" height="26" rx="7" fill="#FF7A4D"/></g></svg>',
 eye:'<svg viewBox="0 0 48 48" aria-hidden="true"><g stroke="#3E2723" stroke-width="2.4"><path d="M3 24Q24 4 45 24 24 44 3 24Z" fill="#fff"/><circle cx="24" cy="24" r="9" fill="#66BB6A"/><circle cx="24" cy="24" r="4" fill="#3E2723"/></g></svg>',
 say:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9.500v5h3.500L12 19V5L7.500 9.500Z" fill="#fff"/><path d="M15 9q2 3 0 6M18 6.500q4 5.500 0 11" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round"/></svg>'
};
let cleanups=[];
function leaveMission(){cleanups.splice(0).forEach(f=>f());hush()}

/* ---------- הקראה קולית (מסלול צעירים) ---------- */
try{speechSynthesis.getVoices()}catch(e){}
const sayBtn=()=>st.track===0?`<button class="say-btn" aria-label="הקראה בקול">${ICON.say}</button>`:'';
/* מנגן את ההקלטה מ-a/audio. אם הקובץ חסר או לא נטען, המכשיר מקריא את הטקסט בעצמו */
let track=null;
function hush(){if(track){track.pause();track=null}try{speechSynthesis.cancel()}catch(e){}app.querySelectorAll('.say-btn.on').forEach(b=>b.classList.remove('on'))}
function bindSay(text,file){
 const b=app.querySelector('.say-btn');if(!b)return;
 const au=new Audio();au.preload='auto';au.src=`a/audio/${file}.mp3`;
 let bad=false;
 const speak=()=>{
  if(!('speechSynthesis' in window)){b.classList.remove('on');b.hidden=true;return}
  const vs=speechSynthesis.getVoices(),v=vs.find(x=>/^(he|iw)/i.test(x.lang));
  if(vs.length&&!v){b.classList.remove('on');return ask('<p>אין במכשיר הזה קול בעברית. בקשו ממבוגר להקריא לכם.</p>',[['הבנתי']])}
  const u=new SpeechSynthesisUtterance(text());u.lang='he-IL';u.rate=.9;if(v)u.voice=v;
  u.onend=u.onerror=()=>b.classList.remove('on');b.classList.add('on');speechSynthesis.speak(u)
 };
 au.onended=()=>{if(track===au)hush()};
 au.onerror=()=>{bad=true;if(track===au){track=null;speak()}};
 b.onclick=()=>{
  if(b.classList.contains('on'))return hush();
  hush();if(bad)return speak();
  track=au;b.classList.add('on');au.currentTime=0;
  au.play().catch(()=>{if(track===au&&!bad){track=null;speak()}})
 }
}

/* ---------- שלב 1: משימת השטח והתיעוד ---------- */
const getLog=i=>(st.log&&st.log[i])||{};
function setLog(i,k,v){
 st.log=st.log||{};const was={...getLog(i)},n={...was};if(v)n[k]=v;else delete n[k];
 st.log[i]=n;if(save())return true;
 st.log[i]=was;save();return false
}
function open_(i){
 want=null;
 if(st.done.includes(i))return reward(i);
 const d=D(i),c=d.cap;
 show(`<h2 class="ribbon has-say"><span>תחנה ${i+1}: ${S[i].name}</span>${sayBtn()}</h2>
 <div class="bee"><img src="photos/${i===3?'safe':'task'}.png" alt="בזיל"><p><b class="tag">משימת שטח</b>${d.task}</p></div>
 ${c.timer?timerHTML(c):''}
 <section class="card cap"><h3>${c.ask}</h3>${c.opt?'<span class="opt-tag">לא חובה</span>':''}
 ${c.photo?'<div id="photo"></div>':''}${c.voice?'<div id="voice"></div>':''}${c.text?textHTML(i,c):''}
 ${c.photo||c.voice?'<small class="priv">נשמר רק בטלפון הזה</small>':''}</section><p id="note" role="status"></p>`,
 '<div class="qfoot"><button id="map">חזרה למפה</button><button class="cta">ביצענו! לשאלה</button></div>');
 bindSay(()=>`משימת שטח. ${d.task} ${c.ask}`,`${i+1}-task`);
 if(c.timer)bindTimer(c);if(c.photo)photo(i);if(c.voice)voice(i,c.voice);if(c.text)text(i);
 let asked=false;
 on('#map',hub);
 on('.cta',b=>{
  const l=getLog(i);
  if(!c.opt&&!asked&&!l.text&&!l.audio){
   asked=true;b.textContent='המשך לשאלה';
   $('#note').textContent=c.text?'עוד לא כתבתם תשובה. רוצים להוסיף?':'עוד לא הקלטתם. רוצים לנסות?';
   const t=$('.cap textarea');if(t)t.focus();return
  }
  question(i)
 })
}
/* כתיבה */
const textHTML=(i,c)=>`<textarea rows="2" maxlength="160" aria-label="${esc(c.ask)}" placeholder="כותבים כאן...">${esc(getLog(i).text||'')}</textarea>${c.chips?`<div class="quick">${c.chips.map(([w,k])=>`<button data-w="${w}">${k?`<i style="background:${k}"></i>`:''}${w}</button>`).join('')}</div>`:''}`;
function text(i){
 const t=$('.cap textarea'),list=()=>t.value.split(',').map(x=>x.trim()).filter(Boolean);
 const mark=()=>app.querySelectorAll('.quick button').forEach(b=>{const s=list().includes(b.dataset.w);b.classList.toggle('sel',s);b.setAttribute('aria-pressed',s)});
 t.oninput=()=>{setLog(i,'text',t.value.trim());mark()};
 on('.quick button',b=>{const a=list(),w=b.dataset.w;t.value=(a.includes(w)?a.filter(x=>x!==w):[...a,w]).join(', ');t.oninput()});
 mark()
}
/* צילום: התמונה מוקטנת ונשמרת במכשיר בלבד */
function photo(i){
 const box=$('#photo'),src=getLog(i).photo;
 box.innerHTML=`${src?`<img class="shot" src="${src}" alt="התמונה שצילמתם">`:''}<label class="capbtn">${ICON.cam}<span>${src?'לצלם שוב':'לצלם תמונה'}</span><input type="file" accept="image/*" capture="environment"></label><p class="err" role="status"></p>`;
 box.querySelector('input').onchange=e=>{
  const f=e.target.files[0];if(!f)return;
  const err=()=>{const p=box.querySelector('.err');if(p)p.textContent='התמונה לא נשמרה. נסו שוב, או המשיכו בלעדיה.'};
  const im=new Image(),u=URL.createObjectURL(f);
  im.onerror=()=>{URL.revokeObjectURL(u);err()};
  im.onload=()=>{
   const k=Math.min(1,640/Math.max(im.width,im.height)),cv=document.createElement('canvas');
   cv.width=Math.round(im.width*k);cv.height=Math.round(im.height*k);cv.getContext('2d').drawImage(im,0,0,cv.width,cv.height);URL.revokeObjectURL(u);
   if(!setLog(i,'photo',cv.toDataURL('image/jpeg',.72)))return err();
   if(box.isConnected)photo(i)
  };im.src=u
 }
}
/* הקלטת קול קצרה */
function voice(i,max,msg=''){
 const box=$('#voice'),src=getLog(i).audio;let live=true;cleanups.push(()=>{live=false});
 box.innerHTML=`${src?`<audio controls src="${src}"></audio>`:''}<button class="capbtn rec">${ICON.mic}<span>${src?'להקליט שוב':`להקליט (עד ${max} שניות)`}</span></button><p class="err" role="status">${msg}</p>`;
 const b=box.querySelector('.rec');
 b.onclick=async()=>{
  hush();let s;b.disabled=true;
  try{s=await navigator.mediaDevices.getUserMedia({audio:true})}catch(e){if(live)voice(i,max,'המיקרופון לא נפתח. ספרו בקול לחברים והמשיכו.');return}
  const off=()=>s.getTracks().forEach(t=>t.stop());
  if(!live||!box.isConnected)return off();
  let m;try{m=new MediaRecorder(s,{audioBitsPerSecond:24000})}catch(e){off();return voice(i,max,'הדפדפן הזה לא מקליט. ספרו בקול לחברים והמשיכו.')}
  const parts=[];let left=max;
  const lab=()=>b.querySelector('span').textContent=`מקליטים... ${left} (לחצו לסיום)`;
  const end=()=>{clearInterval(t);if(m.state!=='inactive')m.stop()};
  const t=setInterval(()=>{left--;left>0?lab():end()},1000);
  cleanups.push(end);
  m.ondataavailable=e=>e.data.size&&parts.push(e.data);
  m.onstop=()=>{off();if(!live)return;const fr=new FileReader();fr.onload=()=>{if(!live)return;const ok=setLog(i,'audio',fr.result);voice(i,max,ok?'':'ההקלטה לא נשמרה. נסו הקלטה קצרה יותר.')};fr.readAsDataURL(new Blob(parts,{type:m.mimeType}))};
  m.start();b.disabled=false;b.classList.add('on');lab();b.onclick=end
 }
}
/* תצפית שקטה עם שעון */
const timerHTML=c=>`<section class="card watch"><div class="dial"><svg viewBox="0 0 100 100" aria-hidden="true"><circle cx="50" cy="50" r="43"/><circle class="arc" cx="50" cy="50" r="43" pathLength="100"/></svg><b>${c.timer}</b></div><div><h3>תצפית שקטה</h3><button id="watch">${ICON.eye}<span>מתחילים</span></button></div></section>`;
function bindTimer(c){
 const b=$('#watch'),n=$('.dial b'),arc=$('.arc');let t;cleanups.push(()=>clearInterval(t));
 b.onclick=()=>{
  clearInterval(t);const t0=Date.now();b.disabled=true;b.querySelector('span').textContent='ששש... מסתכלים';
  t=setInterval(()=>{
   const left=Math.max(0,c.timer-(Date.now()-t0)/1000);n.textContent=Math.ceil(left);arc.style.strokeDashoffset=100*(1-left/c.timer);
   if(!left){clearInterval(t);n.textContent='✓';b.disabled=false;b.querySelector('span').textContent='תצפית נוספת';$('.watch h3').textContent='כל הכבוד! מה ראיתם?';navigator.vibrate&&navigator.vibrate(200)}
  },200)
 }
}
/* ---------- יומן הגינה: מסך נפרד שנפתח ממסך הסיום ---------- */
const PLAY='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 4.500v15l13-7.500z" fill="#fff"/></svg>',STOP='<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="5.500" y="5.500" width="13" height="13" rx="2" fill="#fff"/></svg>';
function journal(){
 const L=S.map((s,i)=>[i,getLog(i)]).filter(([,l])=>l.text||l.photo||l.audio);
 show(`<h2 class="ribbon">יומן הגינה שלי</h2>${L.map(([i,l])=>`<section class="card page"><h3><img src="photos/p${i+1}.png" alt="">${S[i].name}</h3>
 ${l.photo?`<img class="photo" src="${esc(l.photo)}" alt="התמונה שצילמתם בתחנה ${esc(S[i].name)}">`:''}
 ${l.audio?`<button class="play" data-i="${i}" aria-label="ההקלטה שלכם מתחנה ${esc(S[i].name)}"><i>${PLAY}</i><span>להשמיע את ההקלטה</span></button>`:''}
 ${l.text?`<p class="wrote"><b>${esc(D(i).cap.ask)}</b>${esc(l.text)}</p>`:''}</section>`).join('')||bee('hint','היומן עדיין ריק. במשחק הבא אפשר לצלם, להקליט ולכתוב בתחנות!')}<p id="msg" role="status"></p>`,
 '<button class="cta green">חזרה למסך הסיום</button>');
 on('.cta',finish);
 let au=null,cur=null;
 const stop=()=>{if(au){au.pause();au=null}if(cur){cur.classList.remove('on');cur.querySelector('i').innerHTML=PLAY;cur.querySelector('span').textContent='להשמיע את ההקלטה';cur=null}};
 cleanups.push(stop);
 on('.play',b=>{
  const same=cur===b;stop();$('#msg').textContent='';if(same)return;
  const x=au=new Audio(getLog(+b.dataset.i).audio);cur=b;b.classList.add('on');b.querySelector('i').innerHTML=STOP;b.querySelector('span').textContent='לעצור';
  x.onended=()=>au===x&&stop();
  const bad=()=>{if(au===x){stop();$('#msg').textContent='ההקלטה לא מתנגנת בטלפון הזה.'}};x.onerror=bad;x.play().catch(bad)
 })
}

/* ---------- בזיל חוגגת אחרי תשובה נכונה ----------
   בזיל קופצת בגדול על מסך התשובה. המסך מתחלף מאחורי מעטה רך, והיא קטנה אל המקום שלה במסך ההצלחה */
const ready=f=>{const m=new Image();m.src=`photos/${f}.png`;return m.decode?m.decode().catch(()=>{}):Promise.resolve()};
const wait=ms=>new Promise(r=>setTimeout(r,ms));
async function celebrate(next){
 let live=true;cleanups.push(()=>{live=false});
 if(calm()){await wait(900);if(live)next();return}
 const box=document.createElement('div');box.className='fly';box.setAttribute('aria-hidden','true');
 box.innerHTML='<div class="veil"></div><img src="photos/win.png" alt="">';
 const veil=box.firstChild,big=box.lastChild,drop=()=>box.remove();
 cleanups.push(drop);document.body.append(box);
 big.animate([{transform:'scale(.2)',opacity:0},{transform:'scale(1.1)',opacity:1,offset:.6},{transform:'scale(1)',opacity:1}],{duration:380,easing:'ease-out'});
 await wait(850);if(!live)return;
 veil.animate([{opacity:0},{opacity:1}],{duration:180,fill:'forwards'});
 await wait(200);if(!live)return;
 /* המסך מתחלף כשהמעטה אטום, ובזיל הגדולה נשארת מעליו */
 cleanups=cleanups.filter(f=>f!==drop);next();cleanups.push(drop);
 const slot=app.querySelector('.bee img');if(!slot)return drop();
 slot.style.visibility='hidden';app.querySelector('.scr').classList.add('landing');
 await Promise.race([slot.decode?slot.decode().catch(()=>{}):0,wait(200)]);
 if(!slot.isConnected)return drop();
 const f=big.getBoundingClientRect(),t=slot.getBoundingClientRect(),k=t.width/f.width;
 veil.animate([{opacity:1},{opacity:0}],{duration:320,fill:'forwards',easing:'ease-out'});
 const go=big.animate([{transform:'none'},{transform:`translate(${t.x+t.width/2-f.x-f.width/2}px,${t.y+t.height/2-f.y-f.height/2}px) scale(${k})`}],{duration:560,fill:'forwards',easing:'cubic-bezier(.45,0,.2,1)'});
 go.onfinish=()=>{slot.style.visibility='';drop()}
}

/* ---------- שלב 2: השאלה ---------- */
function question(i){
 ['win','key0',`key${i+1}`].forEach(ready);
 const d=D(i),Q={mc:qChoice,sort:qSort,match:qMatch,seq:qSeq}[d.type](d);
 show(`<div class="card qcard"><h2>${d.q}</h2>${sayBtn()}</div>${Q.html}`,
 '<div id="help" role="status"></div><div class="qfoot"><button id="hint">💡 צריכים רמז?</button><button class="cta">בדיקת תשובה</button></div>');
 const help=$('#help'),say=(x,pic='hint')=>{help.innerHTML=x?`<div class="bee"><img src="photos/${pic}.png" alt="בזיל"><p>${x}<small class="ok">הבנתי ✓</small></p></div>`:''};
 help.onclick=()=>say('');
 bindSay(()=>d.q+' '+Q.read(),`${i+1}-question`);
 on('#hint',()=>say(help.innerHTML?'':d.help));
 Q.bind(()=>say(''));
 /* במסכים נמוכים גוללים מעבר לסרגל העליון, כדי שכל אזור הגרירה ייראה */
 scrollTo(0,Math.max(0,$('.scr main').offsetTop-8));
 on('.cta',b=>{
  const r=Q.check();
  if(r.ok){
   b.disabled=true;$('#hint').disabled=true;say('');$('.scr main').classList.add('won');
   celebrate(()=>reward(i,true));return
  }
  /* צעירים: הרמז קופץ מיד אחרי טעות. בוגרים: רק אם ביקשו */
  say(r.msg+(r.wrong&&st.track===0?' '+d.help:''))
 })
}
/* בחירה מרובה, עם איור לכל תשובה במסלול הצעירים */
function qChoice(d){
 const order=shuffle(d.opts.map((x,n)=>n));let pick=null;
 return{
  html:`<div class="opts">${order.map((n,k)=>`<button class="opt ${d.art?'pic':''}" data-n="${n}" aria-pressed="false">${d.art?art(d.art[n]):`<i>${'אבג'[k]}</i>`}<span>${d.opts[n]}</span></button>`).join('')}</div>`,
  read:()=>order.map((n,k)=>`תשובה ${k+1}: ${d.opts[n]}.`).join(' '),
  bind(clear){on('.opt',e=>{pick=+e.dataset.n;clear();app.querySelectorAll('.opt').forEach(o=>{o.classList.toggle('sel',o===e);o.setAttribute('aria-pressed',o===e)})})},
  check(){
   if(pick===null)return{msg:'בחרו קודם תשובה אחת.'};
   const o=app.querySelector(`.opt[data-n="${pick}"]`);
   if(pick===d.ok){o.classList.add('good');return{ok:true}}
   o.disabled=true;o.classList.remove('sel');o.classList.add('bad');pick=null;
   return{wrong:true,msg:st.track?'לא בדיוק. נסו תשובה אחרת.':'כמעט!'}
  }
 }
}
/* כרטיס מאויר שאפשר לגרור, או ללחוץ עליו ואז על היעד */
const cardHTML=(it,n)=>`<button class="it" data-i="${n}" aria-pressed="false">${art(it[2])}<span>${it[0]}</span></button>`;
function dnd(drop,clear){
 let pick=null;
 const choose=c=>{pick=c;app.querySelectorAll('.it').forEach(o=>{o.classList.toggle('sel',o===c);o.setAttribute('aria-pressed',o===c)});app.querySelectorAll('.drop').forEach(z=>z.classList.toggle('ready',!!c))};
 const put=(c,z)=>{choose(null);drop(c,z);c.classList.remove('plop');void c.offsetWidth;c.classList.add('plop')};
 app.querySelectorAll('.it').forEach(c=>{
  let dragged=false;
  c.onpointerdown=e=>{
   if(c.disabled||e.button)return;
   dragged=false;clear();
   const x=e.clientX,y=e.clientY;let g,over=null;c.setPointerCapture(e.pointerId);
   const end=()=>{c.onpointermove=c.onpointerup=c.onpointercancel=null;g&&g.remove();c.classList.remove('lift');over&&over.classList.remove('over');cleanups=cleanups.filter(f=>f!==end)};
   cleanups.push(end);
   c.onpointermove=m=>{
    if(!g){if(Math.hypot(m.clientX-x,m.clientY-y)<8)return;dragged=true;choose(null);g=document.createElement('div');g.className='ghost itghost';g.innerHTML=c.querySelector('.art').outerHTML;document.body.append(g);c.classList.add('lift')}
    g.style.left=m.clientX+'px';g.style.top=m.clientY+'px';
    const el=document.elementFromPoint(m.clientX,m.clientY),z=el&&el.closest('.drop');
    if(z!==over){over&&over.classList.remove('over');z&&z.classList.add('over');over=z}
   };
   c.onpointercancel=end;
   c.onpointerup=()=>{const z=over;end();if(dragged)put(c,z)}
  };
  c.onclick=e=>{
   e.stopPropagation();if(dragged){dragged=false;return}
   clear();const z=c.closest('.drop');
   if(pick&&pick!==c&&z)return put(pick,z);
   if(z&&!pick)return put(c,null);
   choose(pick===c?null:c)
  }
 });
 app.querySelectorAll('.drop').forEach(z=>{z.onclick=()=>pick&&put(pick,z);z.onkeydown=e=>{if((e.key==='Enter'||e.key===' ')&&e.target===z&&pick){e.preventDefault();put(pick,z)}}})
}
const toTray=c=>$(`.tray [data-home="${c.dataset.i}"]`).append(c);
const trayHTML=(items,order)=>`<div class="tray n${items.length}">${order.map(n=>`<div class="home-slot" data-home="${n}">${cardHTML(items[n],n)}</div>`).join('')}</div>`;
/* מיון: לקומפוסטר נכנסים רק הפריטים המותרים */
function qSort(d){
 const order=shuffle(d.items.map((x,n)=>n));
 return{
  html:`<div class="stage"><div class="buddy"><img src="photos/hello.png" alt="בזיל"><p>${d.say}</p></div><div class="drop bin-drop" role="button" tabindex="0" aria-label="הקומפוסטר">${COMPOSTER}<div class="soil"></div></div></div>${trayHTML(d.items,order)}`,
  read:()=>order.map(n=>d.items[n][0]).join(', ')+'.',
  bind(clear){dnd((c,z)=>{z?$('.soil').append(c):toTray(c)},clear)},
  check(){
   const inn=[...app.querySelectorAll('.soil .it')];
   if(!inn.length)return{msg:'גררו קודם משהו אל הקומפוסטר.'};
   const bad=inn.filter(c=>!d.items[c.dataset.i][1]);
   if(bad.length){bad.forEach(c=>{toTray(c);c.disabled=true;c.classList.add('bad')});return{wrong:true,msg:`אופס, ${bad.map(c=>d.items[c.dataset.i][0]).join(' ו')} לא לקומפוסטר.`}}
   if(inn.length<d.items.filter(x=>x[1]).length)return{msg:'מצוין עד עכשיו! נשארו עוד דברים מהטבע.'};
   return{ok:true}
  }
 }
}
/* התאמה: כל פריט מאויר למקום שלו */
function qMatch(d){
 const order=shuffle(d.items.map((x,n)=>n)),zo=shuffle(d.zones.map((x,n)=>n));
 return{
  html:`<div class="rows">${zo.map(k=>`<div class="row drop" data-z="${k}" role="button" tabindex="0" aria-label="${esc(d.zones[k])}"><div class="slot"></div><div class="role">${art(d.zart[k])}<span>${d.zones[k]}</span></div></div>`).join('')}</div>${trayHTML(d.items,order)}`,
  read:()=>'הפריטים: '+order.map(n=>d.items[n][0]).join(', ')+'. המקומות: '+zo.map(k=>d.zones[k]).join(', ')+'.',
  bind(clear){dnd((c,z)=>{
   if(!z||z.classList.contains('good'))return toTray(c);
   const s=z.querySelector('.slot'),old=s.querySelector('.it');if(old&&old!==c)toTray(old);s.append(c)
  },clear)},
  check(){
   const rows=[...app.querySelectorAll('.row')];
   if(rows.some(r=>!r.querySelector('.it')))return{msg:'עוד לא שיבצתם את כל הפריטים.'};
   let bad=0;
   rows.forEach(r=>{const c=r.querySelector('.it');if(d.items[c.dataset.i][1]===+r.dataset.z){r.classList.add('good');c.disabled=true}else{bad++;toTray(c)}});
   return bad?{wrong:true,msg:'כמעט! מה שלא התאים חזר למטה.'}:{ok:true}
  }
 }
}
/* רצף: גוררים שורה למעלה או למטה, או משתמשים בחצים */
function qSeq(d){
 let order;do order=shuffle(d.items.map((x,n)=>n));while(order.every((n,k)=>d.items[n][1]===k));
 const rows=()=>[...app.querySelectorAll('.step')];
 const num=()=>rows().forEach((r,k,a)=>{r.querySelector('.num').textContent=k+1;r.querySelector('.up').disabled=!k;r.querySelector('.down').disabled=k===a.length-1});
 return{
  html:`<p class="how">גררו את השלבים למעלה או למטה, או השתמשו בחצים.</p><div class="steps">${order.map(n=>`<div class="step" data-i="${n}"><b class="num"></b>${art(d.items[n][2])}<span>${d.items[n][0]}</span><div class="ar"><button class="up" aria-label="להעלות: ${esc(d.items[n][0])}">▲</button><button class="down" aria-label="להוריד: ${esc(d.items[n][0])}">▼</button></div></div>`).join('')}</div>`,
  read:()=>rows().map(r=>d.items[r.dataset.i][0]).join('. '),
  bind(clear){
   num();
   const touch=()=>{clear();rows().forEach(r=>r.classList.remove('good','miss'))};
   rows().forEach(r=>{
    r.querySelector('.up').onclick=e=>{touch();const p=r.previousElementSibling;p&&p.before(r);num();e.currentTarget.focus()};
    r.querySelector('.down').onclick=e=>{touch();const p=r.nextElementSibling;p&&p.after(r);num();e.currentTarget.focus()};
    r.onpointerdown=e=>{
     if(e.button||e.target.closest('.ar'))return;
     touch();r.setPointerCapture(e.pointerId);r.classList.add('held');let y0=e.clientY;
     r.onpointermove=m=>{
      let dy=m.clientY-y0;const p=r.previousElementSibling,n=r.nextElementSibling,top=r.offsetTop;
      if(p&&dy<-p.offsetHeight*.55)p.before(r);else if(n&&dy>n.offsetHeight*.55)n.after(r);
      if(r.offsetTop!==top){y0+=r.offsetTop-top;dy=m.clientY-y0;num();if(!r.hasPointerCapture(m.pointerId))try{r.setPointerCapture(m.pointerId)}catch(x){}}
      r.style.transform=`translateY(${dy}px)`
     };
     r.onpointerup=r.onpointercancel=()=>{r.onpointermove=r.onpointerup=r.onpointercancel=null;r.style.transform='';r.classList.remove('held')}
    }
   })
  },
  check(){
   let bad=0;rows().forEach((r,k)=>{const ok=d.items[r.dataset.i][1]===k;r.classList.toggle('good',ok);r.classList.toggle('miss',!ok);if(!ok)bad++});
   return bad?{wrong:true,msg:bad===d.items.length?'עוד לא. נסו סדר אחר.':'כמעט! השלבים הירוקים במקום. שנו את האחרים.'}:{ok:true}
  }
 }
}
