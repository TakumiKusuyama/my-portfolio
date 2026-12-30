/* 見本のフォーム：入力の確認だけを行い、送信はしない */
document.querySelectorAll('form').forEach(f=>f.onsubmit=e=>{e.preventDefault();const p=document.createElement('p');p.className='done';p.tabIndex=-1;p.setAttribute('role','status');p.textContent='入力の確認ができました。これは見本なので、実際には送信されません。';f.replaceWith(p);p.focus()});
/* 前のページで選んだ内容を、入力欄に入れておく（例：data-fill="kind=体験レッスンの予約"） */
document.querySelectorAll('[data-fill]').forEach(a=>a.addEventListener('click',()=>{try{sessionStorage.fill=a.dataset.fill}catch(e){}}));
try{const f=document.querySelector('form'),[k,v]=(sessionStorage.fill||'').split('=');if(f&&k&&f.elements[k]){f.elements[k].value=v;sessionStorage.removeItem('fill')}}catch(e){}
/* 地図は、公開先のサイトでだけ読み込む */
document.querySelectorAll('.gm[data-q]').forEach(d=>{if(/claude/.test(location.host)||location.protocol=='file:')return;d.hidden=false;d.innerHTML='<iframe title="Googleマップ" loading="lazy" src="https://maps.google.com/maps?hl=ja&z=15&output=embed&q='+encodeURIComponent(d.dataset.q)+'"></iframe>'});
const F=[["ブルーベリーミルク", 340], ["いちごシュガー", 280], ["抹茶", 320], ["カラフルスプリンクル", 280], ["キャラメルチョコ", 330], ["クッキー＆クリーム", 320], ["ミルクチョコクランチ", 300], ["カシスシュガー", 300], ["さくらハニー", 320]];
{const $=s=>document.querySelector(s),bx=$('#bx'),key='donut-box';if(bx){let box=[];try{box=JSON.parse(sessionStorage[key]||'[]')}catch(e){}
const draw=()=>{bx.innerHTML=[0,1,2,3,4,5].map(j=>box[j]==null?'<li></li>':`<li><button type="button" data-j="${j}" aria-label="${F[box[j]][0]}を箱から出す"><img src="img/d${box[j]}.webp" alt=""></button></li>`).join('');
$('#sum').textContent='¥'+box.reduce((a,i)=>a+F[i][1],0).toLocaleString();if($('#cnt'))$('#cnt').textContent=`いま ${box.length} / 6個`;$('#st').textContent=!box.length?'まだ空っぽです。食べたいドーナツを押してください。':(box.length<6?`${box.length}個入りました。あと${6-box.length}個えらべます。`:'6個そろいました。')+'箱の中を押すと、取り出せます。';
document.querySelectorAll('.add').forEach(b=>{const c=box.filter(i=>i==b.dataset.i).length,n=b.querySelector('.n');n.hidden=!c;n.textContent=c?'×'+c:''});try{sessionStorage[key]=JSON.stringify(box)}catch(e){}};
document.querySelectorAll('.add').forEach(b=>b.onclick=()=>{if(box.length<6){box.push(+b.dataset.i);draw()}else $('#st').textContent='箱がいっぱいです。中を押して、取り出してください。'});
bx.onclick=e=>{const b=e.target.closest('button');if(b){box.splice(+b.dataset.j,1);draw()}};
$('#share').onclick=async()=>{const c={};box.forEach(i=>c[F[i][0]]=(c[F[i][0]]||0)+1);const t=box.length?'わたしの6個箱：'+Object.entries(c).map(([k,v])=>k+(v>1?'×'+v:'')).join('、')+' #DONUTSHOP':'';if(!t){$('#sh').textContent='先に、ドーナツをえらんでください。';return}
try{if(navigator.share){await navigator.share({text:t});return}await navigator.clipboard.writeText(t);$('#sh').textContent='文をコピーしました。SNSに貼りつけてください。'}catch(e){if(e.name!='AbortError')$('#sh').textContent=t}};draw()}
const f=$('.f');if(f)f.onclick=e=>{const b=e.target.closest('button');if(!b)return;f.querySelectorAll('button').forEach(x=>x.setAttribute('aria-pressed',x==b));const k=b.textContent;document.querySelectorAll('.all li').forEach(l=>l.hidden=k!='すべて'&&l.dataset.k!=k)}}
