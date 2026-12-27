/* ספריית האיורים של משימות השטח. כל איור הוא SVG בריבוע 100x100; שימוש: art('banana') */
const ART=(()=>{
const g=(x,y,s,r,b)=>`<g transform="translate(${x} ${y}) rotate(${r||0}) scale(${s||1})">${b}</g>`;
const p=(d,f,x='')=>`<path d="${d}" fill="${f||'none'}" ${x}/>`;
const c=(x,y,r,f,e='')=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${f}" ${e}/>`;
const el=(x,y,a,b,f,e='')=>`<ellipse cx="${x}" cy="${y}" rx="${a}" ry="${b}" fill="${f}" ${e}/>`;
const r=(x,y,w,h,rx,f,e='')=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" fill="${f}" ${e}/>`;
const N='stroke="none"',T='stroke-width="1.6"';
const G='#66BB6A',GD='#388E3C',GL='#A5D6A7',W='#B97A3F',WL='#D9A066',WD='#8A5528',SO='#6D4530',SL='#8D6145',Y='#FFCA28',O='#F08A2C',R='#E5503C',B='#8FD3F4';
const leaf=(x,y,s,a,f=G)=>g(x,y,s,a,p('M0 15C-13 5-10-10 0-17 10-10 13 5 0 15Z',f)+p('M0 20V-8M0 6l5-5M0 1l-5-5','',T));
const flower=(x,y,s,f,m=Y)=>g(x,y,s,0,[0,60,120,180,240,300].map(a=>`<ellipse cx="0" cy="-8" rx="5" ry="7" fill="${f}" transform="rotate(${a})"/>`).join('')+c(0,0,4.6,m));
const stem=(x,y,h)=>p(`M${x} ${y}V${y-h}`,'',`stroke="${GD}" stroke-width="3.6"`);
const plant=(x,y,h,s,f)=>stem(x,y,h)+leaf(x+6,y-h*.35,.45,60)+leaf(x-6,y-h*.25,.45,-60)+flower(x,y-h,s,f);
const drop=(x,y,s=1)=>g(x,y,s,0,p('M0-9C6-2 7 2 7 4A7 7 0 01-7 4C-7 2-6-2 0-9Z','#4FC3F7')+p('M-3 4a3 3 0 003 3','','stroke="#fff" stroke-width="1.8"'));
const sun=(x,y,s=1)=>g(x,y,s,0,[0,45,90,135,180,225,270,315].map(a=>`<path d="M0-16V-22" transform="rotate(${a})" stroke="#F59E0B" stroke-width="4"/>`).join('')+c(0,0,12,Y));
const face=(x,y,s=1)=>g(x,y,s,0,c(-5,0,1.8,'#3E2723',N)+c(5,0,1.8,'#3E2723',N)+p('M-4 4q4 4 8 0','',T)+c(-9,4,2.2,'#F48FB1',N)+c(9,4,2.2,'#F48FB1',N));
const bee=(x,y,s=1,a=0)=>g(x,y,s,a,el(3,-13,6,10,'#D6F0FB','transform="rotate(24 3 -13)"')+el(11,-10,5,8,'#D6F0FB','transform="rotate(50 11 -10)"')+el(5,0,14,10,Y)+p('M5-10q4 10 0 20M12-8q3 8 0 16','','stroke-width="4"')+p('M19 0l5 1','')+c(-9,-2,9,Y)+p('M-13-10q-2-7-7-7M-7-11q0-6-3-9','',T)+c(-12,-3,1.9,'#3E2723',N)+c(-6,-3,1.9,'#3E2723',N)+p('M-12 1q3 4 6 0','',T)+c(-15,1,2,'#F7A072',N)+c(-3,1,2,'#F7A072',N));
const lady=(x,y,s=1,a=0)=>g(x,y,s,a,p('M-9 5l-4 4M0 7v5M9 5l4 4','')+c(-12,-1,5.5,'#3E2723')+p('M-13-6q-1-5-5-6M-10-6q1-5-1-7','',T)+el(1,-1,12,9,R)+p('M1-10V8','',T)+c(-4,-4,2,'#3E2723',N)+c(6,-4,2,'#3E2723',N)+c(-3,3,1.8,'#3E2723',N)+c(6,3,1.8,'#3E2723',N)+c(-14,-2,1.3,'#fff',N));
const worm=(x,y,s=1)=>g(x,y,s,0,p('M14 6C8 12 2 2-4 6-9 9-9-1-9-7','',`stroke="#3E2723" stroke-width="11.5"`)+p('M14 6C8 12 2 2-4 6-9 9-9-1-9-7','',`stroke="#F4978E" stroke-width="7.5"`)+c(-11,-8,1.2,'#3E2723',N)+c(-7,-8,1.2,'#3E2723',N)+p('M-11-5q2 2 4 0','','stroke-width="1.2"'));
const tree=(x,y,s=1,f=G)=>g(x,y,s,0,p('M-7 0C-4-12-5-20-6-30H7C5-20 5-12 9 0Z',W)+p('M0-28c-22 6-34-8-26-20-6-16 10-24 18-20 8-12 26-6 26 6 14 2 14 22 2 26-4 8-12 10-20 8Z',f)+p('M-14-50q4 5 9 2M6-58q5 4 9 0M0-40q5 4 10 0','',`stroke="${GD}" stroke-width="2.4"`));
const soil=(y=78)=>p(`M4 96V${y+6}Q16 ${y-4} 30 ${y+2}T58 ${y}T84 ${y+1}Q94 ${y} 96 ${y+6}V96Z`,SO)+c(20,y+11,2,SL,N)+c(46,y+10,2.4,SL,N)+c(74,y+12,2,SL,N);
const grass=(y=84)=>p(`M3 96V${y+3}Q50 ${y-7} 97 ${y+3}V96Z`,G);
const pallet=(x,y,w)=>r(x,y+11,9,9,1,WD)+r(x+w/2-4.5,y+11,9,9,1,WD)+r(x+w-9,y+11,9,9,1,WD)+r(x-3,y+19,w+6,6,2,W)+r(x-3,y+4,w+6,8,2,WL);
const can=f=>p('M34 42H70L74 86H30Z',f)+p('M68 48C92 40 94 72 73 74','','stroke-width="5"')+p('M34 60L14 36','',`stroke="#3E2723" stroke-width="10"`)+p('M34 60L14 36','',`stroke="${f}" stroke-width="5.5"`)+p('M4 38L19 25 23 31 9 44Z',f)+p('M40 42C40 22 64 22 64 42','','stroke-width="4.5"')+p('M39 50l-2 26','','stroke="#ffffffaa" stroke-width="4"');
const rake=()=>r(46,4,7,58,3,WL)+p('M22 72Q50 52 78 72','','stroke="#3E2723" stroke-width="9"')+p('M22 72Q50 52 78 72','',`stroke="#78B85A" stroke-width="5"`)+[22,33,44,56,67,78].map((x,i)=>p(`M${x} ${[72,66,63,63,66,72][i]}v22`,'','stroke-width="4.2"')).join('');
const trowel=()=>r(44,4,12,32,6,R)+r(47,34,6,14,1,'#B0BEC5')+p('M34 50Q50 42 66 50C68 72 60 88 50 96 40 88 32 72 34 50Z','#CFD8DC')+p('M50 54V82','','stroke="#90A4AE" stroke-width="3"');
const hand=(x,y,s=1,a=0)=>g(x,y,s,a,p('M-14 10V-4q0-4 4-4t4 4V-14q0-4 4-4t4 4V-2q0-4 4-4t4 4v2q0-3 3.500-3t3.500 4V12Q14 22 4 22H-4Q-14 20-14 10Z','#F6C7A0'));
const no=(x,y,s=1)=>g(x,y,s,0,c(0,0,9,'#fff')+p('M-4-4l8 8M4-4l-8 8','',`stroke="${R}" stroke-width="4"`));
const house=()=>p('M14 46L50 14 86 46V92H14Z',W)+p('M6 48L50 8 94 48','','stroke="#3E2723" stroke-width="11"')+p('M6 48L50 8 94 48','',`stroke="${R}" stroke-width="6"`);
const bamboo=(x,y)=>c(x,y,5.4,'#F0D9A0')+c(x,y,2.3,'#3E2723',N);
const A={
/* קומפוסטר – צעירים */
banana:p('M46 14l9-1 3 12C70 34 88 46 94 66 80 70 66 60 57 46 58 64 54 82 40 92 32 78 36 58 42 44 34 58 20 68 6 66 10 48 28 36 46 27Z',Y)+p('M46 14l9-1 1 7-9 1Z',WD)+p('M54 30C66 38 78 50 84 62M48 34C48 52 46 70 41 82M42 32C32 40 20 50 14 60','','stroke="#FFF3C4" stroke-width="4"')+p('M46 27c4 3 9 2 12-2','',T),
leavesdry:leaf(32,36,1.35,-28,O)+leaf(68,38,1.25,32,'#D9662B')+leaf(50,68,1.35,78,'#C98F35'),
apple:p('M28 26Q50 36 72 26C80 34 74 40 64 44 58 52 58 60 66 66 78 72 76 84 66 90Q50 96 34 90C24 84 22 72 34 66 42 60 42 52 36 44 26 40 20 34 28 26Z','#FFF1CE')+p('M28 26C30 14 44 16 50 21 56 16 70 14 72 26 64 35 36 35 28 26Z',R)+p('M28 82Q50 92 72 82C72 90 62 95 50 94 38 95 28 90 28 82Z',R)+p('M50 22C50 14 52 9 56 6','','stroke-width="4"')+leaf(68,10,.6,70)+el(46,57,2.6,4.4,WD)+el(55,57,2.6,4.4,WD),
bottle:r(42,4,16,9,2,'#2F86D6')+p('M44 13H56V22C68 28 69 34 69 42V88Q69 96 61 96H39Q31 96 31 88V42C31 34 32 28 44 22Z','#CBEBFA')+r(31,46,38,22,0,'#4AA3E8')+p('M38 36V90','','stroke="#fff" stroke-width="4"')+p('M31 76H69M31 84H69','',T+' stroke="#7DB9D8"'),
bag:p('M22 12Q28 8 33 12V30Q50 40 67 30V12Q72 8 78 12L84 88Q50 100 16 88Z','#E6F2F8')+p('M34 48L30 84M50 46V70M66 46L71 82M42 60L40 88','','stroke="#A9C9D9" stroke-width="2.6"'),
/* עצים – בוגרים */
roots:p('M4 34Q50 24 96 34V96H4Z',SO,'stroke-width="2"')+p('M3 34Q50 22 97 34','',`stroke="${GD}" stroke-width="7"`)+(q=>q.replace(/@/g,'stroke="#3E2723" stroke-width="10"')+q.replace(/@/g,`stroke="${WL}" stroke-width="5.500"`))(p('M50 10V46M50 42C50 60 46 74 52 90M50 44C40 56 28 58 16 78M50 44C62 56 72 56 86 74M36 57C36 68 32 76 34 86M66 56C66 68 70 76 68 86','','@')),
trunk:p('M34 96C42 80 40 56 38 34L14 14 22 8 42 22 46 4H58L58 24 80 10 87 17 62 40C60 60 60 80 70 96Z',W)+p('M48 44V86M54 56V74','',`stroke="${WD}" stroke-width="3"`)+el(50,62,5,8,WD)+leaf(14,12,.5,-50)+leaf(88,12,.5,50),
leaves:p('M4 64C34 58 60 46 92 22','',`stroke="#3E2723" stroke-width="7"`)+p('M4 64C34 58 60 46 92 22','',`stroke="${W}" stroke-width="3.500"`)+leaf(26,38,1.1,-18)+leaf(58,27,1.1,-12,'#81C784')+leaf(40,76,1.1,150,'#81C784')+leaf(72,62,1.1,138)+leaf(88,20,.8,50),
sip:soil(52)+drop(26,28,1.4)+drop(52,20,1.6)+drop(76,30,1.4)+p('M50 50V88M50 60L30 80M50 60L72 80','',`stroke="${WL}" stroke-width="6"`),
nest:p('M2 78C40 72 60 74 98 64','',`stroke="${WD}" stroke-width="9"`)+c(50,34,15,'#4FB0E8')+p('M64 34l13 5-13 4Z',O)+c(54,31,2.4,'#3E2723',N)+p('M36 30q-10-4-14 4','','')+p('M18 48H82Q80 76 50 76T18 48Z',WL)+p('M24 56L50 62 78 54M28 66L52 58 74 66','',`stroke="${WD}" stroke-width="2.4"`),
sunair:sun(30,30,1.1)+leaf(60,66,1.7,40)+c(80,28,9,'#E3F5FD')+c(88,48,6,'#E3F5FD')+c(66,16,5,'#E3F5FD'),
/* מאביקים – בוגרים */
herbs:p('M28 58H72L67 94H33Z','#D9774B')+r(24,52,52,10,3,'#E58B5E')+[[38,14,-14],[50,6,0],[62,14,14]].map(([x,y,a])=>p(`M50 52Q${x} 34 ${x} ${y}`,'',`stroke="${GD}" stroke-width="4"`)).join('')+[[34,18],[35,30],[41,40],[66,18],[65,30],[59,40]].map(([x,y],i)=>leaf(x,y,.5,i<3?-60:60,'#8CC7A1')).join('')+c(50,7,4,'#B388DD')+c(38,14,4,'#B388DD')+c(62,14,4,'#B388DD')+c(45,16,3.400,'#B388DD')+c(55,16,3.400,'#B388DD'),
hotel:house()+r(22,46,25,20,2,WD)+r(53,46,25,20,2,WL)+r(22,70,56,17,2,WD)+bamboo(29,52)+bamboo(40,52)+bamboo(34,61)+[58,66,73].map((x,i)=>c(x,i%2?60:53,2.6,'#3E2723',N)).join('')+[29,40,51,62,72].map(x=>bamboo(x,78)).join('')+c(50,32,6,'#3E2723',N),
wild:grass(84)+plant(22,88,42,1.1,'#fff')+plant(50,90,62,1.500,R)+plant(78,88,46,1.200,'#B388DD'),
nectar:flower(40,62,2,'#B388DD')+bee(72,30,1.100,-8)+p('M42 30q6-6 0-12M28 32q6-6 0-12','','stroke="#8CC7A1" stroke-width="3.500"'),
tunnel:r(8,26,84,62,10,W)+p('M18 38Q50 34 82 38M16 78Q50 82 84 76','',`stroke="${WD}" stroke-width="2.6"`)+c(30,57,11,'#3E2723')+c(68,57,15,'#3E2723')+bee(66,57,.9),
seasons:p('M50 4A46 46 0 0196 50H50Z','#FFE082')+p('M96 50A46 46 0 0150 96V50Z','#FFCC99')+p('M50 96A46 46 0 014 50H50Z','#CBEBFA')+p('M4 50A46 46 0 0150 4V50Z','#C8E6C9')+sun(69,30,.6)+leaf(69,68,.7,35,O)+drop(31,68,1)+flower(31,32,.9,'#F48FB1'),
/* כלי גינה – צעירים */
can:can('#4FB477'),rake:rake(),trowel:trowel(),
watering:soil(76)+plant(36,80,38,1.200,'#F48FB1')+plant(66,80,30,1.100,Y)+drop(20,28,.9)+drop(42,16,.9)+drop(62,24,.9)+drop(82,18,.9)+drop(84,46,.9),
pile:grass(84)+[[22,76,-50],[42,78,20],[64,78,-20],[82,76,50],[32,62,10],[54,60,-30],[70,62,40],[50,44,0]].map(([x,y,a],i)=>leaf(x,y,.95,a,[O,'#D9662B','#C98F35','#E5A13A'][i%4])).join(''),
hole:p('M4 96V72H28Q32 92 50 92T72 72H96V96Z',SO)+p('M74 72Q84 54 96 72Z',SL)+p('M40 66H60L57 84H43Z','#8D6145')+p('M50 66V40','',`stroke="${GD}" stroke-width="4"`)+leaf(38,34,1,-50)+leaf(62,34,1,50)+p('M50 4v12M44 11l6 7 6-7','',`stroke="${O}" stroke-width="3.600"`),
/* רצף קומפוסט – בוגרים */
scraps:p('M26 48C30 28 40 26 46 46Z',O)+p('M26 28l6 8M36 22v12','',`stroke="${GD}" stroke-width="4"`)+c(58,38,12,R)+p('M58 26q1-6 5-8','')+leaf(78,38,1,34)+p('M8 50H92Q90 90 50 90T8 50Z','#80C7E8')+p('M18 60Q22 78 38 83','','stroke="#ffffffaa" stroke-width="4.500"'),
cover:leaf(26,16,.8,-30,O)+leaf(52,12,.8,20,'#C98F35')+leaf(76,20,.8,60,'#D9662B')+p('M10 46H90V94H10Z',W)+p('M10 62H90M10 78H90','',`stroke="${WD}"`)+p('M14 46Q50 28 86 46Z','#C98F35')+leaf(36,42,.6,80,O)+leaf(62,42,.6,-70,'#D9662B')+r(6,40,9,56,2,WL)+r(85,40,9,56,2,WL),
wormsoil:p('M4 92Q16 40 50 40T96 92Z',SO)+c(26,80,2.600,SL,N)+c(72,76,3,SL,N)+c(50,86,2.600,SL,N)+worm(36,64,1.200)+worm(68,70,1)+p('M50 40V24','',`stroke="${GD}" stroke-width="4"`)+leaf(40,18,.8,-50)+leaf(60,18,.8,50),
/* רצף כלים – בוגרים */
clean:g(34,52,.9,-24,g(-50,-50,1,0,trowel()))+p('M30 72q6-4 10 2t10 0','',`stroke="${SO}" stroke-width="6"`)+drop(70,18,1)+drop(86,32,.9)+p('M58 58H94V74Q94 82 86 82H66Q58 82 58 74Z','#FFE082')+c(66,54,7,'#fff')+c(78,50,8,'#fff')+c(89,55,6,'#fff'),
hang:r(4,10,92,12,3,W)+c(24,16,2.600,'#3E2723',N)+c(50,16,2.600,'#3E2723',N)+c(76,16,2.600,'#3E2723',N)+g(5,20,.4,0,rake()).replace('translate(5 20)','translate(-2 20) scale(1 1.900)')+g(33,20,.34,0,trowel()).replace('scale(0.34)','scale(.34 .62)')+g(56,38,.44,0,can('#4FB477'))+p('M76 16v30','',T),
lock:house()+r(32,48,36,44,2,WL)+p('M50 48V92','',T)+p('M42 66V60a8 8 0 0116 0v6','','stroke-width="4"')+r(37,65,26,21,5,Y)+c(50,74,3,'#3E2723',N)+p('M50 74v6',''),
/* בחירה מרובה – צעירים */
shade:sun(84,16,.75)+grass(84)+el(46,88,34,6,'#2E7D32',N)+tree(46,88,1.150)+g(36,26,.5,0,c(0,0,12,'#4FB0E8')+p('M11 0l9 3-9 4Z',O)+c(3,-3,2,'#3E2723',N))+lady(64,84,.7),
hot:soil(72)+sun(50,28,1.200)+face(50,28,.9)+[22,50,78].map(x=>p(`M${x} 68q-5-5 0-9t0-8`,'',`stroke="${R}" stroke-width="3.800"`)).join('')+[16,40,64,86].map(x=>p(`M${x} 84q-6-8 1-15 1 5 5 6 4 6-6 9Z`,O,T)).join(''),
thirsty:tree(36,90,1.100)+face(34,36,1)+p('M42 47C62 50 66 60 72 72','',`stroke="#3E2723" stroke-width="7"`)+p('M42 47C62 50 66 60 72 72','',`stroke="#fff" stroke-width="3.500"`)+p('M58 70H94L88 94H64Z',B)+g(82,46,.9,40,p('M0 24V6','',`stroke="${GD}" stroke-width="4"`)+flower(0,0,1,'#F48FB1')),
pallet:pallet(12,66,76)+r(16,34,32,36,2,'#E0B070')+r(50,44,34,26,2,'#D39B57')+p('M32 34V48M67 44V56','',`stroke="${WD}" stroke-width="6"`)+r(28,14,26,20,2,'#E9C48E'),
plastic:r(22,10,56,40,12,'#A0705A')+r(30,18,40,9,4,'#C79A86',T)+r(30,33,40,9,4,'#C79A86',T)+r(14,50,72,14,7,'#A0705A')+p('M22 64L16 94H26L32 64ZM78 64L84 94H74L68 64Z','#A0705A')+p('M20 54H60','','stroke="#ffffff99" stroke-width="3.500"')+g(82,22,1,30,r(-4,-18,8,22,3,W)+r(-8,2,16,12,2,'#78909C')+p('M-8 14h16l-2 9H-6Z','#5D4037')),
stump:grass(82)+p('M22 88C28 74 26 62 26 54H70C70 62 68 74 76 88Z',W)+el(48,54,22,9,'#F0D0A0')+el(48,54,12,4.600,'none',T)+el(48,54,4,1.600,'none',T)+g(62,34,1,38,r(-3,-28,7,50,3,WL)+p('M-3 10H-22Q-26 20-20 28L-3 24Z','#B0BEC5')),
careful:p('M14 84Q10 50 48 46T90 84Z','#A9B2B5')+p('M30 62q8-6 16-5M62 60q8 2 12 8','','stroke="#DCE3E5" stroke-width="3.500"')+p('M28 84Q50 62 74 84Z','#3E2723')+c(43,78,2.400,'#fff',N)+c(55,78,2.400,'#fff',N)+p('M4 84H96V94H4Z',G)+p('M50 4L74 42H26Z',Y)+p('M50 17V28','','stroke-width="4.500"')+c(50,35,2.400,'#3E2723',N),
escape:grass(80)+[8,26,44].map(x=>p(`M${x} 90V48l7-8 7 8V90Z`,WL)).join('')+r(4,58,60,7,2,W)+lady(78,64,1.200,180).replace('rotate(180)','scale(-1 1)')+p('M62 50h-8M62 42h-12','','stroke-width="3"')+g(80,34,.8,0,bee(0,0,1).replace('scale(1)','scale(-1 1)')),
carry:hand(28,36,1.500,14)+lady(34,14,1)+p('M56 28C74 22 84 36 82 50M75 45l7 8 7-8','',`stroke="${O}" stroke-width="4.500"`)+r(52,68,44,24,4,W)+p('M52 80H96','',T)+leaf(62,62,.7,-20)+leaf(74,58,.8,0)+leaf(87,62,.7,20),
pollen:grass(86)+plant(20,90,38,1.300,'#F48FB1')+plant(80,90,38,1.300,'#B388DD')+p('M26 40Q50 0 76 38','',`stroke="#F59E0B" stroke-width="3.500" stroke-dasharray="1 8"`)+bee(50,30,1.200)+[[38,46],[46,52],[56,50],[64,44]].map(([x,y])=>c(x,y,2.400,Y,T)).join(''),
munch:soil(80)+leaf(24,74,.9,-70,O)+leaf(76,76,.9,70,'#D9662B')+bee(58,36,1.500)+leaf(30,46,1,-30,'#C98F35')+c(37,38,6,'#fff',N)+c(39,45,4.500,'#fff',N)+p('M30 22l-5-5M22 28l-7-2','',T),
guard:grass(86)+plant(50,90,32,1.500,'#F48FB1')+p('M14 40Q18 8 52 8T90 40Q80 34 71 40 62 34 52 40 42 34 33 40 24 34 14 40Z','#4FB0E8')+p('M52 40V54','','stroke-width="3.500"')+bee(74,60,1)+p('M4 56h16q6-1 4-6M4 66h22','','stroke="#90A4AE" stroke-width="3.500"')
};
return A})();
const art=(n,cls='')=>`<svg class="art ${cls}" viewBox="0 0 100 100" aria-hidden="true"><g stroke="#3E2723" stroke-width="2.600" stroke-linejoin="round" stroke-linecap="round">${ART[n]}</g></svg>`;
/* סצנת הקומפוסטר הגדולה למשימת הגרירה */
const COMPOSTER=(()=>{
 const pl=(d,f)=>`<path d="${d}" fill="${f}"/>`,grain=d=>`<path d="${d}" fill="none" stroke="#8A5528" stroke-width="1.500"/>`;
 let front='',side='';
 for(let k=0;k<4;k++){const y=112+k*27;front+=pl(`M34 ${y}L196 ${y+21}V${y+44}L34 ${y+23}Z`,k%2?'#C4853F':'#CF9150')+grain(`M48 ${y+9}q34 2 60 9M120 ${y+24}q30 2 62 10`);side+=pl(`M204 ${y+21}L272 ${y-13}V${y+9}L204 ${y+43}Z`,k%2?'#A9692F':'#B57638')}
 return `<svg class="bin" viewBox="0 0 310 262" aria-hidden="true"><g stroke="#3E2723" stroke-width="3" stroke-linejoin="round" stroke-linecap="round">
 <ellipse cx="160" cy="236" rx="146" ry="20" fill="#3E272326" stroke="none"/>
 <g class="lid">${pl('M98 78L276 94 298 34 88 10Z','#A9692F')}${pl('M108 70L268 84 284 42 100 22Z','#C4853F')}${grain('M104 38L279 56M106 54L273 70')}<path d="M170 14q2-10 14-8l14 2q10 2 8 10" fill="none" stroke="#78909C" stroke-width="6"/></g>
 <path d="M70 102L96 44" stroke="#3E2723" stroke-width="8"/><path d="M70 102L96 44" stroke="#B0BEC5" stroke-width="4"/>
 ${pl('M34 112L106 78 272 94 200 134Z','#7A4A22')}
 <path d="M46 112Q70 94 104 92T180 92Q236 94 258 100L200 129Z" fill="#6D4530"/>
 <g stroke="none" fill="#9A6B4A"><circle cx="90" cy="104" r="3"/><circle cx="150" cy="100" r="3"/><circle cx="188" cy="116" r="3"/><circle cx="128" cy="114" r="2.500"/><circle cx="222" cy="104" r="3"/></g>
 <g class="wm"><path d="M246 103C238 110 232 98 224 103 217 107 217 96 217 86" fill="none" stroke-width="12"/><path d="M246 103C238 110 232 98 224 103 217 107 217 96 217 86" fill="none" stroke="#F4978E" stroke-width="7.500"/><g stroke-width="1.500"><circle cx="215" cy="85" r="1.100" fill="#3E2723"/><circle cx="219" cy="85" r="1.100" fill="#3E2723"/><path d="M215 89q2 2 4 0" fill="none"/></g></g>
 ${pl('M34 112L200 134V240L34 218Z','#5D3A1C')}${pl('M200 134L272 94V196L200 240Z','#5D3A1C')}${side}${front}
 ${pl('M24 104l14-4 8 5V214l-9 5-13-4Z','#DDA660')}${pl('M188 126l12-5 14 6V250l-12 6-14-5Z','#DDA660')}${pl('M262 88l12-4 10 5V202l-10 6-12-5Z','#CF9150')}
 <g transform="matrix(1 .13 0 1 0 0)"><rect class="dz" x="54" y="124" width="126" height="78" rx="12" fill="#E3F4DF" stroke="#2E7D32" stroke-dasharray="7 6"/><g stroke="none" fill="#1B5E20" font-family="Rubik,sans-serif" font-weight="800" font-size="16" text-anchor="middle" direction="rtl"><text x="117" y="158">גררו לכאן</text><text x="117" y="181">פריטים מותרים!</text></g></g>
 </g></svg>`})();
