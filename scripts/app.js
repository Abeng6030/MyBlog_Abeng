
// app.js - simple interactivity: menu toggle and smooth scroll
(function(){
  function initMenu(){
    const toggle = document.querySelector('.menu-toggle');
    const nav = document.querySelector('.nav-links');
    if(!toggle || !nav) return;
    toggle.addEventListener('click', ()=>{
      const shown = nav.classList.toggle('show');
      toggle.setAttribute('aria-expanded', shown);
    });
  }
  function initSmoothScroll(){
    document.querySelectorAll('a[href^="#"]').forEach(a=>{
      a.addEventListener('click', function(e){
        const href = this.getAttribute('href');
        if(href === '#' || href === '') return;
        const target = document.querySelector(href);
        if(target){ e.preventDefault(); target.scrollIntoView({behavior:'smooth',block:'start'}); }
      });
    });
  }
  document.addEventListener('DOMContentLoaded', ()=>{
    initMenu();
    initSmoothScroll();
    // set year
    const y = document.getElementById('year'); if(y) y.textContent = new Date().getFullYear();
  });
})();
