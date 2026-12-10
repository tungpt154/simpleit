// The Pip: lathe body, tuft, feet, ink face. Opaque flock (STYLE.md §2). Few Pips on screen, so plain meshes (no instancing).
import * as THREE from 'three';
import { PAL, feet, cheekOf } from './palette.js';

const noiseTex = (() => {          // fine "fibre" bump: value noise, tiling
  const n = 256, c = document.createElement('canvas'); c.width = c.height = n; const g = c.getContext('2d'), im = g.createImageData(n, n);
  let s = 12345; const r = () => (s = (s * 1664525 + 1013904223) >>> 0) / 4294967296;
  for (let i = 0; i < n * n; i++) { const v = 128 + (r() - .5) * 120; im.data[i * 4] = im.data[i * 4 + 1] = im.data[i * 4 + 2] = v; im.data[i * 4 + 3] = 255; }
  g.putImageData(im, 0, 0); const t = new THREE.CanvasTexture(c); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(3, 3); t.anisotropy = 4; return t;
})();
const bodyProfile = (() => {       // r, y: wide-based, round-bellied dome, 0.9 tall, 1.07 wide, flat base
  const P = [[0, 0], [.50, 0], [.535, .05], [.545, .2], [.52, .42], [.44, .64], [.3, .8], [.14, .89], [0, .915]];
  const curve = new THREE.SplineCurve(P.map(p => new THREE.Vector2(p[0], p[1])));
  return curve.getPoints(40).map(p => new THREE.Vector2(Math.max(p.x, 0), p.y));
})();
const bodyGeo = new THREE.LatheGeometry(bodyProfile, 56);
const tuftGeo = new THREE.LatheGeometry([[0, 0], [.07, .0], [.075, .08], [.055, .2], [.03, .3], [0, .36]].map(p => new THREE.Vector2(p[0], p[1])), 14);
const feetGeo = new THREE.SphereGeometry(.15, 16, 12);
const eyeGeo = new THREE.SphereGeometry(.07, 16, 12), glintGeo = new THREE.SphereGeometry(.024, 8, 6);
const cheekGeo = new THREE.SphereGeometry(.075, 12, 8);
const mouthGeo = new THREE.TorusGeometry(.05, .011, 8, 20, Math.PI);
const openGeo = new THREE.SphereGeometry(.04, 12, 8);
const browGeo = new THREE.BoxGeometry(.11, .02, .02);
const inkMat = new THREE.MeshStandardMaterial({ color: PAL.ink, roughness: .45 });
const glossMat = new THREE.MeshStandardMaterial({ color: PAL.ink, roughness: .12, metalness: 0 });
const whiteMat = new THREE.MeshBasicMaterial({ color: '#ffffff' });
const shadowTex = (() => { const c = document.createElement('canvas'); c.width = c.height = 128; const g = c.getContext('2d'); const gr = g.createRadialGradient(64, 64, 4, 64, 64, 62); gr.addColorStop(0, 'rgba(60,45,30,.55)'); gr.addColorStop(.55, 'rgba(60,45,30,.28)'); gr.addColorStop(1, 'rgba(60,45,30,0)'); g.fillStyle = gr; g.fillRect(0, 0, 128, 128); return new THREE.CanvasTexture(c); })();
const shadowGeo = new THREE.PlaneGeometry(1, 1).rotateX(-Math.PI / 2);

