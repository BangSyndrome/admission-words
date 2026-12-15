// สัตว์เลี้ยง เสื้อผ้า และฉาก วาดบนหุ่นเดียวกันขนาด 200 x 262 ของทุกชิ้นจึงใส่ได้กับสัตว์ทุกตัว
// r = ระดับ 0 Common, 1 Uncommon, 2 Rare, 3 Mystic, 4 Secret, 5 Exclusive (ได้จากกล่องพิเศษของอันดับ 1-3 ประจำสัปดาห์เท่านั้น ไม่มีราคา)  ราคา (c) กับ Famous (f) คำนวณจากลำดับในตารางด้านล่าง
const R=['Common','Uncommon','Rare','Mystic','Secret','Exclusive'];
const SLOT={head:'หมวก',eyes:'แว่น',neck:'คอ',body:'เสื้อ',back:'หลัง',hand:'ของถือ',bg:'ฉาก'};
const PETS={
 // Common
 cat:{n:'แมวส้ม',r:0,m:'#f2a04b',d:'#d97b25',b:'#fff0dc',ear:'tri',tail:'curl',x:'stripe',k:'#ee7c90'},
 mouse:{n:'หนูจี๊ด',r:0,m:'#b9bccb',d:'#8f93a8',b:'#f1f1f6',ear:'mouse',tail:'thin',k:'#ee7c90'},
 chick:{n:'ลูกเจี๊ยบ',r:0,m:'#ffdc5e',d:'#f0b62c',b:'#fff3bd',ear:'tuft',tail:'',sn:'chick',foot:'#f08a24'},
 dog:{n:'ลูกหมา',r:0,m:'#c98f5a',d:'#8a5630',b:'#f8e6cf',ear:'flop',tail:'stub',x:'patch',sn:'muz'},
 pig:{n:'หมูชมพู',r:0,m:'#ffb3c1',d:'#f08ba0',b:'#ffd9e0',ear:'pig',tail:'pig',sn:'pig'},
 catg:{n:'แมวเทา',r:0,m:'#9aa3b5',d:'#6d778c',b:'#eef1f6',ear:'tri',tail:'curl',x:'stripe',k:'#ee7c90',ey:'#4c8f3a'},
 frog:{n:'กบน้อย',r:0,m:'#7ccb5c',d:'#4f9e3a',b:'#e9f7c8',ear:'frog',tail:'',sn:'frog',up:-28},
 bunny:{n:'กระต่าย',r:0,m:'#f6eef0',d:'#f2b3c0',b:'#ffffff',ear:'long',tail:'puff',sn:'teeth',k:'#ee7c90'},
 duck:{n:'เป็ดเหลือง',r:0,m:'#ffe98a',d:'#f3c53c',b:'#fff8d6',ear:'curlt',tail:'',sn:'bill',foot:'#f08a24'},
 ham:{n:'แฮมสเตอร์',r:0,m:'#e9b26e',d:'#c5873f',b:'#fff6e6',ear:'ham',tail:'',x:'hamc',k:'#ee7c90'},
 cow:{n:'วัวนม',r:0,m:'#fdfaf5',d:'#3b3540',b:'#ffffff',ear:'cow',tail:'tuft',x:'cowp',sn:'cow'},
 dal:{n:'ดัลเมเชียน',r:0,m:'#fbfaf7',d:'#2d2a33',b:'#ffffff',ear:'flop',tail:'stub',x:'spots',sn:'muz'},
 sheep:{n:'แกะปุย',r:0,m:'#f3dcc6',d:'#d9b898',b:'#ffffff',bm:'#ffffff',ear:'sheep',tail:'puff',x:'wool',k:'#c98a7a'},
 calico:{n:'แมวสามสี',r:0,m:'#fffaf2',d:'#3c3238',b:'#ffffff',ear:'tri',tail:'curl',x:'calico',k:'#ee7c90',tc:'#e8903f'},
 tux:{n:'แมวทักซิโด้',r:0,m:'#34333f',d:'#1f1e28',b:'#ffffff',ear:'tri',tail:'curl',x:'tux',k:'#ee7c90',ey:'#d99a1c',foot:'#fff'},
 shiba:{n:'ชิบะ',r:0,m:'#eaa254',d:'#c97c2f',b:'#fff3e0',ear:'fold',tail:'shiba',x:'shiba'},
 // Uncommon
 bear:{n:'หมีน้ำตาล',r:1,m:'#9a6440',d:'#6f4327',b:'#e6c39c',ear:'round',tail:'',sn:'muz'},
 monkey:{n:'ลิงจ๋อ',r:1,m:'#8d5b3c',d:'#6a4029',b:'#f2cda4',ear:'monkey',tail:'curl',x:'monkey'},
 ele:{n:'ช้างน้อย',r:1,m:'#9fb2cc',d:'#7d92b0',b:'#dfe8f3',ear:'ele',tail:'thin',sn:'trunk'},
 fox:{n:'จิ้งจอกแดง',r:1,m:'#e8622c',d:'#5a2a1c',b:'#fff4e8',ear:'tip',tail:'bush',x:'cheeks'},
 hedge:{n:'เม่นแคระ',r:1,m:'#f3d7b3',d:'#7a5a45',b:'#fff3e0',ear:'ham',tail:'',x:'',bh:'spike'},
 koala:{n:'โคอาลา',r:1,m:'#a9b2bf',d:'#7f8998',b:'#eef1f5',ear:'koala',tail:'',sn:'koala'},
 capy:{n:'คาปิบารา',r:1,m:'#b98252',d:'#8f5f38',b:'#dcb083',ear:'ham',tail:'',sn:'capy',x:'sleepy'},
 panda:{n:'แพนด้า',r:1,m:'#fbfbf7',d:'#2b2c38',b:'#ffffff',ear:'round',tail:'',x:'panda',sn:'muz',limb:'#2b2c38',ec:'#2b2c38',ei:'#4a4b5c'},
 rac:{n:'แรคคูน',r:1,m:'#9d9fae',d:'#3a3a48',b:'#f3f3f7',ear:'fold',tail:'ring',x:'mask'},
 deer:{n:'กวางดาว',r:1,m:'#c98a52',d:'#8d5a30',b:'#fbe9d0',ear:'deer',tail:'stub',x:'fawn'},
 owl:{n:'นกฮูก',r:1,m:'#8a6a52',d:'#5f4634',b:'#f0dcc0',ear:'owl',tail:'',x:'owl',sn:'chick',foot:'#f08a24',ey:'#2a2230'},
 tiger:{n:'เสือโคร่ง',r:1,m:'#f59a38',d:'#33251f',b:'#fff5e6',ear:'round',tail:'ring',x:'tiger',sn:'muz'},
 lion:{n:'สิงโต',r:1,m:'#f3bd62',d:'#b8692a',b:'#fff0d2',ear:'round',tail:'tuft',sn:'muz',bh:'mane'},
 polar:{n:'หมีขั้วโลก',r:1,m:'#f4f9ff',d:'#b9d0e6',b:'#ffffff',ear:'round',tail:'',sn:'muz',x:'cold'},
 // Rare
 pengu:{n:'เพนกวิน',r:2,m:'#34466e',d:'#22304f',b:'#ffffff',ear:'',tail:'',x:'pengu',sn:'beak',foot:'#f5a52d'},
 bee:{n:'ผึ้งน้อย',r:2,m:'#ffd23f',d:'#3a2c20',b:'#ffe892',ear:'ant',tail:'',x:'',sn:'smile2',bk:'bee',bd:'bee'},
 siam:{n:'แมววิเชียรมาศ',r:2,m:'#f7ead4',d:'#5b4034',b:'#fff8ea',ear:'tri',tail:'curl',x:'siam',k:'#2d1c16',mk:'#f3dcc8',ey:'#3f9bdc',wh:1,limb:'#5b4034',ec:'#5b4034',ei:'#8d6656',tc:'#5b4034'},
 redp:{n:'แพนด้าแดง',r:2,m:'#c9542b',d:'#4a2319',b:'#4a2319',ear:'redp',tail:'ring',x:'redp',limb:'#4a2319',tr:'#f0b070'},
 alpa:{n:'อัลปาก้า',r:2,m:'#fbeee0',d:'#e3c7a8',b:'#ffffff',bm:'#fff8ef',ear:'alpa',tail:'puff',x:'fluff',k:'#c98a7a'},
 bat:{n:'ค้างคาวม่วง',r:2,m:'#6d5a9c',d:'#44366b',b:'#c9bbe8',ear:'bat',tail:'',sn:'fang',bk:'bat',ey:'#ffd23f',pu:1},
 shark:{n:'ฉลามน้อย',r:2,m:'#6f9fc4',d:'#4b7aa1',b:'#ffffff',ear:'fin',tail:'shark',x:'shark',sn:'shark'},
 axo:{n:'แอกโซลอเทิล',r:2,m:'#ffb9c9',d:'#ee6f93',b:'#ffe3ea',ear:'gill',tail:'fin',sn:'smile',wide:1},
 dino:{n:'ไดโนจิ๋ว',r:2,m:'#8ccf7a',d:'#e8823a',b:'#f6f0b4',ear:'',tail:'dino',sn:'dino',bh:'dino',bd:'scale'},
 arct:{n:'จิ้งจอกหิมะ',r:2,m:'#eef6ff',d:'#9cc4ea',b:'#ffffff',ear:'tip',tail:'bush',x:'cheeks',ey:'#2f7fd0'},
 leo:{n:'เสือดาวหิมะ',r:2,m:'#dfe6ee',d:'#5c6878',b:'#ffffff',ear:'round',tail:'ring',x:'rosette',sn:'muz',ey:'#3f9bdc'},
 // Mystic
 nine:{n:'จิ้งจอกเก้าหาง',r:3,m:'#fffaf3',d:'#d8343f',b:'#ffffff',ear:'tip',tail:'nine',x:'nine',ey:'#8e1f2b',au:'#ff8a7a'},
 moon:{n:'กระต่ายจันทรา',r:3,m:'#dfe3ff',d:'#8f95ee',b:'#f7f8ff',ear:'long',tail:'puff',x:'moon',sn:'teeth',ey:'#5a52d6',k:'#8f95ee',bh:'moon',au:'#c9ccff'},
 naga:{n:'พญานาคน้อย',r:3,m:'#2fa66a',d:'#0f6b45',b:'#f7dc8a',ear:'naga',tail:'naga',x:'naga',sn:'dino',ey:'#b3201f',bd:'scale',au:'#8df0b4'},
 uni:{n:'ยูนิคอร์น',r:3,m:'#fdfbff',d:'#b59cf0',b:'#f4edff',ear:'pony',tail:'mane',x:'uni',k:'#ee7c90',ey:'#6a4bc0',au:'#ffc3ee'},
 crys:{n:'กวางคริสตัล',r:3,g:['#e6fbff','#9fdcf5','#7fb0f0'],d:'#4b8fd8',b:'#f2fdff',ear:'crys',tail:'crys',x:'crys',ey:'#1f5fb0',au:'#9ff0ff'},
 drag:{n:'มังกรหยก',r:3,m:'#3fb79b',d:'#1f7a6b',b:'#f7e7a6',ear:'horn',tail:'drag',x:'drag',sn:'drag',ey:'#7a4b06',bk:'drag',bd:'scale',au:'#7af0cf'},
 phoe:{n:'ฟีนิกซ์',r:3,g:['#ffd84a','#ff8a2b','#e0302d'],d:'#c4201f',b:'#ffe9a0',ear:'flame',tail:'flame',x:'phoe',sn:'chick',foot:'#b5651d',ey:'#7a1512',bk:'phoe',au:'#ffb13d'},
 gal:{n:'แมวกาแล็กซี',r:3,g:['#5b3fc4','#2c2a7c','#151a4a'],d:'#8f6bff',b:'#4a3fae',ear:'tri',tail:'curl',x:'gal',k:'#ff9ed8',mk:'#c9c2ff',ey:'#7ff0ff',pu:1,ei:'#c06bff',au:'#8f7bff'},
 // Secret
 void:{n:'แมวเงาจันทรา',r:4,g:['#2a2440','#0d0a18'],d:'#7b3ff2',b:'#1c1730',ear:'tri',tail:'shadow',x:'void',k:'#b58cff',mk:'#b58cff',ey:'#5ff6ff',pu:1,ei:'#7b3ff2',bh:'eclipse',au:'#7b3ff2'},
 ser:{n:'กระต่ายเทพจุติ',r:4,g:['#ffffff','#fff3cf'],d:'#f5c542',b:'#ffffff',ear:'longg',tail:'puff',x:'ser',sn:'teeth',k:'#f5a0b0',ey:'#c98a0c',bk:'ser',bh:'halo',au:'#ffe27a'},
 auro:{n:'จิ้งจอกแสงเหนือ',r:4,g:['#f0fffb','#a8f5e0','#8fb8ff'],d:'#3fd6c0',b:'#f4fffd',ear:'tip',tail:'auro',x:'auro',ey:'#0f7f9c',bh:'',au:'#6ff5d0'},
 sing:{n:'ราชสีห์หิมพานต์',r:4,g:['#ffe98f','#f5b92e','#d98a12'],d:'#b3201f',b:'#fff2bf',ear:'round',ec:'#e0a020',ei:'#b3201f',tail:'kanok',x:'sing',sn:'muz',ey:'#7a1512',bh:'kanok',au:'#ffcf3d'},
 cosm:{n:'มังกรดาราจักร',r:4,g:['#ff7ad9','#6a4bff','#14205c'],d:'#2bd9ff',b:'#1d2a78',ear:'hornc',tail:'cosm',x:'cosm',sn:'drag',ey:'#fff27a',pu:1,bk:'cosm',bh:'ring',bd:'stars',au:'#b46bff'},
 // Exclusive
 pega:{n:'เพกาซัสสายรุ้ง',r:5,g:['#ffffff','#fff4fd','#ffe1f4'],d:'#ff8ac2',b:'#ffffff',ear:'pony',tail:'rain',x:'pega',k:'#ff8ac2',ey:'#5a3fd0',bk:'pega',bh:'rain',foot:'#f5c542',au:'#ffd36b'},
 saku:{n:'แพนด้าซากุระ',r:5,g:['#ffffff','#fff0f4','#ffdbe6'],d:'#e8628f',b:'#fff7fa',ear:'round',ec:'#e8628f',ei:'#ffd0de',limb:'#e8628f',tail:'',x:'saku',sn:'muz',ey:'#6d1238',bh:'saku',au:'#ff9cc0'},
 raiju:{n:'พยัคฆ์สายฟ้า',r:5,g:['#f4fdff','#8fdcff','#3f74ff'],d:'#10267f',b:'#eafcff',ear:'round',ec:'#2f55d8',ei:'#ffe04a',tail:'bolt',x:'raiju',sn:'muz',ey:'#0a1b66',bh:'storm',au:'#4cc3ff'}};
