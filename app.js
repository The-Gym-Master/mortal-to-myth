{
const $=s=>document.querySelector(s);
const esc=v=>String(v).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const APP='Mortal to Myth';
/* refuse to run inside another site's frame */
if(window.top!==window.self){document.documentElement.innerHTML='';throw new Error('framed')}

const put=(k,v)=>{try{localStorage.setItem(k,typeof v==='string'?v:JSON.stringify(v));return true}catch(e){const m=document.querySelector('#sv');if(m)m.textContent='This browser is not letting the app save. Turn off private browsing, or free up space.';return false}};
const pad=n=>String(n).padStart(2,'0');
const ds=d=>d.getFullYear()+'-'+pad(d.getMonth()+1)+'-'+pad(d.getDate());
const parse=s=>{const[a,b,c]=s.split('-').map(Number);return new Date(a,b-1,c)};
const DAY={test:v=>typeof v==='string'&&/^\d{4}-\d\d-\d\d$/.test(v)&&ds(parse(v))===v},known=t=>typeof t==='string'&&Object.hasOwn(W,t);
const isO=v=>!!v&&typeof v==='object'&&!Array.isArray(v);
const addD=(s,n)=>{const d=parse(s);d.setDate(d.getDate()+n);return ds(d)};
const monday=s=>{const d=parse(s);d.setDate(d.getDate()-((d.getDay()+6)%7));return ds(d)};
const nice=s=>parse(s).toLocaleDateString(undefined,{weekday:'long',month:'short',day:'numeric'});
const check='<svg viewBox="0 0 24 24"><path d="M4 12.5l5 5L20 6.5" fill="none" stroke-width="3"/></svg>';

const W={
PA:{n:'Push',f:'Chest and shoulders',ex:[
['Incline dumbbell press','3 × 6–10 · your weight','Add 5 lb once all 3 sets hit 10. Elbows about 45°, chin level, no looking up at the mirror.'],
['Seated flat chest press machine','3 × 6–10 · your weight',''],
['Shoulder press machine','3 × 8–10 · your weight',''],
['Pec deck','3 × 10 · your weight, last set to failure','Stop when your hands line up with your chest, no deep stretch behind you.'],
['Dumbbell lateral raise','3 × 12–30',''],
['Cable lateral raise','2 × 15–20','One arm at a time, lead with the elbow. Side delts are what make shoulders look broad.','add'],
['Cable crunch (optional)','3 × 20 · your weight','Curl your spine; don\'t pull with your arms or neck.'],
['Hanging leg raise (optional)','3 × 15 · your weight',''],
['Incline treadmill walk (optional)','15–20 min','Pick a speed and incline where you can still talk.']]},
PB:{n:'Pull',f:'Back and rear delts',ex:[
['Pull-up','3 × up to 10','Bodyweight, so leave the weight box empty. Full hang to chin over the bar, stop 1 rep before your form breaks. When all sets hit 10, add weight with a belt. Can\'t do 3 yet? Use the assisted machine until you can.'],
['Lat pulldown','3 × 8–10 · your weight','Pull to your upper chest, never behind the neck.'],
['Seated cable row','3 × 10 · your weight','Neutral spine, squeeze the shoulder blades.'],
['Close-grip lat pulldown','3 × 10 · your weight to failure',''],
['Lat pullover','3 × 10 · your weight',''],
['Rear delt fly (solo delt)','3 × 12 · your weight',''],
['Face pull, rope','2 × 15','Pull toward your forehead, elbows high. Rear delts and mid traps.','add'],
['Ab wheel rollout (optional)','3 × 10',''],
['Bike or treadmill','25–30 min · easy pace','']]},
LA:{n:'Legs A',f:'Legs and lower back',ex:[
['Leg press','3 × 10 · your weight','Lower only as far as your lower back stays on the pad. Add weight once every set hits 10.'],
['Romanian deadlift','3 × 8','Flat back, push the hips back.'],
['Hip thrust','3 × 8 · your weight','Chin tucked, ribs down.'],
['Hamstring curl','3 × 10 · your weight',''],
['Leg extension','3 × 10 · your weight',''],
['Hip adduction machine','2 × 15 · your weight','Squeeze your knees together. Inner thighs.','add'],
['Hip abduction machine','2 × 15 · your weight','Push your knees apart. Side glutes. Often the same machine as the last one, just switch the pads.','add'],
['Standing calf raise','3 × 12 · your weight','After the last set, do 20 toe raises with your back against a wall for your shins.']]},
UP:{n:'Upper',f:'Shoulders and back',ex:[
['Face pull, rope (warm-up)','2 × 15','Light. Warms up the shoulder.','add'],
['Pull-up','3 × up to 10','Bodyweight, so leave the weight box empty. Full hang to chin over the bar, stop 1 rep before your form breaks. When all sets hit 10, add weight with a belt. Can\'t do 3 yet? Use the assisted machine until you can.'],
['Shoulder press machine','3 × 8 · your weight',''],
['Chest-supported row','3 × 10','Chest stays on the pad, so the lower back rests.'],
['Incline dumbbell press','2 × 10 · your weight','Lighter than Push day.'],
['Dumbbell lateral raise','3 × 12–30',''],
['Rear delt cable pull','3 × 10 · your weight',''],
['Hanging knee raise (optional)','3 × 15',''],
['HIIT (optional)','10 rounds: 30 s sprint, 90 s walk','Bike sprints are easier on the back than treadmill sprints.']]},
LB:{n:'Legs B',f:'Legs, slightly heavier, and lower back',ex:[
['Leg press','3 × 10 · slightly heavier than Legs A',''],
['Romanian deadlift','3 × 8',''],
['Bulgarian split squat or walking lunge','3 × 12 per leg','Upright torso.'],
['Hamstring curl','3 × 10',''],
['Leg extension','3 × 10',''],
['Hip adduction machine','2 × 15 · your weight','Squeeze your knees together. Inner thighs.','add'],
['Hip abduction machine','2 × 15 · your weight','Push your knees apart. Side glutes. Often the same machine as the last one, just switch the pads.','add'],
['Calf raise','3 × 12','After the last set, do 20 toe raises with your back against a wall for your shins.']]},
AR:{n:'Arms',f:'Biceps, triceps, forearms, traps and abs',ex:[
['Dumbbell curl','3 × 10 · your weight',''],
['Triceps pushdown, V-bar','3 × 10 · your weight',''],
['Hammer curl','3 × 10 · your weight',''],
['Overhead triceps extension, rope','3 × 12 · your weight','Elbows forward.'],
['D-handle single-arm pushdown','3 × 10 · your weight',''],
['Dumbbell shrug','2 × 12 · your weight','Straight up, hold 1 second, no rolling. Upper traps.','add'],
['Wrist curl','2 × 15 · your weight','Forearms on your thighs, curl only at the wrist.','add'],
['Cable crunch','3 × 20 · your weight','Curl your spine; don\'t pull with your arms or neck.'],
['Hanging leg raise','3 × 15',''],
['Russian twists','3 × 20 (10 per side)','']]},
REC:{n:'Recovery',f:'Rest or active recovery',ex:[
['Light walk or swim','20–40 min','Swimming is great for a stiff neck and back. Breathe to both sides on freestyle.'],
['Full prehab routine','10 min','It is in the Plan tab, under Recovery.'],
['Eat','—','Hit your protein. Growth happens today.']]}
};
const PLAN=['PA','PB','LA','AR','REC','UP','REC'];
const DN=['Mon','Tue','Wed','Thu','Fri','Sat','Sun'];
const PRE=[
['Chin tucks','2 × 10, hold 3 s','Glide your head straight back, making a double chin. Eases neck stiffness.'],
['Wall slides','2 × 10','Back and arms against the wall, slide up slowly.'],
['Doorway chest stretch','2 × 30 s','Opens tight pecs that pull shoulders forward.'],
['Open books (thoracic rotation)','8 per side','Lying on your side, knees bent, rotate the top arm open.'],
['Cat–cow','10 slow reps','Loosens the back.'],
['Bird dog','2 × 8 per side','Hips level, move slowly.'],
['Gentle upper-trap stretch','30 s per side','Ear toward shoulder, no pulling hard.']];

const Q={
train:{n:'Complete today\'s workout',x:100,s:'STR'},
cardio:{n:'Light walk or swim, 20–40 min',d:'Active recovery',x:60,s:'AGI'},
prehab:{n:'Prehab routine, 10 min',d:'Chin tucks, wall slides, open books and more',x:40,s:'PER'},
steps:{n:'8,000 steps',d:'',x:30,s:'AGI'},
protein:{n:'Hit your protein target',d:'',x:30,s:'INT'},
cal:{n:'Calories within 150 of target',d:'',x:20,s:'INT'},
m1:{n:'Breakfast',x:10,s:'INT'},m2:{n:'Lunch',x:10,s:'INT'},m3:{n:'Pre-workout',x:10,s:'INT'},m4:{n:'Post-workout',x:10,s:'INT'},m5:{n:'Dinner',x:10,s:'INT'},
water:{n:'Hit your water target',d:'',x:10,s:'VIT'},
sleep:{n:'7.5 h+ sleep last night',d:'',x:30,s:'VIT'},
pen:{n:'Comeback quest: 20-min incline walk + extra prehab round',d:'Clear it today or lose 100 XP',x:50,s:'AGI'}};
const B={
photo:{n:'Sunday weigh-in + progress photo',d:'Front, side, back, same light',x:100,s:'PER'},
pr:{n:'Set a PR on any lift',d:'One more rep or 5 lb more than last time',x:75,s:'STR'},
steps12:{n:'12,000 steps on any day',d:'',x:50,s:'AGI'}};
const STATS=[['STR','Power'],['AGI','Speed'],['VIT','Rest'],['PER','Focus'],['INT','Fuel']];
const SN=Object.fromEntries(STATS);
const TITLES=['Mortal','Athlete','Warrior','Champion','Hero','Demigod','Immortal'];
const RANKS=[
{r:'E',x:0,t:'Start here. Clear your first daily quest.'},
{r:'D',x:2000,t:'Finish every workout in two cycles in a row.'},
{r:'C',x:8000,t:'5 strict pull-ups, and 10% more weight than your first cycle on a press, a row or pulldown, and the leg press.'},
{r:'B',x:20000,t:'10 strict pull-ups, and 25% more weight than your first cycle on the same three lifts.'},
{r:'A',x:40000,t:'15 strict pull-ups, and 40% more weight than your first cycle on the same three lifts.'},
{r:'S',x:70000,t:'A full year of training. Look back at the day you started.'}];
const RN={E:'I',D:'II',C:'III',B:'IV',A:'V',S:'VI'};
const trial=r=>P&&P.tr&&P.tr[r.r]||r.t;


const MN={chest:'Chest',fdelt:'Front delts',sdelt:'Side delts',rdelt:'Rear delts',traps:'Traps',biceps:'Biceps',triceps:'Triceps',fore:'Forearms',abs:'Abs',obl:'Obliques',lats:'Lats',mid:'Mid back',low:'Lower back',glutes:'Glutes',gmed:'Side glutes',adds:'Inner thighs',quads:'Quads',hams:'Hamstrings',calves:'Calves'};
const MAP=[
[/rear delt|reverse pec|solo delt/,['rdelt'],['traps','mid']],
[/face pull/,['rdelt'],['traps','mid','sdelt']],
[/y-raise/,['sdelt'],['traps','rdelt']],
[/lateral raise/,['sdelt'],['fdelt','traps']],
[/shoulder press|dumbbell press, palms|overhead press|military/,['fdelt','sdelt'],['triceps','traps']],
[/pec deck|fly/,['chest'],['fdelt']],
[/incline.*press|chest press|bench|smith.*press|push-?up/,['chest'],['fdelt','triceps']],
[/dip/,['chest','triceps'],['fdelt']],
[/pushdown|tricep|skull/,['triceps'],['fore']],
[/wrist curl|reverse curl|forearm/,['fore'],[]],
[/hammer/,['biceps','fore'],[]],
[/leg curl|hamstring curl|ham curl/,['hams'],['calves']],
[/curl/,['biceps'],['fore']],
[/pullover/,['lats'],['chest','triceps']],
[/pulldown|pull-?up|chin-?up/,['lats'],['biceps','mid','rdelt']],
[/row/,['mid','lats'],['biceps','rdelt']],
[/shrug/,['traps'],['fore']],
[/romanian|rdl|deadlift|good morning/,['hams','glutes','low'],['fore']],
[/back extension|hyperextension/,['low'],['glutes','hams']],
[/hip thrust|glute/,['glutes'],['hams']],
[/abduct/,['gmed'],['glutes']],
[/adduct/,['adds'],[]],
[/split squat|lunge|bulgarian/,['quads','glutes'],['hams']],
[/leg press|squat|hack/,['quads'],['glutes','hams']],
[/leg extension/,['quads'],[]],
[/calf/,['calves'],[]],
[/russian|pallof|side plank|oblique/,['obl'],['abs']],
[/crunch|leg raise|knee raise|ab wheel|rollout|plank|dead bug|sit-?up/,['abs'],['obl']],
[/treadmill|bike|walk|hiit|swim|cardio|run/,['quads','calves'],['glutes','hams']],
[/prehab|chin tuck|wall slide|stretch|open book|cat|bird dog/,['traps'],['mid','rdelt']]];
/* every muscle, the one day it belongs to, and what trains it there */
const HOME=[['Push',['PA'],['chest','fdelt','sdelt']],['Pull',['PB'],['lats','mid','rdelt']],['Legs',['LA','LB'],['quads','hams','glutes','gmed','adds','calves','low']],['Arms',['AR'],['biceps','triceps','fore','traps','abs','obl']]];
const trains=(d,m)=>W[d].ex.filter(e=>!/optional|bike/i.test(e[0])&&(musclesFor(e[0])||{p:[]}).p.includes(m));
function musclesFor(n){const s=n.toLowerCase();for(const[r,p,q]of MAP)if(r.test(s))return{p,s:q};return null}
const VOL=(()=>{const g={lats:'Back',mid:'Back',traps:'Traps',low:'Lower back',glutes:'Glutes',fdelt:'Front delts',fore:'Forearms',obl:'Obliques',gmed:'Side glutes',adds:'Inner thighs',quads:'Quads',hams:'Hamstrings',chest:'Chest',sdelt:'Side delts',rdelt:'Rear delts',biceps:'Biceps',triceps:'Triceps',calves:'Calves',abs:'Abs'},v={};
 for(const k of['PA','PB','LA','AR'])for(const e of W[k].ex){if(/optional|bike/i.test(e[0]))continue;const m=musclesFor(e[0]);if(!m)continue;for(const x of new Set(m.p.map(p=>g[p]).filter(Boolean)))v[x]=(v[x]||0)+(+e[1][0]||0)}
 return Object.entries(v).sort((a,b)=>b[1]-a[1])})();
const SH={
front:[['adds','e',-3.5,130,2.6,14],['adds','e',3.5,130,2.6,14],['chest','e',-10,50,10,7],['chest','e',10,50,10,7],['fdelt','e',-21,43,5,6],['fdelt','e',21,43,5,6],['sdelt','e',-28,47,4,7],['sdelt','e',28,47,4,7],['biceps','e',-30,64,4.5,10],['biceps','e',30,64,4.5,10],['fore','e',-34,93,3.5,12],['fore','e',34,93,3.5,12],['abs','r',-7,61,14,37],['obl','e',-14,80,4,12],['obl','e',14,80,4,12],['quads','e',-10,137,7.5,22],['quads','e',10,137,7.5,22],['calves','e',-10,182,4,12],['calves','e',10,182,4,12]],
back:[['gmed','e',-17,106,4,6],['gmed','e',17,106,4,6],['traps','e',0,42,14,7],['sdelt','e',-28,47,4,7],['sdelt','e',28,47,4,7],['rdelt','e',-22,45,5,6],['rdelt','e',22,45,5,6],['mid','e',0,57,7,9],['lats','e',-15,70,7.5,16],['lats','e',15,70,7.5,16],['low','e',0,93,7,8],['triceps','e',-30,64,4.5,10],['triceps','e',30,64,4.5,10],['fore','e',-34,93,3.5,12],['fore','e',34,93,3.5,12],['glutes','e',-9,116,9,9],['glutes','e',9,116,9,9],['hams','e',-10,146,7,18],['hams','e',10,146,7,18],['calves','e',-10,182,5,13],['calves','e',10,182,5,13]]};
function fig(cx,side,m){
 const hair=hairDots(cx);
 const body=`<g class="bd"><circle cx="${cx}" cy="20" r="10.5"/>${hair}<rect x="${cx-5}" y="28" width="10" height="9"/><path d="M${cx-27} 38 Q${cx} 33 ${cx+27} 38 L${cx+24} 66 L${cx+16} 102 L${cx+19} 116 L${cx-19} 116 L${cx-16} 102 L${cx-24} 66 Z"/><path class="lm" d="M${cx-27} 42 L${cx-32} 78 L${cx-36} 110 M${cx+27} 42 L${cx+32} 78 L${cx+36} 110"/><path class="lg" d="M${cx-10} 112 L${cx-11} 160 L${cx-10} 204 M${cx+10} 112 L${cx+11} 160 L${cx+10} 204"/></g>`;
 const mus=SH[side].map(([k,t,x,y,a,b])=>{const c=m&&m.p.includes(k)?'p':m&&m.s.includes(k)?'s':'o';return t==='e'?`<ellipse class="${c}" cx="${cx+x}" cy="${y}" rx="${a}" ry="${b}"/>`:`<rect class="${c}" x="${cx+x}" y="${y}" width="${a}" height="${b}" rx="4"/>`}).join('');
 return body+mus+`<text x="${cx}" y="218" text-anchor="middle">${side==='front'?'Front':'Back'}</text>`;
}
function bodyMap(n){const m=musclesFor(n);if(!m)return'';return`<div class="bm"><svg viewBox="0 0 200 222" role="img" aria-label="Main muscle: ${m.p.map(k=>MN[k]).join(', ')}">${fig(50,'front',m)}${fig(150,'back',m)}</svg><div class="bl"><span class="kp">Main: ${m.p.map(k=>MN[k]).join(', ')}</span>${m.s.length?`<span class="ks">Also hits: ${m.s.map(k=>MN[k]).join(', ')}</span>`:''}</div></div>`}
const today=ds(new Date());
let S={start:today,split:5,days:{},weeks:{},trials:[],u:0};
let view=today;
try{const l=JSON.parse(localStorage.getItem('il1')||'null');if(l&&l.days)S=Object.assign(S,l)}catch(e){}
/* an earlier version let quiz buttons add stray entries to the day's quests */
for(const d in S.days){const x=S.days[d];if(x&&Array.isArray(x.q))x.q=x.q.filter(i=>Object.hasOwn(Q,i))}

const CYC=['PA','PB','LEG','AR','REC'];let CY=null;
function cyc(){if(CY)return CY;CY={};let pos=0,n=0;const end=addD(today,40);
 for(let d=S.start;d<=end;d=addD(d,1)){let t=CYC[pos];if(t==='LEG')t=n%2?'LB':'LA';const st=S.days[d]&&S.days[d].t;const tt=st&&W[st]&&st!=='UP'?st:t;CY[d]={t:tt,n};
  const adv=d<today?(tt==='REC'||(S.days[d]&&S.days[d].q||[]).includes('train')||(typeof LOGS!=='undefined'&&LOGS[d]&&LOGS[d].done)):true;
  if(adv){pos++;if(pos>=CYC.length){pos=0;n++}}}
 return CY}
const typeOf=d=>{const c=cyc()[d];return c?c.t:'REC'};
const isTrain=t=>t!=='REC';
const questsFor=t=>[isTrain(t)?'train':t==='REC'?'cardio':null,'prehab','steps','protein','water','sleep'].filter(Boolean);
const MEALS=[['m1','Breakfast'],['m2','Lunch'],['m3','Pre-workout'],['m4','Post-workout'],['m5','Dinner']].map(([id,n])=>({id,n}));
const done=d=>S.days[d]?.q||[];
const missedCore=d=>{const q=done(d),t=typeOf(d);return !q.includes('prehab')||(isTrain(t)&&!q.includes('train'))};
const penalty=d=>d>S.start&&addD(d,-1)>=S.start&&d<=today&&missedCore(addD(d,-1));

function calc(){
 let xp=0;const st={STR:10,AGI:10,VIT:10,PER:10,INT:10};
 for(const d in S.days)for(const id of done(d)){const q=Q[id];if(q){xp+=q.x;st[q.s]++}}
 for(const w in S.weeks)for(const id of S.weeks[w]){const q=B[id];if(q){xp+=q.x;st[q.s]+=2}}
 for(let d=addD(S.start,1);d<today;d=addD(d,1))if(penalty(d)&&!done(d).includes('pen'))xp-=100;
 xp=Math.max(0,xp);
 let ri=0;for(let i=1;i<RANKS.length;i++){if(xp>=RANKS[i].x&&S.trials.includes(RANKS[i].r))ri=i;else break}
 const lv=Math.floor(Math.sqrt(xp/40))+1;
 return{xp,st,ri,lv};
}

function render(){CY=null;
 const c=calc();
 $('#lv').textContent=c.lv;
 $('#embL').textContent=RN[RANKS[c.ri].r];
 $('#embL').setAttribute('fill',RANKS[c.ri].r==='S'?'#ff3b4e':'#fff');
 $('#rkName').textContent='Rank '+RN[RANKS[c.ri].r];
 $('#ttl').textContent='Title: '+TITLES[Math.min(c.ri+(c.lv>=25?1:0),TITLES.length-1)];
 const lo=40*(c.lv-1)**2,hi=40*c.lv**2;
 $('#xpb').style.width=((c.xp-lo)/(hi-lo)*100).toFixed(1)+'%';
 $('#xpt').textContent=c.xp.toLocaleString()+' XP';
 $('#xpn').textContent='level '+(c.lv+1)+' at '+hi.toLocaleString();
 $('#stats').innerHTML=STATS.map(([k,n])=>`<div class="st" title="${n}"><b>${c.st[k]}</b><span>${n}</span></div>`).join('');
 const nx=RANKS[c.ri+1];
 if(nx){
  const ready=c.xp>=nx.x;
  $('#next').innerHTML=`<h3>Next: Rank ${RN[nx.r]}</h3><p class="mut">${ready?'XP requirement met. Clear the trial:':`Reach ${nx.x.toLocaleString()} XP (${(nx.x-c.xp).toLocaleString()} to go), then clear the trial:`}</p><p>${esc(trial(nx))}</p><button class="btn" id="trial" type="button" ${ready?'':'disabled'}>I passed the Rank ${RN[nx.r]} trial</button>`;
  $('#trial').onclick=()=>{S.trials.push(nx.r);save()};
 }else $('#next').innerHTML='<p>Rank VI. There is nothing above you.</p>';

 const t=typeOf(view),dq=done(view);
 $('#dayL').innerHTML=`<b>${view===today?'Today':esc(nice(view))}</b> · ${esc(W[t].n)}${isTrain(t)?' day':''}: ${esc(W[t].f)}`;
 $('#nxt').disabled=view>=today;
 const pen=penalty(view);
 $('#penA').innerHTML=pen?'<div class="alert">You missed a core quest yesterday. A comeback quest is open.</div>':'';
 const ids=(pen?['pen']:[]).concat(questsFor(t));
 $('#ql').innerHTML=ids.map(id=>{const q=Q[id];const d=id==='train'?W[t].n+': '+W[t].f:q.d;
  return `<li class="q ${dq.includes(id)?'done':''} ${id==='pen'?'pen':''}"><button class="ck" type="button" data-q="${id}" aria-pressed="${dq.includes(id)}" aria-label="${esc(q.n)}">${check}</button><div><div class="qn">${esc(q.n)}</div>${d?`<div class="qd">${esc(d)}</div>`:''}${id==='train'?'<a class="lnk" href="#workout">Open the workout log</a>':''}</div><div class="qx">+${q.x}<small>${SN[q.s]}</small></div></li>`}).join('');
 $('#ql').insertAdjacentHTML('beforeend',`<li class="q mq"><div class="mtl"><div class="qn">Meals eaten</div><div class="qd">+10 XP each · Fuel</div><a class="lnk" href="#meals">What to eat today</a></div><div class="chips">${MEALS.map(m=>`<button class="chip ${dq.includes(m.id)?'on':''}" type="button" data-q="${m.id}" aria-pressed="${dq.includes(m.id)}">${m.n}</button>`).join('')}</div></li>`);
 const wk=monday(view),wb=S.weeks[wk]||[];
 $('#wkL').textContent='week of '+parse(wk).toLocaleDateString(undefined,{month:'short',day:'numeric'});
 $('#bl').innerHTML=Object.entries(B).map(([id,q])=>`<li class="q ${wb.includes(id)?'done':''}"><button class="ck" type="button" data-b="${id}" aria-pressed="${wb.includes(id)}" aria-label="${esc(q.n)}">${check}</button><div><div class="qn">${esc(q.n)}</div>${q.d?`<div class="qd">${esc(q.d)}</div>`:''}</div><div class="qx">+${q.x}<small>${SN[q.s]} +2</small></div></li>`).join('');

 const plan=['PA','PB','LA','LB','AR','REC'],DN=['Day 1','Day 2','Day 3','Day 3 alt','Day 4','Day 5'];
 $('#upn').textContent='Coming up: '+[0,1,2,3,4].map(i=>{const d=addD(today,i);return (i?parse(d).toLocaleDateString(undefined,{weekday:'short'}):'Today')+' '+W[typeOf(d)].n}).join(' · ');
 if(FO.p===undefined){FO.p=1;FO['p-'+typeOf(today)]=1}
 $('#wo').innerHTML=plan.map((k,n)=>{const w=W[k];return fold('p-'+k,`<span>${DN[n]}: ${w.n}<small>${w.f}</small></span>`,`<div class="wo">${w.ex.map((e,i)=>`<div class="ex ${e[3]||''}"><span class="n">${i+1}</span><span class="nm">${esc(e[0])}${e[3]?`<em class="tag">${e[3]==='add'?'Added':'Swap or caution'}</em>`:''}</span><span class="s">${esc(e[1])}</span>${e[2]?`<span class="t">${e[2]}</span>`:''}<span class="t">${bodyMap(e[0])}</span></div>`).join('')}</div>${isTrain(k)?'<p class="wu">Warm-up: 5 minutes on the bike, 1 light set of 20 face pulls, then 2 ramp-up sets of your first lift.</p>':''}`,'in')}).join('');

 $('#rl').innerHTML=RANKS.map((r,i)=>`<div class="rk ${i===c.ri?'cur':''} ${i<c.ri?'got':''} ${r.r==='S'?'s':''}"><div class="L">${RN[r.r]}</div><div class="x">${r.x.toLocaleString()} XP</div><p>${esc(trial(r))}</p></div>`).join('');
 $('#mus').innerHTML=HOME.map(([n,ds2,ms])=>`<h3>${n} day</h3>${ms.map(m=>`<div class="mr"><b>${MN[m]}</b><span>${[...new Set(ds2.flatMap(d=>trains(d,m).map(e=>e[0])))].map(esc).join(', ')}</span></div>`).join('')}`).join('');
 const mx=VOL[0][1];
 $('#vol').innerHTML=VOL.map(([n,v])=>`<div style="display:grid;grid-template-columns:7.5em minmax(0,1fr) 2em;gap:8px;align-items:center;margin:6px 0"><span style="font-size:14px">${n}</span><div class="bar" style="margin:0"><i style="width:${v/mx*100}%"></i></div><b style="font-size:14px;text-align:end">${v}</b></div>`).join('');
 renderMeals();
 $('#pre').innerHTML=PRE.map((e,i)=>`<div class="ex"><span class="n">${i+1}</span><span class="nm">${e[0]}</span><span class="s">${e[1]}</span><span class="t">${e[2]}</span></div>`).join('');
 renderLog();renderHist();
}

let LOGS={};try{const l=JSON.parse(localStorage.getItem('il1logs')||'null');if(l&&typeof l==='object')LOGS=l}catch(e){}
const selT={};
const nSets=s=>{const m=/^(\d+)\s*×/.exec(s);return m?+m[1]:1};
const isTime=s=>/min|rounds/.test(s);
const newSession=(d,t)=>({pv:7,d,t,st:null,en:null,done:false,min:null,u:0,ex:W[t].ex.map(e=>({n:e[0],k:isTime(e[1])?'t':'w',sets:Array.from({length:isTime(e[1])?1:nSets(e[1])},()=>['','',0])}))});

/* sets the plan asks for; exercises you added yourself can go down to 1 */
const planSets=(t,n)=>{const p=W[t].ex.find(x=>x[0]===n);return p?isTime(p[1])?1:nSets(p[1]):1};
const filled=x=>x[0]!==''||x[1]!=='';
const hasData=s=>!!s&&(!!s.st||s.done||s.ex.some(e=>e.sets.some(x=>filled(x)||x[2])));
const curT=()=>LOGS[view]?LOGS[view].t:(selT[view]||typeOf(view));
function ensure(){if(!LOGS[view])LOGS[view]=newSession(view,curT());return LOGS[view]}
const base=n=>n.replace(/ \((optional|warm-up)\)$/,'');
function prevFor(n,d){for(const k of Object.keys(LOGS).filter(k=>k<d).sort().reverse()){const e=LOGS[k].ex.find(x=>base(x.n)===base(n));if(e&&e.sets.some(filled))return{d:k,sets:e.sets.filter(filled)}}return null}
function bestFor(n,d){let w=-1,r=-1;for(const k in LOGS){if(k>=d)continue;const e=LOGS[k].ex.find(x=>base(x.n)===base(n));if(!e)continue;for(const x of e.sets){const a=+x[0]||0,b=+x[1]||0;if(!b)continue;if(a>w){w=a;r=b}else if(a===w&&b>r)r=b}}return w<0?null:{w,r}}
function saveLog(d){const s=LOGS[d];if(!s)return;s.u=Date.now();put('il1logs',LOGS);if(!S.u){S.u=Date.now();put('il1',S)}}
const fmt=ms=>{const t=Math.floor(ms/1000),h=Math.floor(t/3600),m=Math.floor(t/60)%60,s=t%60;return(h?h+':'+pad(m):m)+':'+pad(s)};
const short=d=>parse(d).toLocaleDateString(undefined,{month:'short',day:'numeric'});
function tick(){const s=LOGS[view];const v=s&&s.done?(s.min?s.min+' min':'Done'):s&&s.st?fmt(Date.now()-s.st):'0:00';$('#tmr').textContent=v;$('#tmr2').textContent=v}
setInterval(tick,1000);
const isTimeEx=e=>e.k==='t';
const restFor=n=>60;
const heavy=n=>!/pushdown/i.test(n)&&/press|pulldown|pull-?up|row|leg press|romanian|rdl|squat|hip thrust|lunge|bulgarian|deadlift/i.test(n);
const restLbl=n=>'1 min';
const switchLbl=n=>heavy(n)?'3 min':'2 min';
let restEnd=0,restMsg='',rateI=null;
const FEEL=['Rough','Meh','OK','Good','Great'];
const rateBtns=(i,f)=>`<div class="rbtns">${[1,2,3,4,5].map(n=>`<button type="button" class="rb ${f===n?'on':''}" data-rate="${i}-${n}" aria-label="${n}: ${FEEL[n-1]}"><b>${n}</b><small>${FEEL[n-1]}</small></button>`).join('')}</div>`;
function startRest(sec,msg){restEnd=Date.now()+sec*1000;restMsg=msg;$('#rest').hidden=false;$('#rest').classList.remove('go');restTick()}
function restTick(){if(!restEnd)return;const left=Math.ceil((restEnd-Date.now())/1000);
 if(left>0){$('#rt').textContent=Math.floor(left/60)+':'+pad(left%60);$('#rm').textContent=restMsg}
 else if(left>-6){if(!$('#rest').classList.contains('go')){$('#rest').classList.add('go');try{navigator.vibrate&&navigator.vibrate(300)}catch(e){}}$('#rt').textContent='Go';$('#rm').textContent='Next set'}
 else{restEnd=0;$('#rest').hidden=true}}
setInterval(restTick,500);
/* ---- Players: profile + character ---- */
const SKINS=[['#f1c9a5','#d9a982','#e3b590','#b07f5c','#c07a6a','#a8775a','#f4cfac'],['#d29b6c','#b8804f','#c48d5e','#8a5a36','#9a5a46','#86573a','#d8a274'],['#8b5a3c','#74472f','#7d4f34','#5e3826','#5c3427','#5a3624','#93603f'],['#5a3825','#46291a','#4f3020','#2e1a10','#3a1f17','#2e1a10','#613d29']];
const HAIRS=[['curly','Curly'],['short','Short'],['buzz','Buzz cut'],['long','Long'],['bald','Bald']];
const HCOL=[['#110b09','Black'],['#3b2416','Dark brown'],['#7a4a26','Brown'],['#c9a063','Blonde'],['#8c2a1c','Red'],['#cfcfd6','Silver']];
const BEARDS=[['none','None'],['light','Light'],['full','Full']];
const BUILDS=[['lean','Lean'],['ath','Athletic'],['big','Big']];
const HOODS=[['#0d0b10','Black'],['#3a1670','Purple'],['#6e0f1c','Red'],['#4a4a52','Gray'],['#d8d8de','White']];
const CH0={hair:'short',hc:'#3b2416',skin:1,beard:'none',build:'ath',hood:'#6e0f1c'};
let P=null;try{const p=JSON.parse(localStorage.getItem('il1me')||'null');if(p&&p.ch)P=p}catch(e){}
let CH=Object.assign({},CH0,P?P.ch:{});
function chStyle(){const s=SKINS[CH.skin]||SKINS[2];let el=document.getElementById('chs');if(!el){el=document.createElement('style');el.id='chs';document.head.appendChild(el)}
 el.textContent=`.scene .hair,.scene .fx .hair,svg .hair{fill:${CH.hc}}.scene .sk:not(.tm),svg .sk{fill:${s[0]};stroke:${s[3]}}.scene .ab,svg .ab{fill:${s[6]};stroke:${s[3]}}.scene .hood,svg .hood{fill:${CH.hood}}`}
function skinize(str){const s=SKINS[CH.skin]||SKINS[2],d=SKINS[2];if(CH.skin!==2)d.forEach((c,i)=>{str=str.split(c).join(s[i])});if(CH.hc!=='#110b09')str=str.split('#110b09').join(CH.hc);return str}
function hairParts(rnd){const h=CH.hair,ci=(x,y,r)=>`<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${r.toFixed(1)}"/>`;let c='',s='',f='',rx=42,ry=36,b='';
 if(h==='curly'||h==='long'){for(let i=0;i<34;i++){const a=Math.PI*(0.92+rnd()*1.16),r=36+rnd()*10;c+=ci(100+Math.cos(a)*r*1.15,60+Math.sin(a)*r,8+rnd()*6)}
  for(let i=0;i<10;i++)c+=ci(66+rnd()*68,24+rnd()*30,7+rnd()*5);
  s=[[62,80,11],[58,92,9],[138,80,11],[142,92,9],[64,68,12],[136,68,12]].map(a=>ci(...a)).join('');
  f=[[86,52,5.5],[93,47,5],[100,50,4.5],[108,46,5.5],[114,53,5],[96,56,3.5]].map(a=>ci(...a)).join('');
  if(h==='long'){c='';rx=36;ry=32;b=`<path d="M60 62 Q56 110 62 150 L82 150 Q78 110 80 66 Z M140 62 Q144 110 138 150 L118 150 Q122 110 120 66 Z" fill="#110b09"/>`;s=[[64,72,10],[136,72,10]].map(a=>ci(...a)).join('');f=[[88,52,6],[100,49,6],[112,52,6]].map(a=>ci(...a)).join('')}}
 else if(h==='short'){rx=30;ry=28;for(let i=0;i<12;i++){const a=Math.PI*(1.02+i/11*0.96);c+=ci(100+Math.cos(a)*24,60+Math.sin(a)*15,7)}f=[[90,51,4],[100,49,4],[110,51,4]].map(a=>ci(...a)).join('')}
 else if(h==='buzz'){rx=26;ry=23}
 else{rx=0;ry=0}
 return{c,s,f,rx,ry,b}}
const LAUREL=`<g fill="#e0ab4a" stroke="#7d5414" stroke-width=".6">${[[75,75,-10],[75,66,5],[78,58,22],[83,51,42],[90,46.5,62]].map(([x,y,a])=>`<ellipse cx="${x}" cy="${y}" rx="2.7" ry="5.6" transform="rotate(${a} ${x} ${y})"/><ellipse cx="${200-x}" cy="${y}" rx="2.7" ry="5.6" transform="rotate(${-a} ${200-x} ${y})"/>`).join('')}</g>`;
function beardArt(){if(CH.beard==='none')return'';if(CH.beard==='full')return`<path d="M78 80 L80 96 Q84 108 92 104 Q100 102 108 104 Q116 108 120 96 L122 80 L123 96 Q120 118 100 123 Q80 118 77 96 Z" fill="#110b09" opacity=".95"/>`;return`<path d="M90 106 Q100 115 110 106 Q109 113 100 116.5 Q91 113 90 106 Z" fill="#140b08" opacity=".55"/>`}
function hairDots(cx){const h=CH.hair,d=a=>a.map(([x,y,r])=>`<circle cx="${cx+x}" cy="${y+2}" r="${r||5}"/>`).join('');
 if(h==='curly')return d([[-9,10],[-4,6],[2,5],[8,8],[11,14],[-12,16],[-6,9],[5,9],[0,8]]);
 if(h==='long')return d([[-8,9],[0,7],[8,9],[-11,16],[11,16],[-12,24,4],[12,24,4],[-12,31,4],[12,31,4]]);
 if(h==='short')return d([[-6,9,4],[0,7,4],[6,9,4]]);return''}
function buildScale(){return CH.build==='lean'?.9:CH.build==='big'?1.12:1}
const KEYL=[['cp','Chest press machine',/chest press/i],['lp','Lat pulldown',/lat pulldown/i],['lg','Leg press',/leg press/i],['sp','Shoulder press machine',/shoulder press/i],['dc','Dumbbell curl (each hand)',/dumbbell curl|hammer curl/i]];
const W0=JSON.parse(JSON.stringify(W));
function applyPlayer(){
 for(const k in W0)W[k].ex.forEach((e,i)=>{const o=W0[k].ex[i][1];if(!P){e[1]=o;return}
  if(P.own){const g=(P.tg&&(P.tg[k+'|'+e[0]]||P.tg[k+'|'+e[0]+' (optional)']))||o,n=/^\d+ ×/.exec(o);e[1]=n?g.replace(/^\d+ ×/,n[0]):g;return}
  const L=KEYL.find(x=>x[2].test(e[0])),v=L&&P.lifts&&+P.lifts[L[0]];
  const vv=v&&/close-grip/i.test(e[0])?Math.round(v*.9/5)*5:v;
  e[1]=vv?o.replace('· your weight','· '+vv+' lb'):o});
 const n=nut()||{k:'—',p:'—',f:'—',c:'—',w:'—',k2:'—'};
 const set=(id,t)=>{const el=document.getElementById(id);if(el)el.textContent=t};
 set('nk',n.k.toLocaleString());set('np',n.p+' g');set('nf',n.f+' g');set('nc',n.c+' g');set('nw',n.w+' L');
 set('nk2',n.k2.toLocaleString());set('nk2l',P&&!P.own?(P.goal==='fat'?'calories once you reach your goal weight':'calories from week 7 if gains stall'):'calories from week 7 (lean gain)');
 Q.protein.n=nut()?n.p+' g protein':'Hit your protein target';Q.water.n=nut()?n.w+' L water':'Hit your water target';
 {const t=!!(P&&P.teen);$('#kid').hidden=!t;$('#grown').hidden=t;Q.protein.n=t?'Protein with every meal':Q.protein.n;B.photo.n=t?'Weekly progress check':'Sunday weigh-in + progress photo';B.photo.d=t?'Look back at your logged lifts':'Kept in your own photos, not in the app'}
 const pn=document.getElementById('pname');if(pn)pn.textContent=P&&P.name?P.name:'';
 const eb=document.getElementById('editMe');if(eb)eb.hidden=!P;
 chStyle()}
function nut(){if(!P||P.teen)return null;if(P.n)return P.n;const wt=Math.max(90,Math.min(400,+P.wt||170));
 const k=Math.max(1600,Math.round((wt*15+(P.goal==='muscle'?300:P.goal==='fat'?-450:-150))/50)*50),p=Math.min(220,Math.round(wt*(P.goal==='fat'?1.1:1))),f=Math.round(wt*.4),c=Math.max(80,Math.round((k-p*4-f*9)/4));
 return{k,p,f,c,w:Math.round((wt*.0148+1)*10)/10,k2:Math.round((k+300)/50)*50}}

function silh(cx,cls){
 const hair=hairDots(cx);
 return `<g class="${cls}"><circle cx="${cx}" cy="20" r="10.5"/>${hair}<rect x="${cx-5}" y="28" width="10" height="9"/><path d="M${cx-27} 38 Q${cx} 33 ${cx+27} 38 L${cx+24} 66 L${cx+16} 102 L${cx+19} 116 L${cx-19} 116 L${cx-16} 102 L${cx-24} 66 Z"/><path class="lm" d="M${cx-27} 42 L${cx-32} 78 L${cx-36} 110 M${cx+27} 42 L${cx+32} 78 L${cx+36} 110"/><path class="lg" d="M${cx-10} 112 L${cx-11} 160 L${cx-10} 204 M${cx+10} 112 L${cx+11} 160 L${cx+10} 204"/><circle class="eye" cx="${cx-4}" cy="20" r="1.8"/><circle class="eye" cx="${cx+4}" cy="20" r="1.8"/></g>`}
function soldier(x,y,sc,i){return `<g class="sol" style="--d:${(4.6+i*0.22).toFixed(2)}s" transform="translate(${x} ${y}) scale(${sc})"><g class="rise"><g class="solb"><path d="M32 -40 L32 205" class="spear"/><path d="M32 -62 L26 -38 L38 -38 Z"/><path class="crest" d="M-15 14 Q-14 -14 8 -10 Q20 -4 17 18 L11 14 Q10 0 0 0 Q-8 2 -9 14 Z"/><path d="M-11 12 Q0 -3 11 12 L10 32 L3 34 L3 20 L-3 20 L-3 34 L-10 32 Z"/><path d="M-24 40 Q0 32 24 40 L18 100 L24 132 L-24 132 L-18 100 Z"/><path d="M-19 132 L-16 202 L-4 202 L-3 132 Z M19 132 L16 202 L4 202 L3 132 Z"/><circle cx="-16" cy="82" r="25"/><circle cx="-16" cy="82" r="18" fill="none"/><path d="M-16 68 L-24 96 M-16 68 L-8 96" fill="none" stroke-width="3"/><rect x="-32" y="200" width="66" height="26"/></g></g></g>`}
function heroArt(){
 let seed=7;const rnd=()=>{seed=(seed*9301+49297)%233280;return seed/233280};
 const HP=hairParts(rnd),curls=HP.c,side=HP.s,front=HP.f;
 const eye=(c,f)=>`<path d="M${c-6} 79 Q${c} 75 ${c+6} 79 Q${c} 81.5 ${c-6} 79 Z" fill="#efe2d6"/><circle class="eyeg" cx="${c+f}" cy="79" r="2.5"/><path d="M${c-7} 78.6 Q${c} 74.2 ${c+7} 78.6" fill="none" stroke="#140b08" stroke-width="2.3" stroke-linecap="round"/>`;
 return skinize(`<g class="hr">
 <path d="M52 300 L148 300 L146 408 L106 408 L100 330 L94 408 L54 408 Z" fill="#2b2622"/><path d="M70 320 L72 400 M130 320 L128 400 M100 302 L100 330" stroke="#4a3d2a" stroke-width="2" fill="none"/>
 <ellipse cx="74" cy="412" rx="24" ry="8" fill="#0b0b0e"/><ellipse cx="126" cy="412" rx="24" ry="8" fill="#0b0b0e"/>
 <ellipse cx="100" cy="64" rx="${HP.rx}" ry="${HP.ry}" fill="#110b09"/>${HP.b}<g class="hair">${curls}${side}</g>
 <ellipse cx="75" cy="81" rx="4" ry="7" fill="#7d4f34"/><ellipse cx="125" cy="81" rx="4" ry="7" fill="#7d4f34"/>
 <path d="M90 108 L90 128 L110 128 L110 108 Z" fill="#74472f"/>
 <path d="M77 70 Q77 49 100 49 Q123 49 123 70 L121 92 Q117 110 100 114 Q83 110 79 92 Z" fill="#8b5a3c"/>
 <path d="M80 86 Q83 104 100 113 Q90 104 86 88 Z" fill="#74472f" opacity=".6"/>
 <g class="hair">${front}</g>
 <ellipse class="eglow" cx="100" cy="79" rx="26" ry="9"/>
 ${eye(90,.6)}${eye(110,-.6)}
 <path d="M83 71.5 Q90 69.5 97 71.8 M103 71.8 Q110 69.5 117 71.5" stroke="#140b08" stroke-width="2.4" fill="none" stroke-linecap="round"/>
 <path d="M100 82 L98.2 92 Q100 94 103 92.3" stroke="#5a3624" stroke-width="1.5" fill="none" stroke-linecap="round"/>
 <path d="M94 97.4 Q100 95.8 106 97.4" stroke="#1a0f0a" stroke-width="1.4" fill="none" opacity=".45"/>
 <path d="M93 100.5 Q100 98.8 107 100.5 Q100 104.5 93 100.5 Z" fill="#5c3427"/>
 ${beardArt()}${LAUREL}
 <path d="M88 126 L100 143 L112 126 Z" fill="#1b1714"/>
 <path class="hood" d="M64 128 Q40 134 30 152 L22 270 Q24 300 40 300 L160 300 Q176 300 178 270 L170 152 Q160 134 136 128 L112 125 L100 145 L88 125 Z"/>
 <path d="M74 120 Q86 140 100 146 Q114 140 126 120 L138 132 Q120 158 100 160 Q80 158 62 132 Z" fill="#1a1917" stroke="#2f2c28" stroke-width="1.5"/>
 <path d="M50 165 L44 262 M150 165 L156 262 M60 232 L140 232 L150 286 L50 286 Z" stroke="#272521" stroke-width="2" fill="none"/>
 <rect x="28" y="288" width="144" height="12" rx="5" fill="#181715"/>
 </g>`)}
const POSE={AR:['fdb',[140,358],['biceps','triceps']],PA:['fdb',[200,382],['chest','fdelt','sdelt']],PB:['bdb',[200,425],['lats','mid','rdelt']],LA:['quad',[178,572],['quads']],LB:['quad',[178,572],['quads']],UP:['fdb',[162,370],['fdelt','sdelt','biceps']],REC:['quad',[200,312],[]]};
function flexArt(tg,pose){
 const H=heroArt();
 const hd=H.match(/<g class="hair">[\s\S]*?<path d="M88 126/)[0].replace('<path d="M88 126','');
 const back=H.match(/<ellipse cx="100" cy="64"[\s\S]*?<\/g>/)[0];
 const T=k=>tg.includes(k)?' tm':'';
 const legs=`<path class="sk${T('quads')}" d="M55 298 Q46 335 58 368 L66 404 L86 404 L92 368 Q100 330 97 300 Z M103 300 Q100 330 108 368 L114 404 L134 404 L142 368 Q154 335 145 298 Z"/>
 <path d="M64 318 Q76 345 72 366 M136 318 Q124 345 128 366${pose==='quad'?' M80 312 Q86 340 82 362 M120 312 Q114 340 118 362 M60 352 Q72 360 88 352 M112 352 Q128 360 140 352':''}" stroke="#5e3826" stroke-width="1.6" fill="none"/>
 <path d="M70 250 L130 250 L146 300 L104 302 L100 290 L96 302 L54 300 Z" fill="#7a1420"/>
 <ellipse cx="74" cy="410" rx="22" ry="7" fill="#0b0b0e"/><ellipse cx="126" cy="410" rx="22" ry="7" fill="#0b0b0e"/>`;
 const raised=`<path class="sk${T('biceps')}" d="M58 128 L22 130 L18 150 L56 154 Z M142 128 L178 130 L182 150 L144 154 Z"/>
 <ellipse class="sk${T('biceps')}" cx="38" cy="127" rx="18" ry="14"/><ellipse class="sk${T('biceps')}" cx="162" cy="127" rx="18" ry="14"/>
 <path class="sk" d="M14 146 L10 98 L30 92 L32 144 Z M186 146 L190 98 L170 92 L168 144 Z"/>
 <circle class="sk" cx="20" cy="88" r="11"/><circle class="sk" cx="180" cy="88" r="11"/>`;
 const akimbo=`<path class="sk" d="M50 140 L34 196 L48 202 L66 150 Z M150 140 L166 196 L152 202 L134 150 Z"/>
 <path class="sk" d="M34 192 L70 238 L80 228 L48 188 Z M166 192 L130 238 L120 228 L152 188 Z"/>
 <circle class="sk" cx="76" cy="236" r="8"/><circle class="sk" cx="124" cy="236" r="8"/>`;
 let up;
 if(pose==='bdb'){
  const curls=H.match(/<g class="hair">[\s\S]*?<\/g>/g)[0];
  up=`${back}
  <path class="sk${T('lats')}" d="M64 138 Q40 185 80 252 L120 252 Q160 185 136 138 Z"/>
  <path class="sk${T('traps')}" d="M100 104 L64 130 L100 178 L136 130 Z"/>
  <ellipse class="sk${T('mid')}" cx="88" cy="178" rx="10" ry="18"/><ellipse class="sk${T('mid')}" cx="112" cy="178" rx="10" ry="18"/>
  <ellipse class="sk" cx="92" cy="232" rx="8" ry="12"/><ellipse class="sk" cx="108" cy="232" rx="8" ry="12"/>
  <path d="M100 120 L100 248" stroke="#5e3826" stroke-width="2"/>
  ${raised}
  <circle class="sk${T('rdelt')}" cx="62" cy="138" r="17"/><circle class="sk${T('rdelt')}" cx="138" cy="138" r="17"/>
  <rect x="74" y="248" width="52" height="10" rx="4" fill="#e0ab4a"/>
  <path d="M90 100 L90 122 L110 122 L110 100 Z" fill="#74472f"/>
  ${curls}<ellipse cx="100" cy="72" rx="${CH.hair==='short'||CH.hair==='buzz'?26:30}" ry="${CH.hair==='short'||CH.hair==='buzz'?28:34}" fill="${CH.hair==='bald'?'#8b5a3c':'#110b09'}"/>${CH.hair==='long'?'<path d="M72 80 L70 128 L130 128 L128 80 Z" fill="#110b09"/>':''}${CH.hair==='curly'||CH.hair==='long'?`<g class="hair">${[[88,60,9],[104,58,10],[96,74,9],[110,76,8],[86,84,8],[100,90,7],[114,90,7]].map(([x,y,r])=>`<circle cx="${x}" cy="${y}" r="${r}"/>`).join('')}</g>`:''}`;
 }else{
  up=`${back}
  <path class="sk" d="M70 150 Q56 190 80 252 L120 252 Q144 190 130 150 Z"/>
  <path class="sk" d="M88 108 L66 128 L134 128 L112 108 Z"/>
  ${pose==='fdb'?raised:akimbo}
  <circle class="sk${T('fdelt')}${T('sdelt')}" cx="62" cy="138" r="17"/><circle class="sk${T('fdelt')}${T('sdelt')}" cx="138" cy="138" r="17"/>
  <path class="sk${T('chest')}" d="M100 130 Q80 126 68 140 Q70 166 100 170 Z"/><path class="sk${T('chest')}" d="M100 130 Q120 126 132 140 Q130 166 100 170 Z"/>
  ${[0,1,2].map(r=>`<rect class="ab" x="88" y="${176+r*21}" width="11" height="17" rx="4"/><rect class="ab" x="101" y="${176+r*21}" width="11" height="17" rx="4"/>`).join('')}
  <path d="M84 178 Q80 214 86 246 M116 178 Q120 214 114 246" stroke="#5e3826" stroke-width="1.5" fill="none"/>
  <rect x="74" y="248" width="52" height="10" rx="4" fill="#e0ab4a"/>
  <path d="M90 108 L90 124 L110 124 L110 108 Z" fill="#74472f"/>
  ${hd}`;
 }
 {const k=up.indexOf(back)===0?back.length:0,nk=up.indexOf('<path d="M90 10');if(nk>k){const sc=buildScale();up=up.slice(0,k)+`<g transform="translate(100 0) scale(${sc} 1) translate(-100 0)">`+up.slice(k,nk)+'</g>'+up.slice(nk)}}
 return skinize(`<g class="fx">${legs}${up}</g>`)}
const POSE2={AR:['bdb',[140,360],['biceps','triceps']],PA:['quad',[162,370],['fdelt','sdelt','chest']],PB:['fdb',[140,358],['biceps']],LA:['bdb',[178,575],['quads']],LB:['bdb',[178,575],['quads']],UP:['bdb',[162,370],['rdelt','traps']],REC:['fdb',[200,312],[]]};
const DEFS=`<defs>
 <radialGradient id="gg" cx="50%" cy="50%" r="50%"><stop offset="0" stop-color="#fff"/><stop offset=".25" stop-color="#efd19c"/><stop offset=".6" stop-color="#d69a32"/><stop offset="1" stop-color="#372e1d" stop-opacity="0"/></radialGradient>
 <radialGradient id="au" cx="50%" cy="50%" r="50%"><stop offset="0" stop-color="#e5b35d" stop-opacity=".75"/><stop offset=".55" stop-color="#b58a41" stop-opacity=".35"/><stop offset="1" stop-color="#b58a41" stop-opacity="0"/></radialGradient>
 <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#080705"/><stop offset=".7" stop-color="#1d1810"/><stop offset="1" stop-color="#2a0814"/></linearGradient>
 <linearGradient id="fire" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff3b0"/><stop offset=".3" stop-color="#ffb020"/><stop offset=".7" stop-color="#ff3b1e"/><stop offset="1" stop-color="#ff3b1e" stop-opacity="0"/></linearGradient>
 <linearGradient id="ice" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#e8fbff"/><stop offset=".4" stop-color="#5fd4ff"/><stop offset="1" stop-color="#1a6aff" stop-opacity="0"/></linearGradient>
 <linearGradient id="web" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffffff"/><stop offset=".5" stop-color="#efd19c"/><stop offset="1" stop-color="#e5b35d" stop-opacity="0"/></linearGradient>
 <clipPath id="grd"><rect x="0" y="0" width="400" height="660"/></clipPath></defs>`;
const LINES=Array.from({length:28},(_,i)=>{const a=i/28*Math.PI*2,r1=120,r2=520;return `<line x1="${(200+Math.cos(a)*r1).toFixed(1)}" y1="${(330+Math.sin(a)*r1).toFixed(1)}" x2="${(200+Math.cos(a)*r2).toFixed(1)}" y2="${(330+Math.sin(a)*r2).toFixed(1)}"/>`}).join('');
const SOLS=()=>[[60,470,.75],[340,470,.75],[110,440,.6],[290,440,.6],[25,500,.9],[375,500,.9]].map((a,i)=>soldier(a[0],a[1],a[2],i)).join('');
const GATE=`<g class="gate"><ellipse cx="200" cy="330" rx="150" ry="200" fill="url(#gg)"/><g class="temple"><path d="M50 190 L200 108 L350 190 Z"/><path d="M84 182 L200 119 L316 182 Z" fill="none"/><rect x="46" y="190" width="308" height="20"/>${[62,108,264,310].map(x=>`<rect x="${x-4}" y="210" width="36" height="12"/><rect x="${x}" y="222" width="28" height="300"/><path d="M${x+7} 226 V518 M${x+14} 226 V518 M${x+21} 226 V518"/><rect x="${x-4}" y="520" width="36" height="14"/>`).join('')}<rect x="36" y="534" width="328" height="18"/><rect x="20" y="552" width="360" height="22"/></g></g><circle class="ring" cx="200" cy="300" r="76"/><path class="crack" d="M214 20 L170 170 L206 176 L168 330 L212 322 L182 540"/><ellipse class="aura" cx="200" cy="470" rx="110" ry="170" fill="url(#au)"/>`;
function layer(P,c1){return `<g class="cam ${c1?'c1':'c2'}" style="transform-origin:${P[1][0]}px ${P[1][1]}px"><g class="spd">${LINES}</g>${GATE}${c1?`<g class="hero"><g transform="translate(100 232)">${heroArt()}</g></g>`:''}<g class="flex"><g transform="translate(100 232)">${flexArt(P[2],P[0])}</g></g><g clip-path="url(#grd)">${SOLS()}</g><ellipse cx="200" cy="672" rx="260" ry="40" fill="#2a0814" opacity=".9"/></g>`}
function scene(t){const P=POSE[t]||POSE.REC,Q=POSE2[t]||POSE2.REC;
 return `<svg class="scene" viewBox="0 0 400 700" preserveAspectRatio="xMidYMid slice" aria-hidden="true">${DEFS}<rect width="400" height="700" fill="url(#sky)"/>${layer(P,1)}${layer(Q,0)}<g class="zl">${LINES}</g><g class="zl z2">${LINES}</g>
 <rect class="flash" width="400" height="700" fill="#fff"/><rect class="flash f2" width="400" height="700" fill="#ff3b4e"/><rect class="flash f3" width="400" height="700" fill="#fff"/></svg>`}
const BOSSES=[
 {n:'The Drakon',k:'dragon',g:'fire',art:()=>`<g class="wing"><path d="M188 205 L36 80 L66 145 L14 160 L78 196 L34 236 L172 238 Z"/><path d="M212 205 L364 80 L334 145 L386 160 L322 196 L366 236 L228 238 Z"/></g><path d="M66 145 L180 215 M78 196 L176 225 M334 145 L220 215 M322 196 L224 225" stroke="#ff3b4e" stroke-width="1.2" opacity=".6" fill="none"/>
  <ellipse cx="200" cy="262" rx="46" ry="62" class="bb"/><path d="M178 230 Q200 236 222 230 M176 252 Q200 258 224 252 M178 274 Q200 280 222 274 M184 296 Q200 300 216 296" stroke="#7a1424" stroke-width="2" fill="none"/>
  <path class="bb" d="M182 222 Q168 172 200 132 Q232 172 218 222 Z"/>
  <path d="M176 100 L156 52 L188 90 Z M224 100 L244 52 L212 90 Z" fill="#c9c0b0"/>
  <path class="bh2" d="M168 112 Q200 66 232 112 L224 150 Q200 170 176 150 Z"/>
  <path d="M182 150 L200 176 L218 150 Z" fill="#1a0207"/><path d="M186 151 L189 158 L192 151 M208 151 L211 158 L214 151" fill="#fff"/>
  <ellipse class="beye" cx="187" cy="118" rx="7" ry="3"/><ellipse class="beye" cx="213" cy="118" rx="7" ry="3"/>`,mx:200,my:168},
 {n:'The Colossus',k:'golem',g:'ice',art:()=>`<g class="wing"><rect x="96" y="190" width="40" height="120" rx="12"/><rect x="264" y="190" width="40" height="120" rx="12"/><rect x="84" y="300" width="56" height="44" rx="10"/><rect x="260" y="300" width="56" height="44" rx="10"/></g>
  <path class="bb" d="M130 170 L270 170 L284 320 L116 320 Z"/><path d="M150 200 L190 240 L170 290 M250 196 L214 250 L238 300" stroke="#5fd4ff" stroke-width="2" fill="none" opacity=".8"/>
  <rect class="bh2" x="160" y="96" width="80" height="76" rx="14"/><rect x="172" y="146" width="56" height="12" rx="4" fill="#0a1020"/>
  <rect class="beye" x="172" y="120" width="18" height="7" rx="3"/><rect class="beye" x="210" y="120" width="18" height="7" rx="3"/>`,mx:200,my:156},
 {n:'Arachne',k:'spider',g:'web',art:()=>`<g class="wing" fill="none" stroke-width="7" stroke-linecap="round">${[[-1,0],[1,0]].map(([d])=>[[-60,30,-150,-40,-180,60],[-50,50,-150,40,-170,170],[-40,70,-130,120,-150,250],[-30,80,-90,190,-110,320]].map(([x1,y1,x2,y2,x3,y3])=>`<path d="M${200+d*-x1*-1} ${200+y1} Q${200+d*-x2*-1} ${200+y2} ${200+d*-x3*-1} ${200+y3}"/>`).join('')).join('')}</g>
  <ellipse class="bb" cx="200" cy="300" rx="70" ry="80"/><path d="M200 250 L186 280 L200 300 L214 280 Z" fill="#ff3b4e"/>
  <ellipse class="bh2" cx="200" cy="190" rx="44" ry="38"/>
  ${[[184,176],[216,176],[192,192],[208,192],[176,190],[224,190]].map(([x,y],i)=>`<circle class="beye" cx="${x}" cy="${y}" r="${i<2?6:4}"/>`).join('')}
  <path d="M188 222 L184 240 M212 222 L216 240" stroke="#e8e0d0" stroke-width="4" stroke-linecap="round"/>`,mx:200,my:228}];
function bossFor(d){const c=cyc()[d];return BOSSES[(c?c.n:0)%BOSSES.length]}
function bossScene(B){
 const parts=Array.from({length:22},(_,i)=>{const a=i/22*Math.PI*2,r=140+(i%4)*40;return `<rect class="pt" x="196" y="236" width="${6+i%3*3}" height="${6+i%3*3}" style="--dx:${(Math.cos(a)*r).toFixed(0)}px;--dy:${(Math.sin(a)*r).toFixed(0)}px"/>`}).join('');
 return `<svg class="scene" viewBox="0 0 400 700" preserveAspectRatio="xMidYMid slice" aria-hidden="true">${DEFS}<rect width="400" height="700" fill="url(#sky)"/><g class="spd">${LINES}</g>${GATE}
 <g class="boss ${B.k}">${B.art()}</g>
 <path class="breath" d="M${B.mx-10} ${B.my} L120 560 Q200 600 280 560 L${B.mx+10} ${B.my} Z" fill="url(#${B.g})"/>
 <g class="bhero"><g transform="translate(122 300) scale(.78)">${heroArt()}</g></g>
 <g clip-path="url(#grd)">${SOLS()}</g><ellipse cx="200" cy="672" rx="260" ry="40" fill="#2a0814" opacity=".9"/>
 <path class="sl s1" d="M30 120 L370 360"/><path class="sl s2" d="M370 110 L30 380"/><path class="sl s3" d="M20 250 L380 230"/>
 <g class="pts">${parts}</g>
 <rect class="flash" width="400" height="700" fill="#fff"/></svg>`}
function dayMuscles(t){const p=new Set(),q=new Set();for(const e of W[t].ex){if(/optional|warm-up|treadmill|bike|hiit/i.test(e[0]))continue;const m=musclesFor(e[0]);if(!m)continue;m.p.forEach(k=>p.add(k));m.s.forEach(k=>q.add(k))}p.forEach(k=>q.delete(k));return{p:[...p],s:[...q]}}
let introOn=false;
function playIntro(cb,force){
 if(introOn)return;introOn=true;
 const t=curT(),w=W[t],m=dayMuscles(t),c=calc(),n=w.ex.length;
 const el=$('#intro');const boss=force===true||(force!==false&&t==='AR');const B=boss?bossFor(view):null;el.classList.toggle('boss',boss);
 el.innerHTML=(boss?bossScene(B)+`<div class="i-def"><div class="i-note">Final labor</div><div class="num">${esc(B.n)}</div><div class="num big2">Defeated</div></div>`:scene(t))+`<div class="i-box"><div class="i-note">Today's labor</div><div class="i-title num">${esc(w.n)} day</div><div class="i-sub">${esc(w.f)}</div><div class="i-q">${n} exercises · about 60 min</div><div class="i-q2">Target: ${m.p.map(k=>MN[k]).join(', ')}</div><div class="i-rank">Lv ${c.lv} · Rank ${RN[RANKS[c.ri].r]}${P&&P.name?' · '+esc(P.name):''}</div></div><div class="i-cd num"><span>3</span><span>2</span><span>1</span><span class="go">Begin</span></div>`;
 el.hidden=false;el.classList.remove('out');void el.offsetWidth;el.classList.add('play');
 const quick=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;
 setTimeout(()=>{el.classList.add('out')},quick?3000:17200);
 setTimeout(()=>{el.hidden=true;el.classList.remove('play','out');el.innerHTML='';introOn=false;cb&&cb()},quick?3400:17800);
}
let curEx=null,curD=today;try{const c=JSON.parse(localStorage.getItem('il1cur')||'null');if(c&&c.d===today)curEx=c.i}catch(e){}
function setCur(i){curEx=i;curD=view;try{localStorage.setItem('il1cur',JSON.stringify({d:view,i}))}catch(e){}}
function jumpTo(el){const m=$('main'),b=$('#v-workout .sbar');m.scrollTop+=el.getBoundingClientRect().top-m.getBoundingClientRect().top-(b?b.offsetHeight:0)-4}
function curCard(){return curEx===null||curD!==view?null:document.querySelector('#exs > .exc[data-i="'+curEx+'"]')}
function toCur(){const s=LOGS[view];let c=curCard();if(!c&&s&&s.st&&!s.done&&s.ex.some(e=>e.sets.some(x=>x[2])))c=$('#exs > .exc');if(c)jumpTo(c);else $('main').scrollTop=0}
function renderLog(){
 const on=!$('#v-workout').hidden,a0=curCard(),off=a0?a0.getBoundingClientRect().top:0,ae=document.activeElement,fid=ae&&ae.closest&&ae.closest('#exs')&&ae.id;
 renderLog0();
 if(fid){const f=document.getElementById(fid);if(f)try{f.focus({preventScroll:true})}catch(e){}}
 if(!on||!a0)return;
 const c=curCard();
 if(c)$('main').scrollTop+=c.getBoundingClientRect().top-off;
 else{const n=$('#exs .rate')||$('#exs > .exc'),nx=$('#exs > .exc');setCur(nx?+nx.dataset.i:null);jumpTo(n||$('#exs'))}
}
$('#exs').addEventListener('focusin',e=>{const c=e.target.closest('#exs > .exc[data-i]');if(c)setCur(+c.dataset.i)});
document.addEventListener('click',e=>{const c=e.target.closest&&e.target.closest('#exs > .exc[data-i]');if(c)setCur(+c.dataset.i)},true);
function renderLog0(){
 const s=LOGS[view],t=curT();
 $('#logD').textContent=(view===today?'Today':nice(view))+' · '+W[t].n+': '+W[t].f;
 $('#wsel').innerHTML=Object.keys(W).map(k=>`<option value="${k}" ${k===t?'selected':''}>${W[k].n}</option>`).join('');
 $('#wsel').disabled=hasData(s);
 const g=$('#go');
 if(s&&s.done){g.textContent='Completed';g.disabled=true}
 else if(s&&s.st){g.textContent='Finish workout';g.disabled=false}
 else{g.textContent=view===today?'Start workout':'Mark complete';g.disabled=false}
 $('#stw').hidden=!(s&&s.st);if(s&&s.st&&document.activeElement!==$('#stT')){const b=new Date(s.st);$('#stT').value=pad(b.getHours())+':'+pad(b.getMinutes())}
 $('#dur').hidden=!(s&&s.done);if(s&&s.done&&document.activeElement!==$('#mins'))$('#mins').value=s.min??'';
 tick();
 const ex=s?s.ex:newSession(view,t).ex;
 const cards=ex.map((e,i)=>{
  const p=prevFor(e.n,view);
  const last=p?`Last time (${short(p.d)}): ${p.sets.map(x=>e.k==='t'?esc(x[0])+' min':esc(x[0]||'BW')+'×'+esc(x[1]||'—')).join(' · ')}`:'First time logging this';
  const tg=(W[t].ex.find(x=>x[0]===e.n)||[])[1]||e.tg||'';
  const rows=e.sets.map((x,j)=>{const ph=p?p.sets[Math.min(j,p.sets.length-1)]:['',''];
   return e.k==='t'
   ?`<div class="sr t ${x[2]?'done':''}"><span class="sn">${j+1}</span><input id="w-${i}-${j}" data-e="${i}" data-s="${j}" data-f="0" inputmode="decimal" placeholder="${esc(ph[0]||'')}" value="${esc(x[0])}" aria-label="Minutes"><span class="u">min</span><button class="sck" type="button" data-sd="${i}-${j}" aria-label="Done">${check}</button></div>`
   :`<div class="sr ${x[2]?'done':''}"><span class="sn">${j+1}</span><input id="w-${i}-${j}" data-e="${i}" data-s="${j}" data-f="0" inputmode="decimal" placeholder="${esc(ph[0]||'lb')}" value="${esc(x[0])}" aria-label="Weight"><span class="u">lb</span><input id="r-${i}-${j}" data-e="${i}" data-s="${j}" data-f="1" inputmode="numeric" placeholder="${esc(ph[1]||'reps')}" value="${esc(x[1])}" aria-label="Reps"><span class="u">reps</span><button class="sck" type="button" data-sd="${i}-${j}" aria-label="Set done">${check}</button></div>`}).join('');
  return `<div class="exc" data-i="${i}"><div class="eh"><b>${esc(e.n)}</b><span>${esc(tg)}</span></div><div class="last">${last}</div>${e.k==="w"?`<div class="rh">Rest 1 min between sets · ${switchLbl(e.n)} and water before the next exercise</div>`:""}${bodyMap(e.n)}${rows}${e.k==='w'?`<div class="sbt"><button class="btn sm" type="button" data-add="${i}">+ Add set</button>${e.sets.length>planSets(t,e.n)?`<button class="btn sm" type="button" data-rem="${i}">Remove last set</button>`:''}</div>`:''}</div>`});
 const isDone=e=>e.sets.length>0&&e.sets.every(x=>x[2]);
 const left=[],fin=[];ex.forEach((e,i)=>(isDone(e)?fin:left).push(i));
 $('#logD').textContent+=` · ${fin.length} of ${ex.length} done`;
 const rp=(rateI!==null&&ex[rateI]&&isDone(ex[rateI])&&!ex[rateI].f)?`<div class="rate"><div class="wh" style="margin:0 0 10px"><h3>How did ${esc(ex[rateI].n)} feel?</h3><button type="button" class="btn" data-rskip="1">Skip</button></div>${rateBtns(rateI,0)}</div>`:'';
 $('#exs').innerHTML=rp+(left.length?left.map(i=>cards[i]).join(''):'<div class="alldone">Every exercise is done. Hit Finish workout to clear the quest.</div>')
  +(fin.length?`<div class="donebox"><h3>Done (${fin.length})</h3>${fin.map(i=>{const e=ex[i];return `<details class="dx"><summary><span class="dck">${check}</span><b>${esc(e.n)}</b><span class="mut">${e.f?`<em class="fel">Feel ${e.f}/5 · ${FEEL[e.f-1]}</em> · `:""}${e.sets.map(x=>e.k==='t'?esc(x[0]||'—')+' min':esc(x[0]||'BW')+'×'+esc(x[1]||'—')).join(' · ')}</span></summary><div style="padding:0 12px 10px"><div class="mut" style="font-size:13px;margin-bottom:6px">How did it feel?</div>${rateBtns(i,e.f||0)}</div>${cards[i]}</details>`}).join('')}</div>`:'');
}
function finish(){
 const s=ensure();if(s.done)return;
 s.en=s.st?Date.now():null;s.done=true;s.min=s.st?Math.max(1,Math.round((s.en-s.st)/60000)):null;
 const prs=[];
 for(const e of s.ex){if(e.k!=='w')continue;const b=bestFor(e.n,view);if(!b)continue;if(e.sets.some(x=>{const w=+x[0]||0,r=+x[1]||0;return r&&(w>b.w||(w===b.w&&r>b.r))}))prs.push(e.n)}
 const day=S.days[view]||{t:typeOf(view),q:[]};
 if(isTrain(s.t)&&!day.q.includes('train'))S.days[view]={t:day.t,q:[...day.q,'train']};
 if(s.t==='REC'&&!day.q.includes('cardio'))S.days[view]={t:day.t,q:[...(S.days[view]||day).q,'cardio']};
 const w=monday(view);if(prs.length&&!(S.weeks[w]||[]).includes('pr'))S.weeks[w]=[...(S.weeks[w]||[]),'pr'];
 saveLog(view);save();
 $('#logMsg').textContent='Quest cleared.'+(s.min?' '+s.min+' min.':'')+(prs.length?' New PR on '+prs.join(', ')+'. Bonus quest cleared.':'')+bkNudge();
 if(view===today&&FXP[s.t]){restEnd=0;$('#rest').hidden=true;playFlex(view,{...s,prs})}
}
function cleared(d){const q=done(d);return q.includes('prehab')&&(!isTrain(typeOf(d))||q.includes('train'))}
function renderHist(){
 let cs=0,d=cleared(today)?today:addD(today,-1);while(d>=S.start&&cleared(d)){cs++;d=addD(d,-1)}
 let bs=0,run=0;for(let x=S.start;x<=today;x=addD(x,1)){if(cleared(x)){run++;bs=Math.max(bs,run)}else if(x<today)run=0}
 const ses=Object.values(LOGS).filter(s=>s&&s.done&&s.ex);
 const mo=today.slice(0,7),mins=ses.reduce((a,s)=>a+(+s.min||0),0);
 $('#hs').innerHTML=[[cs,'day streak'],[bs,'best streak'],[ses.filter(s=>s.d.startsWith(mo)).length,'workouts this month'],[mins>=60?(mins/60).toFixed(1)+' h':mins+' min','total time trained']].map(([v,l])=>`<div><b>${v}</b><span>${l}</span></div>`).join('');
 const st=addD(monday(today),-77);let h=`<div class="cw lab">${['Mon','','Wed','','Fri','','Sun'].map(x=>`<span>${x}</span>`).join('')}</div>`;
 for(let w=0;w<12;w++){h+='<div class="cw">';for(let k=0;k<7;k++){const x=addD(st,w*7+k);
  if(x>today){h+='<span class="cd fut"></span>';continue}
  const qs=questsFor(typeOf(x)),q=done(x),r=qs.filter(i=>q.includes(i)).length/qs.length,wo=LOGS[x]&&LOGS[x].done;
  h+=`<button type="button" class="cd ${x===view?'sel':''} ${wo?'wo':''}" style="--a:${(0.06+r*0.94).toFixed(2)}" data-day="${x}" aria-label="${esc(nice(x))}: ${Math.round(r*100)}% of quests${wo?', workout logged':''}"></button>`}
  h+='</div>'}
 $('#cal').innerHTML=h;
 const rec=ses.sort((a,b)=>a.d<b.d?1:-1).slice(0,12);
 $('#sl').innerHTML=rec.length?rec.map(s=>{
  const vol=s.ex.reduce((a,e)=>a+(e.k==='w'?e.sets.reduce((b,x)=>b+(+x[0]||0)*(+x[1]||0),0):0),0);
  const n=s.ex.reduce((a,e)=>a+e.sets.filter(x=>x[1]!==''||x[2]).length,0);
  return `<details class="ses"><summary><b>${esc(nice(s.d))}</b><span>${esc(W[s.t]?W[s.t].n:s.t)}</span><span>${s.min?esc(s.min)+' min':'no timer'}</span><span>${n} sets · ${vol.toLocaleString()} lb moved</span></summary><ul>${s.ex.filter(e=>e.sets.some(filled)).map(e=>`<li><b>${esc(e.n)}:</b> ${e.sets.filter(filled).map(x=>e.k==='t'?esc(x[0])+' min':esc(x[0]||'BW')+' × '+esc(x[1]||'—')).join(', ')}${e.f?` <span class="fel">· felt ${e.f}/5</span>`:''}</li>`).join('')}</ul></details>`}).join(''):'<p class="mut">No sessions yet. Finish your first workout and it shows up here.</p>';
}
document.addEventListener('input',e=>{
 const el=e.target;
 if(el.dataset&&el.dataset.e!==undefined){const s=ensure();const x=s.ex[+el.dataset.e].sets[+el.dataset.s];x[+el.dataset.f]=el.value.trim();if(!s.st&&!s.done&&view===today){s.st=Date.now()}$('#wsel').disabled=true;if($('#go').textContent==='Start workout')$('#go').textContent='Finish workout';saveLog(view);
  const ei=+el.dataset.e,si=+el.dataset.s,vw=view;clearTimeout(window._at);window._at=setTimeout(()=>{if(view!==vw)return;const S2=LOGS[vw];if(!S2)return;const ex=S2.ex[ei],y=ex&&ex.sets[si];if(!y||y[2]||y[3])return;
   const a=document.activeElement;if(a&&a.dataset&&a.dataset.e==String(ei)&&a.dataset.s==String(si)&&a.dataset.f==='0'&&ex.k==='w')return;
   if(ex.k==='t'?y[0]!=='':y[1]!==''){const b=document.querySelector('[data-sd="'+ei+'-'+si+'"]');if(b)b.click()}},1300)}
 if(el.id==='mins'){const s=LOGS[view];if(s){s.min=el.value===''?null:Math.max(0,+el.value||0);saveLog(view);renderHist()}}
});
document.addEventListener('click',e=>{
 const sd=e.target.closest('[data-sd]'),ad=e.target.closest('[data-add]'),dy=e.target.closest('[data-day]');
 if(sd){const s=ensure();const[i,j]=sd.dataset.sd.split('-').map(Number);const x=s.ex[i].sets[j];
  if(!x[2]){const w=$('#w-'+i+'-'+j),r=$('#r-'+i+'-'+j);if(x[0]===''&&w&&/^[\d.]+$/.test(w.placeholder))x[0]=w.placeholder;if(r&&x[1]===''&&/^\d+$/.test(r.placeholder))x[1]=r.placeholder}
  if(x[2])x[3]=1;x[2]=x[2]?0:1;if(x[2]&&s.ex[i].k==='w'){const all=s.ex[i].sets.every(y=>y[2]);if(all&&!s.ex[i].f)rateI=i;const nx=s.ex.find(y=>y.sets.length&&!y.sets.every(z=>z[2]));all?startRest(heavy(s.ex[i].n)?180:120,nx?'Exercise complete. Drink water.':'All done. Drink water.'):startRest(restFor(s.ex[i].n),'Rest · set '+(s.ex[i].sets.findIndex(y=>!y[2])+1)+' of '+s.ex[i].sets.length)}if(!s.st&&!s.done&&view===today)s.st=Date.now();saveLog(view);renderLog()}
 const rm=e.target.closest('[data-rem]');
 if(rm){const s=ensure(),e2=s.ex[+rm.dataset.rem],l=e2.sets[e2.sets.length-1];if(e2.sets.length>planSets(s.t,e2.n)&&(!(filled(l)||l[2])||confirm('Remove this set? What you logged in it will be erased.'))){e2.sets.pop();saveLog(view);renderLog()}}
 if(ad){const s=ensure();const e2=s.ex[+ad.dataset.add];e2.sets.push(['','',0]);saveLog(view);renderLog()}
 if(dy){view=dy.dataset.day;render();go('today')}
});
$('#addEx').onclick=()=>{const v=$('#newEx').value.trim();if(!v)return;const s=ensure();s.ex.push({n:v.slice(0,60),k:'w',sets:[['','',0],['','',0],['','',0]]});$('#newEx').value='';saveLog(view);renderLog()};
document.addEventListener('click',e=>{const r=e.target.closest('[data-rate]'),k=e.target.closest('[data-rskip]');
 if(r){const[i,n]=r.dataset.rate.split('-').map(Number);const s=ensure();if(s.ex[i]){s.ex[i].f=s.ex[i].f===n?0:n;rateI=null;saveLog(view);renderLog()}}
 if(k){rateI=null;renderLog()}});

/* ---- Monster Slash: the rest game. Total score, kills and unlocks carry over between rounds. ---- */
const G={on:false,m:[],fx:[],ch:[],orb:[],shot:[],pw:{},sc:0,rs:0,hp:3,t:0,sp:0,best:0,last:0,W:0,H:0,dpr:1,dt:.016,dirty:0};
try{G.best=+localStorage.getItem('il1best')||0;const s=localStorage.getItem('il1score');G.sc=s===null?G.best:+s||0}catch(e){}
let GK=0;try{GK=+localStorage.getItem('il1kills')||0}catch(e){}
const WEP=[{n:'Dagger',k:0,r:26,d:1,c:'#ffffff'},{n:'Katana',k:25,r:40,d:2,c:'#ffd98f'},{n:'Twin Blades',k:75,r:40,d:2,two:1,c:'#7fd8ff'},{n:'Storm Scythe',k:150,r:80,d:2,area:1,c:'#e0ab4a'},{n:"Titan's Flame Sword",k:300,r:110,d:3,area:1,wave:1,c:'#ff3b4e'}];
/* k: total kills to unlock · cd: seconds between attacks · rg: reach */
const CHAMP=[
 {id:'spear',n:'Theron',j:'Spearman',k:10,cd:.9,rg:190,d:1,v:430,c:'#ff3b4e'},
 {id:'bow',n:'Kallista',j:'Archer',k:50,cd:.8,rg:420,d:1,c:'#7fe0a0'},
 {id:'guard',n:'Dorian',j:'Shield Guard',k:110,cd:2.6,rg:120,d:1,c:'#7fd8ff'},
 {id:'twin',n:'Nyra',j:'Twin Blades',k:200,cd:.5,rg:230,d:1,v:620,c:'#ff9bd2'},
 {id:'fire',n:'Pyrros',j:'Flame Bearer',k:350,cd:1.7,rg:380,d:2,c:'#ff8a2a'},
 {id:'storm',n:'Aella',j:'Storm Caller',k:550,cd:1.9,rg:420,d:2,c:'#a9c8ff'},
 {id:'giant',n:'Kolos',j:'Bronze Giant',k:800,cd:2.2,rg:210,d:4,v:300,c:'#e0ab4a'}];
const POW=[
 {id:'heart',n:'Ambrosia',e:'+1 heart',k:0,s:'♥',c:'#ff3b4e'},
 {id:'slow',n:'Sands of Kronos',e:'time slows',k:20,s:'⧗',c:'#ffd98f',t:5},
 {id:'bolt',n:'Bolt of Zeus',e:'strikes 8 monsters',k:40,s:'ϟ',c:'#a9c8ff'},
 {id:'shield',n:'Aegis',e:'blocks 3 hits',k:80,s:'◆',c:'#7fd8ff'},
 {id:'gold',n:'Touch of Midas',e:'double score',k:140,s:'×2',c:'#e0ab4a',t:10},
 {id:'haste',n:'Wings of Hermes',e:'champions double speed',k:260,s:'»',c:'#7fe0a0',t:8},
 {id:'tide',n:'Tide of Poseidon',e:'sweeps everything back',k:420,s:'≈',c:'#5fb4ff'},
 {id:'helm',n:'Helm of Hades',e:'monsters lose sight of you',k:650,s:'◐',c:'#c9c0b0',t:4},
 {id:'phx',n:'Phoenix Feather',e:'one free revival',k:950,s:'✦',c:'#ff8a2a'},
 {id:'sun',n:'Ring of Helios',e:'burns whatever comes close',k:1300,s:'☉',c:'#ffcc33',t:8}];
const BLESS=100,CALL=25;
const wIdx=()=>{let i=0;WEP.forEach((w,j)=>{if(GK>=w.k)i=j});return i};
const bless=()=>Math.floor(GK/BLESS);
const rate=()=>Math.min(2.5,1+.08*bless())*(G.pw.haste>0?2:1);
const cdmg=c=>c.d+Math.floor(bless()/4);
/* the next thing to unlock; a blessing every 100 kills never runs out */
function nextUp(){let b={k:(bless()+1)*BLESS,n:'Blessing '+(bless()+1)};for(const[l,f]of[[WEP,w=>w.n],[CHAMP,c=>c.n+', '+c.j],[POW,p=>p.n]])for(const x of l)if(x.k>GK&&x.k<=b.k)b={k:x.k,n:f(x)};return b}
function gStore(){G.dirty=0;put('il1kills',String(GK));put('il1score',String(G.sc));if(G.rs>G.best){G.best=G.rs;put('il1best',String(G.best))}}
function gSize(){const c=$('#gc');G.dpr=Math.min(2,window.devicePixelRatio||1);G.W=c.clientWidth||window.innerWidth;G.H=c.clientHeight||window.innerHeight;c.width=G.W*G.dpr;c.height=G.H*G.dpr;
 const g=c.getContext('2d').createRadialGradient(G.W/2,G.H/2,10,G.W/2,G.H/2,Math.max(G.W,G.H)/1.4);g.addColorStop(0,'#3a2c16');g.addColorStop(1,'#0a0907');G.bg=g}
/* statues are drawn once and then stamped, so many on screen stay cheap */
const SPR={};
function sprite(id,col){const k=id+col;if(SPR[k])return SPR[k];const s=document.createElement('canvas');s.width=s.height=120;const c=s.getContext('2d');c.translate(60,60);c.scale(2,2);c.lineWidth=1.4;c.strokeStyle='#2a241d';c.lineJoin='round';
 const P=(f,p)=>{c.fillStyle=f;c.beginPath();p();c.fill();c.stroke()},L=(col2,w,...a)=>{c.strokeStyle=col2;c.lineWidth=w;c.beginPath();c.moveTo(a[0],a[1]);for(let i=2;i<a.length;i+=2)c.lineTo(a[i],a[i+1]);c.stroke();c.strokeStyle='#2a241d';c.lineWidth=1.4};
 const st=id==='giant'?'#b98a45':'#cfc6b8';
 P(st,()=>{c.moveTo(-9,2);c.lineTo(9,2);c.lineTo(11,20);c.lineTo(-11,20)});
 P(col,()=>{c.moveTo(-7,-14);c.quadraticCurveTo(-4,-27,7,-22);c.quadraticCurveTo(13,-18,11,-8);c.lineTo(7,-9);c.quadraticCurveTo(5,-17,-4,-14)});
 P(st,()=>{c.moveTo(-7,-9);c.quadraticCurveTo(0,-19,7,-9);c.lineTo(6,1);c.lineTo(-6,1)});
 c.fillStyle='#1b1714';c.fillRect(-5,-7,10,2.4);c.fillRect(-1,-7,2,8);
 if(id==='spear'||id==='call'){L('#8a6a3c',2,14,20,14,-24);P('#eee',()=>{c.moveTo(14,-29);c.lineTo(11,-22);c.lineTo(17,-22)})}
 if(id==='bow'){c.strokeStyle='#8a6a3c';c.lineWidth=2;c.beginPath();c.arc(8,4,13,-1.3,1.3);c.stroke();L('#eee',.8,11.5,-8.5,11.5,16.5)}
 if(id==='guard'||id==='call')P(col,()=>c.arc(-9,8,id==='guard'?11:8,0,7));
 if(id==='twin'){L('#eee',2.4,10,8,20,-8);L('#eee',2.4,-10,8,-20,-8)}
 if(id==='fire'){L('#8a6a3c',2.4,13,18,13,-6);P('#ff8a2a',()=>{c.moveTo(8,-6);c.quadraticCurveTo(13,-26,18,-6)})}
 if(id==='storm'){L('#a9c8ff',2.2,16,-22,11,-8,18,-8,12,8)}
 if(id==='giant'){L('#8a6a3c',4,14,18,18,-14);P('#8d8478',()=>c.arc(18,-16,6,0,7))}
 return SPR[k]=s}
function gRoster(){const have=CHAMP.filter(c=>GK>=c.k);G.ch=have.map((c,i)=>{const o=G.ch.find(x=>x.c===c);return Object.assign(o||{c,x:G.W/2,y:G.H/2,cd:.4+i*.15,tg:null},{i,of:have.length})})}
function gBan(t){G.ban={t:0,txt:t}}
function gStart(){$('#game').hidden=false;$('#gend').hidden=true;gSize();Object.assign(G,{on:true,m:[],fx:[],ch:[],orb:[],shot:[],pw:{shield:0,phx:0},rs:0,hp:3,t:0,sp:0,rk:0,call:0,men:0,ban:null,z:Math.max(.6,1-.07*wIdx()),last:performance.now()});gRoster();
 if(G.ch.length)gBan(G.ch.length>1?'Your champions stand with you':G.ch[0].c.n+' stands with you');gHud();requestAnimationFrame(gLoop)}
function gEnd(msg,title){if(!G.on)return;G.on=false;const b=G.rs>G.best;gStore();$('#get').textContent=title;
 $('#gem').textContent=`${msg} You earned ${G.rs.toLocaleString()} this round${b?', your best yet':''}. Total score ${G.sc.toLocaleString()}.`;
 $('#gro').innerHTML=CHAMP.map(c=>GK>=c.k?`<span class="on"><b>${c.n}</b>${c.j}</span>`:`<span><b>Locked</b>${c.k} kills</span>`).join('');
 const n=nextUp();$('#gnx').textContent=`${GK.toLocaleString()} total kills. Next: ${n.n} in ${n.k-GK}.`;
 $('#gagain').hidden=!!restEnd&&restEnd-Date.now()<5000;if(title==='Rest over')$('#gagain').hidden=true;$('#gend').hidden=false}
function gClose(){if(G.on||G.dirty)gStore();G.on=false;$('#game').hidden=true}
function gHud(){$('#gs').textContent=G.sc.toLocaleString();const n=nextUp();$('#gw').textContent=`${WEP[wIdx()].n} · ${n.n} in ${n.k-GK} ${n.k-GK===1?'kill':'kills'}`;
 $('#gh').textContent='♥'.repeat(Math.max(0,G.hp))+'♡'.repeat(Math.max(0,3-G.hp));
 const b=$('#gcall'),r=G.call>=CALL;b.disabled=!r;b.textContent=r?'Call the phalanx':`Phalanx ${G.call}/${CALL}`}
function gSpawn(){const a=Math.random()*Math.PI*2,R=Math.hypot(G.W,G.H)/2/(G.z||1)+30,big=G.t>20&&Math.random()<.25;
 G.m.push({x:G.W/2+Math.cos(a)*R,y:G.H/2+Math.sin(a)*R,r:big?26:18,hp:big?2+Math.floor(G.t/45)+Math.floor(G.ch.length/2):1+(G.ch.length>3&&Math.random()<.4?1:0),v:Math.min(230,58+G.t*2.4)*(big?.7:1)*(0.8+Math.random()*.4),w:Math.random()*6})}
const near=(x,y,rg,skip)=>{let b=null,d=rg*rg;for(const m of G.m){if(m.dead||m===skip)continue;const q=(m.x-x)**2+(m.y-y)**2;if(q<d){d=q;b=m}}return b};
/* aim at the monster closest to the hero first, spread out when several champions are awake */
function pick(ch){const cx=G.W/2,cy=G.H/2;let b=null,s=1e9;for(const m of G.m){if(m.dead)continue;const d=Math.hypot(m.x-cx,m.y-cy);if(d>ch.c.rg+40)continue;const q=d+(G.ch.some(o=>o!==ch&&o.tg===m)?140:0);if(q<s){s=q;b=m}}return b}
function hurt(m,d,mine){if(m.dead)return;m.hp-=d;m.fl=.12;if(m.hp<=0)gKill(m,mine)}
function gKill(m,mine){if(m.dead)return;m.dead=1;const w0=wIdx(),b0=bless(),pts=(m.r>20?3:1)*(G.pw.gold>0?2:1);G.sc+=pts;G.rs+=pts;GK++;G.dirty=1;if(mine)G.rk++;if(G.men<=0)G.call=Math.min(CALL,G.call+1);
 if(G.fx.length<40)G.fx.push({x:m.x,y:m.y,t:0,k:'pop',r:m.r});
 const nw=[...CHAMP.filter(c=>c.k===GK).map(c=>`${c.n} the ${c.j} joins you`),...POW.filter(p=>p.k===GK).map(p=>`New power: ${p.n}`)];
 if(wIdx()>w0)nw.unshift('New weapon: '+WEP[wIdx()].n);if(bless()>b0)nw.push(`Blessing ${bless()}: champions grow stronger`);
 if(nw.length){gBan(nw[0]);if(nw[1])G.ban.nx=nw[1];gRoster();try{navigator.vibrate&&navigator.vibrate([60,40,60])}catch(e){}}
 const own=POW.filter(p=>GK>=p.k&&!(p.id==='heart'&&G.hp>=5)&&!(p.id==='phx'&&G.pw.phx)&&!(p.id==='haste'&&!G.ch.length));
 if(GK%9===0&&own.length&&G.orb.length<4)G.orb.push({x:m.x,y:m.y,p:own[Math.floor(Math.random()*own.length)],t:0});
 if(mine&&WEP[wIdx()].wave&&G.rk%10===0){G.fx.push({x:G.W/2,y:G.H/2,t:0,k:'wave',c:'#ff3b4e'});for(const o of G.m.slice())hurt(o,6)}}
function power(p){const cx=G.W/2,cy=G.H/2;gBan(`${p.n}: ${p.e}`);if(p.t)G.pw[p.id]=p.t;
 if(p.id==='heart')G.hp=Math.min(5,G.hp+1);if(p.id==='shield')G.pw.shield=3;if(p.id==='phx')G.pw.phx=1;
 if(p.id==='bolt')for(const m of G.m.filter(m=>!m.dead).sort((a,b)=>Math.hypot(a.x-cx,a.y-cy)-Math.hypot(b.x-cx,b.y-cy)).slice(0,8)){G.fx.push({x:m.x,y:m.y-260,x2:m.x,y2:m.y,t:0,k:'zap',c:p.c});hurt(m,5)}
 if(p.id==='tide'){G.fx.push({x:cx,y:cy,t:0,k:'wave',c:p.c});for(const m of G.m.slice()){const d=Math.hypot(m.x-cx,m.y-cy)||1;m.x+=(m.x-cx)/d*170;m.y+=(m.y-cy)/d*170;hurt(m,1)}}}
function strike(ch,m){const c=ch.c,d=cdmg(c);
 if(c.id==='bow'||c.id==='fire'){G.shot.push({x:ch.x,y:ch.y,m,d,c:c.c,f:c.id==='fire',t:0});return}
 if(c.id==='guard'){const cx=G.W/2,cy=G.H/2;G.fx.push({x:cx,y:cy,t:0,k:'ring',c:c.c,r:c.rg+20});for(const o of G.m.slice()){const q=Math.hypot(o.x-cx,o.y-cy)||1;if(q<c.rg+20){o.x+=(o.x-cx)/q*70;o.y+=(o.y-cy)/q*70;hurt(o,d)}}return}
 if(c.id==='storm'){let a=ch,t=m;for(let i=0;i<4&&t;i++){G.fx.push({x:a.x,y:a.y,x2:t.x,y2:t.y,t:0,k:'zap',c:c.c});hurt(t,d);a=t;t=near(a.x,a.y,150,a)}return}
 if(c.id==='giant'){G.fx.push({x:m.x,y:m.y,t:0,k:'ring',c:c.c,r:80});for(const o of G.m.slice())if(Math.hypot(o.x-m.x,o.y-m.y)<80)hurt(o,d);return}
 G.fx.push({x:m.x,y:m.y,t:0,k:'s',s:Math.random()<.5?1:-1,c:c.c});hurt(m,d)}
function gChamps(dt){const cx=G.W/2,cy=G.H/2,rt=rate();
 for(const ch of G.ch){const c=ch.c,a=ch.i/ch.of*Math.PI*2-Math.PI/2+G.t*.25,hx=cx+Math.cos(a)*74,hy=cy+Math.sin(a)*74;ch.cd-=dt*rt;
  if(ch.tg&&ch.tg.dead)ch.tg=null;if(!ch.tg&&ch.cd<=0)ch.tg=pick(ch);
  let tx=hx,ty=hy,v=260;const m=ch.tg;
  if(m&&c.v){tx=m.x;ty=m.y;v=c.v*Math.min(2,rt);if(Math.hypot(m.x-ch.x,m.y-ch.y)<m.r+20){strike(ch,m);ch.cd=c.cd;ch.tg=null}}
  else if(m){strike(ch,m);ch.cd=c.cd;ch.tg=null}
  const dx=tx-ch.x,dy=ty-ch.y,d=Math.hypot(dx,dy);if(d>1){const q=Math.min(d,v*dt);ch.x+=dx/d*q;ch.y+=dy/d*q}}
 for(const s of G.shot){s.t+=dt;if(s.m.dead){const n=near(s.x,s.y,160);if(!n){s.x+=0;s.dead=1;continue}s.m=n}
  const dx=s.m.x-s.x,dy=s.m.y-s.y,d=Math.hypot(dx,dy)||1,q=(s.f?420:640)*dt;s.a=Math.atan2(dy,dx);
  if(d<q+s.m.r){s.dead=1;if(s.f){G.fx.push({x:s.m.x,y:s.m.y,t:0,k:'ring',c:s.c,r:70});const X=s.m.x,Y=s.m.y;for(const o of G.m.slice())if(Math.hypot(o.x-X,o.y-Y)<70)hurt(o,s.d)}else hurt(s.m,s.d)}
  else{s.x+=dx/d*q;s.y+=dy/d*q}}
 G.shot=G.shot.filter(s=>!s.dead&&s.t<3)}
/* eight marble spearmen march out from the hero for six seconds */
function gCall(){if(!G.on||G.call<CALL)return;G.call=0;G.men=6;gBan('Stand with me!');G.fx.push({x:G.W/2,y:G.H/2,t:0,k:'wave',c:'#e0ab4a'});gHud()}
function gMen(dt){if(G.men<=0)return;G.men-=dt;const cx=G.W/2,cy=G.H/2,R=60+(6-G.men)/6*Math.hypot(G.W,G.H)/2.6;G.mr=R;for(const m of G.m){if(m.dead)continue;const d=Math.hypot(m.x-cx,m.y-cy);if(d<R+34&&d>R-60)hurt(m,9)}}
function gLoop(now){if(!G.on)return;const dt=Math.min(.05,Math.max(0,(now-G.last)/1000));G.last=now;G.dt=dt;G.t+=dt;
 for(const k of['slow','gold','haste','helm','sun'])if(G.pw[k]>0)G.pw[k]-=dt;
 const slow=G.pw.slow>0?.4:1,cx=G.W/2,cy=G.H/2;
 G.sp-=dt*slow;if(G.sp<=0){if(G.m.length<60)gSpawn();G.sp=Math.max(.2,1-G.t*.018)/(1+.3*G.ch.length)}
 {const tz=Math.max(.6,1-.07*wIdx()-.02*G.ch.length-Math.min(.1,G.rk*.004));G.z+=(tz-G.z)*Math.min(1,dt*1.2)}
 for(const m of G.m){if(m.fl>0)m.fl-=dt;const dx=cx-m.x,dy=cy-m.y,d=Math.hypot(dx,dy)||1;m.w+=dt*6;const v=G.pw.helm>0?0:m.v*slow;m.x+=dx/d*v*dt+Math.cos(m.w)*12*dt;m.y+=dy/d*v*dt+Math.sin(m.w)*12*dt;
  if(G.pw.sun>0&&d<120){m.brn=(m.brn||0)+dt;if(m.brn>.25){m.brn=0;hurt(m,2)}}
  if(!m.dead&&d<34){m.dead=1;if(G.pw.shield>0){G.pw.shield--;G.fx.push({x:cx,y:cy,t:0,k:'ring',c:'#7fd8ff',r:50})}else{G.hp--;G.fx.push({x:cx,y:cy,t:0,k:'hit'});try{navigator.vibrate&&navigator.vibrate(80)}catch(e){}
   if(G.hp<=0&&G.pw.phx){G.pw.phx=0;G.hp=2;gBan('The phoenix lifts you up');G.fx.push({x:cx,y:cy,t:0,k:'wave',c:'#ff8a2a'});for(const o of G.m.slice())hurt(o,9)}}}}
 gChamps(dt);gMen(dt);
 for(const o of G.orb){o.t+=dt;if(o.t>.7){const dx=cx-o.x,dy=cy-o.y,d=Math.hypot(dx,dy)||1;o.x+=dx/d*300*dt;o.y+=dy/d*300*dt;if(d<30){o.dead=1;power(o.p)}}}
 G.orb=G.orb.filter(o=>!o.dead);G.m=G.m.filter(m=>!m.dead);
 G.hu=(G.hu||0)-dt;if(G.hu<=0){G.hu=.12;gHud()}
 G.sv=(G.sv||0)-dt;if(G.sv<=0){G.sv=3;if(G.dirty)gStore()}
 if(G.hp<=0){gHud();gDraw();gEnd('The monsters got you, but you keep your score.','Round over');return}
 const left=restEnd?Math.ceil((restEnd-Date.now())/1000):0;
 $('#grt').textContent=left>0?Math.floor(left/60)+':'+pad(left%60):'0:00';
 if(restEnd&&left<=0){gHud();gDraw();gEnd('Time for your next set.','Rest over');return}
 gDraw();requestAnimationFrame(gLoop)}
function gDraw(){const c=$('#gc').getContext('2d'),W=G.W,H=G.H,cx=W/2,cy=H/2,TAU=Math.PI*2;c.setTransform(G.dpr,0,0,G.dpr,0,0);c.fillStyle=G.bg;c.fillRect(0,0,W,H);
 const z=G.z||1;c.setTransform(G.dpr*z,0,0,G.dpr*z,G.dpr*cx*(1-z),G.dpr*cy*(1-z));
 c.strokeStyle='rgba(224,171,74,.35)';c.lineWidth=2;c.beginPath();c.arc(cx,cy,34,0,TAU);c.stroke();
 if(G.pw.sun>0){c.strokeStyle='rgba(255,204,51,.8)';c.lineWidth=5;c.beginPath();c.arc(cx,cy,118+Math.sin(G.t*9)*4,0,TAU);c.stroke()}
 if(G.pw.shield>0){c.strokeStyle='#7fd8ff';c.lineWidth=3;c.beginPath();c.arc(cx,cy,40,0,TAU*G.pw.shield/3);c.stroke()}
 c.globalAlpha=G.pw.helm>0?.4:1;
 c.fillStyle=CH.hc;for(const[a,b,r]of(CH.hair==='curly'?[[-12,-10,9],[0,-15,10],[12,-10,9],[-15,0,7],[15,0,7],[-6,-18,7],[7,-18,7]]:CH.hair==='long'?[[-10,-10,8],[0,-13,9],[10,-10,8],[-13,2,6],[13,2,6],[-13,12,5],[13,12,5]]:CH.hair==='short'?[[-7,-9,6],[0,-11,6],[7,-9,6]]:CH.hair==='buzz'?[[0,-4,10.5]]:[])){c.beginPath();c.arc(cx+a,cy+b-4,r,0,TAU);c.fill()}
 c.fillStyle=(SKINS[CH.skin]||SKINS[2])[0];c.beginPath();c.ellipse(cx,cy,10,12,0,0,TAU);c.fill();
 c.fillStyle='#ffedc9';c.fillRect(cx-6,cy-2,4,2);c.fillRect(cx+2,cy-2,4,2);
 c.fillStyle=CH.hood;c.beginPath();c.moveTo(cx-18,cy+28);c.quadraticCurveTo(cx,cy+8,cx+18,cy+28);c.fill();c.globalAlpha=1;
 if(G.men>0){const s=sprite('call','#8e1a28');c.globalAlpha=Math.min(1,G.men);const n=16;for(let i=0;i<n;i++){const a=i/n*TAU+G.t*.3;c.drawImage(s,cx+Math.cos(a)*G.mr-30,cy+Math.sin(a)*G.mr-30,60,60)}c.globalAlpha=1}
 for(const m of G.m){const big=m.r>20;c.fillStyle=m.fl>0?'#fff':'#000';c.strokeStyle=big?'#ff3b4e':'#a8782a';c.lineWidth=2;c.beginPath();
  for(let i=0;i<=12;i++){const a=i/12*TAU,rr=m.r*(1+.15*Math.sin(a*3+m.w*2)),x=m.x+Math.cos(a)*rr,y=m.y+Math.sin(a)*rr;i?c.lineTo(x,y):c.moveTo(x,y)}c.closePath();c.fill();c.stroke();
  c.fillStyle=big?'#ff3b4e':'#ffd98f';c.beginPath();c.arc(m.x-m.r*.3,m.y-m.r*.15,m.r*.13+1,0,TAU);c.arc(m.x+m.r*.3,m.y-m.r*.15,m.r*.13+1,0,TAU);c.fill()}
 for(const h of G.ch){const q=h.c.id==='giant'?100:68;c.drawImage(sprite(h.c.id,h.c.c),h.x-q/2,h.y-q/2,q,q)}
 for(const s of G.shot){c.strokeStyle=s.c;c.fillStyle=s.c;if(s.f){c.beginPath();c.arc(s.x,s.y,8,0,TAU);c.fill()}else{c.lineWidth=3;c.beginPath();c.moveTo(s.x,s.y);c.lineTo(s.x-Math.cos(s.a||0)*18,s.y-Math.sin(s.a||0)*18);c.stroke()}}
 c.textAlign='center';c.textBaseline='middle';
 for(const o of G.orb){const r=17+Math.sin(G.t*8)*2;c.fillStyle='#17130d';c.strokeStyle=o.p.c;c.lineWidth=3;c.beginPath();c.arc(o.x,o.y,r,0,TAU);c.fill();c.stroke();c.fillStyle=o.p.c;c.font='700 17px sans-serif';c.fillText(o.p.s,o.x,o.y+1)}
 G.fx=G.fx.filter(f=>(f.t+=G.dt)<(f.k==='wave'?.6:.35));
 for(const f of G.fx){const k=Math.max(0,1-f.t/(f.k==='wave'?.6:.35));c.globalAlpha=k;
  if(f.k==='hit'){c.save();c.setTransform(G.dpr,0,0,G.dpr,0,0);c.globalAlpha=k*.5;c.fillStyle='#ff3b4e';c.fillRect(0,0,W,H);c.restore()}
  else if(f.k==='arc'){c.strokeStyle=f.c;c.lineWidth=6;c.beginPath();c.arc(f.x,f.y,f.r*(1-.4*k),-2.6,.6);c.stroke()}
  else if(f.k==='wave'){c.strokeStyle=f.c;c.lineWidth=10;c.beginPath();c.arc(f.x,f.y,40+(1-k)*Math.max(W,H),0,TAU);c.stroke()}
  else if(f.k==='ring'){c.strokeStyle=f.c;c.lineWidth=5;c.beginPath();c.arc(f.x,f.y,f.r*(1-.6*k),0,TAU);c.stroke()}
  else if(f.k==='pop'){c.strokeStyle='#e0ab4a';c.lineWidth=2;c.beginPath();for(let i=0;i<6;i++){const a=i/6*TAU,p=f.r+(1-k)*16;c.moveTo(f.x+Math.cos(a)*p*.7,f.y+Math.sin(a)*p*.7);c.lineTo(f.x+Math.cos(a)*p,f.y+Math.sin(a)*p)}c.stroke()}
  else if(f.k==='zap'){c.strokeStyle=f.c;c.lineWidth=3;c.beginPath();c.moveTo(f.x,f.y);for(let i=1;i<4;i++)c.lineTo(f.x+(f.x2-f.x)*i/4+(i%2?10:-10),f.y+(f.y2-f.y)*i/4+(i%2?-8:8));c.lineTo(f.x2,f.y2);c.stroke()}
  else{c.strokeStyle=f.c||'#fff';c.lineWidth=4;c.beginPath();c.moveTo(f.x-30,f.y+20*f.s);c.lineTo(f.x+30,f.y-20*f.s);c.stroke();c.strokeStyle='#ff3b4e';c.lineWidth=2;c.beginPath();c.moveTo(f.x-26,f.y-14);c.lineTo(f.x+26,f.y+14);c.stroke()}}
 c.globalAlpha=1;c.setTransform(G.dpr,0,0,G.dpr,0,0);
 if(G.ban){const b=G.ban;b.t+=G.dt;const k=b.t<1.5?1:Math.max(0,1-(b.t-1.5)/.3);if(k<=0)G.ban=b.nx?{t:0,txt:b.nx}:null;else{c.globalAlpha=k;c.fillStyle='rgba(24,19,14,.9)';c.fillRect(16,H*.2-26,W-32,52);c.strokeStyle='#e0ab4a';c.lineWidth=2;c.strokeRect(16,H*.2-26,W-32,52);c.fillStyle='#fff';let s=19;do{c.font=`700 ${s}px "Chakra Petch",sans-serif`}while(c.measureText(b.txt).width>W-52&&--s>12);c.fillText(b.txt,W/2,H*.2+1);c.globalAlpha=1}}
 c.textBaseline='alphabetic'}
$('#gc').addEventListener('pointerdown',e=>{if(!G.on)return;e.preventDefault();const r=$('#gc').getBoundingClientRect(),z=G.z||1,x=G.W/2+(e.clientX-r.left-G.W/2)/z,y=G.H/2+(e.clientY-r.top-G.H/2)/z,w=WEP[wIdx()],wr=w.r/z;
 let hits=[];
 if(w.area)hits=G.m.filter(m=>Math.hypot(m.x-x,m.y-y)<m.r+wr);
 else{let best=null,bd=1e9;for(const m of G.m){const d=Math.hypot(m.x-x,m.y-y);if(d<m.r+wr&&d<bd){bd=d;best=m}}
  if(best){hits=[best];if(w.two){const b=near(best.x,best.y,110,best);if(b)hits.push(b)}}}
 G.fx.push({x,y,t:0,k:w.area?'arc':'s',s:Math.random()<.5?1:-1,c:w.c,r:wr});
 for(const m of hits){if(w.two||w.area)G.fx.push({x:m.x,y:m.y,t:0,k:'s',s:1,c:w.c});hurt(m,w.d+Math.floor(bless()/5),true)}
 G.m=G.m.filter(m=>!m.dead);gHud()});
$('#gcall').onclick=gCall;$('#gagain').onclick=gStart;
document.addEventListener('visibilitychange',()=>{if(document.hidden&&G.dirty)gStore()});window.addEventListener('pagehide',()=>{if(G.dirty)gStore()});
$('#gx').onclick=gClose;$('#gback').onclick=gClose;
window.addEventListener('resize',()=>{if(!$('#game').hidden)gSize()});
$('#restBtn').onclick=()=>startRest(60,'Resting');
$('#rplus').onclick=()=>{if(restEnd)restEnd=Math.max(restEnd,Date.now())+30000;restTick()};
$('#rskip').onclick=()=>{restEnd=0;$('#rest').hidden=true};
$('#wsel').onchange=e=>{selT[view]=e.target.value;renderLog()};
$('#go').onclick=()=>{const s=ensure();if(!s.st&&view===today&&!s.done){let seen='';try{seen=localStorage.getItem('il1intro')||''}catch(e){}
 const start=()=>{s.st=Date.now();saveLog(view);renderLog()};
 if(seen!==today){try{localStorage.setItem('il1intro',today)}catch(e){}playIntro(start)}else start()}else finish()};
$('#replay').onclick=()=>playIntro(null,false);
$('#bossPrev').onclick=()=>playIntro(null,true);
/* fix a timer that was started too early or too late; logged sets are not touched. On blur, because the iPhone wheel reports every turn */
$('#stT').onblur=e=>{const s=LOGS[view],v=e.target.value;if(!s||!s.st||!/^\d\d:\d\d$/.test(v))return;const b=new Date(s.st),[h,m]=v.split(':').map(Number);if(b.getHours()===h&&b.getMinutes()===m)return;b.setHours(h,m,0,0);
 const end=s.done?s.en:Date.now(),bad=end&&+b>end;if(!bad){s.st=+b;if(s.done&&s.en)s.min=Math.max(1,Math.round((s.en-s.st)/60000));saveLog(view)}
 setTimeout(()=>{renderLog();renderHist()},0);$('#logMsg').textContent=bad?'That time is later than '+(s.done?'the end of the workout.':'now.'):'Start time changed to '+new Date(s.st).toLocaleTimeString([],{hour:'numeric',minute:'2-digit'})+'.'};
$('#reopen').onclick=()=>{const s=LOGS[view];if(s){s.done=false;$('#logMsg').textContent='';saveLog(view);renderLog();renderHist()}};

function save(){CY=null;S.u=Date.now();put('il1',S);render()}

document.addEventListener('click',e=>{
 const q=e.target.closest('[data-q]'),b=e.target.closest('[data-b]');
 if(q){const id=q.dataset.q;const d=S.days[view]||{t:typeOf(view),q:[]};const a=[...d.q];const i=a.indexOf(id);i<0?a.push(id):a.splice(i,1);S.days[view]={t:d.t,q:a};save()}
 if(b){const id=b.dataset.b,w=monday(view);const a=[...(S.weeks[w]||[])];const i=a.indexOf(id);i<0?a.push(id):a.splice(i,1);S.weeks[w]=a;save()}
});
$('#prev').onclick=()=>{view=addD(view,-1);render()};
$('#nxt').onclick=()=>{if(view<today){view=addD(view,1);render()}};

const VIEWS=['today','workout','meals','history','plan'];
function go(v,push=true){if(!VIEWS.includes(v))v='today';for(const x of VIEWS){document.getElementById('v-'+x).hidden=x!==v;const b=document.getElementById('t-'+x);b.classList.toggle('on',x===v);if(x===v)b.setAttribute('aria-current','page');else b.removeAttribute('aria-current')}if(push&&location.hash!=='#'+v){try{history.replaceState(null,'','#'+v)}catch(e){}}if(v==='workout')toCur();else $('main').scrollTop=0}
for(const x of VIEWS)document.getElementById('t-'+x).onclick=()=>{if(view!==today&&(x==='workout'||x==='today'||x==='meals')){view=today;render()}go(x)};
window.addEventListener('hashchange',()=>{if(location.hash==='#meals'&&view!==today){view=today;render()}go(location.hash.slice(1),false)});
/* ---- New player interview ---- */
let OB=null;
function obOpen(){OB={st:0,d:{name:'',ft:'',inch:'',wt:'',exp:'mid',goal:'muscle',lifts:{},ch:Object.assign({},CH)}};
 if(P)Object.assign(OB.d,JSON.parse(JSON.stringify(P)),{ch:Object.assign({},CH)});
 $('#ob').hidden=false;obDraw()}
function chips(k,opts){return `<div class="chp" role="group">${opts.map(([v,l])=>`<button type="button" class="ck${String(OB.d.ch[k])===String(v)?' on':''}" data-ck="${k}" data-cv="${v}">${l}</button>`).join('')}</div>`}
function sw(k,opts){return `<div class="chp" role="group">${opts.map(([v,l],i)=>`<button type="button" class="sw${String(OB.d.ch[k])===String(v)?' on':''}" data-ck="${k}" data-cv="${v}" aria-label="${l}" style="background:${k==='skin'?SKINS[v][0]:v}"></button>`).join('')}</div>`}
function obPrev(){const keep=CH;CH=OB.d.ch;chStyle();const h=`<svg viewBox="0 0 400 300" aria-label="Your character"><g transform="translate(0 -10)"><g transform="translate(10 0) scale(.72)">${heroArt()}</g><g transform="translate(205 0) scale(.72)">${flexArt(['biceps'],'fdb')}</g></g></svg>`;CH=keep;return h}
function obDraw(){const d=OB.d,n=OB.st;let h='';
 if(n===0)h=`<div class="i-note">New hero</div><h2>Every statue started as a block of stone.</h2><p class="mut">Answer a few questions and your plan, food targets and character are set up for you. No account and no photos.</p><label>What should we call you?<input id="obName" maxlength="20" autocomplete="nickname" value="${esc(d.name)}"></label>${P?'':'<button type="button" class="btn sm" id="obRes">I have a backup to restore</button>'}`;
 if(n===1)h=`<div class="i-note">Status check</div><h2>Your stats</h2><div class="r2"><label>Height (ft)<input id="obFt" inputmode="numeric" value="${esc(d.ft)}"></label><label>(in)<input id="obIn" inputmode="numeric" value="${esc(d.inch)}"></label></div><label>Body weight (lb)<input id="obWt" inputmode="decimal" value="${esc(d.wt)}"></label>
 <label>Age<select id="obAge"><option value="18">18 or older</option><option value="u18">Under 18</option></select></label>
 <label>How long have you lifted?<select id="obExp"><option value="new">Less than a year</option><option value="mid">1 to 3 years</option><option value="pro">More than 3 years</option></select></label>
 <label>Main goal<select id="obGoal"><option value="muscle">Build muscle</option><option value="recomp">Build muscle and lose some fat</option><option value="fat">Lose fat</option></select></label>`;
 if(n===2)h=`<div class="i-note">Power level</div><h2>Your usual weights</h2><p class="mut">For about 10 reps. Leave any blank if you're not sure and pick a weight in the gym instead.</p>${KEYL.map(([k,l])=>`<label>${l}<span class="lb"><input id="obL-${k}" inputmode="numeric" value="${esc(d.lifts[k]||'')}"><span>lb</span></span></label>`).join('')}`;
 if(n===3)h=`<div class="i-note">Character</div><h2>Make your hero</h2><div class="obpv">${obPrev()}</div>
 <h3>Hair</h3>${chips('hair',HAIRS)}<h3>Hair color</h3>${sw('hc',HCOL)}<h3>Skin tone</h3>${sw('skin',SKINS.map((s,i)=>[i,'Tone '+(i+1)]))}<h3>Beard</h3>${chips('beard',BEARDS)}<h3>Build</h3>${chips('build',BUILDS)}<h3>Hoodie</h3>${sw('hood',HOODS)}`;
 if(n===4)h=`<div class="i-note">Ready</div><h2>Your climb starts now${d.name?', '+esc(d.name):''}.</h2><p class="mut">You start at Level 1, Rank I. Your plan is Push, Pull, Legs, Arms, rest, repeat. ${d.teen?'Warm up, use weights you can control, and ask for a spotter on heavy sets.':`Your food targets: about ${nutFor(d).k.toLocaleString()} calories and ${nutFor(d).p} g protein a day.`}</p><div class="obpv">${obPrev()}</div>`;
 $('#obB').innerHTML=h+`<p class="oberr" id="obErr" aria-live="polite"></p>`;
 if(n===1){$('#obAge').value=d.teen?'u18':'18';$('#obExp').value=d.exp;$('#obGoal').value=d.goal}
 $('#obBack').hidden=n===0;$('#obNext').textContent=n===4?'Begin':'Next';
 $('#obDots').innerHTML=[0,1,2,3,4].map(i=>`<i class="${i<=n?'on':''}"></i>`).join('');
 $('#ob').scrollTop=0}
function nutFor(d){if(d.n)return d.n;const k=P;P={wt:d.wt,goal:d.goal};const r=nut();P=k;return r}
function obRead(){const d=OB.d,v=id=>{const e=document.getElementById(id);return e?e.value.trim():''};
 if(OB.st===0){d.name=v('obName').slice(0,20);if(!d.name){$('#obErr').textContent='Type a name to continue.';return false}}
 if(OB.st===1){d.ft=v('obFt');d.inch=v('obIn');d.wt=v('obWt');d.teen=v('obAge')==='u18';d.exp=v('obExp');d.goal=v('obGoal');if(!(+d.wt>60&&+d.wt<500)){$('#obErr').textContent='Enter your body weight in pounds.';return false}if(d.teen&&d.goal==='fat')d.goal='recomp'}
 if(OB.st===2)for(const[k]of KEYL){const x=+v('obL-'+k);if(x>0&&x<2000)d.lifts[k]=Math.round(x);else delete d.lifts[k]}
 return true}
function obDone(){const d=OB.d;$('#ob').hidden=true;
 P=Object.assign({},JSON.parse(JSON.stringify(d)),{u:Date.now()});CH=Object.assign({},CH0,P.ch);OB=null;
 put('il1me',P);
 applyPlayer();render();if(!S.u)save()}
$('#obNext').onclick=()=>{if(!obRead())return;if(OB.st===4)obDone();else{OB.st++;obDraw()}};
$('#obBack').onclick=()=>{obRead();if(OB.st>0){OB.st--;obDraw()}};
$('#obB').addEventListener('click',e=>{const b=e.target.closest('[data-ck]');if(!b)return;const k=b.dataset.ck;let v=b.dataset.cv;if(k==='skin')v=+v;OB.d.ch[k]=v;obDraw()});

/* ---- Meals: foods with [name, calories, protein, how to write an amount, weekly buying line] per unit ---- */
const frac=x=>{const w=Math.floor(x+.01),f={0:'',25:'¼',5:'½',75:'¾'}[String(Math.round((x-w)*4)/4).slice(2)]||'';return(w||!f?w:'')+f},up=Math.ceil,cups=(x,n)=>frac(x)+(x>1?' cups ':' cup ')+n,lbs=x=>frac(up(x*2-.1)/2)+' lb';
const FOOD={
eggs:[1,72,6.3,x=>x+' eggs',w=>`Eggs: ${w}`],
butter:[1,34,0,x=>x+' tsp butter',()=>'Butter: 1 pack'],
spinach:[1,7,.9,x=>x>1?x+' handfuls of spinach':'a handful of spinach',w=>`Spinach: ${up(w/10)} bag${w>10?'s':''} (10 oz), or frozen`],
oats:[.25,300,10,x=>cups(x,'oats, dry'),w=>`Oats: ${frac(w)} cups, 1 canister`],
milk:[.25,122,8,x=>cups(x,'milk'),w=>`Milk: ${w>18?up(w/16)+' gallons':w>8?'1 gallon':'half a gallon'}`],
pb:[1,95,3.5,x=>x+' tbsp peanut butter',()=>'Peanut butter: 1 jar'],
banana:[1,105,1.3,x=>x>1?x+' bananas':'1 banana',w=>`Bananas: ${w}`],
bread:[1,80,3,x=>x+' slices of bread, toasted',w=>`Bread: ${up(w/20)>1?up(w/20)+' loaves':'1 loaf'}`],
yogurt:[.25,130,23,x=>cups(x,'plain Greek yogurt'),w=>`Plain Greek yogurt: ${up(w/4)} tub${w>4?'s':''} (32 oz)`],
fruit:[.25,80,1,x=>cups(x,'frozen fruit'),w=>`Frozen fruit: ${up(w/3.5)} bag${w>3.5?'s':''} (1 lb)`],
honey:[1,64,0,x=>x+' tbsp honey',()=>'Honey: 1 bottle'],
syrup:[1,52,0,x=>x+' tbsp syrup',()=>'Pancake syrup: 1 bottle'],
pancake:[1,90,2.5,x=>x>1?x+' medium pancakes':'1 medium pancake',w=>`Pancake mix, or frozen pancakes: ${w} pancakes`],
chicken:[1,47,8.8,x=>x+' oz cooked chicken breast',w=>`Chicken breast: about ${lbs(w*4/3/16)} raw`],
rice:[.25,205,4.3,x=>cups(x,'cooked white rice'),w=>`White rice: about ${lbs(w*.145)} dry`],
tuna:[1,110,25,x=>x>1?x+' cans of tuna':'1 can of tuna',w=>`Canned tuna: ${w} cans (5 oz)`],
beef:[1,61,7.4,x=>x+' oz cooked lean ground beef',w=>`Lean ground beef (90/10): about ${lbs(w*4/3/16)} raw`],
potato:[.5,280,7.5,x=>x>1?frac(x)+' large potatoes':frac(x)+' large potato',w=>`Large potatoes: ${up(w)}`],
whey:[1,120,24,x=>x>1?x+' scoops of whey':'1 scoop of whey',w=>`Whey: ${w} scoops`]};
const EAT=[
{id:'m1',o:[
 {n:'Eggs and peanut butter oats',m:10,i:{eggs:3,butter:1,spinach:1,oats:.5,milk:1,pb:1,banana:1},s:['Microwave the oats and milk in a big bowl for 2 minutes. Stir halfway.','Melt the butter in a pan on medium. Cook the spinach for 1 minute until it wilts.','Pour in the beaten eggs and stir slowly until just set, about 2 minutes.','Top the oats with peanut butter and sliced banana.']},
 {n:'Eggs on toast and a yogurt bowl',m:8,i:{eggs:3,butter:1,bread:2,yogurt:1,fruit:.5,honey:1},s:['Thaw the fruit in the microwave for 45 seconds.','Fry or scramble the eggs in the butter while the bread toasts.','Mix the yogurt, fruit and honey in a bowl.']},
 {n:'Pancakes and eggs',m:12,i:{pancake:3,eggs:3,butter:1,syrup:1,milk:1},s:['Mix the batter and cook the pancakes on medium. Flip when the top bubbles.','Scramble the eggs in the butter in the same pan.','Have the milk on the side.']}]},
{id:'m2',o:[
 {n:'Chicken and rice bowl',m:25,i:{chicken:6,rice:1.5,spinach:1},s:['Start the rice first: 1 part rice, 2 parts water, covered on low for 18 minutes.','Season the chicken with salt, pepper, garlic powder and paprika.','Air-fry at 380°F for 14 to 18 minutes, or pan-cook 6 to 7 minutes a side, until the middle reads 165°F.','Rest it 5 minutes, slice it, and stir the spinach into the hot rice.']},
 {n:'Tuna rice bowl',day:1,m:5,i:{tuna:2,rice:1.5,yogurt:.25,spinach:1},s:['Use light tuna, and have this 2 or 3 days a week at most because of the mercury.','Drain the tuna. Mix it with the yogurt, salt, pepper and a squeeze of lemon or hot sauce.','Reheat cooked rice until it steams.','Stir in the spinach and put the tuna on top.']},
 {n:'Burrito bowl, eating out',day:1,out:1,k:745,p:75,s:['Order double chicken, white rice, black beans, fajita veggies and salsa.','Skip the sour cream and chips, and go light on cheese.']}]},
{id:'m3',o:[
 {n:'Pancakes and a banana',m:8,i:{pancake:2,syrup:1,banana:1},s:['Cook 2 pancakes, or toast frozen ones.','Add the syrup and eat the banana with it. Keep it light so your stomach feels fine.']},
 {n:'Honey toast and a banana',m:3,i:{bread:2,honey:1,banana:1},s:['Toast the bread and spread the honey.','Slice the banana on top.']},
 {n:'Banana oats',m:4,i:{oats:.5,banana:1,honey:1},s:['Microwave the oats with 1 cup of water for 2 minutes.','Mash in the banana and honey.']}]},
{id:'m4',o:[
 {n:'Whey shake and yogurt with fruit',m:3,i:{whey:1,milk:1,yogurt:1,fruit:.5},s:['Shake the whey with the milk.','Stir the fruit into the yogurt. Leave the fruit in the fridge from the morning so it thaws.']},
 {n:'Banana smoothie',m:4,i:{whey:1,milk:1,banana:1,yogurt:.5,fruit:.25},s:['Put everything in a blender with a few ice cubes.','Blend for 40 seconds.']}]},
{id:'m5',o:[
 {n:'Ground beef, potato and spinach',m:25,i:{beef:6,potato:1,spinach:2},s:['Cut the potato into chunks, season it, and air-fry at 400°F for 20 minutes. Or microwave it whole for 8 minutes with fork holes.','Brown the beef on medium-high for 7 to 8 minutes, breaking it up, until no pink is left (160°F). Drain it.','Cook the spinach in the same pan for 1 minute with garlic powder and salt.']},
 {n:'Beef and rice bowl',m:15,i:{beef:6,rice:1.25,spinach:1},s:['Brown the beef for 7 to 8 minutes until no pink is left (160°F). Drain it.','Add garlic powder, soy sauce and a little honey if you like.','Serve on hot rice with the spinach stirred in.']},
 {n:'Chicken and mashed potato',m:25,i:{chicken:6,potato:1,butter:1,milk:.25,spinach:1},s:['Boil the potato in chunks for 15 minutes, then mash it with the butter and milk.','Cook the chicken until the middle reads 165°F.','Wilt the spinach in the chicken pan.']},
 {n:'Grilled chicken plate, eating out',day:1,out:1,k:600,p:43,s:['Order grilled chicken, half rice and half vegetables.','Skip anything breaded, fried or in sweet sauce.']}]}];
const HM=/^([01]\d|2[0-3]):(00|30)$/;
function eClean(o){const r={tr:'17:00',pick:{},out:{},got:[]};if(!isO(o))return r;if(typeof o.tr==='string'&&HM.test(o.tr))r.tr=o.tr;
 for(const m of EAT){const a=isO(o.pick)?o.pick[m.id]:0,b=isO(o.out)?o.out[m.id]:null;if(Number.isInteger(a)&&m.o[a]&&!m.o[a].day)r.pick[m.id]=a;if(Array.isArray(b)&&DAY.test(b[0])&&Number.isInteger(b[1])&&m.o[b[1]]&&m.o[b[1]].day)r.out[m.id]=[b[0],b[1]]}
 if(Array.isArray(o.got))r.got=Object.keys(FOOD).filter(k=>o.got.includes(k));return r}
let ES=eClean(null);try{ES=eClean(JSON.parse(localStorage.getItem('il1eat')||'null'))}catch(e){}
const eSave=()=>{put('il1eat',ES);renderMeals()},FO={},clock=m=>{m=(m+1440)%1440;const h=Math.floor(m/60);return(h%12||12)+':'+pad(m%60)+(h<12?' AM':' PM')};
/* meal times in minutes, built around the time you train (about an hour in the gym) */
function eatTimes(){const[h,m]=ES.tr.split(':').map(Number),T=h*60+m;
 if(T<600)return{m3:T-45,m4:T+75,m1:T+165,m2:T+165<660?750:T+345,m5:1140};
 if(T<840)return{m1:Math.min(480,T-195),m3:T-75,m4:T+75,m2:T+195,m5:1200};
 return{m1:480,m2:Math.min(750,T-195),m3:T-75,m4:T+75,m5:Math.max(1200,T+150)}}
/* 'day' meals count for one day only; the others stay picked and fill the shopping list */
const pickOf=m=>{const d=ES.out[m.id];return d&&d[0]===today?d[1]:ES.pick[m.id]||0};
const size=(i,f)=>{const r={};for(const k in i){const u=FOOD[k][0];r[k]=Math.max(u,Math.round(i[k]*f/u)*u)}return r};
const macro=(o,f)=>{if(o.out)return[o.k,o.p];const s=size(o.i,f);let a=0,b=0;for(const k in s){a+=s[k]*FOOD[k][1];b+=s[k]*FOOD[k][2]}return[Math.round(a/10)*10,Math.round(b)]};
/* the lean-gain step starts in week 7 for a plan of your own */
function eatTarget(){const n=nut();if(!n)return null;return P.own&&today>=addD(S.start,42)?n.k2:n.k}
function eatScale(k){if(!k)return 1;const sum=f=>EAT.reduce((a,m)=>a+macro(m.o[ES.pick[m.id]||0],f)[0],0);if(Math.abs(sum(1)-k)<=100)return 1;
 let b=1,d=1e9;for(let f=.5;f<=2;f+=.02){const x=Math.abs(sum(f)-k);if(x<d){d=x;b=f}}return b}
const fold=(id,sum,body,cls)=>`<details class="acc ${cls||''}" data-fo="${id}"${FO[id]?' open':''}><summary>${sum}</summary>${body}</details>`;
function renderMeals(){
 const teen=!!(P&&P.teen),t=typeOf(today),train=isTrain(t),dq=done(today),T=eatTimes(),target=eatTarget(),f=eatScale(target),list=[...EAT].sort((a,b)=>T[a.id]-T[b.id]);
 const nm=m=>({m1:'Breakfast',m2:'Lunch',m3:train?'Before training':'Snack',m4:train?'After training':'Second snack',m5:'Dinner'})[m.id];
 const now=new Date(),mins=now.getHours()*60+now.getMinutes(),left=list.filter(m=>!dq.includes(m.id)),next=left.find(m=>T[m.id]>=mins-60)||left[0];
 if(next&&FO.m===undefined){FO.m=1;FO['e-'+next.id]=1}
 $('#mlN').textContent=next?`Next: ${nm(next).toLowerCase()} at ${clock(T[next.id])}`:'All five meals eaten today.';
 let K=0,G=0;const cards=list.map(m=>{const i=pickOf(m),o=m.o[i],[k,p]=macro(o,f),e=dq.includes(m.id);K+=k;G+=p;
  const amt=o.out?'':`<ul>${Object.entries(size(o.i,f)).map(([x,a])=>`<li>${teen?esc(FOOD[x][3](FOOD[x][0]).replace(/^[\d¼½¾]+ (cups? |oz |tbsp |tsp )?|^a /,'')):esc(FOOD[x][3](a))}</li>`).join('')}</ul>`;
  return`<div class="mlr${e?' done':''}"><button class="ck" type="button" data-q="${m.id}" aria-pressed="${e}" aria-label="${nm(m)} eaten">${check}</button>${fold('e-'+m.id,`<span><small>${clock(T[m.id])} · ${nm(m)}</small>${o.n}</span>`,
   `${teen?'':`<p class="mk"><b>${p} g</b> protein · ${k} calories</p>`}${amt?`<h4>What you need</h4>${amt}`:''}<h4>${o.out?'What to order':`How to make it <small>about ${o.m} min</small>`}</h4><ol>${o.s.map(x=>`<li>${x}</li>`).join('')}</ol><h4>Have something else</h4><div class="chips">${m.o.map((x,j)=>`<button type="button" class="chip${j===i?' on':''}" data-mp="${m.id}-${j}" aria-pressed="${j===i}">${x.n}</button>`).join('')}</div>`,'in')}</div>`}).join('');
 $('#mealL').innerHTML=cards;
 $('#mlT').hidden=teen;$('#mlT').innerHTML=`<b>${K.toLocaleString()}</b> calories and <b>${G} g</b> protein from these meals${target?`. Your target is ${target.toLocaleString()}`:''}.`;
 $('#mlW').textContent=!P||!P.own||!nut()?'':today<addD(S.start,42)?`From ${short(addD(S.start,42))} your target goes up to ${nut().k2.toLocaleString()} calories, and these amounts go up with it.`:'';
 if(document.activeElement!==$('#mlTr'))$('#mlTr').value=ES.tr;
 const sum={};for(const m of EAT){const s=size(m.o[ES.pick[m.id]||0].i,f);for(const k in s)sum[k]=(sum[k]||0)+s[k]*7}
 for(const m of EAT){const o=m.o[pickOf(m)];if(o.day&&o.i&&o.i.tuna)sum.tuna=size(o.i,f).tuna}
 $('#shop').innerHTML=Object.keys(FOOD).filter(k=>sum[k]).map(k=>{const g=ES.got.includes(k),l=FOOD[k][4](sum[k]),x=l.split(': ');return`<li class="q${g?' done':''}"><button class="ck" type="button" data-got="${k}" aria-pressed="${g}" aria-label="${esc(x[0])} bought">${check}</button><div class="qn">${esc(x[0])}${teen?'':`<span class="qd">${esc(x[1])}</span>`}</div></li>`}).join('');
}
$('#mlTr').innerHTML=Array.from({length:33},(_,i)=>{const m=300+i*30;return`<option value="${pad(Math.floor(m/60))}:${pad(m%60)}">${clock(m)}</option>`}).join('');
$('#mlTr').onchange=e=>{if(HM.test(e.target.value)){ES.tr=e.target.value;eSave()}};
$('#shopX').onclick=()=>{ES.got=[];eSave()};
$('#v-meals').addEventListener('click',e=>{const a=e.target.closest('[data-mp]'),g=e.target.closest('[data-got]');
 if(a){const[id,j]=a.dataset.mp.split('-'),m=EAT.find(x=>x.id===id);if(!m||!m.o[+j])return;if(m.o[+j].day)ES.out[id]=[today,+j];else{delete ES.out[id];ES.pick[id]=+j}eSave()}
 if(g){const k=g.dataset.got,i=ES.got.indexOf(k);i<0?ES.got.push(k):ES.got.splice(i,1);eSave()}});
/* folds that are drawn again keep the state you left them in */
document.addEventListener('toggle',e=>{const k=e.target.dataset&&e.target.dataset.fo;if(k)FO[k]=e.target.open?1:0},true);

/* today's workout may have been opened before the plan changed: add what is new, drop moved exercises nobody touched */
{const L=LOGS[today];if(L&&!L.done&&L.pv!==7&&W[L.t]&&L.ex){const fr=newSession(today,L.t).ex,has=n=>L.ex.some(e=>base(e.n)===base(n)),moved=/^(Face pull, rope \(warm-up\)|Cable lateral raise|Dumbbell shrug|Back extension|Russian twists|Hanging leg raise|Cable crunch)$/;
 if(L.t==='AR')for(const e of L.ex)if(e.n==='Cable crunch (optional)')e.n='Cable crunch';
 L.ex=L.ex.filter(e=>!moved.test(e.n)||fr.some(f=>f.n===e.n)||e.sets.some(x=>filled(x)||x[2]));for(const e of L.ex)if(e.n==='Assisted pull-up'&&!e.sets.some(x=>filled(x)||x[2]))e.n='Pull-up';
 for(const e of fr)if(!has(e.n)&&!(e.n==='Pull-up'&&has('Assisted pull-up')))L.ex.push(e);for(const e of L.ex)if(e.k==='w'&&W[L.t].ex.some(x=>x[0]===e.n))while(e.sets.length>planSets(L.t,e.n)&&!filled(e.sets[e.sets.length-1])&&!e.sets[e.sets.length-1][2])e.sets.pop();for(const e of L.ex)if(e.k==='w'&&W[L.t].ex.some(x=>x[0]===e.n)&&!e.sets.every(x=>x[2]))while(e.sets.length<planSets(L.t,e.n))e.sets.push(['','',0]);L.pv=7;saveLog(today)}}
$('#editMe').onclick=()=>{obOpen();OB.st=3;obDraw()};
applyPlayer();render();

{const h=location.hash.slice(1);go(VIEWS.includes(h)?h:(isTrain(typeOf(today))&&!(LOGS[today]&&LOGS[today].done)?'workout':'today'),false)}

/* ---- Backup and restore: a file the player keeps, nothing is sent anywhere ---- */
const str=(v,n)=>(v===null||v===undefined?'':String(v)).slice(0,n);
const num=(v,lo,hi,d)=>typeof v==='number'&&isFinite(v)?Math.min(hi,Math.max(lo,v)):d;
const smap=(o,n,len)=>{const r={};if(isO(o))for(const k of Object.keys(o).slice(0,n))if(typeof o[k]==='string')r[str(k,90)]=str(o[k],len);return r};
function cleanCh(c){const o=Object.assign({},CH0),ok=(l,v)=>l.some(x=>x[0]===v);if(!isO(c))return o;
 if(ok(HAIRS,c.hair))o.hair=c.hair;if(ok(HCOL,c.hc))o.hc=c.hc;if(SKINS[c.skin]&&Number.isInteger(c.skin))o.skin=c.skin;
 if(ok(BEARDS,c.beard))o.beard=c.beard;if(ok(BUILDS,c.build))o.build=c.build;if(ok(HOODS,c.hood))o.hood=c.hood;return o}
function cleanBackup(b){
 if(!isO(b)||b.kind!=='gym-backup'||b.v!==1||!isO(b.state))throw 0;
 const s={start:DAY.test(b.state.start)&&b.state.start>'2020-01-01'&&b.state.start<=today?b.state.start:today,split:5,days:{},weeks:{},trials:[],u:Date.now()};
 if(isO(b.state.days))for(const d in b.state.days){const x=b.state.days[d];if(DAY.test(d)&&isO(x)&&Array.isArray(x.q))s.days[d]={t:known(x.t)?x.t:'REC',q:[...new Set(x.q.filter(i=>typeof i==='string'&&Object.hasOwn(Q,i)))]}}
 if(isO(b.state.weeks))for(const d in b.state.weeks)if(DAY.test(d)&&Array.isArray(b.state.weeks[d]))s.weeks[d]=[...new Set(b.state.weeks[d].filter(i=>typeof i==='string'&&Object.hasOwn(B,i)))];
 if(Array.isArray(b.state.trials))s.trials=RANKS.map(r=>r.r).filter(r=>r!=='E'&&b.state.trials.includes(r));
 const l={};
 if(isO(b.logs))for(const d in b.logs){const x=b.logs[d];if(!DAY.test(d)||!isO(x)||!known(x.t)||!Array.isArray(x.ex))continue;
  l[d]={d,t:x.t,st:num(x.st,0,9e15,null),en:num(x.en,0,9e15,null),done:x.done===true,...([3,4,5,6,7].includes(x.pv)?{pv:x.pv}:{}),min:num(x.min,0,1440,null),u:num(x.u,0,9e15,0),
   ex:x.ex.filter(e=>isO(e)&&Array.isArray(e.sets)).slice(0,60).map(e=>{const o={n:str(e.n,80),k:e.k==='t'?'t':'w',sets:e.sets.filter(Array.isArray).slice(0,40).map(y=>{const z=[str(y[0],12),str(y[1],12),y[2]?1:0];if(y[3])z.push(1);return z})};
    if([1,2,3,4,5].includes(e.f))o.f=e.f;if(e.tg)o.tg=str(e.tg,90);return o})}}
 let p=null;const m=b.player;
 if(isO(m)){p={name:str(m.name,20),ft:str(m.ft,3),inch:str(m.inch,4),wt:str(m.wt,6),exp:['new','mid','pro'].includes(m.exp)?m.exp:'mid',goal:['muscle','recomp','fat'].includes(m.goal)?m.goal:'muscle',teen:m.teen===true,lifts:{},ch:cleanCh(m.ch),u:Date.now()};
  if(isO(m.lifts))for(const[k]of KEYL){const x=num(+m.lifts[k],1,2000,0);if(x)p.lifts[k]=Math.round(x)}
  if(m.own===true){p.own=true;p.tg=smap(m.tg,120,90);p.tr=smap(m.tr,10,300);if(isO(m.n)&&['k','p','f','c','w','k2'].every(k=>typeof m.n[k]==='number'&&isFinite(m.n[k])))p.n={k:m.n.k,p:m.n.p,f:m.n.f,c:m.n.c,w:m.n.w,k2:m.n.k2}}}
 return{s,l,p,kills:Math.round(num(b.kills,0,1e7,0)),best:Math.round(num(b.best,0,1e7,0)),score:Math.round(num(b.score,0,1e9,num(b.best,0,1e7,0))),quiz:isO(b.quiz)?qClean(b.quiz):null,eat:isO(b.eat)?eClean(b.eat):null}}
const lastBk=()=>{try{return localStorage.getItem('il1bk')||''}catch(e){return''}};
function bkLine(){const l=lastBk();$('#bkL').textContent=l?'Last backup: '+nice(l)+'.':'No backup yet.'}
function bkNudge(){const l=lastBk(),n=Object.values(LOGS).filter(x=>x&&x.done).length;return n>=5&&(!l||l<addD(today,-14))?' It has been a while since your last backup. You can make one in the History tab.':''}
async function backUp(){
 const t=JSON.stringify({kind:'gym-backup',v:1,saved:today,state:S,logs:LOGS,player:P,kills:GK,best:G.best,score:G.sc,quiz:QS,eat:ES}),name='mortal-to-myth-backup-'+today;
 const say=m=>{$('#bkM').textContent=m},ok=()=>{put('il1bk',today);bkLine();say('Backup made. Keep the file somewhere safe, like iCloud Drive.')};
 let f=null;for(const[x,m]of[['.json','application/json'],['.txt','text/plain']]){try{const c=new File([t],name+x,{type:m});if(navigator.canShare&&navigator.canShare({files:[c]})){f=c;break}}catch(e){}}
 if(f&&TOUCH){try{await navigator.share({files:[f]});ok();return}catch(e){if(e&&e.name==='AbortError'){say('Backup cancelled.');return}}}
 const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([t],{type:'application/json'}));a.download=name+'.json';document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),30000);ok()}
