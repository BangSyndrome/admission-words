// Pets, clothes and scenes, all drawn on one 200 x 262 figure so that every item fits every pet.
const R=['ธรรมดา','ไม่ธรรมดา','หายาก','หายากมาก','ตำนาน'];
const PETS={
 cat:{n:'แมวส้ม',r:0,c:60,m:'#f2a04b',d:'#d97b25',b:'#fff0dc',ear:'tri',tail:'curl',x:'stripe'},
 dog:{n:'ลูกหมา',r:0,c:80,m:'#c98f5a',d:'#8a5630',b:'#f8e6cf',ear:'flop',tail:'stub',x:'patch'},
 bunny:{n:'กระต่าย',r:0,c:100,m:'#f6eef0',d:'#f2b3c0',b:'#ffffff',ear:'long',tail:'puff',x:'teeth'},
 bear:{n:'หมีน้ำตาล',r:1,c:250,m:'#9a6440',d:'#6f4327',b:'#e6c39c',ear:'round',tail:'',x:''},
 fox:{n:'จิ้งจอกแดง',r:1,c:300,m:'#e8622c',d:'#5a2a1c',b:'#fff4e8',ear:'tip',tail:'bush',x:'cheeks'},
 panda:{n:'แพนด้า',r:1,c:400,m:'#fbfbf7',d:'#2b2c38',b:'#ffffff',ear:'round',tail:'',x:'panda'},
 pengu:{n:'เพนกวิน',r:2,c:800,m:'#34466e',d:'#22304f',b:'#ffffff',ear:'',tail:'',x:'pengu'},
 siam:{n:'แมววิเชียรมาศ',r:2,c:950,m:'#f7ead4',d:'#5b4034',b:'#fff8ea',ear:'tri',tail:'curl',x:'siam'},
 axo:{n:'แอกโซลอเทิล',r:3,c:2000,m:'#ffb9c9',d:'#ee6f93',b:'#ffe3ea',ear:'gill',tail:'fin',x:'smile'},
 nine:{n:'จิ้งจอกเก้าหาง',r:3,c:2600,m:'#fffaf3',d:'#d8343f',b:'#ffffff',ear:'tip',tail:'nine',x:'nine'},
 uni:{n:'ยูนิคอร์น',r:4,c:5000,m:'#fdfbff',d:'#b59cf0',b:'#f4edff',ear:'pony',tail:'mane',x:'uni'},
 drag:{n:'มังกรหยก',r:4,c:6500,m:'#3fb79b',d:'#1f7a6b',b:'#f7e7a6',ear:'horn',tail:'drag',x:'drag'}};
const SLOT={head:'หมวก',eyes:'แว่น',neck:'คอ',body:'เสื้อ',back:'หลัง',bg:'ฉาก'};
const ITEMS={
 cap:{n:'หมวกแก๊ป',s:'head',r:0,c:40},bow:{n:'โบว์ติดหัว',s:'head',r:0,c:60},beanie:{n:'หมวกไหมพรม',s:'head',r:0,c:90},straw:{n:'หมวกฟางดอกไม้',s:'head',r:1,c:220},wizard:{n:'หมวกพ่อมด',s:'head',r:2,c:480},grad:{n:'หมวกรับปริญญา',s:'head',r:2,c:700},crown:{n:'มงกุฎทอง',s:'head',r:4,c:2500},
 round:{n:'แว่นกลม',s:'eyes',r:0,c:50},sun:{n:'แว่นกันแดด',s:'eyes',r:1,c:150},heart:{n:'แว่นหัวใจ',s:'eyes',r:1,c:320},star:{n:'แว่นดาวทอง',s:'eyes',r:3,c:1100},
 scarf:{n:'ผ้าพันคอ',s:'neck',r:0,c:70},tie:{n:'หูกระต่าย',s:'neck',r:0,c:120},bell:{n:'กระดิ่งทอง',s:'neck',r:1,c:350},gem:{n:'สร้อยอัญมณี',s:'neck',r:3,c:1500},
 tee:{n:'เสื้อลายทาง',s:'body',r:0,c:100},over:{n:'เอี๊ยมยีนส์',s:'body',r:1,c:280},hood:{n:'ฮู้ดสีม่วง',s:'body',r:1,c:380},suit:{n:'สูทหล่อ',s:'body',r:2,c:750},royal:{n:'ชุดราชา',s:'body',r:3,c:1900},
 bag:{n:'เป้นักเรียน',s:'back',r:0,c:130},cape:{n:'ผ้าคลุมฮีโร่',s:'back',r:2,c:550},fly:{n:'ปีกผีเสื้อ',s:'back',r:3,c:1300},angel:{n:'ปีกเทวดา',s:'back',r:4,c:3000},
 garden:{n:'สวนดอกไม้',s:'bg',r:1,c:200},beach:{n:'ชายทะเล',s:'bg',r:2,c:600},night:{n:'คืนดาวตก',s:'bg',r:3,c:1600}};

