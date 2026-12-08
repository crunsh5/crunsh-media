(function(){if(window.cxhOn)return;window.cxhOn=1;var dk0=document.getElementById('dk');if(dk0){var w0=document.createElement('div');w0.className='cxh cxh-dk';w0.innerHTML='<div class="x"></div>';w0.firstChild.appendChild(dk0);document.body.appendChild(w0)}
var tp0=function(){var r=document.querySelector('.cxh .duo').getBoundingClientRect(),q=document.querySelector('.cxh .kh').getBoundingClientRect();document.documentElement.classList.toggle('cx-top',(r.bottom>120&&r.top<innerHeight)||q.bottom>200)};addEventListener('scroll',tp0,{passive:true});tp0();setTimeout(tp0,1500);

(()=>{const $=s=>document.querySelector(s);
// شريط الشيوخ: يظهر بعد زر الهيرو، ويختفي عند الباقات وكرت السناب والختام
const seen=new Set,d=$('#dk'),hb=$('.kh-btn');const up=()=>d.classList.toggle('on',!seen.size&&hb.getBoundingClientRect().bottom<60);
const o=new IntersectionObserver(e=>{e.forEach(x=>x.isIntersecting?seen.add(x.target):seen.delete(x.target));up()},{rootMargin:'-60px 0px -60px'});
[hb,$('.duo'),$('#snap'),$('.wa')].forEach(e=>o.observe(e));
// زر الطلب: يضيف للسلة الجانبية، ولو تعذّر (مثل منتج نافد) يفتح صفحة المنتج
document.addEventListener('click',e=>{const b=e.target.closest('[data-add]');if(!b||!window.salla||!salla.cart)return;e.preventDefault();b.classList.add('ld');salla.cart.addItem({id:+b.dataset.add,quantity:1}).catch(()=>{location.href=b.href}).finally(()=>b.classList.remove('ld'))});
let a,cur;const ic=(x,p)=>x.querySelector('path').setAttribute('d',p?'M7 5h4v14H7zM13 5h4v14h-4z':'M8 5v14l11-7z');
document.querySelectorAll('[data-v]').forEach(x=>x.onclick=()=>{if(a&&!a.paused){a.pause();ic(cur,0);if(cur===x)return}if(cur!==x){a=new Audio(x.dataset.v);a.onended=()=>ic(x,0)}cur=x;a.play().then(()=>ic(x,1)).catch(()=>ic(x,0))})})()
})();