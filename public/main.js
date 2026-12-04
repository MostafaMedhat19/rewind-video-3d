import * as THREE from './three.module.min.js';

// ---------- seeded random ----------
function mulberry32(a) {
  return function () {
    a |= 0; a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
const pick = (r, arr) => arr[Math.floor(r() * arr.length)];

// ---------- catalog (all generated) ----------
const GENRES = [
  { name: 'New Releases', hue: 48, a: ['Midnight', 'Final', 'Neon', 'Last', 'Silent', 'Golden', 'Rapid', 'Broken'], b: ['Horizon', 'Signal', 'Run', 'Protocol', 'Summer', 'Heist', 'Echo', 'Frontier'] },
  { name: 'Comedy', hue: 32, a: ['Uncle', 'Big', 'Wrong', 'Super', 'Crazy', 'Mister', 'Lucky', 'Double'], b: ['Trouble', 'Vacation', 'Wedding', 'Mixup', 'Roommate', 'Weekend', 'Delivery', 'Business'] },
  { name: 'Action', hue: 8, a: ['Iron', 'Steel', 'Dead', 'Maximum', 'Red', 'Turbo', 'Lethal', 'Blind'], b: ['Fury', 'Justice', 'Vengeance', 'Thunder', 'Strike', 'Pursuit', 'Zone', 'Command'] },
  { name: 'Horror', hue: 280, a: ['Night of the', 'Return of the', 'Curse of the', 'House of', 'Dark', 'Whispering', 'Hollow', 'Cabin of'], b: ['Hollow', 'Scarecrow', 'Basement', 'Mirrors', 'Fog', 'Visitors', 'Pumpkin', 'Dolls'] },
  { name: 'Sci-Fi', hue: 190, a: ['Planet', 'Cyber', 'Galaxy', 'Orbit', 'Quantum', 'Zero', 'Alien', 'Star'], b: ['Colony', 'Uprising', 'Drift', 'Gate', 'Paradox', 'Exodus', 'Station', 'Rebels'] },
  { name: 'Drama', hue: 215, a: ['The Quiet', 'Letters from', 'A Winter in', 'Where the', 'Paper', 'Home to', 'Seasons of', 'Under the'], b: ['Harbor', 'River Runs', 'Lanterns', 'Orchard', 'Promise', 'Strangers', 'Long Road', 'Rain'] },
  { name: 'Family', hue: 130, a: ['Captain', 'Little', 'Magic', 'Professor', 'Sunny', 'Brave', 'Wonder', 'Rocket'] , b: ['Pup', 'Treehouse', 'Adventure', 'Island', 'Circus', 'Dragon', 'Pals', 'Quest'] },
  { name: 'Staff Favorites', hue: 340, a: ['Cult', 'Secret', 'Lost', 'Weird', 'Forgotten', 'Midnight', 'Rare', 'Strange'], b: ['Classic', 'Reel', 'Tape', 'Matinee', 'Drive-In', 'Double Feature', 'Mixtape', 'Gem'] },
];
const PER = 16, COLS = 16, ROWS = 8;
const FIRST = ['Ava', 'Marcus', 'Elena', 'Jon', 'Priya', 'Leo', 'Nadia', 'Tom', 'Sofia', 'Omar', 'Grace', 'Ray', 'Mina', 'Dale', 'Iris', 'Hugo'];
const LAST = ['Hart', 'Novak', 'Rivera', 'Okafor', 'Lindqvist', 'Park', 'Castillo', 'Webb', 'Mansour', 'Reyes', 'Fontaine', 'Ito', 'Brandt', 'Cole', 'Haddad', 'Quinn'];
const RATED = ['G', 'PG', 'PG', 'PG-13', 'PG-13', 'R'];
const BLURBS = {
  'New Releases': ['A fresh-off-the-truck thriller that everyone at the counter keeps talking about.', 'The one with the huge poster in the window. Sold out every Friday night.'],
  Comedy: ['A mix-up at the worst possible moment turns one weekend into a disaster you will quote for years.', 'Two unlikely friends, one terrible plan, and a van that refuses to start.'],
  Action: ['One last job, one very fast car, and nobody to trust. The stunts were all done for real.', 'A retired agent is pulled back in when the only witness vanishes.'],
  Horror: ['Do not watch alone. The lights flicker, the phone rings, and the basement door is open again.', 'A small town keeps one rule: never go out after the fog rolls in.'],
  'Sci-Fi': ['A crew on the edge of the map finds a signal that should not exist.', 'The colony was meant to be empty. Someone left the lights on.'],
  Drama: ['A quiet story about coming home and what you find when you get there.', 'Letters, long drives and one summer that changes a whole family.'],
  Family: ['A big-hearted adventure for movie night with pizza and blankets.', 'A talking pup, a secret treehouse and a map nobody can read.'],
  'Staff Favorites': ['Picked by the staff, rewound until the tape wore out. A cult favorite.', 'Nobody knows how it ended up on our shelf, but we are glad it did.'],
};
const catalog = [];
for (let g = 0; g < GENRES.length; g++) {
  const G = GENRES[g];
  const used = new Set();
  for (let k = 0; k < PER; k++) {
    const r = mulberry32(g * 1000 + k * 7 + 13);
    let title, tries = 0;
    do { title = pick(r, G.a) + ' ' + pick(r, G.b); tries++; } while (used.has(title) && tries < 20);
    used.add(title);
    const mins = 78 + Math.floor(r() * 62);
    catalog.push({
      id: g * PER + k, g, k, title, genre: G.name,
      year: 1984 + Math.floor(r() * 16),
      director: pick(r, FIRST) + ' ' + pick(r, LAST),
      cast: [0, 1, 2].map(() => pick(r, FIRST) + ' ' + pick(r, LAST)),
      runtime: `${Math.floor(mins / 60)}h ${String(mins % 60).padStart(2, '0')}m`,
      rated: pick(r, RATED),
      stars: 3 + Math.floor(r() * 3),
      blurb: pick(r, BLURBS[G.name]),
    });
  }
}

// ---------- cover atlas ----------
const CW = 128, CH = 192;
const SCHEMES = [
  { top: '#2a2a2f', bot: '#050506', acc: '#e11d2a', acc2: '#f4f4f5', text: '#ffffff' },
  { top: '#c2161f', bot: '#3a0509', acc: '#ffffff', acc2: '#111111', text: '#ffffff' },
  { top: '#f2f2f3', bot: '#b5b5ba', acc: '#d4141f', acc2: '#111111', text: '#0c0c0e' },
  { top: '#6b6b72', bot: '#17171a', acc: '#ffffff', acc2: '#e11d2a', text: '#ffffff' },
  { top: '#111114', bot: '#5a0a10', acc: '#9a9aa2', acc2: '#ffffff', text: '#ffffff' },
  { top: '#e11d2a', bot: '#111114', acc: '#f4f4f5', acc2: '#000000', text: '#ffffff' },
];
function drawCover(x, m, cx, cy, S) {
    const r = mulberry32(m.id * 31 + 5);
    const sc = SCHEMES[(m.g * 2 + m.k + Math.floor(r() * 2)) % SCHEMES.length];
    x.save();
    x.beginPath(); x.rect(cx, cy, CW * S, CH * S); x.clip();
    x.translate(cx, cy); x.scale(S, S);
    const grad = x.createLinearGradient(0, 0, 0, CH);
    grad.addColorStop(0, sc.top); grad.addColorStop(1, sc.bot);
    x.fillStyle = grad; x.fillRect(0, 0, CW, CH);
    const motif = m.k % 5;
    if (motif === 0) {
      x.fillStyle = sc.acc; x.beginPath(); x.arc(CW * (0.35 + r() * 0.3), CH * 0.42, 30 + r() * 16, 0, 7); x.fill();
    } else if (motif === 1) {
      x.fillStyle = sc.acc; x.globalAlpha = 0.85;
      for (let i = -4; i < 8; i++) { x.save(); x.translate(i * 26, 0); x.rotate(0.5); x.fillRect(0, 30, 10, 220); x.restore(); }
      x.globalAlpha = 1;
    } else if (motif === 2) {
      x.fillStyle = 'rgba(0,0,0,.7)';
      for (let i = 0; i < 8; i++) { const h = 40 + r() * 80; x.fillRect(i * 17, CH * 0.72 - h, 15, h + 60); }
      x.fillStyle = sc.acc; x.beginPath(); x.arc(CW * 0.72, CH * 0.3, 16, 0, 7); x.fill();
    } else if (motif === 3) {
      x.fillStyle = 'rgba(0,0,0,.75)';
      x.beginPath(); x.arc(CW / 2, CH * 0.38, 16, 0, 7); x.fill();
      x.fillRect(CW / 2 - 20, CH * 0.38 + 14, 40, 70);
      x.fillStyle = sc.acc; x.fillRect(0, CH * 0.62, CW, 4);
    } else {
      x.strokeStyle = sc.acc; x.lineWidth = 3;
      for (let i = 1; i < 5; i++) { x.beginPath(); x.arc(CW / 2, CH * 0.4, i * 15, 0, 7); x.stroke(); }
    }
    { const lt = sc.text === '#0c0c0e';
      const sg = x.createLinearGradient(0, CH * 0.45, 0, CH);
      sg.addColorStop(0, lt ? 'rgba(255,255,255,0)' : 'rgba(0,0,0,0)');
      sg.addColorStop(0.55, lt ? 'rgba(255,255,255,.72)' : 'rgba(0,0,0,.62)');
      sg.addColorStop(1, lt ? 'rgba(255,255,255,.85)' : 'rgba(0,0,0,.8)');
      x.fillStyle = sg; x.fillRect(0, CH * 0.45, CW, CH * 0.55); }
    x.fillStyle = 'rgba(0,0,0,.6)'; x.fillRect(0, 0, CW, 16);
    x.fillStyle = '#fff'; x.font = 'bold 9px Arial'; x.textAlign = 'center';
    x.fillText(GENRES[m.g].name.toUpperCase(), CW / 2, 11);
    x.fillStyle = sc.text;
    const light = sc.text === '#0c0c0e';
    if (!light) { x.shadowColor = 'rgba(0,0,0,.9)'; x.shadowBlur = 4; }
    const F = (n) => `900 ${n}px Impact, "Arial Narrow Bold", Arial Black, sans-serif`;
    x.font = F(26);
    const words = m.title.toUpperCase().split(' ');
    const lines = []; let cur = '';
    for (const w of words) { const t = cur ? cur + ' ' + w : w; if (x.measureText(t).width > CW - 14 && cur) { lines.push(cur); cur = w; } else cur = t; }
    lines.push(cur);
    let fs = lines.length > 2 ? 20 : 26;
    while (fs > 14 && lines.some(l => { x.font = F(fs); return x.measureText(l).width > CW - 12; })) fs -= 2;
    x.font = F(fs);
    lines.forEach((l, i) => x.fillText(l, CW / 2, CH * (lines.length > 2 ? 0.6 : 0.66) + i * (fs + 1)));
    x.shadowBlur = 0;
    x.fillStyle = light ? 'rgba(0,0,0,.65)' : 'rgba(255,255,255,.75)'; x.font = '8px Arial';
    x.fillText(m.cast[0].toUpperCase() + ' \u00b7 ' + m.cast[1].toUpperCase(), CW / 2, CH - 16);
    x.fillStyle = '#000'; x.fillRect(CW - 26, CH - 14, 22, 11);
    x.fillStyle = '#fff'; x.font = 'bold 8px Arial'; x.fillText(m.rated, CW - 15, CH - 5);
    x.fillStyle = '#e11d2a'; x.fillRect(4, CH - 14, 30, 11);
    x.fillStyle = '#fff'; x.font = 'bold 7px Arial'; x.fillText('RENTAL', 19, CH - 6);
    x.restore();
  }
function buildAtlas() {
  const cv = document.createElement('canvas');
  const S = 1.5; cv.width = CW * S * COLS; cv.height = CH * S * ROWS;
  const x = cv.getContext('2d');
  for (const m of catalog) drawCover(x, m, (m.id % COLS) * CW * S, Math.floor(m.id / COLS) * CH * S, S);
  const tex = new THREE.CanvasTexture(cv);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = Math.min(8, renderer.capabilities.getMaxAnisotropy());
  return tex;
}

// ---------- renderer / scene ----------
const canvas = document.getElementById('c');
const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance' });
renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2.5));
const FOG = new THREE.Color(0xeeeef0);
const scene = new THREE.Scene();
scene.background = FOG;
scene.fog = new THREE.FogExp2(FOG, 0.05);
const camera = new THREE.PerspectiveCamera(72, 1, 0.05, 90);
const EYE = 1.55;