async function restore(file){
 let r=null;try{if(file.size>2e7)throw 0;r=cleanBackup(JSON.parse(await file.text()))}catch(e){const m='That file is not a backup from this app. Nothing was changed.';$('#bkM').textContent=m;const o=$('#obErr');if(o)o.textContent=m;return}
 const has=P||Object.keys(LOGS).length||Object.keys(S.days).length;
 if(has&&!confirm('Replace everything saved on this phone with this backup?'))return;
 const old=['il1','il1logs','il1me'].map(k=>[k,localStorage.getItem(k)]);
 if(!(put('il1',r.s)&&put('il1logs',r.l)&&(r.p?put('il1me',r.p):(localStorage.removeItem('il1me'),true)))){for(const[k,v]of old)try{v===null?localStorage.removeItem(k):localStorage.setItem(k,v)}catch(e){}$('#bkM').textContent='The backup did not fit on this phone. Nothing was changed.';return}
 put('il1kills',String(r.kills));put('il1best',String(r.best));put('il1score',String(r.score));if(r.quiz)put('il1quiz',r.quiz);if(r.eat)put('il1eat',r.eat);put('il1msg','Backup restored.');
 history.replaceState(null,'','#history');location.reload()}
const TOUCH=matchMedia('(pointer: coarse)').matches;
$('#bkUp').onclick=backUp;$('#bkIn').onclick=()=>$('#bkF').click();
$('#bkF').onchange=e=>{const f=e.target.files[0];e.target.value='';if(f)restore(f)};
$('#obB').addEventListener('click',e=>{if(e.target.closest('#obRes'))$('#bkF').click()});
bkLine();
try{const m=localStorage.getItem('il1msg');if(m){$('#bkM').textContent=m;localStorage.removeItem('il1msg')}}catch(e){}

