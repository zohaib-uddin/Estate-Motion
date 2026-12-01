import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { createEstateMaterials } from './three/estateMaterials';
import { buildNewYorkEstate } from './three/estateBuilder';
import { LOCAL_ASSETS } from '../data/assets';

interface HeroThreeSceneProps {
  progress: number; // 0 to 1 scroll progress along the continuous 3D drone & interior tour
}

// Pre-allocated math helpers for zero GC overhead inside requestAnimationFrame
const _camPos = new THREE.Vector3();
const _lookTarget = new THREE.Vector3();
const _pointerTarget = new THREE.Vector2(0, 0);
const _pointerCurrent = new THREE.Vector2(0, 0);

const SKY_DOME_VERTEX = `
  varying vec3 vWorldPos;
  void main() {
    vec4 wp = modelMatrix * vec4(position, 1.0);
    vWorldPos = wp.xyz;
    gl_Position = projectionMatrix * viewMatrix * wp;
  }
`;

const SKY_DOME_FRAGMENT = `
  varying vec3 vWorldPos;
  uniform vec3 uSunDir;

  void main() {
    vec3 dir = normalize(vWorldPos);
    float h = clamp(dir.y, -0.1, 1.0);

    vec3 horizonCol = vec3(0.88, 0.67, 0.44);
    vec3 midSkyCol = vec3(0.30, 0.44, 0.65);
    vec3 zenithCol = vec3(0.08, 0.13, 0.24);

    vec3 sky = mix(horizonCol, midSkyCol, smoothstep(0.0, 0.26, h));
    sky = mix(sky, zenithCol, smoothstep(0.22, 0.78, h));

    // Warm golden sunset halo around sun direction
    float sunDot = max(dot(dir, normalize(uSunDir)), 0.0);
    sky += vec3(1.0, 0.80, 0.45) * pow(sunDot, 12.0) * 0.42;
    sky += vec3(1.0, 0.94, 0.82) * pow(sunDot, 220.0) * 1.1;

    gl_FragColor = vec4(sky, 1.0);
  }
`;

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
    renderer.toneMappingExposure = 1.08;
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

    const scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2('#bfa07c', 0.0052);

    const camera = new THREE.PerspectiveCamera(48, width / height, 0.15, 320);

    // Mandatory procedural PBR environment map so glass, pool water, cars & brass gleam realistically
    const pmremGenerator = new THREE.PMREMGenerator(renderer);
    const envTarget = pmremGenerator.fromScene(new RoomEnvironment(), 0.04);
    scene.environment = envTarget.texture;
    pmremGenerator.dispose();

    // Golden-Hour New York Sky Dome
    const skyGeo = new THREE.SphereGeometry(210, 28, 16);
    const skyMat = new THREE.ShaderMaterial({
      uniforms: {
        uSunDir: { value: new THREE.Vector3(-0.55, 0.24, -0.75) },
      },
      vertexShader: SKY_DOME_VERTEX,
      fragmentShader: SKY_DOME_FRAGMENT,
      side: THREE.BackSide,
      depthWrite: false,
    });
    const skyDome = new THREE.Mesh(skyGeo, skyMat);
    scene.add(skyDome);

    // Balanced Golden-Hour Architectural Lighting Rig
    const hemiLight = new THREE.HemisphereLight('#8db2db', '#4a3d2e', 0.85);
    scene.add(hemiLight);

    const sunLight = new THREE.DirectionalLight('#ffd7a3', 2.4);
    sunLight.position.set(-42, 34, 48);
    if (!isSoftwareGl) {
      sunLight.castShadow = true;
      sunLight.shadow.mapSize.set(2048, 2048);
      sunLight.shadow.camera.near = 5;
      sunLight.shadow.camera.far = 140;
      sunLight.shadow.camera.left = -40;
      sunLight.shadow.camera.right = 40;
      sunLight.shadow.camera.top = 36;
      sunLight.shadow.camera.bottom = -36;
      sunLight.shadow.bias = -0.0005;
      sunLight.shadow.normalBias = 0.025;
    }
    scene.add(sunLight);

    // Cool sky fill rim light
    const rimLight = new THREE.DirectionalLight('#7ea8dc', 0.65);
    rimLight.position.set(36, 18, -32);
    scene.add(rimLight);

    // Warm interior architectural glow lights (Foyer, Living/Dining, Kitchen, Upper Wing, Pool)
    const foyerLight = new THREE.PointLight('#ffca7a', 4.5, 22, 1.4);
    foyerLight.position.set(0, 6.2, 4.5);
    scene.add(foyerLight);

    const livingDiningLight = new THREE.PointLight('#ffd28c', 4.0, 24, 1.4);
    livingDiningLight.position.set(-7.5, 3.6, 3.0);
    scene.add(livingDiningLight);

    const kitchenLight = new THREE.PointLight('#ffe2b0', 4.2, 22, 1.4);
    kitchenLight.position.set(8.0, 3.6, -2.5);
    scene.add(kitchenLight);

    const upperWingLight = new THREE.PointLight('#ffcb7d', 4.0, 24, 1.4);
    upperWingLight.position.set(0, 7.8, -1.5);
    scene.add(upperWingLight);

    const poolPointLight = new THREE.PointLight('#32d9f2', 3.4, 18, 1.5);
    poolPointLight.position.set(22.0, 1.8, -3.0);
    scene.add(poolPointLight);

    // Build PBR materials & Complete New York Multi-Family Estate
    const materials = createEstateMaterials(renderer, isSoftwareGl);
    const estate = buildNewYorkEstate(materials, !isSoftwareGl);
    scene.add(estate.root);

    // Pre-compile shaders once so scrolling stays silky-smooth with zero frame-hitches
    if (!isSoftwareGl) {
      renderer.compile(scene, camera);
    }

    const handlePointerMove = (e: PointerEvent) => {
      const nx = (e.clientX / Math.max(window.innerWidth, 1)) * 2 - 1;
      const ny = (e.clientY / Math.max(window.innerHeight, 1)) * 2 - 1;
      _pointerTarget.set(nx, -ny);
    };
    window.addEventListener('pointermove', handlePointerMove, { passive: true });

    let smoothScroll = progressRef.current;
    let prevSmooth = smoothScroll;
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

    const tick = () => {
      if (disposed) return;
      const dt = Math.min(clock.getDelta(), 0.05);
      const elapsed = clock.getElapsedTime();

      // Exponentially damped scroll progress -> butter-smooth 60fps flight with zero stutter
      const targetProgress = THREE.MathUtils.clamp(progressRef.current, 0, 1);
      smoothScroll = THREE.MathUtils.damp(smoothScroll, targetProgress, 3.8, dt);
      const velocity = (smoothScroll - prevSmooth) / Math.max(dt, 0.001);
      prevSmooth = smoothScroll;

      _pointerCurrent.x = THREE.MathUtils.damp(_pointerCurrent.x, _pointerTarget.x, 4.0, dt);
      _pointerCurrent.y = THREE.MathUtils.damp(_pointerCurrent.y, _pointerTarget.y, 4.0, dt);

      // Animate shimmering pool water shader continuously
      materials.poolWaterMat.uniforms.uTime.value = elapsed;

      // Animate Hinged Double Front Doors smoothly opening as camera approaches (0.22 -> 0.31)
      const frontDoorOpen = THREE.MathUtils.smoothstep(smoothScroll, 0.21, 0.30);
      const doorSwingAngle = frontDoorOpen * (Math.PI * 0.48);
      estate.leftFrontDoorPivot.rotation.y = -doorSwingAngle;
      estate.rightFrontDoorPivot.rotation.y = doorSwingAngle;

      // Animate Rear Upper Glass Terrace Sliding Doors opening smoothly as camera exits (0.86 -> 0.92)
      const patioSlide = THREE.MathUtils.smoothstep(smoothScroll, 0.85, 0.92);
      estate.patioDoorLeft.position.x = 5.15 - patioSlide * 2.1;
      estate.patioDoorRight.position.x = 7.85 + patioSlide * 2.1;

      // Sample continuous CatmullRomCurve3 drone/Steadicam paths
      estate.cameraPath.getPointAt(smoothScroll, _camPos);
      estate.lookAtPath.getPointAt(smoothScroll, _lookTarget);

      // Subtle live stabilized hover breathing + pointer gimbal tilt so scene always feels alive
      const hoverY = Math.sin(elapsed * 0.75) * 0.08;
      const hoverX = Math.cos(elapsed * 0.55) * 0.09;
      camera.position.set(
        _camPos.x + hoverX + _pointerCurrent.x * 0.45,
        _camPos.y + hoverY + _pointerCurrent.y * 0.22,
        _camPos.z
      );

      _lookTarget.x += _pointerCurrent.x * 0.65;
      _lookTarget.y += _pointerCurrent.y * 0.35;
      camera.lookAt(_lookTarget);

      // Dynamic cinema FOV widening gently during fast flight + subtle FPV bank
      const targetFov = 48 + Math.min(Math.abs(velocity) * 28.0, 7.5);
      if (Math.abs(camera.fov - targetFov) > 0.05) {
        camera.fov = THREE.MathUtils.damp(camera.fov, targetFov, 5.0, dt);
        camera.updateProjectionMatrix();
      }
      camera.rotation.z += -_pointerCurrent.x * 0.015 + Math.sin(smoothScroll * Math.PI * 8) * 0.008;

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
      window.removeEventListener('pointermove', handlePointerMove);
      canvas.removeEventListener('webglcontextlost', onContextLost);
      canvas.removeEventListener('webglcontextrestored', onContextRestored);
      skyGeo.dispose();
      skyMat.dispose();
      envTarget.dispose();
      estate.dispose();
      materials.dispose();
      renderer.dispose();
    };
  }, []);

  if (webglFailed || reducedMotion) {
    return (
      <div className="absolute inset-0 bg-[#0B0D10] overflow-hidden">
        <img
          src={LOCAL_ASSETS.mansionAerialApproach}
          alt="Luxury New York multi-family estate aerial view"
          className="w-full h-full object-cover"
        />
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              'radial-gradient(circle at 12% 88%, rgba(11,13,16,0.68) 0%, rgba(11,13,16,0.16) 40%, transparent 72%)',
          }}
        />
      </div>
    );
  }

  return (
    <div className="absolute inset-0 bg-[#0B0D10]">
      <div ref={mountRef} className="w-full h-full" />
      {/* Subtle top navbar legibility feather + bottom-left text legibility feather only */}
      <div className="absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-[#0B0D10]/50 to-transparent pointer-events-none" />
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'radial-gradient(circle at 10% 90%, rgba(11,13,16,0.52) 0%, rgba(11,13,16,0.12) 34%, transparent 60%)',
        }}
      />
    </div>
  );
};