const AISLE = 1.25;          // half width
const SEC_LEN = 7.5;
const LEN = SEC_LEN * GENRES.length; // 60
const START_Z = 3.6, END_Z = -LEN + 2.0;

function resize() {
  const w = window.innerWidth, h = window.innerHeight;
  renderer.setSize(w, h, false);
  camera.aspect = w / h;
  camera.fov = camera.aspect < 0.8 ? 82 : 72;
  camera.updateProjectionMatrix();
}
window.addEventListener('resize', resize); resize();

// lights
scene.add(new THREE.HemisphereLight(0xffffff, 0xe2e2e8, 2.4));
const lamps = [];
for (let i = 0; i < 3; i++) { const l = new THREE.PointLight(0xffffff, 2.2, 9, 1.8); l.position.set(0, 2.8, -i * 4); scene.add(l); lamps.push(l); }

// textures
function canvasTex(w, h, draw, rep) {
  const c = document.createElement('canvas'); c.width = w; c.height = h; draw(c.getContext('2d'), w, h);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace;
  t.wrapS = t.wrapT = THREE.RepeatWrapping; if (rep) t.repeat.set(rep[0], rep[1]); t.anisotropy = 8; return t;
}
const carpet = canvasTex(256, 256, (x, w, h) => {
  x.fillStyle = '#e4e4e8'; x.fillRect(0, 0, w, h);
  const r = mulberry32(9);
  for (let i = 0; i < 2600; i++) { x.fillStyle = `rgba(${r() < 0.2 ? '193,25,28' : '150,150,158'},${0.03 + r() * 0.07})`; x.fillRect(r() * w, r() * h, 3, 3); }
  x.strokeStyle = 'rgba(193,25,28,.22)'; x.lineWidth = 2; x.strokeRect(0, 0, w, h);
}, [AISLE * 2 / 1.6, (LEN + 8) / 1.6]);
const ceilTex = canvasTex(128, 128, (x, w, h) => {
  x.fillStyle = '#f4f4f6'; x.fillRect(0, 0, w, h); x.strokeStyle = '#d8d8dd'; x.lineWidth = 3; x.strokeRect(0, 0, w, h);
}, [3, (LEN + 8) / 1.2]);

