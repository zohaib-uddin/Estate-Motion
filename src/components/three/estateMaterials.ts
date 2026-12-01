import * as THREE from 'three';

export interface EstateMaterialPalette {
  limestoneWall: THREE.MeshStandardMaterial;
  accentStone: THREE.MeshStandardMaterial;
  interiorWall: THREE.MeshStandardMaterial;
  ceilingPlaster: THREE.MeshStandardMaterial;
  oakFloor: THREE.MeshStandardMaterial;
  marbleFloor: THREE.MeshStandardMaterial;
  marbleCounter: THREE.MeshStandardMaterial;
  slateRoof: THREE.MeshStandardMaterial;
  paverDriveway: THREE.MeshStandardMaterial;
  lawnGrass: THREE.MeshStandardMaterial;
  poolTile: THREE.MeshStandardMaterial;
  poolWaterMat: THREE.ShaderMaterial;
  walnutWood: THREE.MeshStandardMaterial;
  brushedBrass: THREE.MeshStandardMaterial;
  darkSteel: THREE.MeshStandardMaterial;
  chromeMetal: THREE.MeshStandardMaterial;
  glassWindow: THREE.MeshPhysicalMaterial;
  boucleFabric: THREE.MeshStandardMaterial;
  linenDark: THREE.MeshStandardMaterial;
  linenGold: THREE.MeshStandardMaterial;
  ceramicWhite: THREE.MeshStandardMaterial;
  warmEmissive: THREE.MeshStandardMaterial;
  poolGlowEmissive: THREE.MeshStandardMaterial;
  carBodyObsidian: THREE.MeshPhysicalMaterial;
  carBodySilver: THREE.MeshPhysicalMaterial;
  tireRubber: THREE.MeshStandardMaterial;
  dispose: () => void;
}

function makeCanvas(size: number): [HTMLCanvasElement, CanvasRenderingContext2D] {
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d')!;
  return [canvas, ctx];
}

function finalizeTexture(
  canvas: HTMLCanvasElement,
  repeatX: number,
  repeatY: number,
  aniso: number,
  disposables: { dispose: () => void }[]
): THREE.CanvasTexture {
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(repeatX, repeatY);
  tex.anisotropy = aniso;
  disposables.push(tex);
  return tex;
}