const ITEMS={
 // หมวก
 leaf:{n:'ใบไม้บนหัว',s:'head',r:0},cap:{n:'หมวกแก๊ป',s:'head',r:0},daisy:{n:'ดอกเดซี่ทัดหู',s:'head',r:0},bow:{n:'โบว์ติดหัว',s:'head',r:0},party:{n:'หมวกปาร์ตี้',s:'head',r:0},bucket:{n:'หมวกบักเก็ต',s:'head',r:0},beanie:{n:'หมวกไหมพรม',s:'head',r:0},
 chef:{n:'หมวกเชฟ',s:'head',r:1},straw:{n:'หมวกฟางดอกไม้',s:'head',r:1},santa:{n:'หมวกซานต้า',s:'head',r:1},cowboy:{n:'หมวกคาวบอย',s:'head',r:1},phones:{n:'หูฟังเกมมิ่ง',s:'head',r:1},berry:{n:'หมวกสตรอว์เบอร์รี',s:'head',r:1},
 pirate:{n:'หมวกโจรสลัด',s:'head',r:2},wizard:{n:'หมวกพ่อมด',s:'head',r:2},viking:{n:'หมวกไวกิ้ง',s:'head',r:2},grad:{n:'หมวกรับปริญญา',s:'head',r:2},wreath:{n:'มงกุฎดอกไม้',s:'head',r:2},tiara:{n:'เทียร่าเพชร',s:'head',r:2},
 horns:{n:'เขาปีศาจไฟ',s:'head',r:3},halo:{n:'วงแหวนเทวดา',s:'head',r:3},crown:{n:'มงกุฎทอง',s:'head',r:3},chada:{n:'ชฎาทองคำ',s:'head',r:3},
 flamec:{n:'มงกุฎเพลิงอมตะ',s:'head',r:4},galc:{n:'มงกุฎดาราจักร',s:'head',r:4},
 // แว่น
 round:{n:'แว่นกลม',s:'eyes',r:0},square:{n:'แว่นเหลี่ยม',s:'eyes',r:0},patch:{n:'ผ้าปิดตา',s:'eyes',r:0},
 sun:{n:'แว่นกันแดด',s:'eyes',r:1},mono:{n:'แว่นข้างเดียว',s:'eyes',r:1},heart:{n:'แว่นหัวใจ',s:'eyes',r:1},
 pixel:{n:'แว่นพิกเซล',s:'eyes',r:2},gog:{n:'แว่นนักบิน',s:'eyes',r:2},masq:{n:'หน้ากากแฟนซี',s:'eyes',r:2},
 star:{n:'แว่นดาวทอง',s:'eyes',r:3},cyber:{n:'แว่นไซเบอร์',s:'eyes',r:3},
 cosmv:{n:'เนตรเอกภพ',s:'eyes',r:4},
 // คอ
 band:{n:'ผ้าพันคอลายจุด',s:'neck',r:0},scarf:{n:'ผ้าพันคอ',s:'neck',r:0},tie:{n:'หูกระต่าย',s:'neck',r:0},
 bell:{n:'กระดิ่งทอง',s:'neck',r:1},lei:{n:'พวงมาลัยดอกไม้',s:'neck',r:1},medal:{n:'เหรียญแชมป์',s:'neck',r:1},
 pearl:{n:'สร้อยไข่มุก',s:'neck',r:2},ruff:{n:'ขนเฟอร์ขาว',s:'neck',r:2},
 gem:{n:'สร้อยอัญมณี',s:'neck',r:3},sunp:{n:'จี้สุริยเทพ',s:'neck',r:3},
 orbit:{n:'สร้อยวงโคจร',s:'neck',r:4},
 // เสื้อ
 tee:{n:'เสื้อลายทาง',s:'body',r:0,sl:'#fff'},dot:{n:'เสื้อลายจุด',s:'body',r:0,sl:'#ffd45e'},rain:{n:'เสื้อกันฝน',s:'body',r:0,sl:'#ffd23f'},knit:{n:'สเวตเตอร์หัวใจ',s:'body',r:0,sl:'#e88a9c'},
 over:{n:'เอี๊ยมยีนส์',s:'body',r:1},foot:{n:'ชุดฟุตบอล',s:'body',r:1,sl:'#2f9e62'},hawaii:{n:'เสื้อฮาวาย',s:'body',r:1,sl:'#1fa3b8'},hood:{n:'ฮู้ดสีม่วง',s:'body',r:1,sl:'#8a6bd6'},gown:{n:'เสื้อกาวน์หมอ',s:'body',r:1,sl:'#fff'},
 suit:{n:'สูทหล่อ',s:'body',r:2,sl:'#2b3046'},kimono:{n:'กิโมโนซากุระ',s:'body',r:2,sl:'#d8476b'},thai:{n:'ชุดไทยสไบทอง',s:'body',r:2},ninja:{n:'ชุดนินจา',s:'body',r:2,sl:'#2a2c3a'},astro:{n:'ชุดนักบินอวกาศ',s:'body',r:2,sl:'#f1f4fa'},
 royal:{n:'ชุดราชา',s:'body',r:3,sl:'#b3203a'},armor:{n:'เกราะอัศวิน',s:'body',r:3,sl:'#aab5c9'},emper:{n:'ชุดจักรพรรดิมังกร',s:'body',r:3,sl:'#f0b92c'},
 nebu:{n:'ชุดคลุมเนบิวลา',s:'body',r:4,sl:'#3a2a9c'},
 // หลัง
 bag:{n:'เป้นักเรียน',s:'back',r:0},shell:{n:'กระดองเต่า',s:'back',r:0},
 batw:{n:'ปีกค้างคาว',s:'back',r:1},cape:{n:'ผ้าคลุมฮีโร่',s:'back',r:1},
 leafw:{n:'ปีกภูตใบไม้',s:'back',r:2},blades:{n:'ดาบคู่สะพายหลัง',s:'back',r:2},jet:{n:'เจ็ตแพ็ก',s:'back',r:2},
 fly:{n:'ปีกผีเสื้อ',s:'back',r:3},angel:{n:'ปีกเทวดา',s:'back',r:3},demon:{n:'ปีกจอมมาร',s:'back',r:3},
 phoew:{n:'ปีกเพลิงฟีนิกซ์',s:'back',r:4},galw:{n:'ปีกดาราจักร',s:'back',r:4},
 // ของถือ
 pencil:{n:'ดินสอยักษ์',s:'hand',r:0},ice:{n:'ไอศกรีม',s:'hand',r:0},ball:{n:'ลูกโป่ง',s:'hand',r:0},
 book:{n:'หนังสือศัพท์',s:'hand',r:1},boba:{n:'ชานมไข่มุก',s:'hand',r:1},bouq:{n:'ช่อดอกไม้',s:'hand',r:1},umb:{n:'ร่มใส',s:'hand',r:1},
 guitar:{n:'กีตาร์ไฟฟ้า',s:'hand',r:2},sword:{n:'ดาบผู้กล้า',s:'hand',r:2},wand:{n:'คทาดวงดาว',s:'hand',r:2},
 fireb:{n:'ลูกไฟวิเศษ',s:'hand',r:3},tri:{n:'ตรีศูลสมุทร',s:'hand',r:3},
 orb:{n:'ลูกแก้วเอกภพ',s:'hand',r:4},
 // ฉาก
 sky:{n:'ท้องฟ้าใส',s:'bg',r:0},classr:{n:'ห้องเรียน',s:'bg',r:0},
 garden:{n:'สวนดอกไม้',s:'bg',r:1},autumn:{n:'ป่าใบไม้ร่วง',s:'bg',r:1},city:{n:'เมืองกลางคืน',s:'bg',r:1},
 beach:{n:'ชายทะเล',s:'bg',r:2},snow:{n:'หมู่บ้านหิมะ',s:'bg',r:2},sakura:{n:'สวนซากุระ',s:'bg',r:2},sea:{n:'ใต้ทะเลลึก',s:'bg',r:2},
 night:{n:'คืนดาวตก',s:'bg',r:3},cloud:{n:'ปราสาทบนเมฆ',s:'bg',r:3},lava:{n:'ภูเขาไฟ',s:'bg',r:3},
 galx:{n:'ใจกลางกาแล็กซี',s:'bg',r:4},heav:{n:'วิมานสวรรค์',s:'bg',r:4}};
// ช่วงราคาและ Famous ของแต่ละระดับ [ต่ำสุด, สูงสุด]
const RANGE={pet:{mo:[[2,10],[12,20],[25,40],[50,75],[100,140]],c:[[80,230],[340,720],[1100,2300],[5000,9500],[60000,100000]],f:[[10,25],[40,80],[150,300],[1000,2000],[10000,18000]]},
 item:{c:[[50,180],[220,520],[650,1400],[2000,5200],[30000,50000]],f:[[5,18],[20,50],[80,180],[500,1100],[5000,9000]]}};
for(const [kind,T] of [['pet',PETS],['item',ITEMS]])for(let r=0;r<5;r++){const ks=Object.keys(T).filter(k=>T[k].r===r);ks.forEach((k,i)=>{const t=i/Math.max(1,ks.length-1),v=a=>a[0]+(a[1]-a[0])*t,q=RANGE[kind];T[k].c=Math.round(v(q.c[r])/10)*10;T[k].f=Math.round(v(q.f[r]));if(q.mo)T[k].mo=Math.round(v(q.mo[r]))})}
Object.keys(PETS).filter(k=>PETS[k].r===5).forEach((k,i)=>{PETS[k].c=0;PETS[k].f=20000+i*2500;PETS[k].mo=160+i*20});
// mo = เงินจากตอบเร็วและเติมคำที่ได้เพิ่ม เป็น %  คิดจากตัวที่พาออกมาเท่านั้น
// สกิลเบสิกของ Common ถึง Mystic: [ชนิด, ค่า, ชื่อ, ไอเทม]  ทุกค่าอ่อนกว่าสกิลของ Secret กับ Exclusive ที่เป็นแบบเดียวกัน
const SKT={f:n=>'จบรอบที่ได้เหรียญ ได้เพิ่มอีก '+n+' เหรียญ',p:n=>'ตอบถูกครบทั้งรอบ ได้เพิ่มอีก '+n+' เหรียญ',q:n=>'เหรียญจากตอบเร็วเพิ่มอีก '+n+'%',z:n=>'เหรียญจากเติมคำเพิ่มอีก '+n+'%',x:n=>'เก็บ EXP ที่ถูกหักคืนได้เพิ่มข้อละ '+n,r:n=>'สัตว์หรือของซ้ำคืนเหรียญเพิ่ม '+n+'%',
 m:n=>'ของแกล้งที่โดนหายเร็วขึ้น '+n+'%',b:n=>'ระเบิดที่โดนหายเร็วขึ้น '+n+'%',g:n=>'ได้เวลาเพิ่มข้อละ '+n+' วินาทีในตอบเร็วและเติมคำ',w:n=>'เจอเหรียญในกล่องปริศนาที่เพื่อนส่งมา ได้เพิ่ม '+n+'%',t:n=>'น้ำยา Lucky และน้ำยาเงินอยู่นานขึ้น '+n+'%',d:n=>'โอกาสดรอปไอเทมทุกชนิดเพิ่มขึ้น '+n+'% จากเดิม',
 i:(n,x)=>'โอกาสดรอป'+x[1]+'เพิ่มขึ้น '+n+'% จากเดิม',s:n=>'โดนตั๋วขโมยแล้วแพ้ เสียเหรียญน้อยลง '+n+'%',c:n=>'ค่าสุ่มตู้ลดลง '+n+'%',l:n=>'โอกาสออกระดับ Rare ขึ้นไปจากตู้เพิ่มขึ้น '+n+'% จากเดิม'};
const SKB={cat:['f',2,'อุ้งเท้านำโชค'],mouse:['z',5,'แทะทีละคำ'],chick:['x',1,'จิกเก็บ EXP'],dog:['q',5,'คาบไว'],pig:['r',5,'กระปุกออมสิน'],catg:['m',5,'ไม่แคร์โลก'],frog:['b',5,'กระโดดหลบ'],bunny:['g',.2,'หูไวตาไว'],duck:['w',10,'ก้าบรับของ'],ham:['f',3,'ตุนไว้ในแก้ม'],cow:['p',5,'นมสดชื่นใจ'],dal:['q',6,'จุดต่อจุด'],sheep:['t',5,'นุ่มนิ่มอุ่นนาน'],calico:['d',5,'สามสีสามโชค'],tux:['z',6,'สุภาพบุรุษนักอ่าน'],shiba:['p',6,'ยิ้มกวนชวนครบ'],
 bear:['f',5,'โหลน้ำผึ้ง'],monkey:['i',25,'เจ้าแห่งกล้วย',['b8','เปลือกกล้วย']],ele:['m',10,'หนังหนา'],fox:['s',10,'จิ้งจอกรู้ทัน'],hedge:['m',12,'ขนหนาม'],koala:['g',.3,'ไม่ต้องรีบ'],capy:['b',12,'ชิลได้ทุกที่'],panda:['r',10,'ไผ่รีไซเคิล'],rac:['i',20,'หัวขโมยตัวน้อย',['b5','ตั๋วขโมย']],deer:['z',9,'ย่องเบาในป่าคำ'],owl:['x',2,'ติวเตอร์กลางคืน'],tiger:['q',9,'ตะปบคำตอบ'],lion:['p',10,'เจ้าป่าไม่พลาด'],polar:['t',10,'แช่แข็งน้ำยา'],
 pengu:['c',3,'ลื่นไถลลดราคา'],bee:['f',8,'ขนน้ำหวาน'],siam:['q',13,'แมวหลวงตาไว'],redp:['d',10,'หางพวงค้นของ'],alpa:['r',15,'ขนปุยมีราคา'],bat:['b',18,'หลบในความมืด'],shark:['s',18,'ใครกล้าขโมย'],axo:['m',18,'งอกใหม่ได้'],dino:['p',15,'คำรามเต็มสิบ'],arct:['t',15,'หิมะไม่ละลาย'],leo:['g',.5,'ก้าวเงียบบนหิมะ'],
 nine:['d',15,'เก้าหางเก้าโชค'],moon:['t',25,'แสงจันทร์ค้างคืน'],naga:['s',30,'เฝ้าสมบัติบาดาล'],uni:['l',8,'เขาพรวิเศษ'],crys:['m',30,'เกราะคริสตัล'],drag:['f',15,'มังกรเฝ้าทอง'],phoe:['b',30,'เกิดใหม่จากเถ้า'],gal:['c',6,'ส่วนลดข้ามกาแล็กซี']};
// สกิลเฉพาะตัวของ Secret และ Exclusive ใช้ได้เมื่อพาตัวนั้นออกมา
const SKL={
 void:['เงาล่องหน','มีโอกาส 50% หลบระเบิดและของแกล้งที่เพื่อนใช้ใส่คุณ'],
 ser:['พรเทพจุติ','โอกาสดรอปไอเทมทุกชนิดหลังจบรอบ ×1.5'],
 auro:['แสงเหนือค้างฟ้า','น้ำยา Lucky และน้ำยาเงินอยู่นาน 7 นาทีครึ่ง แทน 5 นาที'],
 sing:['ผู้พิทักษ์คลัง','โดนตั๋วขโมยแล้วแพ้ เสียเหรียญแค่ครึ่งเดียว'],
 cosm:['แรงโน้มถ่วงดารา','สุ่มตู้แต่ละครั้งมีโอกาส 15% ได้ค่าสุ่มคืน'],
 pega:['สายรุ้งนำโชค','โอกาสออกระดับ Rare ขึ้นไปจากตู้ ×1.5 ตลอดเวลา และ Mystic ขึ้นไปจากกล่องพิเศษ ×1.5 ด้วย'],
 saku:['ม่านซากุระ','กันระเบิดและของแกล้งได้ทั้งหมด'],
 raiju:['สายฟ้าสะท้อน','มีโอกาส 50% สะท้อนระเบิดและของแกล้งกลับไปหาคนใช้ และตั๋วขโมยของคุณได้ 15% แทน 10%']};
for(const k in SKB)SKL[k]=[SKB[k][2],SKT[SKB[k][0]](SKB[k][1],SKB[k][3])];

