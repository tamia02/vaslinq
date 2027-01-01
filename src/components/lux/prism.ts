import { MARK_VIOLET, MARK_MINT } from "./brandMark";
import { prismRenderer, transform } from "./prismRenderer";
import * as THREE from "three";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";

export type PrismShape = "knot" | "block" | "crystal" | "ring" | "mark";

// A continuous three-lobed ribbon. Transport each cross-section in the
// radial frame of the knot so the fluting joins seamlessly at the seam.
function ribbon() {
  const path = (t: number) => new THREE.Vector3(
    Math.sin(t) + 2 * Math.sin(2 * t),
    Math.cos(t) - 2 * Math.cos(2 * t),
    -1.05 * Math.sin(3 * t)
  );
  const rows = 320, sides = 88;
  const pos: number[] = [], uv: number[] = [], indices: number[] = [];
  const power = (v: number) => Math.sign(v) * Math.abs(v) ** 0.76;
  for (let i = 0; i <= rows; i++) {
    const t = i / rows * Math.PI * 2;
    const center = path(t);
    const tangent = path(t + 0.001).sub(path(t - 0.001)).normalize();
    const b = tangent.clone().cross(center).normalize();
    const a = b.clone().cross(tangent);
    const twist = 0.52 + 0.68 * Math.cos(3 * t + 1.1);
    a.applyAxisAngle(tangent, twist);
    b.applyAxisAngle(tangent, twist);
    for (let j = 0; j <= sides; j++) {
      const v = j / sides * Math.PI * 2;
      const p = center.clone().addScaledVector(a, 0.78 * power(Math.cos(v)))
        .addScaledVector(b, 0.53 * power(Math.sin(v)));
      pos.push(p.x, p.y, p.z);
      uv.push(i / rows, j / sides);
      const k = i * (sides + 1) + j;
      if (i < rows && j < sides) indices.push(k, k + 1, k + sides + 1, k + sides + 1, k + 1, k + sides + 2);
    }
  }
  const geometry = new THREE.BufferGeometry();
  geometry.setIndex(indices);
  geometry.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3));
  geometry.setAttribute("uv", new THREE.Float32BufferAttribute(uv, 2));
  geometry.computeVertexNormals();
  const normals = geometry.getAttribute("normal");
  const join = (i: number, j: number) => {
    const n = new THREE.Vector3().fromBufferAttribute(normals, i)
      .add(new THREE.Vector3().fromBufferAttribute(normals, j)).normalize();
    normals.setXYZ(i, n.x, n.y, n.z);
    normals.setXYZ(j, n.x, n.y, n.z);
  };
  for (let i = 0; i <= rows; i++) join(i * (sides + 1), i * (sides + 1) + sides);
  for (let j = 0; j <= sides; j++) join(j, rows * (sides + 1) + j);
  return geometry;
}

// Analytic studio reflections keep the polished finish without a large HDR map.
const vertexShader = `#version 300 es
  precision highp float;
  layout(location=0) in vec3 position;
  layout(location=1) in vec3 normal;
  layout(location=2) in vec2 uv;
  uniform mat4 modelViewMatrix, projectionMatrix;
  uniform mat3 normalMatrix;
  out vec3 n, p;
  out vec2 tex;
  void main() {
    n = normalMatrix * normal;
    p = (modelViewMatrix * vec4(position,1.)).xyz;
    tex = uv;
    gl_Position = projectionMatrix * vec4(p,1.);
  }`;
