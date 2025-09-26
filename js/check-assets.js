(function(){
  function addBanner(msg){
    try{
      const existing=document.getElementById('asset-check-banner'); if(existing) return;
      const b=document.createElement('div'); b.id='asset-check-banner'; b.style.position='fixed'; b.style.left='0'; b.style.right='0'; b.style.top='0'; b.style.background='linear-gradient(90deg,#ffcc66,#ff6b6b)'; b.style.color='#000'; b.style.padding='10px'; b.style.zIndex='99999'; b.style.fontWeight='700'; b.style.textAlign='center'; b.textContent=msg; document.body.appendChild(b);
      setTimeout(()=>{ if(b) b.style.transition='opacity .5s'; b.style.opacity='0'; setTimeout(()=>b.parentNode&&b.parentNode.removeChild(b),5000); },8000);
    }catch(e){console.warn('banner failed',e)}
  }

  async function check(){
    const base = window.location.origin + window.location.pathname.replace(/[^/]*$/, '');
    const cssPath = base + 'css/style.css';
    const jsPath = base + 'js/main.js';
    const results = await Promise.all([
      fetch(cssPath, {method:'HEAD'}).then(r=>r.ok).catch(()=>false),
      fetch(jsPath, {method:'HEAD'}).then(r=>r.ok).catch(()=>false)
    ]);
    const [cssOk, jsOk] = results;
    if(!cssOk || !jsOk){
      if(!cssOk) console.error('Missing or unreachable: css/style.css');
      if(!jsOk) console.error('Missing or unreachable: js/main.js');
      addBanner('Warning: Some assets missing (check console).');
    } else {
      console.info('Assets OK: css/style.css and js/main.js loaded.');
    }
  }

  // run after short delay to allow local file:// issues less likely under server
  window.addEventListener('load', ()=>{ setTimeout(check,120); });
})();