const mats = {
  floor: new THREE.MeshLambertMaterial({ map: carpet }),
  ceil: new THREE.MeshLambertMaterial({ map: ceilTex }),
  wall: new THREE.MeshLambertMaterial({ color: 0xf7f7f9 }),
  stripe: new THREE.MeshLambertMaterial({ color: 0xc1191c, emissive: 0x2a0000 }),
  shelf: new THREE.MeshLambertMaterial({ color: 0xdededf }),
  board: new THREE.MeshLambertMaterial({ color: 0xfafafb }),
  light: new THREE.MeshBasicMaterial({ color: 0xffffff }),
};
const Z0 = 6, ZL = -LEN - 4, CL = Z0 - ZL, CZ = (Z0 + ZL) / 2;
function box(w, h, d, m, x, y, z) { const o = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), m); o.position.set(x, y, z); scene.add(o); return o; }
const floor = new THREE.Mesh(new THREE.PlaneGeometry(AISLE * 2 + 1, CL), mats.floor); floor.rotation.x = -Math.PI / 2; floor.position.set(0, 0, CZ); scene.add(floor);
const ceil = new THREE.Mesh(new THREE.PlaneGeometry(AISLE * 2 + 1, CL), mats.ceil); ceil.rotation.x = Math.PI / 2; ceil.position.set(0, 3, CZ); scene.add(ceil);
for (const s of [-1, 1]) {
  box(0.1, 3, CL, mats.wall, s * (AISLE + 0.5), 1.5, CZ);
  box(0.12, 0.12, CL, mats.stripe, s * (AISLE + 0.43), 2.55, CZ); // yellow stripe
  // shelf unit: back, boards, uprights
  box(0.04, 2.3, LEN + 2, mats.shelf, s * (AISLE + 0.32), 1.15, -LEN / 2 + 1);
  for (let r = 0; r <= 5; r++) box(0.42, 0.04, LEN + 2, mats.board, s * (AISLE + 0.14), 0.12 + r * 0.42, -LEN / 2 + 1);
  for (let z = 1.5; z > -LEN; z -= 3.0) box(0.44, 2.3, 0.05, mats.shelf, s * (AISLE + 0.14), 1.15, z);
}
box(AISLE * 2 + 1, 3, 0.1, mats.wall, 0, 1.5, Z0); // entrance wall
// end wall w/ sign
box(AISLE * 2 + 1, 3, 0.1, mats.wall, 0, 1.5, ZL + 0.2);
{
  const t = canvasTex(1024, 256, (x, w, h) => {
    x.fillStyle = '#ffffff'; x.fillRect(0, 0, w, h);
    x.textAlign = 'center'; x.font = '900 120px Impact, "Arial Narrow Bold", sans-serif';
    x.fillStyle = '#c1191c'; x.fillText('REWIND VIDEO', w / 2, 150);
    x.shadowBlur = 0; x.fillStyle = '#111'; x.font = '36px Trebuchet MS, Arial'; x.fillText('THANKS FOR BROWSING · PLEASE REWIND', w / 2, 215);
  });
  const p = new THREE.Mesh(new THREE.PlaneGeometry(3.2, 0.8), new THREE.MeshBasicMaterial({ map: t })); p.position.set(0, 1.9, ZL + 0.26); scene.add(p);
}
// ceiling light panels
{
  const g = new THREE.BoxGeometry(0.35, 0.03, 1.4);
  const n = Math.floor(LEN / 2);
  const im = new THREE.InstancedMesh(g, mats.light, n * 2 + 6);
  const m = new THREE.Matrix4(); let i = 0;
  for (let z = 1; z > -LEN - 2; z -= 4) for (const sx of [-0.7, 0.7]) { m.makeTranslation(sx, 2.97, z); im.setMatrixAt(i++, m); }
  im.count = i; scene.add(im);
}
// section signs
const signMats = [];
GENRES.forEach((G, i) => {
  const t = canvasTex(512, 160, (x, w, h) => {
    x.fillStyle = '#ffffff'; x.fillRect(0, 0, w, h); x.strokeStyle = '#c1191c'; x.lineWidth = 8; x.strokeRect(6, 6, w - 12, h - 12);
    x.fillStyle = '#111111'; x.textAlign = 'center'; x.font = '900 64px Impact, "Arial Narrow Bold", sans-serif'; x.fillText(G.name.toUpperCase(), w / 2, 100);
  });
  const p = new THREE.Mesh(new THREE.PlaneGeometry(2.0, 0.62), new THREE.MeshBasicMaterial({ map: t, side: THREE.DoubleSide }));
  p.position.set(0, 2.55, -i * SEC_LEN - 0.2); scene.add(p);
  for (const sx of [-0.9, 0.9]) box(0.015, 0.45, 0.015, mats.shelf, sx, 2.78, -i * SEC_LEN - 0.2);
});

