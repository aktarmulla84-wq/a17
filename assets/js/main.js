(function(){
var b=document.querySelector('.burger'),n=document.getElementById('nav');
if(b&&n)b.addEventListener('click',function(){var o=n.classList.toggle('open');b.setAttribute('aria-expanded',o?'true':'false');b.setAttribute('aria-label',o?'Close menu':'Open menu');});
function $(i){return document.getElementById(i);}
var f=$('cform');
if(f)f.addEventListener('submit',function(e){e.preventDefault();var fm=$('fm');
 if($('website').value)return;
 if(!f.checkValidity()){fm.hidden=false;fm.textContent='Please add your name, a valid email address and a message, and tick the agreement box.';return;}
 var body='Name: '+$('name').value+'\nEmail: '+$('email').value+'\nTopic: '+$('topic').value+'\n\n'+$('message').value;
 location.href='mailto:'+f.getAttribute('data-to')+'?subject='+encodeURIComponent(f.getAttribute('data-brand')+': '+$('topic').value)+'&body='+encodeURIComponent(body);
 fm.hidden=false;fm.textContent='Your email app should open with the message ready to send. If nothing happens, write to us directly at '+f.getAttribute('data-to')+'.';});
var c=$('cookie'),k=null;try{k=localStorage.getItem('ck_'+location.hostname);}catch(e){}
if(c&&!k)c.classList.add('show');
if(c)c.querySelectorAll('button').forEach(function(bt){bt.addEventListener('click',function(){try{localStorage.setItem('ck_'+location.hostname,bt.getAttribute('data-cookie'));}catch(e){}c.classList.remove('show');});});
var y=$('year');if(y)y.textContent=new Date().getFullYear();
})();
(function(){var d=document.documentElement,rm=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;
[].forEach.call(document.querySelectorAll('.stg'),function(g){[].forEach.call(g.children,function(c,i){c.style.transitionDelay=(i*110)+'ms';});});
function cnt(el){var to=parseFloat(el.getAttribute('data-count')),dec=(el.getAttribute('data-count').split('.')[1]||'').length,t0=null,dur=1600;if(rm){el.textContent=to.toFixed(dec);return;}function f(t){if(!t0)t0=t;var p=Math.min(1,(t-t0)/dur),e=1-Math.pow(1-p,3);el.textContent=(to*e).toFixed(dec);if(p<1)requestAnimationFrame(f);}requestAnimationFrame(f);}
var els=[].slice.call(document.querySelectorAll('.rv,[data-count]'));
if(rm||!('IntersectionObserver' in window)){els.forEach(function(e){e.classList.add('in');if(e.hasAttribute('data-count'))e.textContent=e.getAttribute('data-count');});}
else{var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){var ts=(e.target.__rv||[]).concat(els.indexOf(e.target)>-1?[e.target]:[]);ts.forEach(function(t){t.classList.add('in');if(t.hasAttribute('data-count'))cnt(t);});io.unobserve(e.target);}});},{rootMargin:'0px 0px -6% 0px',threshold:.01});
 els.forEach(function(e){var o=e;if(e.classList.contains('rv-c')||e.classList.contains('rv-w')){o=e.parentElement;}if(o!==e){(o.__rv=o.__rv||[]).push(e);}io.observe(o);});
 setTimeout(function(){els.forEach(function(e){var r=e.getBoundingClientRect();if(r.top<innerHeight&&r.bottom>0)e.classList.add('in');});},1200);}
var px=[].slice.call(document.querySelectorAll('[data-px]')),pr=document.getElementById('prog'),tk=false;
function upd(){var h=innerHeight;if(!rm)px.forEach(function(el){var r=el.parentElement.getBoundingClientRect();if(r.bottom<0||r.top>h)return;var s=+el.getAttribute('data-px');el.style.transform='translate3d(0,'+((r.top+r.height/2-h/2)*s).toFixed(1)+'px,0) scale(1.14)';});
 if(pr){var m=d.scrollHeight-h;pr.style.width=(m>0?scrollY/m*100:0)+'%';}d.classList.toggle('scd',scrollY>60);tk=false;}