/* ---- RCAL practice: multiple choice for the rest between sets, and a full timed exam. Questions come from lock.js. ---- */
const QA=[['care','Quality of care',25],['life','Quality of life',25],['setting','Care setting',10],['money','Financial',5],['risk','Risk',5],['reg','Regulatory',5]];
const QB=Array.isArray(window.QUIZ)&&window.QUIZ.length?window.QUIZ:null,QM=new Map((QB||[]).map(q=>[q.id,q])),QMIN=90*60;
const QID=/^(care|life|setting|money|risk|reg)\d{1,3}$/,area=id=>id.replace(/\d+$/,''),aName=id=>(QA.find(a=>a[0]===area(id))||['',''])[1];
const qSets=QB?[...new Set(QB.map(q=>q.s||1))].sort():[],setOf=e=>(QM.get(e.q[0])||{}).s||1;
/* pk: exams left open in the other sets. a: id -> [tries, right, last one right, counter]; ex: the open exam; h: finished exams */
function qClean(o){const r={v:1,n:0,a:{},ex:null,pk:[],h:[]};if(!isO(o))return r;const N=(x,a,b)=>Math.round(num(x,a,b,a)),okid=i=>typeof i==='string'&&QID.test(i)&&(!QB||QM.has(i));
 r.n=N(o.n,0,1e7);
 if(isO(o.a))for(const i of Object.keys(o.a).slice(0,2000)){const x=o.a[i];if(okid(i)&&Array.isArray(x))r.a[i]=[N(x[0],0,1e6),N(x[1],0,1e6),x[2]?1:0,N(x[3],0,1e7)]}
 const ex1=e=>isO(e)&&Array.isArray(e.q)&&e.q.length>0&&e.q.length<=200&&e.q.every(okid)&&Array.isArray(e.o)&&Array.isArray(e.c)&&e.o.length===e.q.length&&e.c.length===e.q.length&&e.o.every(s=>typeof s==='string'&&[...s].sort().join('')==='0123')?
  {q:[...e.q],o:[...e.o],c:e.c.map(c=>[0,1,2,3].includes(c)?c:-1),p:N(e.p,0,e.q.length-1),t:N(e.t,0,QMIN)}:null;
 r.ex=ex1(o.ex);if(Array.isArray(o.pk))for(const e of o.pk.slice(0,20)){const x=ex1(e);if(x&&(!r.ex||setOf(x)!==setOf(r.ex))&&!r.pk.some(y=>setOf(y)===setOf(x)))r.pk.push(x)}
 if(Array.isArray(o.h))for(const h of o.h.slice(-30)){if(!isO(h)||!DAY.test(h.d)||!isO(h.a))continue;const a={};for(const[k]of QA)if(Array.isArray(h.a[k]))a[k]=[N(h.a[k][0],0,200),N(h.a[k][1],0,200)];
  r.h.push({d:h.d,s:N(h.s,1,99),ok:N(h.ok,0,200),n:N(h.n,0,200),t:N(h.t,0,QMIN),a,m:(Array.isArray(h.m)?h.m:[]).filter(x=>Array.isArray(x)&&okid(x[0])).slice(0,200).map(x=>[x[0],[1,2,3].includes(x[1])?x[1]:-1])})}
 return r}
