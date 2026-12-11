/* rootjavs home page: globe, rank story and subject scenes (built from preview-home.html) */
(function(){
const app=document.getElementById("app"); const page=document.body.dataset.page; if(!app||!["home","labs","dashboard"].includes(page)) return;
const TOP=`<section class="h3-hero" aria-label="Welcome">
 <canvas id="globe" role="img" aria-label="Rotating globe with simulated cyber attacks. Click a red attack to block it."></canvas>
 <div class="h3-wrap"><div class="h3-copy">
  <h1>From <span class="grad">user</span><br>to <span class="grad">root</span>.</h1>
  <p>Learn cyber security, AI, coding and computer basics. Practise in safe labs in your browser, then earn a certificate.</p>
  <div class="row"><a class="btn pri" href="courses.html">Start learning free</a><a class="btn" href="challenges.html">Try a challenge</a></div>
 </div></div>
 <div class="h3-game" aria-live="polite">Click a <i>red attack</i> to block it<br>Blocked: <b id="blk">0</b> (simulation)</div>
<button class="btn h3-snd" id="snd" aria-pressed="false">Sound off</button></section>

`;
const MID=`<section class="h3-story" id="story" aria-label="Your five ranks">
 <div class="h3-stick"><canvas id="morph" aria-hidden="true"></canvas>
  <div class="h3-wrap"><div class="h3-ranks" id="ranks"></div><div class="h3-rail"><span id="rail"></span></div></div></div>
</section>

<section class="h3-tracks"><div class="h3-wrap">
 <h2>Play first. Then learn it.</h2>
 <p class="h3-lead">Seven subjects, seven small worlds. Touch each one to see what the subject is really about.</p>
 <div id="worlds"></div>
</div></section>

<section class="h3-fin"><div class="h3-wrap">
 <h2>Every rank you earn opens a door.</h2>
 <p>This is what a student sees after reaching a new rank.</p>
 <button class="btn pri" id="h3demo">Show the rank-up screen</button>
</div></section><div class="h3-over" id="over" role="dialog" aria-modal="true" aria-label="Rank up" inert><canvas id="rain" aria-hidden="true"></canvas>
 <div><h2>ACCESS GRANTED</h2><p>guest is now <b style="color:#5CE1E6">user</b>. Labs unlocked.</p><button class="btn pri" id="h3close">Continue</button></div></div>`;
/* home: the globe. labs: the seven subject games. dashboard: the rank story and the rank-up screen. */
function build(){
 if(app.querySelector(".h3d")) return false;
 const box=(cls,html)=>{ const d=document.createElement("div"); d.className="h3d "+cls; d.innerHTML=html; return d; };
 const i=MID.indexOf('<section class="h3-tracks"'), k=MID.indexOf('<section class="h3-fin"');
 if(page==="home"){ const old=app.querySelector(":scope > .hero"); if(!old) return false; app.prepend(box("top",TOP)); old.classList.add("lab");
  old.firstElementChild.innerHTML=`<h2 style="font-size:clamp(30px,4vw,46px)">Try a real lab, right here.</h2><p class="lead">A flag is hidden in this computer. Type ls -a, find the file and read it. Nothing can break.</p><div class="row"><a class="btn" href="labs.html">See all labs</a></div>`; }
 else { if(!app.querySelector(".page-head")) return false; app.append(box("mid",page==="labs"?MID.slice(i,k):MID.slice(0,i)+MID.slice(k))); }
 start(); if(window.RJ3D&&RJ3D.worlds) RJ3D.worlds(); return true;
}
function start(){
const $=s=>document.querySelector(s), still=matchMedia("(prefers-reduced-motion:reduce)").matches; let small=innerWidth<860; addEventListener("resize",()=>small=innerWidth<860);
const DPR=Math.min(devicePixelRatio||1,small?1.5:1.75), TAU=Math.PI*2, clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
let mx=0,my=0; // pointer or phone tilt, -1..1
addEventListener("pointermove",e=>{mx=e.clientX/innerWidth*2-1;my=e.clientY/innerHeight*2-1},{passive:true});
addEventListener("deviceorientation",e=>{if(e.gamma!=null&&small){mx=clamp(e.gamma/30,-1,1);my=clamp((e.beta-45)/30,-1,1)}},{passive:true});

/* sound: off until the visitor turns it on */
let ac=null;
if($("#snd")) $("#snd").onclick=e=>{const on=!ac; if(on) ac=new (window.AudioContext||webkitAudioContext)(); else {ac.close();ac=null} e.target.textContent=on?"Sound on":"Sound off"; e.target.setAttribute("aria-pressed",on); beep(660,.08)};
function beep(f,d,t=0){if(!ac)return;const o=ac.createOscillator(),g=ac.createGain();o.frequency.value=f;o.type="triangle";o.connect(g).connect(ac.destination);const n=ac.currentTime+t;g.gain.setValueAtTime(.12,n);g.gain.exponentialRampToValueAtTime(.001,n+d);o.start(n);o.stop(n+d)}
const buzz=p=>{try{navigator.userActivation&&navigator.userActivation.hasBeenActive&&navigator.vibrate&&navigator.vibrate(p)}catch(e){}};

/* canvas that only runs while it is on screen */
function stage(cv,draw){
 const c=cv.getContext("2d"),s={c,w:0,h:0,t:0}; let vis=false,last=0,raf=0;
 const size=()=>{const r=cv.getBoundingClientRect();s.w=r.width;s.h=r.height;cv.width=r.width*DPR;cv.height=r.height*DPR;c.setTransform(DPR,0,0,DPR,0,0);draw(s,0)};
 const loop=n=>{raf=0;if(!vis)return;const dt=Math.min(.05,(n-last)/1000);last=n;s.t+=dt;draw(s,dt);raf=requestAnimationFrame(loop)};
 new ResizeObserver(size).observe(cv);
 new IntersectionObserver(e=>{vis=e[0].isIntersecting&&!still;if(vis&&!raf){last=performance.now();raf=requestAnimationFrame(loop)}}).observe(cv);
 return s;
}

/* ---------- hero globe ---------- */
if($("#globe")) (function(){
 const cv=$("#globe"),N=small?1000:2200,P=[],G=Math.PI*(3-Math.sqrt(5));
 for(let i=0;i<N;i++){const y=1-2*(i+.5)/N,r=Math.sqrt(1-y*y),a=G*i;P.push([Math.cos(a)*r,y,Math.sin(a)*r])}
 let ry=0,rx=.35,vy=.16,drag=null,blocked=0,T=[],B=[],next=.6,geo={};
 const rot=p=>{const cy=Math.cos(ry),sy=Math.sin(ry),x=p[0]*cy+p[2]*sy,z=-p[0]*sy+p[2]*cy,cx=Math.cos(rx),sx=Math.sin(rx);return [x,p[1]*cx-z*sx,p[1]*sx+z*cx]};
 const spawn=()=>{const a=Math.random()*TAU,y=Math.random()*1.2-.6,r=Math.sqrt(1-y*y);T.push({p:[Math.cos(a)*r,y,Math.sin(a)*r],d:2.1,v:.13+Math.random()*.1})};
 function draw(s,dt){
  const {c,w,h}=s;c.clearRect(0,0,w,h);if(!w)return;
  const R=small?Math.min(w*.36,h*.2):Math.min(w*.25,h*.37),X=small?w*.5:w*.72,Y=small?h*.73:h*.52;geo={R,X,Y};
  if(!drag)ry+=vy*dt;const tx=mx*14,ty=my*14;
  const gl=c.createRadialGradient(X,Y,R*.2,X,Y,R*1.7);gl.addColorStop(0,"rgba(56,130,255,.30)");gl.addColorStop(.58,"rgba(56,130,255,.10)");gl.addColorStop(1,"rgba(56,130,255,0)");c.fillStyle=gl;c.fillRect(X-R*1.8,Y-R*1.8,R*3.6,R*3.6);
  const q=[[],[],[],[]];
  for(const p of P){const r=rot(p),k=2.8/(2.8-r[2]);q[clamp((r[2]+1)*2|0,0,3)].push(X+tx*r[2]+r[0]*R*k*.92,Y+ty*r[2]+r[1]*R*k*.92,k)}
  ["rgba(91,140,255,.16)","rgba(91,140,255,.3)","rgba(90,180,250,.62)","rgba(130,232,250,.98)"].forEach((col,i)=>{c.fillStyle=col;const a=q[i];for(let j=0;j<a.length;j+=3){const z=(1.1+i*.5)*a[j+2]*(small?.8:1);c.fillRect(a[j]-z/2,a[j+1]-z/2,z,z)}});
  // shield rings
  for(let i=0;i<3;i++){c.save();c.translate(X+tx*.4,Y+ty*.4);c.rotate(s.t*.22*(i%2?-1:1)+i*1.1+mx*.15);c.scale(1,.32+i*.16);c.strokeStyle=["rgba(56,198,232,.55)","rgba(91,140,255,.45)","rgba(255,121,198,.35)"][i];c.lineWidth=1.6;c.setLineDash(i==1?[2,9]:[]);c.beginPath();c.arc(0,0,R*(1.24+i*.1),0,TAU);c.stroke();c.restore()}
  // attacks
  next-=dt;if(dt&&next<0&&T.length<5){spawn();next=1.1+Math.random()}
  T=T.filter(t=>{t.d-=t.v*dt*2.2;const r=rot(t.p);t.x=X+r[0]*R*t.d;t.y=Y+r[1]*R*t.d;t.z=r[2];
   if(t.d<=1.06){B.push({x:t.x,y:t.y,t:0,c:"255,107,107"});return false}
   const b=t.z<-.2&&Math.hypot(t.x-X,t.y-Y)<R;c.globalAlpha=b?.12:1;
   const lx=X+r[0]*R*(t.d+.5),ly=Y+r[1]*R*(t.d+.5),g=c.createLinearGradient(lx,ly,t.x,t.y);g.addColorStop(0,"rgba(255,80,80,0)");g.addColorStop(1,"rgba(255,107,107,.95)");
   c.strokeStyle=g;c.lineWidth=2.2;c.beginPath();c.moveTo(lx,ly);c.lineTo(t.x,t.y);c.stroke();c.fillStyle="#FF6B6B";c.beginPath();c.arc(t.x,t.y,5.5,0,TAU);c.fill();
   c.strokeStyle="rgba(255,107,107,.6)";c.lineWidth=1;c.beginPath();c.arc(t.x,t.y,10+Math.sin(s.t*7)*3,0,TAU);c.stroke();c.globalAlpha=1;return true});
  B=B.filter(b=>{b.t+=dt*1.5;if(b.t>1)return false;c.strokeStyle=`rgba(${b.c},${1-b.t})`;c.lineWidth=3*(1-b.t)+.5;c.beginPath();c.arc(b.x,b.y,8+b.t*46,0,TAU);c.stroke();return true});
 }
 stage(cv,draw);
 cv.addEventListener("pointerdown",e=>{const r=cv.getBoundingClientRect(),x=e.clientX-r.left,y=e.clientY-r.top;let hit=null,best=small?42:34;
  T.forEach(t=>{const d=Math.hypot(t.x-x,t.y-y);if(d<best){best=d;hit=t}});
  if(hit){T=T.filter(t=>t!==hit);B.push({x:hit.x,y:hit.y,t:0,c:"61,214,140"});$("#blk").textContent=++blocked;beep(520+blocked%6*70,.14);buzz(25);if(blocked===5){}return}
  drag={x:e.clientX,y:e.clientY}});
 addEventListener("pointermove",e=>{if(!drag)return;ry+=(e.clientX-drag.x)*.006;rx=clamp(rx+(e.clientY-drag.y)*.004,-.9,.9);drag={x:e.clientX,y:e.clientY}});
 ["pointerup","pointercancel"].forEach(n=>addEventListener(n,()=>drag=null));
})();

/* ---------- rank story ---------- */
if($("#story")) (function(){
 const R=[["guest","0 XP","You can look around. Read, explore, start a course.","#A9B4C8",[169,180,200]],["user","100 XP","Your own account. Labs unlocked.","#5CE1E6",[92,225,230]],["sudoer","1,000 XP","Borrow admin powers. Advanced labs.","#FFD166",[255,209,102]],["admin","5,000 XP","Run the system. Mentor others.","#FF79C6",[255,121,198]],["root","10,000 XP","Full control. The top of rootjavs.","#5B9DFF",[91,157,255]]];
 $("#ranks").innerHTML=R.map((r,i)=>`<div class="h3-rank${i?"":" on"}" style="--c:${r[3]}"><span class="ps">${r[0]}@rootjavs:~${i==4?"#":"$"} whoami</span><h2>${r[0]}</h2><p>${r[2]}</p><strong>${r[1]}</strong></div>`).join("");
 const els=[...document.querySelectorAll(".h3-rank")],N=small?1100:2600;
 // each rank's symbol, drawn small and turned into points
 const key="M15 3a6 6 0 1 0-5.2 8.9L3 18.7V21h3v-2h2v-2h2l2.1-3.1A6 6 0 0 0 15 3zm1 3.2a1.8 1.8 0 1 1 0 3.6 1.8 1.8 0 0 1 0-3.6z",shield="M12 1.5 21 5v6.5c0 5.4-3.8 9.6-9 11-5.2-1.4-9-5.6-9-11V5zM10.8 15.6l6-6-1.5-1.5-4.5 4.5-2.1-2.1-1.5 1.5z";
 const shapes=["?",">_",key,shield,"#"].map((g,i)=>{const o=document.createElement("canvas");o.width=o.height=150;const c=o.getContext("2d",{willReadFrequently:true});c.fillStyle="#fff";
  if(g.length>3){c.scale(6.25,6.25);c.fill(new Path2D(g),"evenodd")}else{c.font=`800 ${g.length>1?92:150}px "JetBrains Mono",Consolas,monospace`;c.textAlign="center";c.textBaseline="middle";c.fillText(g,75,80)}
  const d=c.getImageData(0,0,150,150).data,pts=[];for(let y=0;y<150;y+=2)for(let x=0;x<150;x+=2)if(d[(y*150+x)*4+3]>120)pts.push([x/75-1,y/75-1]);
  const out=[];for(let k=0;k<N;k++){const p=pts[(Math.random()*pts.length)|0]||[0,0];out.push([p[0]+Math.random()*.02,p[1]+Math.random()*.02,(Math.random()<.5?-1:1)*(.1+Math.random()*.06)])}return out});
 const fly=Array.from({length:N},()=>[Math.random()*2-1,Math.random()*2-1,Math.random()*2-1]);
 let cur=0,pos=0;
 const prog=()=>{const r=$("#story").getBoundingClientRect();return clamp(-r.top/(r.height-innerHeight),0,1)*4};
 const upd=()=>{const i=Math.round(prog());if(i!==cur){els[cur].classList.remove("on");els[i].classList.add("on");cur=i;document.documentElement.style.setProperty("--rank",R[i][3]);beep(300+i*110,.16);buzz(12)}$("#rail").style.width=prog()*25+"%"};
 addEventListener("scroll",()=>{upd();if(still)draw(st,0)},{passive:true});
 const B=[];
 function draw(s,dt){
  const {c,w,h}=s;c.clearRect(0,0,w,h);if(!w)return;pos+=(prog()-pos)*(still?1:Math.min(1,dt*7));
  const a=clamp(Math.floor(pos),0,3),f=clamp(pos-a,0,1),m=clamp((f-.3)/.4,0,1),e=m*m*(3-2*m),sc=Math.sin(e*Math.PI),S=small?Math.min(w*.38,h*.21):Math.min(w*.2,h*.33),X=small?w/2:w*.72,Y=small?h*.31:h*.5;
  const yaw=Math.sin(s.t*.7)*.3+mx*.2,cy=Math.cos(yaw),sy=Math.sin(yaw),pt=my*.28,cp=Math.cos(pt),sp=Math.sin(pt),C=R[a][4].map((v,i)=>v+(R[a+1][4][i]-v)*e|0);
  for(let pass=0;pass<2;pass++){c.fillStyle=`rgba(${C},${pass?.95:.35})`;
   for(let i=0;i<N;i++){const p=shapes[a][i],q=shapes[a+1][i],k=fly[i],x=p[0]+(q[0]-p[0])*e+k[0]*sc*1.3,y=p[1]+(q[1]-p[1])*e+k[1]*sc*1.1,z=p[2]+(q[2]-p[2])*e+k[2]*sc*1.2;
    const x1=x*cy+z*sy,z1=-x*sy+z*cy,y1=y*cp-z1*sp,z2=y*sp+z1*cp;if((z2>0)!=!!pass)continue;const d=3/(3-z2),r=(pass?3:2.2)*d;c.fillRect(X+x1*S*d,Y+y1*S*d,r,r)}}
 }
 const st=stage($("#morph"),draw);upd();
})();

/* ---------- rank-up screen ---------- */
if($("#h3demo")) (function(){
 const o=$("#over"),cv=$("#rain");let id=0;
 const close=()=>{o.classList.remove("on");o.inert=true;clearInterval(id);$("#h3demo").focus()};
 $("#h3demo").onclick=()=>{o.inert=false;o.classList.add("on");$("#h3close").focus();[392,523,659,784].forEach((f,i)=>beep(f,.3,i*.13));buzz([30,50,30,50,120]);
  if(still)return;const w=cv.width=innerWidth,h=cv.height=innerHeight,c=cv.getContext("2d"),col=Array.from({length:Math.ceil(w/18)},()=>Math.random()*-40|0);clearInterval(id);
  id=setInterval(()=>{c.fillStyle="rgba(4,8,15,.16)";c.fillRect(0,0,w,h);c.fillStyle="rgba(61,214,140,.5)";c.font="16px JetBrains Mono,monospace";col.forEach((y,i)=>{c.fillText("01<>#$/rootjavs"[Math.random()*15|0],i*18,y*18);col[i]=y*18>h&&Math.random()>.96?0:y+1})},55)};
 $("#h3close").onclick=close;addEventListener("keydown",e=>{if(e.key==="Escape"&&o.classList.contains("on"))close()});
})();


}
if(!build()){ const o=new MutationObserver(()=>{ if(build()) o.disconnect(); }); o.observe(app,{childList:true}); }
})();
