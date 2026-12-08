(function(){
  var header=document.querySelector('.nav'),btn=document.querySelector('.menu-toggle');
  if(!header||!btn)return;
  function set(open){header.classList.toggle('menu-open',open);btn.setAttribute('aria-expanded',open?'true':'false');btn.setAttribute('aria-label',open?'Cerrar menú':'Abrir menú');}
  btn.addEventListener('click',function(){set(!header.classList.contains('menu-open'));});
  header.querySelectorAll('nav a').forEach(function(a){a.addEventListener('click',function(){set(false);});});
  document.addEventListener('keydown',function(e){if(e.key==='Escape')set(false);});
})();

// v5: Instagram gallery — on touch devices the first tap reveals the like count, the second opens the post.
(function(){
  var items=document.querySelectorAll('.ig-item');
  var touch=window.matchMedia('(hover: none)').matches;
  if(!touch||!items.length) return;
  items.forEach(function(a){
    a.addEventListener('click',function(e){
      if(!a.classList.contains('is-open')){
        e.preventDefault();
        items.forEach(function(o){o.classList.remove('is-open');});
        a.classList.add('is-open');
      }
    });
  });
  document.addEventListener('click',function(e){
    if(!e.target.closest('.ig-item')) items.forEach(function(o){o.classList.remove('is-open');});
  });
})();

// v6: header carousel — cambia de pastel cada 5 s; pausa al pasar el mouse, con el botón o si la pestaña no está visible.
(function(){
  var stage=document.querySelector('.hc-stage');
  if(!stage) return;
  var slides=stage.querySelectorAll('.hc-slide'),dots=stage.querySelectorAll('.hc-dot'),
      pauseBtn=stage.querySelector('.hc-pause');
  var i=0,timer=null,userPaused=window.matchMedia('(prefers-reduced-motion: reduce)').matches,hover=false,DELAY=5000;
  function show(n){
    slides[i].classList.remove('is-active');slides[i].setAttribute('aria-hidden','true');
    dots[i].classList.remove('is-active');dots[i].removeAttribute('aria-current');
    i=(n+slides.length)%slides.length;
    slides[i].classList.add('is-active');slides[i].removeAttribute('aria-hidden');
    dots[i].classList.add('is-active');dots[i].setAttribute('aria-current','true');
  }
  function stop(){clearInterval(timer);timer=null;}
  function start(){stop();if(!userPaused&&!hover&&!document.hidden)timer=setInterval(function(){show(i+1);},DELAY);}
  function syncBtn(){pauseBtn.classList.toggle('is-paused',userPaused);pauseBtn.setAttribute('aria-label',userPaused?'Reanudar carrusel':'Pausar carrusel');pauseBtn.firstElementChild.textContent=userPaused?'▶':'❚❚';}
  dots.forEach(function(d,n){d.addEventListener('click',function(){show(n);start();});});
  pauseBtn.addEventListener('click',function(){userPaused=!userPaused;syncBtn();start();});
  stage.addEventListener('mouseenter',function(){hover=true;stop();});
  stage.addEventListener('mouseleave',function(){hover=false;start();});
  document.addEventListener('visibilitychange',start);
  // deslizar con el dedo en el celular
  var x0=null;
  stage.addEventListener('touchstart',function(e){x0=e.touches[0].clientX;},{passive:true});
  stage.addEventListener('touchend',function(e){if(x0===null)return;var dx=e.changedTouches[0].clientX-x0;if(Math.abs(dx)>40){show(i+(dx<0?1:-1));start();}x0=null;});
  syncBtn();start();
})();

// v7: video "Conoce a Bane" — si el navegador bloquea la reproducción automática
// (p. ej. iPhone en modo de bajo consumo), muestra los controles para poder darle play.
(function(){
  var v=document.querySelector('.about-video');
  if(!v) return;
  function fallback(){ v.setAttribute('controls',''); }
  function tryPlay(){ var p=v.play(); if(p&&p.catch) p.catch(fallback); }
  if('IntersectionObserver' in window){
    new IntersectionObserver(function(es){ es.forEach(function(e){ if(e.isIntersecting) tryPlay(); else if(!v.hasAttribute('controls')) v.pause(); }); },{threshold:.25}).observe(v);
  } else { tryPlay(); }
  v.addEventListener('click',function(){ if(v.hasAttribute('controls')) return; v.paused?tryPlay():v.pause(); });
  v.addEventListener('error',fallback);
})();