let QS=qClean(null);try{QS=qClean(JSON.parse(localStorage.getItem('il1quiz')||'null'))}catch(e){}
const qSave=()=>put('il1quiz',QS);
const QZ={on:false,v:'home',cur:null,r:false,last:0,sv:0,rv:false};
const shuf=a=>{for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
const mmss=s=>Math.floor(s/60)+':'+pad(s%60),pct=(a,b)=>b?Math.round(a/b*100):0,plural=(n,w)=>n+' '+w+(n===1?'':'s');
function qMark(id,right){const x=QS.a[id]||[0,0,0,0];QS.n++;QS.a[id]=[x[0]+1,x[1]+(right?1:0),right?1:0,QS.n]}
/* a missed question comes back after 6 others; then new ones; then the ones seen longest ago */
function qPick(){const cur=QZ.cur&&QZ.cur.id,l=QB.filter(q=>q.id!==cur),due=l.filter(q=>{const x=QS.a[q.id];return x&&!x[2]&&QS.n-x[3]>=6}).sort((a,b)=>QS.a[a.id][3]-QS.a[b.id][3]);
 const nw=l.filter(q=>!QS.a[q.id]);let q;
 if(due.length&&(!QZ.rv||!nw.length)){q=due[0];QZ.rv=true}
 else{QZ.rv=false;q=nw.length?nw[Math.floor(Math.random()*nw.length)]:shuf([...l].sort((a,b)=>QS.a[a.id][3]-QS.a[b.id][3]).slice(0,12))[0]}
 QZ.cur={id:q.id,o:shuf([0,1,2,3]),c:-1}}
function qOpen(v){if(!QB)return;QZ.on=true;QZ.r=restEnd>Date.now();QZ.last=Date.now();$('#qz').hidden=false;
 if(v==='rest')v=QS.ex&&QZ.v==='exam'?'exam':'quick';
 qGo(v)}
function qGo(v){QZ.v=v;if(v==='quick'&&!QZ.cur)qPick();qShow();$('#qzB').scrollTop=0}
function qClose(){qSave();QZ.on=false;$('#qz').hidden=true;qLabel()}
const qOver=()=>QZ.r&&(!restEnd||restEnd<=Date.now());
const opts=(q,o,c,show)=>`<div class="qo" role="group" aria-label="Answers">${o.map((k,i)=>{k=+k;const s=show?(k===0?' ok':k===c?' no':''):(k===c?' sel':'');
 return`<button type="button" class="qa${s}" data-c="${k}" aria-pressed="${k===c}"${show?' disabled':''}><b>${'ABCD'[i]}</b><span>${esc(q.o[k])}${show&&k===0?'<em>Correct answer</em>':show&&k===c?'<em>Your answer</em>':''}</span></button>`}).join('')}</div>`;
const qBars=a=>`<div class="qb">${QA.map(([k,n])=>{const x=a[k]||[0,0];return`<div><span>${n}</span><b>${x[1]?`${x[0]} of ${x[1]}`:'Not tried'}</b><i><u style="width:${pct(x[0],x[1])}%"></u></i></div>`}).join('')}</div>`;
function qShow(){const b=$('#qzB'),f=$('#qzF');let h='',t='',q;
 if(QZ.v==='home'){
  const a={};let miss=0;for(const[k]of QA)a[k]=[0,0];for(const i in QS.a){const x=QS.a[i],r=a[area(i)];if(!r)continue;r[1]++;if(x[2])r[0]++;else miss++}
  const tried=Object.keys(QS.a).length;
  h=`<h2>RCAL practice</h2><p class="mut">${QB.length} original questions, weighted like the exam areas.</p>
  <button type="button" class="btn big" data-go="quick">Quick questions</button>
  ${qSets.map(s=>{const e=[QS.ex,...QS.pk].find(x=>x&&setOf(x)===s);return`<button type="button" class="btn qw" data-go="exam" data-set="${s}">${e?`Continue exam ${s} <small>${e.c.filter(c=>c>=0).length} of ${e.q.length} answered · ${mmss(QMIN-e.t)} left</small>`:`Practice exam ${s} <small>75 questions · 90 minutes</small>`}</button>${e?`<button type="button" class="btn sm" data-go="drop" data-set="${s}">Throw away exam ${s}</button>`:''}`}).join('')}
  <h3>Your last answers by area</h3><p class="mut">${tried?`${tried} of ${QB.length} questions tried.${miss?` ${plural(miss,'missed question')} will come back.`:''}`:'Nothing answered yet.'}</p>${qBars(a)}
  ${QS.h.length?`<h3>Finished exams</h3>${QS.h.map((x,i)=>`<button type="button" class="btn qw" data-h="${i}">Exam ${x.s||1}: ${x.ok} of ${x.n} right (${pct(x.ok,x.n)}%) <small>${nice(x.d)} · ${mmss(x.t)}</small></button>`).reverse().join('')}`:''}
  <p class="mut qn">These are practice questions written by Claude for study. They are not real exam questions and are not connected to NAB, and a score here does not predict an exam result. On the job, follow your state's rules.</p>
  <button type="button" class="btn sm" data-go="game">Play Monster Slash instead</button>`;f.innerHTML=''}
 else if(QZ.v==='quick'){const c=QZ.cur;q=QM.get(c.id);const done=c.c>=0;t='Quick questions';
  h=`<p class="qk">${esc(aName(c.id))}${QS.a[c.id]&&!done?' · seen before':''}</p><h2 class="qq" id="qq">${esc(q.q)}</h2>${opts(q,c.o,c.c,done)}${done?`<div class="qy ${c.c===0?'ok':'no'}" role="status"><b>${c.c===0?'Right.':'Not quite.'}</b> ${esc(q.w)}</div>`:''}`;
  f.innerHTML=`<button type="button" class="btn" data-go="home">Menu</button><button type="button" class="btn gp" data-go="next"${done?'':' disabled'}>Next question</button>`}
 else if(QZ.v==='exam'){const e=QS.ex;q=QM.get(e.q[e.p]);t=`Question ${e.p+1} of ${e.q.length}`;
  h=`<p class="qk"><span>${e.c.filter(c=>c>=0).length} answered</span><button type="button" class="ql" data-go="end">Finish exam</button></p><h2 class="qq" id="qq">${esc(q.q)}</h2>${opts(q,[...e.o[e.p]],e.c[e.p],false)}`;
  f.innerHTML=`<button type="button" class="btn" data-go="prev"${e.p?'':' disabled'}>Previous</button><button type="button" class="btn gp" data-go="fwd">${e.p<e.q.length-1?'Next':'Review and finish'}</button>`}
 else if(QZ.v==='end'){const e=QS.ex,n=e.c.filter(c=>c<0).length;t='Finish exam';
  h=`<h2>Finish the exam?</h2><p>${n?`${plural(n,'question')} still ${n===1?'has':'have'} no answer. Blank answers count as wrong.`:'Every question has an answer.'} You have ${mmss(QMIN-e.t)} left.</p><div class="qg">${e.q.map((_,i)=>`<button type="button" data-p="${i}" class="${e.c[i]>=0?'on':''}" aria-label="Question ${i+1}, ${e.c[i]>=0?'answered':'blank'}">${i+1}</button>`).join('')}</div>`;
  f.innerHTML=`<button type="button" class="btn" data-go="exam">Keep going</button><button type="button" class="btn gp" data-go="score">Finish and score</button>`}
 else{const x=QS.h[QZ.h];t=`Exam ${x.s||1} result`;
  h=`<h2>${x.ok} of ${x.n} right</h2><p class="mut">${pct(x.ok,x.n)}% · ${nice(x.d)} · ${mmss(x.t)} used</p>${qBars(x.a)}${x.m.length?`<h3>Missed questions</h3>${x.m.map(([i,c])=>{const m=QM.get(i);return m?`<div class="qm"><p class="qk">${esc(aName(i))}</p><b>${esc(m.q)}</b><p class="no">${c>0?'You chose: '+esc(m.o[c]):'Left blank'}</p><p class="ok">Correct: ${esc(m.o[0])}</p><p class="mut">${esc(m.w)}</p></div>`:''}).join('')}`:'<p>No misses.</p>'}`;
  f.innerHTML='<button type="button" class="btn gp" data-go="home">Menu</button>'}
 b.innerHTML=h;$('#qzT').textContent=t;f.hidden=!f.innerHTML;qHead()}
function qHead(){const o=qOver(),e=QS.ex,r=$('#qzR');$('#qzO').hidden=!o;
 r.textContent=QZ.r&&!o?'Rest '+mmss(Math.max(0,Math.ceil((restEnd-Date.now())/1000))):'';
 const c=$('#qzC');c.textContent=e&&(QZ.v==='exam'||QZ.v==='end')?mmss(QMIN-e.t)+' left':'';c.classList.toggle('no',!!e&&QMIN-e.t<300)}
function qScore(){const e=QS.ex;if(!e)return;const a={},m=[];let ok=0;for(const[k]of QA)a[k]=[0,0];
 e.q.forEach((id,i)=>{const r=e.c[i]===0,x=a[area(id)];x[1]++;if(r){x[0]++;ok++}else m.push([id,e.c[i]]);qMark(id,r)});
 QS.h.push({d:ds(new Date()),s:setOf(e),ok,n:e.q.length,t:e.t,a,m});QS.h=QS.h.slice(-30);QS.ex=null;QZ.h=QS.h.length-1;qSave();qGo('res')}
/* switch to the exam of set s, leaving any other open exam where it is */
function qUse(s){if(QS.ex&&setOf(QS.ex)===s)return;if(QS.ex)QS.pk.push(QS.ex);const i=QS.pk.findIndex(e=>setOf(e)===s);if(i<0)qNew(s);else{QS.ex=QS.pk.splice(i,1)[0];qSave()}}
function qNew(s){let l=[];for(const[k,,n]of QA)l=l.concat(shuf(QB.filter(q=>area(q.id)===k&&(q.s||1)===s)).slice(0,n));shuf(l);
 QS.ex={q:l.map(q=>q.id),o:l.map(()=>shuf([0,1,2,3]).join('')),c:l.map(()=>-1),p:0,t:0};qSave()}
$('#qz').addEventListener('click',e=>{const b=e.target.closest('button');if(!b||b.disabled)return;const d=b.dataset,x=QS.ex;
 if(d.c!==undefined){const c=+d.c;
  if(QZ.v==='quick'){if(QZ.cur.c>=0)return;QZ.cur.c=c;qMark(QZ.cur.id,c===0);qSave();qShow();const y=$('.qy');if(y)y.scrollIntoView({block:'nearest'})}
  else if(QZ.v==='exam'){x.c[x.p]=c;qSave();qShow()}
  return}
 if(d.p!==undefined){x.p=+d.p;qGo('exam');return}
 if(d.h!==undefined){QZ.h=+d.h;qGo('res');return}
 switch(d.go){
  case'quick':case'home':case'end':qGo(d.go);break;
  case'next':qPick();qGo('quick');break;
  case'exam':if(d.set)qUse(+d.set);QZ.last=Date.now();qGo('exam');break;
  case'prev':if(x.p)x.p--;qSave();qGo('exam');break;
  case'fwd':if(x.p<x.q.length-1){x.p++;qSave();qGo('exam')}else qGo('end');break;
  case'score':qScore();break;
  case'drop':if(confirm('Throw away this exam? Its answers will not be scored.')){const s=+d.set;if(QS.ex&&setOf(QS.ex)===s)QS.ex=null;else QS.pk=QS.pk.filter(e=>setOf(e)!==s);qSave();qGo('home')}break;
  case'game':qClose();gStart();break;
  case'close':qClose()}});
/* the exam clock only runs while an exam question is on the screen */
setInterval(()=>{if(!QZ.on)return;const n=Date.now(),e=QS.ex;
 if(e&&(QZ.v==='exam'||QZ.v==='end')&&!document.hidden){QZ.ms=(QZ.ms||0)+Math.min(2000,n-QZ.last);while(QZ.ms>=1000){QZ.ms-=1000;e.t++}if(e.t>=QMIN){e.t=QMIN;qScore()}else if(++QZ.sv%20===0)qSave()}
 QZ.last=n;qHead()},500);
document.addEventListener('visibilitychange',()=>{if(QZ.on&&document.hidden)qSave();QZ.last=Date.now()});window.addEventListener('pagehide',()=>{if(QZ.on)qSave()});
function qLabel(){$('#gplay').textContent=QB?(QS.ex&&QZ.v==='exam'?'Exam':'Quiz'):'Play';$('#gplay2').textContent=QB?'RCAL practice exam':'Play Monster Slash'}
$('#gplay').onclick=()=>QB?qOpen('rest'):gStart();$('#gplay2').onclick=()=>QB?qOpen('home'):gStart();
if(QS.ex)QZ.v='exam';qLabel();

/* ---- Finish flex: a jointed figure that poses and squeezes the muscles of the day ---- */
/* a/e: arm and elbow angles, l/k: leg and knee angles [left, right]; c: on the toes; z: camera focus x, y, zoom */
const FX0={v:0,a:[10,10],e:[-8,-8],l:[5,5],k:[-3,-3],c:0,d:0,z:[100,210,1]};
const PDB={n:'Double biceps',a:[96,96],e:[104,104],l:[8,8],k:[-5,-5]};
const FXP={
PA:[{n:'Olympian raise',a:[138,138],e:[22,22],m:['delt','traps'],z:[100,118,1.75]},
 {n:'Chest squeeze',a:[22,22],e:[-106,-106],l:[3,9],k:[-2,-8],m:['chest'],z:[100,150,2]},
 {n:'Most muscular',a:[31,31],e:[-86,-86],l:[11,11],k:[-9,-9],d:9,m:['chest','delt','traps'],z:[100,150,1.8]}],
PB:[{n:'Rear lat spread',v:1,a:[46,46],e:[-118,-118],m:['lats'],z:[100,180,1.8]},
 {n:'Skyward pull',v:1,a:[146,146],e:[14,14],m:['traps','mid','delt'],z:[100,150,1.8]},
 {...PDB,n:'Back double biceps',v:1,m:['lats','mid','delt','traps'],z:[100,160,1.7]}],
LA:[{n:'Thigh sweep',a:[152,152],e:[92,92],l:[17,4],k:[-10,-3],m:['quads'],z:[95,320,1.8]},
 {n:'Calf raise',v:1,a:[40,40],e:[-112,-112],l:[5,5],k:[-3,-3],c:1,m:['calves','hams'],z:[100,345,1.9]},
 {n:'Quad stomp',a:[40,40],e:[-112,-112],l:[21,21],k:[-19,-19],d:6,m:['quads','adds'],z:[100,325,1.8]}],
AR:[{n:'One-arm peak',a:[98,40],e:[112,-112],l:[10,4],k:[-6,-2],m:['bicL','fore'],z:[48,120,2.1]},
 {n:'Triceps lockout',v:1,a:[27,27],e:[-3,-3],m:['tri','fore'],z:[100,175,1.8]},
 {n:'Abs squeeze',a:[152,152],e:[92,92],l:[8,8],k:[-5,-5],m:['abs'],z:[100,200,2]},
 {...PDB,m:['bicL','bicR','tri','fore'],z:[100,130,1.7]}]};
FXP.LB=FXP.LA;FXP.UP=[FXP.PA[0],FXP.PB[0],FXP.PA[2]];
function flexRig(short){
 const H=heroArt(),raw=k=>`data-m="${k}"`,L='stroke="#5e3826" stroke-width="1.3"',ln='fill="none" stroke="#5e3826" stroke-width="1.5" stroke-linecap="round"';
 const face=H.match(/<g class="hair">[\s\S]*?<path d="M88 126/)[0].replace('<path d="M88 126',''),nape=H.match(/<ellipse cx="100" cy="64"[\s\S]*?<\/g>/)[0],curls=H.match(/<g class="hair">[\s\S]*?<\/g>/)[0];
 const M=(k,x,y,s)=>`<g ${raw(k)} data-x="${x}" data-y="${y}" ${L}>${s}</g>`,E=(x,y,a,b)=>`<ellipse cx="${x}" cy="${y}" rx="${a}" ry="${b}"/>`;
 const arm=(s,b)=>{const tr=`<g data-t="${s}">${M('tri',0,30,b?E(-5,28,7,19)+E(5,28,7,19):E(0,30,10,19))}</g>`,bi=`<g data-b="${s}">${M(s?'bicR':'bicL',0,32,E(0,32,10.5,17))}</g>`;return`<g data-j="a${s}"><path data-s d="M-13 -4 Q-18 26 -10 57 L10 57 Q18 26 13 -4 Z" ${L}/>${b?bi+tr:tr+bi}
  <g data-j="e${s}"><path data-s d="M-11 -2 Q-17 15 -7 45 L7 45 Q15 15 11 -2 Z" ${L}/>${M('fore',0,14,E(-4.5,15,7,14)+E(5,14,6,13))}<circle data-s cx="0" cy="0" r="10.5"/><path data-s d="M-9 46 Q-10 40 0 40 Q10 40 9 47 L8 57 Q0 62 -8 57 Z" ${L}/><path d="M-4 50 L-4 58 M0 50 L0 59 M4 50 L4 58" ${ln}/></g></g>`};
 const leg=(s,b)=>`<g data-j="l${s}"><path data-s d="M-16 -6 Q-22 28 -10 68 L10 68 Q18 30 14 -6 Z" ${L}/>${b?M('hams',-1,38,E(-7,38,7.5,24)+E(5,38,7,24)):M('adds',9,22,E(9,22,5,18))+M('quads',-2,36,E(-10,34,6.5,24)+E(-1,30,7.5,25)+E(6,48,6.5,13))}
  <g data-j="k${s}"><path data-s d="M-10 -4 Q-15 20 -6 62 L6 62 Q13 20 10 -4 Z" ${L}/>${b?M('calves',0,19,E(-5.5,18,6,16)+E(5,20,5.5,15)):M('calves',0,20,E(-7,20,4,15)+E(7,21,3.5,14))+'<path data-s d="M-8 -3 Q0 -9 8 -3 Q8 7 0 8 Q-8 7 -8 -3 Z" stroke="#5e3826" stroke-width="1.2"/>'}
   <g data-f><rect x="-6" y="50" width="12" height="13" rx="3" fill="#d8d2c4"/><path d="M-10 62 Q-10 54 0 54 Q10 54 10 62 L12 69 Q0 73 -12 69 Z" fill="#15120f" stroke="#b68e49" stroke-width="1"/></g></g>
  <path d="M-19 -10 Q-23 12 -21 ${short} Q-3 ${short+5} 16 ${short} Q18 6 16 -10 Z" fill="#7a1420" stroke="#4d0b14" stroke-width="1.2"/><path d="M-18 ${short-4} Q-3 ${short+1} 15 ${short-4}" fill="none" stroke="#e0ab4a" stroke-width="1.6"/></g>`;
 const side=(j,x,y,s,h)=>`<g transform="translate(${x} ${y})${s?' scale(-1 1)':''}">${h}</g>`;
 const pair=(k,x,y,f)=>M(k,x,y,f)+`<g transform="translate(200 0) scale(-1 1)">${M(k,x,y,f)}</g>`;
 const body=b=>{const legs=[0,1].map(s=>side('l',s?117:83,284,s,leg(s,b))).join('')+'<path d="M74 246 L126 246 L133 284 Q100 296 67 284 Z" fill="#7a1420" stroke="#4d0b14" stroke-width="1.2"/>'+'<rect x="75" y="242" width="50" height="9" rx="4" fill="#e0ab4a"/>';
  const arms=[0,1].map(s=>side('a',s?138:62,138,s,arm(s,b))).join(''),delts=pair('delt',62,138,E(62,138,15,17))+`<path data-l="delt" d="M52 134 Q60 142 58 153 M64 128 Q66 142 63 154 M148 134 Q140 142 142 153 M136 128 Q134 142 137 154" ${ln}/>`;
  if(b)return`${legs}<g data-w><path data-s d="M66 128 Q56 152 66 184 Q77 215 77 248 L123 248 Q123 215 134 184 Q144 152 134 128 L112 118 L88 118 Z" ${L}/>${M('low',100,226,E(93,226,6.5,18)+E(107,226,6.5,18))}${pair('lats',84,178,'<path d="M98 158 Q74 136 60 146 Q56 186 84 224 Q97 206 98 158 Z"/>')}${pair('mid',88,152,E(88,152,9,14))}${M('traps',100,140,'<path d="M100 104 L66 129 Q90 146 100 190 Q110 146 134 129 Z"/>')}<path d="M100 122 L100 244" ${ln}/><path data-l="lats" d="M68 166 L86 176 M70 180 L87 188 M75 194 L89 199 M132 166 L114 176 M130 180 L113 188 M125 194 L111 199" ${ln}/>${arms}${delts}</g>
   <path data-s d="M89 98 L88 122 L112 122 L111 98 Z"/>${nape}${curls}<ellipse ${CH.hair==='bald'?'data-s stroke="#5e3826"':'class="hair"'} cx="100" cy="72" rx="${CH.hair==='short'||CH.hair==='buzz'?26:30}" ry="${CH.hair==='short'||CH.hair==='buzz'?28:33}" fill="#110b09"/>${CH.hair==='long'?'<path class="hair" d="M72 80 L70 128 L130 128 L128 80 Z" fill="#110b09"/>':''}${CH.hair==='curly'||CH.hair==='long'?`<g class="hair">${[[88,60,9],[104,58,10],[96,74,9],[110,76,8],[86,84,8],[100,90,7],[114,90,7]].map(([x,y,r])=>`<circle cx="${x}" cy="${y}" r="${r}"/>`).join('')}</g>`:''}<path d="M71 66 Q100 54 129 66" fill="none" stroke="#e0ab4a" stroke-width="4"/>`;
  return`${nape}${legs}<g data-w><path data-s d="M66 128 Q56 152 67 184 Q78 215 77 248 L123 248 Q122 215 133 184 Q144 152 134 128 L112 118 L88 118 Z" ${L}/>${M('traps',100,120,'<path d="M89 106 L66 129 L134 129 L111 106 Z"/>')}${pair('abs',93,206,[0,1,2].map(r=>`<rect x="87.5" y="${177+r*21}" width="11.5" height="18" rx="4.5"/>`).join(''))}<path data-l="abs" d="M73 186 L82 192 M76 200 L83 205 M78 214 L84 218 M127 186 L118 192 M124 200 L117 205 M122 214 L116 218" ${ln}/>
   ${pair('chest',84,150,'<path d="M99.5 131 Q80 125 65 139 Q65 168 88 171 Q98 170 99.5 164 Z"/>')}<path data-l="chest" d="M96 142 L78 138 M96 150 L74 149 M96 158 L77 161 M104 142 L122 138 M104 150 L126 149 M104 158 L123 161" ${ln}/>${arms}${delts}</g>${face}`};
 return[body(0),body(1)].map(skinize)}
let FXR=0;
function playFlex(d,s){
 const t=s?s.t:curT(),seq=FXP[t];if(introOn||!seq)return;introOn=true;
 const el=$('#flx'),quick=matchMedia('(prefers-reduced-motion: reduce)').matches,sk=SKINS[CH.skin]||SKINS[2],base=sk[0],rgb=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16)),B0=rgb(base),HOT=[255,59,78];
 const[f0,f1]=flexRig(isLeg(t)?20:34),sets=s?s.ex.reduce((n,e)=>n+e.sets.filter(x=>x[2]).length,0):0;
 el.innerHTML=`<svg class="scene" viewBox="0 0 400 700" preserveAspectRatio="xMidYMid slice" aria-hidden="true">${DEFS}<rect width="400" height="700" fill="url(#sky)"/><g id="fxc">${GATE}<ellipse class="fxa" cx="200" cy="430" rx="150" ry="230" fill="url(#au)"/><g clip-path="url(#grd)">${SOLS()}</g><ellipse cx="200" cy="672" rx="260" ry="40" fill="#2a0814"/><g id="fxl" opacity="0">${LINES}</g><ellipse cx="200" cy="654" rx="70" ry="9" fill="#000" opacity=".5"/><g id="fxb"><g id="fx0">${f0}</g><g id="fx1">${f1}</g></g><g id="fxs"></g></g><rect id="fxf" width="400" height="700" fill="#fff" opacity="0"/></svg>
 <div class="fxn num" id="fxn" aria-hidden="true"></div><div class="fxe" id="fxe"><div class="i-note">${s?'Labor complete':'Finish flex'}</div><div class="num fxt">${esc(W[t].n)} day</div><p>${esc(W[t].f)}</p>${s?`<p class="fxq">${[s.min?plural(s.min,'minute'):'',sets?plural(sets,'set'):''].filter(Boolean).join(' · ')}</p>`:''}${s&&s.prs&&s.prs.length?`<p class="fxp">New best: ${s.prs.map(esc).join(', ')}</p>`:''}<button type="button" class="btn big" id="fxd">Done</button></div><button type="button" class="btn" id="fxk">Skip</button>`;
 el.hidden=false;el.classList.remove('end');
 const q=(r,x)=>[...r.querySelectorAll(x)],cam=$('#fxc'),fig=$('#fxb'),V=[0,1].map(i=>{const r=$('#fx'+i),j={};q(r,'[data-j]').forEach(n=>j[n.dataset.j]=n);const ms=q(r,'[data-m]').map(n=>[n,n.dataset.m,+n.dataset.x,+n.dataset.y]);q(r,'[data-s]').forEach(n=>n.setAttribute('fill',base));
  return{r,j,ms,l:q(r,'[data-l]'),w:q(r,'[data-w]')[0],b:q(r,'[data-b]'),t:q(r,'[data-t]'),f:q(r,'[data-f]')}});
 const mk=p=>({...FX0,...p}),P0=[FX0,...seq].map(mk),mix=(a,b,k)=>Array.isArray(a)?a.map((x,i)=>x+(b[i]-x)*k):a+(b-a)*k;
 const back=x=>{const c=1.4;return 1+(c+1)*(x-1)**3+c*(x-1)**2},ease=x=>x<.5?4*x*x*x:1-(-2*x+2)**3/2,cl=x=>Math.max(0,Math.min(1,x)),SEG=3.3,INTRO=.5;
 let time=0,last=0,hit=-1,over=false,sp=[];const run=++FXR;
 const end=()=>{if(over)return;over=true;time=Math.max(time,INTRO+SEG*seq.length);el.classList.add('end');$('#fxk').hidden=true;$('#fxn').textContent='';$('#fxd').focus({preventScroll:true})};
 const close=()=>{FXR++;el.hidden=true;el.innerHTML='';introOn=false};
 $('#fxk').onclick=end;$('#fxd').onclick=close;
 function draw(){
  let i=Math.floor((time-INTRO)/SEG),u=(time-INTRO)-i*SEG;if(time<INTRO){i=0;u=0}if(i>=seq.length){i=seq.length-1;u=SEG+(time-INTRO-SEG*seq.length)}
  const A=P0[i],Z=P0[i+1],k=back(cl(u/.75)),turn=A.v!==Z.v?cl(u/.55):1,v=turn<.5?A.v:Z.v,on=cl((u-.6)/.25),g={};
  for(const n of['a','e','l','k','c','d'])g[n]=mix(A[n],Z[n],k);
  /* squeeze: hard hold with quick pulses while the camera is close, slow breathing at the end */
  const pul=over?.72+.28*Math.sin(time*2.6):.72+.28*Math.sin((u-.8)*9),f=on*pul;
  const cz=over?0:ease(cl((u-.95)/.45))*(1-ease(cl((u-2.6)/.45))),oz=over?ease(cl((time-INTRO-SEG*seq.length)/.7)):0,leg=isLeg(t),zz=1+(Z.z[2]-1)*cz-(leg?.27*oz:0),fx=100+Z.z[0],fy=232+Z.z[1],ty=(leg?-155:-70)*oz;
  const sh=u>.68&&u<1&&!over?Math.sin(u*90)*5*(1-(u-.68)/.32):0;
  cam.setAttribute('transform',`translate(${(200+(fx-200)*(1-cz)+sh).toFixed(2)} ${(350+(fy-350)*(1-cz)+ty).toFixed(2)}) scale(${zz.toFixed(3)}) translate(${-fx} ${-fy})`);
  const lift=g.c*(8+4*pul)*on,sx=Math.max(.04,Math.abs(Math.cos(turn*Math.PI)));
  fig.setAttribute('transform',`translate(200 ${232+g.d-lift}) scale(${sx.toFixed(3)} 1) translate(-100 0)`);
  V.forEach((o,n)=>{o.r.style.display=n===v?'':'none';if(n!==v)return;const j=o.j;
   const wd=buildScale()*(1+.025*f);o.w.setAttribute('transform',`translate(100 0) scale(${wd.toFixed(3)} 1) translate(-100 0)`);
   for(const s of[0,1]){const e=g.e[s],bend=Math.max(-1,Math.min(1,e/40));j['a'+s].setAttribute('transform',`rotate(${(g.a[s]-1.5*f).toFixed(2)})`);j['e'+s].setAttribute('transform',`translate(0 55) rotate(${(e+3*f*bend).toFixed(2)})`);
    const hot=Z.m.includes(s?'bicR':'bicL')?f:f*.35;o.b[s].setAttribute('transform',`translate(${(-(4+7*hot)*bend).toFixed(2)} 0)`);o.t[s].setAttribute('transform',`translate(${(5*bend).toFixed(2)} 0)`);
    j['l'+s].setAttribute('transform',`rotate(${g.l[s].toFixed(2)})`);j['k'+s].setAttribute('transform',`translate(0 66) rotate(${g.k[s].toFixed(2)})`);o.f[s].setAttribute('transform',`translate(0 ${(lift*.8).toFixed(2)})`)}
   for(const[n2,m,x,y]of o.ms){const h=Z.m.includes(m)?f:0,r=1+.2*h+(h?0:.04*f),c=B0.map((b,q2)=>Math.round(b*1.04+(HOT[q2]-b*1.04)*.72*h));n2.setAttribute('fill',`rgb(${c.map(x=>Math.min(255,x))})`);n2.setAttribute('transform',`translate(${x} ${y}) scale(${r.toFixed(3)}) translate(${-x} ${-y})`)}
   for(const n2 of o.l)n2.setAttribute('opacity',(Z.m.includes(n2.dataset.l)?.25+.75*f:.3).toFixed(2))});
  const since=u-.7;$('#fxf').setAttribute('opacity',since>0&&since<.35&&!over?(.75*(1-since/.35)).toFixed(2):0);
  $('#fxl').setAttribute('opacity',over?.12:(.75*cz+.15).toFixed(2));$('#fxl').setAttribute('transform',`rotate(${(time*6).toFixed(1)} 200 330)`);
  if(u>.7&&hit!==i&&!over){hit=i;$('#fxn').textContent=Z.n;const n=$('#fxn');n.classList.remove('go');void n.offsetWidth;n.classList.add('go');
   for(let p=0;p<26;p++)sp.push({x:fx,y:fy,a:Math.random()*6.283,v:90+Math.random()*190,t:time});try{navigator.vibrate&&navigator.vibrate(40)}catch(e){}}
  sp=sp.filter(p=>time-p.t<.9);$('#fxs').innerHTML=sp.map(p=>{const w=time-p.t;return`<circle cx="${(p.x+Math.cos(p.a)*p.v*w).toFixed(1)}" cy="${(p.y+Math.sin(p.a)*p.v*w+90*w*w).toFixed(1)}" r="${(3.4*(1-w/.9)).toFixed(1)}" fill="${p.v>180?'#ff3b4e':'#e5b35d'}"/>`}).join('')}
 if(quick){time=INTRO+SEG*seq.length+1;over=false;end();draw();return}
 const step=n=>{if(run!==FXR)return;if(last)time+=Math.min(.05,(n-last)/1000);last=n;if(!over&&time>=INTRO+SEG*seq.length)end();draw();requestAnimationFrame(step)};
 draw();requestAnimationFrame(step)}