const mir=s=>s+'<g transform="matrix(-1 0 0 1 200 0)">'+s+'</g>';
const P=(d,f,x='')=>`<path d="${d}" fill="${f}" ${x}/>`,E_=(x,y,a,b,f,t='')=>`<ellipse cx="${x}" cy="${y}" rx="${a}" ry="${b}" fill="${f}" ${t}/>`;
const L_=(d,c,w=3)=>`<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
const EAR={
 tri:p=>mir(P('M50 72 Q42 22 52 12 Q76 18 94 44Z',p.x==='siam'?p.d:p.m)+P('M58 56 Q53 32 58 25 Q72 31 80 44Z',p.x==='siam'?'#8d6656':'#ffc3b0')),
 tip:p=>mir(P('M48 74 Q36 18 46 4 Q76 14 96 44Z',p.m)+P('M43 28 Q41 10 46 4 Q58 8 67 16Z',p.d)+P('M57 56 Q52 34 56 26 Q71 33 79 44Z',p.b)),
 flop:()=>'',long:p=>mir(`<g transform="rotate(-9 74 40)">${E_(74,8,15,44,p.m)}${E_(74,12,7,31,p.d)}</g>`),
 round:p=>mir(E_(57,44,19,19,p.x==='panda'?p.d:p.m)+E_(57,45,10,10,p.x==='panda'?'#4a4b5c':p.b)),
 gill:p=>mir([[-32,52],[-4,66],[22,84]].map(([a,y])=>`<g transform="rotate(${a} 50 ${y})">${E_(26,y,26,7,p.d)}${E_(22,y,18,3,'#ff9cb8')}</g>`).join('')),
 pony:p=>mir(P('M58 50 Q50 20 62 10 Q80 22 84 42Z',p.m)+P('M64 42 Q60 26 64 20 Q74 28 76 40Z','#ffd0e4')),
 horn:p=>mir(P('M66 46 Q44 30 46 2 Q62 8 84 38Z','#f3d27a')+P('M54 30 Q62 26 68 20 L60 11 Q52 14 48 18Z','#d9ad45')+P('M47 84 Q18 72 14 50 Q36 48 56 62Z',p.d))};
const TAIL={
 curl:p=>L_('M134 190 Q176 192 170 154 Q166 138 154 146',p.x==='siam'?p.d:p.m,15),
 stub:p=>L_('M136 184 Q156 178 160 160',p.m,14),puff:p=>E_(146,188,15,15,'#fff')+E_(148,192,10,9,'#eadfe3'),
 bush:p=>P('M130 198 Q186 204 184 152 Q182 128 166 122 Q168 150 150 160 Q134 170 130 198Z',p.m)+P('M184 152 Q182 128 166 122 Q168 136 161 148 Q172 154 184 152Z',p.b),
 fin:p=>P('M130 196 Q180 206 186 160 Q160 158 130 176Z',p.d),
 nine:p=>[-72,-54,-36,-18,0,18,36,54,72].map(a=>`<g transform="rotate(${a} 100 188)">${P('M92 188 Q78 110 100 72 Q122 110 108 188Z',p.m,'stroke="#eadccb" stroke-width="1.5"')}${P('M88 104 Q92 84 100 72 Q108 84 112 104 Q100 96 88 104Z',p.d)}</g>`).join(''),
 mane:()=>['#f79ac0','#f7cf6b','#8fd8e8','#b59cf0'].map((c,i)=>L_(`M132 ${176+i*5} Q${176-i*4} ${168+i*4} ${178-i*5} ${212-i*3}`,c,9)).join(''),
 drag:p=>P('M128 200 Q182 214 178 156 L186 146 L166 138 L158 156 L166 158 Q164 186 128 178Z',p.m)+P('M186 146 L176 122 L160 142Z','#f0a73a')};
const FACE={
 stripe:p=>L_('M100 38 V54 M86 41 L89 54 M114 41 L111 54',p.d,5)+mir(L_('M47 88 H60 M49 99 L61 97',p.d,4)),
 patch:p=>E_(124,80,24,27,p.d,'opacity=".55"')+mir(P('M56 46 Q26 46 28 88 Q30 114 46 110 Q62 100 64 60Z',p.d)),
 teeth:()=>'',cheeks:p=>mir(P('M46 92 Q62 92 76 106 Q92 118 100 112 V130 Q60 130 46 92Z',p.b)),
 panda:p=>mir(`<g transform="rotate(24 76 86)">${E_(76,87,15,19,p.d)}</g>`),
 pengu:p=>mir(E_(80,90,27,30,p.b))+P('M74 108 H126 Q118 126 100 126 Q82 126 74 108Z',p.b),
 siam:p=>E_(100,98,36,28,p.d,'opacity=".82"'),smile:()=>'',
 nine:p=>P('M100 46 Q108 56 100 68 Q92 56 100 46Z',p.d)+mir(L_('M50 92 Q58 92 64 97 M51 102 Q58 101 63 104',p.d,3.5)),
 uni:()=>P('M91 42 L100 -30 L109 42Z','#f5c94b')+L_('M94 22 L107 14 M96 4 L105 -2 M92 37 L109 29','#cf9a1e',3)+P('M96 34 Q60 24 46 62 Q40 92 34 108 Q60 98 64 70 Q78 60 96 50Z','#f79ac0')+P('M96 38 Q70 34 56 66 Q52 80 48 92 Q66 82 70 62 Q82 54 96 50Z','#b59cf0'),
 drag:p=>P('M90 40 L100 16 L110 40Z','#f0a73a')+mir(E_(64,66,5,4,p.d,'opacity=".5"')+E_(56,76,4,3,p.d,'opacity=".5"'))};
const eyes=p=>{const c=p.x==='siam'?'#3f9bdc':p.x==='nine'?'#8e1f2b':p.x==='drag'?'#7a4b06':p.x==='uni'?'#6a4bc0':'#2a2230',a=p.x==='smile'?7:9.5,X=p.x==='smile'?68:78;
 return mir((p.x==='siam'?E_(X,88,12,13,'#fff'):'')+E_(X,88,a,a+1.5,c)+E_(X+3,84,3.4,3.6,'#fff')+E_(X-3,92,1.8,1.8,'#fff')+E_(58,104,9,5.5,'#ff8fa0','opacity=".5"'))};
const snout=p=>{if(p.x==='pengu')return P('M86 98 Q100 92 114 98 Q108 112 100 113 Q92 112 86 98Z','#f5a52d')+L_('M88 100 Q100 105 112 100','#cf7d12',2);
 const k=p.x==='siam'?'#f3dcc8':'#5a3440';if(p.x==='smile')return L_('M84 102 Q100 116 116 102','#c24a70',3);
 return (['patch','',].includes(p.x)||p.x==='panda'||p.x==='drag'?E_(100,106,20,14,p.x==='drag'?'#8fdcc4':p.b):'')+(p.x==='teeth'?`<rect x="95" y="109" width="10" height="9" rx="2" fill="#fff" stroke="#d9b9c1"/>`:'')
 +(p.x==='drag'?mir(E_(93,102,2.4,2,p.d)):P('M93 98 Q100 95 107 98 Q104 105 100 105 Q96 105 93 98Z',p.x==='teeth'||p.x==='stripe'||p.x==='uni'?'#ee7c90':p.x==='siam'?'#2d1c16':'#3a2430'))+L_('M100 105 V108 M90 109 Q95 115 100 108 Q105 115 110 109',k,2.6)};

const FIT={
 tee:()=>P('M62 144 Q100 128 138 144 Q146 170 139 188 Q100 200 61 188 Q54 170 62 144Z','#fff')+['M60 156 Q100 146 140 156 L141 165 Q100 156 59 165Z','M59 174 Q100 166 141 174 L140 183 Q100 176 60 183Z'].map(d=>P(d,'#e2483d')).join(''),
 over:()=>P('M70 160 Q100 154 130 160 L140 166 Q142 190 134 200 Q100 208 66 200 Q58 190 60 166Z','#4477b8')+L_('M74 160 L70 136 M126 160 L130 136','#4477b8',8)+E_(75,160,4,4,'#f5c94b')+E_(125,160,4,4,'#f5c94b')+P('M86 172 H114 V182 Q100 192 86 182Z','#345f96'),
 hood:()=>P('M60 144 Q100 124 140 144 Q148 172 139 194 Q100 206 61 194 Q52 172 60 144Z','#8a6bd6')+P('M80 170 H120 L127 190 Q100 198 73 190Z','#6f50bd')+L_('M92 140 V158 M108 140 V158','#fff',3),
 suit:()=>P('M60 142 Q100 126 140 142 Q148 170 139 196 Q100 206 61 196 Q52 170 60 142Z','#2b3046')+P('M84 134 L100 176 L116 134Z','#fff')+P('M84 134 L100 176 L80 160 L74 138Z M116 134 L100 176 L120 160 L126 138Z','#444b6b')+P('M100 146 L94 152 L100 172 L106 152Z','#c9283a')+E_(100,184,2.6,2.6,'#f5c94b'),
 royal:()=>P('M58 142 Q100 124 142 142 Q152 172 142 200 Q100 212 58 200 Q48 172 58 142Z','#b3203a')+P('M91 132 H109 V206 H91Z','#f7d774')+[148,164,180,194].map(y=>E_(100,y,3.4,3.4,'#b3203a')).join('')+P('M58 192 Q100 206 142 192 L141 204 Q100 218 59 204Z','#fff')+[70,86,114,130].map(x=>E_(x,203,2,3,'#2a2230')).join('')};
const NECK={
 scarf:()=>P('M62 126 Q100 144 138 126 L140 138 Q100 158 60 138Z','#d8352f')+P('M112 142 L130 138 L136 172 L118 176Z','#b8241f')+L_('M119 170 L121 178 M127 168 L130 176','#f5c94b',3),
 tie:()=>P('M100 138 L76 126 V152Z M100 138 L124 126 V152Z','#7b4cc9')+E_(100,139,6.5,6.5,'#5a31a3'),
 bell:()=>P('M62 126 Q100 144 138 126 L138 133 Q100 152 62 133Z','#c9283a')+E_(100,149,11,11,'#f5c02d')+L_('M90 149 H110','#a87708',2.4)+E_(100,154,2.6,2.6,'#6d4b00')+E_(96,144,3,2.4,'#fff3c0'),
 gem:()=>L_('M62 128 Q100 150 138 128','#e9b930',4)+[[72,135],[86,141],[114,141],[128,135]].map(([x,y])=>E_(x,y,4.5,4.5,'#eafcff','stroke="#7cc7e0" stroke-width="1.5"')).join('')+P('M88 144 H112 L118 151 L100 170 L82 151Z','#3fb6e8')+P('M88 144 L94 151 L100 170 L82 151Z','#8fe0fb')+P('M94 151 H106 L100 170Z','#d8f6ff')};
const EYE={
 round:()=>mir(`<circle cx="78" cy="88" r="17" fill="#ffffff55" stroke="#4a3a35" stroke-width="3.5"/>`)+L_('M95 86 Q100 82 105 86','#4a3a35',3.5),
 sun:()=>mir(P('M56 78 H96 Q97 104 78 105 Q58 105 56 78Z','#1d1f2c')+P('M62 82 H74 L66 96 Q62 90 62 82Z','#5b6180'))+L_('M94 80 H106','#1d1f2c',5),
 heart:()=>mir(P('M78 106 Q54 90 60 78 Q68 68 78 80 Q88 68 96 78 Q102 90 78 106Z','#f0447a')+L_('M66 82 Q67 79 70 79','#ffd0e0',3))+L_('M95 84 H105','#f0447a',4),
 star:()=>mir(P('M78 66 L84 80 L99 81 L88 91 L92 106 L78 98 L64 106 L68 91 L57 81 L72 80Z','#f5c02d','stroke="#b98509" stroke-width="2" stroke-linejoin="round"')+P('M78 76 L81 84 L75 84Z','#fff3c0'))+L_('M97 82 H103','#b98509',4)};
const HEAD={
 cap:()=>P('M62 46 Q62 6 100 6 Q138 6 138 46 Q100 34 62 46Z','#2f6fd6')+P('M82 10 Q100 0 118 10 L118 38 Q100 35 82 38Z','#4d8bef')+P('M60 48 Q104 26 160 50 Q160 58 148 56 Q104 42 62 54Z','#1f4f9f')+E_(100,6,5,4,'#1f4f9f'),
 bow:()=>P('M100 30 L64 10 Q56 30 66 48Z M100 30 L136 10 Q144 30 134 48Z','#f25c8a')+P('M100 30 L72 22 V38Z M100 30 L128 22 V38Z','#c93a68')+E_(100,30,10,11,'#ff86aa'),
 beanie:()=>P('M60 46 Q58 2 100 0 Q142 2 140 46Z','#29a38f')+L_('M78 8 V40 M100 2 V40 M122 8 V40','#1f7f70',4)+`<rect x="56" y="36" width="88" height="17" rx="8.5" fill="#f7efe0"/>`+E_(100,-6,13,12,'#f7efe0'),
 straw:()=>E_(100,44,66,13,'#e9c272')+P('M68 42 Q68 4 100 4 Q132 4 132 42 Q100 52 68 42Z','#f3d48f')+P('M67 32 Q100 44 133 32 V42 Q100 53 67 42Z','#d8423a')+[[76,38],[90,43],[104,44]].map(([x,y],i)=>[0,72,144,216,288].map(a=>`<circle cx="${x}" cy="${y-5}" r="4" fill="${['#fff','#ffd3e2','#fff'][i]}" transform="rotate(${a} ${x} ${y})"/>`).join('')+E_(x,y,3,3,'#f5b52d')).join(''),
 wizard:()=>P('M66 44 Q84 10 92 -22 Q104 -38 128 -30 Q112 -22 114 -8 Q120 20 134 44Z','#4a3aa8')+E_(100,44,62,12,'#382b86')+P('M68 34 Q100 46 132 34 L135 44 Q100 55 65 44Z','#f5c02d')+P('M98 -4 L101 4 L109 5 L103 10 L105 18 L98 14 L91 18 L93 10 L87 5 L95 4Z','#ffe27a')+E_(112,24,3,3,'#ffe27a'),
 grad:()=>P('M70 24 H130 V46 Q100 36 70 46Z','#23263a')+P('M100 -2 L160 18 L100 38 L40 18Z','#343955')+L_('M100 18 L148 26 V46','#f5c02d',3)+P('M143 44 H153 L155 62 H141Z','#f5c02d'),
 crown:()=>P('M62 46 L54 2 L78 22 L100 -10 L122 22 L146 2 L138 46 Q100 56 62 46Z','#f6c42f')+P('M62 46 L60 36 Q100 46 140 36 L138 46 Q100 56 62 46Z','#d5980f')+E_(54,0,5,5,'#ff6f8d')+E_(146,0,5,5,'#ff6f8d')+E_(100,-12,6,6,'#5cc8f0')+P('M100 14 L108 25 L100 36 L92 25Z','#d8284a')+E_(76,31,4,5,'#3fb6e8')+E_(124,31,4,5,'#3fb6e8')};
const BACK={
 bag:()=>`<rect x="46" y="132" width="108" height="66" rx="22" fill="#e2483d"/><rect x="40" y="152" width="18" height="36" rx="8" fill="#b8302a"/><rect x="142" y="152" width="18" height="36" rx="8" fill="#b8302a"/><path d="M88 132v-8h24v8" fill="none" stroke="#b8302a" stroke-width="6"/><rect x="66" y="162" width="68" height="28" rx="8" fill="#f2695d"/><path d="M70 172h60M60 150h80" stroke="#ffd067" stroke-width="3.5" stroke-linecap="round"/>`,
 cape:()=>P('M70 128 H130 Q168 170 172 214 Q150 206 136 216 Q118 206 100 216 Q82 206 64 216 Q50 206 28 214 Q32 170 70 128Z','#d22c3e')+P('M70 128 Q50 170 48 212 Q38 210 28 214 Q32 170 70 128Z M130 128 Q150 170 152 212 Q162 210 172 214 Q168 170 130 128Z','#a31b2c'),
 fly:()=>mir(P('M92 150 Q40 84 8 108 Q-2 146 44 158 Q10 168 22 198 Q54 212 92 166Z','#f08a24','stroke="#3a2140" stroke-width="5" stroke-linejoin="round"')+P('M74 146 Q44 112 22 118 Q22 140 52 148Z','#ffd067')+E_(42,180,11,9,'#ffd067')+E_(14,122,3,3,'#fff')),
 angel:()=>mir(P('M90 150 Q70 104 14 92 Q0 98 8 112 Q-2 120 10 130 Q4 142 20 146 Q18 160 36 160 Q40 172 56 170 Q74 176 92 168Z','#fff','stroke="#cfd6f2" stroke-width="3" stroke-linejoin="round"')+L_('M16 112 Q48 116 72 140 M20 130 Q48 132 70 150 M34 148 Q54 146 72 158','#cfd6f2',3))};

function petSvg(id,eq={},box='0 -42 200 264'){
 const p=PETS[id]||PETS.cat,g=(s,t)=>eq[s]&&t[eq[s]]?t[eq[s]]():'',limb=['panda','siam'].includes(p.x)?p.d:p.m,foot=p.x==='pengu'?'#f5a52d':limb;
 return `<svg viewBox="${box}" aria-hidden="true">${E_(100,212,58,8,'#14163a','opacity=".18"')}${TAIL[p.tail]?TAIL[p.tail](p):''}${g('back',BACK)}${p.x==='drag'?mir(P('M70 152 Q34 120 16 136 Q26 146 24 160 Q38 158 42 170 Q56 164 72 172Z',p.d)):''}`
 +E_(100,168,43,41,p.x==='panda'?p.m:p.m)+E_(100,174,28,31,p.b)+(p.x==='drag'?L_('M78 162 H122 M74 176 H126 M78 190 H122','#dfc268',2.5):'')+P('M57 170 A43 41 0 0 0 143 170 A46 34 0 0 1 57 170Z','#1a1240','opacity=".1"')
 +g('body',FIT)+mir(E_(80,206,18,10,foot)+`<g transform="rotate(20 62 160)">${E_(62,164,11,21,eq.body&&eq.body!=='over'?({tee:'#fff',hood:'#8a6bd6',suit:'#2b3046',royal:'#b3203a'})[eq.body]:limb)}</g>`+(eq.body&&eq.body!=='over'?E_(55,180,8,7,limb):''))
 +(EAR[p.ear]?EAR[p.ear](p):'')+E_(100,82,56,48,p.m)+P('M44 84 A56 48 0 0 0 156 84 A60 42 0 0 1 44 84Z','#1a1240','opacity=".09"')+E_(80,50,17,7,'#fff','opacity=".28" transform="rotate(-16 80 50)"')
 +(FACE[p.x]?FACE[p.x](p):'')+snout(p)+eyes(p)+g('neck',NECK)+g('eyes',EYE)+g('head',HEAD)+'</svg>'}
const BG={
 '':`<rect width="400" height="280" fill="#f7d9a8"/><rect width="400" height="196" fill="#ffeccb"/><rect x="40" y="30" width="96" height="92" rx="6" fill="#fff"/><rect x="47" y="37" width="38" height="78" fill="#9fd4f2"/><rect x="91" y="37" width="38" height="78" fill="#9fd4f2"/><path d="M47 100q20-18 38 0v15H47zM91 96q20-14 38 6v13H91z" fill="#7dbb73"/><rect x="290" y="64" width="74" height="8" rx="3" fill="#b9803f"/><rect x="300" y="34" width="11" height="30" fill="#d8423a"/><rect x="313" y="28" width="12" height="36" fill="#4477b8"/><rect x="327" y="38" width="10" height="26" fill="#f5c02d"/><rect x="339" y="31" width="12" height="33" fill="#29a38f"/><ellipse cx="200" cy="244" rx="138" ry="24" fill="#e58a6b"/><ellipse cx="200" cy="244" rx="112" ry="17" fill="#f4b093"/>`,
 garden:`<rect width="400" height="280" fill="#a9e0f7"/><circle cx="334" cy="52" r="26" fill="#ffe17a"/><path d="M40 62q8-22 30-14 12-18 32-2 22-2 20 16z M220 40q6-14 22-9 10-11 22 0 14 0 14 9z" fill="#fff"/><path d="M0 176q90-64 190-14 110-58 210 0v118H0z" fill="#8fd07c"/><path d="M0 212q120-40 400 0v68H0z" fill="#62b35a"/>${[[26,222],[62,246],[96,214],[128,262],[280,260],[312,216],[344,248],[380,220]].map(([x,y],i)=>`<path d="M${x} ${y}v20" stroke="#2f7d36" stroke-width="3"/>`+[0,72,144,216,288].map(a=>`<circle cx="${x}" cy="${y-7}" r="6" fill="${['#ff7fa5','#fff','#c58bf0','#ffb03a'][i%4]}" transform="rotate(${a} ${x} ${y})"/>`).join('')+`<circle cx="${x}" cy="${y}" r="4.5" fill="#ffd94a"/>`).join('')}`,
 beach:`<rect width="400" height="280" fill="#ffc59a"/><rect width="400" height="70" fill="#ff9f8c"/><circle cx="286" cy="112" r="40" fill="#fff0b0"/><rect y="122" width="400" height="80" fill="#2f9fc0"/><path d="M236 132h100M250 144h74M262 156h48" stroke="#ffe6a8" stroke-width="5" stroke-linecap="round"/><path d="M0 192q60-14 120 0t140 0 140 0v88H0z" fill="#f6dda6"/><path d="M0 192q60-14 120 0t140 0 140 0" fill="none" stroke="#fff" stroke-width="7"/><path d="M52 214q12-66 0-132" stroke="#8a5630" stroke-width="11" fill="none" stroke-linecap="round"/><path d="M52 82Q10 52-12 92 20 78 52 82 8 92 4 132 28 98 52 82 92 44 122 84 84 74 52 82 92 94 92 134 78 100 52 82 50 40 84 30 60 50 52 82z" fill="#2f9a58"/><path d="M340 236l5 10 11 1-8 8 2 11-10-5-10 5 2-11-8-8 11-1z" fill="#ef6c4a"/>`,
 night:`<defs><linearGradient id="nbg" x2="0" y2="1"><stop stop-color="#1a1650"/><stop offset="1" stop-color="#7a4fb0"/></linearGradient></defs><rect width="400" height="280" fill="url(#nbg)"/><path d="M84 32A30 30 0 1 0 102 74A26 26 0 0 1 84 32Z" fill="#fff3c4"/>${[[20,130],[130,30],[160,90],[220,24],[250,78],[360,130],[380,40],[30,20],[190,52],[330,160],[120,140],[300,20]].map(([x,y],i)=>`<circle cx="${x}" cy="${y}" r="${i%3+1.4}" fill="#fff"/>`).join('')}<path d="M372 30L292 84" stroke="#fff3c4" stroke-width="4" stroke-linecap="round" opacity=".7"/><path d="M292 72l4 8 9 1-7 6 2 9-8-5-8 5 2-9-7-6 9-1z" fill="#ffe27a"/><path d="M0 214q100-44 210-8 100-34 190 4v70H0z" fill="#3a2a7c"/><path d="M0 244q160-34 400 0v36H0z" fill="#2a1e60"/>`};
const bgSvg=k=>`<svg viewBox="0 0 400 280" preserveAspectRatio="xMidYMax slice" aria-hidden="true">${BG[k]||BG['']}</svg>`;
const VB={head:'36 -42 128 108',eyes:'44 52 112 70',neck:'46 112 108 72',body:'40 116 120 100',back:'-6 76 212 146'};
const itemSvg=k=>{const s=ITEMS[k].s;return s==='bg'?bgSvg(k):`<svg viewBox="${VB[s]}" aria-hidden="true">${({head:HEAD,eyes:EYE,neck:NECK,body:FIT,back:BACK})[s][k]()}</svg>`};