let NID=0;const uid=()=>'pz'+(++NID);
const mir=s=>s+'<g transform="matrix(-1 0 0 1 200 0)">'+s+'</g>';
const P=(d,f,x='')=>`<path d="${d}" fill="${f}" ${x}/>`,E_=(x,y,a,b,f,t='')=>`<ellipse cx="${x}" cy="${y}" rx="${a}" ry="${b}" fill="${f}" ${t}/>`;
const L_=(d,c,w=3,x='')=>`<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" ${x}/>`;
const T_=(t,s)=>`<g transform="${t}">${s}</g>`;
const spark=(x,y,s,c='#fff',cl='')=>`<path class="${cl}" d="M${x} ${y-s}Q${x+s*.14} ${y-s*.14} ${x+s} ${y}Q${x+s*.14} ${y+s*.14} ${x} ${y+s}Q${x-s*.14} ${y+s*.14} ${x-s} ${y}Q${x-s*.14} ${y-s*.14} ${x} ${y-s}Z" fill="${c}"/>`;
const flower=(x,y,r,c,m='#ffd94a')=>[0,72,144,216,288].map(a=>`<circle cx="${x}" cy="${y-r}" r="${r*.78}" fill="${c}" transform="rotate(${a} ${x} ${y})"/>`).join('')+E_(x,y,r*.6,r*.6,m);
const grad=(cs,f,v)=>{const i=uid();return `<linearGradient id="${i}" ${v||'x1="0" y1="0" x2=".4" y2="1"'}>${cs.map((c,k)=>`<stop offset="${k/(cs.length-1)}" stop-color="${c}"/>`).join('')}</linearGradient>`+f(`url(#${i})`)};
const HEADD='M44 82A56 48 0 1 1 156 82A56 48 0 1 1 44 82Z',TORSO='M60 144Q100 124 140 144Q148 172 139 194Q100 206 61 194Q52 172 60 144Z',BODYD='M57 168A43 41 0 1 1 143 168A43 41 0 1 1 57 168Z';
const clip=(d,s)=>{const i=uid();return `<clipPath id="${i}"><path d="${d}"/></clipPath><g clip-path="url(#${i})">${s}</g>`};
const STARS=[[62,60],[84,46],[118,52],[138,72],[70,108],[132,108],[100,62],[148,90],[54,86]];

const ear3=(p,o,i)=>P(o,p.ec||p.m)+P(i,p.ei||'#ffc3b0');
const EAR={
 tri:p=>mir(ear3(p,'M50 72Q42 22 52 12Q76 18 94 44Z','M58 56Q53 32 58 25Q72 31 80 44Z')),
 tip:p=>mir(P('M48 74Q36 18 46 4Q76 14 96 44Z',p.m)+P('M43 28Q41 10 46 4Q58 8 67 16Z',p.d)+P('M57 56Q52 34 56 26Q71 33 79 44Z',p.b)),
 fold:p=>mir(ear3(p,'M50 66Q42 28 52 18Q74 24 90 44Z','M58 54Q53 36 58 30Q70 35 77 44Z')),
 redp:p=>mir(P('M46 70Q32 30 48 16Q74 18 90 44Z','#fff')+P('M56 58Q46 36 54 28Q70 32 78 46Z',p.d)),
 flop:()=>'',long:p=>mir(T_('rotate(-9 74 40)',E_(74,8,15,44,p.m)+E_(74,12,7,31,p.d))),
 longg:p=>mir(T_('rotate(-14 74 40)',E_(74,4,16,48,'#fff','stroke="#f5c542" stroke-width="3"')+E_(74,8,7,34,'#ffe08a')+E_(74,36,17,5,'#f5c542'))),
 round:p=>mir(E_(57,44,19,19,p.ec||p.m)+E_(57,45,10,10,p.ei||p.b)),
 mouse:p=>mir(E_(48,40,27,27,p.m)+E_(49,41,17,17,'#ffc3cd')),ham:p=>mir(E_(60,42,13,13,p.m)+E_(60,43,7,7,p.d)),
 tuft:p=>L_('M100 38Q94 22 102 12M100 38Q108 26 116 20',p.d,6),curlt:p=>L_('M100 36Q98 16 114 16Q122 22 112 28',p.d,6),
 pig:p=>mir(P('M54 60Q42 26 52 18Q78 22 90 44Z',p.m)+P('M52 18Q78 22 84 38Q64 34 50 46Q45 28 52 18Z',p.d)),
 frog:p=>mir(E_(72,52,21,21,p.m)),
 cow:p=>mir(T_('rotate(18 40 64)',E_(38,64,20,11,p.d)+E_(38,64,12,6,'#f2b3c0'))+P('M70 42Q58 34 60 16Q72 22 82 38Z','#e8d6b8')),
 sheep:p=>mir(T_('rotate(-18 42 82)',E_(38,82,17,10,p.m)+E_(38,82,10,5,'#f2b3c0'))),
 monkey:p=>mir(E_(42,84,17,18,p.m)+E_(43,84,10,11,p.b)),ele:p=>mir(E_(34,84,35,40,p.m)+E_(36,86,24,29,'#f3c0cb')),
 koala:p=>mir([[30,48],[24,64],[34,76],[46,40],[44,60]].map(([x,y])=>E_(x,y,17,17,p.m)).join('')+E_(40,60,15,15,'#f3d3da')),
 deer:p=>mir(T_('rotate(24 42 56)',E_(40,56,21,11,p.m)+E_(40,56,13,6,'#f7c9b8'))+L_('M78 40Q72 18 78 2M75 22Q64 18 60 6M77 12Q86 8 88 -2','#7a5230',6)),
 owl:p=>mir(P('M56 58Q38 26 42 6Q66 18 90 38Z',p.d)),
 ant:p=>mir(L_('M84 40Q80 18 66 10',p.d,4.5)+E_(64,8,7,7,p.d)),
 bat:p=>mir(P('M52 70Q30 24 40 -6Q72 6 92 42Z',p.m)+P('M56 58Q42 24 46 8Q66 18 80 44Z','#e7a7d0')+L_('M60 46L50 18M68 42L56 20',p.m,2.5)),
 fin:p=>P('M78 42Q84 6 116 -6Q110 20 124 42Z',p.d),alpa:p=>mir(P('M66 44Q58 14 68 0Q80 14 82 40Z',p.m)+P('M70 38Q66 18 70 10Q76 20 76 36Z','#f2b9b0')),
 gill:p=>mir([[-32,52],[-4,66],[22,84]].map(([a,y])=>T_(`rotate(${a} 50 ${y})`,E_(26,y,26,7,p.d)+E_(22,y,18,3,'#ff9cb8'))).join('')),
 pony:p=>mir(P('M58 50Q50 20 62 10Q80 22 84 42Z',p.m)+P('M64 42Q60 26 64 20Q74 28 76 40Z','#ffd0e4')),
 horn:p=>mir(P('M66 46Q44 30 46 2Q62 8 84 38Z','#f3d27a')+P('M54 30Q62 26 68 20L60 11Q52 14 48 18Z','#d9ad45')+P('M47 84Q18 72 14 50Q36 48 56 62Z',p.d)),
 hornc:p=>mir(P('M66 46Q34 30 34 -14Q58 -4 86 38Z','#ffe07a')+P('M40 14Q50 10 56 4L46 -6Q38 0 36 4Z','#fff6c8')+P('M50 32Q62 28 68 22L60 12Q50 16 44 20Z','#fff6c8')+P('M47 84Q10 78 2 46Q34 42 56 62Z',p.d)+P('M44 76Q22 68 16 54Q34 54 50 64Z','#b9f5ff')),
 naga:p=>mir(P('M50 84Q22 82 16 62Q26 64 28 56Q40 56 56 66Z','#f5c542'))+P('M64 46Q60 18 78 12Q78 -2 92 -8Q90 -26 100 -36Q110 -26 108 -8Q122 -2 122 12Q140 18 136 46Q100 34 64 46Z','#f5c542')+P('M80 42Q80 20 92 14Q92 0 100 -12Q108 0 108 14Q120 20 120 42Q100 36 80 42Z','#d8343f')+P('M100 4Q108 18 100 34Q92 18 100 4Z','#ffe9a0'),
 crys:p=>mir(T_('rotate(22 42 58)',E_(40,58,21,11,'#9fdcf5')+E_(40,58,13,6,'#e6fbff'))+P('M76 42L66 12L50 8L64 2L62 -18L74 -2L84 -24L86 2L98 -4L88 14L88 40Z','#bff3ff','stroke="#6fb6ee" stroke-width="2" stroke-linejoin="round"')+P('M74 -2L84 -24L82 8L80 40Z','#fff','opacity=".8"')),
 flame:p=>P('M74 42Q66 20 80 6Q82 18 88 18Q84 -8 102 -30Q104 -8 112 0Q116 -8 114 -16Q134 6 126 42Q100 34 74 42Z','#e0302d')+P('M84 40Q80 24 90 16Q94 22 96 20Q96 2 104 -8Q106 12 114 18Q122 26 116 40Q100 34 84 40Z','#ffc93d')};
const taper=(p,c)=>L_('M134 190Q176 192 170 154Q166 138 154 146',c,15);
const BOLT='M0 -22L-11 3H-2L-6 22L12 -6H2L7 -22Z',RAIN=['#ff6f91','#ffb04a','#ffe45c','#6fdc8c','#55b8ff','#a67bff'];
const TAIL={
 rain:()=>RAIN.map((c,i)=>L_(`M130 ${172+i*5}Q${186-i*5} ${158+i*6} ${186-i*6} ${210-i*2}`,c,7)).join(''),
 bolt:()=>P('M130 190L164 182L154 168L184 156L172 142L198 112L190 146L200 152L178 172L186 184L134 204Z','#ffe04a','stroke="#f0a012" stroke-width="3" stroke-linejoin="round"'),
 curl:p=>taper(p,p.tc||p.m),stub:p=>L_('M136 184Q156 178 160 160',p.m,14),puff:p=>E_(146,188,15,15,'#fff')+E_(148,192,10,9,'#eadfe3'),
 thin:p=>L_('M134 194Q166 200 172 176Q176 160 166 156',p.d,5),pig:p=>L_('M138 178Q154 180 152 168Q144 164 146 174Q154 186 166 176',p.d,5),
 tuft:p=>L_('M134 194Q168 200 170 168',p.m,7)+E_(170,160,10,14,p.d),
 shiba:p=>L_('M132 186Q172 186 168 154Q158 138 146 150Q146 162 156 160',p.m,17)+L_('M152 152Q146 154 150 160',p.b,8),
 ring:p=>L_('M132 192Q182 200 178 152Q176 134 164 134',p.x==='redp'?p.tr:p.m,21)+L_('M132 192Q182 200 178 152Q176 134 164 134',p.x==='redp'?p.m:p.d,21,'stroke-dasharray="9 13" style="stroke-linecap:butt"')+L_('M166 134H164',p.d,20),
 bush:p=>P('M130 198Q186 204 184 152Q182 128 166 122Q168 150 150 160Q134 170 130 198Z',p.m)+P('M184 152Q182 128 166 122Q168 136 161 148Q172 154 184 152Z',p.b),
 fin:p=>P('M130 196Q180 206 186 160Q160 158 130 176Z',p.d),shark:p=>P('M130 190Q160 194 170 170L160 140Q184 144 184 168Q196 178 190 200Q176 190 168 192Q150 206 130 200Z',p.m),
 dino:p=>P('M126 202Q184 212 190 158Q168 180 138 168Z',p.m)+[[150,172,-20],[166,166,-34],[179,156,-48]].map(([x,y,a])=>T_(`rotate(${a} ${x} ${y})`,P(`M${x-8} ${y+4}L${x} ${y-12}L${x+8} ${y+4}Z`,p.d))).join(''),
 nine:p=>[-72,-54,-36,-18,0,18,36,54,72].map(a=>T_(`rotate(${a} 100 188)`,P('M92 188Q78 110 100 72Q122 110 108 188Z',p.m,'stroke="#eadccb" stroke-width="1.5"')+P('M88 104Q92 84 100 72Q108 84 112 104Q100 96 88 104Z',p.d))).join(''),
 auro:()=>grad(['#ff8ae8','#8f7bff','#43d9ff','#5ff5b0'],u=>[-80,-60,-40,-20,0,20,40,60,80].map((a,i)=>T_(`rotate(${a} 100 190)`,P('M90 190Q66 100 100 44Q134 100 110 190Z',u,`opacity="${i%2?.95:.78}"`)+P('M97 170Q88 110 100 66Q112 110 103 170Z','#fff','opacity=".45"'))).join(''),'x1="0" y1="0" x2="0" y2="1"'),
 mane:()=>['#f79ac0','#f7cf6b','#8fd8e8','#b59cf0'].map((c,i)=>L_(`M132 ${176+i*5}Q${176-i*4} ${168+i*4} ${178-i*5} ${212-i*3}`,c,9)).join(''),
 drag:p=>P('M128 200Q182 214 178 156L186 146L166 138L158 156L166 158Q164 186 128 178Z',p.m)+P('M186 146L176 122L160 142Z','#f0a73a'),
 cosm:p=>grad(['#ff7ad9','#6a4bff','#2bd9ff'],u=>P('M126 204Q194 218 188 150Q182 126 160 132Q178 148 168 170Q158 186 128 178Z',u))+spark(162,124,15,'#fff27a')+E_(182,176,2.4,2.4,'#fff')+E_(160,194,2,2,'#fff'),
 naga:p=>L_('M130 196Q190 204 180 164Q168 138 186 124',p.m,17)+P('M172 130Q176 96 198 92Q190 106 198 118Q194 134 182 138Z','#f5c542'),
 crys:()=>P('M130 190L166 178L184 190L172 160L180 142L156 156L136 166Z','#bff3ff','stroke="#6fb6ee" stroke-width="2" stroke-linejoin="round"'),
 flame:()=>P('M126 200Q190 214 192 158Q194 136 182 118Q182 140 172 144Q174 124 162 112Q164 150 146 160Q134 168 126 200Z','#e0302d')+P('M134 198Q176 200 178 164Q172 170 166 166Q168 152 162 144Q160 166 148 174Z','#ffb42e'),
 shadow:p=>P('M128 200Q186 210 188 156Q186 124 164 106Q170 128 160 138Q158 124 148 118Q154 150 140 164Z','#5a2bd0')+P('M134 198Q172 198 174 162Q170 142 162 134Q164 154 154 160Q146 176 134 198Z','#b58cff','opacity=".8"'),
 kanok:()=>L_('M132 196Q176 200 174 168','#f5b92e',9)+P('M158 168Q150 140 166 128Q164 114 178 100Q176 116 186 120Q198 134 190 154Q184 170 170 174Z','#d8343f')+P('M166 162Q162 144 172 136Q172 126 178 116Q180 128 184 134Q188 148 180 160Z','#ffe07a')};
