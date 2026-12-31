// Noorain Perfume product list, built from data.js. Used by this site and by the Swapno Dhara page.
(function(){
var BASE='https://noorain.shirajultrading.com/', WA='8801750016123';
var me=document.currentScript;
var box=document.getElementById('noorain-products');
if(!box){box=document.createElement('div');box.id='noorain-products';me.parentNode.insertBefore(box,me);}
var css=document.createElement('style');
css.textContent='#noorain-products{max-width:960px;margin:30px auto;padding:0 12px;font-family:Arial,sans-serif}'+
'#noorain-products h2{text-align:center;color:#9a7414;font-size:20px;letter-spacing:2px;margin:0 0 16px}'+
'#noorain-products .nr-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(230px,1fr));gap:18px}'+
'#noorain-products .nr-card{background:#fff;color:#222;border:2px solid #c99a33;border-radius:14px;overflow:hidden;display:flex;flex-direction:column;text-align:center}'+
'#noorain-products .nr-card img{width:100%;display:block;margin:0;border-radius:0}'+
'#noorain-products .nr-body{padding:14px;flex:1;display:flex;flex-direction:column;gap:6px}'+
'#noorain-products .nr-name{font-family:Georgia,serif;font-size:20px;font-weight:bold;color:#9a7414}'+
'#noorain-products .nr-type{font-size:13px;color:#777}'+
'#noorain-products .nr-size{font-size:16px;font-weight:bold}'+
'#noorain-products .nr-wa{display:block;margin-top:auto;background:#25D366;color:#fff;font-weight:bold;padding:12px;border-radius:10px;text-decoration:none}';
document.head.appendChild(css);
function render(){
  var map={}, names=[];
  BOTTLES.forEach(function(b){
    if(!map[b.name]){map[b.name]={type:b.type,photo:'',sizes:{}};names.push(b.name);}
    var p=map[b.name];
    if(b.photo&&!p.photo)p.photo=b.photo;
    if(!p.sizes[b.ml])p.sizes[b.ml]=b.price||0;
  });
  names.sort(function(a,b){return (map[b].photo?1:0)-(map[a].photo?1:0);}); // cards with photos first
  box.innerHTML='<h2>NOORAIN PERFUME কালেকশন</h2><div class="nr-grid">'+names.map(function(n){
    var p=map[n];
    var sizes=Object.keys(p.sizes).map(Number).sort(function(a,b){return a-b;}).map(function(ml){
      return '<div class="nr-size">'+ml+' ML'+(p.sizes[ml]?' · ৳'+p.sizes[ml]:'')+'</div>';}).join('');
    var text='আসসালামু আলাইকুম, আমি Noorain Perfume-এর '+n+' কিনতে চাই।';
    return '<div class="nr-card">'+(p.photo?'<img src="'+BASE+p.photo+'" alt="'+n+'">':'')+
      '<div class="nr-body"><div class="nr-name">'+n+'</div><div class="nr-type">'+p.type+'</div>'+sizes+
      '<a class="nr-wa" target="_blank" rel="noopener" href="https://wa.me/'+WA+'?text='+encodeURIComponent(text)+'">WhatsApp-এ অর্ডার করুন</a></div></div>';
  }).join('')+'</div>';
}
// Swapno Dhara page only: give Noorain Perfume its own tab, and size the bottom home link.
function swapnoTab(){
  var nav=document.querySelector('nav.shop-collection-tabs');
  if(!nav||nav.querySelector('[href="#noorain"]'))return;
  var fix=document.createElement('style');
  fix.textContent='.site-home-float{display:flex;align-items:center;justify-content:center;gap:8px;padding:16px;text-decoration:none;color:#17343b}'+
    '.site-home-float svg{width:20px;height:20px;flex:none;fill:none;stroke:currentColor;stroke-width:2}';
  document.head.appendChild(fix);
  var main=nav.parentNode, own=nav.querySelector('a');
  var tab=document.createElement('a');tab.href='#noorain';tab.textContent='Noorain Perfume';
  nav.insertBefore(tab,own.nextSibling);
  main.insertBefore(box,nav.nextSibling);
  function show(){
    var on=location.hash==='#noorain';
    for(var el=box.nextElementSibling;el;el=el.nextElementSibling){
      if(!el.classList.contains('shop-contact-quick'))el.style.display=on?'none':'';
    }
    box.style.display=on?'':'none';
    tab.classList.toggle('active',on);
    own.classList.toggle('active',!on);
  }
  own.addEventListener('click',function(e){
    e.preventDefault();history.pushState(null,'',location.pathname+location.search);show();
  });
  window.addEventListener('hashchange',show);
  window.addEventListener('popstate',show);
  show();
}
// The tab bar is built by the page's deferred scripts, so wait for them.
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',swapnoTab);else swapnoTab();
var s=document.createElement('script');
s.src=BASE+'data.js?t='+Date.now();
s.onload=render;
document.head.appendChild(s);
})();
