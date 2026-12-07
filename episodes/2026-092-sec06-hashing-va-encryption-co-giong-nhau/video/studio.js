// studio.js — SEC-06 (glass-product): dark-field phòng thu bằng dải đèn (strip softboxes), env map nướng LẠI MỖI KHUNG từ một "cảnh dải sáng".
// Rút gọn từ styles/glass-product/demo/studio.js (MIT): bỏ sàn gương + caustic (vật đặt theo toạ độ màn hình, không có sàn).
import * as THREE from 'three';
export function makeStudio(renderer, scene) {
  const env = new THREE.Scene(); env.background = new THREE.Color('#000000');
  const strip = (w, h, I, col = '#ffffff') => { const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ color: new THREE.Color(col).multiplyScalar(I), side: THREE.DoubleSide })); env.add(m); return m; };
  const face = (m, p) => { m.position.set(...p); m.lookAt(0, 0, 0); };
  const L = {
    left: strip(22, 170, 3.2, '#f4f8ff'), right: strip(22, 170, 3.2, '#fffaf2'), top: strip(160, 70, 1.1, '#ffffff'), front: strip(160, 50, .18, '#ffffff'),
    back: strip(260, 14, 1.4, '#e8f0ff'), sweep: strip(26, 240, 0, '#ffffff'), aura: strip(140, 140, 0, '#62dcff'), key: strip(150, 60, 2.5, '#ffffff'),
  };
  face(L.left, [-150, 40, -60]); face(L.right, [150, 40, -70]); face(L.top, [0, 170, 10]); face(L.front, [0, 10, 170]); face(L.back, [0, 20, -190]); face(L.aura, [0, -60, 120]); face(L.key, [0, 150, 120]);
  const base = { left: 3.2, right: 3.2, top: 1.1, front: .18, back: 1.4, key: 2.5 };
  const cols = {}; for (const k in L) cols[k] = L[k].material.color.clone().multiplyScalar(1 / Math.max(.001, base[k] ?? 1));
  const bgc = document.createElement('canvas'); bgc.width = 512; bgc.height = 288;
  { const g = bgc.getContext('2d'), gr = g.createRadialGradient(256, 120, 10, 256, 140, 300); gr.addColorStop(0, '#34383d'); gr.addColorStop(.45, '#16181b'); gr.addColorStop(1, '#000000'); g.fillStyle = gr; g.fillRect(0, 0, 512, 288); }
  const bgTex = new THREE.CanvasTexture(bgc); bgTex.colorSpace = THREE.SRGBColorSpace; scene.background = bgTex; scene.backgroundIntensity = 0;
  const pmrem = new THREE.PMREMGenerator(renderer); let envRT = null;
  function updateEnv(o = {}) {
    for (const k in base) { const I = (o[k] ?? 1) * base[k]; L[k].material.color.copy(cols[k]).multiplyScalar(I); }
    const sw = o.sweep || { I: 0 }; L.sweep.visible = sw.I > 0;
    if (sw.I > 0) { const a = sw.az + sw.x * 1.35, r = 170; L.sweep.position.set(Math.sin(a) * r, 30 + (sw.y || 0), Math.cos(a) * r); L.sweep.lookAt(0, 0, 0); L.sweep.rotateZ(sw.tilt || 0); L.sweep.material.color.setRGB(sw.I, sw.I, sw.I); }
    const au = o.aura || { I: 0 }; L.aura.visible = au.I > 0; if (au.I > 0) L.aura.material.color.copy(au.col).multiplyScalar(au.I);
    const rt = pmrem.fromScene(env, 0, 1, 1000); scene.environment = rt.texture; if (envRT) envRT.dispose(); envRT = rt;
  }
  return { env, L, updateEnv };
}