const ring12=(r,f)=>Array.from({length:14},(_,i)=>i*360/14).map(a=>T_(`rotate(${a} 100 84)`,f(r))).join('');
const BEHIND={
 rain:()=>RAIN.map((c,i)=>L_(`M${2+i*7} 100A${98-i*7} ${102-i*7} 0 0 1 ${198-i*7} 100`,c,7.5,'style="stroke-linecap:butt"')).join('')+mir(E_(16,104,17,12,'#fff')+E_(32,110,15,11,'#fff')+E_(4,110,13,9,'#fff')),
 saku:()=>L_('M22 118A88 88 0 1 1 178 118','#8a5a4a',6)+mir(L_('M40 12Q28 4 24 -10M16 60Q4 54 -2 42','#8a5a4a',4))+[[-118,15],[-96,11],[-76,16],[-54,12],[-32,17],[-11,12],[11,16],[32,12],[54,17],[76,12],[96,15],[118,11]].map(([a,z],i)=>{const t=a*Math.PI/180;return flower(100+Math.sin(t)*90,66-Math.cos(t)*88,z*.72,i%3===1?'#fff0f5':i%3?'#ff8fb5':'#ffb3cd','#ffd94a')}).join('')+[[6,150],[192,158],[-2,100],[204,112]].map(([x,y],i)=>E_(x,y,6,3.6,'#ff9cc0',`transform="rotate(${i*50-30} ${x} ${y})"`)).join(''),
 storm:()=>E_(100,66,90,90,'none','stroke="#bff0ff" stroke-width="3" stroke-dasharray="60 16"')+E_(100,66,82,82,'#1c2f9a','opacity=".55"')+[-112,-75,-38,0,38,75,112].map((a,i)=>T_(`rotate(${a} 100 66) translate(100 ${i%2?-20:-26}) scale(${i%2?.85:1.1})`,P(BOLT,i%2?'#8fe6ff':'#ffe04a','stroke="#fff" stroke-width="2" stroke-linejoin="round"'))).join(''),
 mane:p=>ring12(0,()=>E_(100,28,18,20,p.d))+E_(100,84,60,56,p.d),
 spike:p=>Array.from({length:19},(_,i)=>-126+i*14).map(a=>T_(`rotate(${a} 100 88)`,P('M86 46L100 14L114 46Z',p.d))).join('')+E_(100,86,58,52,p.d)+Array.from({length:12},(_,i)=>20+i*14).map(a=>T_(`rotate(${a} 100 170)`,P('M90 126L100 112L110 126Z',p.d))).join(''),
 dino:p=>[-52,-26,0,26,52].map(a=>T_(`rotate(${a} 100 86)`,P('M86 42L100 14L114 42Z',p.d))).join(''),
 moon:()=>P('M118 -32A66 66 0 1 0 172 66A54 54 0 0 1 118 -32Z','#fff3b8')+spark(160,0,10,'#fff3b8','tw'),
 halo:()=>E_(100,64,88,88,'none','stroke="#f5c542" stroke-width="5"')+E_(100,64,80,80,'none','stroke="#ffe9a0" stroke-width="2"')+Array.from({length:16},(_,i)=>i*22.5).map(a=>T_(`rotate(${a} 100 64)`,P(a%45?'M96 -24L100 -34L104 -24Z':'M94 -24L100 -44L106 -24Z','#f5c542'))).join(''),
 eclipse:()=>E_(100,66,90,90,'#b58cff','opacity=".35"')+E_(100,66,82,82,'#3c2478')+L_('M28 98A78 78 0 0 1 120 -10','#e9dcff',5),
 ring:()=>'',
 kanok:()=>ring12(0,()=>P('M82 44Q74 20 92 8Q92 -8 104 -22Q104 -6 114 4Q126 20 118 44Z','#d8343f')+P('M90 42Q86 22 97 12Q98 2 103 -6Q106 8 110 16Q114 28 110 42Z','#ffd24a'))+E_(100,84,60,54,'#b3201f')};
const BKP={
 pega:()=>mir([['M80 136Q50 58 -14 36Q-14 54 0 62Q-8 78 10 82Q4 98 24 98Q22 114 42 112Q50 130 80 148Z','#ffffff'],['M80 146Q44 96 -8 96Q-2 112 14 114Q12 130 32 130Q36 144 54 142Q64 152 82 156Z','#ffe1f4'],['M82 156Q52 140 14 158Q24 168 36 166Q42 176 56 172Q70 174 84 168Z','#d9e6ff']].map(([d,c])=>P(d,c,'stroke="#f5b8dc" stroke-width="2.5" stroke-linejoin="round"')).join('')+L_('M4 48Q44 66 70 122','#ffb04a',4)+L_('M2 104Q40 110 68 142','#55b8ff',4)),
 drag:p=>mir(P('M70 152Q34 120 16 136Q26 146 24 160Q38 158 42 170Q56 164 72 172Z',p.d)),
 bat:p=>mir(P('M74 148Q44 104 2 112Q16 126 10 146Q26 142 32 158Q46 150 54 166Q62 160 74 170Z',p.d)+L_('M72 152Q40 120 10 116M72 156L32 154',p.m,2.5)),
 bee:()=>mir(T_('rotate(-24 54 140)',E_(40,138,34,18,'#dff4ff','stroke="#9fc9e6" stroke-width="2.5" opacity=".92"'))+T_('rotate(16 54 164)',E_(46,166,24,13,'#dff4ff','stroke="#9fc9e6" stroke-width="2.5" opacity=".92"'))),
 phoe:()=>mir(P('M78 150Q40 80 -2 84Q8 96 2 108Q12 112 8 126Q20 128 20 142Q32 142 36 156Q48 154 54 168Q66 164 78 172Z','#e0302d')+P('M76 154Q48 104 18 100Q26 112 24 120Q34 122 36 134Q46 136 50 148Q62 150 76 164Z','#ffb42e')),
 ser:()=>mir(['M82 138Q54 60 -4 44Q-2 58 10 64Q4 76 20 80Q18 92 34 94Q36 108 52 108Q58 124 82 146Z','M82 150Q40 112 -8 122Q0 134 14 134Q14 146 30 146Q34 158 50 156Q62 164 82 160Z','M82 162Q54 160 22 190Q36 194 46 188Q50 198 62 192Q74 188 84 172Z'].map(d=>P(d,'#fff','stroke="#f5c542" stroke-width="3" stroke-linejoin="round"')).join('')),
 cosm:()=>grad(['#2bd9ff','#6a4bff','#ff7ad9'],u=>mir(P('M76 150Q46 72 -6 60Q10 80 2 100Q18 100 18 120Q34 118 38 138Q52 134 58 156Q68 154 76 170Z',u)+L_('M74 152Q44 96 4 72M74 156Q44 124 18 112','#d6fbff',2.5)+E_(34,94,2.4,2.4,'#fff')+E_(50,118,2,2,'#fff')+spark(24,84,7,'#fff')))};
const BDP={scale:()=>L_('M78 162H122M74 176H126M78 190H122','#dfc268',2.5),bee:p=>clip(BODYD,`<rect x="50" y="150" width="100" height="12" fill="${p.d}"/><rect x="50" y="174" width="100" height="12" fill="${p.d}"/>`),stars:()=>spark(88,164,6,'#fff27a')+spark(112,182,8,'#9ff6ff')+E_(106,156,2,2,'#fff')+E_(84,188,2,2,'#fff')};
const face=(s)=>clip(HEADD,s);
const FACE={
 pega:()=>P('M91 42L100 -38L109 42Z','#ffe27a','stroke="#f0a92c" stroke-width="2"')+L_('M94 24L107 15M96 4L105 -3M92 38L109 29','#ff8ac2',3)+['#ff6f91','#ffb04a','#ffe45c','#55b8ff','#a67bff'].map((c,i)=>L_(`M${98-i*1.5} ${40+i*2}Q${58+i*3} ${24+i*8} ${46+i*4} ${106-i*5}`,c,7)).join('')+mir(E_(58,106,4,4,'#ffe27a')),
 saku:()=>mir(T_('rotate(24 76 86)',E_(76,87,16,20,'#f58fb0')))+flower(100,46,9,'#ff8fb5')+flower(80,42,6,'#ffd0de')+flower(120,42,6,'#ffd0de')+mir(E_(56,108,9,5,'#ffb3cd')),
 raiju:p=>T_('translate(100 48) scale(.95)',P(BOLT,'#ffe04a','stroke="#f0a012" stroke-width="2.5" stroke-linejoin="round"'))+mir(L_('M80 36L84 50L78 52L84 64',p.d,5)+L_('M44 78L58 76L56 84L68 84M45 98L58 96L57 103L67 102',p.d,4.5)+E_(74,106,20,16,p.b,'opacity=".8"')),
 stripe:p=>L_('M100 38V54M86 41L89 54M114 41L111 54',p.d,5)+mir(L_('M47 88H60M49 99L61 97',p.d,4)),
 tiger:p=>mir(E_(74,104,24,20,p.b))+L_('M100 36V56M84 38L89 58M116 38L111 58',p.d,6)+mir(L_('M45 78L64 82M45 92L62 93M51 106L64 102',p.d,5)+E_(76,66,9,5,p.b)),
 patch:p=>E_(124,80,24,27,p.d,'opacity=".55"')+mir(P('M56 46Q26 46 28 88Q30 114 46 110Q62 100 64 60Z',p.d)),
 spots:p=>face([[126,62,14,11],[82,48,8,6],[140,106,8,7],[104,42,5,4],[60,66,5,5],[70,120,8,5]].map(a=>E_(...a,p.d)).join(''))+mir(P('M56 46Q26 46 28 88Q30 114 46 110Q62 100 64 60Z',p.d)),
 cowp:p=>face(E_(134,66,30,34,p.d)+E_(62,46,20,16,p.d)),
 calico:p=>face(E_(134,60,32,32,'#e8903f')+E_(66,46,26,22,p.d))+P('M106 12L148 12Q158 22 150 72L106 44Z','#e8903f','opacity="0"'),
 tux:p=>P('M100 60Q84 92 60 106Q78 130 100 130Q122 130 140 106Q116 92 100 60Z',p.b),
 shiba:p=>mir(P('M45 94Q62 88 78 102Q92 112 100 108V130Q58 130 45 94Z',p.b)+E_(80,64,7,5,p.b)),
 cheeks:p=>mir(P('M46 92Q62 92 76 106Q92 118 100 112V130Q60 130 46 92Z',p.b)),
 hamc:p=>mir(E_(66,108,23,18,p.b))+E_(100,108,22,18,p.b)+P('M92 34Q100 56 108 34Z',p.b),
 wool:()=>[[62,50],[78,38],[96,32],[114,36],[130,44],[142,58],[56,64]].map(([x,y])=>E_(x,y,15,14,'#fff')).join('')+[[70,44],[104,36],[128,50]].map(([x,y])=>L_(`M${x-5} ${y}Q${x} ${y-6} ${x+5} ${y}`,'#e6dde0',2.5)).join(''),
 fluff:()=>[[78,44],[92,32],[108,32],[122,44],[100,46]].map(([x,y])=>E_(x,y,16,14,'#fff8ef')).join('')+L_('M90 38Q96 32 102 38M104 46Q110 40 116 46','#e3c7a8',2.5)+E_(100,108,24,17,'#fff8ef'),
 monkey:p=>mir(E_(80,86,24,24,p.b))+E_(100,108,32,18,p.b),
 mask:p=>mir(P('M45 88Q62 70 96 88Q94 106 70 108Q50 106 45 88Z',p.d)+P('M52 72Q66 60 90 72Q72 70 52 80Z',p.b))+E_(100,108,20,15,p.b),
 fawn:p=>face([[84,48],[100,42],[116,48],[92,58],[108,58]].map(([x,y])=>E_(x,y,3.6,3,p.b)).join(''))+mir(E_(80,108,20,14,p.b)),
 owl:p=>mir(E_(77,88,27,28,p.b))+P('M88 64Q100 78 112 64L100 50Z',p.d),
 cold:()=>mir(E_(60,104,11,7,'#9fd0ff','opacity=".6"')),sleepy:()=>'',
 panda:p=>mir(T_('rotate(24 76 86)',E_(76,87,15,19,p.d))),
 pengu:p=>mir(E_(80,90,27,30,p.b))+P('M74 108H126Q118 126 100 126Q82 126 74 108Z',p.b),
 siam:p=>E_(100,98,36,28,p.d,'opacity=".82"'),
 redp:p=>mir(E_(72,64,11,8,'#fff')+P('M46 92Q60 86 72 100Q80 112 72 122Q52 114 46 92Z','#fff')+L_('M72 98Q70 112 62 120',p.d,5))+E_(100,108,19,14,'#fff'),
 shark:p=>P('M47 100Q100 84 153 100Q142 130 100 130Q58 130 47 100Z',p.b)+mir(L_('M50 92L58 96M49 100L57 103',p.d,2.5)),
 rosette:p=>mir([[58,70],[70,54],[52,88],[62,112]].map(([x,y])=>E_(x,y,6,5,'none',`stroke="${p.d}" stroke-width="3.2" stroke-dasharray="9 4"`)).join(''))+E_(100,46,7,5,'none',`stroke="${p.d}" stroke-width="3.2" stroke-dasharray="9 4"`)+mir(E_(80,106,18,14,p.b)),
 nine:p=>P('M100 46Q108 56 100 68Q92 56 100 46Z',p.d)+mir(L_('M50 92Q58 92 64 97M51 102Q58 101 63 104',p.d,3.5)),
 moon:()=>P('M104 44A13 13 0 1 0 112 64A11 11 0 0 1 104 44Z','#ffe27a')+mir(E_(58,72,3,3,'#8f95ee')+E_(66,62,2,2,'#8f95ee')),
 naga:p=>P('M100 46L109 58L100 70L91 58Z','#d8343f','stroke="#f5c542" stroke-width="3"')+mir(L_('M48 94Q58 88 66 96M52 106Q60 100 68 106','#f5c542',3.5)),
 uni:()=>P('M91 42L100 -30L109 42Z','#f5c94b')+L_('M94 22L107 14M96 4L105 -2M92 37L109 29','#cf9a1e',3)+P('M96 34Q60 24 46 62Q40 92 34 108Q60 98 64 70Q78 60 96 50Z','#f79ac0')+P('M96 38Q70 34 56 66Q52 80 48 92Q66 82 70 62Q82 54 96 50Z','#b59cf0'),
 crys:()=>P('M100 44L110 58L100 74L90 58Z','#fff','stroke="#4b8fd8" stroke-width="2.5"')+face(P('M44 60L80 34L70 80Z','#fff','opacity=".35"')+P('M150 60L132 110L112 126L156 100Z','#fff','opacity=".25"')),
 drag:p=>P('M90 40L100 16L110 40Z','#f0a73a')+mir(E_(64,66,5,4,p.d,'opacity=".5"')+E_(56,76,4,3,p.d,'opacity=".5"')),
 phoe:()=>mir(P('M44 92Q58 84 66 96Q60 108 70 116Q52 116 44 92Z','#ffe07a')+L_('M62 74Q72 66 84 72','#b3201f',4)),
 gal:()=>face(E_(134,56,36,22,'#ff7ad9','opacity=".35" transform="rotate(-30 134 56)"')+E_(64,108,32,16,'#43d9ff','opacity=".3" transform="rotate(-20 64 108)"')+STARS.map(([x,y],i)=>i%3?E_(x,y,1.8,1.8,'#fff'):spark(x,y,6,'#fff')).join('')),
 void:()=>P('M106 42A15 15 0 1 0 114 66A12 12 0 0 1 106 42Z','#e9dcff')+mir(L_('M48 96Q58 94 66 100M50 106Q58 103 65 107','#7b3ff2',3.5)+E_(58,70,2,2,'#b58cff')+E_(66,60,1.6,1.6,'#fff')),
 ser:()=>P('M100 44L104 56L116 58L107 66L110 78L100 71L90 78L93 66L84 58L96 56Z','#f5c542')+mir(L_('M50 76Q56 66 66 64','#f5c542',3)),
 auro:()=>grad(['#8f7bff','#43d9ff'],u=>P('M100 42Q112 56 100 74Q88 56 100 42Z',u))+mir(L_('M48 92Q58 90 66 96M50 103Q58 100 65 104','#3fb8d6',3.5)),
 sing:()=>P('M66 52Q72 30 84 34Q88 18 100 8Q112 18 116 34Q128 30 134 52Q100 40 66 52Z','#f5c542','stroke="#b3201f" stroke-width="2.5"')+P('M100 22L108 36L100 48L92 36Z','#d8343f')+mir(E_(82,42,4,4,'#2fa66a'))+mir(P('M46 94Q60 88 70 100Q66 112 72 120Q54 116 46 94Z','#fff2bf')),
 cosm:()=>P('M88 42L100 4L112 42Z','#ffe07a')+face(STARS.map(([x,y],i)=>i%2?E_(x,y,1.8,1.8,'#fff'):spark(x,y,6.5,'#fff')).join('')+E_(60,50,34,14,'#2bd9ff','opacity=".35" transform="rotate(-30 60 50)"'))};
const eyes=p=>{const c=p.ey||'#2a2230',a=p.wide?7:9.5,X=p.wide?68:p.x==='frog'?72:78,Y=88+(p.up||0);
 if(p.x==='sleepy')return mir(L_(`M${X-9} 86Q${X} 92 ${X+9} 86`,'#3a2430',4.5)+E_(58,104,9,5.5,'#ff8fa0','opacity=".5"'));
 return mir((p.wh?E_(X,Y,12,13,'#fff'):p.up?E_(X,Y,14,14,'#fff'):'')+E_(X,Y,a,a+1.5,c)+(p.pu?E_(X,Y,3.4,7,'#14102a'):'')+E_(X+3,Y-4,3.4,3.6,'#fff')+E_(X-3,Y+4,1.8,1.8,'#fff')+E_(58,104,9,5.5,'#ff8fa0','opacity=".5"'))};
