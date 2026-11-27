import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import { LOCAL_ASSETS } from '../data/assets';

interface HeroThreeSceneProps {
  progress: number; // 0 to 1 scroll progress
}

// Pre-allocated scratch vectors for zero-GC animation loop
const _camTargetPos = new THREE.Vector3();
const _camTargetLook = new THREE.Vector3();
const _dronePos = new THREE.Vector3();
const _droneLook = new THREE.Vector3();
const _dummy = new THREE.Object3D();
const _color = new THREE.Color();

export const HeroThreeScene: React.FC<HeroThreeSceneProps> = ({ progress }) => {
  const mountRef = useRef<HTMLDivElement | null>(null);
  const progressRef = useRef<number>(progress);
  const [webglFailed, setWebglFailed] = useState<boolean>(false);
  const [reducedMotion, setReducedMotion] = useState<boolean>(false);

  useEffect(() => {
    progressRef.current = progress;
  }, [progress]);

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    setReducedMotion(mq.matches);
    if (mq.matches) return;

    const container = mountRef.current;
    if (!container) return;

    // Probe for Software WebGL (SwiftShader/llvmpipe) to pace rendering cleanly
    const isSoftwareGl = (() => {
      try {
        const probe = document.createElement('canvas');
        const gl = probe.getContext('webgl2') || probe.getContext('webgl');
        if (!gl) return true;
        const ext = gl.getExtension('WEBGL_debug_renderer_info');
        const param = ext ? ext.UNMASKED_RENDERER_WEBGL : gl.RENDERER;
        const gpu = String(gl.getParameter(param) || '');
        gl.getExtension('WEBGL_lose_context')?.loseContext();
        return /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(gpu);
      } catch {
        return true;
      }
    })();

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: !isSoftwareGl,
        powerPreference: 'high-performance',
        alpha: false,
      });
    } catch {
      setWebglFailed(true);
      return;
    }

    const width = container.clientWidth || window.innerWidth;
    const height = container.clientHeight || window.innerHeight;

    renderer.setSize(width, height);
    renderer.setPixelRatio(isSoftwareGl ? 1 : Math.min(window.devicePixelRatio, 2));
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.15;
    renderer.shadowMap.enabled = !isSoftwareGl;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;

    const canvas = renderer.domElement;
    canvas.style.width = '100%';
    canvas.style.height = '100%';
    canvas.style.display = 'block';
    container.innerHTML = '';
    container.appendChild(canvas);

    const onContextLost = (e: Event) => {
      e.preventDefault();
      setWebglFailed(true);
    };
    const onContextRestored = () => setWebglFailed(false);
    canvas.addEventListener('webglcontextlost', onContextLost);
    canvas.addEventListener('webglcontextrestored', onContextRestored);

    // Scene & Fog
    const scene = new THREE.Scene();
    scene.background = new THREE.Color('#0B0D10');
    scene.fog = new THREE.FogExp2('#0B0D10', 0.017);

    // Environment Map via RoomEnvironment for realistic glass & bronze reflections
    const pmremGenerator = new THREE.PMREMGenerator(renderer);
    const envRT = pmremGenerator.fromScene(new RoomEnvironment(), 0.04);
    scene.environment = envRT.texture;
    pmremGenerator.dispose();

    // Camera
    const camera = new THREE.PerspectiveCamera(42, width / height, 0.2, 220);
    camera.position.set(22, 10, 22);

    // 3-Point + Architectural Twilight Lighting Rig
    const hemiLight = new THREE.HemisphereLight(0x4b6584, 0x181410, 0.85);
    scene.add(hemiLight);

    const sunKeyLight = new THREE.DirectionalLight(0xffd28a, 2.2);
    sunKeyLight.position.set(-18, 22, 16);
    if (!isSoftwareGl) {
      sunKeyLight.castShadow = true;
      sunKeyLight.shadow.mapSize.set(1024, 1024);
      sunKeyLight.shadow.camera.near = 2;
      sunKeyLight.shadow.camera.far = 70;
      const d = 20;
      sunKeyLight.shadow.camera.left = -d;
      sunKeyLight.shadow.camera.right = d;
      sunKeyLight.shadow.camera.top = d;
      sunKeyLight.shadow.camera.bottom = -d;
      sunKeyLight.shadow.bias = -0.0005;
      sunKeyLight.shadow.normalBias = 0.02;
    }
    scene.add(sunKeyLight);

    const rimLight = new THREE.DirectionalLight(0x6c8ebf, 0.9);
    rimLight.position.set(18, 12, -16);
    scene.add(rimLight);

    // Warm interior villa glow lights
    const interiorGlowA = new THREE.PointLight(0xffb85c, 4.5, 16, 1.8);
    interiorGlowA.position.set(-1.5, 2.2, 0.5);
    scene.add(interiorGlowA);

    const interiorGlowB = new THREE.PointLight(0xffc978, 3.8, 14, 1.8);
    interiorGlowB.position.set(3.2, 4.8, -0.5);
    scene.add(interiorGlowB);

    // Track disposable geometries & materials
    const disposables: { dispose: () => void }[] = [envRT];
    const track = <T extends { dispose: () => void }>(item: T): T => {
      disposables.push(item);
      return item;
    };

    // Procedural architectural stone/terrain ground texture
    const groundGeo = track(new THREE.PlaneGeometry(180, 180, 48, 48));
    groundGeo.rotateX(-Math.PI / 2);
    const posAttr = groundGeo.attributes.position;
    for (let i = 0; i < posAttr.count; i++) {
      const x = posAttr.getX(i);
      const z = posAttr.getZ(i);
      const dist = Math.sqrt(x * x + z * z);
      if (dist > 16) {
        const ridge = Math.sin(x * 0.09) * Math.cos(z * 0.09) * 1.4 + Math.max(0, (dist - 22) * 0.14);
        posAttr.setY(i, ridge);
      }
    }
    groundGeo.computeVertexNormals();

    const groundMat = track(
      new THREE.MeshStandardMaterial({
        color: 0x161920,
        roughness: 0.92,
        metalness: 0.05,
      })
    );
    const groundMesh = new THREE.Mesh(groundGeo, groundMat);
    groundMesh.receiveShadow = true;
    scene.add(groundMesh);

    // Subtle architectural site grid ring
    const siteRingGeo = track(new THREE.RingGeometry(13.5, 13.65, 64));
    siteRingGeo.rotateX(-Math.PI / 2);
    const siteRingMat = track(
      new THREE.MeshBasicMaterial({
        color: 0xd4af37,
        transparent: true,
        opacity: 0.18,
      })
    );
    const siteRing = new THREE.Mesh(siteRingGeo, siteRingMat);
    siteRing.position.y = 0.04;
    scene.add(siteRing);

    // --- HERO COMPOSITE ARCHITECTURAL VILLA GROUP ---
    const estateGroup = new THREE.Group();
    scene.add(estateGroup);

    const concreteMat = track(
      new THREE.MeshStandardMaterial({ color: 0x262932, roughness: 0.78, metalness: 0.08 })
    );
    const travertineMat = track(
      new THREE.MeshStandardMaterial({ color: 0x45423d, roughness: 0.65, metalness: 0.05 })
    );
    const timberMat = track(
      new THREE.MeshStandardMaterial({ color: 0x5c422c, roughness: 0.72, metalness: 0.05 })
    );
    const bronzeMetalMat = track(
      new THREE.MeshStandardMaterial({ color: 0x221f1c, roughness: 0.28, metalness: 0.88 })
    );
    const goldTrimMat = track(
      new THREE.MeshStandardMaterial({ color: 0xd4af37, roughness: 0.25, metalness: 0.92 })
    );
    const warmGlassMat = track(
      new THREE.MeshPhysicalMaterial({
        color: 0xffe4b5,
        emissive: 0xffa940,
        emissiveIntensity: 0.55,
        roughness: 0.12,
        metalness: 0.15,
        clearcoat: 1.0,
        transparent: true,
        opacity: 0.86,
      })
    );

    // 1. Raised Travertine Terrace Plinth
    const terraceGeo = track(new THREE.BoxGeometry(17, 0.45, 12.5));
    const terrace = new THREE.Mesh(terraceGeo, travertineMat);
    terrace.position.set(0, 0.225, 0.8);
    terrace.castShadow = true;
    terrace.receiveShadow = true;
    estateGroup.add(terrace);

    // 2. Main Ground-Floor Living Pavilion
    const pavilionGeo = track(new THREE.BoxGeometry(10.5, 3.2, 6.2));
    const pavilion = new THREE.Mesh(pavilionGeo, concreteMat);
    pavilion.position.set(-1.8, 2.05, -1.2);
    pavilion.castShadow = true;
    pavilion.receiveShadow = true;
    estateGroup.add(pavilion);

    // 3. Illuminated Glass Curtain Wall (Ground Floor)
    const lowerGlassGeo = track(new THREE.BoxGeometry(9.6, 2.75, 0.14));
    const lowerGlass = new THREE.Mesh(lowerGlassGeo, warmGlassMat);
    lowerGlass.position.set(-1.8, 1.95, 1.92);
    estateGroup.add(lowerGlass);

    // Vertical Bronze Mullions
    const mullionGeo = track(new THREE.BoxGeometry(0.1, 2.85, 0.22));
    for (let i = -4; i <= 4; i++) {
      const m = new THREE.Mesh(mullionGeo, bronzeMetalMat);
      m.position.set(-1.8 + i * 1.15, 1.95, 1.95);
      estateGroup.add(m);
    }

    // 4. Cantilevered Upper Master Wing
    const upperWingGeo = track(new THREE.BoxGeometry(8.2, 2.7, 5.4));
    const upperWing = new THREE.Mesh(upperWingGeo, concreteMat);
    upperWing.position.set(2.4, 4.95, -0.4);
    upperWing.castShadow = true;
    upperWing.receiveShadow = true;
    estateGroup.add(upperWing);

    // Warm Timber Soffit Under Cantilever
    const soffitGeo = track(new THREE.BoxGeometry(8.1, 0.12, 5.3));
    const soffit = new THREE.Mesh(soffitGeo, timberMat);
    soffit.position.set(2.4, 3.58, -0.4);
    estateGroup.add(soffit);

    // Upper Wing Glass Wrap
    const upperGlassGeo = track(new THREE.BoxGeometry(7.5, 2.2, 0.14));
    const upperGlass = new THREE.Mesh(upperGlassGeo, warmGlassMat);
    upperGlass.position.set(2.4, 4.95, 2.31);
    estateGroup.add(upperGlass);

    // Rooftop Overhang Fascia with Subtle Gold Architectural Trim
    const roofGeo = track(new THREE.BoxGeometry(9.2, 0.28, 6.2));
    const roof = new THREE.Mesh(roofGeo, bronzeMetalMat);
    roof.position.set(2.4, 6.42, -0.2);
    roof.castShadow = true;
    estateGroup.add(roof);

    const roofTrimGeo = track(new THREE.BoxGeometry(9.26, 0.06, 6.26));
    const roofTrim = new THREE.Mesh(roofTrimGeo, goldTrimMat);
    roofTrim.position.set(2.4, 6.56, -0.2);
    estateGroup.add(roofTrim);

    // Lower Pavilion Roof Slab
    const lowerRoofGeo = track(new THREE.BoxGeometry(11.8, 0.28, 7.6));
    const lowerRoof = new THREE.Mesh(lowerRoofGeo, bronzeMetalMat);
    lowerRoof.position.set(-1.8, 3.7, -0.9);
    lowerRoof.castShadow = true;
    estateGroup.add(lowerRoof);

    // 5. Infinity Pool & Animated Water Surface
    const poolBasinGeo = track(new THREE.BoxGeometry(9.2, 0.25, 3.8));
    const poolBasinMat = track(new THREE.MeshStandardMaterial({ color: 0x0b1a24, roughness: 0.4, metalness: 0.2 }));
    const poolBasin = new THREE.Mesh(poolBasinGeo, poolBasinMat);
    poolBasin.position.set(-1.6, 0.38, 4.5);
    estateGroup.add(poolBasin);

    const waterGeo = track(new THREE.PlaneGeometry(9.0, 3.6, 24, 12));
    waterGeo.rotateX(-Math.PI / 2);
    const waterMat = track(
      new THREE.MeshPhysicalMaterial({
        color: 0x164e63,
        roughness: 0.08,
        metalness: 0.15,
        clearcoat: 1.0,
        clearcoatRoughness: 0.06,
      })
    );
    const waterMesh = new THREE.Mesh(waterGeo, waterMat);
    waterMesh.position.set(-1.6, 0.52, 4.5);
    estateGroup.add(waterMesh);

    // 6. Outdoor Lounge Fire Pit & Warm Bollards
    const firePitBaseGeo = track(new THREE.CylinderGeometry(0.65, 0.72, 0.35, 16));
    const firePitBase = new THREE.Mesh(firePitBaseGeo, concreteMat);
    firePitBase.position.set(4.8, 0.62, 4.4);
    estateGroup.add(firePitBase);

    const flameGeo = track(new THREE.SphereGeometry(0.24, 12, 12));
    const flameMat = track(
      new THREE.MeshBasicMaterial({ color: 0xffb347 })
    );
    const flame = new THREE.Mesh(flameGeo, flameMat);
    flame.position.set(4.8, 0.88, 4.4);
    estateGroup.add(flame);

    const fireLight = new THREE.PointLight(0xff8c2b, 2.2, 7, 2);
    fireLight.position.set(4.8, 1.15, 4.4);
    estateGroup.add(fireLight);

    // 7. Instanced Architectural Cypress Trees around perimeter
    const treeCount = 34;
    const trunkGeo = track(new THREE.CylinderGeometry(0.08, 0.13, 1.2, 7));
    const trunkMat = track(new THREE.MeshStandardMaterial({ color: 0x3b2c20, roughness: 0.9 }));
    const trunks = new THREE.InstancedMesh(trunkGeo, trunkMat, treeCount);

    const canopyGeo = track(new THREE.ConeGeometry(0.58, 2.8, 8));
    const canopyMat = track(new THREE.MeshStandardMaterial({ color: 0x1e2c24, roughness: 0.82 }));
    const canopies = new THREE.InstancedMesh(canopyGeo, canopyMat, treeCount);
    canopies.castShadow = !isSoftwareGl;

    for (let i = 0; i < treeCount; i++) {
      const angle = (i / treeCount) * Math.PI * 2 + (i % 3) * 0.14;
      const radius = 14.5 + (i % 5) * 3.4;
      const x = Math.cos(angle) * radius;
      const z = Math.sin(angle) * radius;
      const scale = 0.85 + ((i * 17) % 10) * 0.04;

      _dummy.position.set(x, 0.6 * scale, z);
      _dummy.scale.set(scale, scale, scale);
      _dummy.updateMatrix();
      trunks.setMatrixAt(i, _dummy.matrix);

      _dummy.position.set(x, 2.1 * scale, z);
      _dummy.updateMatrix();
      canopies.setMatrixAt(i, _dummy.matrix);

      _color.setHSL(0.38, 0.22, 0.13 + ((i % 4) * 0.02));
      canopies.setColorAt(i, _color);
    }
    trunks.computeBoundingSphere();
    canopies.computeBoundingSphere();
    scene.add(trunks, canopies);

    // --- 8. COMPOSITE CINEMATIC CAMERA DRONE (3-12 parts) ---
    const droneGroup = new THREE.Group();
    scene.add(droneGroup);

    const droneBodyGeo = track(new THREE.BoxGeometry(0.55, 0.18, 0.8));
    const droneBody = new THREE.Mesh(droneBodyGeo, bronzeMetalMat);
    droneGroup.add(droneBody);

    const gimbalGeo = track(new THREE.SphereGeometry(0.14, 12, 12));
    const gimbal = new THREE.Mesh(gimbalGeo, goldTrimMat);
    gimbal.position.set(0, -0.14, 0.25);
    droneGroup.add(gimbal);

    const beaconGeo = track(new THREE.SphereGeometry(0.05, 8, 8));
    const beaconMat = track(new THREE.MeshBasicMaterial({ color: 0xd4af37 }));
    const beacon = new THREE.Mesh(beaconGeo, beaconMat);
    beacon.position.set(0, 0.12, -0.32);
    droneGroup.add(beacon);

    const armGeo = track(new THREE.BoxGeometry(0.06, 0.04, 0.72));
    const rotorGeo = track(new THREE.CylinderGeometry(0.24, 0.24, 0.015, 16));
    const rotorMat = track(
      new THREE.MeshBasicMaterial({ color: 0xd4af37, transparent: true, opacity: 0.45 })
    );
    const rotors: THREE.Mesh[] = [];
    const armOffsets = [
      [-0.36, 0.04, 0.36, Math.PI / 4],
      [0.36, 0.04, 0.36, -Math.PI / 4],
      [-0.36, 0.04, -0.36, -Math.PI / 4],
      [0.36, 0.04, -0.36, Math.PI / 4],
    ];
    armOffsets.forEach(([ax, ay, az, rotY]) => {
      const arm = new THREE.Mesh(armGeo, bronzeMetalMat);
      arm.position.set(ax * 0.5, ay, az * 0.5);
      arm.rotation.y = rotY;
      droneGroup.add(arm);

      const rotor = new THREE.Mesh(rotorGeo, rotorMat);
      rotor.position.set(ax, ay + 0.05, az);
      droneGroup.add(rotor);
      rotors.push(rotor);
    });

    // Smooth Scroll-Driven Aerial Camera Flight Path
    const cameraCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(20, 9.5, 20),     // Stage 1: Wide dramatic twilight approach
      new THREE.Vector3(9, 4.2, 14.5),    // Stage 2: Low sweep over infinity pool
      new THREE.Vector3(-12.5, 3.6, 11),  // Stage 3: Lateral glass pavilion glide
      new THREE.Vector3(-11, 8.5, -10),   // Stage 4: Elevated architectural rear reveal
      new THREE.Vector3(4, 15.5, 11),     // Stage 4 End: High 3D isometric estate overlook
    ]);

    const lookAtCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(0, 2.4, 0),
      new THREE.Vector3(-1.2, 2.2, 1.5),
      new THREE.Vector3(0, 2.8, 0),
      new THREE.Vector3(0.5, 3.0, 0.5),
      new THREE.Vector3(0, 1.8, 1.0),
    ]);

    const droneCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(11, 6.2, 10),
      new THREE.Vector3(2, 4.4, 7.5),
      new THREE.Vector3(-8, 4.8, 5.5),
      new THREE.Vector3(-5, 7.2, -5.5),
      new THREE.Vector3(6, 9.0, 5.0),
    ]);

    // Pre-warm shaders on hardware GPUs
    if (!isSoftwareGl) {
      renderer.compile(scene, camera);
    }

    let smoothScroll = progressRef.current;
    let frameId = 0;
    let disposed = false;
    const clock = new THREE.Clock();

    function afterDraw(cb: () => void) {
      const gl = renderer.getContext() as WebGL2RenderingContext;
      if (!gl || !gl.fenceSync) {
        frameId = window.setTimeout(cb, 80);
        return;
      }
      const sync = gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0);
      gl.flush();
      const poll = () => {
        if (disposed) return;
        const state = sync && gl.getSyncParameter(sync, gl.SYNC_STATUS);
        if (state === gl.UNSIGNALED) {
          frameId = window.setTimeout(poll, 5);
        } else {
          if (sync) gl.deleteSync(sync);
          frameId = window.setTimeout(cb, 80);
        }
      };
      frameId = window.setTimeout(poll, 5);
    }

    const waterBaseY = new Float32Array(waterGeo.attributes.position.count);
    for (let i = 0; i < waterBaseY.length; i++) {
      waterBaseY[i] = waterGeo.attributes.position.getY(i);
    }

    const tick = () => {
      if (disposed) return;
      const dt = Math.min(clock.getDelta(), 0.05);
      const elapsed = clock.getElapsedTime();

      // Exponentially damp camera toward scroll target
      const targetProgress = THREE.MathUtils.clamp(progressRef.current, 0, 1);
      smoothScroll = THREE.MathUtils.damp(smoothScroll, targetProgress, 4.5, dt);

      cameraCurve.getPointAt(smoothScroll, _camTargetPos);
      lookAtCurve.getPointAt(smoothScroll, _camTargetLook);

      // Gentle ambient breathing motion
      _camTargetPos.y += Math.sin(elapsed * 0.7) * 0.14;
      camera.position.lerp(_camTargetPos, 1 - Math.exp(-6 * dt));
      camera.lookAt(_camTargetLook);

      // Drone flight & hover along spline ahead of camera
      const droneT = THREE.MathUtils.clamp((smoothScroll + 0.08) % 1, 0, 1);
      droneCurve.getPointAt(droneT, _dronePos);
      _dronePos.y += Math.sin(elapsed * 2.2) * 0.12;
      droneGroup.position.copy(_dronePos);
      lookAtCurve.getPointAt(smoothScroll, _droneLook);
      droneGroup.lookAt(_droneLook);
      rotors.forEach((r, idx) => {
        r.rotation.y += dt * (idx % 2 === 0 ? 28 : -28);
      });

      // Subtle firepit flicker & water shimmer
      fireLight.intensity = 2.0 + Math.sin(elapsed * 7.5) * 0.35;
      flame.scale.setScalar(0.92 + Math.sin(elapsed * 9) * 0.1);

      const wAttr = waterGeo.attributes.position;
      for (let i = 0; i < wAttr.count; i++) {
        const wx = wAttr.getX(i);
        const wz = wAttr.getZ(i);
        wAttr.setY(i, waterBaseY[i] + Math.sin(wx * 1.5 + elapsed * 1.8) * 0.02 + Math.cos(wz * 2 + elapsed * 1.5) * 0.015);
      }
      wAttr.needsUpdate = true;

      renderer.render(scene, camera);

      if (isSoftwareGl) {
        afterDraw(tick);
      } else {
        frameId = requestAnimationFrame(tick);
      }
    };

    tick();

    const handleResize = () => {
      if (!container || disposed) return;
      const w = container.clientWidth || window.innerWidth;
      const h = container.clientHeight || window.innerHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
      renderer.setPixelRatio(isSoftwareGl ? 1 : Math.min(window.devicePixelRatio, 2));
    };

    window.addEventListener('resize', handleResize);

    return () => {
      disposed = true;
      cancelAnimationFrame(frameId);
      clearTimeout(frameId);
      window.removeEventListener('resize', handleResize);
      canvas.removeEventListener('webglcontextlost', onContextLost);
      canvas.removeEventListener('webglcontextrestored', onContextRestored);
      disposables.forEach((d) => d.dispose());
      renderer.dispose();
    };
  }, []);

  if (webglFailed || reducedMotion) {
    return (
      <div className="absolute inset-0 bg-[#0B0D10] overflow-hidden">
        <img
          src={LOCAL_ASSETS.luxuryVillaTwilight}
          alt="EstateMotion Luxury Architectural Residence"
          className="w-full h-full object-cover opacity-75 transition-transform duration-700"
          style={{ transform: `scale(${1 + progress * 0.08})` }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0B0D10] via-[#0B0D10]/50 to-[#0B0D10]/65" />
      </div>
    );
  }

  return (
    <div className="absolute inset-0 bg-[#0B0D10]">
      <div ref={mountRef} className="w-full h-full" />
      {/* Measured scrim for crisp typography contrast over 3D scene */}
      <div className="absolute inset-0 bg-gradient-to-r from-[#0B0D10]/85 via-[#0B0D10]/35 to-transparent pointer-events-none" />
      <div className="absolute inset-0 bg-gradient-to-t from-[#0B0D10] via-transparent to-[#0B0D10]/60 pointer-events-none" />
    </div>
  );
};