// ---------- tapes ----------
const atlas = buildAtlas();
const TW = 0.2, TH = 0.3, TD = 0.045;
const tapeGeo = new THREE.BoxGeometry(TW, TH, TD);
const tapeMat = new THREE.ShaderMaterial({
  uniforms: { uCols: { value: COLS }, uRows: { value: ROWS }, uMap: { value: atlas }, uFog: { value: FOG }, uDensity: { value: 0.05 } },
  vertexShader: `
    attribute float aCell;
    varying vec2 vUv; varying vec3 vN; varying float vWz; varying float vDepth; varying float vFront; varying float vCell;
    void main(){
      mat4 m = modelMatrix;
      #ifdef USE_INSTANCING
        m = modelMatrix * instanceMatrix;
      #endif
      vec4 wp = m * vec4(position,1.0);
      vWz = wp.z; vUv = uv; vCell = aCell;
      vFront = step(0.5, normal.z);
      vN = normalize(mat3(m) * normal);
      vec4 mv = viewMatrix * wp; vDepth = -mv.z;
      gl_Position = projectionMatrix * mv;
    }`,
  fragmentShader: `
    uniform float uCols; uniform float uRows; uniform sampler2D uMap; uniform vec3 uFog; uniform float uDensity;
    varying vec2 vUv; varying vec3 vN; varying float vWz; varying float vDepth; varying float vFront; varying float vCell;
    void main(){
      vec3 col;
      if (vFront > 0.5) {
        float c = floor(vCell + 0.5);
        float cx = mod(c, uCols); float cy = floor(c / uCols);
        vec2 uv = vec2((cx + vUv.x) / uCols, 1.0 - (cy + 1.0) / uRows + vUv.y / uRows);
        col = texture2D(uMap, uv).rgb;
        col += 0.06 * pow(max(0.0, 1.0 - vUv.y), 6.0); // soft plastic sheen at top
      } else col = vec3(0.16, 0.16, 0.18);
      float lamp = 0.82 + 0.28 * pow(0.5 + 0.5 * cos(vWz * 3.14159 * 0.5), 2.0);
      float diff = 0.78 + 0.3 * clamp(dot(normalize(vN), normalize(vec3(0.2, 0.9, 0.4))), 0.0, 1.0);
      col *= lamp * diff;
      float f = 1.0 - exp(-uDensity * uDensity * vDepth * vDepth);
      col = mix(col, uFog, f);
      gl_FragColor = vec4(col, 1.0);
      #include <colorspace_fragment>
    }`,
});
const ROWS_Y = [0.14, 0.56, 0.98, 1.4, 1.82];
const slots = []; // {side,row,z,genre,cover}
const rr = mulberry32(777);
for (const s of [-1, 1]) {
  for (const ry of ROWS_Y) {
    for (let z = 0.4; z > -LEN + 0.6; z -= TW + 0.012) {
      if (rr() < 0.05) continue;
      const genre = Math.max(0, Math.min(GENRES.length - 1, Math.floor((-z + 0.2) / SEC_LEN)));
      slots.push({ s, ry, z, genre, cover: genre * PER + Math.floor(rr() * PER), pull: rr() < 0.08 ? 0.03 + rr() * 0.03 : 0, jr: (rr() - 0.5) * 0.04 });
    }
  }
}
const tapes = new THREE.InstancedMesh(tapeGeo, tapeMat, slots.length);
const cellAttr = new THREE.InstancedBufferAttribute(new Float32Array(slots.length), 1);
tapeGeo.setAttribute('aCell', cellAttr);
// hero needs its own aCell, so give it a cloned geometry
const origMat = [];
const dummy = new THREE.Object3D();
slots.forEach((sl, i) => {
  dummy.position.set(sl.s * (AISLE + 0.06 - sl.pull), sl.ry + TH / 2 + 0.01, sl.z);
  dummy.rotation.set(0, sl.s < 0 ? Math.PI / 2 + sl.jr : -Math.PI / 2 + sl.jr, 0);
  dummy.scale.set(1, 1, 1); dummy.updateMatrix();
  tapes.setMatrixAt(i, dummy.matrix); origMat.push(dummy.matrix.clone());
  cellAttr.array[i] = sl.cover;
});
tapes.frustumCulled = false;
scene.add(tapes);