const W_=k=>L_('M100 105V108M90 109Q95 115 100 108Q105 115 110 109',k,2.6),NOSE=(c,y=0)=>P(`M93 ${98+y}Q100 ${95+y} 107 ${98+y}Q104 ${105+y} 100 ${105+y}Q96 ${105+y} 93 ${98+y}Z`,c);
const snout=p=>{const k=p.mk||'#5a3440';switch(p.sn){
 case 'beak':return P('M86 98Q100 92 114 98Q108 112 100 113Q92 112 86 98Z','#f5a52d')+L_('M88 100Q100 105 112 100','#cf7d12',2);
 case 'chick':return P('M90 98Q100 92 110 98L100 114Z','#f08a24')+L_('M92 100Q100 104 108 100','#c4620f',2);
 case 'bill':return P('M76 102Q84 92 100 96Q116 92 124 102Q120 116 100 116Q80 116 76 102Z','#f08a24')+L_('M80 104Q100 112 120 104','#c4620f',2.5)+mir(E_(94,100,1.8,1.4,'#c4620f'));
 case 'smile':return L_('M84 102Q100 116 116 102','#c24a70',3);
 case 'smile2':return L_('M88 102Q100 114 112 102',k,3);
 case 'frog':return L_('M66 98Q100 124 134 98','#3a7a2a',3.5)+mir(E_(94,90,2,1.6,'#3a7a2a'));
 case 'pig':return E_(100,104,20,14,p.d)+mir(E_(93,104,3.4,5,'#b9546a'))+L_('M92 121Q100 126 108 121','#b9546a',2.6);
 case 'cow':return E_(100,110,30,17,'#ffc6cf')+mir(E_(90,106,3.4,4.4,'#c9788a'))+L_('M90 118Q100 124 110 118','#c9788a',2.6);
 case 'koala':return E_(100,100,10,14,'#3b3f4c')+E_(97,93,3,4,'#8a90a0')+L_('M92 117Q100 122 108 117',k,2.6);
 case 'capy':return E_(100,106,28,18,p.d)+mir(E_(90,100,3,3.6,'#4a2e1a'))+L_('M100 108V113M90 114Q95 120 100 113Q105 120 110 114','#4a2e1a',2.6);
 case 'trunk':return L_('M100 98Q100 126 104 134Q110 144 122 138',p.d,18)+L_('M100 98Q100 126 104 134Q110 144 122 138',p.m,15)+L_('M93 112H107M95 124H109',p.d,2)+mir(P('M76 112Q72 124 82 126Q86 120 86 112Z','#fff'));
 case 'fang':return NOSE('#3a2c55')+L_('M88 108Q100 116 112 108','#2a2044',2.6)+mir(P('M91 110L94 119L97 112Z','#fff'));
 case 'shark':return L_('M76 106Q100 122 124 106','#3f5f7a',3)+[84,94,104,114].map((x,i)=>P(`M${x-4} ${110+(i==1||i==2?3:0)}l4 7l4 -7Z`,'#fff','stroke="#3f5f7a" stroke-width="1"')).join('');
 case 'dino':return mir(E_(93,100,2.2,1.8,'#3a5a2a'))+L_('M80 108Q100 120 120 108',p.x==='naga'?'#0c4d32':'#4b7a3a',3);
 case 'drag':return E_(100,106,20,14,p.r===4?'#8f7bff':'#8fdcc4','opacity=".9"')+mir(E_(93,102,2.4,2,p.d))+L_('M100 105V108M90 109Q95 115 100 108Q105 115 110 109',p.r===4?'#14205c':'#5a3440',2.6);
 case 'teeth':return `<rect x="95" y="109" width="10" height="9" rx="2" fill="#fff" stroke="#d9b9c1"/>`+NOSE(p.k)+W_(k);
 case 'muz':return E_(100,106,20,14,p.b)+NOSE(p.k||'#3a2430')+W_(k);
 default:return NOSE(p.k||'#3a2430')+W_(k)}};

const torso=(f,s='')=>P(TORSO,f)+(s?clip(TORSO,s):'');
const FIT={
 tee:()=>torso('#fff',[150,168,186].map(y=>`<rect x="40" y="${y}" width="120" height="9" fill="#e2483d"/>`).join('')),
 dot:()=>torso('#ffd45e',[[70,150],[88,144],[108,148],[128,154],[78,166],[98,164],[118,168],[66,182],[88,184],[108,186],[130,180]].map(([x,y])=>E_(x,y,4.5,4.5,'#fff')).join('')),
 rain:()=>torso('#ffd23f','<rect x="97" y="130" width="6" height="80" fill="#e0aa14"/>')+[152,168,184].map(y=>E_(108,y,3.4,3.4,'#fff')).join('')+P('M72 138Q100 124 128 138Q118 150 100 150Q82 150 72 138Z','#f2bd1f'),
 knit:()=>torso('#e88a9c','<rect x="40" y="186" width="120" height="20" fill="#c96579"/>')+P('M100 182Q76 166 84 154Q93 148 100 158Q107 148 116 154Q124 166 100 182Z','#fff'),
 over:()=>P('M70 160Q100 154 130 160L140 166Q142 190 134 200Q100 208 66 200Q58 190 60 166Z','#4477b8')+L_('M74 160L70 136M126 160L130 136','#4477b8',8)+E_(75,160,4,4,'#f5c94b')+E_(125,160,4,4,'#f5c94b')+P('M86 172H114V182Q100 192 86 182Z','#345f96'),
 foot:()=>torso('#2f9e62','<rect x="40" y="130" width="22" height="80" fill="#fff"/><rect x="138" y="130" width="22" height="80" fill="#fff"/>')+`<text x="100" y="184" font-family="Arial,sans-serif" font-size="32" font-weight="700" text-anchor="middle" fill="#fff">10</text>`,
 hawaii:()=>torso('#1fa3b8',[[72,152],[124,150],[76,184],[128,182],[100,200]].map(([x,y],i)=>flower(x,y,6,['#ff8a5c','#ffe27a','#ffd3e2'][i%3],'#fff')).join(''))+P('M84 134L100 158L116 134Z','#f2cda4','opacity=".0"')+L_('M100 140V200','#157a8a',2.5),
 hood:()=>torso('#8a6bd6')+P('M80 170H120L127 190Q100 198 73 190Z','#6f50bd')+L_('M92 140V158M108 140V158','#fff',3),
 gown:()=>torso('#fff')+P('M84 134L100 170L116 134Z','#7fc4e0')+L_('M84 136L100 172V200M116 136L100 172','#c9d3e0',3)+L_('M82 138Q76 164 88 170','#3a4252',3)+E_(89,172,5,5,'#8a94a8')+`<rect x="112" y="172" width="16" height="13" rx="2" fill="#eef3f8" stroke="#c9d3e0" stroke-width="2"/>`+L_('M120 175v7M116.500 178.500h7','#d8343f',2.4),
 suit:()=>torso('#2b3046')+P('M84 134L100 176L116 134Z','#fff')+P('M84 134L100 176L80 160L74 138ZM116 134L100 176L120 160L126 138Z','#444b6b')+P('M100 146L94 152L100 172L106 152Z','#c9283a')+E_(100,184,2.6,2.6,'#f5c94b'),
 kimono:()=>torso('#d8476b',flower(72,158,6,'#ffd3e2')+flower(128,190,6,'#ffd3e2')+flower(70,194,5,'#fff')+'<rect x="40" y="168" width="120" height="17" fill="#f5c542"/><rect x="40" y="174" width="120" height="4" fill="#c9283a"/>')+P('M80 136L108 168L114 168L90 133ZM120 136L96 168L90 168L110 133Z','#fff'),
 thai:()=>P('M62 168Q100 160 138 168Q144 190 137 200Q100 210 63 200Q56 190 62 168Z','#8a2be0')+clip('M62 168Q100 160 138 168Q144 190 137 200Q100 210 63 200Q56 190 62 168Z',[66,80,94,108,122,136].map(x=>P(`M${x} 178l6 8l-6 8l-6 -8Z`,'#f5c542')).join(''))+P('M64 142Q78 134 92 134L138 166Q140 174 136 180Z','#f5c542')+L_('M72 142L134 176M84 137L138 170','#d8940f',2.5)+P('M60 166Q100 156 140 166L140 174Q100 164 60 174Z','#ffe07a')+E_(100,166,6,6,'#d8343f','stroke="#f5c542" stroke-width="2"'),
 ninja:()=>torso('#2a2c3a','<rect x="40" y="172" width="120" height="11" fill="#b3203a"/>')+P('M82 134L104 172L112 172L92 132ZM118 134L96 172L88 172L108 132Z','#454960')+P('M100 172l-8 20l7 -3l3 8l6 -24Z','#b3203a')+T_('translate(126 158)',P('M0 -9L2.500 -2.500L9 0L2.500 2.500L0 9L-2.500 2.500L-9 0L-2.500 -2.500Z','#c9d3e0')),
 astro:()=>torso('#f1f4fa','<rect x="40" y="184" width="120" height="8" fill="#3b78d8"/>')+`<rect x="80" y="152" width="40" height="26" rx="5" fill="#c9d3e3"/><rect x="85" y="157" width="14" height="8" rx="2" fill="#39d98a"/>`+E_(108,161,3.4,3.4,'#e2483d')+E_(115,171,3,3,'#f5c02d')+E_(91,171,3,3,'#3b78d8')+L_('M70 140Q100 128 130 140','#9fb0c9',6),
 royal:()=>P('M58 142Q100 124 142 142Q152 172 142 200Q100 212 58 200Q48 172 58 142Z','#b3203a')+P('M91 132H109V206H91Z','#f7d774')+[148,164,180,194].map(y=>E_(100,y,3.4,3.4,'#b3203a')).join('')+P('M58 192Q100 206 142 192L141 204Q100 218 59 204Z','#fff')+[70,86,114,130].map(x=>E_(x,203,2,3,'#2a2230')).join(''),
 armor:()=>grad(['#f4f8ff','#aab5c9','#7d89a3'],u=>torso(u))+L_('M100 132V168M64 168Q100 180 136 168M66 184Q100 196 134 184','#66728c',2.6)+P('M100 142L112 150Q112 164 100 170Q88 164 88 150Z','#3b78d8','stroke="#f5c542" stroke-width="2.5"')+L_('M100 149V163M94 155H106','#f5e6a0',3)+mir(P('M54 152Q50 134 70 134Q84 138 78 152Q66 160 54 152Z','#dfe6f2','stroke="#7d89a3" stroke-width="2"')),
 emper:()=>grad(['#ffe07a','#f0a818'],u=>P('M56 142Q100 122 144 142Q154 172 144 202Q100 214 56 202Q46 172 56 142Z',u))+P('M56 190Q78 182 100 192Q122 182 144 190L144 202Q100 214 56 202Z','#1f7fb8')+L_('M58 192Q70 184 82 192T106 192T130 192T144 190','#fff',2.5)+L_('M84 180Q70 166 86 156Q104 148 112 160Q116 172 102 174Q92 172 98 164','#c9283a',5)+P('M112 158L124 148L120 162Z','#c9283a')+P('M86 130L100 148L114 130L122 134L100 160L78 134Z','#c9283a'),
 nebu:()=>grad(['#ff7ad9','#5a35d8','#16204f'],u=>P('M54 142Q100 120 146 142Q158 174 148 204Q100 220 52 204Q42 174 54 142Z',u))+E_(84,168,26,10,'#43d9ff','opacity=".4" transform="rotate(-28 84 168)"')+spark(74,158,7,'#fff','tw')+spark(122,176,9,'#fff27a','tw')+spark(96,194,6,'#9ff6ff','tw')+[[110,152],[64,182],[132,196],[86,182],[112,196]].map(([x,y])=>E_(x,y,1.7,1.7,'#fff')).join('')+L_('M52 204Q100 220 148 204','#ffe07a',4)+L_('M78 136Q100 152 122 136','#ffe07a',4)};
const NECK={
 band:()=>P('M62 126Q100 142 138 126L132 140L100 164L68 140Z','#2f6fd6')+[[84,140],[100,146],[116,140],[100,156]].map(([x,y])=>E_(x,y,2.6,2.6,'#fff')).join(''),
 scarf:()=>P('M62 126Q100 144 138 126L140 138Q100 158 60 138Z','#d8352f')+P('M112 142L130 138L136 172L118 176Z','#b8241f')+L_('M119 170L121 178M127 168L130 176','#f5c94b',3),
 tie:()=>P('M100 138L76 126V152ZM100 138L124 126V152Z','#7b4cc9')+E_(100,139,6.5,6.5,'#5a31a3'),
 bell:()=>P('M62 126Q100 144 138 126L138 133Q100 152 62 133Z','#c9283a')+E_(100,149,11,11,'#f5c02d')+L_('M90 149H110','#a87708',2.4)+E_(100,154,2.6,2.6,'#6d4b00')+E_(96,144,3,2.4,'#fff3c0'),
 lei:()=>[[62,128],[71,138],[83,146],[100,150],[117,146],[129,138],[138,128]].map(([x,y],i)=>flower(x,y,6.5,['#ff7fa5','#fff','#ffb03a'][i%3])).join(''),
 medal:()=>P('M72 130L100 158L128 130L118 126L100 144L82 126Z','#3b78d8')+E_(100,166,14,14,'#f5c02d')+E_(100,166,10,10,'#ffe27a')+P('M100 159l2.300 4.600l5 .7l-3.600 3.500l.9 5l-4.600 -2.400l-4.600 2.400l.9 -5l-3.600 -3.500l5 -.7Z','#c98a0c'),
 pearl:()=>[[62,128],[70,136],[80,142],[92,146],[108,146],[120,142],[130,136],[138,128]].map(([x,y])=>E_(x,y,6,6,'#fdfaf4','stroke="#d9cfc0" stroke-width="1.500"')+E_(x-2,y-2,1.8,1.8,'#fff')).join(''),
 ruff:()=>[[58,130],[70,138],[84,144],[100,147],[116,144],[130,138],[142,130]].map(([x,y])=>E_(x,y,13,12,'#fff','stroke="#dfe3f0" stroke-width="2"')).join(''),
 gem:()=>L_('M62 128Q100 150 138 128','#e9b930',4)+[[72,135],[86,141],[114,141],[128,135]].map(([x,y])=>E_(x,y,4.5,4.5,'#eafcff','stroke="#7cc7e0" stroke-width="1.5"')).join('')+P('M88 144H112L118 151L100 170L82 151Z','#3fb6e8')+P('M88 144L94 151L100 170L82 151Z','#8fe0fb')+P('M94 151H106L100 170Z','#d8f6ff'),
 sunp:()=>L_('M62 128Q100 150 138 128','#d98a12',5)+Array.from({length:12},(_,i)=>i*30).map(a=>T_(`rotate(${a} 100 158)`,P('M95 144L100 134L105 144Z','#f5a52d'))).join('')+E_(100,158,15,15,'#ffd84a','stroke="#d98a12" stroke-width="2.5"')+E_(100,158,7,7,'#e0302d')+E_(98,156,2,2,'#fff'),
 orbit:()=>E_(100,140,52,15,'none','stroke="#ffe07a" stroke-width="3"')+E_(100,140,60,20,'none','stroke="#2bd9ff" stroke-width="2" opacity=".8"')+E_(58,149,7,7,'#ff7ad9')+E_(142,149,8,8,'#6a4bff')+E_(142,149,13,4,'none','stroke="#ffe07a" stroke-width="2"')+E_(80,155,5,5,'#5ff5b0')+spark(108,156,13,'#fff27a','tw')};
