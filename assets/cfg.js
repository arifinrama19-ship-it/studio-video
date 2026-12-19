// Pengaturan produk bersama untuk semua galeri (disimpan di browser, localStorage).
// Teks di kanvas boleh memakai token: {P} = nama produk, {S} = label pendek di kemasan,
// {B} = nama brand, {BU} = nama brand huruf besar.
(function () {
  const DEF = { name: 'Produk Anda', brand: 'Brand Anda', color: '#e2553f', img: '' };
  let c = {};
  try { c = JSON.parse(localStorage.getItem('studio_cfg') || '{}'); } catch (e) {}
  const CFG = Object.assign({}, DEF, c);
  CFG.name = (CFG.name || DEF.name).trim();
  CFG.brand = (CFG.brand || DEF.brand).trim();
  CFG.short = CFG.name.split(/\s+/)[0].toUpperCase().slice(0, 10);
  const w = CFG.name.split(/\s+/);
  const half = Math.ceil(w.length / 2);
  window.PW = w.length > 1 ? [w.slice(0, half).join(' '), w.slice(half).join(' ')] : [CFG.name, ''];
  window.CFG = CFG;
  const T = s => typeof s === 'string'
    ? s.replace(/\{P\}/g, CFG.name).replace(/\{S\}/g, CFG.short).replace(/\{BU\}/g, CFG.brand.toUpperCase()).replace(/\{B\}/g, CFG.brand)
    : s;
  const p = CanvasRenderingContext2D.prototype;
  ['fillText', 'strokeText', 'measureText'].forEach(fn => {
    const orig = p[fn];
    p[fn] = function (s, ...rest) { return orig.call(this, T(s), ...rest); };
  });
  window.addEventListener('storage', e => { if (e.key === 'studio_cfg') location.reload(); });
})();
