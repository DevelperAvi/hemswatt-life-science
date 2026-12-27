// Pack artwork redrawn from the HemsWatt posters. Render with: node design/packs/render.cjs
const H = `<svg class="h" viewBox="0 0 100 100"><rect width="100" height="100" rx="12" fill="#0c2f5e"/><rect x="3.2" y="3.2" width="93.6" height="93.6" rx="9.4" fill="#fff"/><rect x="6.6" y="6.6" width="86.8" height="86.8" rx="6.4" fill="#0c2f5e"/><path d="M23.2 18H37.2V43H62.8V18H76.8V82.5H62.8V55.5H37.2V82.5H23.2Z" fill="#fff"/></svg>`;
const logo = (s) => `<div class="logo" style="font-size:${s}px">${H}<b>HEMSWATT</b><i>LIFE SCIENCE</i></div>`;
const icon = (cx, cy, r) => `<svg viewBox="${cx - r} ${cy - r} ${2 * r} ${2 * r}"><clipPath id="c${cy}"><circle cx="${cx}" cy="${cy}" r="${r - 2}"/></clipPath><image href="icons.jpg" width="1199" height="1312" clip-path="url(#c${cy})"/><circle cx="${cx}" cy="${cy}" r="${r - 2}" fill="none" stroke="#1d5fa8" stroke-width="3"/></svg>`;
const box = (w, h, d, f) => `<div class="box" style="width:${w}px;height:${h}px">
<div class="face" style="width:${w}px;height:${h}px;transform:translateZ(${d / 2}px)">${f.front}</div>
<div class="face" style="width:${d}px;height:${h}px;left:${(w - d) / 2}px;transform:rotateY(-90deg) translateZ(${w / 2}px)">${f.side}<div class="shade" style="background:linear-gradient(90deg,rgba(20,45,80,.26),rgba(20,45,80,.13))"></div></div>
<div class="face" style="width:${w}px;height:${d}px;top:${(h - d) / 2}px;transform:rotateX(90deg) translateZ(${h / 2}px)">${f.top}<div class="shade" style="background:linear-gradient(0deg,rgba(255,255,255,.1),rgba(20,45,80,.1))"></div></div>
<div class="floor" style="width:${w}px;height:${d}px;top:${(h - d) / 2}px;transform:rotateX(90deg) translateZ(${-h / 2 - 1}px)"><s></s></div></div>`;

const aciName = `<span class="aci">AciWatt<sup>®</sup> <em>SP</em></span>`;
const aciArt = `<svg class="art" viewBox="0 0 900 560" preserveAspectRatio="none"><defs>
<radialGradient id="g" gradientUnits="userSpaceOnUse" cx="900" cy="470" r="440"><stop offset="0" stop-color="#5fb4e6"/><stop offset=".55" stop-color="#b9ddf3" stop-opacity=".8"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></radialGradient>
<linearGradient id="n" x1="0" y1="1" x2="1" y2="0"><stop offset="0" stop-color="#082a5e"/><stop offset="1" stop-color="#0f57a4"/></linearGradient>
<linearGradient id="y" x1="0" y1="1" x2="1" y2="0"><stop offset="0" stop-color="#d9930f"/><stop offset=".45" stop-color="#ffd65a"/><stop offset=".7" stop-color="#eda91c"/><stop offset="1" stop-color="#ffd257"/></linearGradient>
<linearGradient id="c" x1="0" y1="1" x2="1" y2="0"><stop offset="0" stop-color="#d9f1fc"/><stop offset=".4" stop-color="#27a3df"/><stop offset="1" stop-color="#0f7cc4"/></linearGradient></defs>
<rect width="900" height="560" fill="url(#g)"/>
<path d="M690 372C800 300 872 200 900 80V300C840 305 770 332 690 372Z" fill="url(#c)"/>
<path d="M582 560C614 455 684 376 776 336C825 315 866 303 900 292V560Z" fill="url(#n)"/>
<path d="M552 560C590 446 650 384 716 326C800 252 872 160 900 24V92C880 190 818 272 738 338C668 396 612 456 584 560Z" fill="url(#y)"/></svg>`;
const aciFront = `${aciArt}<div class="abs" style="left:46px;top:28px;font-size:34px">℞</div>
<div class="abs comp" style="left:46px;top:64px;font-size:55px;line-height:1.32">Aceclofenac, Paracetamol<br>&amp; Serratiopeptidase Tablets</div>
<div class="abs" style="left:46px;top:226px;width:570px;height:4px;background:linear-gradient(90deg,#e5a91f 80%,transparent)"></div>
<div class="abs" style="left:44px;top:232px;font-size:78px">${aciName}</div>
<div class="abs" style="left:48px;top:334px;font:600 27px 'Nirmala UI'">एसीवॉट एस पी</div>
<div class="abs icons">${[['Pain Relief', 940.7, 530, 68], ['Reduces<br>Inflammation', 936, 705.7, 71], ['Faster<br>Recovery', 937.3, 892.3, 68]].map(([t, x, y, r]) => `<div>${icon(x, y, r)}<p>${t}</p></div>`).join('')}</div>
<div class="abs" style="right:24px;top:22px">${logo(25)}</div>
<div class="abs" style="right:26px;bottom:24px;color:#fff;font-size:31px;font-weight:600">10 x 10 Tablets</div>`;
const aciSide = `<div class="abs" style="left:26px;top:30px;width:290px;font-size:19px;line-height:1.55;color:#1b2b40"><b>Each film coated tablet contains:</b>
<div class="row"><span>Aceclofenac</span><span>100 mg</span></div><div class="row"><span>Paracetamol</span><span>325 mg</span></div><div class="row"><span>Serratiopeptidase</span><span>15 mg</span></div>
<br>Manufactured for:<br><b>HEMSWATT LIFE SCIENCE</b></div>
<div class="abs" style="right:18px;bottom:26px;writing-mode:vertical-rl;transform:rotate(180deg);font-size:66px">${aciName}</div>`;
const aciTop = `<svg class="art" viewBox="0 0 900 420" preserveAspectRatio="none"><path d="M0 0H250C190 90 110 130 0 150Z" fill="#0f4f97"/><path d="M250 0H282C220 120 120 166 0 186V150C110 130 190 90 250 0Z" fill="#f2b62c"/></svg>
<div class="abs" style="left:300px;top:150px;font-size:92px">${aciName}</div>`;

