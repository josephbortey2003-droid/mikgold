// header turns solid on scroll, phone menu, reveal on scroll, footer year
(function(){
  var top=document.querySelector('.top');
  function onScroll(){ if(top) top.classList.toggle('solid', window.scrollY>40 || document.body.classList.contains('always-solid')); }
  onScroll(); window.addEventListener('scroll', onScroll, {passive:true});

  var burger=document.querySelector('.burger'), nav=document.querySelector('.nav');
  if(burger&&nav){
    burger.addEventListener('click',function(){
      var open=nav.classList.toggle('open');
      burger.setAttribute('aria-expanded',open); burger.textContent=open?'\u2715':'\u2630';
      if(open) top.classList.add('solid'); else onScroll();
    });
    nav.querySelectorAll('a').forEach(function(a){a.addEventListener('click',function(){nav.classList.remove('open');burger.textContent='\u2630';burger.setAttribute('aria-expanded','false');});});
  }

  var els=document.querySelectorAll('.rv');
  if('IntersectionObserver' in window){
    var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target);}});},{threshold:.12});
    els.forEach(function(el){io.observe(el);});
  } else els.forEach(function(el){el.classList.add('in');});

  var y=document.getElementById('yr'); if(y) y.textContent=new Date().getFullYear();
})();
