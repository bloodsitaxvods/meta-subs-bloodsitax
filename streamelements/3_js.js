/* Meta de subs BLOODSITAX: bola de nieve navideña (StreamElements)
   Conteo, guardado y reinicios: el mismo código de la calabaza premium. */
/* ================================================================
   BOLA DE NIEVE: osario nevado (contenedor navideño)
   El dibujo, las animaciones y las partículas son el código original
   del contenedor, sin cambios. Aquí solo va lo que lo conecta al conteo.
   API: GLOBE.mount(el) · render(conteo, meta) · hit(n, quien, texto)
        progress(antes, despues, meta) · testGoal() · setOptions(o)
================================================================ */
const GLOBE = (function () {
  const q = new URLSearchParams("");
  const S = { cur: 0, goal: 50, title: "", sound: false, fx: "ciclo", zoom: 1, subN: 0, glass: "rosa", toast: true, hitos: true, maxAnim: 20, reps: 3, skins: true };
  const $ = (id) => document.getElementById(id);
  const R = document.documentElement;
  const escG = (s) => String(s == null ? "" : s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const DEFS = "<svg width=\"0\" height=\"0\" style=\"position:absolute\" aria-hidden=\"true\">\n<defs>\n  <linearGradient id=\"gun\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"0\"><stop offset=\"0\" stop-color=\"#2c2c33\"/><stop offset=\".42\" stop-color=\"#d9d9e2\"/><stop offset=\".6\" stop-color=\"#8b8b95\"/><stop offset=\"1\" stop-color=\"#26262c\"/></linearGradient>\n  <linearGradient id=\"gunV\" x1=\"0\" y1=\"0\" x2=\"0\" y2=\"1\"><stop offset=\"0\" stop-color=\"#e6e6ee\"/><stop offset=\".5\" stop-color=\"#8b8b95\"/><stop offset=\"1\" stop-color=\"#2a2a30\"/></linearGradient>\n  <radialGradient id=\"bronzeR\" cx=\".35\" cy=\".3\" r=\".85\"><stop offset=\"0\" stop-color=\"#ffe2ad\"/><stop offset=\".25\" stop-color=\"#d89b52\"/><stop offset=\".65\" stop-color=\"#8d5a26\"/><stop offset=\"1\" stop-color=\"#3e2410\"/></radialGradient>\n  <linearGradient id=\"bronzeL\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"1\"><stop offset=\"0\" stop-color=\"#f2c58a\"/><stop offset=\".5\" stop-color=\"#a86f33\"/><stop offset=\"1\" stop-color=\"#5a3818\"/></linearGradient>\n  <radialGradient id=\"ironR\" cx=\".35\" cy=\".3\" r=\".9\"><stop offset=\"0\" stop-color=\"#5a524d\"/><stop offset=\".55\" stop-color=\"#2c2724\"/><stop offset=\"1\" stop-color=\"#110e0d\"/></radialGradient>\n  <linearGradient id=\"velvet\" x1=\"0\" y1=\"0\" x2=\"0\" y2=\"1\"><stop offset=\"0\" stop-color=\"#ea3a50\"/><stop offset=\".5\" stop-color=\"#b3122a\"/><stop offset=\"1\" stop-color=\"#5c0a17\"/></linearGradient>\n  <radialGradient id=\"velvetR\" cx=\".4\" cy=\".3\" r=\".8\"><stop offset=\"0\" stop-color=\"#ef4459\"/><stop offset=\".55\" stop-color=\"#ae1229\"/><stop offset=\"1\" stop-color=\"#4a0812\"/></radialGradient>\n  <radialGradient id=\"ruby\" cx=\".4\" cy=\".35\" r=\".75\"><stop offset=\"0\" stop-color=\"#ff8a98\"/><stop offset=\".35\" stop-color=\"#ff2a44\"/><stop offset=\"1\" stop-color=\"#7a0718\"/></radialGradient>\n  <radialGradient id=\"furR\" cx=\".45\" cy=\".35\" r=\".75\"><stop offset=\"0\" stop-color=\"#ffffff\"/><stop offset=\".7\" stop-color=\"#ece6e9\"/><stop offset=\"1\" stop-color=\"#b9b0b7\"/></radialGradient>\n  <linearGradient id=\"hornG\" x1=\"0\" y1=\"1\" x2=\"0\" y2=\"0\"><stop offset=\"0\" stop-color=\"#3a2218\"/><stop offset=\".55\" stop-color=\"#6e4532\"/><stop offset=\"1\" stop-color=\"#a4775b\"/></linearGradient>\n  <linearGradient id=\"emberG\" x1=\"0\" y1=\"1\" x2=\"0\" y2=\"0\"><stop offset=\"0\" stop-color=\"#c8142e\"/><stop offset=\".5\" stop-color=\"#ff5a2a\"/><stop offset=\"1\" stop-color=\"#ffd27a\"/></linearGradient>\n  <linearGradient id=\"iceG\" x1=\"0\" y1=\"0\" x2=\"0\" y2=\"1\"><stop offset=\"0\" stop-color=\"#ffffff\"/><stop offset=\".45\" stop-color=\"#e2f3ff\"/><stop offset=\".85\" stop-color=\"#86bce8\"/><stop offset=\"1\" stop-color=\"#cfe9ff\"/></linearGradient>\n  <linearGradient id=\"iceFill\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"0\"><stop offset=\"0\" stop-color=\"#9fd3ff\"/><stop offset=\".6\" stop-color=\"#e8f6ff\"/><stop offset=\"1\" stop-color=\"#ffffff\"/></linearGradient>\n  <linearGradient id=\"gingG\" x1=\"0\" y1=\"0\" x2=\"0\" y2=\"1\"><stop offset=\"0\" stop-color=\"#cf8a4b\"/><stop offset=\"1\" stop-color=\"#8a4f22\"/></linearGradient>\n  <linearGradient id=\"skyG\" x1=\"0\" y1=\"0\" x2=\"0\" y2=\"1\"><stop offset=\"0\" stop-color=\"#050812\"/><stop offset=\".7\" stop-color=\"#0e1a30\"/><stop offset=\"1\" stop-color=\"#1a2a44\"/></linearGradient>\n  <linearGradient id=\"aurG\" x1=\"0\" y1=\"0\" x2=\"0\" y2=\"1\"><stop offset=\"0\" stop-color=\"#2fd38a\" stop-opacity=\"0\"/><stop offset=\".45\" stop-color=\"#2fd38a\" stop-opacity=\".9\"/><stop offset=\".75\" stop-color=\"#7ee8ff\" stop-opacity=\".5\"/><stop offset=\"1\" stop-color=\"#7ee8ff\" stop-opacity=\"0\"/></linearGradient>\n  <linearGradient id=\"snowG\" x1=\"0\" y1=\"0\" x2=\"0\" y2=\"1\"><stop offset=\"0\" stop-color=\"#ffffff\"/><stop offset=\"1\" stop-color=\"#a9cdea\"/></linearGradient>\n  <radialGradient id=\"glassR\" cx=\".5\" cy=\".4\" r=\".6\"><stop offset=\"0\" stop-color=\"#16294a\"/><stop offset=\"1\" stop-color=\"#060a14\"/></radialGradient>\n  <filter id=\"fur\" x=\"-25%\" y=\"-25%\" width=\"150%\" height=\"150%\"><feTurbulence type=\"fractalNoise\" baseFrequency=\".11\" numOctaves=\"3\" seed=\"4\"/><feDisplacementMap in=\"SourceGraphic\" scale=\"10\" xChannelSelector=\"R\" yChannelSelector=\"G\"/></filter>\n  <filter id=\"furFine\" x=\"-25%\" y=\"-25%\" width=\"150%\" height=\"150%\"><feTurbulence type=\"turbulence\" baseFrequency=\".5 .25\" numOctaves=\"2\" seed=\"7\"/><feDisplacementMap in=\"SourceGraphic\" scale=\"6\" xChannelSelector=\"R\" yChannelSelector=\"G\"/></filter>\n  <filter id=\"furS\" x=\"-30%\" y=\"-30%\" width=\"160%\" height=\"160%\"><feTurbulence type=\"fractalNoise\" baseFrequency=\".6\" numOctaves=\"2\" seed=\"2\"/><feDisplacementMap in=\"SourceGraphic\" scale=\"3\" xChannelSelector=\"R\" yChannelSelector=\"G\"/></filter>\n  <filter id=\"velv\" x=\"0\" y=\"0\" width=\"100%\" height=\"100%\"><feTurbulence type=\"fractalNoise\" baseFrequency=\"1.3\" numOctaves=\"2\" seed=\"2\" result=\"n\"/><feColorMatrix in=\"n\" type=\"matrix\" values=\"0 0 0 0 1  0 0 0 0 .55  0 0 0 0 .6  0 0 0 1.1 -.55\" result=\"a\"/><feComposite in=\"a\" in2=\"SourceGraphic\" operator=\"in\" result=\"g\"/><feMerge><feMergeNode in=\"SourceGraphic\"/><feMergeNode in=\"g\"/></feMerge></filter>\n  <filter id=\"blur6\" x=\"-20%\" y=\"-50%\" width=\"140%\" height=\"200%\"><feGaussianBlur stdDeviation=\"6\"/></filter>\n  <filter id=\"glowR\" x=\"-50%\" y=\"-50%\" width=\"200%\" height=\"200%\"><feGaussianBlur stdDeviation=\"3\" result=\"b\"/><feMerge><feMergeNode in=\"b\"/><feMergeNode in=\"SourceGraphic\"/></feMerge></filter>\n  <symbol id=\"skull\" viewBox=\"-10 -10 20 21\"><path d=\"M-8 -1a8 8.4 0 1 1 16 0v3.5l-2 1.8V9h-12V4.3l-2-1.8z\" fill=\"url(#gun)\" stroke=\"#111\" stroke-width=\"1.1\"/><ellipse cx=\"-3.3\" cy=\".4\" rx=\"2.5\" ry=\"2.7\" style=\"fill:var(--eye,#111)\"/><ellipse cx=\"3.3\" cy=\".4\" rx=\"2.5\" ry=\"2.7\" style=\"fill:var(--eye,#111)\"/><path d=\"M0 3.2l-1.3 2.2h2.6z\" fill=\"#111\"/><path d=\"M-3.6 9V6.4M-1.2 9V6.4M1.2 9V6.4M3.6 9V6.4\" stroke=\"#111\" stroke-width=\".9\"/></symbol>\n  <symbol id=\"flake\" viewBox=\"-12 -12 24 24\"><g stroke=\"#fff\" stroke-width=\"1.7\" stroke-linecap=\"round\" fill=\"none\"><path id=\"fa\" d=\"M0 0V-10M0 -6l-3 -3M0 -6l3 -3\"/><use href=\"#fa\" transform=\"rotate(60)\"/><use href=\"#fa\" transform=\"rotate(120)\"/><use href=\"#fa\" transform=\"rotate(180)\"/><use href=\"#fa\" transform=\"rotate(240)\"/><use href=\"#fa\" transform=\"rotate(300)\"/></g></symbol>\n  <symbol id=\"bellS\" viewBox=\"-13 -15 26 28\"><circle cy=\"-11\" r=\"2.6\" fill=\"none\" stroke=\"#8d5a26\" stroke-width=\"1.8\"/><circle cy=\"1\" r=\"10.5\" fill=\"url(#bronzeR)\" stroke=\"#3e2410\" stroke-width=\"1\"/><path d=\"M-10.4 1q10.4 4 20.8 0\" stroke=\"#5a3818\" stroke-width=\"1.4\" fill=\"none\"/><circle cy=\"7.4\" r=\"1.9\" fill=\"#2a160a\"/><path d=\"M0 7.4v3.6\" stroke=\"#2a160a\" stroke-width=\"1.4\"/><ellipse cx=\"-4\" cy=\"-3\" rx=\"3\" ry=\"1.8\" fill=\"#fff\" opacity=\".5\" transform=\"rotate(-30 -4 -3)\"/></symbol>\n  <symbol id=\"gbS\" viewBox=\"-22 -26 44 50\"><circle cy=\"-14\" r=\"9\" fill=\"url(#gingG)\"/><path d=\"M-6 -6h12l9-2q5 0 4 5l-8 4 1 9 6 9q2 5-3 5l-7-8h-4l-7 8q-5 0-3-5l6-9 1-9-8-4q-1-5 4-5z\" fill=\"url(#gingG)\"/><path d=\"M-6 -19l4 2M6 -19l-4 2\" stroke=\"#3a1d0c\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><circle cx=\"-3\" cy=\"-14\" r=\"1.4\" fill=\"#fff\"/><circle cx=\"3\" cy=\"-14\" r=\"1.4\" fill=\"#fff\"/><path d=\"M-4 -9q2-2 4 0q2-2 4 0\" stroke=\"#1a0d05\" stroke-width=\"1.4\" fill=\"none\"/><circle cy=\"0\" r=\"1.3\" fill=\"#fff\"/><circle cy=\"5\" r=\"1.3\" fill=\"#fff\"/></symbol>\n  <symbol id=\"kr\" viewBox=\"-32 -92 64 96\">\n    <path d=\"M-5 -60C-6 -74-10-84-19-88\" stroke=\"#5a3626\" stroke-width=\"3.6\" fill=\"none\" stroke-linecap=\"round\"/><path d=\"M-5 -60C-6 -74-10-84-19-88\" stroke=\"#2b1810\" stroke-width=\"3.8\" fill=\"none\" stroke-dasharray=\"1 2.2\" opacity=\".6\"/>\n    <path d=\"M5 -60C6 -74 10-84 19-88\" stroke=\"#5a3626\" stroke-width=\"3.6\" fill=\"none\" stroke-linecap=\"round\"/><path d=\"M5 -60C6 -74 10-84 19-88\" stroke=\"#2b1810\" stroke-width=\"3.8\" fill=\"none\" stroke-dasharray=\"1 2.2\" opacity=\".6\"/>\n    <path d=\"M-10 -52q-5 16-2 40M10 -52q5 16 2 40\" stroke=\"#f4f1f2\" stroke-width=\"3.2\" fill=\"none\" stroke-linecap=\"round\"/>\n    <path d=\"M-9 -44Q-22 -10-28 2Q0 6 28 2Q22 -10 9 -44Z\" fill=\"url(#velvet)\"/>\n    <path d=\"M-4 -40L-8 2L8 2L4 -40Z\" fill=\"#2a0610\"/>\n    <path d=\"M-6 2v-8h4v8M2 2v-8h4v8\" fill=\"#111\"/>\n    <ellipse cx=\"-13\" cy=\"-35\" rx=\"7.5\" ry=\"9\" fill=\"#c11a31\"/><ellipse cx=\"13\" cy=\"-35\" rx=\"7.5\" ry=\"9\" fill=\"#c11a31\"/>\n    <path d=\"M0 -42L-6-4M0-42L-1.5 0M0-42L3.5-2M0-42L8-7\" stroke=\"#a5a5b0\" stroke-width=\"1.1\" stroke-dasharray=\"1.6 .9\" fill=\"none\"/>\n    <g fill=\"#9a9aa4\"><circle cx=\"-6\" cy=\"-4\" r=\"1.4\"/><circle cx=\"-1.5\" cy=\"0\" r=\"1.4\"/><circle cx=\"3.5\" cy=\"-2\" r=\"1.4\"/><circle cx=\"8\" cy=\"-7\" r=\"1.4\"/></g>\n    <circle cy=\"-55\" r=\"12.5\" fill=\"url(#furR)\" filter=\"url(#furS)\"/>\n    <ellipse cy=\"-54\" rx=\"5.6\" ry=\"6.6\" fill=\"#f0dddd\"/>\n    <path d=\"M-5 -56.5l3.4 1.3-3.4.7zM5 -56.5l-3.4 1.3 3.4.7z\" fill=\"#c8142e\"/>\n    <circle cx=\"-2.6\" cy=\"-55.6\" r=\".9\" fill=\"#2a0005\"/><circle cx=\"2.6\" cy=\"-55.6\" r=\".9\" fill=\"#2a0005\"/>\n    <path d=\"M-.8 -50.6h1.6v2.6a.8.8 0 0 1-1.6 0z\" fill=\"#e88a9a\"/>\n    <circle cy=\"-43\" r=\"2.6\" fill=\"url(#gun)\" stroke=\"#111\" stroke-width=\".5\"/>\n    <path d=\"M-20 -30q-3 3-5 6\" stroke=\"#e0283f\" stroke-width=\"1.4\" fill=\"none\"/>\n    <use href=\"#bellS\" x=\"-31\" y=\"-26\" width=\"10\" height=\"11\"/>\n  </symbol>\n  <linearGradient id=\"pinkG\" x1=\"0\" y1=\"0\" x2=\"0\" y2=\"1\"><stop offset=\"0\" stop-color=\"#ff9ccf\"/><stop offset=\".5\" stop-color=\"#e6157e\"/><stop offset=\"1\" stop-color=\"#8a0c4a\"/></linearGradient>\n  <linearGradient id=\"lacqG\" x1=\"0\" y1=\"0\" x2=\"0\" y2=\"1\"><stop offset=\"0\" stop-color=\"#3a1a32\"/><stop offset=\".25\" stop-color=\"#1a0c18\"/><stop offset=\"1\" stop-color=\"#060306\"/></linearGradient>\n  <linearGradient id=\"wingG\" x1=\"1\" y1=\"0\" x2=\"0\" y2=\"1\"><stop offset=\"0\" stop-color=\"#4a1840\"/><stop offset=\".6\" stop-color=\"#1a0a18\"/><stop offset=\"1\" stop-color=\"#0a0609\"/></linearGradient>\n  <radialGradient id=\"gemG\" cx=\".35\" cy=\".3\" r=\".8\"><stop offset=\"0\" stop-color=\"#ffe6f3\"/><stop offset=\".4\" stop-color=\"#ff5fb0\"/><stop offset=\"1\" stop-color=\"#7a0a40\"/></radialGradient>\n  <symbol id=\"batS\" viewBox=\"-20 -12 40 22\"><path d=\"M0 -2C-4 -8-10 -10-18 -8C-14 -4-14 0-16 4C-11 1-8 3-6 6C-4 3-2 3 0 5C2 3 4 3 6 6C8 3 11 1 16 4C14 0 14 -4 18 -8C10 -10 4 -8 0 -2ZM-3 -4l-1.5-4 2.5 2.5ZM3 -4l1.5-4-2.5 2.5Z\" fill=\"#0d0a0e\" stroke=\"#ff5fb0\" stroke-width=\".9\" stroke-linejoin=\"round\"/><circle cx=\"-1.4\" cy=\"-1.5\" r=\".7\" fill=\"#ff2a3d\"/><circle cx=\"1.4\" cy=\"-1.5\" r=\".7\" fill=\"#ff2a3d\"/></symbol>\n  <symbol id=\"spark\" viewBox=\"-10 -10 20 20\"><path d=\"M0 -10Q1 -1 10 0Q1 1 0 10Q-1 1-10 0Q-1 -1 0 -10Z\" fill=\"#ffd6ec\"/></symbol>\n  <linearGradient id=\"hornPk\" x1=\"0\" y1=\"1\" x2=\"0\" y2=\"0\"><stop offset=\"0\" stop-color=\"#0d0a0e\"/><stop offset=\".55\" stop-color=\"#3a1030\"/><stop offset=\".85\" stop-color=\"#e6157e\"/><stop offset=\"1\" stop-color=\"#ffc2e2\"/></linearGradient>\n  <radialGradient id=\"flameGlow\"><stop offset=\"0\" stop-color=\"#ffd6ec\" stop-opacity=\".9\"/><stop offset=\".4\" stop-color=\"#ff5fb0\" stop-opacity=\".35\"/><stop offset=\"1\" stop-color=\"#ff5fb0\" stop-opacity=\"0\"/></radialGradient>\n  <linearGradient id=\"stoneG\" x1=\"0\" y1=\"0\" x2=\"0\" y2=\"1\"><stop offset=\"0\" stop-color=\"#6e6878\"/><stop offset=\".5\" stop-color=\"#4a4552\"/><stop offset=\"1\" stop-color=\"#2a262f\"/></linearGradient>\n  <linearGradient id=\"fireG\" x1=\"0\" y1=\"1\" x2=\"0\" y2=\"0\"><stop offset=\"0\" stop-color=\"#ff2a6a\"/><stop offset=\".6\" stop-color=\"#ff5fb0\"/><stop offset=\"1\" stop-color=\"#ffc2e2\"/></linearGradient>\n  <radialGradient id=\"boneG\" cx=\".4\" cy=\".3\" r=\".9\"><stop offset=\"0\" stop-color=\"#fffaf0\"/><stop offset=\".6\" stop-color=\"#e6dccb\"/><stop offset=\"1\" stop-color=\"#a8987e\"/></radialGradient>\n  <linearGradient id=\"woodG\" x1=\"0\" y1=\"0\" x2=\"0\" y2=\"1\"><stop offset=\"0\" stop-color=\"#9a6844\"/><stop offset=\".6\" stop-color=\"#5e3a22\"/><stop offset=\"1\" stop-color=\"#3a2218\"/></linearGradient>\n</defs>\n</svg>";

let seed=23;const rnd=()=>(seed=seed*16807%2147483647)/2147483647;
const enc=s=>`url("data:image/svg+xml,${encodeURIComponent(s)}")`;
R.style.setProperty('--icicle',enc(`<svg xmlns="http://www.w3.org/2000/svg" width="60" height="12"><path d="M0 0h60v2h-3l-2 9-2-9h-6l-1.5 5-1.5-5h-8l-2 10-2-10h-7l-1 4-1-4h-9l-2 8-2-8H0z" fill="#e8f4ff"/></svg>`));
/* ---------- utilidades de dibujo ---------- */
const f1=v=>(+v).toFixed(1);
function bez(P,t){const u=1-t;return[0,1].map(k=>u*u*u*P[0][k]+3*u*u*t*P[1][k]+3*u*t*t*P[2][k]+t*t*t*P[3][k]);}
function horn(P,w0,w1,rid=13,N=40){
  const pts=[];for(let i=0;i<=N;i++)pts.push(bez(P,i/N));
  const L=[],Rt=[];
  for(let i=0;i<=N;i++){const a=pts[Math.max(0,i-1)],b=pts[Math.min(N,i+1)];const dx=b[0]-a[0],dy=b[1]-a[1],l=Math.hypot(dx,dy)||1;const nx=-dy/l,ny=dx/l;const w=(w0+(w1-w0)*Math.pow(i/N,.85))/2;L.push([pts[i][0]+nx*w,pts[i][1]+ny*w]);Rt.push([pts[i][0]-nx*w,pts[i][1]-ny*w]);}
  const s=v=>v.map(p=>f1(p[0])+' '+f1(p[1]));
  const outline='M'+s(L).join('L')+'L'+s([...Rt].reverse()).join('L')+'Z';
  let ridges='';for(let k=1;k<rid;k++){const i=Math.round(k*N/rid),a=pts[Math.max(0,i-1)],b=pts[Math.min(N,i+1)];const tx=(b[0]-a[0]),ty=(b[1]-a[1]),l=Math.hypot(tx,ty)||1;const m=[pts[i][0]+tx/l*3,pts[i][1]+ty/l*3];ridges+=`M${f1(L[i][0])} ${f1(L[i][1])}Q${f1(m[0])} ${f1(m[1])} ${f1(Rt[i][0])} ${f1(Rt[i][1])}`;}
  const center='M'+s(pts).join('L');
  return{outline,ridges,center};
}
const mirror=P=>P.map(([x,y])=>[-x,y]);
function hornSVG(P,w0,w1,cls=''){const h=horn(P,w0,w1);return`<g class="${cls}"><path d="${h.outline}" fill="url(#hornG)" stroke="#1a0d08" stroke-width="1.6"/><path d="${h.ridges}" stroke="#2b160c" stroke-width="2.2" fill="none" opacity=".75"/><path d="${h.center}" stroke="#d9ad8c" stroke-width="1.2" fill="none" opacity=".35"/></g>`;}
function vchain(cx,y0,y1,s=1){let o='';for(let y=y0,i=0;y<y1;y+=9*s,i++)o+=i%2?`<rect x="${f1(cx-1.5*s)}" y="${f1(y-1)}" width="${f1(3*s)}" height="${f1(11*s)}" rx="${f1(1.5*s)}" fill="url(#gunV)" stroke="#0a0a0c" stroke-width=".8"/>`:`<ellipse cx="${cx}" cy="${f1(y+4.5*s)}" rx="${f1(3.8*s)}" ry="${f1(6*s)}" fill="none" stroke="#0a0a0c" stroke-width="${f1(3.6*s)}"/><ellipse cx="${cx}" cy="${f1(y+4.5*s)}" rx="${f1(3.8*s)}" ry="${f1(6*s)}" fill="none" stroke="url(#gun)" stroke-width="${f1(1.9*s)}"/>`;return o;}
function chainSkull(cx,y0,len,i,s=1){const end=y0+len;return`<g class="ch" style="--i:${i}">${vchain(cx,y0,end,s)}<use href="#skull" x="${f1(cx-8*s)}" y="${f1(end-1)}" width="${f1(16*s)}" height="${f1(17*s)}"/></g>`;}
function scallop(r,n,a){let d='';for(let i=0;i<=180;i++){const t=i/180*Math.PI*2,rr=r+a*Math.abs(Math.cos(n*t/2));d+=(i?'L':'M')+f1(Math.cos(t)*rr)+' '+f1(Math.sin(t)*rr);}return d+'Z';}
const icicles=(n,w,maxL,cls='ic')=>{let o='';for(let i=0;i<n;i++){const x=(i+.5)*w/n+(rnd()-.5)*6,L=maxL*(.35+rnd()*.65),hw=3+rnd()*4;o+=`<path class="${cls}" data-x="${f1(x)}" d="M${f1(x-hw)} 0Q${f1(x-hw*.4)} ${f1(L*.5)} ${f1(x)} ${f1(L)}Q${f1(x+hw*.4)} ${f1(L*.5)} ${f1(x+hw)} 0Z" fill="url(#iceG)" stroke="#9fc8e8" stroke-width=".8"/>`;}return o;};
const stars=(n,w,h,x0=0,y0=0)=>{let o='';for(let i=0;i<n;i++)o+=`<circle class="tw" cx="${f1(x0+rnd()*w)}" cy="${f1(y0+rnd()*h)}" r="${f1(.6+rnd()*1.1)}" fill="#fff" style="animation-delay:${f1(rnd()*3)}s"/>`;return o;};
const fur=(cx,cy,rx,ry)=>`<ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" fill="url(#furR)" filter="url(#fur)"/><ellipse cx="${cx}" cy="${cy}" rx="${rx*.92}" ry="${ry*.86}" fill="url(#furR)" filter="url(#furFine)" opacity=".8"/>`;


const DOLL="https://bloodsitaxvods.github.io/meta-subs-bloodsitax/figura.webp";
/* ---------- piezas ---------- */
const numLine=(y,fill='#fff')=>`<text class="np fre outl" x="0" y="${y}" text-anchor="middle" font-size="13" fill="${fill}" stroke-width="4"><tspan class="pir n" font-size="25">0</tspan> / <tspan class="g"></tspan> subs</text>`;
const chainLine=(x0,y0,x1,y1,s=1)=>{const L=Math.hypot(x1-x0,y1-y0),a=Math.atan2(y1-y0,x1-x0)*57.2958-90;return`<g transform="translate(${f1(x0)} ${f1(y0)}) rotate(${f1(a)})">${vchain(0,0,L,s)}</g>`;};
const HRT='M0 30C-40 4-34 -22-16 -22C-6 -22 0 -14 0 -8C0 -14 6 -22 16 -22C34 -22 40 4 0 30Z';
const BATP='M0 -2C-4 -8-10 -10-18 -8C-14 -4-14 0-16 4C-11 1-8 3-6 6C-4 3-2 3 0 5C2 3 4 3 6 6C8 3 11 1 16 4C14 0 14 -4 18 -8C10 -10 4 -8 0 -2ZM-3 -4l-1.5-4 2.5 2.5ZM3 -4l1.5-4-2.5 2.5Z';
const sparks=()=>Array.from({length:9},(_,i)=>{const a=-2.6+i*.65,r=106+rnd()*20;return`<use class="spk" href="#spark" x="${f1(Math.cos(a)*r-6)}" y="${f1(-14+Math.sin(a)*r-6)}" width="12" height="12" style="animation-delay:${f1(rnd()*2.4)}s"/>`;}).join('');
/* alas del corazón de cristal (misma silueta), recoloreadas y con huesos */
const WG='M12 34C2 20-14 16-30 22c7 4 9 10 9 17 6-4 12-3 15 3 3-4 9-4 12 2 2-5 5-7 6-10Z';
const WPAL={velvet:['#e8334a','#4a0812','#d9d9e2'],black:['#3a2a34','#08060a','#ff3d55'],horn:['#b88a68','#2e1a10','#f2e6d6'],silver:['#f2f2f6','#5a5a66','#ffffff'],ice:['#e8f6ff','#4f86b8','#ffffff']};
let wid=0;
function wings(pal,y=-36,s=2.6){const id='wgr'+(wid++);const[a,b,e]=WPAL[pal];
 const one=d=>`<g class="wing" style="animation-delay:${d}s"><path d="${WG}" fill="url(#${id})" stroke="#0a0709" stroke-width="${f1(4.6/s)}" stroke-linejoin="round"/><path d="${WG}" fill="none" stroke="${e}" stroke-width="${f1(2.2/s)}" stroke-linejoin="round"/><path d="M12 34L-29 22.5M12 34L-21 39M12 34L-6 42M12 34L6 44" stroke="${e}" stroke-width="${f1(1.3/s)}" opacity=".55" fill="none" stroke-linecap="round"/><path d="M-30 22l-4-3M-21 39l-3 3M-6 42l-1 3.5" stroke="${e}" stroke-width="${f1(1.6/s)}" stroke-linecap="round"/><path d="M8 29C0 22-12 19-25 22" stroke="#fff" stroke-width="${f1(1.2/s)}" opacity=".35" fill="none" stroke-linecap="round"/></g>`;
 return`<defs><linearGradient id="${id}" x1="1" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient></defs><g transform="translate(-72 ${y}) scale(${s}) translate(-12 -34)">${one(0)}</g><g transform="translate(72 ${y}) scale(${-s} ${s}) translate(-12 -34)">${one(-.12)}</g>`;}
const engraved=(y,size=30)=>`<text class="pir n" x="1" y="${y+2}" text-anchor="middle" font-size="${size}" fill="#ffe2ad" opacity=".55">0</text><text class="np pir n" x="0" y="${y}" text-anchor="middle" font-size="${size}" fill="#2a160a">0</text><text class="fre" x="0" y="${y+13}" text-anchor="middle" font-size="9" fill="#2a160a">de <tspan class="g"></tspan> subs</text>`;
const numW=(y,size=26,fill='#fff',sub='#ffd6ec')=>`<text class="np pir n outl" x="0" y="${y}" text-anchor="middle" font-size="${size}" fill="${fill}" stroke-width="5">0</text><text class="fre outl" x="0" y="${y+13}" text-anchor="middle" font-size="9" fill="${sub}" stroke-width="3">de <tspan class="g"></tspan> subs</text>`;
const twig=(x0,y0,x1,y1,w,c)=>{const mx=(x0+x1)/2+(rnd()-.5)*8,my=(y0+y1)/2+(rnd()-.5)*6;let o=`<path d="M${f1(x0)} ${f1(y0)}Q${f1(mx)} ${f1(my)} ${f1(x1)} ${f1(y1)}" stroke="${c}" stroke-width="${f1(w)}" fill="none" stroke-linecap="round"/>`;if(c==='#e2d8cc')o+=`<path d="M${f1(x0)} ${f1(y0)}Q${f1(mx)} ${f1(my)} ${f1(x1)} ${f1(y1)}" stroke="#3a2a22" stroke-width="${f1(w)}" fill="none" stroke-dasharray="1.5 9" opacity=".7"/>`;return o;};
const cowbell=(x,y,s,d)=>`<g transform="translate(${x} ${y}) scale(${s})"><g class="cb" style="animation-delay:${d}s"><path d="M-6 -6a6 6 0 0 1 12 0" stroke="#2a160c" stroke-width="3" fill="none"/><path d="M-11 -2H11L17 30Q0 37-17 30Z" fill="url(#bronzeL)" stroke="#3e2410" stroke-width="1.6"/><path d="M-12 6H12M-14 22H14" stroke="#5a3818" stroke-width="1.4" opacity=".7"/><ellipse cy="31" rx="17" ry="4" fill="#2a160a"/><circle cy="35" r="3.6" fill="#1a0d05"/><path d="M-6 0Q-8 14-10 26" stroke="#fff" stroke-width="2" opacity=".35" fill="none"/></g></g>`;
const mkHornP=P=>horn(P,30,3,14);

const lace=(x0,y,n,w=12.28,col='#fff4fa')=>`<path d="M${x0} ${y}${Array.from({length:n},()=>`a${w/2} ${f1(w/2)} 0 0 0 ${w} 0`).join('')}Z" fill="${col}" stroke="#e8b4cf" stroke-width=".8"/>${Array.from({length:n},(_,k)=>`<circle cx="${f1(x0+w/2+k*w)}" cy="${y+3}" r="1.3" fill="#e8b4cf"/>`).join('')}`;
const num=(y,size=26,fill='#fff',sub=true)=>`<text class="np pir n outl" x="0" y="${y}" text-anchor="middle" font-size="${size}" fill="${fill}" stroke-width="5">0</text>${sub?`<text class="fre outl" x="0" y="${y+13}" text-anchor="middle" font-size="9" fill="#ffd6ec" stroke-width="3">de <tspan class="g"></tspan> subs</text>`:''}`;
const gems=(xs,y)=>xs.map((x,i)=>`<circle class="gem" cx="${x}" cy="${y}" r="3.4" fill="url(#gemG)" style="animation-delay:${f1(i*.33)}s"/>`).join('');
/* ---------- alas Draculaura en rosa ---------- */
function wingsP(x=76,y=104,s=3.1,rot=24){const id='wgr'+(wid++);
 const one=d=>`<g class="wing" style="animation-delay:${d}s"><path d="${WG}" fill="url(#${id})" stroke="#0a0709" stroke-width="${f1(4.4/s)}" stroke-linejoin="round"/><path d="${WG}" fill="none" stroke="#ff5fb0" stroke-width="${f1(2.2/s)}" stroke-linejoin="round"/><path d="M12 34L-29 22.5M12 34L-21 39M12 34L-6 42M12 34L6 44" stroke="#ff8ac6" stroke-width="${f1(1.3/s)}" opacity=".6" fill="none" stroke-linecap="round"/><path d="M-30 22l-4-3M-21 39l-3 3M-6 42l-1 3.5" stroke="#ffc2e2" stroke-width="${f1(1.6/s)}" stroke-linecap="round"/><path d="M8 29C0 22-12 19-25 22" stroke="#fff" stroke-width="${f1(1.2/s)}" opacity=".35" fill="none" stroke-linecap="round"/></g>`;
 return`<defs><linearGradient id="${id}" x1="1" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#5a1a4a"/><stop offset=".55" stop-color="#2a0c24"/><stop offset="1" stop-color="#ff5fb0" stop-opacity=".55"/></linearGradient></defs><g transform="translate(${-x} ${y}) rotate(${rot}) scale(${s}) translate(-12 -34)">${one(0)}</g><g transform="translate(${x} ${y}) rotate(${-rot}) scale(${-s} ${s}) translate(-12 -34)">${one(-.12)}</g>`;}
/* ---------- cadenas con nieve ---------- */
function qpts(x0,y0,cx,cy,x1,y1){const P=[];let L=0,px=x0,py=y0;for(let k=0;k<=240;k++){const t=k/240,u=1-t,x=u*u*x0+2*u*t*cx+t*t*x1,y=u*u*y0+2*u*t*cy+t*t*y1;L+=Math.hypot(x-px,y-py);P.push({x,y,L,a:Math.atan2(2*u*(cy-y0)+2*t*(y1-cy),2*u*(cx-x0)+2*t*(x1-cx))});px=x;py=y;}return P;}
function chainCurve(x0,y0,cx,cy,x1,y1,s=1){const P=qpts(x0,y0,cx,cy,x1,y1),tot=P[P.length-1].L,st=8.2*s;let o='',j=0,k=0;
 for(let d=0;d<=tot;d+=st,k++){while(j<P.length-1&&P[j].L<d)j++;const p=P[j],a=f1(p.a*57.2958);
  o+=k%2?`<rect transform="translate(${f1(p.x)} ${f1(p.y)}) rotate(${a})" x="${f1(-5.6*s)}" y="${f1(-1.5*s)}" width="${f1(11.2*s)}" height="${f1(3*s)}" rx="${f1(1.5*s)}" fill="url(#gun)" stroke="#0a0a0c" stroke-width=".8"/>`
  :`<g transform="translate(${f1(p.x)} ${f1(p.y)}) rotate(${a})"><ellipse rx="${f1(6*s)}" ry="${f1(3.8*s)}" fill="none" stroke="#0a0a0c" stroke-width="${f1(3.6*s)}"/><ellipse rx="${f1(6*s)}" ry="${f1(3.8*s)}" fill="none" stroke="url(#gunV)" stroke-width="${f1(1.9*s)}"/></g>`;}
 return o;}
function snowOn(x0,y0,cx,cy,x1,y1,s=1){const P=qpts(x0,y0,cx,cy,x1,y1);const off=3.2*s;let gap=0;let segs='',bumps='';
 // nieve solo donde la cadena está más o menos horizontal
 let run=[];const flush=()=>{if(run.length>6)segs+=`<path d="M${run.map(p=>f1(p[0])+' '+f1(p[1])).join('L')}" />`;run=[];};
 P.forEach((p,k)=>{const flat=Math.abs(Math.cos(p.a))>.55;if(flat&&k%3===0){if(gap>0){gap--;if(!gap)flush();return;}if(rnd()<.05){gap=3+Math.floor(rnd()*4);}run.push([p.x+Math.sin(p.a)*off*(Math.cos(p.a)>0?1:-1),p.y-Math.abs(Math.cos(p.a))*off]);}else if(!flat)flush();});flush();
 for(let k=10;k<P.length-10;k+=22+Math.floor(rnd()*14)){const p=P[k];if(Math.abs(Math.cos(p.a))<.6)continue;bumps+=`<ellipse cx="${f1(p.x)}" cy="${f1(p.y-off-1.2*s)}" rx="${f1((2+rnd()*1.8)*s)}" ry="${f1((1.3+rnd()*1)*s)}" fill="#fff"/>`;}
 return`<g fill="none" stroke-linecap="round" stroke-linejoin="round"><g stroke="#bcdcf5" stroke-width="${f1(3.2*s)}" transform="translate(0 ${f1(.9*s)})">${segs}</g><g stroke="#fff" stroke-width="${f1(2.5*s)}">${segs}</g></g>${bumps}`;}
const skullS=(x,y,s=1,cap=true)=>`<use href="#skull" x="${f1(x-8*s)}" y="${f1(y)}" width="${f1(16*s)}" height="${f1(17*s)}" style="--eye:#ff2a6a"/>${cap?`<path d="M${f1(x-6.4*s)} ${f1(y+3.2*s)}Q${f1(x-5*s)} ${f1(y-1.4*s)} ${f1(x)} ${f1(y-1*s)}Q${f1(x+5*s)} ${f1(y-1.4*s)} ${f1(x+6.4*s)} ${f1(y+3.2*s)}Q${f1(x+3*s)} ${f1(y+1.6*s)} ${f1(x+1*s)} ${f1(y+3*s)}Q${f1(x-2*s)} ${f1(y+1.4*s)} ${f1(x-6.4*s)} ${f1(y+3.2*s)}Z" fill="#fff" stroke="#bcdcf5" stroke-width=".6"/>`:''}`;
const swag=(x0,y0,cx,cy,x1,y1,s=.8,i=0)=>`<g class="sw" style="--i:${i}">${chainCurve(x0,y0,cx,cy,x1,y1,s)}${snowOn(x0,y0,cx,cy,x1,y1,s)}</g>`;
const hang=(x,y0,len,i,s=.75,sk=1)=>`<g class="ch" style="--i:${i}">${vchain(x,y0,y0+len,s)}<ellipse cx="${x}" cy="${f1(y0+1)}" rx="${f1(3.4*s)}" ry="${f1(1.8*s)}" fill="#fff"/>${sk?skullS(x,y0+len-1,sk):''}</g>`;
const pin=(x,y,s=.9)=>`<g>${skullS(x,y-7*s,s)}</g>`;
/* ---------- base rosa mejorada ---------- */
const driftOrig=(y=70)=>{let d=`M-92 ${y+4}`;for(let x=-92;x<90;x+=13){const h=3+rnd()*5;d+=`Q${x+7} ${f1(y-h)} ${x+14} ${f1(y+(rnd()<.3?1:-1))}`;}d+=`L92 ${y+6}Q0 ${y+9}-92 ${y+6}Z`;
 let drips='';[-78,-52,-31,36,58,81].forEach(x=>{const L=4+rnd()*6;drips+=`<path d="M${x-3} ${y+5}Q${x} ${f1(y+5+L*2)} ${x+3} ${y+5}Z" fill="#fff"/>`;});
 return`<path d="${d}" fill="#fff" stroke="#bcdcf5" stroke-width="1.2"/>${drips}${Array.from({length:8},()=>`<circle class="tw" cx="${f1(-84+rnd()*168)}" cy="${f1(y-1+rnd()*4)}" r="1.1" fill="#cfe9ff" style="animation-delay:${f1(rnd()*2.8)}s"/>`).join('')}`;};
const body=()=>`<path d="M-108 130H108Q114 130 114 136V142Q114 148 108 148H-108Q-114 148-114 142V136Q-114 130-108 130Z" fill="url(#lacqG)" stroke="url(#pinkG)" stroke-width="2"/><path d="M-110 137H110" stroke="#ff5fb0" stroke-width="1.4" stroke-dasharray="3 3" opacity=".7"/>${[-104,104].map(x=>`<path d="M${x-7} 148Q${x} 160 ${x+7} 148Z" fill="url(#pinkG)" stroke="#5a0830" stroke-width="1"/>`).join('')}
<path d="M-82 74H82Q89 74 91 82L100 122Q102 130 93 130H-93Q-102 130-100 122L-91 82Q-89 74-82 74Z" fill="url(#lacqG)" stroke="url(#pinkG)" stroke-width="2.5"/><path d="M-78 90H78L84 122H-84Z" fill="none" stroke="#ff5fb0" stroke-width="1" stroke-dasharray="4 3" opacity=".45"/><rect x="-90" y="70" width="180" height="10" rx="3" fill="url(#pinkG)"/>${lace(-90,80,15,12)}<use href="#batS" x="-80" y="97" width="26" height="15"/><use href="#batS" x="54" y="97" width="26" height="15"/>${gems([-78,-62,62,78],120)}${drift(68)}`;
const heart=()=>`<g transform="translate(0 104) scale(1.14)"><g class="hplq"><path d="${HRT}" fill="url(#pinkG)" stroke="#fff4fa" stroke-width="1.8"/><path d="${HRT}" transform="scale(.82) translate(0 1)" fill="none" stroke="#fff4fa" stroke-width="1" stroke-dasharray="2 2.5" opacity=".7"/><path d="M-20 -18Q-26 -18-28 -10" stroke="#fff" stroke-width="2" fill="none" opacity=".6" stroke-linecap="round"/></g></g>${num(109,24)}`;
const mk=(front,under='')=>()=>`${under}${body()}${front}${heart()}`;
/* cuernos rosas */
const pinkHorn=P=>{const h=horn(P,32,3,12);return`<path d="${h.outline}" fill="url(#hornPk)" stroke="#1a0612" stroke-width="2"/><path d="${h.ridges}" stroke="#2a0a20" stroke-width="2.4" fill="none" opacity=".65"/><path d="${h.center}" stroke="#ffd6ec" stroke-width="1.3" fill="none" opacity=".45"/>`;};
/* ramas de pino */
function pine(x0,y0,ang,L,d){const a=ang*Math.PI/180,ca=Math.cos(a),sa=Math.sin(a);let n='',sn='',k=0;
 for(let t=4;t<L;t+=3.2,k++){const px=x0+ca*t,py=y0+sa*t,w=(1-t/L)*15+5;[1,-1].forEach(sd=>{const b=a+sd*1.05+(rnd()-.5)*.25;n+=`M${f1(px)} ${f1(py)}l${f1(Math.cos(b)*w)} ${f1(Math.sin(b)*w)}`;});}
 for(let t=10;t<L-4;t+=11+rnd()*6){const px=x0+ca*t,py=y0+sa*t;sn+=`<ellipse cx="${f1(px)}" cy="${f1(py-3)}" rx="${f1(4+rnd()*3)}" ry="${f1(1.8+rnd()*1.2)}" fill="#fff" stroke="#cfe9ff" stroke-width=".6" transform="rotate(${f1(ang>-90?ang:ang+180)} ${f1(px)} ${f1(py-3)})"/>`;}
 return`<g class="br" style="animation-delay:${d}s"><path d="${n}" stroke="#1d3b30" stroke-width="2.6" stroke-linecap="round"/><path d="${n}" stroke="#3f7a5e" stroke-width="1.1" stroke-linecap="round" opacity=".8"/><path d="M${x0} ${y0}l${f1(ca*L)} ${f1(sa*L)}" stroke="#3a2418" stroke-width="2.2"/>${sn}</g>`;}
const bauble=(x,y,r,d)=>`<g class="bb2" style="animation-delay:${d}s"><path d="M${x} ${y-r-5}v5" stroke="#c9c4cc" stroke-width="1"/><circle cx="${x}" cy="${y}" r="${r}" fill="url(#gemG)" stroke="#5a0830" stroke-width=".8"/><circle cx="${x-r*.35}" cy="${y-r*.35}" r="${r*.28}" fill="#fff" opacity=".7"/></g>`;
const pineSide=sd=>{const m=v=>v*sd;return`${pine(m(96),112,sd>0?-28:-152,78,0)}${pine(m(100),118,sd>0?-2:-178,72,-.6)}${pine(m(92),106,sd>0?-60:-120,62,-1.2)}${bauble(m(150),92,7,0)}${bauble(m(128),70,5.5,-.8)}${bauble(m(160),122,6,-1.5)}<g transform="translate(${m(118)} 104) rotate(${m(-20)})"><ellipse rx="7" ry="11" fill="#6a4026" stroke="#2e1a10" stroke-width="1"/><path d="M-6 -6h12M-7 0h14M-6 6h12" stroke="#2e1a10" stroke-width="1.2"/><ellipse cy="-8" rx="6" ry="3" fill="#fff"/></g>`;};
/* bastones de caramelo */
const cane=(x,y,h,rot,flip,d)=>{const p=`M0 0V${-h}a12 12 0 0 ${flip?0:1} ${flip?-24:24} 0v8`;return`<g transform="translate(${x} ${y}) rotate(${rot})"><g class="br" style="animation-delay:${d}s"><path d="${p}" stroke="#3a0620" stroke-width="12.5" fill="none" stroke-linecap="round"/><path d="${p}" stroke="url(#caneSt)" stroke-width="9" fill="none" stroke-linecap="round"/><path d="${p}" stroke="#5a0830" stroke-width="3.2" fill="none" opacity=".32" transform="translate(2.6 0)"/><path d="${p}" stroke="#fff" stroke-width="2.2" fill="none" opacity=".75" stroke-linecap="round" transform="translate(-2.3 0)"/><path d="${p}" stroke="#fff" stroke-width=".9" fill="none" opacity=".9" stroke-linecap="round" stroke-dasharray="3 9" transform="translate(-2.3 0)"/><ellipse cx="${flip?-12:12}" cy="${-h-12}" rx="9" ry="3.5" fill="#fff" stroke="#cfe3f7" stroke-width=".6"/></g></g>`;};
const bowAt=(x,y,s=1)=>`<g transform="translate(${x} ${y}) scale(${s})"><g class="bow"><path d="M0 0C-18 -14-32 -8-28 2C-24 12-8 8 0 4ZM0 0C18 -14 32 -8 28 2C24 12 8 8 0 4Z" fill="url(#pinkG)" stroke="#8a0c4a" stroke-width="1.5"/><path d="M-3 4L-12 20L-6 18L-3 24L1 6ZM3 4L12 20L6 18L3 24L-1 6Z" fill="#e6157e" stroke="#8a0c4a" stroke-width="1"/><circle r="4.5" fill="#ff8ac6" stroke="#8a0c4a"/></g></g>`;
/* velas */
const candle=(x,yb,h,w,d)=>`<g transform="translate(${x} ${yb})"><path d="M${-w/2-4} 0h${w+8}l-3 -7h${-w-2}Z" fill="url(#gun)" stroke="#111" stroke-width="1"/><rect x="${-w/2}" y="${-h-7}" width="${w}" height="${h}" rx="3" fill="url(#pinkG)" stroke="#5a0830" stroke-width="1.2"/><rect x="${-w/2+2}" y="${-h-5}" width="${w*.22}" height="${h-6}" rx="2" fill="#fff" opacity=".3"/><path d="M${-w/2} ${-h-5}q3 10 0 16q3 4 5 0q-1 -8 3 -14q2 10 4 6q1-5 3-8" fill="#ffc2e2" stroke="#e6157e" stroke-width=".8"/><ellipse cx="0" cy="${-h-7}" rx="${w/2}" ry="3" fill="#ffd6ec"/><path d="M0 ${-h-7}v-5" stroke="#1a0a10" stroke-width="1.4"/><g transform="translate(0 ${-h-12})"><circle r="16" fill="url(#flameGlow)" class="fglow" style="animation-delay:${d}s"/><g class="flame" style="animation-delay:${d}s"><path d="M0 0C-6 -4-5 -12 0 -22C5 -12 6 -4 0 0Z" fill="#ffb3d9"/><path d="M0 -1C-3 -4-2.5 -9 0 -14C2.5 -9 3 -4 0 -1Z" fill="#fff"/></g></g></g>`;
/* cascabeles con cinta */
const ribbonBell=(sd,d)=>{const m=v=>v*sd;return`<g class="rb" style="animation-delay:${d}s"><path d="M${m(98)} 74C${m(118)} 90 ${m(112)} 112 ${m(128)} 130" stroke="#8a0c4a" stroke-width="7" fill="none" stroke-linecap="round"/><path d="M${m(98)} 74C${m(118)} 90 ${m(112)} 112 ${m(128)} 130" stroke="url(#pinkG)" stroke-width="5" fill="none" stroke-linecap="round"/><use href="#bellS" x="${m(128)-13}" y="126" width="26" height="28"/><path d="M${m(124)} 120q4 -4 8 0" stroke="#fff" stroke-width="3" stroke-linecap="round"/></g>`;};
const holly=(x,y,r)=>`<g transform="translate(${x} ${y}) rotate(${r})"><path d="M0 0c-6-3-14-2-18 2c4 0 5 3 3 5c4-1 6 1 6 4c3-3 6-4 9-11z" fill="#1f5a3c" stroke="#0e2a1c" stroke-width=".8"/><path d="M0 0c6-3 14-2 18 2c-4 0-5 3-3 5c-4-1-6 1-6 4c-3-3-6-4-9-11z" fill="#2a7a52" stroke="#0e2a1c" stroke-width=".8"/><circle cx="-2" cy="2" r="3" fill="#e6157e"/><circle cx="3" cy="3" r="3" fill="#ff3d7a"/><circle cx="0" cy="-2" r="3" fill="#c80f5e"/></g>`;

const chains=()=>`${swag(-98,84,-20,104,96,128,.74,0)}${swag(98,84,20,104,-96,128,.74,2)}${pin(-98,88)}${pin(98,88)}${pin(-96,132,.85)}${pin(96,132,.85)}`;
// Nieve pulida: la versión original se sigue calculando (y se descarta) para que todo lo demás
// salga en la misma posición; esta usa su propio azar fijo.
const drift=(y=70)=>{driftOrig(y);
 let sd=91;const r=()=>{sd=(sd*16807)%2147483647;return(sd-1)/2147483646;};
 const cr=(pts)=>{let d=`M${f1(pts[0][0])} ${f1(pts[0][1])}`;for(let i=0;i<pts.length-1;i++){const p0=pts[Math.max(0,i-1)],p1=pts[i],p2=pts[i+1],p3=pts[Math.min(pts.length-1,i+2)];
  d+=`C${f1(p1[0]+(p2[0]-p0[0])/6)} ${f1(p1[1]+(p2[1]-p0[1])/6)} ${f1(p2[0]-(p3[0]-p1[0])/6)} ${f1(p2[1]-(p3[1]-p1[1])/6)} ${f1(p2[0])} ${f1(p2[1])}`;}return d;};
 // borde de arriba: montículos de distinto tamaño, más altos al centro
 const top=[[-98,y+5]];for(let x=-90;x<=90;x+=9+r()*7){const c=1-Math.pow(x/100,2);top.push([x,y-1-c*7.5-r()*4.5]);}top.push([98,y+5]);
 // borde de abajo: ondas que se meten entre las calaveras
 const bot=[];for(let x=96;x>=-96;x-=11.5){const k=Math.round((x+96)/11.5);bot.push([x,y+6+(k%2?3.5+r()*3:.5+r())]);}
 const shape=cr(top)+'L'+cr(bot).slice(1)+'Z';
 const under=cr(bot.map(([x,yy])=>[x,yy+1.4]));
 const hi=cr(top.slice(1,-1).map(([x,yy])=>[x,yy+2.2]));
 let drips='';[-81,-58,-35,-12,14,37,61,83].forEach((x,i)=>{const L=3+r()*(i%2?9:5);drips+=`<path d="M${f1(x-2.6)} ${y+7}Q${f1(x-1)} ${f1(y+7+L)} ${x} ${f1(y+8+L)}Q${f1(x+1)} ${f1(y+7+L)} ${f1(x+2.6)} ${y+7}Z" fill="url(#iceDrip)" stroke="#cfe3f7" stroke-width=".5"/>`;});
 let lumps='';for(let i=0;i<7;i++){const x=-70+i*23+(r()-.5)*8,yy=y-2-r()*4;lumps+=`<ellipse cx="${f1(x)}" cy="${f1(yy)}" rx="${f1(5+r()*5)}" ry="${f1(2+r()*1.6)}" fill="#fff" opacity=".85"/>`;}
 return`<defs><linearGradient id="driftG" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffffff"/><stop offset=".55" stop-color="#f3f8ff"/><stop offset="1" stop-color="#c9def3"/></linearGradient>`
  +`<linearGradient id="iceDrip" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffffff"/><stop offset="1" stop-color="#d8ecff" stop-opacity=".85"/></linearGradient></defs>`
  +`<path d="${under}" fill="none" stroke="#2a0a1c" stroke-width="3" opacity=".22" stroke-linecap="round"/>`
  +`<path d="${shape}" fill="url(#driftG)" stroke="#b9d6f0" stroke-width="1.1" stroke-linejoin="round"/>${lumps}`
  +`<path d="${hi}" fill="none" stroke="#fff" stroke-width="1.6" opacity=".9" stroke-linecap="round"/>${drips}`
  +Array.from({length:9},()=>`<circle class="tw" cx="${f1(-84+r()*168)}" cy="${f1(y-4+r()*7)}" r="1.1" fill="#cfe9ff" style="animation-delay:${f1(r()*2.8)}s"/>`).join('');};
const curtain=()=>Array.from({length:13},(_,k)=>{const x=-96+k*16,l=k%2?16+((k*7)%5)*3:26+((k*5)%4)*4;return hang(x,146,l,k,.62,k%2?0:.72);}).join('');
const sideCh=(y0=86,dip=124,inner=32)=>`${swag(-98,y0,-66,dip,-inner,y0+4,.7,0)}${swag(inner,y0+4,66,dip,98,y0,.7,2)}${pin(-98,y0+4)}${pin(-inner,y0+8,.8)}${pin(inner,y0+8,.8)}${pin(98,y0+4)}`;
const canes=()=>`<defs><pattern id="caneSt" width="11" height="11" patternUnits="userSpaceOnUse" patternTransform="rotate(38)"><rect width="11" height="11" fill="#fff4fa"/><rect width="4.6" height="11" fill="#e6157e"/><rect x="4.6" width="1" height="11" fill="#a50c58" opacity=".5"/><rect x="6.8" width="1.3" height="11" fill="#ff9ccc"/></pattern></defs>${cane(-112,140,92,-14,1,0)}${cane(-128,140,70,8,0,-.7)}${cane(112,140,92,14,0,-.3)}${cane(128,140,70,-8,1,-1)}${bowAt(-118,82,.8)}${bowAt(118,82,.8)}`;
const plinth=(top='url(#lacqG)')=>`<path d="M-108 130H108Q114 130 114 136V142Q114 148 108 148H-108Q-114 148-114 142V136Q-114 130-108 130Z" fill="${top}" stroke="url(#pinkG)" stroke-width="2"/><path d="M-110 137H110" stroke="#ff5fb0" stroke-width="1.2" stroke-dasharray="3 3" opacity=".6"/>`;
const eyes=(x,y,s=1,d=0)=>`<g class="eyesH" style="animation-delay:${d}s"><ellipse cx="${x-5*s}" cy="${y}" rx="${2.6*s}" ry="${1.6*s}" fill="#ff2a6a" transform="rotate(12 ${x-5*s} ${y})"/><ellipse cx="${x+5*s}" cy="${y}" rx="${2.6*s}" ry="${1.6*s}" fill="#ff2a6a" transform="rotate(-12 ${x+5*s} ${y})"/></g>`;
const fangs=(x0,x1,y,n,h,dir=1)=>{const w=(x1-x0)/n;let d='';for(let k=0;k<n;k++){const a=x0+k*w,hh=h*(k%2?.7:1);d+=`M${f1(a)} ${y}L${f1(a+w/2)} ${f1(y+hh*dir)}L${f1(a+w)} ${y}Z`;}return`<path d="${d}" fill="#fff8f0" stroke="#3a2a2a" stroke-width=".7"/>`;};
const cracks=(seed)=>`<path d="M-70 92l8 10-4 8 9 9M54 84l-6 12 7 6-3 10M-20 128l6-8 10 3 4-7" stroke="#141016" stroke-width="1.4" fill="none" opacity=".8"/>`;
const bones=(x,y,r)=>`<g transform="translate(${x} ${y}) rotate(${r})"><rect x="-12" y="-2" width="24" height="4" rx="2" fill="#efe6d6" stroke="#5a4a3a" stroke-width=".6"/><circle cx="-12" cy="-2" r="2.6" fill="#efe6d6"/><circle cx="-12" cy="2" r="2.6" fill="#efe6d6"/><circle cx="12" cy="-2" r="2.6" fill="#efe6d6"/><circle cx="12" cy="2" r="2.6" fill="#efe6d6"/></g>`;
const boneSkull=(x,y,s,d)=>`<g transform="translate(${f1(x)} ${f1(y)}) scale(${s})"><path d="M-10 -2a10 10.5 0 1 1 20 0v4.4l-2.5 2.2V11h-15V4.6L-10 2.4z" fill="url(#boneG)" stroke="#3a2e26" stroke-width="1"/><g class="eg2" style="animation-delay:${d}s"><ellipse cx="-4" cy="0" rx="3.1" ry="3.4" fill="#1a0a10"/><ellipse cx="4" cy="0" rx="3.1" ry="3.4" fill="#1a0a10"/><circle cx="-4" cy=".4" r="1.2" fill="#ff2a6a"/><circle cx="4" cy=".4" r="1.2" fill="#ff2a6a"/></g><path d="M0 3.8l-1.6 2.6h3.2z" fill="#1a0a10"/><path d="M-4.5 11V8M-1.5 11V8M1.5 11V8M4.5 11V8" stroke="#3a2e26" stroke-width="1"/></g>`;
const V=[
 {name:'Ataúd de regalo',desc:'Un ataúd negro envuelto como regalo con cinta rosa, clavos de plata y nieve encima. El corazón es la etiqueta del regalo. Por la rendija de la tapa se asoman ojos rojos.',
  base:()=>`${curtain()}${plinth()}<path d="M-70 70H70L102 96L84 132H-84L-102 96Z" fill="url(#lacqG)" stroke="url(#pinkG)" stroke-width="2.5" stroke-linejoin="round"/><path d="M-66 76H66L94 97L79 126H-79L-94 97Z" fill="none" stroke="#3a1a32" stroke-width="2"/><path d="M-100 95H100" stroke="#0a0508" stroke-width="3"/>${eyes(-44,92,1,0)}${eyes(48,92,1,-1.3)}<rect x="-8" y="70" width="16" height="62" fill="url(#pinkG)"/><path d="M-102 104H102" stroke="url(#pinkG)" stroke-width="12"/>${[[-68,74],[68,74],[-98,96],[98,96],[-82,128],[82,128]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="2.4" fill="url(#gun)" stroke="#111" stroke-width=".5"/>`).join('')}${drift(66)}${chains()}${heart()}`},
 {name:'Lápida nevada',desc:'Una lápida de piedra agrietada con hiedra de bayas rosas, huesos cruzados y carámbanos colgando. El contador va grabado en la piedra. Los ojos de las calaveras se encienden.',
  base:()=>`${curtain()}${plinth('#2a272e')}<path d="M-96 72H96V132H-96Z" fill="url(#stoneG)" stroke="#121014" stroke-width="2.5"/><path d="M-96 72H96V80H-96Z" fill="#8a8494" opacity=".5"/>${cracks()}<path d="M-96 80c10 6 6 16 16 20s4 14 12 18M96 80c-10 8-4 16-14 22s-2 12-10 16" stroke="#1f4a34" stroke-width="2.4" fill="none"/>${[[-88,90],[-80,104],[-72,118],[90,92],[80,108],[72,120]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="2.4" fill="#ff3d7a"/>`).join('')}${bones(-60,124,-20)}${bones(60,124,20)}<rect x="-38" y="88" width="76" height="36" rx="6" fill="#1a171d" opacity=".55"/><text x="0" y="86" text-anchor="middle" class="pir" font-size="11" fill="#c9c4cc" opacity=".8">R.I.P.</text>${numW(108,24,'#ffd6ec','#c9c4cc')}${drift(68)}${sideCh(84,122,40)}`},
 {name:'Chimenea maldita',desc:'Una chimenea de ladrillo oscuro con repisa nevada. Dentro arde un fuego rosa y en la oscuridad brillan unos ojos. Las cadenas cuelgan de la repisa y el contador va en una placa.',
  base:()=>{let br='';for(let r=0;r<6;r++)for(let c=-6;c<6;c++){const x=c*17+(r%2?8:0),y=86+r*8;br+=`<rect x="${x}" y="${y}" width="16" height="7" rx="1" fill="${(r*3+c*7)%5?'#4a1626':'#5a1c30'}"/>`;}
   return`${curtain()}${plinth()}<clipPath id="chC"><path d="M-94 84H94V132H-94Z"/></clipPath><rect x="-94" y="84" width="188" height="48" fill="#1a0a10"/><g clip-path="url(#chC)">${br}</g><path d="M-46 132V114A46 20 0 0 1 46 114V132Z" fill="#070304" stroke="#2a0a14" stroke-width="3"/><g class="fire"><path d="M-30 132C-30 122-20 122-17 114C-11 122-4 118 0 110C6 120 12 122 16 114C20 124 30 124 30 132Z" fill="url(#fireG)"/><path d="M-16 132C-16 126-8 124-6 120C-2 124 2 122 4 118C8 124 14 126 14 132Z" fill="#ffd6ec" opacity=".85"/></g>${eyes(-62,112,1,0)}${eyes(64,116,.9,-1.6)}<rect x="-104" y="72" width="208" height="14" rx="3" fill="url(#woodG)" stroke="#1a0c06" stroke-width="2"/>${drift(68)}${sideCh(84,118,40)}<rect x="-30" y="140" width="60" height="0" />${''}<path d="M-36 88H36V106L0 112L-36 106Z" fill="#0a0709" stroke="url(#gun)" stroke-width="2.5"/>${numLine(104,'#ffd6ec')}`;}},
 {name:'Regalo con colmillos',desc:'Una caja de regalo que muerde: la tapa se levanta y enseña colmillos, ojos rojos brillan dentro y saca una lengua larga con el contador, como la lengua de la muñeca.',
  base:()=>`${curtain()}${plinth()}<g id="_"></g><rect x="-90" y="92" width="180" height="40" fill="url(#pinkG)" stroke="#5a0830" stroke-width="2"/>${Array.from({length:9},(_,k)=>`<path d="M${-90+k*22} 92l14 40h8l-14-40z" fill="#0d0a0e" opacity=".85"/>`).join('')}<rect x="-90" y="92" width="180" height="40" fill="none" stroke="#5a0830" stroke-width="2"/><rect x="-10" y="92" width="20" height="40" fill="#0d0a0e"/><path d="M-90 92H90L84 100H-84Z" fill="#0a0306"/>${eyes(-34,97,1.2,0)}${eyes(34,97,1.2,-.9)}<g class="lid"><rect x="-98" y="70" width="196" height="18" rx="3" fill="url(#pinkG)" stroke="#5a0830" stroke-width="2"/>${Array.from({length:10},(_,k)=>`<path d="M${-98+k*20} 70l12 18h8l-12-18z" fill="#0d0a0e" opacity=".85"/>`).join('')}<rect x="-12" y="70" width="24" height="18" fill="#0d0a0e"/>${fangs(-84,84,88,14,9)}${drift(66)}</g>${fangs(-84,84,100,14,-7)}${sideCh(96,128,30)}<g class="tongue"><path d="M-18 100C-20 122-14 142 0 150C14 142 20 122 18 100Z" fill="#ff5fb0" stroke="#8a0c4a" stroke-width="2"/><path d="M0 104V140" stroke="#c80f5e" stroke-width="2"/>${numW(128,20,'#fff','#ffd6ec')}</g>`},
 {name:'Casa de jengibre embrujada',desc:'La planta baja de una casita de jengibre encantada: glaseado chorreando, ventanas torcidas con sombras, una puerta con colmillos y botones de caramelo. El contador va sobre la puerta.',
  base:()=>`${curtain()}${plinth()}<path d="M-96 74H96V132H-96Z" fill="url(#gingG)" stroke="#3a1d0c" stroke-width="2.5"/>${Array.from({length:22},()=>`<circle cx="${f1(-90+rnd()*180)}" cy="${f1(80+rnd()*48)}" r=".9" fill="#3a1d0c" opacity=".5"/>`).join('')}${[-66,66].map((x,i)=>`<g transform="rotate(${i?6:-5} ${x} 100)"><rect x="${x-14}" y="88" width="28" height="24" fill="#ff5fb0" class="win" style="animation-delay:${-i*.8}s"/><path d="M${x} 88V112M${x-14} 100H${x+14}" stroke="#fff4fa" stroke-width="3"/><rect x="${x-14}" y="88" width="28" height="24" fill="none" stroke="#fff4fa" stroke-width="3"/><path d="M${x-6} 112v-8a5 5 0 0 1 10 0v8" fill="#1a0a10" opacity=".8"/>${eyes(x-1,103,.6,i)}</g>`).join('')}<path d="M-20 132V104A20 20 0 0 1 20 104V132Z" fill="#1a0a10" stroke="#fff4fa" stroke-width="3"/>${fangs(-16,16,90,6,6)}${eyes(0,110,1,0)}<path d="M-96 74H96V80${Array.from({length:12},(_,k)=>`Q${f1(96-k*16-8)} ${f1(80+(4+(k*5)%7))} ${f1(96-(k+1)*16)} 80`).join('')}Z" fill="#fff4fa" stroke="#e8b4cf" stroke-width=".8"/>${[-84,-42,42,84].map((x,i)=>`<circle cx="${x}" cy="124" r="4" fill="${i%2?'#e6157e':'#ff8ac6'}" stroke="#fff" stroke-width="1.2"/>`).join('')}${drift(68)}${chains()}<rect x="-28" y="88" width="56" height="0"/><g><rect x="-24" y="80" width="48" height="0"/></g>${numW(102,18,'#fff','#ffd6ec')}`},
 {name:'Osario nevado',desc:'Una montaña de calaveras de hueso con nieve encima. Sus ojos rosas se encienden uno a uno, y con cada sub parpadean todas juntas. El contador va en un corazón con huesos cruzados.',
  base:()=>{let sk='';[[126,9,22,1.15],[100,8,24,1.25]].forEach(([y,n,dx,s],r)=>{for(let k=0;k<n;k++){const x=-(n-1)*dx/2+k*dx+(rnd()-.5)*3;sk+=boneSkull(x,y-10,s,f1(-(r*7+k)*.37));}});
   return`${curtain()}${plinth()}${sk}${drift(70)}${sideCh(84,122,34)}${bones(0,104,30)}${bones(0,104,-30)}${heart()}`;}},
];
V.splice(0,5);

const GLASS={
 rosa:{glass:['#3c1032','#0d0a0e'],aur:['#ff5fb0','#ffc2e2'],snow:['#fff4fa','#ffc2e2'],rim:'#ff8ac6'},
 aurora:{glass:['#1a3456','#060a14'],aur:['#2fd38a','#7ee8ff'],snow:['#ffffff','#a9cdea'],rim:'#7ee8ff'},
 rojo:{glass:['#3a0c16','#0a0306'],aur:['#ff2a44','#ffb36b'],snow:['#ffffff','#d9c8cc'],rim:'#ff6070'}
};
S.glass=GLASS[q.get('cristal')]?q.get('cristal'):'rosa';
function globeSVG(v,i){
 const gs=(n,r0,r1,o)=>Array.from({length:n},()=>`<circle class="gs" cx="${f1(-85+rnd()*170)}" cy="-100" r="${f1(r0+rnd()*(r1-r0))}" fill="#fff" opacity="${o}" style="--d:${f1(3+rnd()*4)}s;--dl:${f1(-rnd()*6)}s;--dx:${f1((rnd()-.5)*40)}px"/>`).join('');
 const P=GLASS[S.glass];
 return`<svg viewBox="-160 -134 320 330"><defs>
  <radialGradient id="glass${i}" cx=".5" cy=".38" r=".66"><stop data-g="glass0" offset="0" stop-color="${P.glass[0]}"/><stop data-g="glass1" offset="1" stop-color="${P.glass[1]}"/></radialGradient>
  <linearGradient id="aur${i}" x1="0" y1="0" x2="0" y2="1"><stop data-g="aur0" offset="0" stop-color="${P.aur[0]}" stop-opacity="0"/><stop data-g="aur0" offset=".45" stop-color="${P.aur[0]}" stop-opacity=".9"/><stop data-g="aur1" offset=".75" stop-color="${P.aur[1]}" stop-opacity=".5"/><stop data-g="aur1" offset="1" stop-color="${P.aur[1]}" stop-opacity="0"/></linearGradient>
  <linearGradient id="snow${i}" x1="0" y1="0" x2="0" y2="1"><stop data-g="snow0" offset="0" stop-color="${P.snow[0]}"/><stop data-g="snow1" offset="1" stop-color="${P.snow[1]}"/></linearGradient>
  <radialGradient id="vig${i}" cx=".5" cy=".45" r=".56"><stop offset=".72" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".6"/></radialGradient>
  <clipPath id="gc${i}"><circle cy="-14" r="92"/></clipPath></defs>
 ${sparks()}
 <g transform="translate(0 72) scale(.9) translate(0 -72)">${(v.pre||canes)()}</g>
 <ellipse cy="72" rx="96" ry="12" fill="#000" opacity=".35"/>
 <g transform="translate(0 78) scale(1.1) translate(0 -78)"><g class="gl">
  <circle class="gc" cy="-14" r="92" fill="url(#glass${i})"/>
  <g clip-path="url(#gc${i})">
   ${stars(22,184,90,-92,-106)}
   <path class="aur" d="M-120 -46C-60 -96-10 -26 40 -66S110 -96 140 -56L140 -26C100 -66 60 -16 20 -36S-70 -66-120 -16Z" fill="url(#aur${i})" filter="url(#blur6)"/>
   <path class="aur b" d="M-120 -16C-70 -56-20 -6 30 -36S100 -66 140 -26L140 4C90 -36 40 14 0 -6S-80 -26-120 14Z" fill="url(#aur${i})" filter="url(#blur6)" opacity=".6"/>
   <g>${gs(14,.72,1.56,.45)}</g>
   <g class="fig"><use class="kr" style="display:none" href="#kr" x="-38" y="-68" width="76" height="114"/><g class="ug"><image class="uimg" x="-93.78" y="-110.7" width="208.96" height="186.27" preserveAspectRatio="xMidYMax meet" href="${DOLL}"/></g></g>
   <g transform="translate(0 8)"><g class="mound"><path d="M-100 44Q-50 30 0 38Q50 30 100 44V240H-100Z" fill="url(#snow${i})"/>${Array.from({length:10},()=>`<circle class="tw" cx="${f1(-80+rnd()*160)}" cy="${f1(44+rnd()*14)}" r="1.2" fill="#fff" style="animation-delay:${f1(rnd()*2.8)}s"/>`).join('')}</g></g>
   <g>${gs(20,1.2,3.1,.9)}</g>
   <g class="gsb"></g>
   <rect class="sheen" x="-30" y="-130" width="26" height="240" fill="#fff" opacity=".16" transform="rotate(24 0 -14)"/>
  </g>
  <circle cy="-14" r="92" fill="url(#vig${i})"/>
  <path d="M-66 -72A82 82 0 0 1 -14 -100" stroke="#fff" stroke-width="7" fill="none" opacity=".32" stroke-linecap="round"/>
  <path d="M-76 -40A82 82 0 0 1 -72 -56" stroke="#fff" stroke-width="4" fill="none" opacity=".4" stroke-linecap="round"/>
  <path d="M62 30A82 82 0 0 1 30 60" stroke="#fff" stroke-width="3" fill="none" opacity=".18" stroke-linecap="round"/>
  <ellipse cx="-44" cy="-66" rx="9" ry="4" fill="#fff" opacity=".55" transform="rotate(-40 -44 -66)"/>
  <circle cy="-14" r="88" fill="none" stroke="#fff" stroke-width="1" opacity=".18"/>
  <circle class="rim" data-g="rim" cy="-14" r="92" fill="none" stroke="${P.rim}" stroke-width="2.5"/>
 </g></g>
 <g transform="translate(0 72) scale(.9) translate(0 -72)">${v.base()}</g>
</svg>`;}
function setGlass(name){S.glass=name;const P=GLASS[name];document.querySelectorAll('[data-g]').forEach(e=>{const k=e.dataset.g;if(k==='rim'){e.setAttribute('stroke',P.rim);return;}const arr=P[k.slice(0,-1)];e.setAttribute('stop-color',arr[+k.slice(-1)]);});}

/* ---------- motor de partículas ---------- */
const TAU=Math.PI*2,easeOut=k=>1-(1-k)**3,easeBack=k=>1+2.70158*(k-1)**3+1.70158*(k-1)**2;
function mkFlake(kind,sz=96,tint='#ff8ac6'){const c=document.createElement('canvas');c.width=c.height=sz;const x=c.getContext('2d');x.translate(sz/2,sz/2);x.strokeStyle='#fff';x.lineCap='round';x.lineJoin='round';x.shadowColor=tint;x.shadowBlur=sz*.08;const R=sz*.4;x.lineWidth=sz*(kind===3?.075:.045);
 for(let i=0;i<6;i++){x.save();x.rotate(i*TAU/6);x.beginPath();x.moveTo(0,0);x.lineTo(0,-R);
  if(kind===0)[.45,.72].forEach(t=>{const b=R*(.32-t*.16);x.moveTo(0,-R*t);x.lineTo(-b,-R*t-b);x.moveTo(0,-R*t);x.lineTo(b,-R*t-b);});
  if(kind===1)[.3,.5,.7,.86].forEach((t,j)=>{const b=R*.26*(1-j*.2);x.moveTo(0,-R*t);x.lineTo(-b,-R*t-b*.7);x.moveTo(0,-R*t);x.lineTo(b,-R*t-b*.7);});
  if(kind===2){x.moveTo(-R*.2,-R*.55);x.lineTo(0,-R*.74);x.lineTo(R*.2,-R*.55);x.moveTo(-R*.12,-R*.3);x.lineTo(R*.12,-R*.3);}
  if(kind===3){x.moveTo(-R*.26,-R*.82);x.lineTo(R*.26,-R*.82);}
  x.stroke();x.restore();}
 if(kind===2){x.beginPath();for(let i=0;i<=6;i++){const a=i*TAU/6;x.lineTo(Math.sin(a)*R*.22,-Math.cos(a)*R*.22);}x.stroke();}
 return c;}
function mkBig(){const c=mkFlake(1,320),x=c.getContext("2d"),s=mkFlake(2,200);x.setTransform(1,0,0,1,0,0);x.shadowBlur=0;x.save();x.translate(160,160);x.rotate(TAU/12);x.globalAlpha=.9;x.drawImage(s,-100,-100,200,200);x.restore();return c;}
function mkGlint(sz,col){const c=document.createElement('canvas');c.width=c.height=sz;const x=c.getContext('2d'),h=sz/2;const g=x.createRadialGradient(h,h,0,h,h,h);g.addColorStop(0,'#fff');g.addColorStop(.18,col);g.addColorStop(1,'rgba(0,0,0,0)');x.fillStyle=g;x.beginPath();x.moveTo(h,0);x.quadraticCurveTo(h,h,sz,h);x.quadraticCurveTo(h,h,h,sz);x.quadraticCurveTo(h,h,0,h);x.quadraticCurveTo(h,h,h,0);x.fill();x.beginPath();x.arc(h,h,sz*.12,0,TAU);x.fill();return c;}
function mkDot(sz){const c=document.createElement('canvas');c.width=c.height=sz;const x=c.getContext('2d'),h=sz/2,g=x.createRadialGradient(h,h,0,h,h,h);g.addColorStop(0,'rgba(255,255,255,1)');g.addColorStop(.4,'rgba(255,230,245,.8)');g.addColorStop(1,'rgba(255,200,230,0)');x.fillStyle=g;x.fillRect(0,0,sz,sz);return c;}
function mkHeart(sz,c1,c2){const c=document.createElement('canvas');c.width=c.height=sz;const x=c.getContext('2d');x.translate(sz/2,sz/2+sz*.04);x.scale(sz/90,sz/90);const g=x.createLinearGradient(0,-22,0,30);g.addColorStop(0,c1);g.addColorStop(1,c2);x.fillStyle=g;x.shadowColor='#ff5fb0';x.shadowBlur=10;x.fill(new Path2D(HRT));x.strokeStyle='#fff4fa';x.lineWidth=2.5;x.stroke(new Path2D(HRT));x.fillStyle='rgba(255,255,255,.6)';x.beginPath();x.ellipse(-16,-10,6,3.5,-.6,0,TAU);x.fill();return c;}
function mkBat(sz){const c=document.createElement('canvas');c.width=sz;c.height=sz*.55;const x=c.getContext('2d');x.translate(sz/2,sz*.3);x.scale(sz/40,sz/40);x.fillStyle='#0d0a0e';x.strokeStyle='#ff5fb0';x.lineWidth=1;x.shadowColor='#ff5fb0';x.shadowBlur=6;const p=new Path2D(BATP);x.fill(p);x.stroke(p);x.fillStyle='#ff2a3d';x.beginPath();x.arc(-1.4,-1.5,.7,0,TAU);x.arc(1.4,-1.5,.7,0,TAU);x.fill();return c;}
const FL=[0,1,2,3].map(k=>mkFlake(k)),FLB=mkBig(),GL=mkGlint(64,'#ffc2e2'),GLG=mkGlint(64,'#ff5fb0'),DOT=mkDot(32),HT=[mkHeart(96,'#ff8ac6','#e6157e'),mkHeart(96,'#ffd6ec','#ff5fb0'),mkHeart(96,'#ff5fb0','#8a0c4a')];
const SZ=new Map();FL.forEach(f=>SZ.set(f,1.3));HT.forEach(h=>SZ.set(h,1.3));
class Eng{constructor(st){this.st=st;this.c=st.querySelector('.fxc');this.x=this.c.getContext('2d');this.P=[];this.E=[];}
 size(){const r=this.st.getBoundingClientRect(),d=Math.min(1.5,window.devicePixelRatio||1);const w=Math.round(r.width*d),h=Math.round(r.height*d);if(this.c.width!==w||this.c.height!==h){this.c.width=w;this.c.height=h;}this.W=r.width;this.H=r.height;this.d=d;const g=this.st.querySelector('.gc').getBoundingClientRect();this.cx=g.left-r.left+g.width/2;this.cy=g.top-r.top+g.height/2;this.r=g.width/2;}
 add(p){if(this.P.length>=MAXP)return;const q=Object.assign({x:0,y:0,vx:0,vy:0,ax:0,ay:0,drag:1,rot:rnd()*TAU,vr:(rnd()-.5)*.08,s:10,a:1,life:60,age:0,delay:0,spr:FL[0]},p);q.s*=SZ.get(q.spr)||1;this.P.push(q);kick();}
 frame(dr=true){const x=this.x;if(dr){x.setTransform(this.d,0,0,this.d,this.ox*this.d,this.oy*this.d);x.clearRect(-this.ox,-this.oy,this.c.width/this.d,this.c.height/this.d);}
  this.E.forEach(e=>{e.age++;e.tick&&e.tick(this,e.age);dr&&e.draw&&e.draw(this,x,e.age);});this.E=this.E.filter(e=>e.age<e.life);
  const born=[];const old=this.P;this.P=born;
  this.cm='source-over';x.globalCompositeOperation='source-over';for(const p of old){if(p.delay>0){p.delay--;born.push(p);continue;}p.age++;
   if(p.upd)p.upd(p,this);else{p.vx+=p.ax;p.vy+=p.ay;p.vx*=p.drag;p.vy*=p.drag;p.x+=p.vx;p.y+=p.vy;}p.rot+=p.vr;
   const k=p.age/p.life,al=p.a*Math.min(1,p.age/6)*Math.min(1,(p.life-p.age)/18);
   if(!dr){}else if(p.draw){x.setTransform(this.d,0,0,this.d,this.ox*this.d,this.oy*this.d);x.globalAlpha=1;x.globalCompositeOperation='source-over';this.cm='source-over';p.draw(x,p,k,al);}else{const s=p.s*(p.sc?p.sc(k):1);if(s>.5&&al>.01){const c=Math.cos(p.rot)*this.d,n=Math.sin(p.rot)*this.d;x.setTransform(c,n,-n,c,(p.x+this.ox)*this.d,(p.y+this.oy)*this.d);x.globalAlpha=al;const cm=p.comp||'source-over';if(cm!==this.cm){x.globalCompositeOperation=cm;this.cm=cm;}const ar=p.spr.height/p.spr.width;x.drawImage(p.spr,-s/2,-s*ar/2,s,s*ar);}}
   if(p.age>=p.life){p.end&&p.end(p,this);}else born.push(p);}
  x.setTransform(this.d,0,0,this.d,this.ox*this.d,this.oy*this.d);x.globalAlpha=1;x.globalCompositeOperation='source-over';this.dirty=1;}
}
const MAXP=380;

  let ENG = null, stage = null;
  const FIG_BASE = 70;
  // Skins: la 0 es la figura incluida (Jeff navideño); el resto se carga del repo
  const SKIN_FILES = ["01-navideno.webp", "02-devouring-duo.webp", "03-maid-to-chomp.webp", "04-8-bit-bash.webp", "05-powder-pink.webp", "06-sharknos.webp", "07-rosy-ruin.webp", "08-gwenpool.webp", "09-jeff-pool.webp", "10-incognito-dolphin.webp", "11-business-shark.webp", "12-devil-landshark.webp", "13-jeff-olantern.webp", "14-sunshine-land-shark.webp", "15-duck-defender.webp"];
  const SKIN_BASE = "https://bloodsitaxvods.github.io/meta-subs-bloodsitax/skins/";
  const skinUrl = (i) => i === 0 ? DOLL : SKIN_BASE + SKIN_FILES[i];
  let skinIdx = 0, skinSynced = false, skinPre = false;   // los pies de la figura: el tamaño crece desde ahí
  const OX = +(window.__OX ?? 6), OY = +(window.__OY ?? 6);
  let running = false, lastF = 0, acc = 0;
  const STEP = 1000 / 60;
  function kick() { if (!ENG) return; if (!running) { running = true; lastF = performance.now(); acc = STEP; requestAnimationFrame(loop); } }
  function loop(t) {
    acc += Math.min(100, t - lastF); lastF = t;
    let n = 0; while (acc >= STEP && n < 4) { acc -= STEP; n++; }
    if (acc > STEP) acc = 0;
    if (!n) { requestAnimationFrame(loop); return; }
    const E = ENG;
    if (!E.P.length && !E.E.length) {
      if (E.dirty) { E.x.setTransform(1, 0, 0, 1, 0, 0); E.x.clearRect(0, 0, E.c.width, E.c.height); E.dirty = 0; }
      running = false; return;
    }
    for (let i = 1; i < n; i++) E.frame(false);
    E.frame(true);
    requestAnimationFrame(loop);
  }

const ring=(E,delay,mult=1,col='#ffe1f0',glow='#ff5fb0')=>E.add({delay,life:58,draw:(x,p,k)=>{const rr=E.r*(.9+1.5*mult*easeOut(k));x.save();x.globalAlpha=Math.max(0,1-k);x.beginPath();x.ellipse(E.cx,E.cy,rr,rr*.92,0,0,TAU);x.strokeStyle=glow;x.globalAlpha=Math.max(0,1-k)*.35;x.lineWidth=18*(1-k)+3;x.stroke();x.globalAlpha=Math.max(0,1-k);x.strokeStyle=col;x.lineWidth=7*(1-k)+1;x.stroke();x.restore();}});
const burstFl=(E,n,x0,y0,spMax=9,extra=false)=>{for(let i=0;i<n;i++){const a=rnd()*TAU,sp=2+rnd()*spMax,h=extra&&i%4===0;E.add({x:x0,y:y0,vx:Math.cos(a)*sp,vy:Math.sin(a)*sp-1.5,ay:.06,drag:.955,s:h?16+rnd()*12:rnd()<.7?7+rnd()*16:14+rnd()*16,spr:h?HT[i%3]:rnd()<.7?FL[i%4]:(i%2?GLG:GL),comp:!h&&rnd()<.3?'lighter':null,vr:h?(rnd()-.5)*.08:(rnd()-.5)*.25,rot:h?(rnd()-.5)*.5:rnd()*TAU,life:70+rnd()*60});}};

const FXD=[
 {n:'Ventisca rosa',d:'Una ráfaga de copos con brillo rosa sale disparada de la bola y cae girando.',run(E){burstFl(E,55,E.cx,E.cy-E.r*.1,9);}},
 {n:'Copo gigante',d:'Un copo de cristal enorme se forma girando sobre la bola, brilla y estalla en copitos.',run(E){E.add({x:E.cx,y:E.cy,s:E.r*1.9,life:64,rot:0,vr:.04,spr:FLB,comp:'lighter',sc:k=>k<.45?easeBack(k/.45):1+(k-.45)*.2,end:(p,E)=>{for(let i=0;i<45;i++){const a=rnd()*TAU,rr=rnd()*E.r*.8,sp=2+rnd()*7;E.add({x:p.x+Math.cos(a)*rr,y:p.y+Math.sin(a)*rr,vx:Math.cos(a)*sp,vy:Math.sin(a)*sp,ay:.05,drag:.95,s:5+rnd()*12,spr:rnd()<.65?FL[i%4]:GL,comp:'lighter',life:50+rnd()*40});}}});}},
 {n:'Remolino',d:'Los copos giran en espiral alrededor de la bola y se abren como un tornado de nieve.',run(E){for(let i=0;i<44;i++){const a0=i/44*TAU*2,r0=E.r*(.5+rnd()*.3),r1=E.r*(1.25+rnd()*.7),w=.07+rnd()*.04;E.add({life:80+rnd()*40,s:5+rnd()*12,spr:FL[i%4],delay:Math.floor(i/6),upd:(p,E)=>{const k=p.age/p.life,a=a0+w*p.age,rr=r0+(r1-r0)*easeOut(k);p.x=E.cx+Math.cos(a)*rr;p.y=E.cy+Math.sin(a)*rr*.8-k*30;}});}}},
 {n:'Lluvia de cristales',d:'Destellos rosas y blancos titilan alrededor mientras cae una cortina de copos desde arriba.',run(E){for(let i=0;i<26;i++){const a=rnd()*TAU,rr=E.r*(.6+rnd()*1.1);E.add({x:E.cx+Math.cos(a)*rr,y:E.cy+Math.sin(a)*rr*.9,vy:.25,s:16+rnd()*24,spr:rnd()<.6?GL:GLG,comp:'lighter',rot:0,vr:0,delay:Math.floor(rnd()*35),life:40+rnd()*30,sc:k=>Math.sin(k*Math.PI)});}for(let i=0;i<30;i++)E.add({x:rnd()*E.W,y:-20-rnd()*80,vx:(rnd()-.5)*.8,vy:2+rnd()*3,s:6+rnd()*12,spr:FL[i%4],life:130,delay:Math.floor(rnd()*20)});}},
 {n:'Onda helada',d:'Dos ondas de escarcha rosa salen de la bola dejando cristales de hielo a su paso.',run(E){ring(E,0);ring(E,14,.8,'#ffffff','#ff8ac6');for(let i=0;i<32;i++){const a=i/32*TAU,sp=3.5+rnd()*1.5;E.add({x:E.cx+Math.cos(a)*E.r,y:E.cy+Math.sin(a)*E.r*.92,vx:Math.cos(a)*sp,vy:Math.sin(a)*sp*.92,drag:.94,s:8+rnd()*10,spr:FL[i%4],comp:'lighter',life:60+rnd()*25});}}},
 {n:'Estrellas fugaces',d:'Cometas de nieve cruzan el cielo con estela rosa y estallan en copos al llegar a la bola.',run(E){for(let i=0;i<6;i++){const sx=i%2?-20:E.W+20,sy=rnd()*E.H*.35,tx=E.cx+(rnd()-.5)*E.r,ty=E.cy+(rnd()-.5)*E.r*.6,L=30+rnd()*10;E.add({x:sx,y:sy,vx:(tx-sx)/L,vy:(ty-sy)/L,life:L,delay:i*7,trail:[],draw:(x,p)=>{p.trail.push([p.x,p.y]);if(p.trail.length>18)p.trail.shift();x.save();x.globalCompositeOperation='lighter';x.lineCap='round';x.strokeStyle='#ffb3d9';for(let j=1;j<p.trail.length;j++){x.globalAlpha=j/p.trail.length*.85;x.lineWidth=j/p.trail.length*6;x.beginPath();x.moveTo(p.trail[j-1][0],p.trail[j-1][1]);x.lineTo(p.trail[j][0],p.trail[j][1]);x.stroke();}x.globalAlpha=1;x.drawImage(GL,p.x-16,p.y-16,32,32);x.restore();},end:(p,E)=>{for(let j=0;j<16;j++){const a=rnd()*TAU,sp=1+rnd()*4;E.add({x:p.x,y:p.y,vx:Math.cos(a)*sp,vy:Math.sin(a)*sp,ay:.05,drag:.96,s:5+rnd()*9,spr:FL[j%4],life:40+rnd()*30});}}});}}},
 {n:'Corazones de nieve',d:'Corazones rosas brillantes suben flotando y meciéndose desde la bola, mezclados con copos.',run(E){for(let i=0;i<18;i++){const ph=rnd()*6;E.add({x:E.cx+(rnd()-.5)*E.r*1.4,y:E.cy+E.r*(rnd()*.6),vy:-(1.6+rnd()*2.4),s:16+rnd()*22,spr:HT[i%3],rot:(rnd()-.5)*.4,vr:0,delay:Math.floor(rnd()*25),life:90+rnd()*40,ph,upd:p=>{p.x+=Math.sin(p.age*.08+p.ph)*1.1;p.y+=p.vy;p.rot=Math.sin(p.age*.06+p.ph)*.35;},sc:k=>k<.15?easeBack(k/.15):1});}burstFl(E,20,E.cx,E.cy,6);}}
];
function superFx(E){
 E.E.push({age:0,life:210,
  tick(E,t){if(t<150&&t%4===0)for(let i=0;i<3;i++)E.add({x:rnd()*E.W,y:-20,vx:(rnd()-.3)*1.5,vy:2+rnd()*3,s:6+rnd()*12,spr:rnd()<.75?FL[i%4]:DOT,life:150,vr:(rnd()-.5)*.15});
   if(t===6)ring(E,0,1.1);if(t===40)ring(E,0,.9,'#ffffff','#ffc2e2');
   if(t===12)burstFl(E,70,E.cx,E.cy-E.r*.1,9,true);
   if(t===70)for(let i=0;i<14;i++){const ph=rnd()*6;E.add({x:E.cx+(rnd()-.5)*E.r*2.2,y:E.cy+E.r,vy:-(1.6+rnd()*2),s:18+rnd()*18,spr:HT[i%3],vr:0,life:120,ph,delay:Math.floor(rnd()*20),upd:p=>{p.x+=Math.sin(p.age*.07+p.ph)*1;p.y+=p.vy;p.rot=Math.sin(p.age*.05+p.ph)*.3;}});}},
  draw(E,x,t){const env=t<30?t/30:t>140?Math.max(0,(210-t)/70):1;
   x.save();x.globalCompositeOperation='lighter';x.globalAlpha=.55*env;x.translate(E.cx,E.cy);x.rotate(t*.01);const s=E.r*(1.1+1.3*easeOut(Math.min(1,t/60)));x.drawImage(FLB,-s/2,-s/2,s,s);x.restore();}});
 kick();}

/* ---------- sonido ---------- */
let AC=null;
const ac=()=>{if(!AC){try{AC=new (window.AudioContext||window.webkitAudioContext)();}catch(e){}}if(AC&&AC.state==='suspended')AC.resume();return AC;};
function tone(f,t0,dur,g){const a=ac();if(!a)return;const o=a.createOscillator(),v=a.createGain();o.type='sine';o.frequency.value=f;v.gain.setValueAtTime(0,t0);v.gain.linearRampToValueAtTime(g,t0+.005);v.gain.exponentialRampToValueAtTime(.0001,t0+dur);o.connect(v).connect(a.destination);o.start(t0);o.stop(t0+dur+.05);}
function jingle(n=3){if(!S.sound)return;const a=ac();if(!a)return;const t=a.currentTime;for(let k=0;k<n;k++){const t0=t+k*.09+rnd()*.03,b=1+rnd()*.06;[2093,3140,4186,5280].forEach((f,j)=>tone(f*b,t0,.35+.25*(3-j)/3,.05/(j+1)));}}
function chime(){if(!S.sound)return;const a=ac();if(!a)return;const t=a.currentTime;[1047,1319,1568,2093,2637,3136].forEach((f,k)=>tone(f,t+k*.11,1.2,.06));}

  /* ---------- montaje ---------- */
  function mount(el) {
    stage = el;
    el.classList.add("stage");
    if (!document.getElementById("globeDefs")) {
      const d = document.createElement("div");
      d.id = "globeDefs";
      d.style.cssText = "position:absolute;width:0;height:0;overflow:hidden";
      d.innerHTML = DEFS;
      document.body.appendChild(d);
    }
    // Mismo orden que el archivo original: primero la bola, después la nieve de afuera
    const svg = globeSVG(V[0], 0);
    let snow = "";
    for (let k = 0; k < 26; k++) {
      const big = rnd() < .25, sz = (big ? 10 + rnd() * 8 : 2 + rnd() * 4) * 1.2;
      snow += `<i class="sf${big ? " fl" : ""}" style="left:${f1(rnd() * 100)}%;--s:${f1(sz)}px;--o:${f1(.45 + rnd() * .5)};--d:${f1(6 + rnd() * 8)}s;--dl:${f1(-rnd() * 14)}s;--dx:${f1((rnd() - .5) * 80)}px">${big ? '<svg viewBox="-12 -12 24 24" width="100%" height="100%"><use href="#flake"/></svg>' : ""}</i>`;
    }
    el.innerHTML = `<div class="snow">${snow}</div><div class="w">${svg}<div class="cheer">¡Meta cumplida!</div></div><canvas class="fxc"></canvas>`;
    // Rendimiento: los destellos que parpadean alrededor de la bola obligaban a redibujar
    // todo el SVG en cada cuadro. Se pasan a una capa HTML detrás de la bola (misma forma,
    // posición y tiempos), que la tarjeta de video anima sin redibujar nada.
    const w = el.querySelector(".w"), sv = w.querySelector("svg");
    const vb = sv.viewBox.baseVal, layer = document.createElement("div");
    layer.className = "spkL";
    sv.querySelectorAll("use.spk").forEach((u) => {
      const x = +u.getAttribute("x"), y = +u.getAttribute("y"), ww = +u.getAttribute("width"), hh = +u.getAttribute("height");
      const i = document.createElement("i");
      i.className = "spkH";
      // en el original crecen y giran desde el centro de la bola: el x/y del <use> se aplica después de la animación
      i.style.cssText = `left:${((x - vb.x) / vb.width * 100).toFixed(4)}%;top:${((y - vb.y) / vb.height * 100).toFixed(4)}%;width:${(ww / vb.width * 100).toFixed(4)}%;height:${(hh / vb.height * 100).toFixed(4)}%;transform-origin:${((OX - x) / ww * 100).toFixed(3)}% ${((OY - y) / hh * 100).toFixed(3)}%;animation-delay:${u.style.animationDelay}`;
      i.innerHTML = '<svg viewBox="-10 -10 20 20"><use href="#spark"/></svg>';
      layer.appendChild(i);
      u.remove();
    });
    w.insertBefore(layer, sv);
    ENG = new Eng(el);
    // Tamaño del lienzo en coordenadas propias de la bola: así las partículas tienen el mismo
    // tamaño que en el original aunque la bola esté escalada (OBS o vista previa del panel).
    ENG.size = function () {
      const c = this.c, cr = c.getBoundingClientRect();
      const W = c.offsetWidth || 1, H = c.offsetHeight || 1, k = cr.width / W || 1;
      const d = Math.min(1.5, window.devicePixelRatio || 1);
      const w = Math.round(W * d), h = Math.round(H * d);
      if (c.width !== w || c.height !== h) { c.width = w; c.height = h; }
      const sr = this.st.getBoundingClientRect(), g = this.st.querySelector(".gc").getBoundingClientRect();
      this.d = d;
      this.ox = (sr.left - cr.left) / k; this.oy = (sr.top - cr.top) / k;      // dónde empieza la bola dentro del lienzo
      this.W = this.st.offsetWidth; this.H = this.st.offsetHeight;             // mismas medidas que el escenario original
      this.cx = (g.left - sr.left + g.width / 2) / k; this.cy = (g.top - sr.top + g.height / 2) / k; this.r = g.width / 2 / k;
    };
    setZoom(S.zoom);
  }

  /* ---------- números y nieve que sube ---------- */
  const shown = new Map();
  function roll(el, to) {
    const from = shown.has(el) ? shown.get(el) : to;
    shown.set(el, to);
    if (from === to) { el.textContent = to; return; }
    const t0 = performance.now(), d = 800;
    const f = (t) => { const k = Math.min(1, (t - t0) / d), e = 1 - (1 - k) ** 3; el.textContent = Math.round(from + (to - from) * e); if (k < 1 && shown.get(el) === to) requestAnimationFrame(f); };
    requestAnimationFrame(f);
  }
  function render(c, g) {
    if (!stage) return;
    S.cur = c; S.goal = g;
    const p = g > 0 ? Math.max(0, Math.min(1, c / g)) : 0;
    stage.querySelectorAll(".n").forEach((e) => roll(e, c));
    stage.querySelectorAll(".g").forEach((e) => { e.textContent = g; });
    const m = stage.querySelector(".mound");
    // Nieve que llena la bola de abajo hacia arriba: en 0 % es el suelo; en 100 % llega al 60 % de la
    // altura de la bola (fondo y=78, alto 184 → tope en y=-32.4; la cima del montón está en y=38)
    if (m) m.style.transform = `translateY(${f1(22 - p * 92.4)}px)`;
    stage.querySelector(".w").classList.toggle("done", g > 0 && c >= g);
  }

  /* ---------- efectos ---------- */
  const addEl = (html, parent) => { (parent || stage).insertAdjacentHTML("beforeend", html); return (parent || stage).lastElementChild; };
  const kill = (e, ms) => setTimeout(() => e.remove(), ms);
  const pickFx = () => S.fx === "ciclo" ? ((S.subN - 1) % FXD.length) : S.fx === "azar" ? Math.floor(rnd() * FXD.length) : Math.max(0, Math.min(FXD.length - 1, S.fx - 1));

  // Avisos con el nombre: uno a la vez; si se juntan muchos, se quedan los 3 más recientes
  const toastQ = [];
  let toastBusy = false;
  function nextToast() {
    if (toastBusy || !toastQ.length || !stage) return;
    toastBusy = true;
    const t = toastQ.shift();
    const el = addEl(`<div class="toast"><svg viewBox="-24 -26 48 58"><path d="${HRT}" fill="#ff5fb0"/></svg><span><b>${escG(t.who)}</b> ${escG(t.msg)}</span></div>`);
    kill(el, 2700);
    setTimeout(() => { toastBusy = false; nextToast(); }, toastQ.length ? 1500 : 2700);
  }

  // Una animación: +n, aviso con nombre (si hay), sacudida, chispas y el efecto de copos
  function playOne(n, who, msg) {
    const w = stage.querySelector(".w");
    w.classList.remove("hit"); void w.offsetWidth; w.classList.add("hit");
    setTimeout(() => w.classList.remove("hit"), 1000);
    kill(addEl(`<span class="plus">+${n}</span>`), 1400);
    if (S.toast && who) {
      toastQ.push({ who, msg: msg || (n > 1 ? `regaló ${n} subs` : "se suscribió") });
      while (toastQ.length > 3) toastQ.shift();
      nextToast();
    }
    const gb = stage.querySelector(".gsb");
    if (gb) {
      for (let k = 0; k < 14; k++) { const a = rnd() * TAU, r = 30 + rnd() * 60; gb.insertAdjacentHTML("beforeend", `<circle class="gsx" cx="0" cy="40" r="${f1((1 + rnd() * 2) * 1.2)}" fill="#fff" style="--x:${f1(Math.cos(a) * r)}px;--y:${f1(Math.sin(a) * r - 50)}px"/>`); }
      clearTimeout(gb._t); gb._t = setTimeout(() => { gb.innerHTML = ""; }, 1700);
    }
    S.subN++;
    const fi = pickFx();
    ENG.size(); FXD[fi].run(ENG);
    jingle(Math.min(5, 2 + n));
    return fi;
  }

  // Fila de animaciones: el número ya subió completo; cada sub sale con su animación,
  // una detrás de otra, y la siguiente espera a que termine la anterior.
  const fxQ = [];
  let fxBusy = false;
  function hit(n, who, msg, before, g) {
    if (!stage) return;
    n = Math.max(1, Math.round(n) || 1);
    const steps = Math.max(1, Math.min(n, S.maxAnim));
    for (let i = 0; i < steps; i++) {
      const add = i === steps - 1 ? n - (steps - 1) : 1;      // si hay tope, la última lleva el resto
      fxQ.push({ add, who: i === 0 ? who : "", msg: i === 0 ? (msg || (n > 1 ? `regaló ${n} subs` : "se suscribió")) : "",
        b: before == null ? null : before + i, g });
    }
    pump();
  }
  function pump() {
    if (fxBusy || !fxQ.length || !stage) return;
    fxBusy = true;
    const it = fxQ.shift();
    setSkin(it.b != null ? it.b + it.add : skinIdx + 1, true);
    const fi = playOne(it.add, it.who, it.msg);
    let goalNow = false;
    if (it.b != null && it.g > 0) { goalNow = it.b < it.g && it.b + it.add >= it.g; progress(it.b, it.b + it.add, it.g); }
    let left = S.reps - 1;                                       // veces que el mismo efecto se repite
    const fast = () => fxQ.length > 15;                          // con mucha fila se acelera un poco
    const waitIdle = (minMs, maxMs, then) => {
      const t0 = performance.now();
      const tick = () => {
        const t = performance.now() - t0, idle = !ENG.P.length && !ENG.E.length;
        if (t >= maxMs || (t >= minMs && idle)) then(); else setTimeout(tick, 100);
      };
      setTimeout(tick, 100);
    };
    const step = () => {
      if (left > 0 && stage) {
        left--;
        ENG.size(); FXD[fi].run(ENG);                            // el mismo efecto, otra vez
        waitIdle(fast() ? 400 : 700, fast() ? 1500 : 3000, step);
      } else { fxBusy = false; pump(); }
    };
    waitIdle(fast() ? 600 : 1100, goalNow ? 4500 : (fast() ? 1500 : 3000), step);
  }

  function milestone(m) { if (stage) kill(addEl(`<span class="ms">¡${m}%!</span>`), 1800); }
  function goalFx() {
    if (!stage) return;
    const w = stage.querySelector(".w");
    w.classList.add("super"); setTimeout(() => w.classList.remove("super"), 2200);
    kill(addEl(`<span class="aflash"></span>`), 4600);
    ENG.size(); superFx(ENG);
    jingle(8); chime();
  }
  // Hitos de 25/50/75 % y meta completa, según lo que subió el conteo
  function progress(before, after, g) {
    if (!(g > 0) || after <= before) return;
    const m = [25, 50, 75].find((m) => before / g * 100 < m && after / g * 100 >= m && after < g);
    if (m && S.hitos) setTimeout(() => milestone(m), 350);
    if (before < g && after >= g) setTimeout(goalFx, 650);
  }

  /* ---------- opciones ---------- */
  let imgSrc = "";
  function setImg(src) {
    imgSrc = src || "";
    const apply = (h) => { if (!stage) return; const im = stage.querySelector(".uimg"); if (im) im.setAttribute("href", h); };
    if (!imgSrc) { apply(skinUrl(S.skins ? skinIdx : 0)); return; }
    const want = imgSrc, im = new Image();
    im.onload = () => { if (imgSrc === want) apply(want); };
    im.onerror = () => { if (imgSrc === want) apply(skinUrl(0)); };
    im.src = want;
  }
  // Cambia a la skin i (vuelta completa cada SKIN_FILES.length subs), con un pequeño rebote
  function setSkin(i, pop) {
    if (!stage) return;
    i = ((Math.round(i) % SKIN_FILES.length) + SKIN_FILES.length) % SKIN_FILES.length;
    if (!S.skins) i = 0;
    if (i === skinIdx && skinSynced) return;
    skinIdx = i;
    if (imgSrc) return;                                          // con imagen propia no se cambia
    const im = stage.querySelector(".uimg"); if (im) im.setAttribute("href", skinUrl(i));
    const f = stage.querySelector(".fig");
    if (pop && f) { f.classList.remove("swap"); void f.getBoundingClientRect(); f.classList.add("swap"); }
  }
  function preloadSkins() {
    if (skinPre || !S.skins) return; skinPre = true;
    SKIN_FILES.forEach((f, i) => { if (i) { const im = new Image(); im.src = SKIN_BASE + f; } });
  }
  // La skin que corresponde al conteo (al abrir OBS o el panel)
  function syncSkin(c) { if (skinSynced) return; setSkin(c, false); skinSynced = true; }

  function setZoom(z) {
    S.zoom = z;
    if (stage) stage.querySelectorAll(".ug").forEach((g) => g.setAttribute("transform", `translate(0 ${FIG_BASE}) scale(${z}) translate(0 -${FIG_BASE})`));
  }
  function setOptions(o) {
    if (o.cristal && GLASS[o.cristal] && o.cristal !== S.glass) setGlass(o.cristal);
    S.fx = o.efecto === "azar" || o.efecto === "ciclo" ? o.efecto : (+o.efecto >= 1 && +o.efecto <= FXD.length ? +o.efecto : "ciclo");
    S.sound = !!o.sonido;
    S.toast = o.toast !== false;
    S.hitos = o.hitos !== false;
    const ma = Math.round(Number(o.maxAnim)); S.maxAnim = isFinite(ma) && ma >= 1 ? Math.min(100, ma) : 20;
    const sk = o.skins !== false; if (sk !== S.skins) { S.skins = sk; setSkin(skinIdx, false); } if (S.skins) preloadSkins();
    const rp = Math.round(Number(o.reps)); S.reps = isFinite(rp) && rp >= 1 ? Math.min(4, rp) : 3;
    if (stage) stage.classList.toggle("nosnow", o.nieve === false);
    const z = Number(o.zoom); setZoom(isFinite(z) && z > 0 ? z : 1);
    if ((o.imagen || "") !== imgSrc) setImg(o.imagen || "");
  }

  return { mount, render, hit, progress, testGoal: goalFx, setOptions, syncSkin, FX_NAMES: FXD.map((f) => f.n) };
})();


$('#widget').html(`
  <div id="globeStage"></div>
  <div class="reset-panel">
    <div class="reset-btn">
      <svg viewBox="0 0 108 108">
        <circle class="reset-ring-bg" cx="54" cy="54" r="50"/>
        <circle class="reset-ring" cx="54" cy="54" r="50"/>
      </svg>
      <div class="reset-label">REINICIAR<br>META</div>
    </div>
    <div class="reset-hint">Mantener presionado</div>
  </div>
`);

// ===== CONFIG =====
// Misma clave que la version anterior: el total que ya tenias guardado se conserva.
const SAVE_KEY = "heart_sub_goal_v1";


// ===== STATE =====
let settings, goalAmount, currentAmount, percentage, sessionData;
let wasComplete = false;
let loaded = false;

// Anti-duplicados.
// Una sub REAL puede llegar dos veces: una por 'subscriber-latest' y otra por
// 'subscription-latest'. Eso es lo unico que se descarta:
//   1) el mismo id ya visto (evento repetido o reenviado), o
//   2) un evento identico que ya llego por el OTRO listener hace menos de 3 s.
// Varios eventos iguales por el MISMO listener (spam, el emulador de StreamElements,
// varios regalos seguidos) son subs distintas y cada una cuenta +1.
const DUP_WINDOW_MS = 3000;
const ID_WINDOW_MS = 60000;
const seenIds = new Map();      // id -> hora
let unpaired = [];              // { fp, listener, t }

function fingerprint(event) {
  return [
    String(event.name || '').toLowerCase(),
    String(event.sender || '').toLowerCase(),
    String(event.tier || ''),
    event.gifted === true ? 'g' : '',
    event.bulkGifted === true ? 'b' : '',
    event.isCommunityGift === true ? 'c' : '',
    Number(event.amount) || 0,
    Number(event.subMonth) || 0
  ].join('|');
}

function isDuplicate(event, listener) {
  const now = Date.now();
  for (const [k, t] of seenIds) if (now - t > ID_WINDOW_MS) seenIds.delete(k);
  unpaired = unpaired.filter(u => now - u.t <= DUP_WINDOW_MS);

  const fp = fingerprint(event);
  const id = event.id || event._id;
  const twin = unpaired.findIndex(u => u.fp === fp && u.listener !== listener);

  if (id && seenIds.has(id)) {
    if (twin >= 0) unpaired.splice(twin, 1);
    return true;
  }
  if (id) seenIds.set(id, now);

  if (twin >= 0) {             // gemelo del otro listener: es la misma sub
    unpaired.splice(twin, 1);
    return true;
  }
  unpaired.push({ fp: fp, listener: listener, t: now });
  return false;
}

// Meses de la sub propia. SE a veces no manda subMonth y pone los meses en amount.
// Solo se usa para saber si es resub; NUNCA para sumar.
function subMonths(event) {
  const m = Number(event.subMonth || event.months || event.amount || 1);
  return isNaN(m) || m < 1 ? 1 : m;
}

// ===== HELPERS =====
function safeGet(obj, key, fallback) {
  try {
    const val = obj[key];
    if (val === undefined || val === null) return fallback;
    return val;
  } catch(e) {
    return fallback;
  }
}

// Lee lo guardado en SE_API.store sin importar el formato
// (numero suelto de la version anterior, o el objeto de esta version).
function readSaved(data) {
  if (data === undefined || data === null) return null;
  if (typeof data === 'number' || typeof data === 'string') {
    const n = Number(data);
    return isNaN(n) ? null : { amount: n, stamp: 0, by: '', resetId: 0 };
  }
  if (typeof data === 'object') {
    const v = data.value;
    if (v !== null && typeof v === 'object') return readSaved(v);
    const n = Number(v);
    if (v === undefined || v === null || v === '' || isNaN(n)) return null;
    return {
      amount: n,
      stamp: Number(data.updated) || 0,
      by: data.by || '',
      resetId: Number(data.resetId) || 0
    };
  }
  return null;
}

// ===== GUARDADO =====
// Guarda el total en SE_API.store. Persiste entre streams y dias.
//
// Reglas para que el total NUNCA retroceda solo:
// - Cada copia del widget (OBS, editor, otra escena) tiene su id y ignora el aviso de su propio guardado.
// - De otra copia solo se acepta un total MAYOR al nuestro. Un total menor se ignora,
//   salvo que venga de un reinicio mas nuevo (cada reinicio lleva su marca 'resetId').
// - Los guardados se agrupan: como maximo uno por segundo y siempre se escribe el ultimo valor,
//   para no saturar a StreamElements cuando llegan muchas subs de golpe.
const INSTANCE_ID = Math.random().toString(36).slice(2, 10);
const SAVE_EVERY_MS = 1000;
let resetId = 0;
let storeReady = false;   // true cuando ya se leyo el total guardado
let offlineDelta = 0;     // subs contadas mientras StreamElements no respondia
let pendingReset = false; // se reinicio antes de poder leer lo guardado
let lastWrite = 0;
let saveTimer = null;

function writeNow() {
  saveTimer = null;
  lastWrite = Date.now();
  try {
    SE_API.store.set(SAVE_KEY, {
      value: currentAmount,
      updated: lastWrite,
      by: INSTANCE_ID,
      resetId: resetId
    });
  } catch(e) {}
}

function save(force) {
  if (!storeReady) return; // aun no se pudo leer lo guardado: no pisar el total real
  if (force) {
    if (saveTimer) clearTimeout(saveTimer);
    writeNow();
    return;
  }
  if (saveTimer) return; // ya hay un guardado programado: se llevara el valor mas reciente
  const wait = Math.max(0, lastWrite + SAVE_EVERY_MS - Date.now());
  if (wait === 0) writeNow();
  else saveTimer = setTimeout(writeNow, wait);
}

// Si OBS cierra la fuente con un guardado pendiente, se escribe antes de salir
window.addEventListener('beforeunload', () => { if (saveTimer) writeNow(); });

function updateProgress() {
  if (isNaN(currentAmount) || currentAmount === undefined || currentAmount === null) {
    currentAmount = 0;
  }
  percentage = goalAmount > 0 ? (currentAmount / goalAmount) * 100 : 0;
  if (percentage < 0) percentage = 0;
  wasComplete = percentage >= 100;
  GLOBE.render(Math.floor(currentAmount), Math.floor(goalAmount));
  if (loaded || storeReady) GLOBE.syncSkin(Math.floor(currentAmount));   // la skin que va según el conteo
}

// Animación de la bola con cada sub (quién y qué hizo, para el aviso con nombre)
function bounce(amount, who, msg, before) {
  GLOBE.hit(amount, who, msg, before, goalAmount);   // una animación por sub, en fila
}

// amount: cuantas subs suma
function add(amount, who, msg) {
  amount = Number(amount) || 0;
  if (amount <= 0) return;
  const before = currentAmount;
  currentAmount += amount;
  if (!storeReady) offlineDelta += amount;
  save(); // Persiste en emulador y OBS
  updateProgress();
  bounce(amount, who, msg, before);
}

function resetGoal() {
  currentAmount = 0;
  wasComplete = false;
  resetId = Date.now();
  if (!storeReady) { pendingReset = true; offlineDelta = 0; }
  save(true);
  updateProgress();
}

function getCurrentAmount() {
  switch (settings.goalType) {
    case 'tip':
      if (settings.timeframe === 'total')        currentAmount = safeGet(sessionData['tip-total'], 'amount', 0);
      else if (settings.timeframe === 'month')   currentAmount = safeGet(sessionData['tip-month'], 'amount', 0);
      else if (settings.timeframe === 'week')    currentAmount = safeGet(sessionData['tip-week'], 'amount', 0);
      else if (settings.timeframe === 'session') currentAmount = safeGet(sessionData['tip-session'], 'amount', 0);
      else if (settings.timeframe === 'manual')  currentAmount = safeGet(sessionData['tip-goal'], 'amount', 0);
      break;
    case 'follower':
      if (settings.timeframe === 'total')        currentAmount = safeGet(sessionData['follower-total'], 'count', 0);
      else if (settings.timeframe === 'month')   currentAmount = safeGet(sessionData['follower-month'], 'count', 0);
      else if (settings.timeframe === 'week')    currentAmount = safeGet(sessionData['follower-week'], 'count', 0);
      else if (settings.timeframe === 'session') currentAmount = safeGet(sessionData['follower-session'], 'count', 0);
      else if (settings.timeframe === 'manual')  currentAmount = safeGet(sessionData['follower-goal'], 'amount', 0);
      break;
    case 'subscriber':
      if (settings.timeframe === 'total')        currentAmount = safeGet(sessionData['subscriber-total'], 'count', 0);
      else if (settings.timeframe === 'month')   currentAmount = safeGet(sessionData['subscriber-month'], 'count', 0);
      else if (settings.timeframe === 'week')    currentAmount = safeGet(sessionData['subscriber-week'], 'count', 0);
      else if (settings.timeframe === 'session') currentAmount = safeGet(sessionData['subscriber-session'], 'count', 0);
      else if (settings.timeframe === 'manual')  currentAmount = safeGet(sessionData['subscriber-goal'], 'amount', 0);
      break;
    case 'cheer':
      if (settings.timeframe === 'total')        currentAmount = safeGet(sessionData['cheer-total'], 'amount', 0);
      else if (settings.timeframe === 'month')   currentAmount = safeGet(sessionData['cheer-month'], 'amount', 0);
      else if (settings.timeframe === 'week')    currentAmount = safeGet(sessionData['cheer-week'], 'amount', 0);
      else if (settings.timeframe === 'session') currentAmount = safeGet(sessionData['cheer-session'], 'amount', 0);
      else if (settings.timeframe === 'manual')  currentAmount = safeGet(sessionData['cheer-goal'], 'amount', 0);
      break;
    default:
      currentAmount = 0;
  }
  if (isNaN(currentAmount)) currentAmount = 0;
}



// ===== BOTON DE REINICIO (mantener presionado) =====
function setupResetButton() {
  const panel = $('.reset-panel');
  if (!settings.showReset) { panel.css('display', 'none'); return; }

  const holdMs = Math.max(500, (Number(settings.resetHold) || 2) * 1000);
  const ring = $('.reset-ring')[0];
  const label = $('.reset-label');
  const hint = $('.reset-hint');
  const FULL = 314.16;
  let start = 0, raf = 0, busy = false;

  function paint(p) { ring.style.strokeDashoffset = (FULL * (1 - p)).toFixed(2); }

  function tick() {
    const p = Math.min(1, (performance.now() - start) / holdMs);
    paint(p);
    if (p >= 1) {
      start = 0;
      busy = true;
      resetGoal();
      panel.addClass('done');
      label.html('LISTO');
      hint.text('Meta en 0');
      setTimeout(() => {
        panel.removeClass('done');
        label.html('REINICIAR<br>META');
        hint.text('Mantener presionado');
        paint(0);
        busy = false;
      }, 1800);
      return;
    }
    raf = requestAnimationFrame(tick);
  }

  function down(e) {
    e.preventDefault();
    if (start || busy) return;
    start = performance.now();
    raf = requestAnimationFrame(tick);
  }

  function up() {
    if (!start || busy) return;
    start = 0;
    cancelAnimationFrame(raf);
    paint(0);
  }

  const btn = $('.reset-btn')[0];
  btn.addEventListener('pointerdown', down);
  btn.addEventListener('mousedown', down);
  window.addEventListener('pointerup', up);
  window.addEventListener('mouseup', up);
  btn.addEventListener('pointerleave', up);
  btn.addEventListener('mouseleave', up);
}

// ===== INICIO =====
window.addEventListener('onWidgetLoad', function(obj) {
  settings = obj.detail.fieldData;

  GLOBE.mount(document.getElementById('globeStage'));
  GLOBE.setOptions({
    cristal: settings.cristal || 'rosa',
    efecto: String(settings.efecto || 'ciclo'),
    zoom: Number(settings.zoom) || 1,
    imagen: settings.imagen || '',
    nieve: settings.nieve !== false,
    toast: settings.toast !== false,
    hitos: settings.hitos !== false,
    sonido: settings.sonido === true,
    maxAnim: Number(settings.maxAnim) || 20,
    reps: Number(settings.reps) || 3,
    skins: settings.skins !== false
  });

  goalAmount = Number(settings.goal) || 0;
  sessionData = obj.detail.session.data;

  setupResetButton();

  // Cargar progreso desde SE_API — funciona en OBS y se conserva entre streams
  loadStore(true);

  // Cada 30 s se revisa lo guardado por si otra copia (OBS / editor) va adelante
  setInterval(() => { if (storeReady) pollStore(); }, 30000);
});

// Aplica un total guardado por otra copia. Reglas: nunca retrocede, salvo un reinicio mas nuevo.
function mergeRemote(saved) {
  if (!saved || saved.by === INSTANCE_ID) return;
  if (saved.resetId > resetId) {
    resetId = saved.resetId;
    currentAmount = saved.amount;
    wasComplete = false;
    updateProgress();
    return;
  }
  if (saved.resetId === resetId && saved.amount > currentAmount) {
    currentAmount = saved.amount;
    updateProgress();
  }
}

function pollStore() {
  try {
    SE_API.store.get(SAVE_KEY).then(d => mergeRemote(readSaved(d))).catch(() => {});
  } catch(e) {}
}

let loadTries = 0;
function loadStore(first) {
  let req;
  try { req = SE_API.store.get(SAVE_KEY); } catch(e) { req = Promise.reject(e); }
  req.then(savedData => {
    const saved = readSaved(savedData);
    if (pendingReset) {
      currentAmount = offlineDelta;                // se reinicio mientras cargaba
      storeReady = true;
      pendingReset = false;
      offlineDelta = 0;
      save(true);
      updateProgress();
      if (first) { loaded = true; flushPending(); }
      return;
    }
    if (saved !== null) {
      currentAmount = saved.amount + offlineDelta; // SE_API tiene prioridad total sobre sessionData
      resetId = saved.resetId;
    } else {
      getCurrentAmount();                          // primera vez: no hay nada guardado
      currentAmount += offlineDelta;
    }
    storeReady = true;
    if (offlineDelta > 0) save(true);
    offlineDelta = 0;
    if (first) wasComplete = goalAmount > 0 && currentAmount >= goalAmount;
    updateProgress();
    if (first) { loaded = true; flushPending(); }
  }).catch(() => {
    // StreamElements no respondio: se muestra el conteo de la sesion y se reintenta.
    // No se guarda nada hasta leer el total real, para no borrarlo.
    if (first) {
      getCurrentAmount();
      wasComplete = goalAmount > 0 && currentAmount >= goalAmount;
      updateProgress();
      loaded = true;
      flushPending();
    }
    loadTries++;
    setTimeout(() => loadStore(false), Math.min(30000, 3000 * loadTries));
  });
}

// ===== EVENTOS =====
// Las subs que lleguen mientras se lee el total guardado se procesan al terminar de cargar.
let pendingEvents = [];
function flushPending() {
  const list = pendingEvents;
  pendingEvents = [];
  list.forEach(handleEvent);
}

window.addEventListener('onEventReceived', function(obj) {
  if (!settings || !loaded) {
    const l = String(obj?.detail?.listener || '');
    if (l === 'subscriber-latest' || l === 'subscription-latest') pendingEvents.push(obj);
    return;
  }
  handleEvent(obj);
});

function handleEvent(obj) {

  const listener = String(obj?.detail?.listener || '');
  const event = obj?.detail?.event || {};
  const resubs = settings.resubs;

  // Boton "Reiniciar meta" de los campos del editor de StreamElements
  if (listener === 'widget-button') {
    if (event.field === 'resetGoal') resetGoal();
    else if (event.field === 'testSub') GLOBE.hit(1, 'Prueba', 'probó el efecto');      // solo animación
    else if (event.field === 'testGoal') GLOBE.testGoal();                              // solo animación
    else if (event.field === 'testGift5') GLOBE.hit(5, 'Prueba', 'regaló 5 subs');       // solo animación
    return;
  }

  // Otra copia del widget (OBS, editor, otra escena) cambio el total: sincronizar
  if (listener === 'kvstore:update') {
    const data = event.data || {};
    if (data.key !== 'customWidget.' + SAVE_KEY || !loaded) return;
    const saved = readSaved(data.value);
    if (saved === null || !storeReady) return;
    mergeRemote(saved);
    return;
  }

  // Comando de chat para reiniciar (opcional)
  if (listener === 'message') {
    const mode = settings.chatReset || 'off';
    if (mode === 'off') return;
    const data = event.data || {};
    const text = String(data.text || '').trim().toLowerCase();
    const cmd = String(settings.chatResetCommand || '!resetmeta').trim().toLowerCase();
    if (!cmd || text !== cmd) return;
    const badges = (data.badges || []).map(b => String(b.type || '').toLowerCase());
    const isOwner = badges.includes('broadcaster');
    const isMod = badges.includes('moderator') || String(data.tags && data.tags.mod) === '1';
    if (isOwner || (mode === 'mods' && isMod)) resetGoal();
    return;
  }

  // Aceptar subscriber-latest y subscription-latest — la deduplicación evita el doble conteo
  const isSubEvent = listener === 'subscriber-latest' || listener === 'subscription-latest';
  if (!isSubEvent) return;

  // Si este evento ya fue procesado por el otro listener, ignorar
  if (isDuplicate(event, listener)) return;

  // Community gift individual → ignorar, ya se contó en el bulkGifted
  if (event.isCommunityGift === true || event.playedAsCommunityGift === true) return;

  // Bulk gift → event.amount es la cantidad de subs regaladas (bulkGifted es boolean, no número).
  // Es el unico caso donde amount se suma.
  if (event.bulkGifted === true) {
    const n = Math.floor(Number(event.amount) || 1);
    add(Math.max(1, Math.min(n, 1000)), whoName(event.sender || event.name), 'regaló ' + Math.max(1, Math.min(n, 1000)) + ' subs');
    return;
  }

  // Gift individual → siempre suma 1, aunque quien lo recibe vaya en su mes 9
  // (ahi amount trae los meses, por eso no se usa)
  if (event.gifted === true) {
    add(1, whoName(event.sender), event.name ? 'le regaló una sub a ' + event.name : 'regaló una sub');
    return;
  }

  // Sub propia: mes 1 = sub nueva (+1). Mes 2 o mas = resub: +1 si "Count Resubs" esta activo, si no +0.
  if (subMonths(event) > 1 && resubs !== true) return;

  add(1, whoName(event.name), subMonths(event) > 1 ? 'renovó su sub (mes ' + subMonths(event) + ')' : 'se suscribió');
}

// Nombre para el aviso de la bola (los regalos anónimos llegan como AnAnonymousGifter)
function whoName(n) {
  n = String(n || '');
  return !n || /^ananonymousgifter$/i.test(n) ? 'Anónimo' : n;
}