const EYE={
 round:()=>mir('<circle cx="78" cy="88" r="17" fill="#ffffff55" stroke="#4a3a35" stroke-width="3.5"/>')+L_('M95 86Q100 82 105 86','#4a3a35',3.5),
 square:()=>mir('<rect x="60" y="74" width="35" height="28" rx="6" fill="#ffffff55" stroke="#c9283a" stroke-width="4"/>')+L_('M95 84H105','#c9283a',4),
 patch:()=>L_('M46 66L152 96','#23202c',4)+P('M104 74H142Q144 102 123 106Q102 102 104 74Z','#23202c')+P('M110 79H126L116 92Z','#4a4658'),
 sun:()=>mir(P('M56 78H96Q97 104 78 105Q58 105 56 78Z','#1d1f2c')+P('M62 82H74L66 96Q62 90 62 82Z','#5b6180'))+L_('M94 80H106','#1d1f2c',5),
 mono:()=>'<circle cx="122" cy="88" r="18" fill="#dff4ff66" stroke="#e0a82e" stroke-width="4"/>'+L_('M138 98Q150 118 140 136','#e0a82e',2.6)+L_('M112 82Q116 76 122 76','#fff',3),
 heart:()=>mir(P('M78 106Q54 90 60 78Q68 68 78 80Q88 68 96 78Q102 90 78 106Z','#f0447a')+L_('M66 82Q67 79 70 79','#ffd0e0',3))+L_('M95 84H105','#f0447a',4),
 pixel:()=>P('M48 76H152V84H144V92H136V100H112V92H104V84H96V92H88V100H64V92H56V84H48Z','#14151f')+[[64,84],[72,92],[112,84],[120,92]].map(([x,y])=>`<rect x="${x}" y="${y}" width="8" height="8" fill="#fff"/>`).join(''),
 gog:()=>L_('M45 82Q100 70 155 82','#6b4226',9)+mir('<circle cx="77" cy="88" r="19" fill="#e0a82e"/><circle cx="77" cy="88" r="13.500" fill="#7fd0ec"/><path d="M68 88a9 9 0 0 1 8 -9" stroke="#fff" stroke-width="3.500" fill="none" stroke-linecap="round"/>')+E_(100,88,5,4,'#b5801a'),
 masq:()=>mir(P('M100 78Q84 66 50 66Q44 88 62 104Q82 112 100 96Z','#6a2bb0')+P('M66 82Q78 76 90 86Q80 98 68 94Z','#2a2230')+E_(80,87,4,4.500,'#fff'))+P('M100 66L107 78L100 90L93 78Z','#f5c542')+L_('M50 66Q44 88 62 104M150 66Q156 88 138 104','#f5c542',3)+P('M140 68Q150 30 176 30Q170 54 150 72Z','#ff7fb0')+L_('M146 68Q156 46 170 36','#fff',2.5),
 star:()=>mir(P('M78 66L84 80L99 81L88 91L92 106L78 98L64 106L68 91L57 81L72 80Z','#f5c02d','stroke="#b98509" stroke-width="2" stroke-linejoin="round"')+P('M78 76L81 84L75 84Z','#fff3c0'))+L_('M97 82H103','#b98509',4),
 cyber:()=>grad(['#22e6ff','#ff3fd0'],u=>P('M44 76H156L150 100Q126 108 108 100L100 94L92 100Q74 108 50 100Z',u,'stroke="#14151f" stroke-width="4" stroke-linejoin="round"'),'x1="0" y1="0" x2="1" y2="0"')+L_('M56 84H92M62 92H84M110 84H144','#fff',2.4,'opacity=".8"')+E_(134,92,3,3,'#fff'),
 cosmv:()=>mir(grad(['#ffe07a','#ff7ad9','#4a2bd8'],u=>'<circle cx="77" cy="88" r="21" fill="'+u+'"/>')+'<circle cx="77" cy="88" r="21" fill="none" stroke="#ffe07a" stroke-width="3"/>'+E_(77,88,27,7,'none','stroke="#9ff6ff" stroke-width="2.4" transform="rotate(-18 77 88)"')+spark(77,88,12,'#fff','tw')+E_(66,78,1.6,1.6,'#fff')+E_(88,98,1.6,1.6,'#fff'))+L_('M97 86H103','#ffe07a',4)};
const HEAD={
 leaf:()=>L_('M100 38V22','#3f8a3a',4)+P('M100 24Q78 24 72 4Q96 0 100 24ZM100 22Q104 -4 130 -2Q126 22 100 22Z','#6cc04f')+L_('M98 22Q88 14 80 9M102 20Q112 10 122 4','#3f8a3a',2),
 cap:()=>P('M62 46Q62 6 100 6Q138 6 138 46Q100 34 62 46Z','#2f6fd6')+P('M82 10Q100 0 118 10L118 38Q100 35 82 38Z','#4d8bef')+P('M60 48Q104 26 160 50Q160 58 148 56Q104 42 62 54Z','#1f4f9f')+E_(100,6,5,4,'#1f4f9f'),
 daisy:()=>flower(140,50,12,'#fff')+P('M124 62Q116 70 108 66Q114 56 126 56Z','#6cc04f'),
 bow:()=>P('M100 30L64 10Q56 30 66 48ZM100 30L136 10Q144 30 134 48Z','#f25c8a')+P('M100 30L72 22V38ZM100 30L128 22V38Z','#c93a68')+E_(100,30,10,11,'#ff86aa'),
 party:()=>P('M72 44L100 -26L128 44Q100 52 72 44Z','#ff7fb0')+clip('M72 44L100 -26L128 44Q100 52 72 44Z',L_('M70 14L130 -8M66 34L136 8M74 52L140 28','#ffe27a',7))+[[-4,0],[5,-6],[3,5],[-6,-7]].map(([x,y])=>E_(100+x,-28+y,6,6,'#5cc8f0')).join(''),
 bucket:()=>P('M70 34Q74 4 100 4Q126 4 130 34Z','#e9d3a8')+P('M66 32Q100 24 134 32L150 54Q100 36 50 54Z','#d6b87e')+L_('M70 30Q100 22 130 30','#b8975c',2.5),
 beanie:()=>P('M60 46Q58 2 100 0Q142 2 140 46Z','#29a38f')+L_('M78 8V40M100 2V40M122 8V40','#1f7f70',4)+'<rect x="56" y="36" width="88" height="17" rx="8.5" fill="#f7efe0"/>'+E_(100,-6,13,12,'#f7efe0'),
 chef:()=>E_(76,8,22,20,'#fff')+E_(124,8,22,20,'#fff')+E_(100,-4,26,22,'#fff')+P('M70 14H130L128 46Q100 38 72 46Z','#fff')+L_('M86 16V36M100 14V34M114 16V36','#dfe3ee',3)+L_('M72 44Q100 36 128 44','#cfd5e4',3),
 straw:()=>E_(100,44,66,13,'#e9c272')+P('M68 42Q68 4 100 4Q132 4 132 42Q100 52 68 42Z','#f3d48f')+P('M67 32Q100 44 133 32V42Q100 53 67 42Z','#d8423a')+flower(76,38,5,'#fff')+flower(90,43,5,'#ffd3e2')+flower(104,44,5,'#fff'),
 santa:()=>P('M62 44Q70 0 104 -8Q146 -10 158 24Q146 12 130 18Q138 30 138 44Z','#d8292f')+'<rect x="54" y="36" width="92" height="17" rx="8.5" fill="#fff"/>'+E_(160,28,11,11,'#fff'),
 cowboy:()=>P('M68 42Q68 2 86 4Q100 12 114 4Q132 2 132 42Z','#9c6234')+P('M30 34Q54 48 100 44Q146 48 170 34Q160 60 100 56Q40 60 30 34Z','#7d4a24')+P('M68 34Q100 42 132 34V43Q100 51 68 43Z','#3a2216')+P('M100 34l2.500 5l5 .5l-4 3.500l1.200 5l-4.700 -2.500l-4.700 2.500l1.200 -5l-4 -3.500l5 -.5Z','#f5c542'),
 phones:()=>L_('M46 84Q42 22 100 20Q158 22 154 84','#23263a',10)+L_('M50 70Q50 30 100 28','#4a5078',3)+mir('<rect x="34" y="68" width="20" height="38" rx="9" fill="#23263a"/><rect x="30" y="74" width="9" height="26" rx="4.500" fill="#22e6b8"/>'),
 berry:()=>P('M58 48Q56 8 100 2Q144 8 142 48Q100 34 58 48Z','#e8394a')+[[76,24],[92,18],[110,20],[126,28],[84,34],[104,32],[120,38],[70,38]].map(([x,y])=>E_(x,y,2,3,'#ffe27a')).join('')+P('M100 10Q80 14 72 2Q88 4 92 -6Q98 -2 100 -14Q104 -2 110 -6Q114 4 128 2Q120 14 100 10Z','#4caf50'),
 pirate:()=>P('M46 46Q40 14 72 12Q84 -10 100 -10Q116 -10 128 12Q160 14 154 46Q100 24 46 46Z','#23212e')+L_('M46 44Q100 22 154 44','#f5c542',4)+E_(100,12,10,9,'#fff')+'<rect x="95" y="18" width="10" height="7" rx="2" fill="#fff"/>'+mir(E_(96,12,2.6,3,'#23212e'))+L_('M84 28L116 22M84 22L116 28','#fff',3.4),
 wizard:()=>P('M66 44Q84 10 92 -22Q104 -38 128 -30Q112 -22 114 -8Q120 20 134 44Z','#4a3aa8')+E_(100,44,62,12,'#382b86')+P('M68 34Q100 46 132 34L135 44Q100 55 65 44Z','#f5c02d')+P('M98 -4L101 4L109 5L103 10L105 18L98 14L91 18L93 10L87 5L95 4Z','#ffe27a')+E_(112,24,3,3,'#ffe27a'),
 viking:()=>mir(P('M66 34Q36 36 34 2Q36 -8 42 -12Q44 14 70 18Z','#f3e6c8')+P('M66 34Q56 34 48 28L58 18L70 18Z','#b98f4a'))+P('M60 46Q60 4 100 4Q140 4 140 46Q100 34 60 46Z','#aab5c9')+L_('M100 4V36','#e0a82e',8)+P('M58 40Q100 26 142 40V50Q100 36 58 50Z','#e0a82e')+[68,84,116,132].map(x=>E_(x,x===68||x===132?43:38,2.4,2.4,'#8a6010')).join(''),
 grad:()=>P('M70 24H130V46Q100 36 70 46Z','#23263a')+P('M100 -2L160 18L100 38L40 18Z','#343955')+L_('M100 18L148 26V46','#f5c02d',3)+P('M143 44H153L155 62H141Z','#f5c02d'),
 wreath:()=>L_('M54 52Q100 18 146 52','#4f9e3a',8)+[[54,52],[66,42],[80,35],[96,31],[112,32],[126,38],[140,48]].map(([x,y],i)=>flower(x,y,i===3?8:6.5,['#ff7fa5','#fff','#c58bf0','#ffb03a'][i%4])).join(''),
 tiara:()=>P('M62 48Q66 26 76 30Q84 12 92 22Q96 2 100 -6Q104 2 108 22Q116 12 124 30Q134 26 138 48Q100 32 62 48Z','none','stroke="#cfd9ea" stroke-width="4.500" stroke-linejoin="round"')+P('M100 6L108 18L100 32L92 18Z','#8fe0fb','stroke="#fff" stroke-width="1.500"')+mir(E_(82,30,4,4,'#ff9ed0')+E_(70,38,3,3,'#fff'))+spark(100,-8,8,'#fff'),
 horns:()=>mir(P('M78 40Q46 38 44 2Q42 -18 54 -34Q56 -6 74 8Q88 18 92 34Z','#3a1018')+P('M72 36Q54 30 52 4Q52 -10 54 -20Q58 4 76 16Z','#c9283a')+P('M48 -22Q44 -38 56 -44Q54 -36 62 -32Q60 -22 54 -18Z','#ffb42e')),
 halo:()=>E_(100,2,44,13,'none','stroke="#f5c02d" stroke-width="9"')+E_(100,1,44,13,'none','stroke="#fff3b0" stroke-width="3.500"')+spark(146,-10,9,'#fff3b0','tw')+spark(54,-12,7,'#fff3b0','tw'),
 crown:()=>P('M62 46L54 2L78 22L100 -10L122 22L146 2L138 46Q100 56 62 46Z','#f6c42f')+P('M62 46L60 36Q100 46 140 36L138 46Q100 56 62 46Z','#d5980f')+E_(54,0,5,5,'#ff6f8d')+E_(146,0,5,5,'#ff6f8d')+E_(100,-12,6,6,'#5cc8f0')+P('M100 14L108 25L100 36L92 25Z','#d8284a')+E_(76,31,4,5,'#3fb6e8')+E_(124,31,4,5,'#3fb6e8'),
 chada:()=>P('M60 48Q62 30 76 28L80 14H120L124 28Q138 30 140 48Q100 34 60 48Z','#f5c542')+P('M80 14L86 4H114L120 14Z','#d98a12')+P('M86 4L94 -12H106L114 4Z','#f5c542')+P('M94 -12L100 -42L106 -12Z','#ffe07a')+L_('M78 20H122M84 8H116','#b3201f',2.6)+P('M100 18L107 28L100 38L93 28Z','#d8343f')+mir(P('M60 48Q40 40 42 14Q50 20 54 30Q62 32 66 44Z','#f5c542')+E_(80,30,3.500,3.500,'#2fa66a')+L_('M46 24Q50 34 60 42','#d98a12',2.4)),
 flamec:()=>P('M58 48Q48 14 64 -4Q66 10 74 10Q72 -20 92 -40Q92 -16 100 -10Q108 -22 106 -38Q130 -18 126 10Q134 8 136 -6Q152 14 142 48Q100 34 58 48Z','#e0302d')+P('M68 44Q62 20 72 10Q76 20 82 18Q82 -4 94 -18Q94 2 101 6Q108 0 110 -10Q122 4 118 18Q126 18 128 10Q138 24 132 44Q100 34 68 44Z','#ff9d2b')+P('M80 42Q78 26 86 20Q92 28 96 18Q98 8 101 4Q104 18 110 24Q116 22 116 18Q124 30 120 42Q100 36 80 42Z','#ffe98a')+P('M60 40Q100 26 140 40V50Q100 36 60 50Z','#7a1512')+[74,100,126].map((x,i)=>E_(x,i===1?36:40,4,4,'#ffe07a')).join(''),
 galc:()=>grad(['#ff7ad9','#7a5bff','#2bd9ff'],u=>P('M60 48L46 -4L74 16L84 -22L100 6L116 -22L126 16L154 -4L140 48Q100 34 60 48Z',u,'stroke="#ffe07a" stroke-width="3" stroke-linejoin="round"'))+E_(100,24,9,9,'#ffe07a')+E_(100,24,17,5,'none','stroke="#fff" stroke-width="2.4" transform="rotate(-18 100 24)"')+spark(46,-8,10,'#fff27a','tw')+spark(154,-8,10,'#9ff6ff','tw')+spark(84,-26,9,'#fff','tw')+spark(116,-26,9,'#fff','tw')+[[70,30],[84,12],[118,12],[130,32]].map(([x,y])=>E_(x,y,1.8,1.8,'#fff')).join('')};
