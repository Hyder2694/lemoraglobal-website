// Hero animation: resumes are read, reviewed by a recruiter, and an office fills up.
(() => {
  const cv = document.getElementById('hire'); if (!cv) return;
  const g = cv.getContext('2d'), LOOP = 43, FL = 5, RM = 3, GAP = 2.2, RW = 88, RH = 74, BX = 262, G = 520;
  const GOLD = '#d2b06a', NAVY = '#0D1B2A';
  const skin = ['#f0c8a0', '#8d5a3a', '#d9a273', '#5f3b27', '#c98f62'], wear = ['#3f7fae', '#B89A5B', '#a9505a', '#4d8f7a', '#7a68a8', '#d8dde6'];
  let W = 0, H = 0;
  const cl = x => Math.min(1, Math.max(0, x)), ez = x => { x = cl(x); return x * x * (3 - 2 * x); }, rnd = n => { const x = Math.sin(n * 91.7) * 43758.5; return x - Math.floor(x); };
  const R = (c, x, y, w, h, r = 0) => { g.fillStyle = c; g.beginPath(); r ? g.roundRect(x, y, w, h, r) : g.rect(x, y, w, h); g.fill(); };
  const O = (c, x, y, r) => { g.fillStyle = c; g.beginPath(); g.arc(x, y, r, 0, 7); g.fill(); };
  const T = (s, x, y, c, z = 13, a = 'center') => { g.fillStyle = c; g.font = `700 ${z}px Montserrat, sans-serif`; g.textAlign = a; g.fillText(s, x, y); };
  function person(x, y, i, s = 1, walk = 0) {
    g.save(); g.translate(x, y); g.scale(s, s); const w = Math.sin(walk * 11) * (walk ? 5 : 0);
    g.strokeStyle = '#243447'; g.lineWidth = 4.5; g.lineCap = 'round'; for (const d of [w, -w]) { g.beginPath(); g.moveTo(0, -17); g.lineTo(d, 0); g.stroke(); }
    R(wear[i % 6], -7, -38, 14, 23, 5); O(skin[i % 5], 0, -45, 6.5); g.fillStyle = ['#2b1d16', '#51321f', '#1a1a1f'][i % 3]; g.beginPath(); g.arc(0, -46.500, 6.8, Math.PI, 0); g.fill();
    if (walk) R('#6b4a2c', 6, -20, 10, 8, 1.5); g.restore();
  }
  function card(x, y, i, scan, ok, s) {
    g.save(); g.translate(x, y); g.scale(s, s); R('rgba(0,0,0,.25)', -42, -50, 90, 108, 6); R('#fff', -45, -54, 90, 108, 6);
    O(skin[i % 5], -26, -34, 9); R(wear[i % 6], -36, -25, 20, 8, 4); R('#22344a', -8, -40, 42, 6, 3); R('#b9c2cf', -8, -29, 30, 4, 2);
    for (let k = 0; k < 4; k++) { const y0 = -8 + k * 13, w = 45 + rnd(i * 5 + k) * 25, hit = scan > (k + 1) / 5; R(hit ? '#ecdcb4' : '#e2e7ee', -36, y0, w, 7, 3); if (hit) R(GOLD, -36, y0, 4, 7, 2); }
    if (ok > 0) { g.translate(30, 40); g.scale(ok, ok); O('#2f8f6b', 0, 0, 14); g.strokeStyle = '#fff'; g.lineWidth = 3.4; g.lineCap = 'round'; g.beginPath(); g.moveTo(-6, 0); g.lineTo(-1.5, 5); g.lineTo(7, -5); g.stroke(); }
    g.restore();
  }
  function office(t, out) {
    const w = RM * RW + 16, h = FL * RH + 14, top = G - h;
    R('#16283c', BX - 8, top - 8, w + 16, h + 8); R(GOLD, BX - 14, top - 14, w + 28, 7);
    R('#1d3148', BX + w - 74, top - 40, 46, 26); 
    for (let i = 0; i < FL * RM; i++) {
      const f = Math.floor(i / RM), c = i % RM, x = BX + 8 + c * RW, y = G - (f + 1) * RH, on = ez((t - i * GAP - 6.6) / .5) * out;
      R('#0f2033', x + 3, y + 5, RW - 6, RH - 10); g.globalAlpha = on; R('#f4dca6', x + 3, y + 5, RW - 6, RH - 10); g.globalAlpha = 1;
      if (i === 0) { R('#0a1626', x + 24, y + 14, 38, RH - 19); R(GOLD, x + 54, y + 40, 3, 8); g.globalAlpha = on; R('#fff1cf', x + 26, y + 16, 34, RH - 21); g.globalAlpha = 1; continue; }
      R(on > .5 ? '#8a6a42' : '#1b3047', x + 14, y + RH - 27, 58, 4); R(on > .5 ? '#6f5434' : '#1b3047', x + 18, y + RH - 23, 4, 18); R(on > .5 ? '#6f5434' : '#1b3047', x + 64, y + RH - 23, 4, 18);
      if (on > 0) { g.globalAlpha = on; person(x + 32, y + RH - 6 + (1 - on) * 6, i, .98); R(wear[i % 6], x + 25.200, y + RH - 32, 14, 6); R('#8a6a42', x + 14, y + RH - 27, 58, 4); R('#22344a', x + 48, y + RH - 45, 20, 14, 2); R('#22344a', x + 56, y + RH - 32, 4, 5);
        if (c === 2) { O('#5a9a68', x + 77, y + RH - 14, 6); R('#a5603f', x + 74, y + RH - 11, 6, 6); } g.globalAlpha = 1; }
    }
  }
  function draw(t) {
    const small = W < 1271, s = small ? Math.min((W - 24) / 560, .78) : Math.min(H * .80 / 560, W * .44 / 560), gy = small ? H - 78 : H - 92;
    const bg = g.createLinearGradient(0, 0, 0, gy); bg.addColorStop(0, '#0a1624'); bg.addColorStop(.6, '#14283d'); bg.addColorStop(1, '#2c3f55'); g.fillStyle = bg; g.fillRect(0, 0, W, H);
    for (let i = 0, x = 0; x < W; i++) { const w = (34 + rnd(i) * 50) * s, h = (50 + rnd(i + 40) * 190) * s; R('rgba(15,31,48,.75)', x, gy - h, w, h); for (let k = 0; k < 6; k++) if (rnd(i * 7 + k) > .5) R('rgba(210,176,106,.32)', x + w * (.15 + .65 * rnd(i + k * 3)), gy - h * (.12 + .8 * rnd(i * 3 + k)), 3 * s, 4 * s); x += w + 5 * s; }
    R('#0b1725', 0, gy, W, H - gy); R(GOLD, 0, gy, W, 1.5);
    g.save(); g.translate(small ? (W - 560 * s) / 2 : W - 560 * s - Math.max(20, (W - 1180) / 2), gy - G * s); g.scale(s, s);
    const out = 1 - ez((t - 40.5) / 2); office(t, out);
    // stations
    const X = 118, beam = (t * .9) % 1; g.globalAlpha = .9;
    g.strokeStyle = 'rgba(210,176,106,.55)'; g.lineWidth = 1.5; g.setLineDash([4, 6]); g.beginPath(); g.moveTo(X, 20); g.lineTo(X, G - 60); g.stroke(); g.setLineDash([]); g.globalAlpha = 1;
    R('rgba(210,176,106,.10)', X - 72, 62, 144, 136, 10); g.strokeStyle = GOLD; g.lineWidth = 2; for (const [a, b] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) { const cx = X + a * 72, cy = 130 + b * 68; g.beginPath(); g.moveTo(cx - a * 20, cy); g.lineTo(cx, cy); g.lineTo(cx, cy - b * 20); g.stroke(); }
    R('rgba(255,255,255,.06)', X - 72, 256, 144, 136, 10);
    for (let i = 0; i < FL * RM; i++) {
      const u = t - i * GAP; if (u < 0 || u > 6.8) continue;
      if (u < 5) { const y = u < 1.4 ? -70 + ez(u / 1.4) * 200 : u < 2.4 ? 130 : u < 3.4 ? 130 + ez(u - 2.4) * 194 : u < 4.2 ? 324 : 324 + ez((u - 4.2) / .8) * 150, k = u > 4.2 ? 1 - ez((u - 4.2) / .8) * .85 : 1;
        g.globalAlpha = cl(u * 2) * (u > 4.7 ? cl((5 - u) / .3) : 1); card(X, y, i, cl(u - 1.4), ez((u - 3.45) / .35), k); g.globalAlpha = 1;
        if (u > 1.4 && u < 2.4) { const sy = 70 + (u - 1.4) * 120, l = g.createLinearGradient(0, sy - 22, 0, sy); l.addColorStop(0, 'rgba(210,176,106,0)'); l.addColorStop(1, 'rgba(210,176,106,.55)'); g.fillStyle = l; g.fillRect(X - 62, sy - 22, 124, 22); R('#ffe7ad', X - 62, sy, 124, 2); } }
      if (u > 4.75) { const w = cl((u - 5) / 1.5); g.globalAlpha = cl((u - 4.75) * 4) * (u > 6.4 ? cl((6.8 - u) / .4) : 1); person(X + w * (BX + 50 - X), G, i, 1.05, w > 0 && w < 1 ? u : 0); g.globalAlpha = 1; }
    }
    for (const [l, y, c] of [['AI READS THE RESUME', 48, GOLD], ['A RECRUITER REVIEWS IT', 242, '#fff']]) { R('#14283d', X - 92, y - 16, 184, 23, 4); T(l, X, y, c, 12.5); }
    person(X - 90, 394, 7, 1.3);
    g.restore();
  }
  const still = matchMedia('(prefers-reduced-motion:reduce)').matches, fixed = cv.dataset.frame;
  let time = fixed ? +fixed : still ? 39 : 12, seen = true, last = 0; const play = !still && !fixed;
  const size = () => { const r = cv.getBoundingClientRect(), d = Math.min(devicePixelRatio || 1, 2); W = r.width; H = r.height; cv.width = W * d; cv.height = H * d; g.setTransform(d, 0, 0, d, 0, 0); draw(time); };
  function tick(n) { if (!seen) { last = 0; return; } if (!last) last = n; if (n - last > 30) { time = (time + Math.min(n - last, 100) / 1000 * 1.3) % LOOP; last = n; draw(time); } requestAnimationFrame(tick); }
  new IntersectionObserver(e => { const was = seen; seen = e[0].isIntersecting; if (seen && !was && play) requestAnimationFrame(tick); }).observe(cv);
  new ResizeObserver(size).observe(cv); if (document.fonts) document.fonts.ready.then(() => draw(time)); if (play) requestAnimationFrame(tick);
})();
