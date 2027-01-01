/* 動きで書き換わる文でも、数字の大きさをそろえる */
const nu=(e,t)=>{e.innerHTML=t.replace(/\d+(?:[,.:–]\d+)*(?:kg)?/g,'<data value="$&">$&</data>')};
/* 見本のフォーム：入力の確認だけを行い、送信はしない */
document.querySelectorAll('form').forEach(f=>f.onsubmit=e=>{e.preventDefault();const p=document.createElement('p');p.className='done';p.tabIndex=-1;p.setAttribute('role','status');p.textContent='Your details look complete. This is a design sample, so nothing was sent.';f.replaceWith(p);p.focus()});
/* 前のページで選んだ内容を、入力欄に入れておく（例：data-fill="kind=体験レッスンの予約"） */
document.querySelectorAll('[data-fill]').forEach(a=>a.addEventListener('click',()=>{try{sessionStorage.fill=a.dataset.fill}catch(e){}}));
try{const f=document.querySelector('form'),[k,v]=(sessionStorage.fill||'').split('=');if(f&&k&&f.elements[k]){f.elements[k].value=v;sessionStorage.removeItem('fill')}}catch(e){}
/* 地図は、公開先のサイトでだけ読み込む */
document.querySelectorAll('.gm[data-q]').forEach(d=>{if(/claude/.test(location.host)||location.protocol=='file:')return;d.hidden=false;d.innerHTML='<iframe title="Googleマップ" loading="lazy" src="https://maps.google.com/maps?hl=ja&z=15&output=embed&q='+encodeURIComponent(d.dataset.q)+'"></iframe>'});
/* スマホのメニュー */
(()=>{const h=document.querySelector('header.m'),b=h&&h.querySelector('.mb');if(!b)return;const s=o=>{h.classList.toggle('open',o);b.setAttribute('aria-expanded',o);b.textContent=o?'Close':'Menu';document.body.style.overflow=o?'hidden':''};b.onclick=()=>s(!h.classList.contains('open'));document.addEventListener('keydown',e=>{if(e.key=='Escape'&&h.classList.contains('open')){s(false);b.focus()}})})();
const c=document.querySelector('.cmp'),r=document.querySelector('.rg input');if(r)r.oninput=()=>c.style.setProperty('--x',(100-r.value)+'%');
document.querySelectorAll('.pb').forEach(t=>{const b=[...t.children];b.forEach((e,i)=>e.onclick=()=>{b.forEach((q,j)=>q.setAttribute('aria-pressed',j==i));if(t.matches('.ft'))document.querySelectorAll('.all figure').forEach(f=>f.hidden=i&&f.dataset.t!=e.textContent);else t.parentElement.querySelectorAll('.an').forEach((q,j)=>q.hidden=j!=i)})});