const isLeg=t=>t==='LA'||t==='LB';
$('#flexB').onclick=()=>{const s=LOGS[view];playFlex(view,s&&s.done?s:null)};

/* ---- Add to Home Screen ---- */
const UA=navigator.userAgent,IOS=/iPhone|iPad|iPod/.test(UA)||(/Macintosh/.test(UA)&&navigator.maxTouchPoints>1),ANDROID=/Android/.test(UA);
const APPED=matchMedia('(display-mode: standalone)').matches||navigator.standalone===true;
const INAPP=/Instagram|FBAN|FBAV|musical_ly|Bytedance|TikTok|Snapchat|Twitter|Line\//i.test(UA);
const IC={dots:'<svg viewBox="0 0 24 24"><circle cx="5" cy="12" r="1.5"/><circle cx="12" cy="12" r="1.5"/><circle cx="19" cy="12" r="1.5"/></svg>',share:'<svg viewBox="0 0 24 24"><path d="M12 15V3M8 7l4-4 4 4M7 11H5v10h14V11h-2"/></svg>',plus:'<svg viewBox="0 0 24 24"><rect x="4" y="4" width="16" height="16" rx="4"/><path d="M12 8v8M8 12h8"/></svg>'};
let INST=null,after=null;
function guide(cb){after=cb||null;
 const st=a=>a.map(([t,i])=>`<li><span>${t}</span>${i?IC[i]:''}</li>`).join('');
 $('#inT').textContent='Put '+APP+' on your Home Screen';$('#inP').textContent='It opens full screen like any other app, and it works with no signal at the gym.';
 const go=$('#inGo');go.hidden=true;let s='';
 if(INAPP){const b=IOS?'Safari':'Chrome';$('#inT').textContent='Open this in '+b+' first';$('#inP').textContent='You are inside another app, and it can\'t add things to your Home Screen.';
  s=st([['Copy the link with the button below.'],['Open <b>'+b+'</b> and paste it in the address bar.'],['Follow the steps you see there.']]);go.hidden=false;go.textContent='Copy link';
  go.onclick=async()=>{try{await navigator.clipboard.writeText(location.href.split('#')[0]);go.textContent='Copied'}catch(e){go.textContent=location.host+location.pathname}}}
 else if(IOS)s=st([['Tap the <b>three dots</b> by the address bar. If you see a Share button instead, skip to step 2.','dots'],['Tap <b>Share</b>.','share'],['Scroll down and tap <b>Add to Home Screen</b>. If it is not there, tap More first.','plus'],['Keep <b>Open as Web App</b> on if you see it, then tap <b>Add</b>.'],['Open '+APP+' from your Home Screen and set up your hero there.']]);
 else if(INST){s='';go.hidden=false;go.textContent='Install';go.onclick=async()=>{const p=INST;INST=null;try{await p.prompt()}catch(e){}closeGuide()}}
 else if(ANDROID)s=st([['Tap the <b>three dots</b> in Chrome.','dots'],['Tap <b>Add to Home screen</b> or <b>Install app</b>.','plus'],['Open '+APP+' from your Home Screen.']]);
 else s=st([['Open this page on your phone.'],['Follow the steps you see there.']]);
 $('#inS').innerHTML=s;$('#inX').textContent=cb?'Not now, use it in the browser':'Close';
 $('#inN').textContent=cb&&IOS?'Progress you make in the browser stays there and does not move to the Home Screen app by itself.':'';
 $('#inst').hidden=false;$('#inst').scrollTop=0}