// ---------- rentals (saved in the browser) ----------
const RKEY = 'rewind-rentals';
let rentals = {};
try { rentals = JSON.parse(localStorage.getItem(RKEY) || '{}') || {}; } catch (e) { rentals = {}; }
const saveRentals = () => { try { localStorage.setItem(RKEY, JSON.stringify(rentals)); } catch (e) {} };
const HIDDEN = new THREE.Matrix4().makeScale(0, 0, 0);
for (const key of Object.keys(rentals)) { const ri = +key; if (ri >= 0 && ri < slots.length) tapes.setMatrixAt(ri, HIDDEN); }
tapes.instanceMatrix.needsUpdate = true;
function updateRentals() {
  const c = document.getElementById('rcount');
  if (c) c.textContent = Object.keys(rentals).length;
}
updateRentals();

// hero (the pulled-out tape)
const heroGeo = new THREE.BoxGeometry(TW, TH, TD);
const heroCell = new THREE.InstancedBufferAttribute(new Float32Array(1), 1);
heroGeo.setAttribute('aCell', heroCell);
const HS = 8; // hi-res scale for the pulled-out tape
const heroCv = document.createElement('canvas'); heroCv.width = CW * HS; heroCv.height = CH * HS;
const heroTex = new THREE.CanvasTexture(heroCv);
heroTex.colorSpace = THREE.SRGBColorSpace;
heroTex.anisotropy = Math.min(16, renderer.capabilities.getMaxAnisotropy());
heroTex.generateMipmaps = true; heroTex.minFilter = THREE.LinearMipmapLinearFilter; heroTex.magFilter = THREE.LinearFilter;
const heroMat = tapeMat.clone();
heroMat.uniforms = THREE.UniformsUtils.clone(tapeMat.uniforms);
heroMat.uniforms.uMap.value = heroTex; heroMat.uniforms.uCols.value = 1; heroMat.uniforms.uRows.value = 1;
heroMat.uniforms.uFog.value = FOG;
function paintHero(m) {
  const x = heroCv.getContext('2d');
  x.setTransform(1, 0, 0, 1, 0, 0); x.clearRect(0, 0, heroCv.width, heroCv.height);
  drawCover(x, m, 0, 0, HS);
  heroTex.needsUpdate = true;
}
const hero = new THREE.InstancedMesh(heroGeo, heroMat, 1);
hero.frustumCulled = false; hero.visible = false; hero.count = 1;
hero.setMatrixAt(0, new THREE.Matrix4());
scene.add(hero);