const fragmentShader = `#version 300 es
  precision highp float;
  in vec3 n, p;
  in vec2 tex;
  out vec4 outputColor;
  uniform float bead;
  uniform bool logoTile;
  float strip(float x, float w) { return exp(-pow(abs(x)/w,2.)); }
  void main(){
    vec3 N = normalize(n);
    float f = tex.y*6.2831853*48.;
    float fade = (1.-smoothstep(.65,2.7,fwidth(f))) * (1.-step(.01,bead));
    vec3 T = normalize(dFdy(p)*dFdx(tex.x)-dFdx(p)*dFdy(tex.x));
    N = normalize(N + T * .029 * sin(f) * fade);
    vec3 V = vec3(0.,0.,1.);
    vec3 R = reflect(-V,N);
    float fres = pow(1.-abs(dot(N,V)),2.);
    float h = R.y + .28*R.x + .15*sin(R.z*5.);
    float a = tex.x*6.2831853;
    float tint = .5+.5*cos(a*2.+N.x*1.8+N.y*1.2-.8);
    float mint = smoothstep(.54,.99,cos(a*2.-.25+R.y*.62));
    if(bead>0.){mint=step(1.5,bead);tint=.14;}
    vec3 base = mix(vec3(.29,.066,.96),vec3(.68,.41,1.),tint);
    base = mix(base, vec3(.25,.89,.80), mint);
    vec3 shade = mix(vec3(.055,.012,.27),vec3(.028,.22,.35),mint);
    vec3 color = mix(shade,base,.53+.37*N.y-.15*N.x+.20*R.z);
    color = mix(color,vec3(.96,.94,1.),.43*strip(h-.55,.37)+.32*strip(h+.62,.18));
    color *= 1.-.6*strip(h+.12,.15);
    color = mix(color,base*.39,.6*strip(R.x-.5,.22));
    color += vec3(.8,.87,1.)*(.63*strip(h-.72,.10)+.64*strip(h+.37,.035));
    color += vec3(.9,.95,1.)*(.9*strip(R.x+.72,.105)+.65*strip(R.x-.88,.065))*smoothstep(-.85,.5,R.z);
    color += vec3(.9,.92,1.)*(.58*strip(h-.25,.026)+.52*strip(R.z+.56,.042));
    color += vec3(.36,.28,.62)*strip(R.z+.35,.18);
    color += (.048*cos(f)+.017)*fade;
    color *= .61+.39*smoothstep(-1.35,.84,p.z+12.);
    color = mix(color,vec3(.92,.92,1.),.89*fres);
    if (logoTile) {
      vec3 glass = mix(vec3(.42,.15,.81),vec3(.13,.78,.66),mint);
      float face = .78 + .13 * p.y + .08 * sin(3.*p.x + 2.*p.y);
      color = mix(glass * face, clamp(color,0.,1.),.29 + .6 * fres);
      color += .32*strip(p.y+.44*p.x-.46,.21);
    }
    outputColor=vec4(color,1.);
  }`;

