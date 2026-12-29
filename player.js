/* crunsh voice reviews player 2026-12-30 */
(function(){
if(!/^\/(ar\/?|en\/?)?$/.test(location.pathname))return;
var H=[7,13,9,17,11,19,8,15,20,10,16,7,18,12,9,17,13,20,8,14,10,16,7,12],n=0;
function t(s){s=Math.round(s||0);return Math.floor(s/60)+':'+('0'+s%60).slice(-2)}
function up(v){
 var a=v.querySelector('audio'),b=v.querySelector('b');if(!a||!b||v.classList.contains('on'))return;
 var p=document.createElement('button'),x=document.createElement('div');
 p.type='button';p.className='vp';p.setAttribute('aria-label','تشغيل: '+b.textContent);
 p.innerHTML='<svg class="pl" viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5.2v13.6a1 1 0 0 0 1.5.9l11-6.8a1 1 0 0 0 0-1.8l-11-6.8a1 1 0 0 0-1.5.9z"/></svg><svg class="pa" viewBox="0 0 24 24" aria-hidden="true"><rect x="6" y="5" width="4.2" height="14" rx="1.4"/><rect x="13.8" y="5" width="4.2" height="14" rx="1.4"/></svg>';
 x.className='vb';x.innerHTML='<div class="vl2"><span class="wv" aria-hidden="true">'+H.map(function(h){return '<i style="height:'+h+'px"></i>'}).join('')+'</span><time></time></div>';
 x.insertBefore(b,x.firstChild);v.insertBefore(x,a);v.insertBefore(p,x);
 a.removeAttribute('controls');a.preload='metadata';v.classList.add('on');
 var w=x.querySelector('.wv'),I=w.children,T=x.querySelector('time');
 function d(){return isFinite(a.duration)?a.duration:0}
 function draw(){var f=d()?a.currentTime/d():0;for(var i=0;i<I.length;i++)I[i].classList.toggle('f',i<f*I.length);T.textContent=t(a.currentTime>0?a.currentTime:d())}
 function st(){var on=!a.paused;v.classList.toggle('play',on);p.setAttribute('aria-label',(on?'إيقاف: ':'تشغيل: ')+b.textContent)}
 p.addEventListener('click',function(){
  if(a.paused){document.querySelectorAll('.crx .vo audio').forEach(function(o){if(o!==a)o.pause()});var q=a.play();if(q&&q.catch)q.catch(function(){})}else a.pause()});
 w.addEventListener('click',function(e){if(!d())return;var r=w.getBoundingClientRect();a.currentTime=d()*(e.clientX-r.left)/r.width;draw()});
 a.addEventListener('loadedmetadata',draw);a.addEventListener('timeupdate',draw);a.addEventListener('play',st);a.addEventListener('pause',st);
 a.addEventListener('ended',function(){a.currentTime=0;draw()});draw();
}
var k=setInterval(function(){var l=document.querySelectorAll('.crx .vo');l.forEach(up);if(l.length||++n>60)clearInterval(k)},250);
})();
