const traditional = 'data:image/jpeg;base64,__TRADITIONAL__';
const modern = 'data:image/jpeg;base64,__MODERN__';
const back = 'data:image/jpeg;base64,__BACK__';

const html = `<!doctype html>
<html lang="zh-Hant">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <title>浚瑋 & 妍彤｜婚禮謝卡預覽</title>
  <style>
    :root { --ink:#2d2b28; --gold:#b99245; --paper:#f5f1ea; --panel:rgba(255,255,255,.66); }
    * { box-sizing:border-box; }
    body { margin:0; min-height:100vh; color:var(--ink); font-family:"Noto Serif TC","PingFang TC","Microsoft JhengHei",serif; background:radial-gradient(circle at 70% 15%,#fff 0 18%,transparent 48%),linear-gradient(135deg,#e9e2d5,#f8f7f2 55%,#e7e1d7); }
    .shell { min-height:100vh; display:grid; grid-template-columns:150px 1fr; }
    aside { padding:24px 16px; border-right:1px solid rgba(113,91,52,.18); background:rgba(255,255,255,.42); display:flex; align-items:center; }
    .choices { width:100%; display:grid; gap:9px; }
    .choice { width:100%; border:1px solid rgba(132,104,53,.28); border-radius:999px; padding:12px 8px; background:rgba(255,255,255,.54); color:var(--ink); cursor:pointer; text-align:center; font:500 14px/1.3 inherit; transition:.2s ease; }
    .choice:hover,.choice.active { background:#fffdf8; color:#8a6425; box-shadow:0 8px 18px rgba(90,67,27,.08); position:relative; z-index:1; }
    main { padding:26px clamp(20px,5vw,80px); display:grid; place-items:center; position:relative; overflow:hidden; }
    .stage { width:min(100%,470px); perspective:1500px; padding-top:32px; }
    .card { width:100%; aspect-ratio:159/261; position:relative; cursor:ew-resize; touch-action:none; filter:drop-shadow(0 28px 28px rgba(82,66,41,.24)); }
    .face { position:absolute; inset:0; overflow:hidden; background:#fff; border-radius:2px; transform-origin:center center; transition:transform .06s linear; will-change:transform; }
    .face.front { transform:rotateY(0deg); }
    .face.back { transform:rotateY(90deg); visibility:hidden; }
    .face img { width:100%; height:100%; object-fit:cover; display:block; user-select:none; pointer-events:none; }
    .instruction { text-align:center; margin:26px 0 0; color:#6d6253; font:13px/1.6 system-ui,sans-serif; }
    .instruction b { color:#957539; font-weight:600; }
    @media (max-width:700px) { .shell{grid-template-columns:1fr; grid-template-rows:auto 1fr;} aside{padding:14px 20px; border-right:0; border-bottom:1px solid rgba(113,91,52,.18)}.choices{grid-template-columns:1fr 1fr;gap:10px}.stage{width:min(78vw,410px);padding-top:50px} main{padding:22px 20px 30px} }
  </style>
</head>
<body>
  <div class="shell">
    <aside><div class="choices"><button class="choice active" data-style="traditional">第一款</button><button class="choice" data-style="modern">第二款</button></div></aside>
    <main>
      <div class="stage" id="stage"><div class="card" id="card" aria-label="左右移動游標翻面查看謝卡" role="button" tabindex="0"><div class="face front" id="front-face"><img id="front" src="${traditional}" alt="第一款謝卡正面"></div><div class="face back" id="back-face"><img id="back" src="${back}" alt="婚禮謝卡通用背面"></div></div><p class="instruction"><b>向右移動翻向背面，向左移動翻回正面</b></p></div>
    </main>
  </div>
  <script>
    const stage=document.getElementById('stage'), card=document.getElementById('card'), front=document.getElementById('front'), backImage=document.getElementById('back'), frontFace=document.getElementById('front-face'), backFace=document.getElementById('back-face');
    const frontAssets={traditional:${JSON.stringify(traditional)},modern:${JSON.stringify(modern)}};
    const backAsset=${JSON.stringify(back)};
    const fronts={traditional:{src:frontAssets.traditional,label:'第一款'},modern:{src:frontAssets.modern,label:'第二款'}};
    backImage.src=backAsset;
    let angle=0;
    function renderAngle(nextAngle){angle=Math.max(0,Math.min(180,nextAngle)); if(angle<=90){frontFace.style.visibility='visible';frontFace.style.transform='rotateY('+angle+'deg)';backFace.style.visibility='hidden';}else{frontFace.style.visibility='hidden';backFace.style.visibility='visible';backFace.style.transform='rotateY('+(180-angle)+'deg)';}}
    document.querySelectorAll('.choice').forEach(button=>button.addEventListener('click',()=>{const s=fronts[button.dataset.style];front.src=s.src;front.alt=s.label+'謝卡正面';document.querySelectorAll('.choice').forEach(x=>x.classList.toggle('active',x===button));renderAngle(0);}));
    let lastX=null;
    function followPointer(e){if(lastX===null){lastX=e.clientX;return;} const distance=e.clientX-lastX; lastX=e.clientX; renderAngle(angle+distance*.72);}
    stage.addEventListener('pointerenter',e=>{lastX=e.clientX;});
    stage.addEventListener('pointermove',followPointer);
    stage.addEventListener('pointerleave',()=>{lastX=null;});
    card.addEventListener('keydown',e=>{if(e.key==='ArrowRight'){e.preventDefault();renderAngle(Math.min(180,angle+18));}if(e.key==='ArrowLeft'){e.preventDefault();renderAngle(Math.max(0,angle-18));}});
    renderAngle(0);
  </script>
</body></html>`;

export default { fetch() { return new Response(html, { headers: { 'content-type':'text/html; charset=UTF-8', 'cache-control':'public, max-age=300' } }); } };
