"use client";

import React, { useEffect, useRef } from "react";
import * as THREE from "three";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";

export type PavilionViewMode = "exterior" | "inside";

interface SacredSanctuary3DProps {
  /** 0 = majestic full exterior silhouette; 1 = camera flies inside the hollow pillars */
  flyInsideProgress?: number;
  /** Controlled target view preset */
  viewMode?: PavilionViewMode;
  onChangeViewMode?: (mode: PavilionViewMode) => void;
  className?: string;
}

/**
 * Generates seamless warm cream limestone plaster texture with fine travertine pores,
 * horizontal stone masonry seams, and thin metallic gold kintsugi hairline veins.
 */
function createSandstoneTextures() {
  const size = 1024;
  const diffCanvas = document.createElement("canvas");
  diffCanvas.width = size;
  diffCanvas.height = size;
  const dctx = diffCanvas.getContext("2d")!;

  const bumpCanvas = document.createElement("canvas");
  bumpCanvas.width = size;
  bumpCanvas.height = size;
  const bctx = bumpCanvas.getContext("2d")!;

  // Luminous cream limestone base (#ede2cf)
  dctx.fillStyle = "#ece1ce";
  dctx.fillRect(0, 0, size, size);

  bctx.fillStyle = "#808080";
  bctx.fillRect(0, 0, size, size);

  // Subtle weathered sandstone blotches
  for (let i = 0; i < 420; i++) {
    const x = Math.random() * size;
    const y = Math.random() * size;
    const r = 18 + Math.random() * 68;
    const grad = dctx.createRadialGradient(x, y, 2, x, y, r);
    const warm = i % 2 === 0 ? "rgba(218, 200, 172, 0.22)" : "rgba(255, 251, 244, 0.26)";
    grad.addColorStop(0, warm);
    grad.addColorStop(1, "rgba(236, 225, 206, 0)");
    dctx.fillStyle = grad;
    dctx.fillRect(x - r, y - r, r * 2, r * 2);
  }

  // Fine mineral grain
  for (let i = 0; i < 9000; i++) {
    const x = Math.random() * size;
    const y = Math.random() * size;
    const shade = 195 + Math.floor(Math.random() * 48);
    dctx.fillStyle = `rgba(${shade - 18}, ${shade - 26}, ${shade - 38}, 0.25)`;
    dctx.fillRect(x, y, 2, 2);

    const bShade = 110 + Math.floor(Math.random() * 36);
    bctx.fillStyle = `rgb(${bShade},${bShade},${bShade})`;
    bctx.fillRect(x, y, 2, 2);
  }

  // Horizontal masonry block joints
  for (let y = 128; y < size; y += 128) {
    dctx.strokeStyle = "rgba(155, 134, 104, 0.28)";
    dctx.lineWidth = 2;
    dctx.beginPath();
    dctx.moveTo(0, y);
    dctx.lineTo(size, y);
    dctx.stroke();

    bctx.strokeStyle = "#484848";
    bctx.lineWidth = 3;
    bctx.beginPath();
    bctx.moveTo(0, y);
    bctx.lineTo(size, y);
    bctx.stroke();
  }

  // Hairline kintsugi gold crack veins
  dctx.strokeStyle = "#c89635";
  dctx.lineWidth = 2.2;
  dctx.beginPath();
  dctx.moveTo(140, 80);
  dctx.lineTo(290, 280);
  dctx.lineTo(410, 420);
  dctx.lineTo(540, 710);
  dctx.moveTo(760, 140);
  dctx.lineTo(680, 390);
  dctx.lineTo(790, 620);
  dctx.stroke();

  const map = new THREE.CanvasTexture(diffCanvas);
  map.colorSpace = THREE.SRGBColorSpace;
  map.wrapS = THREE.RepeatWrapping;
  map.wrapT = THREE.RepeatWrapping;
  map.repeat.set(2, 2);

  const bumpMap = new THREE.CanvasTexture(bumpCanvas);
  bumpMap.wrapS = THREE.RepeatWrapping;
  bumpMap.wrapT = THREE.RepeatWrapping;
  bumpMap.repeat.set(2, 2);

  return { map, bumpMap };
}

