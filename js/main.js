(function(){
var m=document.getElementById('menu'),l=document.getElementById('links');
m.addEventListener('click',function(){var o=l.classList.toggle('open');m.setAttribute('aria-expanded',o)});
l.addEventListener('click',function(e){if(e.target.tagName==='A'){l.classList.remove('open');m.setAttribute('aria-expanded','false')}});
document.addEventListener('keydown',function(e){if(e.key==='Escape'){l.classList.remove('open');m.setAttribute('aria-expanded','false')}});
var ph=document.querySelector('.photo');if(ph){var im=new Image();im.alt='Mirza Rabiul Hasan';im.onload=function(){ph.textContent='';ph.style.backgroundImage='none';ph.style.padding='0';ph.appendChild(im)};var ex=['jpeg','jpg','png','webp'],xi=0;im.onerror=function(){if(++xi<ex.length)im.src='assets/images/profile.'+ex[xi]};im.src='assets/images/profile.'+ex[0]}
document.getElementById('yr').textContent=new Date().getFullYear();
if(!('IntersectionObserver' in window)){document.querySelectorAll('.rv').forEach(function(e){e.classList.add('in')});return}
var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}})},{threshold:.08});
document.querySelectorAll('.rv').forEach(function(e){io.observe(e)});
var secs=[].slice.call(document.querySelectorAll('main section[id]')),as=l.querySelectorAll('a');
var so=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){as.forEach(function(a){var on=a.getAttribute('href')==='#'+e.target.id;a.classList.toggle('on',on);if(on)a.setAttribute('aria-current','true');else a.removeAttribute('aria-current')})}})},{rootMargin:'-40% 0px -55% 0px'});
secs.forEach(function(s){so.observe(s)});
})();

(function(){
var rm=matchMedia('(prefers-reduced-motion: reduce)').matches,$=function(i){return document.getElementById(i)};
var bar=$('bar'),tk=0;function pr(){var d=document.documentElement;bar.style.transform='scaleX('+d.scrollTop/((d.scrollHeight-d.clientHeight)||1)+')';tk=0}
addEventListener('scroll',function(){if(!tk)tk=requestAnimationFrame(pr)},{passive:true});pr();
var tw=$('tw'),ps=['2D semiconductor materials','NEGF quantum transport','device modeling & TCAD','analog & mixed-signal IC design'],pi=0,ci=0,dl=false;
if(tw){if(rm){tw.textContent=ps[0]}else{(function tick(){var w=ps[pi],d=dl?35:70;ci+=dl?-1:1;tw.textContent=w.slice(0,ci);
if(!dl&&ci===w.length){dl=true;d=1600}else if(dl&&ci===0){dl=false;pi=(pi+1)%ps.length;d=350}setTimeout(tick,d)})()}}
var cv=$('bg');
if(cv&&cv.getContext){var cx=cv.getContext('2d'),W=0,H=0,N=[],mx=-999,my=-999,on=true,dpr=Math.min(devicePixelRatio||1,2),host=cv.parentNode;
function size(){var r=host.getBoundingClientRect();W=r.width;H=r.height;cv.width=W*dpr;cv.height=H*dpr;cx.setTransform(dpr,0,0,dpr,0,0);
var n=Math.min(90,Math.round(W*H/15000));N=[];for(var i=0;i<n;i++)N.push({x:Math.random()*W,y:Math.random()*H,vx:(Math.random()-.5)*.35,vy:(Math.random()-.5)*.35});draw(true)}
function draw(once){cx.clearRect(0,0,W,H);
for(var i=0;i<N.length;i++){var a=N[i];if(!rm){a.x+=a.vx;a.y+=a.vy;if(a.x<0||a.x>W)a.vx*=-1;if(a.y<0||a.y>H)a.vy*=-1;
var dx=a.x-mx,dy=a.y-my;if(dx*dx+dy*dy<16000){a.x+=dx*.01;a.y+=dy*.01}}
cx.fillStyle=i%3===0?'rgba(167,139,250,.75)':'rgba(34,211,238,.6)';cx.beginPath();cx.arc(a.x,a.y,1.7,0,6.283);cx.fill();
for(var j=i+1;j<N.length;j++){var b=N[j],ex=a.x-b.x,ey=a.y-b.y,e=ex*ex+ey*ey;
if(e<17000){cx.strokeStyle='rgba('+(i%3===0?'167,139,250':'34,211,238')+','+.25*(1-e/17000)+')';cx.beginPath();cx.moveTo(a.x,a.y);cx.lineTo(b.x,b.y);cx.stroke()}}}
if(once!==true&&on&&!rm)requestAnimationFrame(draw)}
host.addEventListener('pointermove',function(e){var r=host.getBoundingClientRect();mx=e.clientX-r.left;my=e.clientY-r.top},{passive:true});
host.addEventListener('pointerleave',function(){mx=my=-999});
var rt;addEventListener('resize',function(){clearTimeout(rt);rt=setTimeout(size,200)});size();
if('IntersectionObserver' in window)new IntersectionObserver(function(es){var v=es[0].isIntersecting;if(v&&!on&&!rm){on=true;draw()}on=v}).observe(host);
if(!rm)draw()}
var fb=$('flt');if(fb)fb.addEventListener('click',function(e){var b=e.target.closest('button');if(!b)return;
[].forEach.call(fb.children,function(x){x.setAttribute('aria-pressed',x===b)});
[].forEach.call(document.querySelectorAll('#projects article'),function(c){c.hidden=b.dataset.f!=='all'&&c.dataset.cat!==b.dataset.f})});
document.addEventListener('pointermove',function(e){var c=e.target.closest&&e.target.closest('.card');if(c){var r=c.getBoundingClientRect();c.style.setProperty('--mx',e.clientX-r.left+'px');c.style.setProperty('--my',e.clientY-r.top+'px')}},{passive:true});
})();
