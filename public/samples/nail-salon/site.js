/* 動きで書き換わる文でも、数字の大きさをそろえる */
const nu=(e,t)=>{e.innerHTML=t.replace(/\d+(?:[,.:–]\d+)*(?:kg)?/g,'<data value="$&">$&</data>')};
/* 見本のフォーム：入力の確認だけを行い、送信はしない */
document.querySelectorAll('form').forEach(f=>f.onsubmit=e=>{e.preventDefault();const p=document.createElement('p');p.className='done';p.tabIndex=-1;p.setAttribute('role','status');p.textContent='入力の確認ができました。これは見本なので、実際には送信されません。';f.replaceWith(p);p.focus()});
/* 前のページで選んだ内容を、入力欄に入れておく（例：data-fill="kind=体験レッスンの予約"） */
document.querySelectorAll('[data-fill]').forEach(a=>a.addEventListener('click',()=>{try{sessionStorage.fill=a.dataset.fill}catch(e){}}));
try{const f=document.querySelector('form'),[k,v]=(sessionStorage.fill||'').split('=');if(f&&k&&f.elements[k]){f.elements[k].value=v;sessionStorage.removeItem('fill')}}catch(e){}
/* 地図は、公開先のサイトでだけ読み込む */
document.querySelectorAll('.gm[data-q]').forEach(d=>{if(/claude/.test(location.host)||location.protocol=='file:')return;d.hidden=false;d.innerHTML='<iframe title="Googleマップ" loading="lazy" src="https://maps.google.com/maps?hl=ja&z=15&output=embed&q='+encodeURIComponent(d.dataset.q)+'"></iframe>'});
/* 色と形の見本、デザインのしぼりこみ */
const on=(b,l)=>l.forEach(x=>x.setAttribute('aria-pressed',x==b));
document.querySelectorAll('.sw button').forEach((b,i,l)=>b.onclick=()=>{on(b,l);document.documentElement.style.setProperty('--c',b.dataset.v)});
document.querySelectorAll('.sh button').forEach((b,i,l)=>b.onclick=()=>{on(b,l);document.querySelectorAll('.pn').forEach(p=>p.setAttribute('d',b.dataset.d))});
document.querySelectorAll('.ft button').forEach((b,i,l)=>b.onclick=()=>{on(b,l);let n=0;document.querySelectorAll('.all figure').forEach(f=>{const s=b.dataset.f=='すべて'||f.dataset.t==b.dataset.f||f.dataset.c==b.dataset.f;f.hidden=!s;n+=s});nu(document.querySelector('.ct'),n+'件')});