export class Pip {
  constructor(color) {
    this.color = color; this.root = new THREE.Group(); this.tilt = new THREE.Group(); this.root.add(this.tilt);
    const tint = new THREE.Color(color), pale = tint.clone().lerp(new THREE.Color('#ffffff'), .45);
    this.bodyMat = new THREE.MeshPhysicalMaterial({ color, roughness: .9, metalness: 0, sheen: 1, sheenRoughness: .35, sheenColor: pale, bumpMap: noiseTex, bumpScale: .6 });
    this.body = new THREE.Mesh(bodyGeo, this.bodyMat); this.body.castShadow = true; this.tilt.add(this.body);
    this.tuft = new THREE.Mesh(tuftGeo, this.bodyMat); this.tuft.position.set(.02, .88, 0); this.tuft.rotation.z = -.5; this.tuft.castShadow = true; this.tilt.add(this.tuft);
    const tip = new THREE.Mesh(new THREE.SphereGeometry(.035, 10, 8), this.bodyMat); tip.position.set(0, .36, 0); this.tuft.add(tip);
    this.feetMat = new THREE.MeshStandardMaterial({ color: feet(color), roughness: .9 });
    for (const sx of [-1, 1]) { const f = new THREE.Mesh(feetGeo, this.feetMat); f.scale.set(1, .45, 1.35); f.position.set(sx * .21, .05, .42); f.castShadow = true; this.tilt.add(f); (this.feetL ??= []).push(f); }
    // face
    this.face = new THREE.Group(); this.face.position.y = .5; this.tilt.add(this.face);
    this.eyes = []; this.cheeks = [];
    const cm = new THREE.MeshStandardMaterial({ color: cheekOf(color), roughness: 1 });
    for (const sx of [-1, 1]) {
      const e = new THREE.Mesh(eyeGeo, glossMat); e.scale.set(1, 1.55, .7); e.position.set(sx * .18, .02, .435); this.face.add(e); this.eyes.push(e);
      const g1 = new THREE.Mesh(glintGeo, whiteMat); g1.position.set(-.02, .05, .06); e.add(g1); const g2 = new THREE.Mesh(glintGeo, whiteMat); g2.scale.setScalar(.5); g2.position.set(.025, -.045, .06); e.add(g2);
      const ch = new THREE.Mesh(cheekGeo, cm); ch.scale.set(1, .6, .3); ch.position.set(sx * .32, -.1, .365); ch.rotation.y = sx * .8; this.face.add(ch); this.cheeks.push(ch);
      const b = new THREE.Mesh(browGeo, inkMat); b.position.set(sx * .18, .18, .435); b.visible = false; this.face.add(b); (this.brows ??= []).push(b);
    }
    this.mouth = new THREE.Mesh(mouthGeo, inkMat); this.mouth.position.set(0, -.07, .49); this.mouth.rotation.z = Math.PI; this.face.add(this.mouth);
    this.mouthO = new THREE.Mesh(openGeo, inkMat); this.mouthO.position.set(0, -.09, .49); this.mouthO.scale.set(1, 1.2, .4); this.mouthO.visible = false; this.face.add(this.mouthO);
    this.shadow = new THREE.Mesh(shadowGeo, new THREE.MeshBasicMaterial({ map: shadowTex, transparent: true, depthWrite: false, opacity: .9 })); this.shadow.scale.set(1.9, 1, 1.9); this.shadow.position.y = .004; this.shadow.renderOrder = 1; this.root.add(this.shadow);
    this.set({});
  }
  // pose: x,z,yaw (rad, 0 = facing +z, the camera), hop (0..1 height factor), breathe phase, expr, blink (0 open..1 shut), look (rad head yaw offset), spent (0..1 grey), lean
  set(p) {
    const { x = 0, z = 0, yaw = 0, hop = 0, ph = 0, expr = 'neutral', blink = 0, lean = 0, spent = 0, squash = 0, still = false } = p;
    this.root.position.set(x, 0, z); this.root.rotation.y = yaw;
    const br = still ? 0 : Math.sin(ph) * .02, sq = squash + br;
    this.tilt.scale.set(1 + sq * .6, 1 - sq, 1 + sq * .6); this.tilt.position.y = Math.max(0, hop) * .38; this.tilt.rotation.x = lean;
    this.shadow.scale.set(1.9 - hop * .35, 1, 1.9 - hop * .35); this.shadow.material.opacity = .9 - hop * .3;
    const open = 1 - Math.max(blink, expr === 'sleepy' ? .8 : 0);
    for (const e of this.eyes) e.scale.y = Math.max(.12, 1.55 * open) * (expr === 'surprised' ? 1.15 : 1);
    const mouth = { neutral: [.7, 0, Math.PI], happy: [1.1, 0, Math.PI], sleepy: [.5, 0, Math.PI], sad: [.9, 0, 0], determined: [.8, 0, Math.PI], surprised: [0, 1, 0] }[expr] || [.7, 0, Math.PI];
    this.mouth.visible = mouth[0] > 0; this.mouth.scale.setScalar(mouth[0] || 1); this.mouth.rotation.z = mouth[2]; this.mouth.position.y = expr === 'sad' ? -.1 : -.07; this.mouthO.visible = !!mouth[1];
    const brow = expr === 'determined' ? -1 : expr === 'sad' ? 1 : 0;
    this.brows.forEach((b, i) => { b.visible = brow !== 0; b.rotation.z = (i ? 1 : -1) * brow * -.35; b.position.y = brow < 0 ? .16 : .19; });
    const col = new THREE.Color(this.color).lerp(new THREE.Color(PAL.spent), spent); this.bodyMat.color.copy(col);
  }
  headTop() { return this.root.localToWorld(new THREE.Vector3(0, 1.0 + (this.tilt.position.y), 0)); }
}
