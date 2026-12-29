{
const $=i=>document.getElementById(i), wait=ms=>new Promise(r=>setTimeout(r,ms));
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches;

/* ---------- the six prompts: [label, aura, reaction, cat photo, cat caption] ---------- */
const Q=[
 {k:'pick',g:0,look:'green',own:1,art:'cool',h:'What was\nthe coolest\nthing you did?',p:'Pick a few, or add your own.',o:[
  ['Went to a concert',310,'Your voice came back eventually. Worth it.','066',"3 hours of bass later"],
  ['Took a big trip',360,'The camera roll is still recovering.','065',"out of office"],
  ['Learned something new',290,'Look at you, growing on purpose.','068',"intellectual now"],
  ['Danced at a wedding',240,'Somebody definitely filmed it.','056',"dance floor: conquered"],
  ['Watched a sunrise',210,'Up early, or up late? We will not ask.','055',"awake. technically."],
  ['Met someone special',380,'Oh, we love this for you.','043',"soft launch"]]},
 {k:'pick',g:1,look:'cream',own:1,art:'brave',h:'What was\nthe bravest\nthing you did?',p:'Quiet bravery counts too.',o:[
  ['Quit something',400,'Leaving is a skill. You have it.','006',"resigned. thriving."],
  ['Said no',350,'A full sentence. Beautiful.','021',"no."],
  ['Got a new job',450,'New lanyard, new you.','063',"new office who dis"],
  ['Moved out',380,'You own a mop now. Huge.','013',"my own place"],
  ['Told them how I felt',430,'Terrifying. Iconic. Well done.','053',"so anyway i said it"],
  ['Sat a big exam',420,'You showed up. That was the hard part.','011',"i studied. probably."],
  ['Started over',460,'Day one energy looks good on you.','046',"fresh start"],
  ['Asked for help',440,'That one takes real guts.','016',"thank you. truly."]]},
 {k:'water',g:0,look:'sky',art:'water',h:'Did you drink\nenough water?',p:'Be honest. The glass knows.',o:[
  ['Every single day',300,'Your skin says thank you.','029',"hydrated. thriving.",'Drank water',92],
  ['When I remembered',120,'Half full. We like the optimism.','047',"oh right. water.",'Some water',55],
  ['Coffee counts, right?',45,'Legally, no. Emotionally, yes.','026',"third coffee today",'Coffee as water',24],
  ['What is water',-90,'Please go have a glass. We will wait.','035',"send water",'Forgot water',5]]},
 {k:'pick',g:2,look:'green',art:'survive',h:'What did\nyou survive?',p:'No explaining needed.',o:[
  ['Heartbreak',480,'You kept your heart open anyway.','049',"i'm fine"],
  ['A toxic boss',410,'Per your last email: you won.','018',"per my last email"],
  ['A group project',330,'We know you did the whole thing.','004',"i did the whole thing"],
  ['Family questions',290,'Smiled, nodded, took more dessert.','058',"any good news?"],
  ['Exam season',310,'The syllabus never stood a chance.','037',"the syllabus won"],
  ['Losing a job',500,"That's a rough one. You kept going anyway.",'000',"taking it slow"],
  ['A really hard year',650,"You're still here. That's the whole achievement.",'038',"still here"]]},
 {k:'pick',g:3,look:'blush',own:1,art:'chaos',h:'Be honest,\nwhat was\nunhinged?',p:'Costs a little aura. Worth it.',o:[
  ['2am food orders',-40,'The delivery guy knows your name.','067',"2am. order placed."],
  ['Dead hobbies',-60,'Four days still counts as a hobby.','041',"day 4 of pottery"],
  ['Texted the ex',-120,'We are going to need your phone.','051',"why did i do that"],
  ['Unused gym plan',-70,'A generous donation to the gym.','057',"leg day (cancelled)"],
  ['Slept at 4am',-50,'Just one more video, for six months.','014',"4:07 am"],
  ['Impulse shopping',-80,'It was on sale, so really you saved.','034',"me, after the sale"]]},
 {k:'pic',look:'plaid',art:'pics',h:'Best pics to\nremember\nyour 2026',p:'Add up to 4 for your strip.',r:['Oh, that one is going on the strip.','Stop it. Frame this.','The booth is blushing.','Four for four. Perfect strip.']}
];
const SPARE=[['017','showed up. slayed.'],['039','no notes'],['015','main character'],['023','that was a year']];
const fresh=()=>({step:-1,pick:{},own:[[],[],[],[],[]]});
let S=fresh(), pics=[null,null,null,null], bw=true, bill=null;

$('flake').src=ART.flake;$('holly').src=ART.holly;document.querySelectorAll('[data-art]').forEach(i=>i.src=ART[i.dataset.art]);
const artImg={};for(const k in ART){const m=new Image;m.src=ART[k];artImg[k]=m}

/* ---------- moving between screens ---------- */
const show=id=>{document.querySelectorAll('.screen').forEach(s=>s.classList.toggle('on',s.id===id));$(id).scrollTop=0;if(id==='home')resetSlide()};
const el=(t,c,x)=>{const e=document.createElement(t);if(c)e.className=c;if(x!=null)e.textContent=x;return e};
function say(t){const b=$('say');b.textContent='';if(!t)return;const m=document.querySelector('.hero');if(m){m.classList.remove('yay');void m.offsetWidth;m.classList.add('yay')}b.append(el('div','quip',t))}

function ask(){
 const q=Q[S.step],box=$('q');show('ask');say();$('ask').dataset.look=q.look;
 $('prog').innerHTML=Q.map((_,i)=>`<i class="${i<=S.step?'f':''}"></i>`).join('');
 $('next').textContent=S.step===5?'Print my 2026':'Next';
 box.textContent='';const hero=el('img','hero');hero.src=ART[q.art];hero.alt='';box.append(hero,el('h2','',q.h),el('p','',q.p));
 if(q.k==='water'){
  const w=el('div','drink'),gl=el('div','glass'),g=el('div','opts');gl.innerHTML='<svg viewBox="0 0 104 200"><clipPath id="gc"><path d="M4 4 17 182q1 14 14 14h42q13 0 14-14L100 4z"/></clipPath><g clip-path="url(#gc)"><g id="lv"><rect width="104" height="220" fill="#5f7fc9"/><rect width="104" height="9" fill="#eef1fb"/></g></g><path d="M4 4 17 182q1 14 14 14h42q13 0 14-14L100 4"/></svg>';const lv=gl.querySelector('#lv');gl.setAttribute('aria-hidden','true');w.append(gl,g);box.append(w);
  const paint=()=>{const c=q.o.find(o=>S.pick[o[0]]);lv.style.transform=`translateY(${200-(c?c[6]:0)*1.96}px)`;[...g.children].forEach((b,i)=>{const on=q.o[i]===c;b.classList.toggle('on',on);b.setAttribute('aria-pressed',on)})};
  q.o.forEach(o=>{const b=el('button','opt',o[0]);b.onclick=()=>{q.o.forEach(x=>delete S.pick[x[0]]);S.pick[o[0]]=true;paint();say(o[2])};g.append(b)});paint();
 }
 if(q.k==='pick'){
  const g=el('div','opts'),st=S.step;box.append(g);
  const chip=(l,on,fn)=>{const b=el('button','opt'+(on?' on':''),l);b.setAttribute('aria-pressed',!!on);b.onclick=()=>fn(b);g.append(b);return b};
  q.o.forEach(([l,,r])=>chip(l,S.pick[l],b=>{const on=S.pick[l]=!S.pick[l];b.classList.toggle('on',on);b.setAttribute('aria-pressed',on);on?say(r):say()}));
  if(q.own){
   const mine=t=>chip(t,1,b=>{S.own[st]=S.own[st].filter(x=>x!==t);b.remove();say()});S.own[st].forEach(mine);
   const w=el('form','own'),i=el('input'),b=el('button','','Add');i.id='own';i.maxLength=20;i.placeholder='Add your own';i.setAttribute('aria-label','Add your own');i.autocomplete='off';
   w.append(i,b);w.onsubmit=e=>{e.preventDefault();const t=i.value.trim();if(!t||S.own[st].includes(t))return;if(S.own[st].length>2)return say('Three extras is the max for this one.');S.own[st].push(t);mine(t);i.value='';i.blur();say(q.g===3?'Noted. No judgement. Okay, some.':`${t}? That is going on the bill.`)};box.append(w);
  }
 }
 if(q.k==='pic'){
  const g=el('div','stamps');box.append(g);[0,1,2,3].forEach(j=>g.append(slot(q,j)));
  box.append(el('p','note','Your pictures stay on your phone. No pics? We will find some that match your answers.'));
 }
}
function slot(q,j){
 const at=j,s=el('div','stamp'),l=el('label'),i=el('input');i.type='file';i.multiple=true;i.accept='image/*';i.id='pic'+at;i.setAttribute('aria-label','Add picture '+(j+1));
 l.append(i);s.append(l);
 if(pics[at]){const m=el('img');m.src=pics[at].toDataURL('image/jpeg',.8);m.alt='Picture '+(j+1);l.append(m);const x=el('button','rm','Remove');x.onclick=()=>{pics[at]=null;s.replaceWith(slot(q,j));say()};s.append(x)}
 else{const d=el('div');d.innerHTML='<svg viewBox="0 0 40 40"><path d="M20 6v28M6 20h28"/></svg>';d.append(j?'Add another':'Add a pic');l.append(d)}
 i.onchange=()=>{const at2=[at,...[0,1,2,3].filter(k=>k!==at&&!pics[k])];[...i.files].slice(0,at2.length).forEach((f,n)=>{const to=at2[n],u=URL.createObjectURL(f),m=new Image;
  m.onload=()=>{const k=Math.min(1,1200/Math.max(m.naturalWidth,m.naturalHeight)),c=el('canvas');c.width=Math.max(1,m.naturalWidth*k);c.height=Math.max(1,m.naturalHeight*k);c.getContext('2d').drawImage(m,0,0,c.width,c.height);URL.revokeObjectURL(u);pics[to]=c;const old=document.querySelectorAll('.stamp')[to];if(old&&S.step===5)old.replaceWith(slot(q,to));say(q.r[pics.filter(Boolean).length-1])};
  m.onerror=()=>{URL.revokeObjectURL(u);say("Couldn't open that picture. Try a JPG or a screenshot.")};m.src=u})};
 return s;
}
$('peek').onclick=async()=>{S=fresh();['Took a big trip','Danced at a wedding','Got a new job','Said no','When I remembered','A group project','Unused gym plan','2am food orders'].forEach(k=>S.pick[k]=true);pics=[null,null,null,null];bill=tally();look();$('peek').textContent='Finding a sample…';await cats();$('peek').textContent='See a sample';reveal()};
$('back').onclick=()=>{S.step--;S.step<0?show('home'):ask()};
const fwd=()=>{const i=$('own');if(i&&i.value.trim())i.form.requestSubmit();S.step<5?(S.step++,ask()):print()};
$('next').onclick=fwd;
$('skip').onclick=()=>{const q=Q[S.step];if(q.o){q.o.forEach(o=>delete S.pick[o[0]]);S.own[S.step]=[]}else pics=[null,null,null,null];S.step<5?(S.step++,ask()):print()};

/* ---------- score ---------- */
function tally(){
 const rows=[],by=[0,0,0,0];let up=0,down=0;
 const add=(l,v,g)=>{rows.push([l,v]);v<0?down+=v:up+=v;by[g]+=Math.abs(v)};
 Q.forEach((q,i)=>{if(!q.o)return;q.o.forEach(o=>S.pick[o[0]]&&add(o[5]||o[0],o[1],o[1]<0?3:q.g));S.own[i].forEach(t=>add(t,q.g===3?-55:333,q.g))});
 rows.unshift(['Showed up for 2026',365]);up+=365;
 const hard=S.pick['A really hard year']||S.pick['Losing a job'];
 const w=[by[0]/900,by[1]/900,by[2]/900,by[3]/180],top=w.indexOf(Math.max(...w));
 const T=[['MAIN CHARACTER','Aura farming: professional'],['BRAVE ERA','Aura farming: fearless'],['QUIET COMEBACK','Aura farming: earned the hard way'],['CERTIFIED CHAOS','Aura farming: chaotic but organic']];
 const t=Math.max(...w)===0?['LOW-KEY LEGEND','Aura farming: undercover']:hard?T[2]:T[top];
 const hits=Q[3].o.filter(o=>S.pick[o[0]]).length+S.own[4].length*.6+Q[4].o.filter(o=>S.pick[o[0]]).length*.6;
 const how=S.pick['What is water']?'barely, and dehydrated':hits===0?'suspiciously well':hits<1.5?'with minor damage':hits<3?'just about':'by a thread';
 let cats=[];Q.forEach(q=>q.o&&q.o.forEach(o=>S.pick[o[0]]&&cats.push([q.g,o[3],o[4]])));
 /* one cat per prompt first, then the rest, then spares */
 const seen={},one=[],more=[];cats.forEach(c=>{seen[c[0]]?more.push(c):(seen[c[0]]=1,one.push(c))});cats=[...one,...more].map(c=>[c[1],c[2]]);SPARE.forEach(x=>cats.length<4&&!cats.some(c=>c[0]===x[0])&&cats.push(x));cats=cats.slice(0,4);
 return{cats,rows,up,down,total:up+down,title:t[0],farm:t[1],hard,
  end:hard?["You're still here.","That's the achievement."]:['How barely you survived:',how]};
}

/* ---------- drawing the strip and the receipt ---------- */
function cover(x,im,X,Y,W,H,z=1,flip){const iw=im.naturalWidth||im.width,ih=im.naturalHeight||im.height,k=Math.max(W/iw,H/ih)*z,w=iw*k,h=ih*k;x.save();x.beginPath();x.rect(X,Y,W,H);x.clip();x.translate(X+W/2,0);if(flip)x.scale(-1,1);x.drawImage(im,-w/2,Y+(H-h)*.36,w,h);x.restore()}
let catImgs=[];
async function cats(){for(let i=0;i<60&&!self.CATS;i++)await wait(100);catImgs=await Promise.all(bill.cats.map(async([id])=>{const m=new Image;m.src=self.CATS?self.CATS[id]:'';try{await m.decode();return m}catch{return null}}))}
const CURT=[['#a5242b','#7f1920'],['#e4a5bd','#cf8aa6'],['#c6cce2','#a9b2d1'],['#e0b04a','#c4932f']];
function seat(x,m,X,Y,W,H,n){
 const[a,b]=CURT[n%4],g=x.createLinearGradient(X,0,X+W,0);for(let k=0;k<=18;k++)g.addColorStop(k/18,k%2?b:a);x.fillStyle=g;x.fillRect(X,Y,W,H);
 const sh=x.createLinearGradient(0,Y,0,Y+H);sh.addColorStop(0,'rgba(0,0,0,.28)');sh.addColorStop(.35,'rgba(0,0,0,0)');x.fillStyle=sh;x.fillRect(X,Y,W,H);
 const k=Math.min(W*.92/m.naturalWidth,H*.95/m.naturalHeight),w=m.naturalWidth*k,h=m.naturalHeight*k;x.save();x.beginPath();x.rect(X,Y,W,H);x.clip();x.shadowColor='rgba(0,0,0,.35)';x.shadowBlur=22;x.shadowOffsetX=9;x.drawImage(m,X+(W-w)/2,Y+H-h+2,w,h);x.restore();
}
function front(c){
 const x=c.getContext('2d'),mine=pics.filter(Boolean),W=548,H=422;x.fillStyle='#120d0b';x.fillRect(0,0,600,1800);
 for(let i=0;i<4;i++){const y=26+i*442,p=mine.length?mine[i%mine.length]:catImgs[i],again=mine.length&&i>=mine.length;
  if(p&&!mine.length)seat(x,p,26,y,W,H,i);else if(p)cover(x,p,26,y,W,H,again?1.22:1,again&&i%2);else{x.fillStyle='#a5242b';x.fillRect(26,y,W,H)}
  if(bw){const d=x.getImageData(26,y,W,H),a=d.data;for(let j=0;j<a.length;j+=4){let g=(a[j]*.35+a[j+1]*.52+a[j+2]*.13)/255;g=g<.5?2*g*g*.5+g*.5:1-(2*(1-g)*(1-g)*.5+(1-g)*.5);const n=(Math.random()-.5)*13;a[j]=22+g*228+n;a[j+1]=16+g*216+n;a[j+2]=11+g*188+n}x.putImageData(d,26,y)}
  if(!mine.length){const t=bill.cats[i][1];let s=50;do x.font=`900 ${s}px "Bodoni Moda",Didot,serif`;while(x.measureText(t).width>W-44&&(s-=2)>20);x.textAlign='center';x.lineJoin='round';x.lineWidth=11;x.strokeStyle='#120d0b';x.strokeText(t,300,y+H-28);x.fillStyle=x.strokeStyle='#fff';x.lineWidth=2.4;x.strokeText(t,300,y+H-28);x.fillText(t,300,y+H-28)}}
}
function back(c,p=1){
 const x=c.getContext('2d'),b=bill,L=44,R=556,D='"Bodoni Moda",Didot,serif',M=D;
 x.setTransform(1,0,0,1,0,0);x.fillStyle='#f1ecdd';x.fillRect(0,0,600,1800);
 const g=x.createLinearGradient(0,0,600,0);g.addColorStop(0,'rgba(90,60,20,.13)');g.addColorStop(.12,'rgba(90,60,20,0)');g.addColorStop(.88,'rgba(90,60,20,0)');g.addColorStop(1,'rgba(90,60,20,.13)');x.fillStyle=g;x.fillRect(0,0,600,1800);
 const ink=(t,X,Y,k=1.7)=>{x.strokeStyle=x.fillStyle;x.lineWidth=k;x.lineJoin='round';x.strokeText(t,X,Y);x.fillText(t,X,Y)};
 const fit=(t,s,f,w)=>{do x.font=f.replace('$',s);while(x.measureText(t).width>w&&(s-=2)>14);return s};
 const mid=(t,y,s,f,w=512)=>{fit(t,s,f,w);x.textAlign='center';ink(t,300,y,s>60?2.4:1.5)};
 const row=(a,v,y,s=35,w=700)=>{x.font=`${w} ${s}px ${M}`;x.textAlign='right';ink(v,R,y);const vw=x.measureText(v).width;x.textAlign='left';fit(a,s,`${w} $px ${M}`,R-L-vw-18);ink(a,L,y)};
 const dash=y=>{x.save();x.strokeStyle='#17291f';x.lineWidth=3;x.setLineDash([11,8]);x.beginPath();x.moveTo(L,y);x.lineTo(R,y);x.stroke();x.restore()};
 const sg=v=>(v<0?'\u2212':'+')+' '+Math.abs(v).toLocaleString('en-IN');
 x.fillStyle='#17452f';mid('2026',142,142,`900 $px ${D}`);mid('RECAP',232,104,`900 $px ${D}`);
 x.fillStyle='#17291f';const n=new Date,pd=v=>String(v).padStart(2,'0');
 row('BILL #'+(1000+(b.up*7-b.down*3)%9000),pd(n.getDate())+'.'+pd(n.getMonth()+1)+'.'+n.getFullYear(),290,30,600);dash(318);
 row('ITEM','AURA',362,31,600);
 let rows=b.rows;if(rows.length>13){const rest=rows.slice(12);rows=rows.slice(0,12).concat([[`+ ${rest.length} more things`,rest.reduce((s,r)=>s+r[1],0)]])}
 const gap=Math.min(62,650/rows.length);let y=362+gap;
 rows.forEach(r=>{x.fillStyle=r[1]<0?'#a5242b':'#17291f';row(r[0],sg(r[1]),y);y+=gap});
 x.fillStyle='#17291f';dash(1050);row('AURA GAINED',sg(b.up),1096);x.fillStyle=b.down?'#a5242b':'#17291f';row('AURA LOST',b.down?sg(b.down):'0',1140);x.fillStyle='#17291f';dash(1166);
 mid('TOTAL AURA',1212,31,`700 $px ${M}`);
 x.fillStyle='#a5242b';mid(Math.round(b.total*Math.min(1,p/.75)).toLocaleString('en-IN'),1350,150,`900 $px ${D}`);
 x.fillStyle='#17291f';mid(b.farm,1400,29,`700 $px ${M}`);
 const q=Math.max(0,Math.min(1,(p-.78)/.22));
 if(q>0){x.save();x.translate(300,1488);x.rotate(-.055);const k=1+(1-q)*1.6;x.scale(k,k);x.globalAlpha=q;x.fillStyle=x.strokeStyle='#17452f';const s=fit(b.title,54,`900 $px ${D}`,420);const w=x.measureText(b.title).width+52;x.lineWidth=6;x.strokeRect(-w/2,-49,w,98);x.lineWidth=2;x.strokeRect(-w/2+9,-40,w-18,80);x.textAlign='center';ink(b.title,0,s*.36,2);x.restore()}
 x.fillStyle='#17291f';mid(b.end[0],1590,31,`700 $px ${M}`);mid(b.end[1],1628,31,`700 $px ${M}`);
 let bx=L+36,s=b.total*31+7;while(bx<R-40){s=(s*1103515245+12345)%2147483648;const w=2+(s>>8)%4*2;x.fillRect(bx,1660,w,80);bx+=w+3+(s>>12)%3*2.5}
 mid('THANK YOU, 2027 AGAIN',1774,26,`700 $px ${M}`);
}

/* ---------- printing ---------- */
let ac,mutd=false;
const small=matchMedia('(pointer:coarse)').matches;
const noise=(t,v,f)=>{if(!ac||mutd)return;if(small){v=Math.min(.6,v*2.4);f=Math.max(520,f)}try{const n=ac.createBufferSource(),b=ac.createBuffer(1,ac.sampleRate*t,ac.sampleRate),d=b.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=(Math.random()*2-1)*(.55+.45*Math.sign(Math.sin(i/ac.sampleRate*6.283*46)));n.buffer=b;const l=ac.createBiquadFilter(),g=ac.createGain();l.type='bandpass';l.frequency.value=f;g.gain.setValueAtTime(v,ac.currentTime);g.gain.linearRampToValueAtTime(0,ac.currentTime+t);n.connect(l).connect(g).connect(ac.destination);n.start()}catch{}};
$('mute').onclick=()=>{mutd=!mutd;$('mute').textContent=mutd?'Sound off':'Sound on'};
const LOAD=['Developing','Reminiscing','Romanticising your year','Warming up the rollers','Counting aura','Finding your good side','Adding a little sparkle','Ignoring the bad hair days','Main-charactering','Checking your water intake','Almost believing it is over','Smoothing the edges'];
const ME={'Went to a concert':'Replaying that concert','Took a big trip':'Unpacking from that trip','Danced at a wedding':'Reviewing the dance footage','Met someone special':'Noticing you smiling','Quit something':'Framing the resignation','Said no':'Practising that no','Got a new job':'Printing the new lanyard','Moved out':'Looking for your spare keys','Told them how I felt':'Still proud of that text','Sat a big exam':'Marking your exam generously','What is water':'Pouring you a glass','Every single day':'Admiring the hydration','Heartbreak':'Putting your heart back','A toxic boss':'Muting your old boss','A group project':'Crediting you for the project','Texted the ex':'Hiding your phone','Slept at 4am':'Finding your sleep schedule','Unused gym plan':'Cancelling that gym plan','Impulse shopping':'Hiding the receipts'};
function lines(){
 const sh=a=>a.map(v=>[Math.random(),v]).sort((p,q)=>p[0]-q[0]).map(v=>v[1]),mix=sh(LOAD),me=sh(Object.keys(ME).filter(k=>S.pick[k]).map(k=>ME[k]).concat(S.own.flat().map(t=>'Adding '+t)));
 if(bill.hard)me.unshift('Hard year. Noted, with respect');
 return Array.from({length:9},(_,i)=>i%2&&me.length?me.shift():mix.shift());
}
/* own photos print in black and white, cats in colour; the button switches */
function look(){bw=pics.some(Boolean);$('tone').textContent=bw?'Show in colour':'Black and white'}
let run=0;
async function print(){
 const id=++run;bill=tally();look();show('booth');
 wake();
 const kit=$('kit'),st=$('strip'),h=kit.clientHeight,w=Math.min(kit.clientWidth*.52,(h*.715)/3);kit.style.setProperty('--w',w+'px');
 $('grab').style.display='none';$('dymo').style.visibility='';st.style.transition='none';st.style.transform='translateY(-101%)';
 const ready=Promise.all([cats(),document.fonts.load('900 40px "Bodoni Moda"').catch(()=>0)]);
 const L=lines();let li=0;const tell=()=>{$('loadt').textContent=L[li++%L.length]+'…'};
 tell();const tk=setInterval(tell,1750);kit.classList.add('run');
 for(let i=0;i<8;i++){noise(.4,.05,190);await wait(440);if(id!==run)return clearInterval(tk)}
 await ready;if(id!==run)return clearInterval(tk);front($('front1'));
 let y=0;const N=calm?4:20;
 for(let i=1;i<=N;i++){const a=y;y=i/N;const T=i%5?300:420,t0=performance.now();noise(T/1000,.13,820);
  await new Promise(r=>{const f=t=>{const k=Math.min(1,(t-t0)/T),e=k*k*(3-2*k);st.style.transform=`translateY(${-101+(a+(y-a)*e)*101}%)`;k<1?requestAnimationFrame(f):r()};requestAnimationFrame(f)});
  await wait(i%5?150:360);if(id!==run)return clearInterval(tk)}
 clearInterval(tk);kit.classList.remove('run');noise(.12,.3,1500);
 st.style.transition='transform .35s cubic-bezier(.5,0,.8,1.6)';st.style.transform='translateY(2.2%) rotate(-1.6deg)';
 $('dymo').style.visibility='hidden';$('grab').style.display='block';
}
$('grab').onclick=()=>{noise(.18,.25,2400);reveal()};

/* ---------- the bells: run a finger over them ---------- */
/* Phones allow sound only from inside a real tap, which counts when the finger lifts. Starting it any earlier
   leaves an iPhone with a sound engine that never switches on, so wait for that moment and start it there. */
let tapping=false;
const wake=()=>{
 if(ac&&ac.state==='running')return Promise.resolve();
 const ua=navigator.userActivation;if(small&&!tapping&&!(ua&&ua.isActive))return Promise.resolve();
 try{if(navigator.audioSession&&navigator.audioSession.type!=='playback')navigator.audioSession.type='playback'}catch{}
 try{if(ac&&small){const old=ac;ac=null;old.close().catch(()=>{})}
  ac=ac||new(window.AudioContext||window.webkitAudioContext)();
  const n=ac.createBufferSource();n.buffer=ac.createBuffer(1,1,22050);n.connect(ac.destination);n.start(0);return ac.resume()}catch{}
 return Promise.resolve()};
const bells=[...document.querySelectorAll('.bell')].map((e,i)=>({e,im:e.firstElementChild,th:0,v:0,k:[62,80,70][i],f:[1319,1976,1661][i],on:false}));
function tone(f,v,parts){
 if(!ac||mutd||ac.state!=='running')return false;const t=ac.currentTime,o=ac.createGain();o.gain.value=small?Math.min(.4,v*1.9):v;o.connect(ac.destination);
 parts.forEach(([m,g,d])=>{const n=ac.createOscillator(),e=ac.createGain();n.frequency.value=f*m;e.gain.setValueAtTime(0,t);e.gain.linearRampToValueAtTime(g,t+.004);e.gain.exponentialRampToValueAtTime(.0008,t+d);n.connect(e).connect(o);n.start(t);n.stop(t+d)});return true;
}
const ding=f=>tone(f,.13,[[1,1,1.5],[2.01,.45,.9],[2.76,.4,.6],[5.4,.22,.25]]);
let swinging=0,owed=[];
function swing(){if(swinging)return;swinging=1;let last=performance.now();requestAnimationFrame(function f(now){
 const dt=Math.min(.03,(now-last)/1000);last=now;let e=0;
 for(const b of bells){b.v+=(-b.th*b.k-b.v*1.7)*dt;b.th+=b.v*dt;e+=Math.abs(b.th)+Math.abs(b.v)*.1;b.e.style.transform=`rotate(${(-b.th).toFixed(2)}deg)`}
 if(e<.25){swinging=0;bells.forEach(b=>{b.th=b.v=0;b.e.style.transform=''});return}requestAnimationFrame(f)})}
/* one touch, one ring: a bell rings again only after the finger has left it */
function feel(x,y,dx){for(const b of bells){const r=b.im.getBoundingClientRect(),hit=x>r.left-7&&x<r.right+7&&y>r.top-12&&y<r.bottom+12;
 if(hit&&!b.on){b.v+=(dx<0?-1:1)*(calm?30:105);swing();if(!ding(b.f))owed.push(b.f)}b.on=hit}}
{const w=$('wreath');let px=0;
 w.addEventListener('pointerdown',e=>{px=e.clientX;wake();const r=w.getBoundingClientRect();feel(e.clientX,e.clientY,r.left+r.width/2-e.clientX)});
 w.addEventListener('pointermove',e=>{const dx=e.clientX-px;px=e.clientX;feel(e.clientX,e.clientY,dx)});
 /* phones allow sound only once the first touch lifts, so a bell touched before that rings then */
 w.addEventListener('pointerup',e=>{if(e.pointerType!=='mouse')bells.forEach(b=>b.on=false)});
 for(const n of['pointerleave','pointercancel'])w.addEventListener(n,()=>bells.forEach(b=>b.on=false))}

const unlock=async e=>{
 if(e.type==='pointerup'&&e.pointerType!=='mouse')return;
 tapping=true;setTimeout(()=>tapping=false);
 /* iPhones can leave sound "on" but stuck after a lock or app switch: if its clock has stopped, start afresh */
 if(ac&&ac.state==='running'){const t=ac.currentTime,n=performance.now();if(clock&&clock[0]===ac&&n-clock[2]>400&&t===clock[1])dropSound();else clock=[ac,t,n]}
 const q=owed;owed=[];try{await wake()}catch{}
 if(ac&&ac.state==='running')q.slice(-3).forEach((f,i)=>setTimeout(ding,i*130,f));else owed=q.concat(owed).slice(-3)};
let clock=null;function dropSound(){const old=ac;ac=null;clock=null;try{old&&old.close().catch(()=>{})}catch{}}
/* leaving the page ends its sound; the next touch starts a new one */
document.addEventListener('visibilitychange',()=>{if(document.hidden)dropSound()});addEventListener('pagehide',dropSound);
for(const n of['pointerup','touchend','click'])document.addEventListener(n,unlock,true);

/* ---------- the slider: the finger moves it, the scene follows ---------- */
const sl=$('start'),knob=$('knob'),pops=[...document.querySelectorAll('#day b')];let at=0,held=false,done=false,note=0,anim=0;
const part=(p,a,b)=>{const k=Math.max(0,Math.min(1,(p-a)/(b-a)));return k*k*(3-2*k)};
const reach=()=>sl.clientWidth-knob.offsetWidth-16;
function draw(p){
 at=p;const m=reach(),x=p*m,r=knob.offsetWidth/2,H=sl.clientHeight,up=(e,y,o)=>{e.style.transform=`translateY(${y}px)`;e.style.opacity=o};
 knob.style.transform=`translateX(${x}px)`;$('ball').style.transform=`rotate(${calm?0:x/r}rad)`;$('halo').style.transform=`translateX(${x+8+r}px)`;
 const f=part(p,.74,.95);$('face').style.opacity=f;$('face').style.transform=`rotate(${(1-f)*-70}deg) scale(${.8+.2*f})`;
 const n=part(p,.04,.48);up($('night'),n*H*.95,1-n*n);$('stars').style.opacity=1-part(p,.15,.6);
 $('daysky').style.opacity=part(p,.28,.8);$('flakes').style.opacity=part(p,.6,.95);
 const d=part(p,.38,.74);up($('day'),(1-d)*H*.9,Math.min(1,d*1.6));
 pops.forEach((e,i)=>{const k=part(p,.42+i*.05,.66+i*.05);e.style.transform=`translateY(${(1-k)*H*.9-Math.sin(k*Math.PI)*7}px)`});
 $('golabel').style.opacity=1-part(p,.03,.22);sl.setAttribute('aria-valuenow',Math.round(p*100));
 /* a little scale rings out on the way across */
 const s=Math.floor(p*7);if(s>note&&held&&s<7)tone(988*2**([0,2,4,7,9,12,14][s]/12),.045,[[1,1,.5],[2.76,.3,.2]]);note=s;
}
function glide(to,then){const id=++anim,from=at,t0=performance.now(),D=calm?1:180+Math.abs(to-from)*420;requestAnimationFrame(function f(now){if(id!==anim)return;const k=Math.min(1,Math.max(0,now-t0)/D);draw(from+(to-from)*(1-(1-k)**3));k<1?requestAnimationFrame(f):then&&then()})}
function resetSlide(){anim++;held=done=false;note=0;draw(0)}
function arrive(){
 if(done)return;done=true;held=false;
 glide(1,async()=>{const id=anim;if(!ding(1319))owed=[1319,1976];else setTimeout(()=>ding(1976),130);try{navigator.vibrate&&navigator.vibrate(25)}catch{}sparkle();await wait(calm?350:850);if(id===anim&&$('home').classList.contains('on')){S=fresh();S.step=0;ask()}});
}
function sparkle(){
 if(calm)return;const r=knob.getBoundingClientRect(),X=r.left+r.width/2,Y=r.top+r.height/2;
 for(let i=0;i<16;i++){const e=el('img'),a=i/16*6.283+Math.random()*.4,q=52+Math.random()*52,z=9+Math.random()*13;e.src=ART[i%3?'star':'holly'];e.alt='';e.style.cssText=`position:fixed;left:${X-z/2}px;top:${Y-z/2}px;width:${z}px;pointer-events:none;z-index:9`;document.body.append(e);
  e.animate([{transform:'scale(0)',opacity:1},{transform:`translate(${Math.cos(a)*q}px,${Math.sin(a)*q-14}px) rotate(${a*60}deg) scale(1)`,opacity:1,offset:.55},{transform:`translate(${Math.cos(a)*q*1.15}px,${Math.sin(a)*q+26}px) rotate(${a*110}deg) scale(.6)`,opacity:0}],{duration:850,easing:'ease-out'}).onfinish=()=>e.remove()}
}
{let sx=0,s0=0,far=0;
 sl.addEventListener('pointerdown',e=>{if(done)return;anim++;held=true;far=0;sx=e.clientX;s0=at;note=Math.floor(at*7);wake();try{sl.setPointerCapture(e.pointerId)}catch{}});
 sl.addEventListener('pointermove',e=>{if(!held)return;const dx=e.clientX-sx;far=Math.max(far,Math.abs(dx));draw(Math.max(0,Math.min(1,s0+dx/reach())));if(at>=.995){wake();arrive()}});
 const drop=()=>{if(!held)return;held=false;wake();if(at>.78)arrive();else if(far<6)glide(.09,()=>glide(0));else glide(0)};
 sl.addEventListener('pointerup',drop);sl.addEventListener('pointercancel',drop);
 sl.addEventListener('click',e=>{if(!e.detail&&!done){wake();arrive()}});
 sl.addEventListener('keydown',e=>{if(done)return;const d={ArrowRight:.1,ArrowUp:.1,ArrowLeft:-.1,ArrowDown:-.1}[e.key];if(d){e.preventDefault();anim++;draw(Math.max(0,Math.min(1,at+d)));if(at>.99)arrive()}else if(e.key==='Enter'||e.key===' '||e.key==='End'){e.preventDefault();wake();arrive()}});
 draw(0);addEventListener('resize',()=>{if($('home').classList.contains('on'))draw(at)})}

/* ---------- result ---------- */
let seen=false;
/* confetti: one burst from each bottom corner, then it flutters down */
let party=0;
function confetti(){
 const c=$('confetti'),x=c.getContext('2d'),id=++party;if(calm)return;
 const W=c.clientWidth,H=c.clientHeight,d=Math.min(2,devicePixelRatio||1);c.width=W*d;c.height=H*d;
 const col=['#eee9da','#e4a5bd','#c6cce2','#e0b04a','#2f7a50','#ffffff'],R=(a,b)=>a+Math.random()*(b-a),n=Math.min(170,90+W/8),v=Math.sqrt(H)*39,bits=[];
 for(let i=0;i<n;i++){const l=i%2,a=R(.95,1.5),s=v*R(.55,1.08);bits.push({x:l?-8:W+8,y:H*.82,vx:Math.cos(a)*s*(l?1:-1)*Math.min(1.25,.62+W/1400),vy:-Math.sin(a)*s,w:R(6,11),h:R(9,17),r:R(0,6),vr:R(-7,7),t:R(0,6),vt:R(6,13),k:col[i%col.length],o:i%5===0,z:R(0,.28)})}
 let last=performance.now(),age=0;
 const f=now=>{if(id!==party)return;const dt=Math.min(.033,(now-last)/1000);last=now;age+=dt;x.setTransform(d,0,0,d,0,0);x.clearRect(0,0,W,H);let live=0;
  for(const b of bits){if(age<b.z){live++;continue}
   b.vx*=1-1.5*dt;b.vy+=900*dt;if(b.vy>0)b.vy*=1-3.2*dt;b.x+=(b.vx+Math.sin(age*3+b.t)*26)*dt;b.y+=b.vy*dt;b.r+=b.vr*dt;b.t+=b.vt*dt;if(b.y>H+20)continue;live++;
   x.save();x.translate(b.x,b.y);x.rotate(b.r);x.scale(1,Math.cos(b.t));x.globalAlpha=Math.min(1,Math.max(0,5.2-age));x.fillStyle=b.k;if(b.o){x.beginPath();x.arc(0,0,b.w*.55,0,7);x.fill()}else x.fillRect(-b.w/2,-b.h/2,b.w,b.h);x.restore()}
  live&&age<5.2?requestAnimationFrame(f):x.clearRect(0,0,W,H)};
 requestAnimationFrame(f);
}
function size(){const h=$('done').clientHeight-190,w=$('done').clientWidth;$('card').style.setProperty('--cw',Math.round(Math.max(204,Math.min(h/3,w*.8,300)))+'px')}
async function reveal(){
 seen=false;$('card').classList.remove('flip');$('flip').textContent='Flip it';show('done');size();
 front($('front2'));
 $('done').classList.add('in');setTimeout(confetti,380);setTimeout(()=>$('done').classList.remove('in'),800);
 try{await Promise.all(['900 60px "Bodoni Moda"','700 30px "Bodoni Moda"','600 30px "Bodoni Moda"'].map(f=>document.fonts.load(f)))}catch{}
 if(!seen)back($('back1'),0);
}
function flip(){
 const on=$('card').classList.toggle('flip');$('card').setAttribute('aria-label',on?`Your receipt. Total aura ${bill.total}. ${bill.title}. Tap to flip.`:'Your photo strip. Tap to flip.');
 $('flip').textContent=on||seen?'Share it':'Flip it';noise(.12,.12,2600);
 if(on&&!seen){seen=true;if(calm)return back($('back1'),1);const t0=performance.now()+450;let hit=0;const f=t=>{const p=Math.max(0,Math.min(1,(t-t0)/1700));back($('back1'),p);if(p>.97&&!hit){hit=1;noise(.1,.4,240)}p<1&&requestAnimationFrame(f)};requestAnimationFrame(f)}
}
$('card').onclick=flip;
$('flip').onclick=()=>seen?share():flip();
$('tone').onclick=()=>{bw=!bw;$('tone').textContent=bw?'Show in colour':'Black and white';front($('front2'));if($('card').classList.contains('flip'))flip()};
$('again').onclick=()=>{run++;party++;S=fresh();pics=[null,null,null,null];show('home')};
addEventListener('resize',()=>{if($('done').classList.contains('on'))size()});

/* ---------- story picture, 1080 x 1920 ---------- */
let kind='both',blob=null,dl=null;
if(window.claude?.use)window.claude.use('downloads').then(d=>{dl=d;btn()}).catch(()=>{});
const fileOf=()=>blob&&new File([blob],'2026-recap.jpg',{type:'image/jpeg'});
const canShare=()=>{try{return !!(blob&&navigator.canShare&&navigator.canShare({files:[fileOf()]}))}catch{return false}};
function btn(){const s=canShare();$('save').hidden=!s&&!dl;$('save').textContent=s?'Share to story':'Save picture'}
function story(){
 const c=el('canvas');c.width=1080;c.height=1920;const x=c.getContext('2d'),f=el('canvas'),b=el('canvas');f.width=b.width=600;f.height=b.height=1800;front(f);back(b,1);
 x.fillStyle='#17452f';x.fillRect(0,0,1080,1920); const art=(k,cx,cy,w,r=0)=>{const m=artImg[k],h=w*m.naturalHeight/m.naturalWidth;x.save();x.translate(cx,cy);x.rotate(r);x.drawImage(m,-w/2,-h/2,w,h);x.restore()},hang=(k,cx,cy,w)=>{x.fillStyle='#e8c98c';x.fillRect(cx-2,0,4,cy-w*.5);art(k,cx,cy,w)};
 hang('ballA',96,150,150);hang('ballB',984,130,150);
 const put=(im,cx,w,r)=>{x.save();x.translate(cx,970);x.rotate(r);x.fillStyle='rgba(5,22,14,.45)';x.fillRect(-w/2+16,-w*1.5+18,w,w*3);x.drawImage(im,-w/2,-w*1.5,w,w*3);x.restore()};
 kind==='both'?(put(f,288,484,-.018),put(b,792,484,.014)):put(kind==='pics'?f:b,540,528,-.02);
 x.fillStyle='#eee9da';x.textAlign='center';x.font='900 104px "Bodoni Moda",Didot,serif';x.strokeStyle='#eee9da';x.lineWidth=2.5;const tt='2026 Recap';x.font=x.font.replace('104px','100px');x.strokeText(tt,540,172);x.fillText(tt,540,172);
 art('giftA',128,1800,230,-.06);art('giftB',958,1806,220,.05);art('holly',540,1812,200);
 $('out').src=c.toDataURL('image/jpeg',.92);blob=null;c.toBlob(v=>{blob=v;btn()},'image/jpeg',.92);
}
function share(){story();$('sheet').showModal()}
$('seg').onclick=e=>{const k=e.target.dataset.k;if(!k)return;kind=k;document.querySelectorAll('#seg button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.k===k));story()};
$('close').onclick=()=>$('sheet').close();
$('save').onclick=async()=>{if(!blob)return;try{canShare()?await navigator.share({files:[fileOf()]}):await dl.save({filename:'2026-recap.jpg',data:blob})}catch(e){if(e&&e.name!=='AbortError')$('tip').textContent='That didn\'t go through. Press and hold the picture to save it instead.'}};

/* keep typed answers if the page updates while open */
const h=window.claude?.hot;h?.snapshot?.(()=>({S}));
const boot=d=>{if(d&&d.S&&d.S.step>=0&&Array.isArray(d.S.own?.[0])){S=Object.assign(fresh(),d.S);S.step=Math.min(5,S.step);ask()}};
h?.ready?h.ready(boot):boot(h?.data);
}

/* installable, and still opens offline after the first visit */
if('serviceWorker'in navigator&&location.protocol==='https:')navigator.serviceWorker.register('sw.js').catch(()=>{});
