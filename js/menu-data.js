const ZOM="https://zomato.onelink.me/xqzv/nxme0s91",MAP="https://www.google.com/maps/search/?api=1&query=The+Heritage+Cafe+Suddhowala+Chowk+Chakrata+Road+Dehradun";
const ic=n=>'<svg class="ico"><use href="#i-'+n+'"/></svg>';
const CM=[["breakfast", "Breakfast", "egg-fried"], ["starters", "Starters", "flame"], ["non-veg-mains", "Non-veg mains", "drumstick"], ["veg-mains", "Veg mains", "leaf"], ["breads", "Breads", "wheat"], ["rice", "Rice", "soup"], ["biryani", "Biryani", "cooking-pot"], ["chinese", "Chinese", "utensils-crossed"], ["fried-rice", "Fried rice", "chef-hat"], ["momos", "Momos", "momo"], ["sides", "Sides", "salad"], ["drinks", "Drinks", "cup-soda"]];
const MENU=[{"c": "All day breakfast", "items": [["Tawa Aloo Paratha", 60], ["Tandoori Aloo Paratha", 80], ["Tawa Mixed Paratha", 90], ["Tandoori Mixed Paratha", 90], ["Tawa Paneer Paratha", 110], ["Tandoori Paneer Paratha", 110], ["Tawa Gobhi Paratha", 90], ["Tandoori Gobhi Paratha", 90], ["Tawa Lachha Paratha", 50], ["Tandoori Lachha Paratha", 50], ["Onion Pakora", 110], ["Mixed Veg Pakora", 140], ["Paneer Pakora", 110], ["Plain Omelette", 110], ["Masala Omelette", 80]]}, {"c": "Starters", "items": [["Tandoori Malai Chaap", 290], ["Tandoori Chaap", 230], ["Tandoori Paneer Tikka", 300], ["Tandoori Chicken Tikka", 280], ["Tandoori Chicken", 280], ["Chicken Pakoda", 250], ["Chicken Fry", 250]]}, {"c": "Non-veg main course", "items": [["Heritage Special Chicken Masala", 210], ["Kadhai Chicken", 210], ["Butter Chicken", 210], ["Chicken Curry", 210], ["Chicken Korma", 210], ["Chicken Tikka Masala", 210], ["Chicken Lababdar", 210], ["Kolhapuri Chicken Masala", 210]]}, {"c": "Veg main course", "items": [["Chaap Masala", 170], ["Paneer Bhurji", 170], ["Matar Paneer", 150], ["Kadhai Paneer", 150], ["Shahi Paneer", 150], ["Paneer Butter Masala", 150], ["Paneer Do Pyaza", 150], ["Paneer Lababdar", 150], ["Paneer Tikka Masala", 160], ["Matar Mushroom", 150], ["Mushroom Masala", 150], ["Mix Veg", 150], ["Jeera Aloo", 130], ["Dal Fry", 130], ["Dal Tadka", 110], ["Dal Makhani", 140], ["Rajma", 110], ["Chole", 110], ["Aloo Gobhi Masala Dry", 140], ["Aloo Gobhi Masala Gravy", 140]]}, {"c": "Breads", "items": [["Plain Tawa Roti", 12], ["Plain Tandoori Roti", 10], ["Butter Tawa Roti", 20], ["Butter Tandoori Roti", 20], ["Tawa Lachha Parantha", 50], ["Tandoori Lachha Parantha", 30], ["Plain Naan", 30], ["Butter Naan", 50], ["Garlic Naan", 50], ["Aloo Naan", 40], ["Paneer Naan", 50]]}, {"c": "Rice", "items": [["Jeera Rice", 110], ["Veg Pulao", 110], ["Veg Peas Pulao", 170], ["Paneer Pulao", 180], ["Plain Rice", 70]]}, {"c": "Biryani", "items": [["Veg Biryani", 140], ["Egg Biryani", 210], ["Chicken Biryani", 170]]}, {"c": "Chinese", "items": [["Chilli Paneer Dry", 180], ["Chilli Paneer Gravy", 180], ["Chilli Chicken Dry", 250], ["Chilli Chicken Gravy", 250]]}, {"c": "Fried rice", "items": [["Veg Fried Rice", 130], ["Paneer Fried Rice", 160], ["Mushroom Fried Rice", 160], ["Egg Fried Rice", 160], ["Chicken Fried Rice", 210]]}, {"c": "Momos", "items": [["Veg Momos", 90]]}, {"c": "Accompaniments", "items": [["Boondi Raita", 60], ["Mixed Veg Raita", 100], ["Jeera Raita", 80], ["Green Salad", 80], ["Onion Salad", 70], ["Cucumber Salad", 80]]}, {"c": "Drinks", "items": [["Cold Beverage", 70]]}];
const ci=k=>'<svg class="ico" aria-hidden="true"><use href="#c-'+CM[k][2]+'"/></svg>';
/* each dish gets its own icon, matched from its name */
const DI=[[/omelette/,'omelette'],[/pakora|pakoda/,'pakora'],[/lachha/,'lachha'],[/paratha|parantha/,'paratha'],[/naan/,'naan'],[/roti/,'roti'],[/biryani/,'biryani'],[/fried rice/,'wok'],[/pulao|rice/,'rice'],[/chilli/,'chilli'],[/momo/,'momo'],[/raita/,'raita'],[/onion salad/,'onion'],[/cucumber/,'cucumber'],[/salad/,'c-salad'],[/beverage/,'c-cup-soda'],[/tandoori.*(tikka|chaap)|^chaap/,'skewer'],[/tandoori chicken\s*$|chicken fry/,'c-drumstick'],[/chicken/,'curry'],[/paneer/,'paneer'],[/mushroom/,'mushroom'],[/gobhi/,'gobhi'],[/aloo/,'potato'],[/dal /,'dal'],[/rajma|chole/,'beans'],[/mix veg/,'vegbowl']];
const di=(k,n)=>{const m=DI.find(r=>r[0].test(n.toLowerCase()+' '));return m?(m[1].startsWith('c-')?m[1]:'d-'+m[1]):'c-'+CM[k][2]};
const DA=(()=>{
/* DA: har dish ka apna real-look coloured icon */
document.body.insertAdjacentHTML('afterbegin','<svg width="0" height="0" style="position:absolute" aria-hidden="true"><defs><linearGradient id="gBowl" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fffdf6"/><stop offset=".55" stop-color="#e9dfcb"/><stop offset="1" stop-color="#bfb299"/></linearGradient><radialGradient id="gGloss" cx=".35" cy=".3" r=".7"><stop offset="0" stop-color="#fff" stop-opacity=".6"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></radialGradient><linearGradient id="gGlass" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#fff" stop-opacity=".55"/><stop offset=".35" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#fff" stop-opacity=".2"/></linearGradient></defs></svg>');
const PS=[[19,28],[30,31],[42,28],[25,33],[37,24],[47,33],[32,36]];
const sk=(c,s=.7)=>` stroke="${c}" stroke-width="${s}"`;
const K={
p:(x,y)=>`<rect x="${x-3.5}" y="${y-3}" width="7" height="6" rx="1.4" fill="#f8efcc"${sk('#d6c07c')} transform="rotate(${x*5%40-20} ${x} ${y})"/>`,
c:(x,y)=>`<ellipse cx="${x}" cy="${y}" rx="4.4" ry="3" fill="#c5712f"${sk('#6e3412')}/>`,
t:(x,y)=>`<ellipse cx="${x}" cy="${y}" rx="4.4" ry="3" fill="#d4421f"${sk('#7a1a08')}/>`,
m:(x,y)=>`<path d="M${x-4} ${y+1}a4 3.5 0 0 1 8 0z" fill="#c9ad88"${sk('#7b6040')}/><rect x="${x-1}" y="${y+1}" width="2" height="2.5" fill="#efe3cf"/>`,
g:(x,y)=>`<circle cx="${x}" cy="${y}" r="2" fill="#5fa83a"${sk('#356b1e',.5)}/>`,
a:(x,y)=>`<rect x="${x-3}" y="${y-3}" width="6" height="6" rx="1.2" fill="#ebc65e"${sk('#b58a24')} transform="rotate(20 ${x} ${y})"/>`,
r:(x,y)=>`<ellipse cx="${x}" cy="${y}" rx="3" ry="2" fill="#8a1f16"${sk('#4d0e09',.5)} transform="rotate(30 ${x} ${y})"/>`,
h:(x,y)=>`<circle cx="${x}" cy="${y}" r="2.6" fill="#dcb26a"${sk('#a37a34')}/>`,
o:(x,y)=>`<path d="M${x-4} ${y}a4 3 0 0 1 8 0" fill="none"${sk('#b6478a',1.6)}/>`,
b:(x,y)=>`<rect x="${x-3}" y="${y-2.5}" width="6" height="5" rx="1" fill="#3f9a3a"${sk('#256b22')}/>`,
e:(x,y)=>`<ellipse cx="${x}" cy="${y}" rx="4.2" ry="3" fill="#fff"${sk('#c9c2b0')}/><circle cx="${x}" cy="${y}" r="1.7" fill="#f2b823"/>`,
k:(x,y)=>`<rect x="${x-4}" y="${y-2.5}" width="8" height="5" rx="2.5" fill="#e6d3a8"${sk('#a88c52')}/>`,
f:(x,y)=>`<circle cx="${x}" cy="${y}" r="3" fill="#f4efe0"${sk('#b9b199')}/>`,
v:(x,y)=>`<rect x="${x-2.5}" y="${y-2.5}" width="5" height="5" rx="1" fill="#e9791f"/>`,
y:(x,y)=>`<ellipse cx="${x}" cy="${y}" rx="3.2" ry="2" fill="#f6d34a" transform="rotate(25 ${x} ${y})"/>`};
const chs=(s,pts=PS)=>[...s].map((c,i)=>K[c]?K[c](...pts[i%pts.length]):'').join('');
const TP={cream:'<path d="M22 26q5-5 10 0t10 0" fill="none" stroke="#fffaf0" stroke-width="2.2" stroke-linecap="round"/>',
cori:'<g fill="#3a9a2e"><circle cx="24" cy="27" r="1.4"/><circle cx="35" cy="29" r="1.3"/><circle cx="44" cy="26" r="1.4"/><circle cx="30" cy="25" r="1.2"/></g>',
butter:'<rect x="28" y="22" width="9" height="6" rx="1" fill="#ffe27a"'+sk('#d1a92b',.6)+'/>',
ginger:'<path d="M22 30l6-2M38 32l6-2M30 24l5 2" stroke="#f3dc7a" stroke-width="1.2"/>',
tadka:'<g fill="#c0281a"><ellipse cx="25" cy="27" rx="2.5" ry="1" /><ellipse cx="40" cy="29" rx="2.5" ry="1"/></g><g fill="#5b3510"><circle cx="32" cy="26" r=".9"/><circle cx="29" cy="31" r=".9"/><circle cx="36" cy="31" r=".9"/></g>',
onion:'<path d="M20 30q4-4 8 0M36 26q4-4 8 0" fill="none" stroke="#c0549a" stroke-width="1.4"/>',
chilli:'<path d="M22 28q6-4 11 1M36 27q5-3 9 2" fill="none" stroke="#2f8a2a" stroke-width="2" stroke-linecap="round"/><circle cx="31" cy="31" r="1" fill="#fff"/>',
jeera:'<g fill="#4a2b0e"><circle cx="22" cy="28" r=".9"/><circle cx="30" cy="31" r=".9"/><circle cx="40" cy="27" r=".9"/><circle cx="44" cy="31" r=".9"/><circle cx="35" cy="25" r=".9"/></g>'};
const tp=s=>(s||'').split('+').map(x=>TP[x]||'').join('');
const bowl=(g,c,t,rim='#e8dfcf')=>`<path d="M5 28h54c0 15-11 26-27 26S5 43 5 28z" fill="${rim=='#e8dfcf'?'url(#gBowl)':rim}"${sk('#7a6a52',1)}/><path d="M9 33q4 13 15 17" fill="none" stroke="#fff" stroke-width="2.2" stroke-linecap="round" opacity=".6"/><ellipse cx="32" cy="28" rx="27" ry="7.5" fill="${g}"${sk('#0003')}/><ellipse cx="32" cy="30" rx="22" ry="4.5" fill="#000" opacity=".12"/><path d="M14 26q8-3 16-2" fill="none" stroke="#fff" stroke-width="1.6" stroke-linecap="round" opacity=".4"/>`+chs(c)+tp(t);
const plate='<ellipse cx="32" cy="44" rx="29" ry="13" fill="url(#gBowl)"'+sk('#9c917b',1)+'/><ellipse cx="32" cy="43" rx="22" ry="9" fill="none"'+sk('#d8cfba',.8)+'/>';
const SPOT=[[22,26],[40,22],[30,38],[44,40],[18,40],[34,28],[46,30],[26,46]];
function flat(s,t,f,bt){
 const base=t?'#d09245':'#e8bc72',ln=t?'#6e3f10':'#a87a3a',cy=s=='p'||s=='n'?38:32;
 const sh=s=='p'?`<path d="M32 7L57 51Q59 56 53 56H11Q5 56 7 51Z"`:s=='n'?`<path d="M32 6C45 19 55 30 55 41a23 17 0 0 1-46 0C9 30 19 19 32 6z"`:s=='l'?`<circle cx="32" cy="32" r="24"`:`<circle cx="32" cy="32" r="24"`;
 let o=sh+` fill="${base}"${sk(ln,1.2)}/>`;
 o+=SPOT.slice(0,t?8:3).map(([x,y])=>`<ellipse cx="${x}" cy="${y+(cy-32)/2}" rx="${t?3.2:2.4}" ry="${t?2.2:1.6}" fill="${t?'#4a2608':'#8a5a22'}" opacity=".75"/>`).join('');
 const F={aloo:()=>chs('aaaaa',[[26,34],[34,38],[40,32],[30,44],[38,45]]),paneer:()=>chs('ppp',[[26,40],[37,36],[32,47]]),
 gobhi:()=>chs('fff',[[26,40],[37,36],[32,47]]),mixed:()=>chs('vgvgy',[[26,40],[37,36],[32,47],[42,44],[24,48]]),
 garlic:()=>'<g fill="#3a9a2e"><circle cx="26" cy="38" r="1.3"/><circle cx="36" cy="34" r="1.3"/><circle cx="40" cy="44" r="1.3"/><circle cx="28" cy="46" r="1.3"/></g><path d="M31 40q2-3 4 0M24 44q2-3 4 0" fill="#fff"'+sk('#d9d0b8',.6)+'/>',
 spiral:()=>`<path d="M32 32m-17 0a17 17 0 1 1 17 17a11 11 0 1 1-11-11a5 5 0 1 1 5 5" fill="none"${sk(ln,1.3)}/>`,
 layers:()=>`<path d="M20 28h24M16 36h32M12 44h40" fill="none"${sk(ln,1.3)}/>`,none:()=>''};
 o+=(F[f]||F.none)();
 if(bt)o+=`<rect x="26" y="${cy-8}" width="12" height="8" rx="1.5" fill="#ffe27a"${sk('#d1a92b',.7)} transform="rotate(-8 32 ${cy})"/><path d="M28 ${cy-6}h5" stroke="#fff6bd" stroke-width="1.2"/>`;
 o+=`<ellipse cx="${s=='n'?27:25}" cy="${cy-8}" rx="14" ry="8" fill="url(#gGloss)"/><path d="M14 ${cy+8}q18 14 36 0" fill="none" stroke="#000" stroke-width="1.4" opacity=".15" stroke-linecap="round"/>`;
 return o}
const blobs=(bits,col)=>plate+`<g fill="#dc9a2c"${sk('#8a5a14',1)}><circle cx="21" cy="42" r="10"/><circle cx="42" cy="41" r="11"/><circle cx="31" cy="28" r="11"/><circle cx="46" cy="30" r="8"/></g>`+bits.map((b,i)=>`<circle cx="${[19,40,30,45,24,36,47,33][i%8]}" cy="${[40,40,27,29,34,33,44,45][i%8]}" r="2.4" fill="${col[i%col.length]}"/>`).join('')+'<g fill="#fff" opacity=".4"><ellipse cx="17" cy="37" rx="3.5" ry="1.5"/><ellipse cx="38" cy="35" rx="3.5" ry="1.5"/><ellipse cx="27" cy="23" rx="3.5" ry="1.5"/></g>';
const skewer=(cols)=>{const a=cols.split(','),n=a.length;return `<path d="M5 59L59 5" stroke="#8d8d8d" stroke-width="2.2" stroke-linecap="round"/>`+a.map((c,i)=>{const t=(i+.9)/(n+.6),x=8+t*46,y=56-t*46;return `<rect x="${x-6}" y="${y-6}" width="12" height="12" rx="3.5" fill="${c}"${sk('#0006',.9)} transform="rotate(-45 ${x} ${y})"/>`}).join('')};
const leg=(c,ch)=>`<rect x="38" y="38" width="20" height="5" rx="2.5" fill="#f4ecd8"${sk('#a99a78')} transform="rotate(45 38 38)"/><circle cx="54" cy="54" r="3" fill="#f4ecd8"/><ellipse cx="26" cy="27" rx="19" ry="14" fill="${c}"${sk('#5a2a0a',1.2)} transform="rotate(45 26 27)"/>`+(ch?'<g fill="#3a1a08" opacity=".6"><circle cx="18" cy="24" r="2"/><circle cx="28" cy="20" r="1.6"/><circle cx="30" cy="32" r="2"/></g>':'<path d="M15 24q6-4 12-2M22 34q6-2 10-6" fill="none" stroke="#a9651a" stroke-width="1.3"/>');
const mound=(c,x,grain='#fff')=>plate+`<path d="M10 44Q12 18 32 18T54 44Q32 52 10 44z" fill="${c}"${sk('#b8a97c',1)}/><g stroke="${grain}" stroke-width="1.2" stroke-linecap="round" opacity=".85"><path d="M18 36l3-1M28 30l3 1M40 32l3-1M24 40l3 1M36 40l3-1M46 38l3 0M30 24l3 0"/></g>`+chs(x,[[20,38],[30,29],[41,35],[26,42],[37,41],[46,40],[33,34]]);
const dry=(c,x,s)=>plate+`<ellipse cx="32" cy="42" rx="20" ry="8" fill="${s}" opacity=".9"/>`+chs(x,[[20,40],[30,35],[42,40],[26,45],[37,45],[46,43],[33,41]])+'<g fill="#3a9a2e"><circle cx="26" cy="38" r="1.3"/><circle cx="38" cy="38" r="1.3"/><circle cx="33" cy="46" r="1.3"/></g>';
const sl=(x,y,r,c)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${c}"${sk('#2c6b1c',1)}/><circle cx="${x}" cy="${y}" r="${r*.62}" fill="none"${sk('#c9e6a4',.8)}/><circle cx="${x}" cy="${y}" r="${r*.2}" fill="#e7f3c8"/>`;
const SPEC={
"tawa aloo paratha":()=>flat('p',0,'aloo',0),"tandoori aloo paratha":()=>flat('p',1,'aloo',0),
"tawa mixed paratha":()=>flat('p',0,'mixed',0),"tandoori mixed paratha":()=>flat('p',1,'mixed',0),
"tawa paneer paratha":()=>flat('p',0,'paneer',0),"tandoori paneer paratha":()=>flat('p',1,'paneer',0),
"tawa gobhi paratha":()=>flat('p',0,'gobhi',0),"tandoori gobhi paratha":()=>flat('p',1,'gobhi',0),
"tawa lachha paratha":()=>flat('l',0,'spiral',0),"tandoori lachha paratha":()=>flat('l',1,'spiral',0),
"onion pakora":()=>blobs([1,2,3,4,5,6],['#b6478a','#d878b0']),"mixed veg pakora":()=>blobs([1,2,3,4,5,6],['#e9791f','#5fa83a','#f4efe0']),
"paneer pakora":()=>blobs([1,2,3,4,5],['#f8efcc']),"chicken pakoda":()=>blobs([1,2,3,4,5,6],['#8a4a1a','#5a2a0a']),
"plain omelette":()=>plate+`<path d="M8 42Q10 20 32 20T56 42Q32 52 8 42z" fill="#f7d95a"${sk('#c9a21e',1)}/><path d="M32 21v28" stroke="#e0b92e" stroke-width="1.2"/>`,
"masala omelette":()=>plate+`<path d="M8 42Q10 20 32 20T56 42Q32 52 8 42z" fill="#f2cf48"${sk('#c9a21e',1)}/><path d="M32 21v28" stroke="#e0b92e" stroke-width="1.2"/><g><circle cx="20" cy="36" r="1.8" fill="#d63a1e"/><circle cx="40" cy="34" r="1.8" fill="#d63a1e"/><circle cx="28" cy="42" r="1.5" fill="#3a9a2e"/><circle cx="46" cy="42" r="1.5" fill="#3a9a2e"/><path d="M22 28q3-3 6 0M38 40q3-3 6 0" fill="none" stroke="#b6478a" stroke-width="1.4"/></g>`,
"tandoori malai chaap":()=>skewer('#f7efd8,#fffaf0,#f7efd8'),"tandoori chaap":()=>skewer('#d3552a,#e08a4a,#d3552a'),
"tandoori paneer tikka":()=>skewer('#f1c27a,#3f9a3a,#f1c27a,#b6478a'),"tandoori chicken tikka":()=>skewer('#c9501f,#3f9a3a,#c9501f,#b6478a'),
"tandoori chicken":()=>leg('#cf4a1c',1),"chicken fry":()=>leg('#d9962a',0),
"heritage special chicken masala":()=>bowl('#a8321a','cccc','cori+cream'),"kadhai chicken":()=>bowl('#b8381c','ccbb','cori','#b8651f'),
"butter chicken":()=>bowl('#e0602c','ccc','cream+butter'),"chicken curry":()=>bowl('#b9651f','cc','cori'),
"chicken korma":()=>bowl('#ecc27a','ccc','cream'),"chicken tikka masala":()=>bowl('#d4561e','ttt','cream+cori'),
"chicken lababdar":()=>bowl('#c9481f','ccoo','cream+ginger'),"kolhapuri chicken masala":()=>bowl('#8e1f12','ccc','chilli'),
"chaap masala":()=>bowl('#b2491f','kkk','cori'),"paneer bhurji":()=>bowl('#e3a73e','pfpf','cori'),
"matar paneer":()=>bowl('#c4682a','pgpgg','cori'),"kadhai paneer":()=>bowl('#b8381c','pbpb','cori','#b8651f'),
"shahi paneer":()=>bowl('#efd49a','ppp','cream'),"paneer butter masala":()=>bowl('#e0602c','ppp','cream+butter'),
"paneer do pyaza":()=>bowl('#b5502a','popo','onion'),"paneer lababdar":()=>bowl('#c9481f','pp','cream+ginger'),
"paneer tikka masala":()=>bowl('#d4561e','pbpo','cori'),"matar mushroom":()=>bowl('#a9642f','mgmg','cori'),
"mushroom masala":()=>bowl('#7a4528','mmmm','cori'),"mix veg":()=>bowl('#cc6a2a','vgvgv','cori'),
"jeera aloo":()=>bowl('#e8c25a','aaaa','jeera'),"dal fry":()=>bowl('#d9a13a','','tadka'),"dal tadka":()=>bowl('#e6b84a','','tadka+cori'),
"dal makhani":()=>bowl('#5a2a1a','rr','cream+butter'),"rajma":()=>bowl('#8a2a1c','rrrr','cori'),"chole":()=>bowl('#b97a35','hhhhh','onion+cori'),
"aloo gobhi masala dry":()=>dry(0,'afaf','#e6b640'),"aloo gobhi masala gravy":()=>bowl('#cc6a2a','afaf','cori'),
"plain tawa roti":()=>flat('r',0,'none',0),"plain tandoori roti":()=>flat('r',1,'none',0),
"butter tawa roti":()=>flat('r',0,'none',1),"butter tandoori roti":()=>flat('r',1,'none',1),
"tawa lachha parantha":()=>flat('p',0,'layers',0),"tandoori lachha parantha":()=>flat('p',1,'layers',0),
"plain naan":()=>flat('n',1,'none',0),"butter naan":()=>flat('n',1,'none',1),"garlic naan":()=>flat('n',1,'garlic',0),
"aloo naan":()=>flat('n',1,'aloo',0),"paneer naan":()=>flat('n',1,'paneer',0),
"jeera rice":()=>mound('#f8f2e2','','#4a2b0e'),"veg pulao":()=>mound('#f3e3b0','vgvg'),"veg peas pulao":()=>mound('#f1e5b8','gggggg'),
"paneer pulao":()=>mound('#f3e3b0','ppp'),"plain rice":()=>mound('#fbf7ee',''),
"veg biryani":()=>biry('vgvg'),"egg biryani":()=>biry('eee'),"chicken biryani":()=>biry('ccc'),
"chilli paneer dry":()=>dry(0,'pbpb','#8a2410'),"chilli paneer gravy":()=>bowl('#7b1d10','pbpo','cori'),
"chilli chicken dry":()=>dry(0,'cbcb','#7a1d10'),"chilli chicken gravy":()=>bowl('#7b1d10','cbcb','cori'),
"veg fried rice":()=>mound('#e2c68c','vgvg','#fff'),"paneer fried rice":()=>mound('#e2c68c','ppp'),"mushroom fried rice":()=>mound('#e2c68c','mmm'),
"egg fried rice":()=>mound('#e2c68c','yyyy'),"chicken fried rice":()=>mound('#e2c68c','cccc'),
"veg momos":()=>plate+[[20,40],[34,34],[44,44]].map(([x,y])=>`<path d="M${x-9} ${y+3}Q${x-9} ${y-9} ${x} ${y-9}T${x+9} ${y+3}z" fill="#fbf6ea"${sk('#b9ad90',1)}/><path d="M${x-5} ${y-7}l1 6M${x} ${y-8}v7M${x+5} ${y-7}l-1 6" stroke="#cfc3a6" stroke-width=".9"/>`).join('')+'<circle cx="50" cy="38" r="3" fill="#d02a14"/>',
"boondi raita":()=>raita('<g fill="#e8a52a"><circle cx="22" cy="28" r="1.5"/><circle cx="28" cy="31" r="1.5"/><circle cx="34" cy="27" r="1.5"/><circle cx="40" cy="30" r="1.5"/><circle cx="45" cy="27" r="1.5"/><circle cx="31" cy="25" r="1.5"/></g>'),
"mixed veg raita":()=>raita(chs('vgvbv',[[21,28],[28,31],[35,27],[42,30],[46,27]])+'<circle cx="32" cy="25" r="2" fill="#d63a1e"/>'),
"jeera raita":()=>raita(TP.jeera+'<path d="M26 28q6 3 12 0" stroke="#c0281a" stroke-width="2" fill="none"/>'),
"green salad":()=>plate+'<path d="M12 42Q10 28 22 28q6-6 12 0 12-2 14 12-18 8-36 2z" fill="#5fb23a"'+sk('#2f7a1c',1)+'/>'+sl(24,38,6,'#9fd37a')+sl(38,36,6,'#9fd37a')+'<path d="M40 44l8-4 2 6z" fill="#e0301c"/>',
"onion salad":()=>plate+'<g fill="none" stroke="#b6478a" stroke-width="2"><circle cx="24" cy="40" r="8"/><circle cx="24" cy="40" r="4.5"/><circle cx="40" cy="38" r="8"/><circle cx="40" cy="38" r="4.5"/></g><path d="M14 52q6-6 12 0z" fill="#f2d84a"/><path d="M44 50l10-4" stroke="#2f8a2a" stroke-width="2.4" stroke-linecap="round"/>',
"cucumber salad":()=>plate+sl(22,42,8,'#4e9a30')+sl(34,38,8,'#4e9a30')+sl(44,44,8,'#4e9a30'),
"cold beverage":()=>`<path d="M16 16l4 40h24l4-40z" fill="#3a1608"${sk('#9fb4c4',1.6)}/><path d="M17 22h30l-.6 8H17.6z" fill="#fff" opacity=".18"/><g fill="#fff" opacity=".8"><circle cx="26" cy="38" r="1.6"/><circle cx="36" cy="30" r="1.3"/><circle cx="32" cy="44" r="1.8"/></g><rect x="24" y="22" width="9" height="9" rx="1.5" fill="#cfe8f5" opacity=".7"/><path d="M16 16l4 40h24l4-40z" fill="url(#gGlass)"/><path d="M36 22L44 4" stroke="#d52a2a" stroke-width="3" stroke-linecap="round"/>`};
function biry(x){return `<path d="M6 30h52c0 16-10 26-26 26S6 46 6 30z" fill="#b8651f"${sk('#6e3a10',1)}/><path d="M4 30h-3M60 30h3" stroke="#6e3a10" stroke-width="3" stroke-linecap="round"/><ellipse cx="32" cy="30" rx="26" ry="8" fill="#f2c24a"${sk('#7a4a10',1)}/><g fill="#fff" opacity=".8"><ellipse cx="20" cy="30" rx="4" ry="1.5"/><ellipse cx="42" cy="31" rx="4" ry="1.5"/></g><g fill="#6b3a10"><circle cx="26" cy="27" r="1.2"/><circle cx="38" cy="28" r="1.2"/><circle cx="32" cy="33" r="1.2"/></g>`+chs(x,[[22,28],[32,30],[42,28],[28,32],[37,26]])+'<path d="M30 25q-3-4 1-6" fill="none" stroke="#fff" opacity=".6"/>'}
function raita(t){return `<path d="M5 28h54c0 15-11 26-27 26S5 43 5 28z" fill="#e8dfcf"${sk('#7a6a52',1)}/><ellipse cx="32" cy="28" rx="27" ry="7.5" fill="#fffaf0"${sk('#d8cfba',1)}/>`+t}
const HOT=/curry|masala|korma|lababdar|butter chicken|paneer|dal |rajma|chole|mix veg|jeera aloo|aloo gobhi|biryani|pulao|fried rice|chilli|chaap masala|bhurji|mushroom|tandoori chicken$|chicken fry|pakora|pakoda|momos|rice$|omelette|paratha|parantha/;
const STEAM='<g fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round"><path class="st s1" d="M22 18q-4-4 0-8t0-6"/><path class="st s2" d="M32 17q-4-4 0-8t0-6"/><path class="st s3" d="M42 18q-4-4 0-8t0-6"/></g>';
function DA(k,n){const q=n.toLowerCase(),f=SPEC[q];return f?`<svg viewBox="0 0 64 64" aria-hidden="true"><ellipse cx="32" cy="58" rx="23" ry="3" fill="#000" opacity=".3"/>${f()}${HOT.test(q)&&!/raita|salad/.test(q)?STEAM:''}</svg>`:'<svg class="ico" aria-hidden="true"><use href="#'+di(k,n)+'"/></svg>'}

return DA;
})();
const isNV=(k,n)=>k===2||/chicken|egg|omelette/i.test(n);
const vm=nv=>'<span class="vm '+(nv?'n':'v')+'" role="img" aria-label="'+(nv?'Non-vegetarian':'Vegetarian')+'"></span>';
