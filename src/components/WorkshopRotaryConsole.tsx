"use client";

import React, { useEffect, useRef } from "react";
import * as THREE from "three";

export interface BayChannel {
  index: number;
  code: string;
  name: string;
}

interface WorkshopRotaryConsoleProps {
  channels: BayChannel[];
  activeChannel: number;
  onSelectChannel: (idx: number) => void;
  hoodOpen: boolean;
  onToggleHood: () => void;
  audioEnabled: boolean;
  onToggleAudio: () => void;
}

/**
 * Real WebGL 3D Field Radio & Diagnostic Console Strip (Three.js)
 * Features a physical 3D knurled Bakelite rotary tuning dial, backlit analog
 * needle meter, and 2 animated brass bat-handle toggle switches.
 */
export function WorkshopRotaryConsole({
  channels,
  activeChannel,
  onSelectChannel,
  hoodOpen,
  onToggleHood,
  audioEnabled,
  onToggleAudio,
}: WorkshopRotaryConsoleProps) {
  const mountRef = useRef<HTMLDivElement | null>(null);
  const stateRef = useRef({
    activeChannel,
    hoodOpen,
    audioEnabled,
    channelsCount: channels.length,
    onSelectChannel,
    onToggleHood,
    onToggleAudio,
  });

  stateRef.current = {
    activeChannel,
    hoodOpen,
    audioEnabled,
    channelsCount: channels.length,
    onSelectChannel,
    onToggleHood,
    onToggleAudio,
  };

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const width = container.clientWidth || 680;
    const height = 148;

    const scene = new THREE.Scene();

    const camera = new THREE.PerspectiveCamera(28, width / height, 0.1, 100);
    camera.position.set(0, 0.35, 7.6);
    camera.lookAt(0, 0, 0);

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: "high-performance",
      });
    } catch {
      return;
    }

    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.15;
    container.innerHTML = "";
    container.appendChild(renderer.domElement);

    // Studio Tungsten Overhead Key + Rim Lights matching the workbench lamp
    const ambient = new THREE.AmbientLight(0xd9d5cc, 0.65);
    scene.add(ambient);

    const keyLight = new THREE.SpotLight(0xffe1b0, 4.2, 20, Math.PI / 3.5, 0.55);
    keyLight.position.set(0, 5.2, 4.8);
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(0xc8d2de, 1.1);
    rimLight.position.set(-4, 2, -2);
    scene.add(rimLight);

    const warmFill = new THREE.PointLight(0xd9822b, 1.3, 8);
    warmFill.position.set(0.15, 0.4, 2.2);
    scene.add(warmFill);

    // Procedural brushed iron texture
    const bumpCanvas = document.createElement("canvas");
    bumpCanvas.width = 512;
    bumpCanvas.height = 128;
    const bctx = bumpCanvas.getContext("2d");
    if (bctx) {
      bctx.fillStyle = "#404040";
      bctx.fillRect(0, 0, 512, 128);
      for (let i = 0; i < 3600; i++) {
        const shade = Math.floor(45 + Math.random() * 55);
        bctx.fillStyle = `rgb(${shade},${shade},${shade})`;
        bctx.fillRect(Math.random() * 512, Math.random() * 128, 12 + Math.random() * 30, 1);
      }
    }
    const bumpTex = new THREE.CanvasTexture(bumpCanvas);
    bumpTex.wrapS = THREE.RepeatWrapping;
    bumpTex.wrapT = THREE.RepeatWrapping;

    // Master 3D Chassis Group (tilts subtly with cursor)
    const consoleGroup = new THREE.Group();
    scene.add(consoleGroup);

    // Main Cast-Iron Wrinkle Housing
    const chassisGeo = new THREE.BoxGeometry(10.8, 2.05, 1.1);
    const chassisMat = new THREE.MeshStandardMaterial({
      color: 0x1a1c1f,
      metalness: 0.72,
      roughness: 0.52,
      bumpMap: bumpTex,
      bumpScale: 0.015,
    });
    const chassis = new THREE.Mesh(chassisGeo, chassisMat);
    chassis.position.set(0, 0, -0.5);
    consoleGroup.add(chassis);

    // Brushed Steel Top & Bottom Edge Trim Rails
    const railMat = new THREE.MeshStandardMaterial({
      color: 0x7a7e85,
      metalness: 0.88,
      roughness: 0.32,
      bumpMap: bumpTex,
      bumpScale: 0.008,
    });
    const topRail = new THREE.Mesh(new THREE.BoxGeometry(10.86, 0.11, 1.14), railMat);
    topRail.position.set(0, 1.0, -0.49);
    const botRail = new THREE.Mesh(new THREE.BoxGeometry(10.86, 0.11, 1.14), railMat);
    botRail.position.set(0, -1.0, -0.49);
    consoleGroup.add(topRail, botRail);

    // Corner Hex Rivets
    const rivetGeo = new THREE.CylinderGeometry(0.06, 0.06, 0.14, 6);
    rivetGeo.rotateX(Math.PI / 2);
    [
      [-5.18, 0.78],
      [5.18, 0.78],
      [-5.18, -0.78],
      [5.18, -0.78],
    ].forEach(([rx, ry]) => {
      const rivet = new THREE.Mesh(rivetGeo, railMat);
      rivet.position.set(rx, ry, 0.05);
      consoleGroup.add(rivet);
    });

    // =========================================================================
    // 1. LEFT: 3D KNURLED BAKELITE & BRASS ROTARY TUNING DIAL
    // =========================================================================
    const dialBaseGroup = new THREE.Group();
    dialBaseGroup.position.set(-3.45, 0, 0.06);
    consoleGroup.add(dialBaseGroup);

    // Engraved collar ring
    const collarGeo = new THREE.RingGeometry(0.68, 0.84, 48);
    const collarMat = new THREE.MeshStandardMaterial({
      color: 0x2b2e33,
      metalness: 0.8,
      roughness: 0.38,
      side: THREE.DoubleSide,
    });
    const collar = new THREE.Mesh(collarGeo, collarMat);
    collar.position.z = 0.01;
    dialBaseGroup.add(collar);

    // 6 Radial Detent Tick Markers on the steel collar
    const tickGeo = new THREE.BoxGeometry(0.035, 0.13, 0.03);
    const tickMeshes: THREE.Mesh[] = [];
    for (let i = 0; i < 6; i++) {
      const angle = THREE.MathUtils.degToRad(130 - i * 52);
      const tMat = new THREE.MeshStandardMaterial({
        color: i === 0 ? 0xf5c518 : 0x6f757e,
        emissive: i === 0 ? 0xd9822b : 0x000000,
        emissiveIntensity: i === 0 ? 0.9 : 0,
        roughness: 0.3,
      });
      const tick = new THREE.Mesh(tickGeo, tMat);
      tick.position.set(Math.cos(angle) * 0.76, Math.sin(angle) * 0.76, 0.02);
      tick.rotation.z = angle - Math.PI / 2;
      dialBaseGroup.add(tick);
      tickMeshes.push(tick);
    }

    // Rotating 3D Knob Group
    const knobGroup = new THREE.Group();
    knobGroup.position.z = 0.14;
    dialBaseGroup.add(knobGroup);

    const knobBodyGeo = new THREE.CylinderGeometry(0.54, 0.6, 0.36, 40);
    knobBodyGeo.rotateX(Math.PI / 2);
    const knobBodyMat = new THREE.MeshStandardMaterial({
      color: 0x141517,
      metalness: 0.25,
      roughness: 0.36,
    });
    const knobBody = new THREE.Mesh(knobBodyGeo, knobBodyMat);
    knobGroup.add(knobBody);

    // Brushed Brass Trim Cap
    const capGeo = new THREE.CylinderGeometry(0.39, 0.42, 0.08, 36);
    capGeo.rotateX(Math.PI / 2);
    const brassMat = new THREE.MeshStandardMaterial({
      color: 0xc2934b,
      metalness: 0.88,
      roughness: 0.26,
    });
    const capMesh = new THREE.Mesh(capGeo, brassMat);
    capMesh.position.z = 0.18;
    knobGroup.add(capMesh);

    // Machined Knurling Perimeter Ribs (24 physical 3D ribs)
    const ribGeo = new THREE.BoxGeometry(0.032, 0.04, 0.28);
    for (let i = 0; i < 24; i++) {
      const a = (i / 24) * Math.PI * 2;
      const rib = new THREE.Mesh(ribGeo, knobBodyMat);
      rib.position.set(Math.cos(a) * 0.56, Math.sin(a) * 0.56, 0.0);
      rib.rotation.z = a;
      knobGroup.add(rib);
    }

    // Glowing Amber Pointer Notch on Knob
    const ptrGeo = new THREE.BoxGeometry(0.05, 0.28, 0.05);
    const ptrMat = new THREE.MeshStandardMaterial({
      color: 0xf5c518,
      emissive: 0xd9822b,
      emissiveIntensity: 1.4,
    });
    const knobPointer = new THREE.Mesh(ptrGeo, ptrMat);
    knobPointer.position.set(0, 0.23, 0.22);
    knobGroup.add(knobPointer);

    // Hit Target Cylinder for Dial Click
    const dialHit = new THREE.Mesh(
      new THREE.CylinderGeometry(0.75, 0.75, 0.5, 24).rotateX(Math.PI / 2),
      new THREE.MeshBasicMaterial({ visible: false })
    );
    dialHit.userData = { action: "dial" };
    dialBaseGroup.add(dialHit);

    // =========================================================================
    // 2. CENTER: BACKLIT AMBER FREQUENCY SCALE & 3D GLIDING NEEDLE
    // =========================================================================
    const meterGroup = new THREE.Group();
    meterGroup.position.set(0.1, 0, 0.05);
    consoleGroup.add(meterGroup);

    // Bezel Frame
    const bezelMesh = new THREE.Mesh(new THREE.BoxGeometry(4.5, 1.15, 0.16), railMat);
    meterGroup.add(bezelMesh);

    // Drawn Analog Frequency Scale Texture
    const scaleCanvas = document.createElement("canvas");
    scaleCanvas.width = 1024;
    scaleCanvas.height = 256;
    const sctx = scaleCanvas.getContext("2d");
    if (sctx) {
      const grad = sctx.createRadialGradient(512, 128, 30, 512, 128, 560);
      grad.addColorStop(0, "#f2b85c");
      grad.addColorStop(0.55, "#c47d24");
      grad.addColorStop(1, "#5c350d");
      sctx.fillStyle = grad;
      sctx.fillRect(0, 0, 1024, 256);

      // Fine frequency lines
      sctx.strokeStyle = "rgba(18, 13, 8, 0.72)";
      for (let i = 0; i <= 50; i++) {
        const x = 60 + (i / 50) * 904;
        const tall = i % 10 === 0 ? 52 : i % 5 === 0 ? 34 : 18;
        sctx.lineWidth = i % 10 === 0 ? 3 : 1.5;
        sctx.beginPath();
        sctx.moveTo(x, 155);
        sctx.lineTo(x, 155 - tall);
        sctx.stroke();
      }

      // Channel codes 00 - 05
      sctx.fillStyle = "#161009";
      sctx.font = "bold 28px monospace";
      sctx.textAlign = "center";
      ["00", "01", "02", "03", "04", "05"].forEach((lbl, idx) => {
        const x = 60 + (idx / 5) * 904;
        sctx.fillText(lbl, x, 80);
      });

      sctx.font = "600 18px monospace";
      sctx.fillStyle = "rgba(22, 16, 9, 0.8)";
      sctx.fillText("BAY FREQUENCY  //  MC-1947-REV", 512, 212);
    }
    const scaleTex = new THREE.CanvasTexture(scaleCanvas);
    const scalePlane = new THREE.Mesh(
      new THREE.PlaneGeometry(4.2, 0.92),
      new THREE.MeshStandardMaterial({
        map: scaleTex,
        emissiveMap: scaleTex,
        emissive: 0xffa640,
        emissiveIntensity: 0.42,
        roughness: 0.4,
      })
    );
    scalePlane.position.z = 0.085;
    meterGroup.add(scalePlane);

    // 3D Gliding Needle
    const needleMesh = new THREE.Mesh(
      new THREE.BoxGeometry(0.055, 0.82, 0.04),
      new THREE.MeshStandardMaterial({
        color: 0xa8201a,
        emissive: 0x5c0c08,
        roughness: 0.25,
      })
    );
    needleMesh.position.set(-1.85, 0.05, 0.12);
    meterGroup.add(needleMesh);

    // Glass Cover
    const glassMesh = new THREE.Mesh(
      new THREE.PlaneGeometry(4.24, 0.95),
      new THREE.MeshPhysicalMaterial({
        color: 0xffffff,
        transparent: true,
        opacity: 0.14,
        roughness: 0.08,
        metalness: 0.1,
      })
    );
    glassMesh.position.z = 0.15;
    meterGroup.add(glassMesh);

    // =========================================================================
    // 3. RIGHT: TWO 3D BRASS BAT-HANDLE TOGGLE SWITCHES (HOOD + SFX)
    // =========================================================================
    const createToggleSwitch = (xPos: number, actionName: string, labelColor: number) => {
      const group = new THREE.Group();
      group.position.set(xPos, 0, 0.08);
      consoleGroup.add(group);

      // Metal mounting plate
      const plate = new THREE.Mesh(new THREE.BoxGeometry(0.74, 1.15, 0.06), railMat);
      group.add(plate);

      // Hex Nut Base
      const nut = new THREE.Mesh(
        new THREE.CylinderGeometry(0.15, 0.15, 0.12, 6).rotateX(Math.PI / 2),
        brassMat
      );
      nut.position.z = 0.06;
      group.add(nut);

      // Indicator LED dot above switch
      const ledMat = new THREE.MeshStandardMaterial({
        color: labelColor,
        emissive: labelColor,
        emissiveIntensity: 0.2,
      });
      const led = new THREE.Mesh(new THREE.SphereGeometry(0.055, 16, 16), ledMat);
      led.position.set(0, 0.4, 0.06);
      group.add(led);

      // Pivot arm for bat handle
      const pivot = new THREE.Group();
      pivot.position.set(0, 0, 0.08);
      group.add(pivot);

      const shaft = new THREE.Mesh(
        new THREE.CylinderGeometry(0.045, 0.075, 0.56, 16).rotateX(Math.PI / 2),
        brassMat
      );
      shaft.position.z = 0.28;
      pivot.add(shaft);

      const tip = new THREE.Mesh(new THREE.SphereGeometry(0.08, 16, 16), brassMat);
      tip.position.z = 0.56;
      pivot.add(tip);

      // Hit box
      const hit = new THREE.Mesh(
        new THREE.BoxGeometry(0.95, 1.35, 0.7),
        new THREE.MeshBasicMaterial({ visible: false })
      );
      hit.userData = { action: actionName };
      group.add(hit);

      return { pivot, ledMat };
    };

    const hoodSwitch = createToggleSwitch(3.25, "hood", 0xd9822b);
    const audioSwitch = createToggleSwitch(4.32, "audio", 0x34d399);

    // Raycasting & Mouse Parallax
    const raycaster = new THREE.Raycaster();
    const pointer = new THREE.Vector2();
    let targetTiltX = 0;
    let targetTiltY = 0;

    const handlePointerMove = (e: PointerEvent) => {
      const rect = renderer.domElement.getBoundingClientRect();
      const nx = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      const ny = -((e.clientY - rect.top) / rect.height) * 2 + 1;
      targetTiltY = nx * 0.05;
      targetTiltX = ny * 0.035;

      pointer.set(nx, ny);
      raycaster.setFromCamera(pointer, camera);
      const hits = raycaster.intersectObjects(consoleGroup.children, true);
      const interactive = hits.some((h) => h.object.userData?.action);
      renderer.domElement.style.cursor = interactive ? "pointer" : "default";
    };

    const handleClick = (e: MouseEvent) => {
      const rect = renderer.domElement.getBoundingClientRect();
      const nx = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      const ny = -((e.clientY - rect.top) / rect.height) * 2 + 1;
      pointer.set(nx, ny);
      raycaster.setFromCamera(pointer, camera);
      const hits = raycaster.intersectObjects(consoleGroup.children, true);
      const hit = hits.find((h) => h.object.userData?.action);
      if (!hit) return;

      const action = hit.object.userData.action;
      if (action === "dial") {
        const next = (stateRef.current.activeChannel + 1) % stateRef.current.channelsCount;
        stateRef.current.onSelectChannel(next);
      } else if (action === "hood") {
        stateRef.current.onToggleHood();
      } else if (action === "audio") {
        stateRef.current.onToggleAudio();
      }
    };

    renderer.domElement.addEventListener("pointermove", handlePointerMove);
    renderer.domElement.addEventListener("click", handleClick);

    const handleResize = () => {
      if (!container) return;
      const w = container.clientWidth || 680;
      camera.aspect = w / height;
      camera.updateProjectionMatrix();
      renderer.setSize(w, height);
    };
    window.addEventListener("resize", handleResize);

    // Animation Loop (Spring Damping)
    let animId = 0;
    let currentKnobRot = 0;
    let currentNeedleX = -1.85;
    let currentHoodTilt = -0.45;
    let currentAudioTilt = -0.45;

    const animate = () => {
      animId = requestAnimationFrame(animate);

      const s = stateRef.current;

      // Update dial tick glow
      tickMeshes.forEach((m, idx) => {
        const mat = m.material as THREE.MeshStandardMaterial;
        const isAct = idx === s.activeChannel;
        mat.color.setHex(isAct ? 0xf5c518 : 0x6f757e);
        mat.emissive.setHex(isAct ? 0xd9822b : 0x000000);
        mat.emissiveIntensity = isAct ? 1.1 : 0;
      });

      // Knob target angle: matches tick angles 130° down to -130°
      const targetKnobRot = THREE.MathUtils.degToRad(40 - s.activeChannel * 52);
      currentKnobRot += (targetKnobRot - currentKnobRot) * 0.14;
      knobGroup.rotation.z = currentKnobRot;

      // Analog needle X across [-1.85 .. +1.85]
      const targetNeedleX = -1.85 + (s.activeChannel / Math.max(1, s.channelsCount - 1)) * 3.7;
      currentNeedleX += (targetNeedleX - currentNeedleX) * 0.14;
      needleMesh.position.x = currentNeedleX;

      // Toggle Switch Pivots
      const targetHood = s.hoodOpen ? 0.48 : -0.48;
      currentHoodTilt += (targetHood - currentHoodTilt) * 0.2;
      hoodSwitch.pivot.rotation.x = currentHoodTilt;
      hoodSwitch.ledMat.emissiveIntensity = s.hoodOpen ? 1.8 : 0.15;

      const targetAudio = s.audioEnabled ? 0.48 : -0.48;
      currentAudioTilt += (targetAudio - currentAudioTilt) * 0.2;
      audioSwitch.pivot.rotation.x = currentAudioTilt;
      audioSwitch.ledMat.emissiveIntensity = s.audioEnabled ? 1.8 : 0.15;

      // Subtle chassis tilt with pointer
      consoleGroup.rotation.y += (targetTiltY - consoleGroup.rotation.y) * 0.08;
      consoleGroup.rotation.x += (-targetTiltX - consoleGroup.rotation.x) * 0.08;

      renderer.render(scene, camera);
    };
    animate();

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener("resize", handleResize);
      renderer.domElement.removeEventListener("pointermove", handlePointerMove);
      renderer.domElement.removeEventListener("click", handleClick);
      renderer.dispose();
    };
  }, []);

  return (
    <div className="w-full max-w-[680px] mx-auto select-none">
      {/* Real WebGL 3D Canvas */}
      <div
        ref={mountRef}
        className="w-full h-[148px] rounded-t-sm overflow-hidden border border-white/15 bg-[#0e1012]/90 shadow-[0_24px_60px_rgba(0,0,0,0.85)]"
        aria-label="3D Rotary Field Tuner Console"
      />

      {/* Precision Mechanical Preset Rail & Switch Labels */}
      <div className="grid grid-cols-1 sm:grid-cols-12 items-center gap-2 px-3 py-2.5 bg-[#121417]/95 border-x border-b border-white/15 text-[10px] font-mono-tech uppercase tracking-[0.12em]">
        <div className="sm:col-span-8 flex flex-wrap items-center gap-1">
          {channels.map((ch) => {
            const active = ch.index === activeChannel;
            return (
              <button
                key={ch.code}
                type="button"
                onClick={() => onSelectChannel(ch.index)}
                className={`px-2.5 py-1 transition cursor-pointer border ${
                  active
                    ? "bg-[#f5c518] text-[#111214] border-[#f5c518] font-semibold"
                    : "bg-black/40 text-[#9c988f] border-white/10 hover:text-white hover:border-white/30"
                }`}
              >
                {ch.code} · {ch.name}
              </button>
            );
          })}
        </div>

        <div className="sm:col-span-4 flex items-center justify-end gap-1.5">
          <button
            type="button"
            onClick={onToggleHood}
            className={`px-2.5 py-1 border transition cursor-pointer ${
              hoodOpen
                ? "border-[#d9822b] bg-[#d9822b]/20 text-[#f5c518]"
                : "border-white/15 text-[#9c988f] hover:text-white"
            }`}
          >
            HOOD: {hoodOpen ? "OPEN" : "SHUT"}
          </button>

          <button
            type="button"
            onClick={onToggleAudio}
            className={`px-2.5 py-1 border transition cursor-pointer ${
              audioEnabled
                ? "border-emerald-500/60 bg-emerald-500/15 text-emerald-300"
                : "border-white/15 text-[#9c988f] hover:text-white"
            }`}
          >
            SFX: {audioEnabled ? "ON" : "OFF"}
          </button>
        </div>
      </div>
    </div>
  );
}