/**
 * Generates crisp carved interior epigraphy wall panel textures in pale warm limestone
 * with Chola border ornamental frames and golden chiseled typography.
 */
function createInscriptionPanelTexture(
  chapter: string,
  headline: string,
  body: string
): THREE.CanvasTexture {
  const canvas = document.createElement("canvas");
  canvas.width = 1024;
  canvas.height = 1024;
  const ctx = canvas.getContext("2d")!;

  // Sunlit interior stone background (#ede0c9)
  ctx.fillStyle = "#eadcc4";
  ctx.fillRect(0, 0, 1024, 1024);

  // Fine mineral grain
  for (let i = 0; i < 4500; i++) {
    ctx.fillStyle = i % 2 === 0 ? "rgba(155, 134, 100, 0.14)" : "rgba(255, 250, 240, 0.18)";
    ctx.fillRect(Math.random() * 1024, Math.random() * 1024, 2.5, 2.5);
  }

  // Carved double border frame
  ctx.strokeStyle = "#8a5d14";
  ctx.lineWidth = 8;
  ctx.strokeRect(48, 48, 928, 928);
  ctx.strokeStyle = "rgba(92, 74, 48, 0.45)";
  ctx.lineWidth = 3;
  ctx.strokeRect(72, 72, 880, 880);

  // Ornamental diamond corner spurs matching World of Madhavan
  const drawDiamond = (cx: number, cy: number, r: number, color: string) => {
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.moveTo(cx, cy - r);
    ctx.lineTo(cx + r * 0.72, cy);
    ctx.lineTo(cx, cy + r);
    ctx.lineTo(cx - r * 0.72, cy);
    ctx.closePath();
    ctx.fill();
  };
  drawDiamond(110, 110, 18, "#9c6d1e");
  drawDiamond(914, 110, 18, "#9c6d1e");
  drawDiamond(110, 914, 18, "#9c6d1e");
  drawDiamond(914, 914, 18, "#9c6d1e");

  // Top Compass divider emblem
  ctx.strokeStyle = "#8a5d14";
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.arc(512, 200, 56, 0, Math.PI * 2);
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(512, 146);
  ctx.lineTo(548, 254);
  ctx.moveTo(512, 146);
  ctx.lineTo(476, 254);
  ctx.moveTo(484, 214);
  ctx.lineTo(540, 214);
  ctx.stroke();

  // Chapter line
  ctx.fillStyle = "#8a5d14";
  ctx.font = "600 28px monospace";
  ctx.textAlign = "center";
  ctx.fillText(chapter.toUpperCase(), 512, 330);

  // Chiseled Headline wrapped cleanly
  ctx.fillStyle = "#1c1814";
  ctx.font = "700 62px Georgia, serif";
  const words = headline.split(" ");
  let line = "";
  let y = 435;
  for (const w of words) {
    const test = line ? `${line} ${w}` : w;
    if (ctx.measureText(test).width > 760) {
      ctx.fillText(line, 512, y);
      line = w;
      y += 78;
    } else {
      line = test;
    }
  }
  if (line) ctx.fillText(line, 512, y);

  // Gold horizontal divider
  ctx.strokeStyle = "#b38126";
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(280, y + 48);
  ctx.lineTo(744, y + 48);
  ctx.stroke();
  drawDiamond(512, y + 48, 12, "#8a5d14");

  // Narrative body text
  ctx.fillStyle = "#463d33";
  ctx.font = "italic 34px Georgia, serif";
  const bWords = body.split(" ");
  let bLine = "";
  let by = y + 118;
  for (const w of bWords) {
    const test = bLine ? `${bLine} ${w}` : w;
    if (ctx.measureText(test).width > 780) {
      ctx.fillText(bLine, 512, by);
      bLine = w;
      by += 48;
    } else {
      bLine = test;
    }
  }
  if (bLine) ctx.fillText(bLine, 512, by);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

/**
 * Creates a cusped multi-lobe temple arch opening geometry spanning `spanWidth`.
 */
function createCuspedArchGeometry(spanWidth: number, height: number, depth: number) {
  const hw = spanWidth / 2;
  const shape = new THREE.Shape();
  // Outer rectangular spandrel frame
  shape.moveTo(-hw, 0);
  shape.lineTo(-hw, height);
  shape.lineTo(hw, height);
  shape.lineTo(hw, 0);

  // Inner carved cusped arch cutout walking right -> left along inner arch curve
  const archW = hw * 0.78;
  const springY = height * 0.42;
  const topY = height * 0.86;
  shape.lineTo(archW, 0);
  shape.lineTo(archW, springY);
  // 3-lobe scalloped Indian arch curve
  shape.bezierCurveTo(archW, springY + 0.34, archW * 0.56, springY + 0.45, archW * 0.38, springY + 0.62);
  shape.bezierCurveTo(archW * 0.24, topY - 0.08, archW * 0.08, topY, 0, topY + 0.08);
  shape.bezierCurveTo(-archW * 0.08, topY, -archW * 0.24, topY - 0.08, -archW * 0.38, springY + 0.62);
  shape.bezierCurveTo(-archW * 0.56, springY + 0.45, -archW, springY + 0.34, -archW, springY);
  shape.lineTo(-archW, 0);
  shape.closePath();

  const geo = new THREE.ExtrudeGeometry(shape, {
    depth,
    bevelEnabled: true,
    bevelThickness: 0.04,
    bevelSize: 0.035,
    bevelSegments: 2,
    curveSegments: 16,
  });
  geo.translate(0, 0, -depth / 2);
  return geo;
}

export function SacredSanctuary3D({
  flyInsideProgress = 0,
  viewMode,
  onChangeViewMode,
  className = "",
}: SacredSanctuary3DProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const stateRef = useRef({
    flyTarget: flyInsideProgress,
    dragYaw: 0.35,
    dragPitch: 0.06,
  });

  // Allow either scroll-driven progress or explicit viewMode toggle
  useEffect(() => {
    if (viewMode === "inside") {
      stateRef.current.flyTarget = 1;
    } else if (viewMode === "exterior") {
      stateRef.current.flyTarget = Math.min(flyInsideProgress, 0.15);
    } else {
      stateRef.current.flyTarget = flyInsideProgress;
    }
  }, [flyInsideProgress, viewMode]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const width = container.clientWidth || 720;
    const height = container.clientHeight || 540;

    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0xfaf6ee);
    scene.fog = new THREE.Fog(0xfaf6ee, 22, 48);

    const camera = new THREE.PerspectiveCamera(40, width / height, 0.1, 100);
    camera.position.set(0, 3.0, 9.8);

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: "high-performance" });
    } catch {
      return;
    }
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.NoToneMapping;
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    container.innerHTML = "";
    container.appendChild(renderer.domElement);

    // Metallic reflections for brass finials & inlaid rings
    const pmrem = new THREE.PMREMGenerator(renderer);
    scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;

    // Bright Daylight Architectural Gallery Lighting (no gloomy dark corners)
    const hemi = new THREE.HemisphereLight(0xfffdf8, 0xe8d9bf, 1.85);
    scene.add(hemi);

    const sun = new THREE.DirectionalLight(0xfff6e5, 1.65);
    sun.position.set(7.5, 12, 8.5);
    sun.castShadow = true;
    sun.shadow.mapSize.set(2048, 2048);
    sun.shadow.camera.near = 2;
    sun.shadow.camera.far = 32;
    sun.shadow.camera.left = -6;
    sun.shadow.camera.right = 6;
    sun.shadow.camera.top = 7;
    sun.shadow.camera.bottom = -4;
    sun.shadow.bias = -0.0005;
    scene.add(sun);

    // Soft warm bounce light strictly inside the open stone cavity so interior murals read vividly
    const interiorGlow = new THREE.PointLight(0xffe7bd, 2.2, 10);
    interiorGlow.position.set(0, 2.5, 0);
    scene.add(interiorGlow);

    // Floor shadow receiver matching exact cream background
    const shadowFloor = new THREE.Mesh(
      new THREE.CircleGeometry(14, 64),
      new THREE.ShadowMaterial({ color: 0x5d492c, opacity: 0.14 })
    );
    shadowFloor.rotation.x = -Math.PI / 2;
    shadowFloor.position.y = 0;
    shadowFloor.receiveShadow = true;
    scene.add(shadowFloor);

    // --- MATERIALS & TEXTURES ---
    const { map: stoneMap, bumpMap: stoneBump } = createSandstoneTextures();
    const stoneMat = new THREE.MeshStandardMaterial({
      map: stoneMap,
      bumpMap: stoneBump,
      bumpScale: 0.018,
      color: 0xf7efe1,
      roughness: 0.84,
      metalness: 0.04,
    });

    const trimStoneMat = new THREE.MeshStandardMaterial({
      map: stoneMap,
      bumpMap: stoneBump,
      bumpScale: 0.012,
      color: 0xebd9bc,
      roughness: 0.78,
      metalness: 0.06,
    });

    const brassMat = new THREE.MeshStandardMaterial({
      color: 0xc99636,
      metalness: 0.92,
      roughness: 0.24,
    });

    const darkBronzeMat = new THREE.MeshStandardMaterial({
      color: 0x6b4b16,
      metalness: 0.85,
      roughness: 0.34,
    });

    // Load cropped flow art textures for inside walls & floor compass
    const texLoader = new THREE.TextureLoader();
    const compassTex = texLoader.load("/assets/monument/mural_compass.webp");
    compassTex.colorSpace = THREE.SRGBColorSpace;
    const buildersTex = texLoader.load("/assets/monument/mural_builders.webp");
    buildersTex.colorSpace = THREE.SRGBColorSpace;

    const tabletTex1 = createInscriptionPanelTexture(
      "Chronicle 01 · Under The Hood",
      "Diagnose the seam before polishing the frame.",
      "Fixing my own car taught me that systems reveal their truth only under stress—from PostgreSQL policies to clinic PDFs."
    );
    const tabletTex2 = createInscriptionPanelTexture(
      "Chronicle 02 · Pressure & Time",
      "Only what holds survives the cut.",
      "Across hospitals, mandis, classrooms & retail counters—architecting software that endures when shiny trends break."
    );

    // --- MASTER MONUMENT GROUP (rotates smoothly) ---
    const pavilion = new THREE.Group();
    scene.add(pavilion);

    // 1. Stepped Chola Plinth Base (LatheGeometry matching Hero Plinth silhouette)
    const plinthPts = [
      new THREE.Vector2(0.0, 0.0),
      new THREE.Vector2(3.38, 0.0),
      new THREE.Vector2(3.35, 0.16),
      new THREE.Vector2(3.16, 0.24),
      new THREE.Vector2(3.12, 0.38),
      new THREE.Vector2(2.82, 0.48),
      new THREE.Vector2(2.74, 0.62),
      new THREE.Vector2(2.92, 0.72),
      new THREE.Vector2(2.90, 0.86),
      new THREE.Vector2(0.0, 0.86),
    ];
    const plinthGeo = new THREE.LatheGeometry(plinthPts, 48);
    const plinthMesh = new THREE.Mesh(plinthGeo, stoneMat);
    plinthMesh.castShadow = true;
    plinthMesh.receiveShadow = true;
    pavilion.add(plinthMesh);

    // Brass kintsugi ring encircling plinth terrace lip
    const plinthGoldRing = new THREE.Mesh(
      new THREE.TorusGeometry(2.86, 0.025, 12, 64),
      brassMat
    );
    plinthGoldRing.rotation.x = Math.PI / 2;
    plinthGoldRing.position.y = 0.86;
    pavilion.add(plinthGoldRing);

    // 2. INLAID GOLDEN COMPASS FLOOR INSIDE PAVILION COURTYARD
    const floorCompassMat = new THREE.MeshStandardMaterial({
      map: compassTex,
      roughness: 0.72,
      metalness: 0.08,
    });
    const floorDisk = new THREE.Mesh(
      new THREE.CircleGeometry(2.15, 64),
      floorCompassMat
    );
    floorDisk.rotation.x = -Math.PI / 2;
    floorDisk.position.y = 0.866;
    floorDisk.receiveShadow = true;
    pavilion.add(floorDisk);

    // 3. 8 OCTAGONAL CARVED COLUMNS + CUSPED ARCHWAYS + ALTERNATING INTERIOR PAINTINGS
    const SIDES = 8;
    const R = 2.42;
    const colBaseY = 0.86;
    const colH = 3.15;
    const colPositions: THREE.Vector3[] = [];

    for (let i = 0; i < SIDES; i++) {
      const ang = (i / SIDES) * Math.PI * 2 + Math.PI / 8;
      const px = Math.cos(ang) * R;
      const pz = Math.sin(ang) * R;
      colPositions.push(new THREE.Vector3(px, colBaseY, pz));

      const colGroup = new THREE.Group();
      colGroup.position.set(px, colBaseY, pz);
      colGroup.rotation.y = -ang;

      // Pedestal block under column
      const colFoot = new THREE.Mesh(
        new THREE.BoxGeometry(0.42, 0.28, 0.42),
        trimStoneMat
      );
      colFoot.position.y = 0.14;
      colFoot.castShadow = true;
      colFoot.receiveShadow = true;
      colGroup.add(colFoot);

      // 12-flute column shaft
      const shaft = new THREE.Mesh(
        new THREE.CylinderGeometry(0.145, 0.17, colH - 0.52, 12),
        stoneMat
      );
      shaft.position.y = 0.28 + (colH - 0.52) / 2;
      shaft.castShadow = true;
      shaft.receiveShadow = true;
      colGroup.add(shaft);

      // Brass neck collar ring
      const collar = new THREE.Mesh(
        new THREE.TorusGeometry(0.165, 0.018, 10, 24),
        brassMat
      );
      collar.rotation.x = Math.PI / 2;
      collar.position.y = colH - 0.34;
      colGroup.add(collar);

      // Stepped Chola bracket capital
      const cap = new THREE.Mesh(
        new THREE.CylinderGeometry(0.27, 0.16, 0.28, 8),
        trimStoneMat
      );
      cap.position.y = colH - 0.14;
      cap.castShadow = true;
      colGroup.add(cap);

      pavilion.add(colGroup);
    }

    // Build cusped arches across every bay + mount 4 alternating painted stone murals inside bays 1, 3, 5, 7
    const baySpan = 2 * R * Math.sin(Math.PI / SIDES) - 0.18;
    const archGeo = createCuspedArchGeometry(baySpan, 1.38, 0.24);
    const muralTextures = [buildersTex, tabletTex1, compassTex, tabletTex2];

    for (let i = 0; i < SIDES; i++) {
      const p1 = colPositions[i];
      const p2 = colPositions[(i + 1) % SIDES];
      const mid = new THREE.Vector3().addVectors(p1, p2).multiplyScalar(0.5);
      const ang = Math.atan2(p2.x - p1.x, p2.z - p1.z);

      const archMesh = new THREE.Mesh(archGeo, trimStoneMat);
      archMesh.position.set(mid.x, colBaseY + colH - 1.48, mid.z);
      archMesh.rotation.y = ang + Math.PI / 2;
      archMesh.castShadow = true;
      archMesh.receiveShadow = true;
      pavilion.add(archMesh);

      // Mount recessed carved sandstone Mural/Epigraphy Tablets INSIDE alternating bays (1, 3, 5, 7)
      // Leaving bays 0, 2, 4, 6 completely OPEN arches to look/fly directly inside!
      if (i % 2 === 1) {
        const tex = muralTextures[Math.floor(i / 2) % muralTextures.length];
        const tabletGroup = new THREE.Group();
        tabletGroup.position.set(mid.x * 0.9, colBaseY + 1.18, mid.z * 0.9);
        tabletGroup.lookAt(0, colBaseY + 1.18, 0);

        const slabFrame = new THREE.Mesh(
          new THREE.BoxGeometry(1.36, 1.54, 0.12),
          trimStoneMat
        );
        slabFrame.castShadow = true;
        slabFrame.receiveShadow = true;
        tabletGroup.add(slabFrame);

        const faceMat = new THREE.MeshStandardMaterial({
          map: tex,
          roughness: 0.72,
          metalness: 0.05,
        });
        const innerPainting = new THREE.Mesh(
          new THREE.PlaneGeometry(1.18, 1.36),
          faceMat
        );
        innerPainting.position.z = 0.065;
        tabletGroup.add(innerPainting);

        // Outer side displays carved geometric frieze backplate
        const backPlate = new THREE.Mesh(
          new THREE.PlaneGeometry(1.18, 1.36),
          new THREE.MeshStandardMaterial({
            map: buildersTex,
            roughness: 0.85,
          })
        );
        backPlate.position.z = -0.065;
        backPlate.rotation.y = Math.PI;
        tabletGroup.add(backPlate);

        pavilion.add(tabletGroup);
      }
    }

    // 4. OVERHANGING STONE CHHAJJA EAVES & CARVED SIKHARA DOME CROWN
    const cornicePts = [
      new THREE.Vector2(2.15, 0.0),
      new THREE.Vector2(2.96, 0.0),
      new THREE.Vector2(2.86, 0.16),
      new THREE.Vector2(2.58, 0.34),
      new THREE.Vector2(2.55, 0.56),
      new THREE.Vector2(2.22, 0.66),
      new THREE.Vector2(2.05, 0.92),
      new THREE.Vector2(1.52, 1.38),
      new THREE.Vector2(0.82, 1.72),
      new THREE.Vector2(0.32, 1.85),
      new THREE.Vector2(0.0, 1.86),
    ];
    const domeGeo = new THREE.LatheGeometry(cornicePts, 32);
    const domeMesh = new THREE.Mesh(domeGeo, stoneMat);
    domeMesh.position.y = colBaseY + colH;
    domeMesh.castShadow = true;
    domeMesh.receiveShadow = true;
    pavilion.add(domeMesh);

    // Golden Kalash Finial at Crown
    const finialPts = [
      new THREE.Vector2(0.0, 0.0),
      new THREE.Vector2(0.34, 0.04),
      new THREE.Vector2(0.2, 0.16),
      new THREE.Vector2(0.28, 0.34),
      new THREE.Vector2(0.14, 0.54),
      new THREE.Vector2(0.04, 0.78),
      new THREE.Vector2(0.0, 0.96),
    ];
    const finial = new THREE.Mesh(new THREE.LatheGeometry(finialPts, 24), brassMat);
    finial.position.y = colBaseY + colH + 1.84;
    finial.castShadow = true;
    pavilion.add(finial);

    // 5. SUSPENDED ROTATING BRASS ASTROLABE COMPASS INSIDE THE SANCTUARY HEART
    const astrolabe = new THREE.Group();
    astrolabe.position.set(0, colBaseY + 1.78, 0);
    const outerGimbal = new THREE.Mesh(new THREE.TorusGeometry(0.68, 0.024, 12, 48), brassMat);
    const innerGimbal = new THREE.Mesh(new THREE.TorusGeometry(0.46, 0.02, 12, 40), darkBronzeMat);
    innerGimbal.rotation.y = Math.PI / 3;
    const compassNeedle = new THREE.Mesh(new THREE.OctahedronGeometry(0.18, 0), brassMat);
    compassNeedle.scale.set(0.38, 1.8, 0.38);
    astrolabe.add(outerGimbal, innerGimbal, compassNeedle);
    pavilion.add(astrolabe);

    // --- POINTER DRAG TO ORBIT PAVILION ---
    let isDragging = false;
    let prevX = 0;
    let prevY = 0;

    const onDown = (e: PointerEvent) => {
      isDragging = true;
      prevX = e.clientX;
      prevY = e.clientY;
    };
    const onMove = (e: PointerEvent) => {
      if (!isDragging) return;
      const dx = e.clientX - prevX;
      const dy = e.clientY - prevY;
      prevX = e.clientX;
      prevY = e.clientY;
      stateRef.current.dragYaw += dx * 0.008;
      stateRef.current.dragPitch = Math.max(-0.18, Math.min(0.42, stateRef.current.dragPitch + dy * 0.004));
    };
    const onUp = () => {
      isDragging = false;
    };

    const el = renderer.domElement;
    el.addEventListener("pointerdown", onDown);
    window.addEventListener("pointermove", onMove);
    window.addEventListener("pointerup", onUp);

    // --- ANIMATION LOOP ---
    let rafId = 0;
    let smoothFly = 0;
    let smoothYaw = stateRef.current.dragYaw;
    let smoothPitch = stateRef.current.dragPitch;
    const clock = new THREE.Clock();

    const animate = () => {
      const dt = Math.min(clock.getDelta(), 0.05);
      const t = clock.elapsedTime;

      // Gentle auto-orbit when not dragging
      if (!isDragging) {
        stateRef.current.dragYaw += dt * 0.18;
      }

      smoothFly += (stateRef.current.flyTarget - smoothFly) * (1 - Math.exp(-5.5 * dt));
      smoothYaw += (stateRef.current.dragYaw - smoothYaw) * (1 - Math.exp(-8 * dt));
      smoothPitch += (stateRef.current.dragPitch - smoothPitch) * (1 - Math.exp(-8 * dt));

      pavilion.rotation.y = smoothYaw;
      astrolabe.rotation.y = t * 0.55;
      outerGimbal.rotation.x = Math.sin(t * 0.45) * 0.35;
      innerGimbal.rotation.z = Math.cos(t * 0.55) * 0.45;

      // Camera flies along open bay axis smoothly straight INSIDE the hollow colonnade
      const extPos = new THREE.Vector3(0, 3.1 + smoothPitch * 3.2, 9.6);
      const insidePos = new THREE.Vector3(0, 2.25 + smoothPitch * 1.4, 1.35);
      camera.position.lerpVectors(extPos, insidePos, smoothFly);

      const extLook = new THREE.Vector3(0, 2.55, 0);
      const insideLook = new THREE.Vector3(0, 2.08, -1.65);
      camera.lookAt(extLook.lerp(insideLook, smoothFly));
      camera.fov = 40 + smoothFly * 14;
      camera.updateProjectionMatrix();

      renderer.render(scene, camera);
      rafId = window.requestAnimationFrame(animate);
    };

    rafId = window.requestAnimationFrame(animate);

    const onResize = () => {
      if (!container) return;
      const nw = container.clientWidth || 720;
      const nh = container.clientHeight || 540;
      camera.aspect = nw / nh;
      camera.updateProjectionMatrix();
      renderer.setSize(nw, nh);
    };
    window.addEventListener("resize", onResize);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener("resize", onResize);
      el.removeEventListener("pointerdown", onDown);
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerup", onUp);
      pmrem.dispose();
      renderer.dispose();
    };
  }, []);

  return (
    <div className={`relative w-full h-full select-none ${className}`}>
      <div
        ref={containerRef}
        className="w-full h-full cursor-grab active:cursor-grabbing"
        aria-label="Interactive 3D Cream Sandstone Temple Pavilion with Interior Paintings"
      />

      {/* Interactive View Switcher Overlay (Exterior <-> Step Inside Stone) */}
      {onChangeViewMode && (
        <div className="absolute bottom-4 left-4 right-4 flex flex-wrap items-center justify-between gap-2 pointer-events-none">
          <div className="pointer-events-auto inline-flex items-center rounded-full border border-[#c7b79a]/80 bg-[#fffcf6]/88 backdrop-blur-md p-1 shadow-[0_10px_28px_rgba(45,32,12,0.1)]">
            <button
              type="button"
              onClick={() => onChangeViewMode("exterior")}
              className={`rounded-full px-3.5 py-1 text-[11px] font-medium transition-colors cursor-pointer ${
                viewMode === "exterior"
                  ? "bg-[#1a1815] text-[#f7f2e8]"
                  : "text-[#564e44] hover:text-[#1a1815]"
              }`}
            >
              Exterior 3D
            </button>
            <button
              type="button"
              onClick={() => onChangeViewMode("inside")}
              className={`rounded-full px-3.5 py-1 text-[11px] font-medium transition-colors cursor-pointer ${
                viewMode === "inside"
                  ? "bg-[#8a5d14] text-[#fffcf6]"
                  : "text-[#564e44] hover:text-[#1a1815]"
              }`}
            >
              Look Inside Stone
            </button>
          </div>

          <span className="hidden sm:inline-block rounded-full border border-[#c7b79a]/65 bg-[#fffcf6]/80 backdrop-blur-sm px-3 py-1 font-mono-tech text-[9.5px] uppercase tracking-[0.14em] text-[#574f44]">
            Drag 360° to Inspect Interior
          </span>
        </div>
      )}
    </div>
  );
}