// ---------- movement ----------
let z = START_Z, zTarget = START_Z, yaw = 0, yawTarget = 0, pitch = 0, pitchTarget = 0;
const clampZ = (v) => Math.max(END_Z, Math.min(START_Z, v));
const keys = {};
let holdDir = 0;
window.addEventListener('keydown', (e) => {
  keys[e.code] = true;
  if (e.code === 'Escape' && state !== 'idle') closeTape();
});
window.addEventListener('keyup', (e) => { keys[e.code] = false; });
window.addEventListener('wheel', (e) => {
  e.preventDefault();
  if (state !== 'idle') return;
  zTarget = clampZ(zTarget - e.deltaY * 0.012); hideHint();
}, { passive: false });
function sectionJump(dir) {
  if (state !== 'idle') return;
  const cur = Math.floor((0.2 - zTarget) / SEC_LEN); // -1 while at the entrance
  const t = cur + dir;
  zTarget = t < 0 ? START_Z : clampZ(0.2 - (Math.min(GENRES.length - 1, t) + 0.5) * SEC_LEN);
  hideHint();
}
for (const [id, dir] of [['fwd', 1], ['back', -1]]) {
  const b = document.getElementById(id);
  let downAt = 0, zAtDown = START_Z;
  b.addEventListener('pointerdown', (e) => { e.stopPropagation(); downAt = performance.now(); zAtDown = zTarget; holdDir = dir; hideHint(); });
  const up = () => { holdDir = 0; };
  b.addEventListener('pointerup', () => { if (holdDir === dir && performance.now() - downAt < 260) sectionJump(dir); up(); });
  b.addEventListener('pointerleave', up); b.addEventListener('pointercancel', up);
}

let hintHidden = false;
function hideHint() { if (hintHidden) return; hintHidden = true; document.getElementById('hint').style.opacity = 0; }

// pointer: drag to walk/look, tap to pick
let ptr = null, heroYaw = 0, heroPitch = 0;
canvas.addEventListener('pointerdown', (e) => {

  ptr = { x: e.clientX, y: e.clientY, sx: e.clientX, sy: e.clientY, moved: 0, t: performance.now(), id: e.pointerId };
  canvas.setPointerCapture(e.pointerId);
});
canvas.addEventListener('pointermove', (e) => {
  if (!ptr) return;
  const dx = e.clientX - ptr.x, dy = e.clientY - ptr.y;
  ptr.x = e.clientX; ptr.y = e.clientY; ptr.moved += Math.abs(dx) + Math.abs(dy);
  if (state === 'open') { heroYaw += dx * 0.012; heroPitch = Math.max(-0.8, Math.min(0.8, heroPitch + dy * 0.008)); return; }
  if (state !== 'idle') return;
  if (ptr.moved > 6) hideHint();
  zTarget = clampZ(zTarget + dy * 0.018);
  yawTarget = Math.max(-0.9, Math.min(0.9, yawTarget - dx * 0.004));
  pitchTarget = Math.max(-0.3, Math.min(0.3, pitchTarget - dy * 0.0));
});
function release(e) {
  if (!ptr) return;
  const p = ptr; ptr = null;
  const tap = Math.hypot(e.clientX - p.sx, e.clientY - p.sy) < 8 && performance.now() - p.t < 600;
  if (tap) onTap(e.clientX, e.clientY);
}
canvas.addEventListener('pointerup', release);
canvas.addEventListener('pointercancel', () => { ptr = null; });
// ease the look back to center when idle
let lastLook = 0;

// ---------- tap / pick ----------
const ray = new THREE.Raycaster();
let state = 'idle'; // idle | in | open | out
let sel = null;
let anim = null;
const card = document.getElementById('card');

function onTap(cx, cy) {
  if (state === 'open') { closeTape(); return; }
  if (state !== 'idle') return;
  const ndc = new THREE.Vector2((cx / window.innerWidth) * 2 - 1, -(cy / window.innerHeight) * 2 + 1);
  ray.setFromCamera(ndc, camera);
  ray.far = 12;
  const hits = ray.intersectObject(tapes, false);
  const hit = hits.find((h) => h.instanceId != null);
  if (hit) openTape(hit.instanceId);
}