addEventListener('scroll',function(){if(!tk){requestAnimationFrame(upd);tk=true;}},{passive:true});addEventListener('resize',upd);upd();
[].forEach.call(document.querySelectorAll('.hs'),function(s){var down=false,x0=0,s0=0,mv=0;s.addEventListener('pointerdown',function(e){if(e.pointerType!=='mouse')return;down=true;mv=0;x0=e.clientX;s0=s.scrollLeft;s.classList.add('drag');});addEventListener('pointerup',function(){down=false;s.classList.remove('drag');});s.addEventListener('pointermove',function(e){if(!down)return;mv=Math.abs(e.clientX-x0);s.scrollLeft=s0-(e.clientX-x0);});s.addEventListener('click',function(e){if(mv>6){e.preventDefault();e.stopPropagation();}},true);});
})();
(function(){function $(i){return document.getElementById(i);}function p2(n){return (n<10?'0':'')+n;}
var run=false,t0=0,acc=0,raf=null,last=0;function el(){return acc+(run?(performance.now()-t0):0);}
function fmt(ms){var m=Math.floor(ms/60000),s=Math.floor(ms/1000)%60,c=Math.floor(ms/10)%100;return p2(m)+':'+p2(s)+'.'+p2(c);}
function draw(){var ms=el();$('sw-t').textContent=fmt(ms);$('sw-dig').textContent=fmt(ms).slice(0,7);$('sw-s').style.transform='rotate('+(ms/1000%60)*6+'deg)';$('sw-m').style.transform='rotate('+(ms/60000%30)*12+'deg)';$('sw-r').style.transform='rotate('+(Date.now()/1000%60)*6+'deg)';raf=requestAnimationFrame(draw);}
function ss(){if(run){acc+=performance.now()-t0;run=false;$('sw-go').textContent='Start';}else{t0=performance.now();run=true;$('sw-go').textContent='Stop';}}
function lap(){if(!run&&el()===0)return;if(!run){acc=0;last=0;$('sw-l').innerHTML='';$('sw-go').textContent='Start';return;}var e=el(),li=document.createElement('li');li.innerHTML='<span>'+fmt(e-last)+'</span><span>'+fmt(e)+'</span>';$('sw-l').prepend(li);last=e;}
function rs(){if(run)return;acc=0;last=0;$('sw-l').innerHTML='';}
if($('sw-go')){$('sw-go').addEventListener('click',ss);$('sw-a').addEventListener('click',ss);$('sw-lp').addEventListener('click',lap);$('sw-b').addEventListener('click',lap);$('sw-rs').addEventListener('click',rs);draw();}
var PB=30;function pu(){var s=+$('pu-s').value;$('pu-sv').textContent=s+' s';var b=Math.round(PB/s*60);$('pu-r').textContent=b;$('pu-x').textContent=b<60?'A slow, resting rate. Common in very fit people.':b<=100?'Within the typical resting range for adults.':'A raised rate, normal during or just after exercise.';}
if($('pu-s')){$('pu-s').addEventListener('input',pu);[].slice.call(document.querySelectorAll('#pu-b button')).forEach(function(b){b.addEventListener('click',function(){PB=+b.dataset.v;[].slice.call(document.querySelectorAll('#pu-b button')).forEach(function(x){x.classList.toggle('on',x===b);});pu();});});pu();}
var U='km';function te(){var s=+$('te-s').value;$('te-sv').textContent=s+' s';var km=s*.343,d=U==='km'?km:km/1.609;$('te-r').textContent=d.toFixed(1);$('te-ul').textContent=U==='km'?'kilometres away':'miles away';
 $('te-x').textContent=km<10?'Close enough to hear clearly. If it is a storm, head indoors.':'A distant flash. Sound travels about a kilometre every three seconds.';}
if($('te-s')){$('te-s').addEventListener('input',te);[].slice.call(document.querySelectorAll('#te-u button')).forEach(function(b){b.addEventListener('click',function(){U=b.dataset.v;[].slice.call(document.querySelectorAll('#te-u button')).forEach(function(x){x.classList.toggle('on',x===b);});te();});});te();}
})();