function closeGuide(){$('#inst').hidden=true;const f=after;after=null;if(f)f()}
$('#inX').onclick=closeGuide;$('#howIn').onclick=()=>guide();$('#howIn').hidden=APPED;
window.addEventListener('beforeinstallprompt',e=>{e.preventDefault();INST=e;if(!$('#inst').hidden&&!INAPP)guide(after)});
$('#sv').textContent=$('#sv').textContent||'Saved on this phone only.';
const fresh=()=>{if(!P&&!S.u&&!Object.keys(LOGS).length)obOpen()};
if(!APPED&&(IOS||ANDROID)&&!P)guide(fresh);else fresh();
try{navigator.storage&&navigator.storage.persist&&navigator.storage.persist()}catch(e){}

/* ---- A Home Screen app can stay open for days: move to the new day, except in the middle of a workout ---- */
function newDay(){if(ds(new Date())===today||!$('#ob').hidden||introOn||G.on||QZ.on)return;const s=LOGS[today];if(s&&s.st&&!s.done&&Date.now()-(s.u||s.st)<3*3600e3)return;location.reload()}
document.addEventListener('visibilitychange',()=>{if(!document.hidden){newDay();if(REG)REG.update().catch(()=>{})}});
setInterval(newDay,60000);

/* ---- Offline ---- */
let REG=null;
if('serviceWorker'in navigator&&location.protocol!=='file:'){
 const had=!!navigator.serviceWorker.controller;let re=false;
 navigator.serviceWorker.addEventListener('controllerchange',()=>{if(had&&!re){re=true;location.reload()}});
 navigator.serviceWorker.register('sw.js').then(r=>{REG=r;const ready=w=>{$('#upd').hidden=false;$('#updB').onclick=()=>w.postMessage('go')};
  if(r.waiting&&had)ready(r.waiting);
  r.addEventListener('updatefound',()=>{const w=r.installing;if(w)w.addEventListener('statechange',()=>{if(w.state==='installed'&&navigator.serviceWorker.controller)ready(w)})})}).catch(()=>{})}

}