const _p = new THREE.Vector3(), _q = new THREE.Quaternion(), _s = new THREE.Vector3(), _m = new THREE.Matrix4();
function heroTarget(out) {
  // place the case in front of the camera, sized to the viewport
  const d = 0.9;
  const visH = 2 * d * Math.tan(THREE.MathUtils.degToRad(camera.fov / 2));
  const visW = visH * camera.aspect;
  const portrait = camera.aspect < 0.9;
  const sc = Math.min((visH * (portrait ? 0.34 : 0.62)) / TH, (visW * (portrait ? 0.7 : 0.34)) / TW);
  const fwd = new THREE.Vector3(0, 0, -1).applyQuaternion(camera.quaternion);
  const up = new THREE.Vector3(0, 1, 0).applyQuaternion(camera.quaternion);
  const right = new THREE.Vector3(1, 0, 0).applyQuaternion(camera.quaternion);
  out.pos = camera.position.clone().addScaledVector(fwd, d).addScaledVector(up, portrait ? visH * 0.17 : 0.02).addScaledVector(right, portrait ? 0 : -visW * 0.2);
  out.scale = sc;
}
function setHero(pos, quat, scale) {
  _m.compose(pos, quat, _s.set(scale, scale, scale));
  hero.setMatrixAt(0, _m); hero.instanceMatrix.needsUpdate = true;
}
function openTape(i) {
  const sl = slots[i];
  const m = sl ? catalog[sl.cover] : null;
  if (!m) return;
  sel = { i, sl };
  heroCell.array[0] = 0; heroCell.needsUpdate = true; paintHero(m);
  origMat[i].decompose(_p, _q, _s);
  const from = { pos: _p.clone(), quat: _q.clone(), scale: 1 };
  // hide shelf copy
  tapes.setMatrixAt(i, new THREE.Matrix4().makeScale(0, 0, 0)); tapes.instanceMatrix.needsUpdate = true;
  hero.visible = true; setHero(from.pos, from.quat, 1);
  heroYaw = 0; heroPitch = 0;
  state = 'in'; hideHint();
  anim = { t: 0, dur: 0.85, from };
  showCard(m, sl);
}
function closeTape() {
  if (state !== 'open') return;
  card.classList.remove('open');
  state = 'out';
  anim = { t: 0, dur: 0.7, from: { pos: lastHero.pos.clone(), quat: lastHero.quat.clone(), scale: lastHero.scale } };
}
const lastHero = { pos: new THREE.Vector3(), quat: new THREE.Quaternion(), scale: 1 };
const easeIO = (t) => t * t * (3 - 2 * t);
const _e = new THREE.Euler();
function updateHero(dt) {
  if (state === 'idle') return;
  const camQ = camera.quaternion;
  if (state === 'in' || state === 'out') {
    anim.t += dt; const k = easeIO(Math.min(1, anim.t / anim.dur));
    let toPos, toQuat, toScale;
    if (state === 'in') {
      const tg = {}; heroTarget(tg); toPos = tg.pos; toScale = tg.scale;
      toQuat = camQ.clone().multiply(_q.setFromEuler(_e.set(heroPitch, heroYaw, 0)));
    } else {
      origMat[sel.i].decompose(_p, _q, _s);
      toPos = _p.clone(); toQuat = _q.clone(); toScale = 1;
    }
    const lift = Math.sin(k * Math.PI) * 0.12; // small arc
    const pos = anim.from.pos.clone().lerp(toPos, state === 'in' ? k : k);
    pos.y += lift;
    const quat = anim.from.quat.clone().slerp(toQuat, k);
    const sc = anim.from.scale + (toScale - anim.from.scale) * k;
    setHero(pos, quat, sc);
    lastHero.pos.copy(pos); lastHero.quat.copy(quat); lastHero.scale = sc;
    if (anim.t >= anim.dur) {
      if (state === 'in') { state = 'open'; card.classList.add('open'); }
      else {
        if (!rentals[sel.i]) { tapes.setMatrixAt(sel.i, origMat[sel.i]); tapes.instanceMatrix.needsUpdate = true; }
        hero.visible = false; state = 'idle'; sel = null;
      }
    }
  } else if (state === 'open') {
    const tg = {}; heroTarget(tg);
    const bob = Math.sin(performance.now() / 900) * 0.04;
    const quat = camQ.clone().multiply(_q.setFromEuler(_e.set(heroPitch + bob * 0.5, heroYaw + bob, 0)));
    setHero(tg.pos, quat, tg.scale);
    lastHero.pos.copy(tg.pos); lastHero.quat.copy(quat); lastHero.scale = tg.scale;
  }
}

