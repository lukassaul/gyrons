{
try{localStorage.setItem('gyrons-visited','1')}catch(e){}
/* ---- shared menu and footer: edit NAV to change the menu on every page ---- */
const NAV=[["visualizations.html","Visualizations"],["papers.html","Papers"],["ai.html","AI assisted"],["predictions.html","Predictions"],["outreach.html","Outreach"],["classroom.html","Classroom"]];
const here=(location.pathname.split('/').pop()||'index.html');
const logo='<svg viewBox="0 0 32 32" aria-hidden="true"><circle cx="16" cy="16" r="13" fill="none" stroke="#fff" stroke-width="2.5"/><path d="M16 6 L16 26" stroke="#ff5b3a" stroke-width="3" stroke-linecap="round" transform="rotate(28 16 16)"/><circle cx="16" cy="16" r="3" fill="#fff"/></svg>';
const hd=document.createElement('header');hd.className='top';
hd.innerHTML=`<div class="in"><a class="brand" href="home.html">${logo}gyrons.org</a><nav aria-label="Main">${NAV.map(([h,l])=>`<a href="${h}"${h===here||(here==='archive.html'&&h==='papers.html')?' aria-current="page"':''}>${l}</a>`).join('')}</nav></div>`;
document.body.prepend(hd);
const ft=document.createElement('footer');ft.className='band foot';
ft.innerHTML=`<div class="wrap"><span>gyrons.org · subspace kinetics · <a href="story.html">The long story</a> · <a href="archive.html">Archive</a> · <a href="https://github.com/lukassaul/gyrons">Source</a></span><span>Dedicated to Frank M. Meno</span></div>`;
document.body.append(ft);

/* ---- copy buttons ---- */
document.addEventListener('click',e=>{const b=e.target.closest('.copy');if(!b)return;const pre=document.getElementById(b.dataset.for);
 const done=t=>{const o=b.textContent;b.textContent=t;setTimeout(()=>b.textContent=o,1600)};
 try{navigator.clipboard.writeText(pre.textContent).then(()=>done('Copied'),()=>{selectText(pre);done('Press Ctrl+C')})}catch(_){selectText(pre);done('Press Ctrl+C')}});
function selectText(el){const r=document.createRange();r.selectNodeContents(el);const s=getSelection();s.removeAllRanges();s.addRange(r)}

/* ---- archive listing (reads the repo's archive/ folders via the GitHub API) ---- */
for(const ul of document.querySelectorAll('[data-archive]')){
 const dir=ul.dataset.archive,esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
 fetch(`https://api.github.com/repos/lukassaul/gyrons/contents/archive/${dir}`).then(r=>r.ok?r.json():Promise.reject()).then(fs=>{
  const files=fs.filter(f=>f.type==='file'&&!f.name.startsWith('.')).sort((a,b)=>a.name.localeCompare(b.name));
  ul.innerHTML=files.length?files.map(f=>`<li><a href="archive/${dir}/${encodeURIComponent(f.name)}"><span>${esc(f.name.replace(/\.[^.]+$/,'').replace(/[_-]+/g,' '))}</span><span>${Math.max(1,Math.round(f.size/1024))} KB</span></a></li>`).join(''):'<li class="note">Nothing here yet.</li>'
 }).catch(()=>{ul.innerHTML=`<li class="note">The list couldn't load here. Browse the folder on <a href="https://github.com/lukassaul/gyrons/tree/main/archive/${dir}">GitHub</a>.</li>`})}

/* ---- animations: any <canvas data-viz="name"> ---- */
const RM=matchMedia('(prefers-reduced-motion: reduce)').matches,COR='#ff5b3a';
function dash(x,X,Y,a,L,col,w){const dx=Math.cos(a)*L,dy=Math.sin(a)*L;x.strokeStyle=col;x.lineWidth=w;x.beginPath();x.moveTo(X-dx,Y-dy);x.lineTo(X+dx,Y+dy);x.stroke()}
const VIZ={
 swarm(){const P=[];let mouse=null;for(let i=0;i<340;i++)P.push({x:Math.random(),y:Math.random(),a:Math.random()*6.28});
  const vel=(px,py,W,H)=>{const m=Math.min(W,H),cx=W/2,cy=H/2,d=m*.22,a2=(m*.07)**2;let u=0,v=0,om=0;const cs=[[cx-d,cy,1],[cx+d,cy,-1]];
   if(mouse&&mouse.life>0)cs.push([mouse.x,mouse.y,mouse.s*mouse.life]);
   for(const [X,Y,s] of cs){const dx=px-X,dy=py-Y,r2=dx*dx+dy*dy+a2,g=s*m*1.1;u+=-g*dy/r2;v+=g*dx/r2;om+=s*a2/r2}return [u,v-m*.02,om]};
  return{init(c){const st=e=>{const r=c.getBoundingClientRect(),nx=e.clientX-r.left,ny=e.clientY-r.top;mouse={x:nx,y:ny,s:mouse&&nx<mouse.x?-1:1,life:1}};c.addEventListener('pointermove',st);c.addEventListener('pointerdown',st)},
  draw(x,W,H,t,dt){const m=Math.min(W,H),cx=W/2,cy=H/2,d=m*.22;
   for(const k of [cx-d,cx+d]){const g=x.createRadialGradient(k,cy,0,k,cy,m*.16);g.addColorStop(0,'rgba(255,91,58,.55)');g.addColorStop(1,'rgba(255,91,58,0)');x.fillStyle=g;x.beginPath();x.arc(k,cy,m*.16,0,7);x.fill()}
   x.lineCap='round';for(const p of P){const px=p.x*W,py=p.y*H,[u,v,om]=vel(px,py,W,H);
    p.x+=(u*dt*.016)/W+(Math.random()-.5)*.0006;p.y+=(v*dt*.016)/H+(Math.random()-.5)*.0006;p.x=(p.x+1)%1;p.y=(p.y+1)%1;
    p.a+=dt*.004*(1+Math.abs(om)*14)*(om>=0?1:-1);const hot=Math.min(1,Math.abs(om)*3);
    dash(x,px,py,p.a,4.5,hot>.35?`rgba(255,${Math.round(220-120*hot)},${Math.round(200-150*hot)},.95)`:'rgba(255,255,255,.85)',1.8)}
   if(W>420){x.fillStyle='rgba(255,255,255,.9)';x.font='500 13px "Space Grotesk",sans-serif';x.textAlign='center';x.fillText('core ↺',cx-d,cy+m*.2);x.fillText('core ↻',cx+d,cy+m*.2)}
   if(mouse)mouse.life=Math.max(0,mouse.life-dt*.0006)}}},
 light(){return{draw(x,W,H,t){x.lineCap='round';const gap=Math.max(14,W/26),rows=Math.max(1,Math.floor(H/gap)-1),cols=Math.floor(W/gap),ox=(W-(cols-1)*gap)/2,oy=(H-(rows-1)*gap)/2,cxp=((t*.09)%(W+200))-100;
  for(let j=0;j<rows;j++)for(let i=0;i<cols;i++){const X=ox+i*gap,Y=oy+j*gap,env=Math.exp(-(((X-cxp)/(W*.16))**2));dash(x,X,Y,-Math.PI/2+env*Math.sin((X-cxp)*.09)*1.1,gap*.32,env>.3?COR:'rgba(255,255,255,.75)',2)}
  x.fillStyle='rgba(255,255,255,.85)';x.font='500 12px "Space Grotesk",sans-serif';x.textAlign='left';x.fillText('direction of travel →',12,H-10)}}},
 ring(){const TP=[];for(let i=0;i<260;i++)TP.push({th:Math.random()*6.28,ph:Math.random()*6.28});
  return{draw(x,W,H,t){const R=Math.min(W*.32,H*.62),r=R*.38,cx=W/2,cy=H/2,tl=.42,pts=[];
   for(const p of TP){const ph=p.ph+t*.0016,th=p.th+t*.00012,rad=R+r*Math.cos(ph),X=rad*Math.cos(th),Z=rad*Math.sin(th),Y=r*Math.sin(ph);
    pts.push([cx+X,cy-(Y*Math.cos(tl)+Z*Math.sin(tl)*.55),Z*Math.cos(tl)-Y*Math.sin(tl),ph+th])}
   pts.sort((a,b)=>a[2]-b[2]);x.lineCap='round';for(const q of pts)dash(x,q[0],q[1],q[3]*2,3.4,`rgba(255,255,255,${(.35+.65*((q[2]/(R+r))+1)/2).toFixed(2)})`,1.8);
   x.strokeStyle=COR;x.lineWidth=2;x.setLineDash([4,5]);x.beginPath();x.ellipse(cx,cy,R,R*Math.sin(tl)*.55,0,0,7);x.stroke();x.setLineDash([])}}},
 swerve(){return{draw(x,W,H,t){const ph=(t%4200)/4200,cx=W/2,cy=H/2,D=Math.min(W*.4,220),rad=Math.min(16,H*.08);
  const pos=q=>q<.5?[[cx-D*(1-2*q)-rad,cy],[cx+D*(1-2*q)+rad,cy]]:[[cx-rad-(q-.5)*2*D*.55,cy-(q-.5)*2*D*.75],[cx+rad+(q-.5)*2*D*.55,cy+(q-.5)*2*D*.75]];
  const tr=[];for(let k=0;k<=24;k++)tr.push(pos(Math.max(0,ph-k*.012)));
  for(const n of [0,1]){x.strokeStyle='rgba(255,255,255,.35)';x.lineWidth=2;x.beginPath();tr.forEach((p,i)=>i?x.lineTo(p[n][0],p[n][1]):x.moveTo(p[n][0],p[n][1]));x.stroke()}
  const [a,b]=pos(ph);x.lineCap='round';for(const [p,sg] of [[a,1],[b,-1]]){x.fillStyle='rgba(255,255,255,.12)';x.beginPath();x.arc(p[0],p[1],rad,0,7);x.fill();x.strokeStyle='#fff';x.lineWidth=2;x.stroke();dash(x,p[0],p[1],sg*t*.012,rad*.8,COR,3)}
  if(Math.abs(ph-.5)<.04){x.fillStyle=COR;x.beginPath();x.arc(cx,cy,5,0,7);x.fill()}}}},
 inclination(){return{draw(x,W,H,t){x.lineCap='round';const gap=Math.max(16,W/24),cols=Math.floor(W/gap),rows=Math.max(1,Math.floor(H/gap)-1),ox=(W-(cols-1)*gap)/2,oy=(H-(rows-1)*gap)/2;
  const mx=W/2+Math.sin(t*.0004)*W*.15,my=H/2;
  for(let j=0;j<rows;j++)for(let i=0;i<cols;i++){const X=ox+i*gap,Y=oy+j*gap,dx=X-mx,dy=Y-my,r=Math.hypot(dx,dy)+1,k=Math.min(1,(Math.min(W,H)*.18)/r);
   const a=Math.atan2(dy,dx)+Math.PI,tilt=-Math.PI/2*(1-k)+a*k;dash(x,X,Y,tilt,gap*.3,k>.5?COR:'rgba(255,255,255,.7)',2)}
  x.fillStyle='#fff';x.beginPath();x.arc(mx,my,7,0,7);x.fill()}}},
 meno(){return{draw(x,W,H,t){const cx=W/2,cy=H/2,r=Math.min(W,H)*.32;x.strokeStyle='rgba(255,255,255,.25)';x.lineWidth=1.5;
  for(let k=1;k<=3;k++){x.beginPath();x.arc(cx,cy,r*(.6+k*.25),0,7);x.stroke()}x.strokeStyle='#fff';x.lineWidth=3;x.beginPath();x.arc(cx,cy,r*.6,0,7);x.stroke();
  x.lineCap='round';dash(x,cx,cy,t*.0006,r*.5,COR,5);x.fillStyle='#fff';x.beginPath();x.arc(cx,cy,6,0,7);x.fill()}}}
};
const live=[];
for(const c of document.querySelectorAll('canvas[data-viz]')){const mk=VIZ[c.dataset.viz];if(!mk)continue;const v=mk(),x=c.getContext('2d'),s={c,x,v,W:0,H:0,t:1500,vis:true};
 v.init&&v.init(c);
 const rs=()=>{const r=c.getBoundingClientRect(),d=Math.min(devicePixelRatio||1,2);s.W=r.width;s.H=r.height;c.width=r.width*d;c.height=r.height*d;x.setTransform(d,0,0,d,0,0);if(RM)frame(s,0)};
 const ro=new ResizeObserver(rs);ro.observe(c);const io=new IntersectionObserver(e=>{s.vis=e[0].isIntersecting});io.observe(c);live.push(s)}
function frame(s,dt){if(!s.W)return;s.x.clearRect(0,0,s.W,s.H);s.v.draw(s.x,s.W,s.H,s.t,dt)}
if(!RM&&live.length){let last=performance.now();const loop=n=>{const dt=Math.min(50,n-last);last=n;for(const s of live)if(s.vis){s.t+=dt;frame(s,dt)}requestAnimationFrame(loop)};requestAnimationFrame(loop)}
}
