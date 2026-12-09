// Renderer, light, the paper board, printed decals. The key light and its shadow camera never follow the camera (STYLE.md §6).
import * as THREE from 'three';
import { PAL, groundOf } from './palette.js';

export const W = 1080, H = 1920;
export const BOARD = { w: 7.8, d: 15, px: 200 };      // world units; px per unit for the printed texture
export function makeStage(canvas) {
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, preserveDrawingBuffer: true });
  renderer.setPixelRatio(1.5); renderer.setSize(W, H, false); canvas.style.width = W + 'px'; canvas.style.height = H + 'px';
  renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  renderer.toneMapping = THREE.NeutralToneMapping; renderer.toneMappingExposure = 1.08; renderer.outputColorSpace = THREE.SRGBColorSpace;
  const scene = new THREE.Scene(); scene.background = new THREE.Color(PAL.hazeOpen); scene.fog = new THREE.Fog(PAL.hazeOpen, 30, 52);
  const camera = new THREE.PerspectiveCamera(38, W / H, .5, 80);
  // light: warm key front-left above, cool rim from behind, soft fill; the shadow camera is fixed for the whole film
  const key = new THREE.DirectionalLight('#FFF4E6', 2.8); key.position.set(-6, 14, 8); key.target.position.set(0, 0, 0); key.castShadow = true;
  key.shadow.mapSize.set(2048, 2048); const sc = key.shadow.camera; sc.left = -7; sc.right = 7; sc.top = 9; sc.bottom = -9; sc.near = 1; sc.far = 40; key.shadow.bias = -.0004; key.shadow.radius = 4; key.shadow.normalBias = .02;
  scene.add(key, key.target);
  const rim = new THREE.DirectionalLight('#F3F6FF', 1.3); rim.position.set(5, 6, -12); scene.add(rim);
  scene.add(new THREE.HemisphereLight('#FFF8EC', '#E2D9C9', .85));
  // floor under the board catches the shadows
  const floor = new THREE.Mesh(new THREE.PlaneGeometry(90, 90).rotateX(-Math.PI / 2), new THREE.MeshStandardMaterial({ color: PAL.floor, roughness: 1 })); floor.position.y = -.42; floor.receiveShadow = true; scene.add(floor);
  // the board: a thick rounded slab of warm paper; the grid is printed in the top texture
  const { w, d, px } = BOARD, th = .4;
  const shape = new THREE.Shape(), r = .45, hw = w / 2, hd = d / 2;
  shape.moveTo(-hw + r, -hd); shape.lineTo(hw - r, -hd); shape.quadraticCurveTo(hw, -hd, hw, -hd + r); shape.lineTo(hw, hd - r); shape.quadraticCurveTo(hw, hd, hw - r, hd); shape.lineTo(-hw + r, hd); shape.quadraticCurveTo(-hw, hd, -hw, hd - r); shape.lineTo(-hw, -hd + r); shape.quadraticCurveTo(-hw, -hd, -hw + r, -hd);
  const slabGeo = new THREE.ExtrudeGeometry(shape, { depth: th, bevelEnabled: true, bevelThickness: .04, bevelSize: .04, bevelSegments: 3, curveSegments: 12 }); slabGeo.rotateX(Math.PI / 2);   // top face at y = 0 after translate
  const slab = new THREE.Mesh(slabGeo, new THREE.MeshStandardMaterial({ color: '#E3DCCD', roughness: .95 })); slab.position.y = -.045; slab.receiveShadow = true; slab.castShadow = true; scene.add(slab);
  const cv = document.createElement('canvas'); cv.width = Math.round(w * px); cv.height = Math.round(d * px); const g = cv.getContext('2d');
  g.fillStyle = PAL.board; g.fillRect(0, 0, cv.width, cv.height);
  // paper grain
  let s = 7; const rnd = () => (s = (s * 1664525 + 1013904223) >>> 0) / 4294967296;
  for (let i = 0; i < 26000; i++) { g.fillStyle = `rgba(${rnd() < .5 ? '120,100,70' : '255,255,255'},${.025 + rnd() * .03})`; g.fillRect(rnd() * cv.width, rnd() * cv.height, 1 + rnd() * 2, 1 + rnd() * 2); }
  const X = u => (u + w / 2) * px, Z = u => (u + d / 2) * px;
  for (let u = -Math.floor(w / 2); u <= Math.floor(w / 2); u++) { g.strokeStyle = u % 5 === 0 ? PAL.gridHeavy : PAL.gridFine; g.lineWidth = u % 5 === 0 ? 3 : 1.6; g.beginPath(); g.moveTo(X(u + .0), 0); g.lineTo(X(u), cv.height); g.stroke(); }
  for (let u = -Math.floor(d / 2); u <= Math.floor(d / 2); u++) { g.strokeStyle = u % 5 === 0 ? PAL.gridHeavy : PAL.gridFine; g.lineWidth = u % 5 === 0 ? 3 : 1.6; g.beginPath(); g.moveTo(0, Z(u)); g.lineTo(cv.width, Z(u)); g.stroke(); }
  g.strokeStyle = PAL.edge; g.lineWidth = 5; g.strokeRect(2.5, 2.5, cv.width - 5, cv.height - 5);
  const board = new THREE.Mesh(new THREE.PlaneGeometry(w, d).rotateX(-Math.PI / 2), new THREE.MeshStandardMaterial({ map: Object.assign(new THREE.CanvasTexture(cv), { anisotropy: 8, colorSpace: THREE.SRGBColorSpace }), roughness: 1 }));
  board.position.y = .002; board.receiveShadow = true; scene.add(board);
  return { renderer, scene, camera, board: { g, cv, X, Z, tex: board.material.map } };
}

// small flat decal plane (printed on the board) from a canvas; draw(g, w, h) paints it
export function decal(w, h, pxPerUnit, draw) {
  const c = document.createElement('canvas'); c.width = Math.round(w * pxPerUnit); c.height = Math.round(h * pxPerUnit);
  const tex = new THREE.CanvasTexture(c); tex.anisotropy = 8; tex.colorSpace = THREE.SRGBColorSpace;
  const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h).rotateX(-Math.PI / 2), new THREE.MeshStandardMaterial({ map: tex, transparent: true, roughness: 1, depthWrite: false }));
  m.position.y = .012; m.receiveShadow = true; m.renderOrder = 2;
  const api = { mesh: m, c, g: c.getContext('2d'), repaint(...a) { api.g.clearRect(0, 0, c.width, c.height); draw(api.g, c.width, c.height, ...a); tex.needsUpdate = true; } };
  return api;
}
export const rr = (g, x, y, w, h, r) => { g.beginPath(); g.moveTo(x + r, y); g.arcTo(x + w, y, x + w, y + h, r); g.arcTo(x + w, y + h, x, y + h, r); g.arcTo(x, y + h, x, y, r); g.arcTo(x, y, x + w, y, r); g.closePath(); };
export { groundOf };
