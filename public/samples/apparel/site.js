/* 見本のフォーム：入力の確認だけを行い、送信はしない */
document.querySelectorAll('form').forEach(f=>f.onsubmit=e=>{e.preventDefault();const p=document.createElement('p');p.className='done';p.tabIndex=-1;p.setAttribute('role','status');p.textContent='入力の確認ができました。これは見本なので、実際には送信されません。';f.replaceWith(p);p.focus()});
/* 前のページで選んだ内容を、入力欄に入れておく（例：data-fill="kind=体験レッスンの予約"） */
document.querySelectorAll('[data-fill]').forEach(a=>a.addEventListener('click',()=>{try{sessionStorage.fill=a.dataset.fill}catch(e){}}));
try{const f=document.querySelector('form'),[k,v]=(sessionStorage.fill||'').split('=');if(f&&k&&f.elements[k]){f.elements[k].value=v;sessionStorage.removeItem('fill')}}catch(e){}
/* 地図は、公開先のサイトでだけ読み込む */
document.querySelectorAll('.gm[data-q]').forEach(d=>{if(/claude/.test(location.host)||location.protocol=='file:')return;d.hidden=false;d.innerHTML='<iframe title="Googleマップ" loading="lazy" src="https://maps.google.com/maps?hl=ja&z=15&output=embed&q='+encodeURIComponent(d.dataset.q)+'"></iframe>'});
const I=[["バンドカラーシャツ", "¥16,500"], ["ヘンリーシャツ", "¥14,300"], ["スリットシャツ", "¥15,400"], ["ローゲージニット", "¥22,000"], ["ドローコードパンツ", "¥17,600"], ["ワイドデニム", "¥18,700"], ["スリムデニム", "¥18,700"], ["チェスターコート", "¥38,500"]];
{const h=document.getElementById('hero');if(h){const cur=[0,4],put=(c,i)=>{h.querySelector('.'+c).src=`img/c${i}.webp`};
h.querySelectorAll('.pk').forEach((p,k)=>p.onclick=e=>{const b=e.target.closest('button');if(!b)return;cur[k]=+b.dataset.i;p.querySelectorAll('button').forEach(x=>x.setAttribute('aria-pressed',x==b));put(k?'fb':'ft',cur[k]);document.getElementById('cap').innerHTML=cur.map(i=>`<b>${I[i][0]}</b> ${I[i][1]}`).join('<br>')})}
const f=document.querySelector('.f');if(f)f.onclick=e=>{const b=e.target.closest('button');if(!b)return;f.querySelectorAll('button').forEach(x=>x.setAttribute('aria-pressed',x==b));const k=b.textContent;document.querySelectorAll('.ds li').forEach(l=>l.hidden=k!='すべて'&&l.dataset.k!=k)}}