const pill = (x, y) => { let o = ''; for (let i = 0; i < 26; i++) { const t = i / 25, k = Math.sqrt(1 - t * t * 0.94), w = 104 * (0.36 + 0.64 * k), h = 62 * (0.12 + 0.88 * k), l = 50 + 34 * Math.pow(t, 0.8); o += `<i style="left:${x - w / 2}px;top:${y - h / 2}px;width:${w}px;height:${h}px;border-radius:${h / 2}px;transform:translateZ(${t * 30}px);background:linear-gradient(115deg,hsl(212 14% ${Math.min(99, l + 12)}%),hsl(212 12% ${l}%) 55%,hsl(212 16% ${l - 16}%))"></i>`; } return o; };
const strip = `<div class="strip">${[0, 1, 2, 3, 4].map((c) => pill(88 + c * 126, 74) + pill(88 + c * 126, 186)).join('')}</div>`;

const wave = (w, h) => `<svg class="art" viewBox="0 0 1100 250" preserveAspectRatio="none"><defs><linearGradient id="w1"><stop offset="0" stop-color="#0d2f70"/><stop offset=".5" stop-color="#1c5a9f"/><stop offset="1" stop-color="#0b2a66"/></linearGradient><linearGradient id="w2"><stop offset="0" stop-color="#7cb8e2" stop-opacity="0"/><stop offset="1" stop-color="#4f97cf"/></linearGradient><linearGradient id="w3"><stop offset="0" stop-color="#cfe5f5" stop-opacity="0"/><stop offset="1" stop-color="#a5cdea"/></linearGradient></defs>
<path d="M480 222C780 214 980 172 1100 96V150C980 196 780 224 480 226Z" fill="url(#w3)"/><path d="M420 226C760 222 980 192 1100 146V172C980 206 760 230 420 230Z" fill="url(#w2)"/>
<path d="M0 236C160 204 330 206 560 220C780 230 960 208 1100 176V250H480C340 222 160 222 0 250Z" fill="url(#w1)"/><path d="M200 250C330 226 520 230 660 250Z" fill="#8cc2e6"/></svg>`;
const cloxo = (s) => `<div class="abs" style="left:${30 * s}px;top:${44 * s}px">${logo(27 * s)}</div>
<div class="abs comp" style="left:${222 * s}px;top:${22 * s}px;font-size:${37 * s}px;line-height:1.22"><small>℞</small>Ciprofloxacin, Metronidazole, Terbinafine Hydrochloride<br>&amp; Clobetasol Propionate Cream</div>
<div class="abs clx" style="left:${222 * s}px;top:${110 * s}px;font-size:${64 * s}px">CloxoDerm<sup>™</sup><em>4X</em><div class="cream" style="font-size:${17 * s}px"><u></u>CREAM<u></u></div></div>`;
const cloxoFront = `${wave()}${cloxo(1)}<div class="abs" style="right:26px;bottom:16px;color:#fff;font-size:29px;font-weight:600">15 g</div>`;
const cloxoTop = '';
const cloxoSide = `<div class="abs" style="left:0;right:0;top:70px;display:grid;place-items:center">${logo(28)}</div>`;
const tube = `<div class="tube"><div class="tb"><div class="tw">${wave()}</div><div class="abs" style="left:14px;top:4px">${cloxo(0.84)}</div><div class="abs" style="right:20px;bottom:12px;color:#fff;font-size:24px;font-weight:600">15 g</div><div class="cyl"></div></div><div class="cap"></div><div class="crimp"></div></div>`;

const scenes = {
  'aciwatt-sp': `<div class="cam" style="left:330px;top:150px;transform:rotateX(-15deg) rotateY(27deg)">${box(900, 560, 480, { front: aciFront, side: aciSide, top: aciTop })}<div style="position:absolute;left:290px;top:430px;transform-style:preserve-3d;transform:translateY(128px) translateZ(370px) rotateX(90deg) rotateZ(-12deg) scale3d(.8,.8,.8)">${strip}</div></div>`,
  'cloxoderm-4x': `<div class="cam" style="left:270px;top:560px;transform:rotateX(-12deg) rotateY(17deg)">${box(1100, 250, 250, { front: cloxoFront, side: cloxoSide, top: cloxoTop })}<div style="position:absolute;left:30px;top:-208px;transform:translateZ(40px) rotateZ(-1.2deg)">${tube}</div></div>`,
};
document.body.innerHTML = scenes[location.hash.slice(1)];
