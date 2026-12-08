(function(){
  var b=document.querySelector('.burger'),n=document.querySelector('.nav');
  if(b&&n){
    b.addEventListener('click',function(){var o=n.classList.toggle('open');b.setAttribute('aria-expanded',o)});
    n.addEventListener('click',function(e){if(e.target.tagName==='A')n.classList.remove('open')});
  }
  var g=document.querySelector('.grp');
  if(g){
    var gb=g.querySelector('.gbtn');
    gb.addEventListener('click',function(e){e.stopPropagation();var o=g.classList.toggle('open');gb.setAttribute('aria-expanded',o)});
    document.addEventListener('click',function(e){if(!g.contains(e.target)){g.classList.remove('open');gb.setAttribute('aria-expanded','false')}});
    document.addEventListener('keydown',function(e){if(e.key==='Escape'){g.classList.remove('open');gb.setAttribute('aria-expanded','false')}});
  }
  function openHash(){var h=location.hash&&document.querySelector(location.hash);if(h&&h.tagName==='DETAILS'){h.open=true;h.scrollIntoView()}}
  window.addEventListener('hashchange',openHash);openHash();
  document.addEventListener('click',function(e){var a=e.target.closest&&e.target.closest('a[href^="#"]');if(a){setTimeout(openHash,0)}});
  var fs=document.querySelector('.fs');
  if(fs){
    var KEY='nora-buyuk-yazi';
    function setBig(on,save){document.documentElement.classList.toggle('big',on);fs.setAttribute('aria-pressed',on);fs.querySelector('span').textContent=on?'Yazıyı küçült':'Yazıyı büyüt';if(save){try{localStorage.setItem(KEY,on?'1':'0')}catch(_){}}}
    try{if(localStorage.getItem(KEY)==='1')setBig(true,false)}catch(_){}
    fs.addEventListener('click',function(){var on=!document.documentElement.classList.contains('big');setBig(on,true);if(window.goatcounter&&window.goatcounter.count){window.goatcounter.count({path:'event/buyuk-yazi-'+(on?'ac':'kapat'),title:'Büyük yazı',event:true})}});
  }
})();
