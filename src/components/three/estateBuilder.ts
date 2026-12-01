import * as THREE from 'three';
import { EstateMaterialPalette } from './estateMaterials';

export interface EstateSceneHandles {
  root: THREE.Group;
  leftFrontDoorPivot: THREE.Group;
  rightFrontDoorPivot: THREE.Group;
  patioDoorLeft: THREE.Mesh;
  patioDoorRight: THREE.Mesh;
  cameraPath: THREE.CatmullRomCurve3;
  lookAtPath: THREE.CatmullRomCurve3;
  dispose: () => void;
}

export function buildNewYorkEstate(
  mats: EstateMaterialPalette,
  enableShadows: boolean
): EstateSceneHandles {
  const root = new THREE.Group();
  const geometries: THREE.BufferGeometry[] = [];
  const tempMatrices: THREE.Matrix4[] = [];

  const trackGeo = <T extends THREE.BufferGeometry>(g: T): T => {
    geometries.push(g);
    return g;
  };

  const addBox = (
    parent: THREE.Object3D,
    w: number,
    h: number,
    d: number,
    x: number,
    y: number,
    z: number,
    mat: THREE.Material,
    castShadow = false,
    receiveShadow = true
  ): THREE.Mesh => {
    const mesh = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(w, h, d)), mat);
    mesh.position.set(x, y, z);
    mesh.castShadow = enableShadows && castShadow;
    mesh.receiveShadow = enableShadows && receiveShadow;
    parent.add(mesh);
    return mesh;
  };

  // Helper: Composite Multi-Part Luxury Vehicle (SUV / Coupe) grounded at y=0
  const buildLuxuryCar = (bodyMat: THREE.Material, isSuv: boolean): THREE.Group => {
    const car = new THREE.Group();
    const bodyH = isSuv ? 0.68 : 0.56;
    const cabinH = isSuv ? 0.56 : 0.46;

    // 1. Lower chassis
    addBox(car, 2.05, bodyH, 4.75, 0, 0.34 + bodyH / 2, 0, bodyMat, true, true);
    // 2. Sculpted cabin greenhouse
    addBox(car, 1.72, cabinH, isSuv ? 2.55 : 2.1, 0, 0.34 + bodyH + cabinH / 2 - 0.04, -0.25, mats.glassWindow, true, false);
    // 3. Roof cap
    addBox(car, 1.66, 0.08, isSuv ? 2.35 : 1.85, 0, 0.34 + bodyH + cabinH - 0.04, -0.25, bodyMat, true, true);
    // 4. Chrome grille + front/rear LED light bars
    addBox(car, 1.35, 0.24, 0.08, 0, 0.54, 2.38, mats.chromeMetal);
    addBox(car, 1.82, 0.09, 0.06, 0, 0.68, 2.39, mats.warmEmissive);
    addBox(car, 1.85, 0.08, 0.06, 0, 0.72, -2.39, mats.darkSteel);

    // 5-8. Four wheels + alloy rims grounded cleanly at y = 0.36
    const wheelGeo = trackGeo(new THREE.CylinderGeometry(0.36, 0.36, 0.26, 20));
    wheelGeo.rotateZ(Math.PI / 2);
    const rimGeo = trackGeo(new THREE.CylinderGeometry(0.22, 0.22, 0.28, 12));
    rimGeo.rotateZ(Math.PI / 2);

    const wheelCoords: [number, number][] = [
      [-0.98, 1.48],
      [0.98, 1.48],
      [-0.98, -1.45],
      [0.98, -1.45],
    ];
    wheelCoords.forEach(([wx, wz]) => {
      const tire = new THREE.Mesh(wheelGeo, mats.tireRubber);
      tire.position.set(wx, 0.36, wz);
      tire.castShadow = enableShadows;
      car.add(tire);
      const rim = new THREE.Mesh(rimGeo, mats.chromeMetal);
      rim.position.set(wx, 0.36, wz);
      car.add(rim);
    });

    return car;
  };

  // Helper: Composite Bed (frame, headboard, mattress, gold/dark duvet, 2 pillows, nightstands + lamps)
  const buildFurnishedBed = (
    parent: THREE.Object3D,
    x: number,
    floorY: number,
    z: number,
    rotY = 0,
    isMaster = false
  ) => {
    const bed = new THREE.Group();
    const w = isMaster ? 2.3 : 1.75;
    const d = isMaster ? 2.35 : 2.15;
    // Rug under bed (y = 0.02 above floor to avoid Z-fight)
    addBox(bed, w + 1.4, 0.02, d + 1.1, 0, 0.015, 0.1, mats.boucleFabric);
    // Walnut platform frame
    addBox(bed, w + 0.14, 0.28, d + 0.12, 0, 0.16, 0, mats.walnutWood, true, true);
    // Tall upholstered headboard
    addBox(bed, w + 0.25, 1.35, 0.14, 0, 0.72, -d / 2 - 0.04, isMaster ? mats.linenGold : mats.linenDark, true, true);
    // Crisp white mattress
    addBox(bed, w, 0.28, d, 0, 0.42, 0, mats.ceramicWhite, true, true);
    // Folded duvet blanket
    addBox(bed, w + 0.03, 0.29, d * 0.62, 0, 0.43, d * 0.19, isMaster ? mats.linenGold : mats.linenDark, true, true);
    // Pillows
    addBox(bed, w * 0.4, 0.14, 0.45, -w * 0.24, 0.61, -d / 2 + 0.32, mats.boucleFabric);
    addBox(bed, w * 0.4, 0.14, 0.45, w * 0.24, 0.61, -d / 2 + 0.32, mats.boucleFabric);
    // Nightstands + glowing warm table lamps
    [-w / 2 - 0.42, w / 2 + 0.42].forEach((nx) => {
      addBox(bed, 0.52, 0.56, 0.48, nx, 0.28, -d / 2 + 0.22, mats.walnutWood);
      addBox(bed, 0.12, 0.24, 0.12, nx, 0.68, -d / 2 + 0.22, mats.brushedBrass);
      addBox(bed, 0.26, 0.24, 0.26, nx, 0.88, -d / 2 + 0.22, mats.warmEmissive);
    });

    bed.position.set(x, floorY, z);
    bed.rotation.y = rotY;
    parent.add(bed);
  };

  // Helper: Complete Spa Bathroom Suite (vanity + lit mirror + freestanding tub + glass walk-in shower)
  const buildSpaBathroom = (
    parent: THREE.Object3D,
    x: number,
    floorY: number,
    z: number,
    rotY = 0,
    includeTub = true
  ) => {
    const bath = new THREE.Group();
    // Marble bath tile floor inlay
    addBox(bath, 5.2, 0.03, 4.4, 0, 0.02, 0, mats.marbleFloor, false, true);
    // Floating walnut + Calacatta marble double vanity
    addBox(bath, 2.3, 0.82, 0.62, -0.9, 0.44, -1.75, mats.walnutWood, true, true);
    addBox(bath, 2.36, 0.08, 0.66, -0.9, 0.88, -1.75, mats.marbleCounter, true, true);
    // Dual undermount ceramic basins + chrome faucets
    [-1.4, -0.4].forEach((sx) => {
      addBox(bath, 0.56, 0.06, 0.38, sx, 0.93, -1.73, mats.ceramicWhite);
      addBox(bath, 0.06, 0.18, 0.08, sx, 0.98, -1.96, mats.chromeMetal);
    });
    // Backlit LED brass-framed vanity mirror
    addBox(bath, 2.2, 1.15, 0.05, -0.9, 1.75, -2.02, mats.warmEmissive);
    addBox(bath, 2.12, 1.07, 0.07, -0.9, 1.75, -2.0, mats.chromeMetal);

    // Glass walk-in rain shower enclosure
    addBox(bath, 1.65, 2.45, 0.06, 1.4, 1.25, -0.5, mats.glassWindow);
    addBox(bath, 0.06, 2.45, 1.65, 0.58, 1.25, -1.3, mats.glassWindow);
    addBox(bath, 0.32, 0.04, 0.32, 1.45, 2.35, -1.45, mats.chromeMetal);

    // Sculptural freestanding white soaking tub (master / primary suites)
    if (includeTub) {
      addBox(bath, 1.85, 0.62, 0.92, -0.8, 0.34, 1.25, mats.ceramicWhite, true, true);
      addBox(bath, 1.56, 0.1, 0.68, -0.8, 0.61, 1.25, mats.marbleCounter);
      addBox(bath, 0.08, 0.82, 0.08, -1.8, 0.42, 1.25, mats.chromeMetal);
    }

    bath.position.set(x, floorY, z);
    bath.rotation.y = rotY;
    parent.add(bath);
  };

  // Helper: Multi-tier Brass & Crystal Chandelier
  const buildChandelier = (parent: THREE.Object3D, x: number, y: number, z: number, scale = 1) => {
    const ch = new THREE.Group();
    const rodGeo = trackGeo(new THREE.CylinderGeometry(0.03, 0.03, 1.2, 8));
    const rod = new THREE.Mesh(rodGeo, mats.brushedBrass);
    rod.position.y = 0.6;
    ch.add(rod);

    const ringGeo = trackGeo(new THREE.TorusGeometry(0.75 * scale, 0.035, 10, 28));
    ringGeo.rotateX(Math.PI / 2);
    const ring1 = new THREE.Mesh(ringGeo, mats.brushedBrass);
    ch.add(ring1);

    const smallRingGeo = trackGeo(new THREE.TorusGeometry(0.45 * scale, 0.03, 8, 22));
    smallRingGeo.rotateX(Math.PI / 2);
    const ring2 = new THREE.Mesh(smallRingGeo, mats.brushedBrass);
    ring2.position.y = -0.35;
    ch.add(ring2);

    // Glowing crystal bulbs around ring
    const bulbGeo = trackGeo(new THREE.CylinderGeometry(0.035, 0.045, 0.16, 8));
    for (let i = 0; i < 8; i++) {
      const ang = (i / 8) * Math.PI * 2;
      const bulb = new THREE.Mesh(bulbGeo, mats.warmEmissive);
      bulb.position.set(Math.cos(ang) * 0.75 * scale, 0.08, Math.sin(ang) * 0.75 * scale);
      ch.add(bulb);
    }

    ch.position.set(x, y, z);
    parent.add(ch);
  };

  // =========================================================================
  // 1. EXTENSIVE LANDSCAPED NEW YORK GROUNDS, ROADWAY & SKYLINE HORIZON
  // =========================================================================
  const ground = new THREE.Mesh(trackGeo(new THREE.PlaneGeometry(280, 280)), mats.lawnGrass);
  ground.rotation.x = -Math.PI / 2;
  ground.position.y = 0;
  ground.receiveShadow = enableShadows;
  root.add(ground);

  // Avenue street in front of estate (z = 40..48)
  addBox(root, 260, 0.04, 9.0, 0, 0.02, 43.5, mats.accentStone, false, true);

  // Circular Motor Court & Parking Driveway leading to 3-car Garage + Portico
  addBox(root, 28, 0.06, 26, -5.5, 0.04, 24.0, mats.paverDriveway, false, true);
  // Front stone entry courtyard terrace
  addBox(root, 12, 0.14, 7.0, 0, 0.08, 12.2, mats.paverDriveway, false, true);

  // Perimeter limestone privacy estate wall & front entry gate pillars
  addBox(root, 30, 1.5, 0.6, -26, 0.75, 38.5, mats.limestoneWall, true, true);
  addBox(root, 30, 1.5, 0.6, 22, 0.75, 38.5, mats.limestoneWall, true, true);
  [-7.5, 3.5].forEach((px) => {
    addBox(root, 1.1, 2.5, 1.1, px, 1.25, 38.5, mats.limestoneWall, true, true);
    addBox(root, 0.55, 0.45, 0.55, px, 2.7, 38.5, mats.warmEmissive);
  });

  // Distant New York Skyline & Estate Neighborhood Silhouettes along horizon
  const buildingGeo = trackGeo(new THREE.BoxGeometry(1, 1, 1));
  const bldgMat = mats.accentStone;
  const skylineCount = 34;
  const skylineMesh = new THREE.InstancedMesh(buildingGeo, bldgMat, skylineCount);
  const dummy = new THREE.Object3D();
  for (let i = 0; i < skylineCount; i++) {
    const angle = -Math.PI * 0.85 + (i / skylineCount) * Math.PI * 1.1;
    const dist = 95 + (i % 4) * 14;
    const bh = 8 + ((i * 17) % 28);
    const bw = 5 + (i % 5) * 1.8;
    dummy.position.set(Math.cos(angle) * dist, bh / 2 - 0.5, -Math.abs(Math.sin(angle) * dist) - 30);
    dummy.scale.set(bw, bh, bw * 0.9);
    dummy.updateMatrix();
    skylineMesh.setMatrixAt(i, dummy.matrix);
  }
  skylineMesh.computeBoundingSphere();
  root.add(skylineMesh);

  // =========================================================================
  // 2. INSTANCED LANDSCAPED GARDEN TREES & BOXWOOD HEDGES
  // =========================================================================
  const treePositions: [number, number, number][] = [
    [-25, 0, 28], [-27, 0, 14], [-25, 0, -4], [-22, 0, -18], [-12, 0, -24],
    [2, 0, -25], [16, 0, -24], [32, 0, -18], [34, 0, -4], [33, 0, 12],
    [29, 0, 26], [16, 0, 32], [-18, 0, 34], [25, 0, -20], [-28, 0, 22],
    [35, 0, 4], [11, 0, 33], [-5, 0, -26], [30, 0, -10], [-24, 0, -12],
    [18, 0, 22], [23, 0, 16], [31, 0, 19], [-29, 0, 4],
  ];
  const trunkGeo = trackGeo(new THREE.CylinderGeometry(0.24, 0.38, 3.4, 8));
  const foliageGeo = trackGeo(new THREE.IcosahedronGeometry(2.35, 1));
  const trunkInst = new THREE.InstancedMesh(trunkGeo, mats.walnutWood, treePositions.length);
  const foliageInst = new THREE.InstancedMesh(foliageGeo, mats.lawnGrass, treePositions.length);
  const tintColor = new THREE.Color();

  treePositions.forEach(([tx, ty, tz], i) => {
    const scale = 0.85 + ((i * 7) % 5) * 0.14;
    dummy.position.set(tx, ty + 1.7 * scale, tz);
    dummy.scale.set(scale, scale, scale);
    dummy.rotation.y = i * 0.9;
    dummy.updateMatrix();
    trunkInst.setMatrixAt(i, dummy.matrix);

    dummy.position.set(tx, ty + 4.3 * scale, tz);
    dummy.scale.set(scale * 1.15, scale * 1.25, scale * 1.15);
    dummy.updateMatrix();
    foliageInst.setMatrixAt(i, dummy.matrix);

    tintColor.setHSL(0.27 + (i % 4) * 0.015, 0.36, 0.25 + (i % 3) * 0.05);
    foliageInst.setColorAt(i, tintColor);
  });
  trunkInst.computeBoundingSphere();
  foliageInst.computeBoundingSphere();
  if (foliageInst.instanceColor) foliageInst.instanceColor.needsUpdate = true;
  root.add(trunkInst, foliageInst);

  // Manicured Boxwood Hedges lining Driveway & Garden Pool Terrace
  const hedgeCoords: [number, number, number, number][] = [
    [14.2, 0.6, -15, 10],
    [30.5, 0.6, -2, 24],
    [22.5, 0.6, 11.5, 16],
    [-23.5, 0.6, 22, 16],
  ];
  hedgeCoords.forEach(([hx, hy, hz, len], i) => {
    const isZ = i === 1 || i === 3;
    addBox(root, isZ ? 1.1 : len, 1.1, isZ ? len : 1.1, hx, hy, hz, mats.lawnGrass, true, true);
  });

  // =========================================================================
  // 3. SWIMMING POOL, STONE TERRACE, PERGOLA & LOUNGERS (x = +14..+30, z = -15..+10)
  // =========================================================================
  // Raised travertine pool deck
  addBox(root, 16.5, 0.28, 25.0, 22.0, 0.14, -2.5, mats.paverDriveway, false, true);
  // Recessed swimming pool basin with ceramic mosaic walls + floor + animated GLSL water
  addBox(root, 6.2, 0.12, 13.0, 22.0, 0.18, -3.0, mats.poolTile, false, true);
  addBox(root, 6.6, 0.36, 0.35, 22.0, 0.26, -9.6, mats.marbleCounter); // North pool coping
  addBox(root, 6.6, 0.36, 0.35, 22.0, 0.26, 3.6, mats.marbleCounter);  // South pool coping
  addBox(root, 0.35, 0.36, 13.2, 18.8, 0.26, -3.0, mats.marbleCounter);
  addBox(root, 0.35, 0.36, 13.2, 25.2, 0.26, -3.0, mats.marbleCounter);
  // Underwater glowing LED pool strip
  addBox(root, 0.15, 0.12, 11.5, 19.1, 0.24, -3.0, mats.poolGlowEmissive);

  const waterGeo = trackGeo(new THREE.PlaneGeometry(6.1, 12.8, 28, 44));
  waterGeo.rotateX(-Math.PI / 2);
  const waterMesh = new THREE.Mesh(waterGeo, mats.poolWaterMat);
  waterMesh.position.set(22.0, 0.33, -3.0);
  root.add(waterMesh);

  // Poolside lounge chairs & shaded timber pergola
  [-6.5, -3.5, -0.5].forEach((lz) => {
    addBox(root, 1.9, 0.24, 0.78, 27.2, 0.4, lz, mats.walnutWood, true, true);
    addBox(root, 1.85, 0.08, 0.72, 27.2, 0.56, lz, mats.boucleFabric);
  });
  // Garden pergola behind pool
  [-11.5, -14.2].forEach((pz) => {
    [17.5, 26.5].forEach((px) => {
      addBox(root, 0.26, 3.1, 0.26, px, 1.8, pz, mats.walnutWood, true, true);
    });
  });
  for (let b = 0; b < 7; b++) {
    addBox(root, 9.6, 0.16, 0.18, 22.0, 3.38, -14.2 + b * 0.45, mats.walnutWood, true, false);
  }

  // =========================================================================
  // 4. ATTACHED 3-CAR GARAGE & PARKED LUXURY VEHICLES (x = -23..-13, z = -2..+10)
  // =========================================================================
  // Garage floor, side walls & slate roof
  addBox(root, 10.4, 0.28, 12.4, -18.2, 0.14, 4.0, mats.paverDriveway, false, true);
  addBox(root, 0.35, 3.8, 12.4, -23.2, 2.04, 4.0, mats.limestoneWall, true, true);
  addBox(root, 10.4, 3.8, 0.35, -18.2, 2.04, -2.0, mats.limestoneWall, true, true);
  addBox(root, 10.8, 0.35, 13.0, -18.2, 4.05, 4.0, mats.slateRoof, true, true);
  // Dual architectural dark-framed frosted glass garage doors
  [-20.6, -15.8].forEach((gx) => {
    addBox(root, 4.1, 2.9, 0.14, gx, 1.72, 10.05, mats.darkSteel, true, true);
    addBox(root, 3.85, 2.65, 0.16, gx, 1.72, 10.08, mats.glassWindow);
  });

  // Two detailed 3D luxury vehicles parked in driveway parking court
  const suv = buildLuxuryCar(mats.carBodyObsidian, true);
  suv.position.set(-19.6, 0.06, 15.8);
  suv.rotation.y = 0.12;
  root.add(suv);

  const coupe = buildLuxuryCar(mats.carBodySilver, false);
  coupe.position.set(-14.2, 0.06, 17.5);
  coupe.rotation.y = -0.18;
  root.add(coupe);

  // =========================================================================
  // 5. MAIN MULTI-FAMILY NEW YORK RESIDENCE STRUCTURE (x = -13..+13, z = -11..+9)
  // =========================================================================
  // Foundation plinth + Ground Floor split: Foyer marble center + Oak wings
  addBox(root, 26.6, 0.28, 20.6, 0, 0.14, -1.0, mats.accentStone, false, true);
  addBox(root, 7.6, 0.06, 20.0, 0, 0.31, -1.0, mats.marbleFloor, false, true); // Foyer center strip
  addBox(root, 9.2, 0.06, 20.0, -8.4, 0.31, -1.0, mats.oakFloor, false, true); // West wing oak
  addBox(root, 9.2, 0.06, 20.0, 8.4, 0.31, -1.0, mats.oakFloor, false, true);  // East wing oak

  // Exterior Front Wall (z = +9.0) with centered 3.4m x 3.4m Grand Portico Door Opening
  addBox(root, 11.3, 4.2, 0.42, -7.35, 2.4, 9.0, mats.limestoneWall, true, true);
  addBox(root, 11.3, 4.2, 0.42, 7.35, 2.4, 9.0, mats.limestoneWall, true, true);
  addBox(root, 3.5, 0.9, 0.42, 0, 4.05, 9.0, mats.limestoneWall, true, true); // Transom lintel above doors

  // Grand Stone Entrance Portico Columns & Balcony Canopy
  [-2.6, 2.6].forEach((cx) => {
    addBox(root, 0.55, 4.2, 0.55, cx, 2.4, 11.6, mats.limestoneWall, true, true);
    addBox(root, 0.25, 0.35, 0.25, cx, 2.5, 11.95, mats.warmEmissive); // Portico sconce lanterns
  });
  addBox(root, 6.8, 0.38, 3.2, 0, 4.58, 10.6, mats.limestoneWall, true, true);

  // Front Floor-to-Ceiling Mullioned Windows (Ground Floor Living & Dining facades)
  [-8.5, 8.5].forEach((wx) => {
    addBox(root, 5.2, 2.8, 0.48, wx, 2.1, 9.02, mats.glassWindow);
    addBox(root, 5.3, 0.14, 0.52, wx, 0.72, 9.02, mats.darkSteel);
    addBox(root, 5.3, 0.14, 0.52, wx, 3.5, 9.02, mats.darkSteel);
  });

  // Animated Hinged Double Front Doors (Walnut + Frosted Glass)
  const leftFrontDoorPivot = new THREE.Group();
  leftFrontDoorPivot.position.set(-1.7, 0.32, 9.0);
  addBox(leftFrontDoorPivot, 1.66, 3.3, 0.12, 0.84, 1.65, 0, mats.walnutWood, true, true);
  addBox(leftFrontDoorPivot, 0.9, 2.2, 0.14, 0.84, 1.85, 0, mats.glassWindow);
  addBox(leftFrontDoorPivot, 0.08, 0.5, 0.22, 1.48, 1.5, 0, mats.brushedBrass);
  root.add(leftFrontDoorPivot);

  const rightFrontDoorPivot = new THREE.Group();
  rightFrontDoorPivot.position.set(1.7, 0.32, 9.0);
  addBox(rightFrontDoorPivot, 1.66, 3.3, 0.12, -0.84, 1.65, 0, mats.walnutWood, true, true);
  addBox(rightFrontDoorPivot, 0.9, 2.2, 0.14, -0.84, 1.85, 0, mats.glassWindow);
  addBox(rightFrontDoorPivot, 0.08, 0.5, 0.22, -1.48, 1.5, 0, mats.brushedBrass);
  root.add(rightFrontDoorPivot);

  // Exterior Side Walls (West x = -13.0, East x = +13.0 with wide windows toward Pool!)
  addBox(root, 0.42, 8.4, 20.4, -13.0, 4.5, -1.0, mats.limestoneWall, true, true);
  // East Wall (Pool View): lower masonry plinth + panoramic glass wall + upper floor wall
  addBox(root, 0.42, 1.1, 20.4, 13.0, 0.85, -1.0, mats.limestoneWall, true, true);
  addBox(root, 0.32, 3.2, 18.0, 13.0, 2.8, -1.0, mats.glassWindow);
  addBox(root, 0.42, 4.4, 20.4, 13.0, 6.5, -1.0, mats.limestoneWall, true, true);

  // Rear Exterior Wall (z = -11.0): Ground wall + Upper Floor Balcony Opening (x = +3.5 .. +9.5)
  addBox(root, 26.4, 4.2, 0.42, 0, 2.4, -11.0, mats.limestoneWall, true, true);
  // Level 2 Front Wall (x = -13..+13, z = +9.0) with wide New York windows
  addBox(root, 26.4, 4.1, 0.42, 0, 6.65, 9.0, mats.limestoneWall, true, true);
  [-8.5, 0, 8.5].forEach((wx) => {
    addBox(root, 4.8, 2.4, 0.48, wx, 6.75, 9.02, mats.glassWindow);
  });
  // Level 2 Rear Wall with 5.4m Sliding Glass Terrace Opening at x = +6.5
  addBox(root, 16.8, 4.1, 0.42, -4.6, 6.65, -11.0, mats.limestoneWall, true, true);
  addBox(root, 3.8, 4.1, 0.42, 11.2, 6.65, -11.0, mats.limestoneWall, true, true);
  addBox(root, 5.6, 0.8, 0.42, 6.5, 8.3, -11.0, mats.limestoneWall, true, true);

  // Upper Rear Terrace Balcony Deck (z = -15..-11, x = +2..+12) + Glass Guardrail
  addBox(root, 10.4, 0.24, 4.4, 7.0, 4.58, -13.1, mats.paverDriveway, true, true);
  addBox(root, 10.2, 1.05, 0.08, 7.0, 5.2, -15.2, mats.glassWindow);
  addBox(root, 10.3, 0.08, 0.1, 7.0, 5.75, -15.2, mats.brushedBrass);

  // Animated Sliding Glass Terrace Doors on Upper Level (x = +6.5, z = -11.0)
  const patioDoorLeft = addBox(root, 2.75, 3.2, 0.1, 5.15, 6.25, -11.0, mats.glassWindow);
  const patioDoorRight = addBox(root, 2.75, 3.2, 0.1, 7.85, 6.25, -11.0, mats.glassWindow);

  // Level 2 Floor Slab with Large Double-Height Central Foyer/Stairwell Void
  // Left wing slab (x = -13..-3.2)
  addBox(root, 9.8, 0.28, 20.0, -8.1, 4.52, -1.0, mats.oakFloor, true, true);
  // Right wing slab (x = +3.2..+13)
  addBox(root, 9.8, 0.28, 20.0, 8.1, 4.52, -1.0, mats.oakFloor, true, true);
  // Rear connecting bridge mezzanine (x = -3.2..+3.2, z = -11..-3.6)
  addBox(root, 6.4, 0.28, 7.4, 0, 4.52, -7.3, mats.oakFloor, true, true);
  // Glass mezzanine safety railing overlooking foyer
  addBox(root, 6.4, 1.02, 0.08, 0, 5.15, -3.65, mats.glassWindow);
  addBox(root, 6.4, 0.08, 0.12, 0, 5.68, -3.65, mats.brushedBrass);

  // Pitched Slate Hip Roof + Upper Ceiling
  addBox(root, 26.8, 0.28, 20.8, 0, 8.75, -1.0, mats.ceilingPlaster, false, true);
  const roofGeo = trackGeo(new THREE.ConeGeometry(19.2, 4.2, 4));
  roofGeo.rotateY(Math.PI / 4);
  const mainRoof = new THREE.Mesh(roofGeo, mats.slateRoof);
  mainRoof.position.set(0, 10.9, -1.0);
  mainRoof.scale.set(1.12, 1.0, 0.88);
  mainRoof.castShadow = enableShadows;
  root.add(mainRoof);

  // =========================================================================
  // 6. GROUND FLOOR ROOMS: FOYER STAIRCASE, LIVING ROOM, DINING, KITCHEN, BEDROOM 1 & BATH 1
  // =========================================================================
  // Grand Foyer Crystal Chandelier
  buildChandelier(root, 0, 7.2, 5.2, 1.35);

  // Sweeping Staircase rising from Foyer (x = 0, z = +1.0, y = 0.3) -> Mezzanine (z = -3.6, y = 4.6)
  for (let s = 0; s < 14; s++) {
    const sy = 0.46 + s * 0.3;
    const sz = 1.4 - s * 0.38;
    addBox(root, 2.8, 0.14, 0.4, 0, sy, sz, mats.walnutWood, true, true);
  }

  // --- DRAWING / LIVING ROOM (West Ground Wing: x = -12.5..-3.5, z = -1..+8.5) ---
  // Partition wall with wide 4.4m arch into foyer
  addBox(root, 0.25, 4.2, 3.2, -3.4, 2.4, 7.2, mats.interiorWall);
  addBox(root, 0.25, 4.2, 7.8, -3.4, 2.4, -7.0, mats.interiorWall);
  // Textured Rug + L-Shaped Bouclé Sectional Sofa + Coffee Table + Fireplace
  addBox(root, 5.4, 0.03, 4.4, -8.2, 0.33, 3.6, mats.boucleFabric);
  addBox(root, 3.6, 0.52, 1.05, -8.2, 0.58, 5.1, mats.boucleFabric, true, true);
  addBox(root, 1.05, 0.52, 3.2, -6.2, 0.58, 4.0, mats.boucleFabric, true, true);
  addBox(root, 1.8, 0.38, 1.0, -8.4, 0.52, 3.4, mats.walnutWood, true, true);
  // Stone Fireplace Hearth + Glowing Embers + Wall Art on West Wall (x = -12.6)
  addBox(root, 0.75, 4.1, 2.8, -12.5, 2.38, 3.4, mats.accentStone, true, true);
  addBox(root, 0.22, 0.7, 1.45, -12.1, 0.95, 3.4, mats.warmEmissive);
  addBox(root, 0.14, 1.25, 2.1, -12.12, 2.6, 3.4, mats.darkSteel); // 85" Living Room TV

  // --- GROUND BEDROOM #1 & EN-SUITE BATHROOM #1 (Rear West Ground Wing: x = -12.5..-3.6, z = -10.8..-2.2) ---
  // Partition between Living Room & Ground Suite with wide doorway at x = -8.0
  addBox(root, 3.6, 4.2, 0.24, -11.0, 2.4, -1.6, mats.interiorWall);
  addBox(root, 2.4, 4.2, 0.24, -4.6, 2.4, -1.6, mats.interiorWall);
  buildFurnishedBed(root, -9.8, 0.33, -6.8, Math.PI / 2, false);
  buildSpaBathroom(root, -6.1, 0.33, -8.2, 0, false);

  // --- FORMAL 10-SEAT DINING ROOM (East Ground Front: x = +3.5..+12.5, z = +1.0..+8.5) ---
  buildChandelier(root, 8.2, 3.7, 4.6, 1.15);
  addBox(root, 3.8, 0.12, 1.45, 8.2, 1.08, 4.6, mats.walnutWood, true, true); // Table top
  addBox(root, 0.24, 0.72, 0.24, 6.8, 0.68, 4.6, mats.brushedBrass);
  addBox(root, 0.24, 0.72, 0.24, 9.6, 0.68, 4.6, mats.brushedBrass);
  // 8 Upholstered Dining Chairs
  [-1.2, -0.4, 0.4, 1.2].forEach((cx) => {
    [3.55, 5.65].forEach((cz) => {
      addBox(root, 0.48, 0.48, 0.48, 8.2 + cx, 0.56, cz, mats.boucleFabric, true, true);
      addBox(root, 0.48, 0.52, 0.08, 8.2 + cx, 1.0, cz + (cz < 4.6 ? -0.2 : 0.2), mats.walnutWood);
    });
  });

  // --- CHEF'S KITCHEN (East Ground Rear: x = +3.5..+12.5, z = -10.8..-0.5) ---
  // Calacatta Marble Waterfall Island
  addBox(root, 4.2, 0.96, 1.45, 8.0, 0.8, -4.2, mats.marbleCounter, true, true);
  // 4 Walnut & Brass Barstools at Island
  [-1.3, -0.45, 0.45, 1.3].forEach((bx) => {
    addBox(root, 0.42, 0.68, 0.42, 8.0 + bx, 0.66, -3.15, mats.walnutWood);
    addBox(root, 0.44, 0.08, 0.44, 8.0 + bx, 1.02, -3.15, mats.boucleFabric);
  });
  // Rear Walnut Cabinetry Wall + Stainless Double Fridge + Range Hood
  addBox(root, 8.4, 3.1, 0.78, 8.2, 1.85, -10.4, mats.walnutWood, true, true);
  addBox(root, 1.45, 2.35, 0.88, 4.8, 1.48, -10.35, mats.chromeMetal, true, true); // Sub-Zero fridge
  addBox(root, 1.35, 0.92, 0.86, 8.0, 0.78, -10.35, mats.darkSteel); // Gas range
  addBox(root, 1.4, 1.25, 0.55, 8.0, 2.95, -10.4, mats.chromeMetal); // Chimney hood

  // =========================================================================
  // 7. UPPER LEVEL: 4 BEDROOMS (#2-#5) & 3 BATHROOMS (#2-#4) -> TOTAL 5 BED, 4 BATH
  // =========================================================================
  // --- MASTER BEDROOM SUITE #2 (East Rear Upper: x = +3.5..+12.5, z = -10.6..+0.5) ---
  buildFurnishedBed(root, 8.4, 4.67, -5.2, -Math.PI / 2, true);
  addBox(root, 1.7, 0.45, 0.6, 5.9, 4.9, -5.2, mats.boucleFabric); // Foot-of-bed lounge bench
  // Partition to Master Spa Bath with wide 2.8m portal at x = +5.2
  addBox(root, 5.2, 3.8, 0.24, 10.2, 6.6, 0.8, mats.interiorWall);

  // --- MASTER SPA BATHROOM #2 (East Front Upper: x = +3.5..+12.5, z = +1.0..+8.6) ---
  buildSpaBathroom(root, 8.4, 4.67, 5.0, Math.PI, true);

  // --- WEST FAMILY WING: BEDROOMS #3, #4, #5 & BATHROOMS #3, #4 (x = -12.6..-3.4) ---
  // Bedroom #3 (West Front Upper: z = +2.5..+8.6)
  buildFurnishedBed(root, -9.6, 4.67, 5.6, Math.PI / 2, false);
  // Bathroom #3 (West Mid Upper: z = -1.5..+2.2)
  buildSpaBathroom(root, -8.8, 4.67, 0.2, Math.PI / 2, false);
  // Bedroom #4 (West Rear Upper: z = -10.6..-3.2)
  buildFurnishedBed(root, -10.0, 4.67, -7.2, Math.PI / 2, false);
  // Bedroom #5 & Bathroom #4 (Center-Rear Upper Suite: x = -3.8..+3.0, z = -10.6..-4.5)
  buildFurnishedBed(root, -1.6, 4.67, -8.4, 0, false);
  buildSpaBathroom(root, 1.9, 4.67, -8.5, -Math.PI / 2, false);

  // =========================================================================
  // 8. SINGLE CONTINUOUS SILKY-SMOOTH CINEMA CAMERA FLIGHT SPLINES (0.0 -> 1.0)
  // =========================================================================
  const cameraPath = new THREE.CatmullRomCurve3(
    [
      new THREE.Vector3(24.0, 22.0, 46.0),  // 0.00 High New York aerial approach
      new THREE.Vector3(22.0, 9.2, 14.0),   // 0.08 Swoop over illuminated garden & pool
      new THREE.Vector3(10.0, 4.8, 25.0),   // 0.16 Sweeping across front lawn toward driveway
      new THREE.Vector3(-12.5, 3.4, 24.5),  // 0.22 Showcase parking court, garage & luxury SUVs
      new THREE.Vector3(0.0, 2.25, 16.5),   // 0.27 Line up on grand portico (Front Doors Swing Open!)
      new THREE.Vector3(0.0, 2.15, 7.2),    // 0.33 Glide through open doors into marble Grand Foyer
      new THREE.Vector3(-5.8, 2.05, 4.5),   // 0.40 Sweep into Drawing/Living Room (fireplace & sofa)
      new THREE.Vector3(-6.2, 2.05, -2.5),  // 0.46 Glance through Ground Bedroom #1 & Bath #1
      new THREE.Vector3(2.2, 2.15, 3.8),    // 0.52 Cross Foyer into Formal 10-seat Dining Room
      new THREE.Vector3(7.2, 2.15, 1.0),    // 0.57 Dining chandelier & pool-view glass wall
      new THREE.Vector3(6.8, 2.1, -5.2),    // 0.62 Chef's Kitchen waterfall island & range
      new THREE.Vector3(0.2, 3.5, 0.2),     // 0.68 Ascend curved foyer staircase cleanly into stairwell
      new THREE.Vector3(0.0, 6.25, -2.0),   // 0.73 Upper mezzanine gallery overlook
      new THREE.Vector3(5.8, 6.2, 2.5),     // 0.78 Master Spa Bath #2 (soaking tub, glass shower)
      new THREE.Vector3(-5.2, 6.2, 2.2),    // 0.83 West Family Wing (Bedrooms #3, #4, #5 & Baths #3, #4)
      new THREE.Vector3(6.2, 6.2, -3.0),    // 0.88 Sweep across Master Bedroom #2 toward glass terrace doors
      new THREE.Vector3(6.8, 6.3, -13.8),   // 0.93 Exit smoothly onto Rear Upper Balcony overlooking pool
      new THREE.Vector3(22.0, 17.5, -28.0), // 1.00 Soar back over illuminated estate & NY skyline
    ],
    false,
    'centripetal'
  );

  const lookAtPath = new THREE.CatmullRomCurve3(
    [
      new THREE.Vector3(0.0, 4.2, 2.0),
      new THREE.Vector3(18.0, 1.2, -2.0),
      new THREE.Vector3(-8.0, 2.2, 10.0),
      new THREE.Vector3(-16.0, 1.6, 12.0),
      new THREE.Vector3(0.0, 2.1, 2.0),
      new THREE.Vector3(0.0, 2.8, -1.0),
      new THREE.Vector3(-11.0, 1.8, 3.2),
      new THREE.Vector3(-8.5, 1.5, -8.0),
      new THREE.Vector3(8.5, 1.9, 4.4),
      new THREE.Vector3(8.2, 1.7, -5.5),
      new THREE.Vector3(7.8, 1.6, -9.8),
      new THREE.Vector3(0.0, 5.2, -2.5),
      new THREE.Vector3(6.5, 5.8, 2.5),
      new THREE.Vector3(9.0, 5.7, 5.5),
      new THREE.Vector3(-9.5, 5.7, -1.0),
      new THREE.Vector3(7.0, 5.8, -11.5),
      new THREE.Vector3(19.0, 1.8, -4.0),
      new THREE.Vector3(0.0, 5.0, -2.0),
    ],
    false,
    'centripetal'
  );

  return {
    root,
    leftFrontDoorPivot,
    rightFrontDoorPivot,
    patioDoorLeft,
    patioDoorRight,
    cameraPath,
    lookAtPath,
    dispose: () => {
      geometries.forEach((g) => g.dispose());
      tempMatrices.length = 0;
    },
  };
}