const BACK={
 bag:()=>'<rect x="46" y="132" width="108" height="66" rx="22" fill="#e2483d"/><rect x="40" y="152" width="18" height="36" rx="8" fill="#b8302a"/><rect x="142" y="152" width="18" height="36" rx="8" fill="#b8302a"/><path d="M88 132v-8h24v8" fill="none" stroke="#b8302a" stroke-width="6"/><rect x="66" y="162" width="68" height="28" rx="8" fill="#f2695d"/><path d="M70 172h60M60 150h80" stroke="#ffd067" stroke-width="3.5" stroke-linecap="round"/>',
 shell:()=>E_(100,166,66,48,'#c9a04a')+E_(100,164,59,42,'#4f9e4a')+L_('M100 122V206M60 140L140 190M140 140L60 190','#2f7433',4)+P('M100 142L122 154V176L100 188L78 176V154Z','#6cc060','stroke="#2f7433" stroke-width="4"'),
 batw:()=>mir(P('M88 150Q56 92 2 98Q18 114 10 136Q28 132 34 152Q50 144 58 164Q72 156 90 168Z','#3b3550')+L_('M86 152Q50 108 10 102M86 156Q56 134 34 148','#6a6288',3)),
 cape:()=>P('M70 128H130Q168 170 172 214Q150 206 136 216Q118 206 100 216Q82 206 64 216Q50 206 28 214Q32 170 70 128Z','#d22c3e')+P('M70 128Q50 170 48 212Q38 210 28 214Q32 170 70 128ZM130 128Q150 170 152 212Q162 210 172 214Q168 170 130 128Z','#a31b2c'),
 leafw:()=>mir(P('M90 150Q46 78 2 90Q6 134 62 156Z','#8fdc6a','stroke="#4f9e3a" stroke-width="3"')+P('M90 158Q50 154 20 190Q54 208 92 168Z','#b9ee8f','stroke="#4f9e3a" stroke-width="3"')+L_('M86 150Q46 112 14 98M86 162Q56 168 32 188','#4f9e3a',2.4)),
 blades:()=>mir(T_('rotate(-38 100 160)','<rect x="95" y="62" width="10" height="96" rx="3" fill="#dfe6f2"/><rect x="99" y="62" width="3" height="96" fill="#9fb0c9"/><rect x="84" y="156" width="32" height="7" rx="3" fill="#e0a82e"/><rect x="95" y="162" width="10" height="26" rx="4" fill="#6b2430"/>')),
 jet:()=>mir('<rect x="32" y="128" width="32" height="60" rx="15" fill="#dfe6f2"/><rect x="32" y="148" width="32" height="12" fill="#e2483d"/><path d="M36 186h24l4 10h-32z" fill="#66728c"/><path d="M36 196Q48 240 60 196Z" fill="#ff9d2b"/><path d="M42 196Q48 222 54 196Z" fill="#ffe98a"/>')+'<rect x="58" y="146" width="84" height="14" fill="#66728c"/>',
 fly:()=>mir(P('M92 150Q40 84 8 108Q-2 146 44 158Q10 168 22 198Q54 212 92 166Z','#f08a24','stroke="#3a2140" stroke-width="5" stroke-linejoin="round"')+P('M74 146Q44 112 22 118Q22 140 52 148Z','#ffd067')+E_(42,180,11,9,'#ffd067')+E_(14,122,3,3,'#fff')),
 angel:()=>mir(P('M90 150Q70 104 14 92Q0 98 8 112Q-2 120 10 130Q4 142 20 146Q18 160 36 160Q40 172 56 170Q74 176 92 168Z','#fff','stroke="#cfd6f2" stroke-width="3" stroke-linejoin="round"')+L_('M16 112Q48 116 72 140M20 130Q48 132 70 150M34 148Q54 146 72 158','#cfd6f2',3)),
 demon:()=>mir(P('M88 148Q64 70 0 52Q18 78 4 100Q22 100 18 124Q36 118 38 142Q52 134 60 160Q74 154 90 168Z','#5c0f1c')+P('M86 150Q60 88 18 70Q28 90 22 102Q36 104 34 120Q48 120 50 136Q62 136 68 152Z','#b3203a')+L_('M86 150Q56 88 4 56M84 154Q50 112 12 100','#2a0810',4)+P('M4 56L-4 40L14 50Z','#f3e6c8')),
 phoew:()=>grad(['#ffe98a','#ff9d2b','#d8202a'],u=>mir(P('M90 152Q72 60 4 14Q12 36 2 52Q14 58 6 78Q20 82 14 102Q28 104 26 122Q40 122 42 140Q56 140 60 156Q74 156 92 170Z',u)+P('M88 154Q70 88 24 50Q32 70 28 82Q40 88 38 102Q50 106 52 122Q64 128 68 142Z','#fff3b0','opacity=".75"')+P('M4 14Q-4 0 8 -14Q8 -2 16 4Q14 14 8 20Z','#ffb42e'))),
 galw:()=>grad(['#9ff6ff','#6a4bff','#ff7ad9'],u=>mir(P('M90 150Q84 70 10 24Q-8 40 4 62Q-8 78 6 94Q-4 112 14 122Q8 140 28 146Q26 164 46 164Q68 174 92 168Z',u,'stroke="#fff" stroke-width="2.500"')+L_('M14 44Q60 76 78 140M10 80Q50 98 74 146M20 120Q50 124 72 152','#fff',2.4,'opacity=".7"')+spark(26,62,9,'#fff','tw')+spark(40,104,7,'#fff27a','tw')+E_(54,84,2.2,2.2,'#fff')+E_(24,98,2,2,'#fff')+E_(48,140,2.2,2.2,'#fff')))};
const HAND={
 pencil:()=>T_('rotate(18 150 160)','<rect x="143" y="92" width="14" height="86" fill="#ffc93d"/><rect x="148" y="92" width="4" height="86" fill="#e8a613"/><path d="M143 92L150 74L157 92Z" fill="#f7dcb4"/><path d="M147.500 81L150 74L152.500 81Z" fill="#2a2230"/><rect x="143" y="178" width="14" height="7" fill="#b9c3d4"/><rect x="143" y="184" width="14" height="10" rx="3" fill="#f2849a"/>'),
 ice:()=>P('M138 146H166L152 190Z','#e0a04f')+L_('M142 152L156 176M162 152L148 176M146 148L160 162','#b97628',1.8)+E_(152,138,16,15,'#ffb3c8')+E_(152,120,13,12,'#fff3d6')+E_(152,106,5,5,'#d8292f'),
 ball:()=>L_('M148 178Q160 130 164 96','#8a8fa8',2)+E_(166,62,24,30,'#ff5c7a')+P('M166 91l-5 8h10Z','#d83a58')+E_(157,50,5,9,'#fff','opacity=".65" transform="rotate(20 157 50)"'),
 book:()=>T_('rotate(10 152 164)','<rect x="132" y="142" width="42" height="50" rx="4" fill="#2f6fd6"/><rect x="136" y="187" width="36" height="5" fill="#fff"/><rect x="138" y="150" width="30" height="16" rx="2" fill="#fff"/><text x="153" y="163" font-size="13" font-family="Arial,sans-serif" font-weight="700" text-anchor="middle" fill="#2f6fd6">A-Z</text>'),
 boba:()=>L_('M156 108L152 140','#ff7fa5',5)+P('M134 136H172L167 188Q153 193 139 188Z','#e6b98a')+P('M134 136H172L170 152H136Z','#fff','opacity=".5"')+'<rect x="131" y="130" width="44" height="8" rx="4" fill="#fff"/>'+[[144,182],[153,185],[162,182],[148,174],[158,174]].map(([x,y])=>E_(x,y,3.800,3.800,'#3a2216')).join(''),
 bouq:()=>P('M134 150H174L158 196H150Z','#fff')+P('M134 150L154 196H150Z','#f3c9d8')+[[140,142],[154,134],[168,142],[147,128],[162,126],[154,146]].map(([x,y],i)=>flower(x,y,6.500,['#ff5c7a','#ffd3e2','#ffb03a'][i%3])).join('')+L_('M148 176H160','#ff5c7a',5),
 umb:()=>L_('M152 190V92','#6b7690',4)+L_('M152 190q0 8 8 8t7 -8','#6b7690',4)+P('M98 94Q104 44 152 40Q200 44 206 94Q194 84 180 94Q166 84 152 94Q138 84 124 94Q110 84 98 94Z','#bfe6ff','opacity=".85" stroke="#6fb0e0" stroke-width="3"')+L_('M152 40Q130 60 124 94M152 40Q174 60 180 94','#6fb0e0',2.2),
 guitar:()=>T_('rotate(28 150 168)','<rect x="146" y="84" width="9" height="72" fill="#5a3420"/><rect x="142" y="70" width="17" height="18" rx="3" fill="#23202c"/><path d="M128 158Q124 146 138 148L150 154L164 146Q176 148 170 160Q166 168 174 182Q176 204 150 202Q126 204 128 182Q134 168 128 158Z" fill="#e0283a"/><rect x="140" y="164" width="21" height="6" rx="2" fill="#fff"/><rect x="140" y="178" width="21" height="6" rx="2" fill="#fff"/>')+L_('M170 96L136 182','#f3f3f7',1.4),
 sword:()=>T_('rotate(20 150 176)','<path d="M143 160V84L150 68L157 84V160Z" fill="#e9eff8"/><path d="M150 68L157 84V160H150Z" fill="#a9b8cf"/><rect x="130" y="158" width="40" height="8" rx="4" fill="#f0b92c"/><rect x="146" y="165" width="8" height="24" rx="3" fill="#3b4a8c"/>')+T_('rotate(20 150 176)',E_(150,192,6,6,'#f0b92c')+E_(150,162,4,4,'#5cc8f0')),
 wand:()=>L_('M146 192L162 116','#8a5bd6',6)+P('M166 78L173 96L192 98L178 110L182 129L166 119L150 129L154 110L140 98L159 96Z','#ffd84a','stroke="#e0a012" stroke-width="2.500" stroke-linejoin="round"')+spark(190,76,8,'#fff3b0','tw')+spark(140,82,6,'#ff9ed0','tw'),
 fireb:()=>P('M152 186Q120 180 126 148Q130 134 142 124Q142 138 150 138Q146 114 164 96Q164 118 176 128Q188 144 182 162Q176 184 152 186Z','#e8402a')+P('M153 182Q134 178 138 156Q142 146 148 142Q152 152 158 146Q158 130 164 122Q168 138 174 146Q178 170 153 182Z','#ffa52e')+P('M155 178Q146 174 148 162Q154 160 158 152Q168 166 155 178Z','#fff0a0'),
 tri:()=>L_('M150 206L158 96','#1f8fb0',6)+P('M158 98Q136 96 138 60L144 72Q146 86 154 88L160 44L166 88Q174 88 178 74L186 62Q184 98 158 98Z','#5ff0e0','stroke="#1f8fb0" stroke-width="2.500" stroke-linejoin="round"')+E_(157,104,6,6,'#ffe07a')+E_(180,48,4,4,'#bff6ff')+E_(188,40,2.500,2.500,'#bff6ff'),
 orb:()=>grad(['#ff9ee8','#6a4bff','#12206a'],u=>E_(156,148,27,27,u))+E_(156,148,40,11,'none','stroke="#ffe07a" stroke-width="3" transform="rotate(-20 156 148)"')+spark(150,142,10,'#fff','tw')+spark(168,158,6,'#9ff6ff','tw')+E_(144,158,2,2,'#fff')+E_(164,134,2,2,'#fff')+E_(146,134,6,4,'#fff','opacity=".55" transform="rotate(-30 146 134)"')+E_(120,162,5,5,'#ff7ad9')+E_(192,134,4,4,'#5ff5b0')};