function showCard(m, sl) {
  const rb = document.getElementById('c-rent');
  rb.textContent = 'Rent it'; rb.disabled = false;
  const shelf = ROWS_Y.indexOf(sl.ry) + 1;
  const code = `FP${m.g + 1}-C${(m.id * 7) % 90 + 10}`;
  document.getElementById('c-code').textContent = code;
  document.getElementById('c-title').textContent = m.title;
  const mo = ['JAN','FEB','MAR','APR','MAY','JUN','JUL','AUG','SEP','OCT','NOV','DEC'];
  document.getElementById('c-last').textContent = `${String(1 + (m.id * 5) % 28).padStart(2, '0')} ${mo[(m.id * 3) % 12]} ${2019 + (m.id % 3)}`;
  const rt = m.runtime.replace(/h /, ':').replace('m', '');
  const rows = [
    ['Year', `${m.year} · ${rt}`],
    ['Genre', m.genre],
    ['Dir.', m.director],
    ['Cast', m.cast.join(', ')],
    ['Rated', m.rated],
    ['Rating', '★'.repeat(m.stars) + '☆'.repeat(5 - m.stars)],
    ['Shelf', `Aisle ${sl.s < 0 ? 'A' : 'B'} · Row ${shelf}`],
    ['Status', 'On shelf'],
  ];
  const dl = document.getElementById('c-rows'); dl.textContent = '';
  for (const [k, v] of rows) { const dt = document.createElement('dt'); dt.textContent = k; const dd = document.createElement('dd'); dd.textContent = v; if (k === 'Status') dd.id = 'c-status'; dl.append(dt, dd); }
  document.getElementById('c-blurb').textContent = m.blurb;
}
document.getElementById('c-back').addEventListener('click', (e) => { e.stopPropagation(); closeTape(); });
document.getElementById('c-rent').addEventListener('click', (e) => {
  e.stopPropagation();
  if (!sel || rentals[sel.i]) return;
  const m = catalog[sel.sl.cover];
  if (!m) return;
  const due = new Date(Date.now() + 5 * 864e5);
  rentals[sel.i] = { t: m.title, due: due.toISOString().slice(0, 10) };
  saveRentals(); updateRentals();
  const b = e.currentTarget; b.textContent = 'Rented'; b.disabled = true;
  const st = document.getElementById('c-status');
  if (st) st.textContent = 'Rented, due ' + due.toLocaleDateString('en-GB', { day: 'numeric', month: 'short' }).toUpperCase();
});
card.addEventListener('pointerdown', (e) => e.stopPropagation());

// ---------- loop ----------
const spEl = document.getElementById('sp'), scEl = document.getElementById('sc'), snEl = document.getElementById('sn'), timerEl = document.getElementById('timer');
let curSec = 0;
function goToSection(t) {
  if (state !== 'idle') return;
  t = Math.max(0, Math.min(GENRES.length - 1, t));
  zTarget = clampZ(0.2 - (t + 0.5) * SEC_LEN); hideHint();
}
spEl.addEventListener('pointerdown', (e) => { e.stopPropagation(); goToSection(curSec - 1); });
snEl.addEventListener('pointerdown', (e) => { e.stopPropagation(); goToSection(curSec + 1); });
const t0 = performance.now(); let lastLabel = '';
let prev = performance.now();
function tick(now) {
  const dt = Math.min(0.05, (now - prev) / 1000); prev = now;
  if (state === 'idle') {
    const f = (keys.ArrowUp || keys.KeyW ? 1 : 0) - (keys.ArrowDown || keys.KeyS ? 1 : 0) + holdDir;
    if (f) { zTarget = clampZ(zTarget - f * 6.5 * dt); hideHint(); }
    const t = (keys.ArrowLeft || keys.KeyA ? 1 : 0) - (keys.ArrowRight || keys.KeyD ? 1 : 0);
    if (t) yawTarget = Math.max(-0.9, Math.min(0.9, yawTarget + t * 1.6 * dt));
    else if (!ptr) yawTarget *= 1 - Math.min(1, dt * 0.8);
  }
  const k = 1 - Math.exp(-dt * 7);
  z += (zTarget - z) * k; yaw += (yawTarget - yaw) * k; pitch += (pitchTarget - pitch) * k;
  const bobY = Math.sin(z * 5) * 0.012 * Math.min(1, Math.abs(zTarget - z) * 6);
  camera.position.set(Math.sin(z * 0.9) * 0.04, EYE + bobY, z);
  camera.rotation.set(pitch, yaw, 0, 'YXZ');
  camera.updateMatrixWorld();
  // lamps follow nearest ceiling lights
  const base = Math.round(z / 4) * 4;
  lamps.forEach((l, i) => l.position.set(0, 2.7, base - (i - 1) * 4));
  const sec = Math.max(0, Math.min(GENRES.length - 1, Math.floor((-z + 0.2) / SEC_LEN)));
  const label = GENRES[sec].name;
  if (label !== lastLabel) {
    lastLabel = label; curSec = sec;
    spEl.textContent = sec > 0 ? GENRES[sec - 1].name : '';
    scEl.textContent = label;
    snEl.textContent = sec < GENRES.length - 1 ? GENRES[sec + 1].name : '';
  }
  const el = Math.floor((now - t0) / 1000);
  const ts = `0:${String(Math.floor(el / 60) % 60).padStart(2, '0')}:${String(el % 60).padStart(2, '0')}`;
  if (timerEl.textContent !== ts) timerEl.textContent = ts;
  updateHero(dt);
  renderer.render(scene, camera);
  requestAnimationFrame(tick);
}
requestAnimationFrame(tick);

// debug hooks for automated screenshots
window.__rewind = { walk: (v) => { zTarget = clampZ(v); z = zTarget; }, look: (y) => { yawTarget = yaw = y; }, tapAt: (x, y) => onTap(x, y), state: () => state, close: closeTape };