export function createEstateMaterials(
  renderer: THREE.WebGLRenderer,
  isSoftwareGl: boolean
): EstateMaterialPalette {
  const disposables: { dispose: () => void }[] = [];
  const aniso = isSoftwareGl ? 1 : Math.min(renderer.capabilities.getMaxAnisotropy(), 8);
  const track = <T extends { dispose: () => void }>(item: T): T => {
    disposables.push(item);
    return item;
  };

  // 1. Warm New York Limestone & Ashlar Stone Facade Texture
  const [limeC, limeCtx] = makeCanvas(512);
  limeCtx.fillStyle = '#ddd7cb';
  limeCtx.fillRect(0, 0, 512, 512);
  for (let row = 0; row < 8; row++) {
    const y = row * 64;
    const offset = row % 2 === 0 ? 0 : 64;
    for (let col = -1; col < 5; col++) {
      const x = col * 128 + offset;
      const shade = 212 + ((row * 7 + col * 13) % 14);
      limeCtx.fillStyle = `rgb(${shade}, ${shade - 5}, ${shade - 14})`;
      limeCtx.fillRect(x + 2, y + 2, 124, 60);
    }
    limeCtx.fillStyle = 'rgba(130, 122, 108, 0.35)';
    limeCtx.fillRect(0, y, 512, 2);
  }
  const limestoneTex = finalizeTexture(limeC, 5, 3, aniso, disposables);

  // 2. White Oak Wide-Plank Hardwood Texture
  const [oakC, oakCtx] = makeCanvas(512);
  oakCtx.fillStyle = '#a47a51';
  oakCtx.fillRect(0, 0, 512, 512);
  for (let p = 0; p < 8; p++) {
    const y = p * 64;
    const tone = (p % 3) * 10 - 10;
    oakCtx.fillStyle = `rgb(${164 + tone}, ${122 + tone}, ${82 + Math.floor(tone * 0.7)})`;
    oakCtx.fillRect(0, y + 1, 512, 62);
    // Subtle grain streaks
    oakCtx.fillStyle = 'rgba(78, 52, 28, 0.16)';
    for (let g = 0; g < 18; g++) {
      const gy = y + 4 + ((g * 19 + p * 7) % 54);
      oakCtx.fillRect((g * 37) % 420, gy, 90 + (g % 5) * 30, 1.5);
    }
    oakCtx.fillStyle = 'rgba(55, 36, 20, 0.45)';
    oakCtx.fillRect(0, y, 512, 2);
  }
  const oakTex = finalizeTexture(oakC, 5, 5, aniso, disposables);

  // 3. Calacatta Gold Marble Texture
  const [marC, marCtx] = makeCanvas(512);
  marCtx.fillStyle = '#f3f0ea';
  marCtx.fillRect(0, 0, 512, 512);
  marCtx.strokeStyle = 'rgba(182, 154, 112, 0.45)';
  marCtx.lineWidth = 2.5;
  for (let v = 0; v < 9; v++) {
    marCtx.beginPath();
    let vx = (v * 68) % 512;
    let vy = 0;
    marCtx.moveTo(vx, vy);
    for (let s = 1; s <= 8; s++) {
      vx += Math.sin(s * 1.4 + v) * 32;
      vy = s * 64;
      marCtx.lineTo(vx, vy);
    }
    marCtx.stroke();
  }
  marCtx.strokeStyle = 'rgba(155, 152, 146, 0.25)';
  marCtx.lineWidth = 1.5;
  for (let g = 0; g < 4; g++) {
    marCtx.strokeRect(g * 128, 0, 128, 512);
    marCtx.strokeRect(0, g * 128, 512, 128);
  }
  const marbleTex = finalizeTexture(marC, 3, 3, aniso, disposables);

  // 4. Slate Shingle Roof Texture
  const [roofC, roofCtx] = makeCanvas(512);
  roofCtx.fillStyle = '#262b34';
  roofCtx.fillRect(0, 0, 512, 512);
  for (let r = 0; r < 16; r++) {
    const y = r * 32;
    for (let c = 0; c < 8; c++) {
      const x = c * 64 + (r % 2) * 32;
      const v = 34 + ((r * 5 + c * 11) % 16);
      roofCtx.fillStyle = `rgb(${v}, ${v + 4}, ${v + 12})`;
      roofCtx.fillRect(x + 1, y + 1, 62, 30);
    }
  }
  const roofTex = finalizeTexture(roofC, 6, 4, aniso, disposables);

  // 5. Cobblestone / Motor Court Paver Texture
  const [pavC, pavCtx] = makeCanvas(512);
  pavCtx.fillStyle = '#534f4a';
  pavCtx.fillRect(0, 0, 512, 512);
  for (let r = 0; r < 16; r++) {
    const y = r * 32;
    const off = (r % 2) * 32;
    for (let c = -1; c < 9; c++) {
      const x = c * 64 + off;
      const tone = 92 + ((r * 13 + c * 7) % 24);
      pavCtx.fillStyle = `rgb(${tone + 6}, ${tone + 2}, ${tone - 5})`;
      pavCtx.fillRect(x + 2, y + 2, 60, 28);
    }
  }
  const paverTex = finalizeTexture(pavC, 8, 8, aniso, disposables);

  // 6. Rich Landscaped Lawn Grass Texture
  const [grsC, grsCtx] = makeCanvas(512);
  grsCtx.fillStyle = '#38572c';
  grsCtx.fillRect(0, 0, 512, 512);
  for (let i = 0; i < 4200; i++) {
    const gx = (i * 73) % 512;
    const gy = (i * 137) % 512;
    const gShade = 72 + (i % 34);
    grsCtx.fillStyle = `rgb(${Math.floor(gShade * 0.52)}, ${gShade}, ${Math.floor(gShade * 0.4)})`;
    grsCtx.fillRect(gx, gy, 3, 5);
  }
  const grassTex = finalizeTexture(grsC, 22, 22, aniso, disposables);

  // 7. Pool Ceramic Mosaic Tile Texture
  const [poolC, poolCtx] = makeCanvas(256);
  poolCtx.fillStyle = '#0d698b';
  poolCtx.fillRect(0, 0, 256, 256);
  for (let y = 0; y < 16; y++) {
    for (let x = 0; x < 16; x++) {
      const b = 128 + ((x * 11 + y * 7) % 45);
      poolCtx.fillStyle = `rgb(18, ${Math.floor(b * 0.72)}, ${b})`;
      poolCtx.fillRect(x * 16 + 1, y * 16 + 1, 14, 14);
    }
  }
  const poolTileTex = finalizeTexture(poolC, 6, 3, aniso, disposables);

  // Animated Realistic Pool Water Shader (caustics + Fresnel sky reflection)
  const poolWaterMat = track(
    new THREE.ShaderMaterial({
      uniforms: {
        uTime: { value: 0 },
        uDeepColor: { value: new THREE.Color('#094a66') },
        uShallowColor: { value: new THREE.Color('#27a8c9') },
        uSkyReflect: { value: new THREE.Color('#f4c486') },
      },
      vertexShader: `
        uniform float uTime;
        varying vec2 vUv;
        varying vec3 vWorldPos;
        void main() {
          vUv = uv;
          vec3 pos = position;
          pos.z += sin(pos.x * 1.4 + uTime * 1.8) * 0.035 + cos(pos.y * 1.9 + uTime * 1.4) * 0.03;
          vec4 wp = modelMatrix * vec4(pos, 1.0);
          vWorldPos = wp.xyz;
          gl_Position = projectionMatrix * viewMatrix * wp;
        }
      `,
      fragmentShader: `
        uniform float uTime;
        uniform vec3 uDeepColor;
        uniform vec3 uShallowColor;
        uniform vec3 uSkyReflect;
        varying vec2 vUv;
        varying vec3 vWorldPos;

        void main() {
          float w1 = sin(vWorldPos.x * 2.2 + uTime * 1.6) * cos(vWorldPos.z * 2.4 - uTime * 1.2);
          float w2 = sin((vWorldPos.x + vWorldPos.z) * 3.8 - uTime * 2.1);
          float caustic = smoothstep(0.35, 0.95, (w1 + w2) * 0.5 + 0.5);

          vec3 base = mix(uDeepColor, uShallowColor, 0.45 + 0.35 * caustic);
          float sparkle = pow(max(caustic, 0.0), 4.0) * 0.42;
          vec3 col = base + uSkyReflect * sparkle + vec3(0.08, 0.38, 0.52) * 0.28;
          gl_FragColor = vec4(col, 0.84);
        }
      `,
      transparent: true,
    })
  );

  const limestoneWall = track(
    new THREE.MeshStandardMaterial({
      map: limestoneTex,
      roughness: 0.78,
      metalness: 0.04,
    })
  );

  const accentStone = track(
    new THREE.MeshStandardMaterial({
      color: '#5a564f',
      map: limestoneTex,
      roughness: 0.85,
      metalness: 0.06,
    })
  );

  const interiorWall = track(
    new THREE.MeshStandardMaterial({
      color: '#f2eee6',
      roughness: 0.82,
      metalness: 0.02,
    })
  );

  const ceilingPlaster = track(
    new THREE.MeshStandardMaterial({
      color: '#faf8f4',
      roughness: 0.9,
      metalness: 0.0,
    })
  );

  const oakFloor = track(
    new THREE.MeshStandardMaterial({
      map: oakTex,
      roughness: 0.42,
      metalness: 0.05,
    })
  );

  const marbleFloor = track(
    new THREE.MeshStandardMaterial({
      map: marbleTex,
      roughness: 0.16,
      metalness: 0.08,
    })
  );

  const marbleCounter = track(
    new THREE.MeshStandardMaterial({
      map: marbleTex,
      roughness: 0.14,
      metalness: 0.06,
    })
  );

  const slateRoof = track(
    new THREE.MeshStandardMaterial({
      map: roofTex,
      roughness: 0.68,
      metalness: 0.15,
    })
  );

  const paverDriveway = track(
    new THREE.MeshStandardMaterial({
      map: paverTex,
      roughness: 0.86,
      metalness: 0.04,
    })
  );

  const lawnGrass = track(
    new THREE.MeshStandardMaterial({
      map: grassTex,
      roughness: 0.95,
      metalness: 0.0,
    })
  );

  const poolTile = track(
    new THREE.MeshStandardMaterial({
      map: poolTileTex,
      roughness: 0.25,
      metalness: 0.1,
    })
  );

  const walnutWood = track(
    new THREE.MeshStandardMaterial({
      color: '#4b311e',
      roughness: 0.36,
      metalness: 0.08,
    })
  );

  const brushedBrass = track(
    new THREE.MeshStandardMaterial({
      color: '#d4af37',
      roughness: 0.22,
      metalness: 0.92,
    })
  );

  const darkSteel = track(
    new THREE.MeshStandardMaterial({
      color: '#1e2229',
      roughness: 0.35,
      metalness: 0.82,
    })
  );

  const chromeMetal = track(
    new THREE.MeshStandardMaterial({
      color: '#dfe4ea',
      roughness: 0.12,
      metalness: 0.96,
    })
  );

  const glassWindow = track(
    new THREE.MeshPhysicalMaterial({
      color: '#b8d7e8',
      roughness: 0.06,
      metalness: 0.05,
      transmission: isSoftwareGl ? 0 : 0.72,
      transparent: true,
      opacity: isSoftwareGl ? 0.32 : 0.92,
      ior: 1.5,
      reflectivity: 0.9,
      depthWrite: false,
    })
  );

  const boucleFabric = track(
    new THREE.MeshStandardMaterial({
      color: '#e6dfd3',
      roughness: 0.92,
      metalness: 0.0,
    })
  );

  const linenDark = track(
    new THREE.MeshStandardMaterial({
      color: '#2e3642',
      roughness: 0.88,
      metalness: 0.02,
    })
  );

  const linenGold = track(
    new THREE.MeshStandardMaterial({
      color: '#b8944c',
      roughness: 0.78,
      metalness: 0.08,
    })
  );

  const ceramicWhite = track(
    new THREE.MeshStandardMaterial({
      color: '#f8fafc',
      roughness: 0.18,
      metalness: 0.06,
    })
  );

  const warmEmissive = track(
    new THREE.MeshStandardMaterial({
      color: '#fff1d0',
      emissive: new THREE.Color('#ffbe5c'),
      emissiveIntensity: 2.2,
      roughness: 0.3,
    })
  );

  const poolGlowEmissive = track(
    new THREE.MeshStandardMaterial({
      color: '#7ef3ff',
      emissive: new THREE.Color('#27d7ef'),
      emissiveIntensity: 1.8,
      roughness: 0.2,
    })
  );

  const carBodyObsidian = track(
    new THREE.MeshPhysicalMaterial({
      color: '#151920',
      roughness: 0.18,
      metalness: 0.75,
      clearcoat: 1.0,
      clearcoatRoughness: 0.08,
    })
  );

  const carBodySilver = track(
    new THREE.MeshPhysicalMaterial({
      color: '#b7c0c9',
      roughness: 0.2,
      metalness: 0.85,
      clearcoat: 1.0,
      clearcoatRoughness: 0.1,
    })
  );

  const tireRubber = track(
    new THREE.MeshStandardMaterial({
      color: '#191a1d',
      roughness: 0.88,
      metalness: 0.05,
    })
  );

  return {
    limestoneWall,
    accentStone,
    interiorWall,
    ceilingPlaster,
    oakFloor,
    marbleFloor,
    marbleCounter,
    slateRoof,
    paverDriveway,
    lawnGrass,
    poolTile,
    poolWaterMat,
    walnutWood,
    brushedBrass,
    darkSteel,
    chromeMetal,
    glassWindow,
    boucleFabric,
    linenDark,
    linenGold,
    ceramicWhite,
    warmEmissive,
    poolGlowEmissive,
    carBodyObsidian,
    carBodySilver,
    tireRubber,
    dispose: () => {
      disposables.forEach((d) => d.dispose());
    },
  };
}
