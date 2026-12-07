// objs.js — SEC-06: ba vật thuỷ tinh HƯ CẤU (khối hash đặc kín · hộp encryption mờ có khe key · tấm Base64 trong suốt) + key + viên sáng.
// Vật liệu / shader xung sao-chổi (guideMat) theo styles/glass-product/demo/product.js (MIT). Đơn vị "mm" danh nghĩa; chiều rộng danh nghĩa mỗi vật = W0 (film.js đặt theo pixel màn hình).
import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
export const AURA_A = new THREE.Color('#62dcff'), AURA_B = new THREE.Color('#a98bff');   // xanh băng → tím nhạt: họ màu DUY NHẤT, chỉ cho ánh sáng
export function glass(o = {}) {
  return new THREE.MeshPhysicalMaterial(Object.assign({ color: '#ffffff', metalness: 0, roughness: .015, transmission: 1, thickness: 3, ior: 1.52, dispersion: 5, attenuationColor: new THREE.Color('#f3f8fb'), attenuationDistance: 160, specularIntensity: 1, envMapIntensity: 1.25 }, o));
}
export const frosted = (o = {}) => glass(Object.assign({ color: '#eef2f5', transmission: .82, roughness: .4, thickness: 7, dispersion: 1.5, envMapIntensity: 1.1 }, o));
export const metal = (color, rough, o = {}) => new THREE.MeshPhysicalMaterial(Object.assign({ color, metalness: 1, roughness: rough, envMapIntensity: 1.2 }, o));
function canvasTex(w, h, draw) { const c = document.createElement('canvas'); c.width = w; c.height = h; draw(c.getContext('2d'), w, h); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t; }
const WHITE = canvasTex(2, 2, g => { g.fillStyle = '#fff'; g.fillRect(0, 0, 2, 2); });
// ống dẫn sáng: acrylic đen bóng + xung sao-chổi chạy theo uv.x. pulses: [{p, w, a, h}] (p vị trí 0..1, w bề rộng (dấu = chiều đi), a cường độ, h pha hue)
export function guideMat(wrap) {
  const m = new THREE.MeshPhysicalMaterial({ color: '#15181b', roughness: .08, metalness: 0, clearcoat: 1, clearcoatRoughness: .05, emissive: '#ffffff', emissiveMap: WHITE, envMapIntensity: 1.4 });
  const U = { uP: { value: Array.from({ length: 8 }, () => new THREE.Vector4(0, .1, 0, 0)) }, uBase: { value: .02 }, uA: { value: AURA_A }, uB: { value: AURA_B }, uWrap: { value: wrap ? 1 : 0 } };
  m.userData.U = U;
  m.onBeforeCompile = sh => {
    Object.assign(sh.uniforms, U);
    sh.fragmentShader = sh.fragmentShader.replace('#include <common>', `#include <common>
      uniform vec4 uP[8]; uniform float uBase, uWrap; uniform vec3 uA, uB;`)
      .replace('#include <emissivemap_fragment>', `{
        float x = vEmissiveMapUv.x; vec3 acc = uA * uBase;
        for (int i = 0; i < 8; i++) { vec4 P = uP[i]; if (P.z <= 0.) continue;
          float d = x - P.x; if (uWrap > .5) d = fract(d + .5) - .5;
          float w = abs(P.y), s = sign(P.y + 1e-6), a = d * s;
          float head = exp(-a * a / (w * w * .25)), tail = a < 0. ? exp(a / (w * 4.)) * .55 : 0.;
          float k = max(head, tail);
          acc += (mix(uA, uB, P.w + (1. - head) * .25) * k + vec3(head * head * head * .35)) * P.z; }
        totalEmissiveRadiance = acc; }`);
  };
  m.customProgramCacheKey = () => 'guide' + (wrap ? 1 : 0);
  return m;
}
export function setPulses(mat, list, base = .02) { const U = mat.userData.U; U.uBase.value = base; for (let i = 0; i < 8; i++) { const p = list[i]; U.uP.value[i].set(p ? p.p : 0, p ? p.w : .1, p ? p.a : 0, p ? p.h : 0); } }
const line = pts => new THREE.CatmullRomCurve3(pts.map(p => new THREE.Vector3(...p)), false, 'centripetal');
const keep = o => { o.traverse(m => { if (m.isMesh) m.frustumCulled = false; }); return o; };

