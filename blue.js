/* ثيم «المصحف الأزرق» — الوسيلة
   الزخارف كلها مرسومة برمجيًا (SVG) من الصفر، فتبقى حادة مع أي تكبير، وحجمها كيلوبايتات قليلة.
   وحدة القياس u: عرض الصفحة 756 وحدة وارتفاع الإطار 1116. حجم الخط 40 وحدة، والسطر 1.72 منه. */
(function(){
const PAL={
 day:{ink:'#15242d',g1:'#12a0de',g2:'#0a6a9c',g3:'#8ed2f0',g4:'#c4e9f8',page:'#ddf2fb',vine:'#ffffff',pk:'#dd2f8b',pk2:'#f8bcdb',paper:'#ffffff'},
 night:{ink:'#04101a',g1:'#1a6c94',g2:'#0d415c',g3:'#4594b5',g4:'#2b6680',page:'#0f2531',vine:'#c9e2ec',pk:'#b04480',pk2:'#d99abf',paper:'#0b1b25'}};
const f=n=>(+n).toFixed(1).replace(/\.0$/,''),R=Math.PI/180;
const at=(x,y,a,s,b)=>`<g transform="translate(${f(x)} ${f(y)}) rotate(${f(a)}) scale(${s})">${b}</g>`;
const flip=(w,b)=>b+`<g transform="matrix(-1 0 0 1 ${w} 0)">${b}</g>`;

function kit(C){
 // غصن أبيض محدد بالحبر: كل الحدود أولًا ثم البياض فوقها، فتتصل الأغصان ببعضها
 const vine=(ds,w,o=1.8)=>`<g fill="none" stroke-linecap="round" stroke-linejoin="round"><path d="${ds.join('')}" stroke="${C.ink}" stroke-width="${w+o}"/><path d="${ds.join('')}" stroke="${C.vine}" stroke-width="${w}"/></g>`;
 // حلزون يبدأ من الطرف الخارجي (زاوية a) ويلتف للداخل
 const curl=(cx,cy,r,a,dir=1,turn=1.35)=>{let d='';const n=22;for(let i=0;i<=n;i++){const t=i/n,q=(a+dir*360*turn*t)*R,k=r*(1-.78*t);d+=(i?'L':'M')+f(cx+Math.cos(q)*k)+' '+f(cy+Math.sin(q)*k)}return d};
 const leaf=(fill,sw=1)=>`<path d="M0 0C-7-5-8-15 1-24C2-16 9-12 6-5C5-2 3 0 0 0Z" fill="${fill}" stroke="${C.ink}" stroke-width="${sw}"/><path d="M1-3C-2-8-2-13 0-18" fill="none" stroke="${C.ink}" stroke-width="${sw*.6}"/>`;
 const petal=(fill,sw)=>`<path d="M0 0C-7-4-7-13 0-18C7-13 7-4 0 0Z" fill="${fill}" stroke="${C.ink}" stroke-width="${sw}"/>`;
 const flower=(n,a,b,sw=1.2)=>{let s='';for(let i=0;i<n;i++)s+=`<g transform="rotate(${f(360/n*i)})">${petal(a,sw)}<path d="M0-4V-11" stroke="${b}" stroke-width="2.4" stroke-linecap="round"/></g>`;return s+`<circle r="4.4" fill="${b}" stroke="${C.ink}" stroke-width="${sw}"/>`};
 // زهرة لوتس متجهة لأعلى
 const palm=(a,b,c,sw=1.2)=>`<g stroke="${C.ink}" stroke-width="${sw}" stroke-linejoin="round">`+
  flip(0,`<path d="M0 6C-10 8-22 2-25-10C-17-9-9-5 0 6Z" fill="${c}"/><path d="M0 5C-13 0-20-10-17-23C-8-18-2-8 0 5Z" fill="${a}"/>`)+
  `<path d="M0 6C-10-6-9-20 0-32C9-20 10-6 0 6Z" fill="${b}"/><path d="M0 1C-4-6-4-13 0-20C4-13 4-6 0 1Z" fill="${c}"/><path d="M-7 6C-5 13 5 13 7 6C3 3-3 3-7 6Z" fill="${a}"/></g>`;
 const bud=(a,sw=1.2)=>`<path d="M0 5C-7 2-6-6 0-13C6-6 7 2 0 5Z" fill="${a}" stroke="${C.ink}" stroke-width="${sw}"/>`;
 const lg=(id,a,b,v=1)=>`<linearGradient id="${id}" x1="0" y1="0" x2="${v?0:1}" y2="${v?1:0}"><stop stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient>`;
 return{vine,curl,leaf,petal,flower,palm,bud,lg}}

const svg=(w,h,defs,b)=>`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}" preserveAspectRatio="none"><defs>${defs}</defs>${b}</svg>`;

// شريط زخرفي حول مستطيل: وحدة متكررة + ركن. الوحدة 70×32 وحافتها الخارجية عند y=0
function border(W,H,T,nx,ny,tile,corner){
 const k=T/32,lx=(W-2*T)/nx,ly=(H-2*T)/ny;let s='';
 const row=(n,l,tr)=>{let r='';for(let i=0;i<n;i++)r+=`<use href="#t" transform="translate(${f(T+i*l)} 0) scale(${(l/70).toFixed(4)} ${k.toFixed(4)})"/>`;return`<g transform="${tr}">${r}</g>`};
 s+=row(nx,lx,'')+row(nx,lx,`translate(${W} ${H}) rotate(180)`)+row(ny,ly,`translate(${W} 0) rotate(90)`)+row(ny,ly,`translate(0 ${H}) rotate(-90)`);
 [[0,0,0],[W,0,90],[W,H,180],[0,H,270]].forEach(c=>s+=`<use href="#c" transform="translate(${c[0]} ${c[1]}) rotate(${c[2]}) scale(${k.toFixed(4)})"/>`);
 return{defs:`<g id="t">${tile}</g><g id="c">${corner}</g>`,s}}

function tiles(C,K,rich){
 const a=rich?C.pk2:C.g4,b=rich?C.pk:C.g3;
 const tile=`<path d="M0 32V11C9 3 25 9 35 .8C45 9 61 3 70 11V32Z" fill="url(#gb)" stroke="${C.ink}" stroke-width=".9"/>`+
  `<path d="M10 32C10 21 24 16 35 9C46 16 60 21 60 32Z" fill="${C.g2}" stroke="${C.ink}" stroke-width=".7"/>`+
  K.vine([K.curl(19,21.5,7.6,-20,-1,1.15),K.curl(51,21.5,7.6,200,1,1.15),'M35 30C31 30 28 26 26 19','M35 30C39 30 42 26 44 19','M0 27C5 27 8 22 11.5 21.5','M70 27C65 27 62 22 58.5 21.5','M0 14C6 9 14 12 20 11','M70 14C64 9 56 12 50 11'],2)+
  at(35,21.5,0,.52,K.palm(b,a,C.vine,1.7))+at(0,24,0,.62,K.bud(a,1.5))+at(70,24,0,.62,K.bud(a,1.5))+
  at(19,21.5,0,.16,K.flower(5,C.vine,b,3))+at(51,21.5,0,.16,K.flower(5,C.vine,b,3));
 const corner=`<path d="M1 1C14 3 24 4 32 11V32H11C4 24 3 14 1 1Z" fill="url(#gb)" stroke="${C.ink}" stroke-width=".9"/><path d="M32 16C24 14 17 15 9 9C15 17 14 24 16 32H32Z" fill="${C.g2}" stroke="${C.ink}" stroke-width=".7"/>`+
  K.vine([K.curl(26,18.5,5,200,-1,1),K.curl(18.5,26,5,-110,1,1)],1.8)+at(22,22,-45,.62,K.palm(b,a,C.vine,1.6));
 return[tile,corner]}

function frame(C,H=1116){const K=kit(C),W=756,T=32,[t,c]=tiles(C,K,false),B=border(W,H,T,10,Math.max(8,Math.round((H-2*T)/70.13)),t,c);
 return svg(W,H,K.lg('gb',C.g3,C.g1)+B.defs,`<rect x="16" y="16" width="${W-32}" height="${H-32}" fill="${C.page}"/>`+B.s+
  `<rect x="32" y="32" width="${W-64}" height="${H-64}" fill="${C.page}" stroke="${C.ink}" stroke-width="1.4"/><rect x="35.5" y="35.5" width="${W-71}" height="${H-71}" fill="none" stroke="${C.g1}" stroke-width="1.6"/>`)}

// لوحة عنوان السورة 672×66 (أو ارتفاع أكبر للافتتاحية)
function panel(C,K,w,h,rich){
 const a=rich?C.pk2:C.g4,b=rich?C.pk:C.g3,m=h/2,cw=rich?250:270,x0=(w-cw)/2;
 const s=h/66,side=`<g transform="scale(${s.toFixed(3)})">`+(()=>{const e=(x0+14)/s;let q='',v=[];
   const n=Math.max(2,Math.round((e-20)/62)),l=(e-14)/n;
   for(let i=0;i<n;i++){const x=10+i*l+l/2;
     v.push(K.curl(x-l*.22,20,10,60,-1,1.2),K.curl(x-l*.22,46,10,-60,1,1.2),`M${f(x-l/2)} 33C${f(x-l*.3)} 33 ${f(x-l*.25)} 31 ${f(x-l*.12)} 29`,`M${f(x-l/2)} 33C${f(x-l*.3)} 33 ${f(x-l*.25)} 35 ${f(x-l*.12)} 37`,`M${f(x-l*.1)} 28C${f(x+l*.1)} 8 ${f(x+l*.35)} 14 ${f(x+l*.5)} 6`,`M${f(x-l*.1)} 38C${f(x+l*.1)} 58 ${f(x+l*.35)} 52 ${f(x+l*.5)} 60`);
     q+=at(x+l*.2,33,0,.92,K.flower(6,a,b,1.3))+at(x-l*.22,20,30,.26,K.flower(5,C.vine,b,2.4))+at(x-l*.22,46,30,.26,K.flower(5,C.vine,b,2.4))+at(x-l*.5,33,90,.6,K.bud(b,1.6))+at(x+l*.5,9,200,.42,K.leaf(a,1.8))+at(x+l*.5,57,-20,.42,K.leaf(a,1.8))}
   return K.vine(v,2.4)+q})()+'</g>';
 const cart=`M${x0} ${m}C${x0+12} ${m-4} ${x0+15} ${m-9} ${x0+17} ${m-h*.2}C${x0+27} ${m-h*.2} ${x0+33} ${m-h*.27} ${x0+36} ${5}H${w-x0-36}C${w-x0-33} ${m-h*.27} ${w-x0-27} ${m-h*.2} ${w-x0-17} ${m-h*.2}C${w-x0-15} ${m-9} ${w-x0-12} ${m-4} ${w-x0} ${m}C${w-x0-12} ${m+4} ${w-x0-15} ${m+9} ${w-x0-17} ${m+h*.2}C${w-x0-27} ${m+h*.2} ${w-x0-33} ${m+h*.27} ${w-x0-36} ${h-5}H${x0+36}C${x0+33} ${m+h*.27} ${x0+27} ${m+h*.2} ${x0+17} ${m+h*.2}C${x0+15} ${m+9} ${x0+12} ${m+4} ${x0} ${m}Z`;
 return`<rect x="1" y="1" width="${w-2}" height="${h-2}" fill="${rich?C.g1:C.g2}" stroke="${C.ink}" stroke-width="1.6"/>`+flip(w,side)+
  `<path d="${cart}" fill="${C.page}" stroke="${C.ink}" stroke-width="5.6"/><path d="${cart}" fill="${rich?C.paper:C.page}" stroke="${C.vine}" stroke-width="3"/>`+
  `<rect x="3.4" y="3.4" width="${w-6.8}" height="${h-6.8}" fill="none" stroke="${C.vine}" stroke-width="2.6"/><rect x="5.4" y="5.4" width="${w-10.8}" height="${h-10.8}" fill="none" stroke="${C.ink}" stroke-width=".9"/>`}
const head=C=>svg(672,66,'',panel(C,kit(C),672,66,false));

// ربع مجال نباتي لأركان الافتتاحية: ينمو من الركن (0,0) في مربع s
function spandrel(C,K){
 const half=['M12 14C44 18 62 22 88 18',K.curl(118,42,26,-150,1,1.25),K.curl(176,34,20,-150,1,1.2),'M88 18C104 6 140 8 158 20','M150 26C176 0 208 10 222 22',K.curl(230,34,13,-110,1,1.1)];
 const sw=d=>d.replace(/(-?[\d.]+) (-?[\d.]+)/g,'$2 $1');
 const v=[K.curl(64,64,38,-135,1,1.3),...half,...half.map(sw)];
 const g='M0 0H262C240 14 250 44 222 52C204 60 196 50 186 58C172 82 138 72 126 84C116 100 104 104 92 92C104 104 100 116 84 126C72 138 82 172 58 186C50 196 60 204 52 222C44 250 14 240 0 262Z';
 const pts=[[118,42,.8,1],[176,34,.62,0],[230,34,.42,1]];
 return`<path d="${g}" fill="${C.g2}" stroke="${C.ink}" stroke-width="3.4"/><path d="${g}" fill="none" stroke="${C.vine}" stroke-width="1.6"/>`+K.vine(v,3,2.2)+at(64,64,-45,1.2,K.flower(8,C.pk2,C.pk))+at(17,17,135,.72,K.palm(C.pk,C.pk2,C.vine))+
  pts.map(p=>[[p[0],p[1]],[p[1],p[0]]].map(q=>at(q[0],q[1],0,p[2],K.flower(p[3]?6:5,p[3]?C.pk2:C.vine,C.pk,1.4))).join('')).join('')+
  [[88,18,70],[150,14,130],[206,10,60],[86,34,170],[150,52,100],[204,46,140]].map(p=>at(p[0],p[1],p[2],.6,K.leaf(C.g3,1.4))+at(p[1],p[0],90-p[2],.6,K.leaf(C.g3,1.4))).join('')}

function opening(C){const K=kit(C),W=756,H=1116,T=46,[t,c]=tiles(C,K,true),B=border(W,H,T,7,11,t,c);
 const cx=378,cy=558,ix=66,iw=W-132;let s=`<rect x="22" y="22" width="${W-44}" height="${H-44}" fill="${C.g1}"/>`+B.s;
 // شريط مجدول بين الإفريز والمجال
 s+=`<rect x="46" y="46" width="${W-92}" height="${H-92}" fill="${C.g2}" stroke="${C.ink}" stroke-width="1.4"/>`;
 const link=(n,l,tr)=>{let r='';for(let i=0;i<n;i++){const x=(i+.5)*l;r+=`<path d="M${f(x)} -5L${f(x+5)} 0L${f(x)} 5L${f(x-5)} 0Z" fill="${i%2?C.pk:C.vine}" stroke="${C.ink}" stroke-width=".9"/><path d="M${f(x+7)} -4Q${f(x+l/2)} 5 ${f(x+l-7)} -4M${f(x+7)} 4Q${f(x+l/2)} -5 ${f(x+l-7)} 4" fill="none" stroke="${C.g3}" stroke-width="1.5"/>`}return`<g transform="${tr}">${r}</g>`};
 s+=link(24,(W-112)/24,`translate(56 55)`)+link(24,(W-112)/24,`translate(56 ${H-55})`)+link(38,(H-112)/38,`translate(55 56) rotate(90)`)+link(38,(H-112)/38,`translate(${W-55} 56) rotate(90)`);
 s+=`<rect x="64" y="64" width="${W-128}" height="${H-128}" fill="${C.pk2}" stroke="${C.ink}" stroke-width="1.4"/><rect x="70" y="70" width="${W-140}" height="${H-140}" fill="${C.page}" stroke="${C.ink}" stroke-width="1"/>`;
 const pw=W-152;s+=`<g transform="translate(76 76)">${panel(C,K,pw,100,true)}</g><g transform="translate(76 ${H-176})">${panel(C,K,pw,100,true)}`+at(pw/2,56,0,1.05,K.palm(C.pk,C.pk2,C.g3))+K.vine([`M${pw/2-10} 62C${pw/2-40} 78 ${pw/2-46} 40 ${pw/2-74} 48`,`M${pw/2+10} 62C${pw/2+40} 78 ${pw/2+46} 40 ${pw/2+74} 48`],2.4)+at(pw/2-74,48,-70,.6,K.leaf(C.g3,1.6))+at(pw/2+74,48,60,.6,K.leaf(C.g3,1.6))+'</g>';
 // المجال الأوسط
 const fy=184,fh=H-368;s+=`<clipPath id="fc"><rect x="76" y="${fy}" width="${pw}" height="${fh}"/></clipPath><rect x="76" y="${fy}" width="${pw}" height="${fh}" fill="${C.g1}" stroke="${C.ink}" stroke-width="1.4"/><g clip-path="url(#fc)">`;
 const sp=spandrel(C,K);[[78,fy+2,1,1],[W-78,fy+2,-1,1],[78,fy+fh-2,1,-1],[W-78,fy+fh-2,-1,-1]].forEach(q=>s+=`<g transform="matrix(${q[2]} 0 0 ${q[3]} ${q[0]} ${q[1]})">${sp}</g>`);
 s+=at(cx,fy+34,180,.95,K.palm(C.pk,C.pk2,C.g3))+at(cx,fy+fh-34,0,.95,K.palm(C.pk,C.pk2,C.g3))+'</g>';
 // شمسة مفصصة بستة عشر فصًا
 const lobes=(r,d,n=16)=>{let p='';for(let i=0;i<=n;i++){const a=(360/n*i-90)*R,x=cx+Math.cos(a)*r,y=cy+Math.sin(a)*r;p+=i?`A${f(d)} ${f(d)} 0 0 1 ${f(x)} ${f(y)}`:`M${f(x)} ${f(y)}`}return p+'Z'};
 s+=`<path d="${lobes(284,87)}" fill="${C.vine}" stroke="${C.ink}" stroke-width="1.6"/><path d="${lobes(280.5,86)}" fill="${C.g2}" stroke="${C.ink}" stroke-width="1"/>`;
 for(let i=0;i<16;i++){const a=360/16*i+11.25;s+=at(cx+Math.sin(a*R)*287,cy-Math.cos(a*R)*287,a,.36,K.palm(C.pk,C.pk2,C.vine,2.2))}
 s+=`<circle cx="${cx}" cy="${cy}" r="276" fill="${C.pk2}" stroke="${C.ink}" stroke-width="1.4"/><circle cx="${cx}" cy="${cy}" r="272" fill="${C.page}" stroke="${C.ink}" stroke-width="1"/>`;
 // نجوم خافتة في خلفية النص
 let g='';for(let i=0;i<12;i++)g+=`<circle cx="${f(cx+Math.sin(i*30*R)*134)}" cy="${f(cy-Math.cos(i*30*R)*134)}" r="134"/>`;
 s+=`<g fill="none" stroke="${C.vine}" stroke-width="1.6" opacity="${C===PAL.day?.55:.07}">${g}</g>`;
 return svg(W,H,K.lg('gb',C.g3,C.g1)+B.defs,s)}

// الغلاف: ترنجة وسطى بتماثل دوراني، وأربعة أرباع في الأركان
function cover(C0){const C={...PAL.day,g1:'#0f8fca',page:'#ffffff'},K=kit(C),W=756,H=1116,T=52,[t,c]=tiles(C,K,true),B=border(W,H,T,6,9,t,c),cx=378,cy=558;
 const night=C0!==PAL.day;
 let s=`<rect width="${W}" height="${H}" fill="url(#lx)"/>`;
 s+=`<g transform="translate(18 18) scale(${(W-36)/W} ${(H-36)/H})">${B.s}<rect x="52" y="52" width="${W-104}" height="${H-104}" fill="url(#lx)" stroke="${C.ink}" stroke-width="1.6"/><rect x="59" y="59" width="${W-118}" height="${H-118}" fill="none" stroke="${C.g3}" stroke-width="2.4"/><rect x="65" y="65" width="${W-130}" height="${H-130}" fill="none" stroke="${C.pk2}" stroke-width="1.2"/></g>`;
 const ring=(n,r,a0,fn)=>{let q='';for(let i=0;i<n;i++)q+=`<g transform="rotate(${f(a0+360/n*i)})"><g transform="translate(0 ${-r})">${fn(i)}</g></g>`;return q};
 const ogee=(rx,ry)=>{ // محيط الترنجة: ربع مفصص يتكرر بالتماثل
  const Q=[[0,-ry],[.1*rx,-.9*ry,.24*rx,-.84*ry,.36*rx,-.8*ry],[.47*rx,-.77*ry,.45*rx,-.67*ry,.44*rx,-.62*ry],[.62*rx,-.64*ry,.74*rx,-.56*ry,.7*rx,-.4*ry],[.88*rx,-.38*ry,.94*rx,-.2*ry,.86*rx,-.12*ry],[.9*rx,-.06*ry,.95*rx,-.02*ry,rx,0]];
  const pts=[Q[0]];Q.slice(1).forEach(q=>pts.push([q[0],q[1]],[q[2],q[3]],[q[4],q[5]]));
  const q2=pts.slice(0,-1).reverse().map(p=>[p[0],-p[1]]),q3=pts.slice(1).map(p=>[-p[0],-p[1]]),q4=pts.slice(0,-1).reverse().map(p=>[-p[0],p[1]]);
  const all=[...pts,...q2,...q3,...q4];let d=`M${f(all[0][0])} ${f(all[0][1])}`;for(let i=1;i<all.length;i+=3)d+='C'+all.slice(i,i+3).map(p=>f(p[0])+' '+f(p[1])).join(' ');return d+'Z'};
 const med=()=>{let m=`<path d="${ogee(272,404)}" fill="${C.g1}" stroke="${C.ink}" stroke-width="3"/><path d="${ogee(256,384)}" fill="${C.g4}" stroke="${C.ink}" stroke-width="1.4"/><clipPath id="mc"><path d="${ogee(255,383)}"/></clipPath><g clip-path="url(#mc)">`;
  m+=ring(8,196,22.5,()=>`<ellipse rx="52" ry="66" fill="${C.g1}" stroke="${C.ink}" stroke-width="1.2"/>`);
  m+=ring(8,196,0,()=>`<ellipse rx="38" ry="58" fill="${C.pk2}" stroke="${C.ink}" stroke-width="1.2"/>`);
  m+=ring(8,196,22.5,()=>K.vine([K.curl(-24,8,23,80,1,1.25),K.curl(24,8,23,100,-1,1.25),'M0 52C-6 38-16 34-22 31','M0 52C6 38 16 34 22 31','M-46 0C-52-30-20-52 0-62','M46 0C52-30 20-52 0-62'],3,2.2)+at(-24,8,0,.8,K.flower(5,C.vine,C.pk,1.8))+at(24,8,0,.8,K.flower(5,C.vine,C.pk,1.8))+at(0,-40,0,.8,K.palm(C.g2,C.g3,C.vine)));
  m+=ring(8,196,0,()=>at(0,4,0,1.25,K.palm(C.pk,C.pk2,C.g3))+at(0,40,180,.8,K.bud(C.pk)));
  // الحشوات العلوية والسفلية
  [1,-1].forEach(k=>m+=`<g transform="scale(1 ${k})">`+K.vine([K.curl(-58,-290,32,40,-1,1.3),K.curl(58,-290,32,140,1,1.3),'M-33-270C-20-256-8-256 0-262','M33-270C20-256 8-256 0-262',K.curl(-34,-340,15,80,1,1.1),K.curl(34,-340,15,100,-1,1.1),'M-32-325C-14-318-6-300 0-262','M32-325C14-318 6-300 0-262',K.curl(-142,-238,26,70,1,1.2),K.curl(142,-238,26,110,-1,1.2),K.curl(-206,-140,22,60,1,1.2),K.curl(206,-140,22,120,-1,1.2),'M-133-213C-120-206-112-222-90-268','M133-213C120-206 112-222 90-268'],3,2.2)+at(0,-292,0,1.6,K.palm(C.pk,C.pk2,C.g1))+at(0,-358,0,.9,K.bud(C.pk))+[[-58,-290,1],[58,-290,1],[-34,-340,.5],[34,-340,.5],[-142,-238,.85],[142,-238,.85],[-206,-140,.75],[206,-140,.75]].map(p=>at(p[0],p[1],0,p[2],K.flower(6,C.pk2,C.pk,1.4))).join('')+[[-96,-300,-40],[96,-300,60],[-104,-256,-120],[104,-256,140],[-18,-318,-30],[18,-318,40]].map(p=>at(p[0],p[1],p[2],.7,K.leaf(C.g1,1.4))).join('')+'</g>');
  m+=[1,-1].map(k=>at(k*226,0,k*90,.95,K.palm(C.g2,C.g3,C.vine))).join('')+'</g>';
  m+=`<circle r="150" fill="${C.g2}" stroke="${C.ink}" stroke-width="2"/><circle r="142" fill="${C.pk2}" stroke="${C.ink}" stroke-width="1.2"/>`+ring(32,134,0,i=>`<circle r="3.6" fill="${i%2?C.g1:C.pk}" stroke="${C.ink}" stroke-width=".8"/>`)+`<circle r="126" fill="#fff" stroke="${C.ink}" stroke-width="1.8"/>`;
  return m};
 s+=`<g transform="translate(${cx} ${cy}) scale(1.06)">${med()}</g>`;
 const sp=spandrel(C,K);[[84,84,1,1],[W-84,84,-1,1],[84,H-84,1,-1],[W-84,H-84,-1,-1]].forEach(q=>s+=`<g transform="matrix(${q[2]*.8} 0 0 ${q[3]*.8} ${q[0]} ${q[1]})">${sp}</g>`);
 return svg(W,H,K.lg('gb',C.g3,C.g1)+K.lg('lx',night?'#0a3a59':'#0c5f93',night?'#06273d':'#073f66')+B.defs,s)}

const RUB='1:1 2:26 2:44 2:60 2:75 2:92 2:106 2:124 2:142 2:158 2:177 2:189 2:203 2:219 2:233 2:243 2:253 2:263 2:272 2:283 3:15 3:33 3:52 3:75 3:93 3:113 3:133 3:153 3:171 3:186 4:1 4:12 4:24 4:36 4:58 4:74 4:88 4:100 4:114 4:135 4:148 4:163 5:1 5:12 5:27 5:41 5:51 5:67 5:82 5:97 5:109 6:13 6:36 6:59 6:74 6:95 6:111 6:127 6:141 6:151 7:1 7:31 7:47 7:65 7:88 7:117 7:142 7:156 7:171 7:189 8:1 8:22 8:41 8:61 9:1 9:19 9:34 9:46 9:60 9:75 9:93 9:111 9:122 10:11 10:26 10:53 10:71 10:90 11:6 11:24 11:41 11:61 11:84 11:108 12:7 12:30 12:53 12:77 12:101 13:5 13:19 13:35 14:10 14:28 15:1 15:49 16:1 16:30 16:51 16:75 16:90 16:111 17:1 17:23 17:50 17:70 17:99 18:17 18:32 18:51 18:75 18:99 19:22 19:59 20:1 20:55 20:83 20:111 21:1 21:29 21:51 21:83 22:1 22:19 22:38 22:60 23:1 23:36 23:75 24:1 24:21 24:35 24:53 25:1 25:21 25:53 26:1 26:52 26:111 26:181 27:1 27:27 27:56 27:82 28:12 28:29 28:51 28:76 29:1 29:26 29:46 30:1 30:31 30:54 31:22 32:11 33:1 33:18 33:31 33:51 33:60 34:10 34:24 34:46 35:15 35:41 36:28 36:60 37:22 37:83 37:145 38:21 38:52 39:8 39:32 39:53 40:1 40:21 40:41 40:66 41:9 41:25 41:47 42:13 42:27 42:51 43:24 43:57 44:17 45:12 46:1 46:21 47:10 47:33 48:18 49:1 49:14 50:27 51:31 52:24 53:26 54:9 55:1 56:1 56:75 57:16 58:1 58:14 59:11 60:7 62:1 63:4 65:1 66:1 67:1 68:1 69:1 70:19 72:1 73:20 75:1 76:19 78:1 80:1 82:1 84:1 87:1 90:1 94:1 100:9'.split(' ');
const QN=['','رُبع','نصف','ثلاثة أرباع'],url=s=>`url("data:image/svg+xml,${encodeURIComponent(s).replace(/'/g,'%27')}")`;
const made={};
// يولّد رسوم الوضع المطلوب مرة واحدة ويضعها كمتغيرات CSS
function art(night){const n=night?'night':'day';if(made[n]){zfit();return}made[n]=1;const C=PAL[n],st=document.createElement('style');
 st.textContent=`${night?':root[data-read=night]':':root'} .blue{--bf:${url(frame(C))};--bo:${url(opening(C))};--bh:${url(head(C))};--bc:${url(cover(C))}}`;document.head.appendChild(st);zk='';setTimeout(zfit,0)}
// علامة الحزب: أول ربع يبدأ داخل الصفحة (الآيات من s:a حتى ما قبل الصفحة التالية)
function rub(a,b){const lt=(x,y)=>x[0]<y[0]||(x[0]===y[0]&&x[1]<y[1]);
 for(let i=0;i<240;i++){const r=RUB[i].split(':').map(Number);if(!lt(r,a)&&(!b||lt(r,b)))return{q:i%4,h:(i>>2)+1,s:r[0],a:r[1],j:i%8===0?i/8+1:0}}return null}

/* ---------- تنسيق الصفحة ---------- */
const CSS=`
html{-webkit-text-size-adjust:100%;text-size-adjust:100%}
.qp .qln{font-size:calc(var(--qs)/var(--tz,1)*var(--fit,1))}
:root .orn.page.qcfp.blue{--page:#fff;--ink:#15242d;--mute:#2b4a5a;--qg:#0a6a9c;--qs2:#a9def5;padding:10px 8px 8px 17px;background:var(--page)}
:root[data-read=night] .orn.page.qcfp.blue{--page:#0b1b25;--ink:#dbe9ef;--mute:#a4c4d1;--qg:#8fd0ea;--qs2:#1b5570}
:root .pfst.qcfp.blue{--page:#fff;--soft:#cfe6f1}:root[data-read=night] .pfst.qcfp.blue{--page:#0b1b25;--soft:#1b4256}
:root .orn.page.qcfp.blue:has(.qp.qL){padding-left:8px;padding-right:17px}
body.zen .orn.page.qcfp.blue{padding:max(6px,env(safe-area-inset-top)) max(3px,env(safe-area-inset-right)) max(4px,env(safe-area-inset-bottom)) max(13px,env(safe-area-inset-left))}
body.zen .orn.page.qcfp.blue:has(.qp.qL){padding-left:max(3px,env(safe-area-inset-left));padding-right:max(13px,env(safe-area-inset-right))}
.blue .qp{max-width:min(100%,680px,calc((100dvh - 150px)*.677))}
body.zen .blue .qp{max-width:min(100%,calc((100dvh - 64px)*.677))}
/* ملء الشاشة: الإطار يتمد بطول الشاشة ويترسم من جديد على مقاسها (--bfz) فالزخارف ما تتمطّش */
body.zen .blue .qbf:not(.op){flex:1 1 auto;height:auto;min-height:calc(1116*var(--u));max-height:calc(1116*1.45*var(--u));display:flex;flex-direction:column;background-image:var(--bfz,var(--bf))}
body.zen .blue .qbf:not(.op) .qln{max-height:none}
body.zen .blue .qbf.op{flex:none}
.blue .qbf{--u:calc(100cqw/756);position:relative;box-sizing:border-box;height:calc(1116*var(--u));padding:calc(42*var(--u));background:var(--bf) 0 0/100% 100% no-repeat}
.blue .qp .qbf .qln{--qs:calc(40*var(--u))}
.blue .qbf.op{background-image:var(--bo);padding:0}
.blue .qp .qbf.op .qln{--qs:calc(36.5*var(--u));position:absolute;inset:0;padding-top:calc(6*var(--u));justify-content:center}
.blue .qbf.op .qsh{position:absolute;top:calc(76*var(--u));left:0;right:0;height:calc(100*var(--u))}
.blue .qsf{height:calc(66*var(--u));border:0;outline:0;background:var(--bh) 0 0/100% 100% no-repeat}
.blue .qbf.op .qsf{height:100%;background:none}
.blue .qsf::before{display:none}
.blue .qsn{background:none;border:0;padding:0;height:auto;font-size:calc(42*var(--u)/var(--tz,1))}
.blue .qbf.op .qsn{font-size:calc(50*var(--u)/var(--tz,1))}
.blue .qp .ql .ay>.e{color:var(--qg)}
.blue .qp .ql .ay>.e:last-child{background:radial-gradient(ellipse closest-side,var(--qs2) 96%,transparent) calc(50% + .045em) calc(54% + .07em)/.84em .96em no-repeat}
.blue .qhd{align-items:center;color:var(--mute);font-size:calc(clamp(12.5px,3.75cqw,19px)/var(--tz,1));white-space:nowrap;gap:6px;padding:0 calc(100cqw*.02) 5px;min-height:34px}
.blue .qhd>span{flex:1 1 0}.blue .qhd>span:last-child{text-align:end}
.blue .qhd>.qhz{flex:none;font:700 calc(clamp(11.5px,3.3cqw,15px)/var(--tz,1))/1 "Amiri",serif;color:var(--ink);padding:7px 11px 5px;border:1.6px solid var(--qg);border-radius:16px 16px 5px 5px;background:var(--qs2);white-space:nowrap;box-shadow:inset 0 0 0 2px var(--page)}
.blue .qft{color:var(--ink);font-size:17px;font-weight:700}
.qcv{position:fixed;inset:0;z-index:30;display:grid;place-items:center;background:var(--bg,#fff);perspective:1800px;overflow:hidden;cursor:pointer;border:0;padding:0;width:100%;transition:background-color .9s}
.qcv i{position:relative;display:block;container-type:inline-size;width:min(100vw - 24px,(100dvh - 90px)*.677);aspect-ratio:756/1116;background:var(--bc) 0 0/100% 100%;border-radius:4px 10px 10px 4px;border-radius:10px 4px 4px 10px;box-shadow:0 10px 34px rgba(3,30,48,.45);transform-origin:100% 50%;transition:transform 1.05s cubic-bezier(.45,.05,.3,1),opacity .35s .7s;font-style:normal}
.qcv b{position:absolute;inset:0;display:grid;place-items:center;text-align:center;font:700 calc(10cqw/var(--tz,1))/1.2 "Aref Ruqaa","Amiri",serif;color:#0b3f60}
.qcv small{position:absolute;left:0;right:0;top:calc(100% + 14px);text-align:center;font:400 16px/1.4 "Amiri",serif;color:var(--mute,#2b4a5a)}
.qcv.go{background:transparent;pointer-events:none}.qcv.go i{transform:rotateY(112deg);opacity:0}
@media (prefers-reduced-motion:reduce){.qcv i{transition:opacity .3s}.qcv.go i{transform:none}}
`;
{const st=document.createElement('style');st.textContent=CSS;document.head.appendChild(st)}
// تكبير خط النظام في أندرويد يكبّر النص وحده دون الإطار: نقيس نسبته (النص في الصفحة مقابل الكانفس) ونعادلها
function scale(){const t='nnnnnnnnnnnnnnnnnnnn',e=document.createElement('span');e.className='qtz';e.textContent=t;
 e.style.cssText='position:absolute;visibility:hidden;white-space:nowrap;left:0;top:0;font:400 100px/1 sans-serif;letter-spacing:0';document.body.appendChild(e);
 const w=e.getBoundingClientRect().width;e.remove();const c=document.createElement('canvas').getContext('2d');c.font='400 100px sans-serif';
 const z=w/c.measureText(t).width;document.documentElement.style.setProperty('--tz',z>.4&&z<4&&Math.abs(z-1)>.004?z.toFixed(4):'1');return z}
// ملء الشاشة: يرسم إطارًا بنفس نسبة مساحة الصفحة على الشاشة
let zk='';
function zfit(){const R=document.documentElement;if(!document.body.classList.contains('zen')){return}
 const q=document.querySelector('#verses .qbf:not(.op)');if(!q)return;const r=q.getBoundingClientRect();if(!r.width||!r.height)return;
 const H=Math.round(756*r.height/r.width/4)*4,n=R.dataset.read==='night'?'night':'day',k=n+H;if(k===zk)return;zk=k;
 if(Math.abs(H-1116)<10){R.style.removeProperty('--bfz');return}
 R.style.setProperty('--bfz',url(frame(PAL[n],H)))}
addEventListener('resize',()=>{clearTimeout(zfit.t);zfit.t=setTimeout(zfit,150)});
// ضمان أخير: لو بقي أي سطر أعرض من مساحته يصغر خط الصفحة كلها بالقدر اللازم
function fit(root){scale();let M=1;root.querySelectorAll('.qln').forEach(q=>{q.style.removeProperty('--fit');let m=1;const r=document.createRange();
 q.querySelectorAll('.ql:not(.qsh)').forEach(l=>{r.selectNodeContents(l);const b=l.clientWidth;if(b)m=Math.max(m,r.getBoundingClientRect().width/b)});
 if(m>1.012)q.style.setProperty('--fit',(1/m).toFixed(4));M=Math.max(M,m)});return M}
const ORD='الأول الثاني الثالث الرابع الخامس السادس السابع الثامن التاسع العاشر'.split(' '),TEN=['','','العشرون','الثلاثون'];
const juzName=n=>n<=10?ORD[n-1]:n<20?(n===11?'الحادي':n===12?'الثاني':ORD[n-11])+' عشر':n%10?(n%10===1?'الحادي':ORD[n%10-1])+' و'+TEN[n/10|0]:TEN[n/10];
// يغلّف سطور الصفحة بالإطار والرأس وعلامة الحزب. next = بداية الصفحة التالية [سورة، آية]
function wrap(p,P,next,lines,o){const r=rub(P.a,next);
 return`<div class="qp ${o.side||''}"><div class="qhd"><span>الجزء ${juzName(P.j)}</span>${r&&p>1?`<span class="qhz">${(QN[r.q]?QN[r.q]+' ':'')+'الحزب '+o.ar(r.h)}</span>`:''}<span>${o.name}</span></div><div class="qbf${p<3?' op':''}">${lines}</div><div class="qft"><span>${o.ar(p)}</span>${o.sideL||''}</div></div>`}
// غلاف المصحف: يفتح باللمس أو السحب من اليمين (كعب المصحف العربي على اليمين)
function openCover(night,done){art(night);const e=document.createElement('button');e.className='qcv blue';e.setAttribute('aria-label','افتح المصحف');
 e.innerHTML='<i><b>القرآن<br>الكريم</b><small>المس الغلاف لفتح المصحف</small></i>';document.body.appendChild(e);
 let gone=0;const go=()=>{if(gone)return;gone=1;e.classList.add('go');setTimeout(()=>{e.remove();done&&done()},1100)};
 e.onclick=go;let x=null;e.addEventListener('touchstart',v=>x=v.touches[0].clientX,{passive:true});e.addEventListener('touchmove',v=>{if(x!=null&&Math.abs(v.touches[0].clientX-x)>30)go()},{passive:true});return e}
window.WBlue={fit,zfit,scale,art,rub,wrap,cover:openCover,juzName,PAL,_:{frame,opening,head,cover}};
})();
