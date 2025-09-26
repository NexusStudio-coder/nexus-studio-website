/* filepath: c:\Users\sdank\Desktop\nexus-studio-website\js\main.js */
(() => {
  document.addEventListener('DOMContentLoaded', () => {
    initNav();
    initSmoothScroll();
    initContactValidation();
  });

  function initNav(){
    const burger = document.querySelector('.burger');
    const nav = document.querySelector('.main-nav');
    if(!burger || !nav) return;
    // create overlay
    let overlay = document.querySelector('.nav-overlay');
    if(!overlay){ overlay = document.createElement('div'); overlay.className = 'nav-overlay'; document.body.appendChild(overlay); }

    const openNav = () => { nav.classList.add('mobile'); overlay.classList.add('active'); burger.setAttribute('aria-expanded','true'); document.body.style.overflow='hidden'; };
    const closeNav = () => { nav.classList.remove('mobile'); overlay.classList.remove('active'); burger.setAttribute('aria-expanded','false'); document.body.style.overflow=''; };

    burger.addEventListener('click', ()=>{ if(nav.classList.contains('mobile')) closeNav(); else openNav(); });
    overlay.addEventListener('click', closeNav);
    // close on escape
    document.addEventListener('keydown', (e)=>{ if(e.key==='Escape') closeNav(); });
    // close on nav link click (mobile)
    nav.querySelectorAll('a').forEach(a=> a.addEventListener('click', ()=>{ if(nav.classList.contains('mobile')) closeNav(); }));
  }

  function initSmoothScroll(){
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
      anchor.addEventListener('click', function(e){
        const href = this.getAttribute('href'); if(!href || href === '#') return;
        const target = document.querySelector(href);
        if(target){ e.preventDefault(); target.scrollIntoView({behavior:'smooth', block:'start'}); }
      });
    });
  }

  function initContactValidation(){
    const form = document.querySelector('form[name="contact"]'); if(!form) return;
    form.addEventListener('submit', (e)=>{
      const name = form.querySelector('#name'); const email = form.querySelector('#email'); const msg = form.querySelector('#message');
      let valid = true; if(!name.value.trim()){ valid=false; name.focus(); alert('Вкажіть ім\'я'); }
      else if(!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email.value)){ valid=false; email.focus(); alert('Вкажіть коректний email'); }
      else if(!msg.value.trim()){ valid=false; msg.focus(); alert('Опишіть коротко проєкт'); }
      if(!valid){ e.preventDefault(); }
    });
  }

})();