// —— Hash: khối thuỷ tinh ĐẶC, KÍN (không cửa, không lỗ khoá). Một ống sáng xuyên qua từ trái sang phải; ruột là vật đục (kim loại + acrylic) nên nhìn xuyên kính thấy rõ. ——
export function makeHash() {
  const root = new THREE.Group(), body = new THREE.Group(); root.add(body);
  const gm = glass({ thickness: 70, side: THREE.DoubleSide, dispersion: 6 });
  body.add(new THREE.Mesh(new RoundedBoxGeometry(100, 100, 100, 8, 9), gm));
  const gd = guideMat(false);
  body.add(new THREE.Mesh(new THREE.TubeGeometry(line([[-78, 0, 0], [-52, 0, 0], [-34, 20, 12], [-8, -22, -12], [14, 18, 14], [36, -14, -10], [52, 0, 0], [78, 0, 0]]), 220, 3.6, 10), gd));
  const chrome = metal('#dfe3e8', .14);
  [[-30, -26, 20], [24, 28, -22], [-6, 6, -30], [34, -30, 18], [-38, 30, -14]].forEach(([x, y, z], i) => { const m = new THREE.Mesh(new THREE.OctahedronGeometry(7 + (i % 3) * 1.2), chrome); m.position.set(x, y, z); m.rotation.set(i * .9, i * 1.3, i * .5); body.add(m); });
  [[0, 36, 0, .6], [0, -36, 0, -.4]].forEach(([x, y, z, r]) => { const b = new THREE.Mesh(new THREE.BoxGeometry(70, 3, 3), metal('#8d9399', .3)); b.position.set(x, y, z); b.rotation.z = r * .15; body.add(b); });
  keep(root); return { root, body, guide: gd, glass: gm, W0: 100 };
}
// —— Encryption: hộp thuỷ tinh MỜ có khe key trên mặt trên. clear 0→1 = "frost to clear" (roughness, transmission, tint về trong suốt). Ruột đục: lõi sáng cool-white mờ + cuộn ống sáng + khối chrome. ——
export function makeEnc() {
  const root = new THREE.Group(), body = new THREE.Group(); root.add(body);
  const fm = frosted({ thickness: 16, side: THREE.DoubleSide, roughness: .42, transmission: .86 });
  body.add(new THREE.Mesh(new RoundedBoxGeometry(110, 92, 92, 8, 9), fm));
  const glowMat = new THREE.MeshBasicMaterial({ color: new THREE.Color('#dff3ff') });
  const core = new THREE.Mesh(new THREE.SphereGeometry(15, 40, 24), glowMat); body.add(core);
  const gd = guideMat(false), pts = []; for (let i = 0; i <= 80; i++) { const u = i / 80, a = u * Math.PI * 6; pts.push([Math.cos(a) * (30 + 4 * Math.sin(u * 9)), (u - .5) * 56, Math.sin(a) * (30 + 4 * Math.sin(u * 9))]); }
  body.add(new THREE.Mesh(new THREE.TubeGeometry(line(pts), 400, 2.8, 8), gd));
  const cube = new THREE.Mesh(new THREE.BoxGeometry(17, 17, 17), metal('#e6e9ec', .1)); cube.rotation.set(.5, .7, .2); cube.position.set(0, -22, 0); body.add(cube);
  const slot = new THREE.Mesh(new RoundedBoxGeometry(30, 3, 10, 2, 1.2), new THREE.MeshPhysicalMaterial({ color: '#07080a', roughness: .3, metalness: .6, clearcoat: 1 })); slot.position.set(0, 46.2, 0); body.add(slot);
  for (const sx of [-1, 1]) { const p = new THREE.Mesh(new THREE.BoxGeometry(8, 2.4, 14), metal('#c7ccd2', .2)); p.position.set(sx * 25, 46.4, 0); body.add(p); }
  const set = (c, glow = 1) => { fm.roughness = .42 + (.02 - .42) * c; fm.transmission = .86 + (1 - .86) * c; fm.thickness = 16 + (6 - 16) * c; fm.dispersion = 1.5 + 3.5 * c; fm.color.set('#eef2f5').lerp(new THREE.Color('#ffffff'), c); glowMat.color.set('#dff3ff').multiplyScalar(glow); };
  set(0); keep(root); return { root, body, guide: gd, fm, set, slotY: 46.2, W0: 110, H0: 92 };
}
// —— Key: kim loại (chrome) — gốc toạ độ ở ĐẦU key (đầu chìa), thân dọc theo +y, tay cầm (vành) ở trên. teeth = chiều dài các răng (mẫu khác nhau → key khác nhau) ——
export function makeKey(teeth) {
  const root = new THREE.Group(), body = new THREE.Group(); root.add(body);
  const m = metal('#e1e5ea', .14), shaft = new THREE.Mesh(new RoundedBoxGeometry(6, 44, 6, 2, 1.2), m); shaft.position.y = 22; body.add(shaft);
  teeth.forEach((L, i) => { const t = new THREE.Mesh(new RoundedBoxGeometry(L, 5, 6, 2, 1), m); t.position.set(3 + L / 2 - .5, 5 + i * 9, 0); body.add(t); });
  const bow = new THREE.Mesh(new THREE.TorusGeometry(10, 3, 20, 48), m); bow.position.y = 44 + 10; body.add(bow);
  keep(root); return { root, body, W0: 60 };
}
// —— Base64: tấm kính TRONG SUỐT hoàn toàn (nhìn xuyên được) trên một thanh kim loại mảnh ——
export function makePlate() {
  const root = new THREE.Group(), body = new THREE.Group(); root.add(body);
  const gm = glass({ thickness: 34, side: THREE.DoubleSide, dispersion: 10, attenuationDistance: 400 });
  body.add(new THREE.Mesh(new RoundedBoxGeometry(130, 90, 16, 6, 5), gm));
  for (const y of [-26, 0, 26]) { const b = new THREE.Mesh(new THREE.BoxGeometry(210, 3.2, 2), new THREE.MeshBasicMaterial({ color: new THREE.Color(.55, .6, .7) })); b.position.set(0, y, -24); body.add(b); }   // thanh sáng đục phía sau: lộ ra cả hai bên tấm → nhìn xuyên được
  const rail = new THREE.Mesh(new RoundedBoxGeometry(150, 4, 12, 2, 1.5), metal('#c9cdd2', .18)); rail.position.y = -48; body.add(rail);
  keep(root); return { root, body, glass: gm, W0: 130 };
}
export function makeOrb(r = 1) { const m = new THREE.Mesh(new THREE.SphereGeometry(r, 24, 16), new THREE.MeshBasicMaterial({ color: new THREE.Color(3, 3, 3) })); m.frustumCulled = false; return m; }
export function makeBar() { const m = new THREE.Mesh(new THREE.CapsuleGeometry(1.1, 9, 4, 12), new THREE.MeshBasicMaterial({ color: new THREE.Color(3, 3, 3) })); m.rotation.z = Math.PI / 2; const g = new THREE.Group(); g.add(m); g.frustumCulled = false; return g; }