export function createPrism(canvas: HTMLCanvasElement | OffscreenCanvas, shape: PrismShape = "knot") {
  const renderer = prismRenderer(canvas, vertexShader, fragmentShader);
  const knot = transform();
  const mesh = (geometry: THREE.BufferGeometry, tint: number) => ({ ...transform(), geometry, tint });
  const parts: ReturnType<typeof mesh>[] = [];
  function part(geometry: THREE.BufferGeometry, tint = 0) {
    const item = mesh(geometry, tint);
    parts.push(item);
    return item;
  }
  if (shape === "mark") {
    // The approved mark consists of closed, straight-edged polygons in a 48-unit viewBox.
    [MARK_VIOLET, MARK_MINT].forEach((path, side) => {
      for (const polygon of path.split("M").slice(1)) {
        const points = polygon.replace("z","").split(" ").map(Number);
        const tile = new THREE.Shape();
        for (let i = 0; i < points.length; i += 2) {
          const x = (points[i] - 24) * .18, y = (24 - points[i+1]) * .18;
          if (i) tile.lineTo(x, y);
          else tile.moveTo(x, y);
        }
        tile.closePath();
        const geometry = new THREE.ExtrudeGeometry(tile, {
          depth: .72, bevelThickness: .095, bevelSize: .046, bevelSegments: 6,
        });
        geometry.translate(0, 0, -.36);
        part(geometry, side + 1);
      }
    });
  } else if (shape === "block") {
    const layerShape = new RoundedBoxGeometry(4.65, .82, 4.65, 9, .38);
    for (const i of [-1,0,1]) {
      const layer = part(layerShape, i === 0 ? 2 : 1);
      layer.position.y = i * 1.26;
      layer.rotation.y = i * .08;
    }
  } else if (shape === "crystal") {
    [1.1,2.25,4.5,5.8,3.2,1.8,.68].forEach((height,i) => {
      const bar = part(new THREE.CapsuleGeometry(.39, height - .6, 20, 40), i === 2 || i === 5 ? 2 : 1);
      bar.position.x = (i - 3) * 1.03;
    });
  } else if (shape === "ring") {
    const torus = new THREE.TorusGeometry(1.78,.65,72,140);
    for (const i of [-1,1]) {
      const link = part(torus,i === 1 ? 2 : 1);
      link.position.x = i * 1.28;
      link.rotation.x = i * .69;
    }
  } else part(ribbon());
  const [rx,ry,rz] = { mark:[.28,-.45,-.09], knot:[.16,-.23,-.39], block:[.54,-.63,.02], crystal:[.17,-.32,-.15], ring:[.1,-.12,.58] }[shape];
  const sphere = new THREE.SphereGeometry(1, 48, 32);
  const positions = [[-3.45,2.3,.26],[3.48,-2.12,.36],[3.7,1.8,.14]];
  const beads = positions.map(([x,y,size],i)=>{
    const ball = mesh(sphere, i === 1 ? 2 : 1);
    ball.scale.setScalar(size);
    ball.position.set(x,y,.5);
    return ball;
  });
  return {
    resize(size: number) {
      renderer.resize(size);
    },
    draw(time: number, x: number, y: number, scroll = 0, { opening, activity = 0 }: { opening?: number; activity?: number } = {}) {
      knot.rotation.set(rx+Math.sin(time*.53)*.14+y, ry+Math.sin(time*.4)*.24+x, rz+Math.sin(time*.24)*.17,shape === "knot" ? "YXZ" : "ZXY");
      if (shape === "mark") parts.forEach((tile,i) => {
        tile.position.z = Math.sin(i * 2.1) * (scroll * 2.7 + .045 * Math.sin(time));
        if (opening !== undefined) {
          // Stagger the pieces along individual paths, ending at the exact logo coordinates.
          const t = Math.min(1, Math.max(0, (opening - (i % 5) * .018) / .19));
          const loose = (1 - t) ** 3;
          tile.position.x = loose * (i < 5 ? -2 : 2);
          tile.position.y = loose * Math.sin(i * 4) * 3;
          tile.position.z += loose * Math.cos(i) * 4;
          tile.rotation.y = loose * (i % 2 ? 1.3 : -1.3);
        }
      });
      if (shape === "block") parts.forEach((layer,i) => {
        layer.position.y = (i - 1) * (1.26 + activity * .75);
        layer.rotation.y = (i - 1) * (.08 + activity * .52);
      });
      if (shape === "ring") parts.forEach((link,i) => {
        link.rotation.x = i * .69 + activity * (i ? .55 : -.55);
      });
      if (shape === "crystal") parts.forEach((bar,i) => { bar.scale.y = 1 + Math.sin(time*2.4+i+activity*6)*(.14 + activity*.17); });
      knot.position.y = (shape === "knot" ? -.35 : 0)+.08*Math.sin(time*.84);
      beads.forEach((b,i)=>{ b.position.y = positions[i][1]+.14*Math.sin(time+i*2); });
      if (!renderer.begin(knot)) return;
      for (const item of parts) renderer.draw(item, true, shape === "mark");
      for (const bead of beads) renderer.draw(bead, false, false);
    },
    dispose(){
      for (const geometry of new Set(parts.map(part => part.geometry))) geometry.dispose();
      sphere.dispose();
      renderer.dispose();
    }
  };
}
