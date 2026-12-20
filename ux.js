// ux.js — 介面體驗調整（在 app.js 之後載入）。移除這個檔案與 style.css 末段「UX 3.0」即可還原。
// 1. 地圖去雜訊：3D 名稱看板只顯示離鏡頭最近的幾個，已選取的地點一定顯示，全景時全部隱藏
// 2. 桌機頂部搜尋框（與清單抽屜的搜尋同步）
// 3. 設定分組標題、一次性操作提示
(()=>{
 const $=s=>document.querySelector(s),mob=()=>matchMedia('(max-width:819px)').matches;

 // ---------- 1. 名稱看板依距離顯示 ----------
 const V=new THREE.Vector3(),C=new THREE.Vector3();
 function boards(){if(typeof signs==='undefined'||typeof cam==='undefined')return;cam.getWorldPosition(C);const K=mob()?6:10,MAXD=15,list=[];
  let keep=null;if(typeof sel!=='undefined'&&sel!=null&&typeof pins!=='undefined'){const po=pins.find(o=>o.i===sel);if(po)keep=po.g}
  for(const m of signs){if(!m.material||m.material.depthTest!==false)continue;let vis=true;for(let p=m.parent;p;p=p.parent){if(p.visible===false&&p!==m){vis=false;break}}
   if(!vis){m.visible=false;continue}m.getWorldPosition(V);const d=V.distanceTo(C);let pinned=false;if(keep){for(let p=m.parent;p;p=p.parent)if(p===keep){pinned=true;break}}
   list.push({m,d,pinned})}
  list.sort((a,b)=>a.d-b.d);let n=0;for(const o of list){const show=o.pinned||(o.d<MAXD&&n<K);if(show&&!o.pinned)n++;o.m.visible=show}}
 setInterval(boards,180);

 // ---------- 2. 頂部搜尋 ----------
 const tq=$('#tq'),q=$('#q');
 if(tq&&q){tq.addEventListener('input',()=>{q.value=tq.value;if(!$('#index').classList.contains('open'))toggleIndex(true);renderIndex();tq.focus()});
  tq.addEventListener('keydown',e=>{if(e.key==='Escape'){tq.value='';q.value='';toggleIndex(false);tq.blur()}});
  q.addEventListener('input',()=>{tq.value=q.value})}
 // 手機版：點「搜尋」分頁時直接把游標放進搜尋框
 const ml=$('#m-list');if(ml)ml.addEventListener('click',()=>{if($('#index').classList.contains('open')&&mob())setTimeout(()=>q&&q.focus(),320)});

 // ---------- 3. 左側選單：常駐、不再需要 ✕ 收合 ----------
 const d=$('.dock');if(d)d.classList.remove('hide');

 // ---------- 4. 設定分組標題（語言選擇器由 i18n.js 插入，等它出現後補標題） ----------
 function langHead(){const s=$('#sub-set'),l=s&&s.querySelector('.langsel');if(!l)return false;if(!s.querySelector('.sh-lang')){const h=document.createElement('div');h.className='sh sh-lang';h.textContent=(window.T?T('語言'):'語言');s.insertBefore(h,l)}return true}
 if(!langHead()){let n=0;const iv=setInterval(()=>{if(langHead()||++n>40)clearInterval(iv)},150)}

 // ---------- 5. 一次性操作提示 ----------
 const hint=$('.hint');let seen=false;try{seen=localStorage.getItem('eu_hint')==='1'}catch(e){}
 if(hint){if(seen)hint.classList.add('gone');else{hint.classList.add('toast');const done=()=>{hint.classList.add('gone');try{localStorage.setItem('eu_hint','1')}catch(e){}};setTimeout(done,7000);const cv=$('#c');if(cv)cv.addEventListener('pointerdown',()=>setTimeout(done,1200),{once:true})}}
})();

// ---------- Muse UI/UX P0（2026-12-20） ----------
(()=>{const $=s=>document.querySelector(s);
 // ---------- 6. 行程 badge ----------
 function updateTripBadge(){const b=$('#trip-badge');if(!b)return;let n=0;try{n=typeof TRIP!=='undefined'&&TRIP&&TRIP.sel?Object.keys(TRIP.sel).length:0}catch(e){}b.textContent=n;b.hidden=!n;const t=$('#m-trip');if(t)t.setAttribute('aria-label',n?('行程，已選 '+n+' 個'):'行程')}
 window.updateTripBadge=updateTripBadge;updateTripBadge();setInterval(updateTripBadge,1500);

 // ---------- 7. Muse UI/UX P0：toast 回饋 ----------
 let toastTimer=null;
 window.euToast=function(msg,action){const t=$('#eu-toast');if(!t)return;t.innerHTML='';const s=document.createElement('span');s.textContent=msg;t.appendChild(s);
  if(action&&action.label){const b=document.createElement('button');b.type='button';b.textContent=action.label;b.onclick=()=>{t.hidden=true;if(action.fn)action.fn()};t.appendChild(b)}
  t.hidden=false;clearTimeout(toastTimer);toastTimer=setTimeout(()=>{t.hidden=true},4200)};

 // ---------- 8. Muse UI/UX P0：彈窗無障礙（dialog/Esc/背景點擊/焦點陷阱與還原） ----------
 const openModals=new Set();let lastFocus=null;
 function focusables(m){return [...m.querySelectorAll('button,[href],input,select,textarea,summary,[tabindex]:not([tabindex="-1"])')].filter(e=>!e.disabled&&e.offsetParent!==null)}
 function enhanceModal(m){if(m.id==='authgate')return;if(!m.hasAttribute('role'))m.setAttribute('role','dialog');m.setAttribute('aria-modal','true');
  m.querySelectorAll('.ghd .gh,[data-x]').forEach(b=>{if(!b.getAttribute('aria-label'))b.setAttribute('aria-label','關閉')});
  if(m.dataset.uxBound)return;m.dataset.uxBound='1';
  m.addEventListener('mousedown',e=>{if(e.target===m)m.classList.remove('open')});
  m.addEventListener('keydown',e=>{if(e.key==='Escape'){e.stopPropagation();m.classList.remove('open')}
   else if(e.key==='Tab'){const f=focusables(m);if(!f.length)return;const first=f[0],last=f[f.length-1];
    if(e.shiftKey&&document.activeElement===first){e.preventDefault();last.focus()}
    else if(!e.shiftKey&&document.activeElement===last){e.preventDefault();first.focus()}}})}
 function scanModals(){document.querySelectorAll('.ckm').forEach(m=>{enhanceModal(m);const open=m.classList.contains('open')&&m.id!=='authgate';
   if(open&&!openModals.has(m)){openModals.add(m);lastFocus=document.activeElement;const card=m.querySelector('.ckcard');if(card)card.tabIndex=-1;const target=card||focusables(m)[0];if(target)setTimeout(()=>{try{target.focus({preventScroll:true})}catch(e){target.focus()}},60)}
   else if(!open&&openModals.has(m)){openModals.delete(m);if(lastFocus&&document.contains(lastFocus))try{lastFocus.focus({preventScroll:true})}catch(e){}}})}
 new MutationObserver(scanModals).observe(document.body,{subtree:true,attributes:true,attributeFilter:['class'],childList:true});scanModals();
 // Esc 優先關最上層彈窗（capture，避免同時關掉面板）
 addEventListener('keydown',e=>{if(e.key!=='Escape')return;const ms=[...document.querySelectorAll('.ckm.open')].filter(m=>m.id!=='authgate');if(ms.length){e.stopPropagation();ms[ms.length-1].classList.remove('open')}},true);
})();