const aura=p=>{if(p.r<3)return '';const c=p.au,i=uid(),g=`<radialGradient id="${i}"><stop offset="0" stop-color="${c}" stop-opacity=".85"/><stop offset="1" stop-color="${c}" stop-opacity="0"/></radialGradient><ellipse cx="100" cy="104" rx="126" ry="130" fill="url(#${i})"/>`;
 return g+(p.r>=4?`<radialGradient id="${i}r" gradientUnits="userSpaceOnUse" cx="100" cy="104" r="128"><stop offset=".45" stop-color="${c}" stop-opacity=".9"/><stop offset="1" stop-color="${c}" stop-opacity="0"/></radialGradient><g class="ray">${Array.from({length:12},(_,k)=>T_(`rotate(${k*30} 100 104)`,P(k%2?'M94 104L84 -24L116 -24L106 104Z':'M97 104L92 -12L108 -12L103 104Z',`url(#${i}r)`))).join('')}</g>`:'')};
const glit=p=>p.r<3?'':[[18,20,9],[184,30,11],[10,120,7],[190,110,8]].concat(p.r>=4?[[36,-18,12],[164,-22,10],[6,70,6],[196,70,7],[28,178,9],[180,206,8]]:[]).map(([x,y,s],k)=>spark(x,y,s,k%2?'#fff':p.au,'tw')).join('');
function petSvg(id,eq={},box='0 -42 200 264'){
 const q=PETS[id]||PETS.cat,p={...q};let defs='';if(p.g){const i=uid();defs=`<linearGradient id="${i}" x1=".1" y1="0" x2=".5" y2="1">${p.g.map((c,k)=>`<stop offset="${k/(p.g.length-1)}" stop-color="${c}"/>`).join('')}</linearGradient>`;p.m=`url(#${i})`}
 const g=(s,t)=>eq[s]&&t[eq[s]]?t[eq[s]]():'',limb=p.limb||p.bm||p.m,foot=p.foot||limb,sl=eq.body&&ITEMS[eq.body]&&ITEMS[eq.body].sl,on=(t,k)=>t[k]?t[k](p):'',up=s=>p.up&&s?T_(`translate(0 ${p.up})`,s):s;
 return `<svg viewBox="${box}" aria-hidden="true">${defs}${aura(p)}${E_(100,212,58,8,'#14163a','opacity=".18"')}${on(TAIL,p.tail)}${g('back',BACK)}${on(BKP,p.bk)}`
 +E_(100,168,43,41,p.bm||p.m)+E_(100,174,28,31,p.b)+on(BDP,p.bd)+P('M57 170A43 41 0 0 0 143 170A46 34 0 0 1 57 170Z','#1a1240','opacity=".1"')
 +g('body',FIT)+mir(E_(80,206,18,10,foot)+T_('rotate(20 62 160)',E_(62,164,11,21,sl||limb))+(sl?E_(55,180,8,7,limb):''))
 +on(BEHIND,p.bh)+on(EAR,p.ear)+E_(100,82,56,48,p.m)+P('M44 84A56 48 0 0 0 156 84A60 42 0 0 1 44 84Z','#1a1240','opacity=".09"')+E_(80,50,17,7,'#fff','opacity=".28" transform="rotate(-16 80 50)"')
 +on(FACE,p.x)+snout(p)+eyes(p)+(p.bh==='ring'?E_(100,96,98,22,'none','stroke="#ffe07a" stroke-width="4" transform="rotate(-12 100 96)" stroke-dasharray="226 170" stroke-dashoffset="-8"')+E_(16,118,7,7,'#2bd9ff')+E_(182,90,6,6,'#ff7ad9'):'')
 +g('neck',NECK)+up(g('eyes',EYE))+g('head',HEAD)+g('hand',HAND)+glit(p)+'</svg>'}

const sn=(a,f)=>a.map(f).join('');
const BG={
 '':'<rect width="400" height="280" fill="#f7d9a8"/><rect width="400" height="196" fill="#ffeccb"/><rect x="40" y="30" width="96" height="92" rx="6" fill="#fff"/><rect x="47" y="37" width="38" height="78" fill="#9fd4f2"/><rect x="91" y="37" width="38" height="78" fill="#9fd4f2"/><path d="M47 100q20-18 38 0v15H47zM91 96q20-14 38 6v13H91z" fill="#7dbb73"/><rect x="290" y="64" width="74" height="8" rx="3" fill="#b9803f"/><rect x="300" y="34" width="11" height="30" fill="#d8423a"/><rect x="313" y="28" width="12" height="36" fill="#4477b8"/><rect x="327" y="38" width="10" height="26" fill="#f5c02d"/><rect x="339" y="31" width="12" height="33" fill="#29a38f"/><ellipse cx="200" cy="244" rx="138" ry="24" fill="#e58a6b"/><ellipse cx="200" cy="244" rx="112" ry="17" fill="#f4b093"/>',
 sky:()=>'<rect width="400" height="280" fill="#8fd0f7"/><circle cx="70" cy="60" r="30" fill="#ffe17a"/><path d="M220 80q12-34 48-20 18-22 48 0 34-2 30 26H212q-10-6 8-6z" fill="#fff"/><path d="M96 130q8-24 34-14 14-16 36 0 24 0 22 18H92q-8-4 4-4z" fill="#fff" opacity=".9"/><path d="M0 232q200-40 400 0v48H0z" fill="#a4dc86"/>',
 classr:()=>'<rect width="400" height="280" fill="#f4e6c8"/><rect y="206" width="400" height="74" fill="#c99a62"/><rect x="66" y="26" width="268" height="122" rx="6" fill="#9a6b3c"/><rect x="74" y="34" width="252" height="106" fill="#2f6b52"/><text x="96" y="74" font-family="Georgia,serif" font-size="26" fill="#f3f7ef">vocabulary</text><path d="M96 92h120M96 110h86" stroke="#d5e6d8" stroke-width="4" stroke-linecap="round"/><rect x="268" y="138" width="40" height="5" fill="#fff"/><circle cx="364" cy="52" r="20" fill="#fff" stroke="#6b4a2b" stroke-width="4"/><path d="M364 40v12l8 6" stroke="#23202c" stroke-width="3" fill="none"/>',
 garden:()=>'<rect width="400" height="280" fill="#a9e0f7"/><circle cx="334" cy="52" r="26" fill="#ffe17a"/><path d="M40 62q8-22 30-14 12-18 32-2 22-2 20 16zM220 40q6-14 22-9 10-11 22 0 14 0 14 9z" fill="#fff"/><path d="M0 176q90-64 190-14 110-58 210 0v118H0z" fill="#8fd07c"/><path d="M0 212q120-40 400 0v68H0z" fill="#62b35a"/>'+sn([[26,222],[62,246],[96,214],[128,262],[280,260],[312,216],[344,248],[380,220]],([x,y],i)=>`<path d="M${x} ${y}v20" stroke="#2f7d36" stroke-width="3"/>`+flower(x,y,7,['#ff7fa5','#fff','#c58bf0','#ffb03a'][i%4])),
 autumn:()=>'<rect width="400" height="280" fill="#ffe3b0"/><path d="M0 150q100-50 200-10t200-14v154H0z" fill="#f2b25c"/>'+sn([[40,0],[120,20],[300,16],[368,2]],([x,y],i)=>`<path d="M${x} ${y+110}v110" stroke="#6b4226" stroke-width="12"/><circle cx="${x}" cy="${y+80}" r="46" fill="${['#e0622c','#f0932e','#c9402a','#f5b43a'][i]}"/><circle cx="${x-26}" cy="${y+102}" r="28" fill="${['#f0932e','#f5b43a','#e0622c','#e8802c'][i]}"/>`)+'<path d="M0 222q200-34 400 0v58H0z" fill="#c9783a"/>'+sn([[70,240],[150,256],[250,244],[330,260],[200,60],[232,120],[176,150]],([x,y],i)=>`<path d="M${x} ${y}q10-12 18 0q-8 10-18 0z" fill="${i%2?'#e0622c':'#f5c02d'}"/>`),
 city:()=>grad(['#1c2358','#5a3f8f','#e07a8a'],u=>`<rect width="400" height="280" fill="${u}"/>`,'x1="0" y1="0" x2="0" y2="1"')+'<circle cx="320" cy="50" r="22" fill="#fff3c4"/>'+sn([[0,120,56],[50,84,50],[96,140,44],[136,104,40],[230,96,46],[272,132,44],[312,76,48],[356,112,50]],([x,y,w],i)=>`<rect x="${x}" y="${y}" width="${w}" height="180" fill="${i%2?'#161a3d':'#20265a'}"/>`+sn([0,1,2,3,4,5,6,7,8],k=>(k*7+i*5)%4?`<rect x="${x+8+(k%3)*13}" y="${y+12+Math.floor(k/3)*20}" width="7" height="10" fill="#ffd873"/>`:''))+'<rect y="226" width="400" height="54" fill="#2b2e4f"/><path d="M0 252h400" stroke="#ffd873" stroke-width="4" stroke-dasharray="28 22"/>',
 beach:()=>'<rect width="400" height="280" fill="#ffc59a"/><rect width="400" height="70" fill="#ff9f8c"/><circle cx="286" cy="112" r="40" fill="#fff0b0"/><rect y="122" width="400" height="80" fill="#2f9fc0"/><path d="M236 132h100M250 144h74M262 156h48" stroke="#ffe6a8" stroke-width="5" stroke-linecap="round"/><path d="M0 192q60-14 120 0t140 0 140 0v88H0z" fill="#f6dda6"/><path d="M0 192q60-14 120 0t140 0 140 0" fill="none" stroke="#fff" stroke-width="7"/><path d="M52 214q12-66 0-132" stroke="#8a5630" stroke-width="11" fill="none" stroke-linecap="round"/><path d="M52 82Q10 52-12 92 20 78 52 82 8 92 4 132 28 98 52 82 92 44 122 84 84 74 52 82 92 94 92 134 78 100 52 82 50 40 84 30 60 50 52 82z" fill="#2f9a58"/><path d="M340 236l5 10 11 1-8 8 2 11-10-5-10 5 2-11-8-8 11-1z" fill="#ef6c4a"/>',
 snow:()=>'<rect width="400" height="280" fill="#a9c8ea"/><path d="M0 170L90 70L160 150L240 60L330 150L400 96V280H0z" fill="#dbe9f8"/><path d="M90 70l-22 25 14-4 10 10 12-10 12 6zM240 60l-24 27 16-5 10 11 14-11 12 6z" fill="#fff"/><path d="M0 206q120-30 400 4v70H0z" fill="#fff"/>'+sn([[46,160],[338,154]],([x,y])=>`<rect x="${x}" y="${y}" width="56" height="46" fill="#b5653f"/><path d="M${x-10} ${y+4}l38-34 38 34z" fill="#fff"/><rect x="${x+20}" y="${y+18}" width="16" height="16" fill="#ffd873"/>`)+sn([[30,40],[80,110],[150,30],[200,100],[260,30],[300,90],[370,40],[120,200],[280,220],[190,180]],([x,y],i)=>`<circle cx="${x}" cy="${y}" r="${3+i%3}" fill="#fff"/>`),
 sakura:()=>'<rect width="400" height="280" fill="#ffe4ee"/><circle cx="300" cy="64" r="34" fill="#fff6d8"/><path d="M0 200q140-40 400-6v86H0z" fill="#b9dd9c"/><path d="M0 236q200-30 400 6v38H0z" fill="#ffc9da"/><path d="M-10 280Q44 190 30 110Q60 60 130 44M34 130Q70 110 96 112" stroke="#6b4038" stroke-width="13" fill="none" stroke-linecap="round"/>'+sn([[30,70,44],[84,40,42],[138,44,34],[100,104,28],[4,104,36],[170,20,26]],([x,y,r],i)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${i%2?'#ffb3cc':'#ff9dbd'}"/>`)+sn([[220,70],[260,130],[190,150],[330,150],[370,90],[290,200],[150,190],[350,230],[60,220]],([x,y],i)=>`<ellipse cx="${x}" cy="${y}" rx="6" ry="4" fill="#ff8fb3" transform="rotate(${i*37} ${x} ${y})"/>`),
 sea:()=>grad(['#3fc4dc','#1b6fb0','#12306e'],u=>`<rect width="400" height="280" fill="${u}"/>`,'x1="0" y1="0" x2="0" y2="1"')+'<path d="M60 0L20 200H80L110 0zM220 0l-10 180h50L290 0z" fill="#fff" opacity=".12"/><path d="M0 238q100-24 200 0t200-4v46H0z" fill="#e6cf96"/>'+sn([[30,'#ff6f8d'],[70,'#ffb03a'],[330,'#c58bf0'],[368,'#ff6f8d']],([x,c])=>`<path d="M${x} 250v-50M${x} 226l-16-18M${x} 220l16-20" stroke="${c}" stroke-width="10" stroke-linecap="round"/>`)+sn([[90,80,'#ffb03a'],[320,60,'#ff7fa5'],[300,140,'#ffe17a']],([x,y,c])=>`<ellipse cx="${x}" cy="${y}" rx="18" ry="11" fill="${c}"/><path d="M${x+14} ${y}l16-11v22z" fill="${c}"/><circle cx="${x-8}" cy="${y-2}" r="2.500" fill="#14163a"/>`)+sn([[140,40],[150,70],[136,100],[270,200],[280,170],[40,140]],([x,y],i)=>`<circle cx="${x}" cy="${y}" r="${4+i%3*2}" fill="none" stroke="#d8f6ff" stroke-width="2.500"/>`),
 night:()=>grad(['#1a1650','#7a4fb0'],u=>`<rect width="400" height="280" fill="${u}"/>`,'x1="0" y1="0" x2="0" y2="1"')+'<path d="M84 32A30 30 0 1 0 102 74A26 26 0 0 1 84 32Z" fill="#fff3c4"/>'+sn([[20,130],[130,30],[160,90],[220,24],[250,78],[360,130],[380,40],[30,20],[190,52],[330,160],[120,140],[300,20]],([x,y],i)=>`<circle class="tw" cx="${x}" cy="${y}" r="${i%3+1.4}" fill="#fff"/>`)+'<path d="M372 30L292 84" stroke="#fff3c4" stroke-width="4" stroke-linecap="round" opacity=".7"/><path d="M292 72l4 8 9 1-7 6 2 9-8-5-8 5 2-9-7-6 9-1z" fill="#ffe27a"/><path d="M0 214q100-44 210-8 100-34 190 4v70H0z" fill="#3a2a7c"/><path d="M0 244q160-34 400 0v36H0z" fill="#2a1e60"/>',
 cloud:()=>grad(['#6fb6f5','#ffd9ec'],u=>`<rect width="400" height="280" fill="${u}"/>`,'x1="0" y1="0" x2="0" y2="1"')+'<path d="M60 70A150 150 0 0 1 350 80" fill="none" stroke="#ff9ab0" stroke-width="9"/><path d="M70 74A140 140 0 0 1 340 84" fill="none" stroke="#ffe17a" stroke-width="9"/><path d="M80 78A130 130 0 0 1 330 88" fill="none" stroke="#8fdcb8" stroke-width="9"/><g fill="#fff" stroke="#c9b3ea" stroke-width="3"><rect x="290" y="96" width="26" height="90"/><rect x="346" y="96" width="26" height="90"/><rect x="310" y="122" width="42" height="64"/><path d="M284 98l19-36 19 36zM340 98l19-36 19 36zM304 124l27-42 27 42z" fill="#b58cf0"/></g><path d="M324 186v-24a7 7 0 0 1 14 0v24z" fill="#7a4fb0"/><path d="M250 196q16-34 50-18 26-22 56 2 40-6 44 22v20H250zM-10 170q30-30 60-6 30-14 44 14 30 2 26 24H-10z" fill="#fff"/><path d="M0 232q40-26 90-8 60-24 110 0 60-22 110 2 50-18 90 6v48H0z" fill="#fff"/>',
 lava:()=>grad(['#2a0d1c','#8f1f26','#f0652c'],u=>`<rect width="400" height="280" fill="${u}"/>`,'x1="0" y1="0" x2="0" y2="1"')+'<path d="M120 230L190 70H226L300 230Z" fill="#2c1620"/><path d="M190 70H226L222 92Q214 84 208 112Q200 88 192 96Z" fill="#ff9d2b"/><path d="M206 108Q196 150 214 170Q200 200 210 230" stroke="#ff9d2b" stroke-width="9" fill="none" stroke-linecap="round"/><path d="M196 66Q180 30 206 10Q232 30 218 66z" fill="#ffb42e"/><path d="M0 230L50 150L110 230ZM300 230L356 140L420 230Z" fill="#1d0f18"/><path d="M0 222q60-14 120 0t140 0 140 0v58H0z" fill="#ff7a1f"/><path d="M0 240q60-12 120 0t140 0 140 0v40H0z" fill="#ffc23d"/>'+sn([[90,60],[140,100],[260,40],[300,90],[340,60],[60,110]],([x,y],i)=>`<circle class="tw" cx="${x}" cy="${y}" r="${2+i%3}" fill="#ffd873"/>`),
 galx:()=>grad(['#0a0724','#2a1466','#0d1140'],u=>`<rect width="400" height="280" fill="${u}"/>`)+'<g transform="rotate(-18 200 130)"><ellipse cx="200" cy="130" rx="210" ry="74" fill="#7a3fe0" opacity=".35"/><ellipse cx="200" cy="130" rx="160" ry="48" fill="#ff5cc8" opacity=".4"/><ellipse cx="200" cy="130" rx="104" ry="28" fill="#ffb3f0" opacity=".6"/><ellipse cx="200" cy="130" rx="50" ry="15" fill="#fff6d8"/><path d="M60 130Q120 60 220 88M340 130Q280 200 180 172" stroke="#9ff6ff" stroke-width="6" fill="none" opacity=".6" stroke-linecap="round"/></g><circle cx="62" cy="212" r="30" fill="#ff9d5c"/><ellipse cx="62" cy="212" rx="50" ry="10" fill="none" stroke="#ffe07a" stroke-width="5" transform="rotate(-16 62 212)"/><circle cx="348" cy="58" r="18" fill="#43d9ff"/><circle cx="342" cy="52" r="6" fill="#bff6ff"/>'+sn([[30,40],[90,90],[130,30],[250,30],[300,110],[380,120],[330,200],[260,230],[140,236],[190,40],[20,130],[372,232]],([x,y],i)=>spark(x,y,4+i%3*3,i%2?'#fff':'#ffe9a0','tw')),
 heav:()=>grad(['#fff0b8','#ffd9a0','#ffb8c8'],u=>`<rect width="400" height="280" fill="${u}"/>`,'x1="0" y1="0" x2="0" y2="1"')+`<g class="ray2" opacity=".6">${Array.from({length:16},(_,k)=>`<path d="M200 60L188 -260H212Z" fill="#fff" transform="rotate(${k*22.5} 200 60)"/>`).join('')}</g><g fill="#fff" stroke="#f0b92c" stroke-width="3"><rect x="40" y="70" width="26" height="140"/><rect x="334" y="70" width="26" height="140"/><rect x="32" y="58" width="42" height="14" rx="4"/><rect x="326" y="58" width="42" height="14" rx="4"/></g><path d="M53 60Q200 -56 347 60" fill="none" stroke="#f0b92c" stroke-width="10"/><path d="M200 -16l8 16 17 2-12 13 3 17-16-8-16 8 3-17-12-13 17-2z" fill="#f5c542"/><path d="M0 218q40-30 90-8 60-28 110 0 60-26 110 2 50-22 90 4v64H0z" fill="#fff"/><path d="M0 246q60-20 130 0t140 0 130-2v36H0z" fill="#fff3d6"/>`+sn([[110,90],[290,96],[150,40],[256,44],[90,170],[316,30]],([x,y],i)=>spark(x,y,6+i%3*3,'#fff','tw'))};
const bgSvg=k=>{const b=BG[k]||BG[''];return `<svg viewBox="0 0 400 280" preserveAspectRatio="xMidYMax slice" aria-hidden="true">${typeof b==='function'?b():b}</svg>`};
const VB={head:'18 -50 164 134',eyes:'40 40 120 82',neck:'42 108 116 78',body:'38 114 124 106',back:'-12 74 224 150',hand:'112 92 88 112'},
 VI={demon:'-12 30 224 190',phoew:'-12 -20 224 220',galw:'-12 8 224 190',blades:'10 60 180 150',jet:'10 112 180 124',pencil:'96 66 108 134',ball:'110 26 104 160',umb:'92 34 122 172',guitar:'92 64 120 150',sword:'96 60 116 150',wand:'106 66 100 136',tri:'96 38 112 172'};
const itemSvg=k=>{const s=ITEMS[k].s;return s==='bg'?bgSvg(k):`<svg viewBox="${VI[k]||VB[s]}" aria-hidden="true">${({head:HEAD,eyes:EYE,neck:NECK,body:FIT,back:BACK,hand:HAND})[s][k]()}</svg>`};
