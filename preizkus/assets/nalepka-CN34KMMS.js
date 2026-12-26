var e=e=>{let t=35/(Math.max(String(e).length,1)*.68)/.3528;return Math.max(10,Math.min(32,Math.floor(t)))},t=e=>e.replace(/&/g,`&amp;`).replace(/</g,`&lt;`).replace(/>/g,`&gt;`);function n(n){let{svg:r,naslov:i,vrstice:a=[]}=n,o=a.map(e=>`<div class="sub">${t(e)}</div>`).join(``);return`<!DOCTYPE html><html lang="sl"><head><meta charset="UTF-8">
<style>
@page{size:80mm 45mm;margin:0}*{box-sizing:border-box;margin:0;padding:0}
body{font-family:Arial,sans-serif;width:80mm;height:45mm;display:flex;align-items:center;justify-content:center;background:#fff}
.label{border:1.5px solid #cbd5e1;border-radius:3mm;padding:2mm;display:flex;flex-direction:row;align-items:center;gap:2mm;width:76mm;height:41mm}
.qr-wrap{flex-shrink:0;display:flex;align-items:center;justify-content:center}
.qr-wrap svg{width:34mm;height:34mm}
.info{flex:1;display:flex;flex-direction:column;align-items:center;justify-content:center;padding:0}
.title{font-size:${e(i)}pt;font-weight:800;letter-spacing:0;color:#0f172a;text-align:center;white-space:nowrap;line-height:1.2}
.sub{font-size:8pt;color:#334155;text-align:center;line-height:1.3;margin-top:1mm}
</style></head><body>
<div class="label">
  <div class="qr-wrap">${r||`<div style="font-size:8pt;color:#ef4444">QR napaka</div>`}</div>
  <div class="info"><div class="title">${t(i)}</div>${o}</div>
</div>
</body></html>`}function r(e){let t=document.createElement(`iframe`);t.style.cssText=`position:fixed;top:-9999px;left:-9999px;width:0;height:0;border:none;opacity:0`,document.body.appendChild(t);let n=t.contentDocument||t.contentWindow?.document;return n?(n.open(),n.write(e),n.close(),setTimeout(()=>{t.contentWindow?.print(),setTimeout(()=>{t.parentNode?.removeChild(t)},5e3)},400),!0):(t.parentNode?.removeChild(t),!1)}export{n,e as r,r as t};