import * as THREE from "three";
import { MUSEUM_CONTENT } from "./content.js";

/**
 * Generates a procedural wood-plank texture on an offscreen canvas.
 */
function createWoodFloorTexture() {
  const canvas = document.createElement("canvas");
  canvas.width = 512;
  canvas.height = 512;
  const ctx = canvas.getContext("2d");

  ctx.fillStyle = "#2b1c14";
  ctx.fillRect(0, 0, 512, 512);

  const plankHeight = 64;
  for (let y = 0; y < 512; y += plankHeight) {
    const shade = (Math.sin(y * 0.37) * 8) | 0;
    ctx.fillStyle = `rgb(${46 + shade}, ${30 + shade}, ${21 + shade})`;
    ctx.fillRect(0, y + 1, 512, plankHeight - 2);

    // Subtle wood grain lines
    ctx.strokeStyle = "rgba(20, 11, 6, 0.25)";
    ctx.lineWidth = 1;
    for (let g = 0; g < 6; g++) {
      ctx.beginPath();
      const gy = y + 8 + g * 9;
      ctx.moveTo(0, gy);
      ctx.bezierCurveTo(170, gy + (g % 2 ? 3 : -3), 340, gy + (g % 2 ? -2 : 2), 512, gy);
      ctx.stroke();
    }

    // Plank seam
    ctx.fillStyle = "#170e09";
    ctx.fillRect(0, y, 512, 2);
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(8, 8);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

/**
 * Generates a subtle dark walnut wall paneling texture.
 */
function createWalnutWallTexture() {
  const canvas = document.createElement("canvas");
  canvas.width = 256;
  canvas.height = 256;
  const ctx = canvas.getContext("2d");

  ctx.fillStyle = "#302219";
  ctx.fillRect(0, 0, 256, 256);

  // Subtle vertical wainscoting panels
  ctx.strokeStyle = "rgba(22, 14, 9, 0.55)";
  ctx.lineWidth = 3;
  ctx.strokeRect(12, 16, 104, 224);
  ctx.strokeRect(140, 16, 104, 224);

  ctx.strokeStyle = "rgba(185, 154, 101, 0.12)";
  ctx.lineWidth = 1;
  ctx.strokeRect(18, 22, 92, 212);
  ctx.strokeRect(146, 22, 92, 212);

  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(4, 2);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

export function createMuseumMaterials() {
  const floorTex = createWoodFloorTexture();
  const wallTex = createWalnutWallTexture();

  return {
    floor: new THREE.MeshStandardMaterial({
      map: floorTex,
      roughness: 0.72,
      metalness: 0.08
    }),
    walnut: new THREE.MeshStandardMaterial({
      map: wallTex,
      color: 0x3a291f,
      roughness: 0.78,
      metalness: 0.06
    }),
    deepWood: new THREE.MeshStandardMaterial({
      color: 0x241811,
      roughness: 0.7,
      metalness: 0.1
    }),
    creamPlaster: new THREE.MeshStandardMaterial({
      color: 0xd7c5a5,
      roughness: 0.9,
      metalness: 0.02
    }),
    ceiling: new THREE.MeshStandardMaterial({
      color: 0x1d140f,
      roughness: 0.92,
      metalness: 0.04
    }),
    brass: new THREE.MeshStandardMaterial({
      color: 0xb99a65,
      roughness: 0.35,
      metalness: 0.78
    }),
    warmGold: new THREE.MeshStandardMaterial({
      color: 0xd69a4b,
      emissive: 0x5c3a12,
      emissiveIntensity: 0.4,
      roughness: 0.35,
      metalness: 0.7
    }),
    glass: new THREE.MeshPhysicalMaterial({
      color: 0xe8dcc4,
      transparent: true,
      opacity: 0.22,
      roughness: 0.1,
      metalness: 0.1
    }),
    leather: new THREE.MeshStandardMaterial({
      color: 0x462319,
      roughness: 0.65,
      metalness: 0.08
    }),
    parchment: new THREE.MeshStandardMaterial({
      color: 0xe8dcc4,
      roughness: 0.85,
      metalness: 0.02
    }),
    velvetRope: new THREE.MeshStandardMaterial({
      color: 0x5e1e1a,
      roughness: 0.85,
      metalness: 0.05
    })
  };
}

/**
 * Draws an antique cream/brass plaque texture for 3D exhibits & room signs.
 */
export function createPlaqueTexture({ kicker = "", title = "", subtitle = "", dark = false }) {
  const canvas = document.createElement("canvas");
  canvas.width = 512;
  canvas.height = 256;
  const ctx = canvas.getContext("2d");

  ctx.fillStyle = dark ? "#241912" : "#e8dcc4";
  ctx.fillRect(0, 0, 512, 256);

  ctx.strokeStyle = "#b99a65";
  ctx.lineWidth = 6;
  ctx.strokeRect(12, 12, 488, 232);
  ctx.lineWidth = 2;
  ctx.strokeRect(22, 22, 468, 212);

  ctx.textAlign = "center";

  if (kicker) {
    ctx.fillStyle = dark ? "#d69a4b" : "#7b5b34";
    ctx.font = "600 18px 'DM Sans', sans-serif";
    ctx.fillText(kicker.toUpperCase(), 256, 66);
  }

  ctx.fillStyle = dark ? "#e8dcc4" : "#241811";
  ctx.font = "700 32px 'Cormorant Garamond', Georgia, serif";
  wrapText(ctx, title, 256, kicker ? 122 : 112, 430, 38);

  if (subtitle) {
    ctx.fillStyle = dark ? "#d7c5a5" : "#5c432c";
    ctx.font = "italic 21px 'Cormorant Garamond', Georgia, serif";
    ctx.fillText(subtitle, 256, 206);
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function wrapText(ctx, text, x, y, maxWidth, lineHeight) {
  const words = String(text).split(" ");
  let line = "";
  let cy = y;
  for (let i = 0; i < words.length; i++) {
    const testLine = line + words[i] + " ";
    if (ctx.measureText(testLine).width > maxWidth && i > 0) {
      ctx.fillText(line.trim(), x, cy);
      line = words[i] + " ";
      cy += lineHeight;
    } else {
      line = testLine;
    }
  }
  ctx.fillText(line.trim(), x, cy);
}

/**
 * Helper to add a wall segment and register its AABB collider.
 */
export function addWall(parent, colliders, x, y, z, w, h, d, material) {
  const mesh = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), material);
  mesh.position.set(x, y, z);
  parent.add(mesh);

  if (colliders) {
    colliders.push({
      minX: x - w / 2,
      maxX: x + w / 2,
      minZ: z - d / 2,
      maxZ: z + d / 2
    });
  }
  return mesh;
}

/**
 * Registers a 3D mesh (or group) as an interactive exhibit.
 */
export function registerInteractable(interactables, mesh, data) {
  mesh.userData.interactable = data;
  mesh.traverse((child) => {
    child.userData.interactable = data;
  });
  interactables.push(mesh);
}

/**
 * Builds the Main Exhibition Hall, Entrance Doors, Curved 3D LED Wall,
 * Physical Directory Board, Guestbook Desk, and Floating Dust.
 */
export function buildMainMuseum(scene, mats, colliders, interactables) {
  const hallGroup = new THREE.Group();
  scene.add(hallGroup);

  const H = 6.2; // Ceiling height
  const wallY = H / 2;

  // Main Hall Floor (x: -10..10, z: -12..12) + Entrance Vestibule (x: -3.5..3.5, z: 12..17)
  const mainFloor = new THREE.Mesh(new THREE.PlaneGeometry(20, 24), mats.floor);
  mainFloor.rotation.x = -Math.PI / 2;
  hallGroup.add(mainFloor);

  const vestFloor = new THREE.Mesh(new THREE.PlaneGeometry(7, 5), mats.floor);
  vestFloor.rotation.x = -Math.PI / 2;
  vestFloor.position.set(0, 0, 14.5);
  hallGroup.add(vestFloor);

  // Main Hall Ceiling & Coffered Beams
  const mainCeiling = new THREE.Mesh(new THREE.PlaneGeometry(20, 24), mats.ceiling);
  mainCeiling.rotation.x = Math.PI / 2;
  mainCeiling.position.y = H;
  hallGroup.add(mainCeiling);

  for (let z = -9; z <= 9; z += 6) {
    const beam = new THREE.Mesh(new THREE.BoxGeometry(20, 0.35, 0.45), mats.deepWood);
    beam.position.set(0, H - 0.18, z);
    hallGroup.add(beam);
  }

  // North Wall (behind LED wall, z = -12)
  addWall(hallGroup, colliders, 0, wallY, -12, 20.4, H, 0.4, mats.walnut);

  // South Wall with Entrance Opening (z = +12, doorway x: -2.2 to +2.2)
  addWall(hallGroup, colliders, -6.1, wallY, 12, 7.8, H, 0.4, mats.walnut);
  addWall(hallGroup, colliders, 6.1, wallY, 12, 7.8, H, 0.4, mats.walnut);
  // Header above entrance doors
  addWall(hallGroup, null, 0, 5.1, 12, 4.4, 2.2, 0.4, mats.walnut);

  // Entrance Vestibule Walls
  addWall(hallGroup, colliders, -3.5, wallY, 14.5, 0.4, H, 5.2, mats.walnut);
  addWall(hallGroup, colliders, 3.5, wallY, 14.5, 0.4, H, 5.2, mats.walnut);
  addWall(hallGroup, colliders, 0, wallY, 17, 7.2, H, 0.4, mats.walnut);
  const vestCeiling = new THREE.Mesh(new THREE.PlaneGeometry(7, 5), mats.ceiling);
  vestCeiling.rotation.x = Math.PI / 2;
  vestCeiling.position.set(0, H, 14.5);
  hallGroup.add(vestCeiling);

  // Grand Wooden Double Doors at z = 12
  const doors = buildGrandDoors(hallGroup, mats);

  // West Wall (x = -10) with 3 Room Doorways at z = +8, 0, -8 (each 3.2m wide)
  // Segments: [12..9.6], [6.4..1.6], [-1.6..-6.4], [-9.6..-12]
  const westSegments = [
    [10.8, 2.4],
    [4.0, 4.8],
    [-4.0, 4.8],
    [-10.8, 2.4]
  ];
  for (const [cz, len] of westSegments) {
    addWall(hallGroup, colliders, -10, wallY, cz, 0.4, H, len, mats.walnut);
  }
  // Doorway headers on West Wall
  for (const dz of [8, 0, -8]) {
    addWall(hallGroup, null, -10, 5.0, dz, 0.4, 2.4, 3.2, mats.walnut);
    addDoorwayTrim(hallGroup, -9.85, dz, Math.PI / 2, mats);
  }

  // East Wall (x = +10) with 3 Room Doorways at z = +8, 0, -8
  for (const [cz, len] of westSegments) {
    addWall(hallGroup, colliders, 10, wallY, cz, 0.4, H, len, mats.walnut);
  }
  for (const dz of [8, 0, -8]) {
    addWall(hallGroup, null, 10, 5.0, dz, 0.4, 2.4, 3.2, mats.walnut);
    addDoorwayTrim(hallGroup, 9.85, dz, -Math.PI / 2, mats);
  }

  // Room Title Plaques beside each doorway
  const roomDoorCoords = [
    { room: MUSEUM_CONTENT.rooms[0], x: -9.75, z: 8, rotY: Math.PI / 2 },
    { room: MUSEUM_CONTENT.rooms[1], x: -9.75, z: 0, rotY: Math.PI / 2 },
    { room: MUSEUM_CONTENT.rooms[2], x: -9.75, z: -8, rotY: Math.PI / 2 },
    { room: MUSEUM_CONTENT.rooms[3], x: 9.75, z: 8, rotY: -Math.PI / 2 },
    { room: MUSEUM_CONTENT.rooms[4], x: 9.75, z: 0, rotY: -Math.PI / 2 },
    { room: MUSEUM_CONTENT.rooms[5], x: 9.75, z: -8, rotY: -Math.PI / 2 }
  ];

  for (const item of roomDoorCoords) {
    const tex = createPlaqueTexture({
      kicker: `GALLERY ${item.room.number}`,
      title: item.room.title,
      dark: true
    });
    const sign = new THREE.Mesh(
      new THREE.PlaneGeometry(2.5, 0.9),
      new THREE.MeshStandardMaterial({ map: tex, roughness: 0.5 })
    );
    sign.position.set(item.x, 4.35, item.z);
    sign.rotation.y = item.rotY;
    hallGroup.add(sign);
  }

  // Centerpiece Curved 3D LED Wall
  const ledController = buildCurvedLedWall(hallGroup, mats, colliders);

  // Physical Antique Wooden Directory Board (West-Center)
  buildDirectoryBoard(hallGroup, mats, colliders, interactables);

  // Antique Museum Guestbook Desk (East-Center)
  buildGuestbookDesk(hallGroup, mats, colliders, interactables);

  // Warm Ambient & Hall Spotlights (lightweight for mobile)
  const ambient = new THREE.AmbientLight(0xffe8c8, 0.55);
  scene.add(ambient);

  const hemi = new THREE.HemisphereLight(0xffdfb0, 0x241710, 0.65);
  scene.add(hemi);

  const hallLight1 = new THREE.PointLight(0xd69a4b, 2.4, 24, 1.4);
  hallLight1.position.set(0, 5.2, 4);
  scene.add(hallLight1);

  const hallLight2 = new THREE.PointLight(0xffcf88, 2.6, 24, 1.4);
  hallLight2.position.set(0, 5.2, -5.5);
  scene.add(hallLight2);

  // Subtle Floating Dust Particles
  const dust = buildDustParticles(hallGroup);

  return {
    doors,
    ledController,
    dust
  };
}

function addDoorwayTrim(parent, x, z, rotY, mats) {
  const group = new THREE.Group();
  group.position.set(x, 0, z);
  group.rotation.y = rotY;

  const leftPillar = new THREE.Mesh(new THREE.BoxGeometry(0.18, 3.85, 0.25), mats.deepWood);
  leftPillar.position.set(-1.62, 1.92, 0);
  const rightPillar = new THREE.Mesh(new THREE.BoxGeometry(0.18, 3.85, 0.25), mats.deepWood);
  rightPillar.position.set(1.62, 1.92, 0);
  const lintel = new THREE.Mesh(new THREE.BoxGeometry(3.5, 0.22, 0.28), mats.brass);
  lintel.position.set(0, 3.85, 0);

  group.add(leftPillar, rightPillar, lintel);
  parent.add(group);
}

function buildGrandDoors(parent, mats) {
  const leftPivot = new THREE.Group();
  leftPivot.position.set(-2.15, 0, 12);

  const rightPivot = new THREE.Group();
  rightPivot.position.set(2.15, 0, 12);

  const doorGeo = new THREE.BoxGeometry(2.12, 3.95, 0.16);
  const leftDoor = new THREE.Mesh(doorGeo, mats.deepWood);
  leftDoor.position.set(1.06, 1.98, 0);

  const rightDoor = new THREE.Mesh(doorGeo, mats.deepWood);
  rightDoor.position.set(-1.06, 1.98, 0);

  // Brass handles & trim
  const handleGeo = new THREE.CylinderGeometry(0.03, 0.03, 0.45, 10);
  const leftHandle = new THREE.Mesh(handleGeo, mats.brass);
  leftHandle.position.set(1.88, 1.45, 0.12);
  const rightHandle = new THREE.Mesh(handleGeo, mats.brass);
  rightHandle.position.set(-1.88, 1.45, 0.12);

  const leftPanel = new THREE.Mesh(new THREE.BoxGeometry(1.6, 3.2, 0.19), mats.walnut);
  leftPanel.position.set(1.06, 1.98, 0);
  const rightPanel = new THREE.Mesh(new THREE.BoxGeometry(1.6, 3.2, 0.19), mats.walnut);
  rightPanel.position.set(-1.06, 1.98, 0);

  leftPivot.add(leftDoor, leftPanel, leftHandle);
  rightPivot.add(rightDoor, rightPanel, rightHandle);
  parent.add(leftPivot, rightPivot);

  return {
    leftPivot,
    rightPivot,
    openProgress: 0,
    isOpening: false
  };
}

/**
 * Curved 3D LED Anniversary Wall in the Main Hall.
 * Uses a curved cylinder arc + ornate walnut/brass housing + dynamic CanvasTexture.
 */
function buildCurvedLedWall(parent, mats, colliders) {
  const group = new THREE.Group();
  group.position.set(0, 2.95, -10.8);
  parent.add(group);

  // Outer Walnut & Brass Architectural Frame
  const basePedestal = new THREE.Mesh(new THREE.BoxGeometry(8.8, 0.7, 1.1), mats.deepWood);
  basePedestal.position.set(0, -2.6, 0.3);
  group.add(basePedestal);

  const brassTrim = new THREE.Mesh(new THREE.BoxGeometry(8.9, 0.08, 1.16), mats.brass);
  brassTrim.position.set(0, -2.23, 0.3);
  group.add(brassTrim);

  // Backing curved shell
  const radius = 9.0;
  const arcAngle = Math.PI * 0.26;
  const backingGeo = new THREE.CylinderGeometry(
    radius + 0.12,
    radius + 0.12,
    4.2,
    36,
    1,
    true,
    Math.PI - arcAngle / 2,
    arcAngle
  );
  const backingMat = new THREE.MeshStandardMaterial({
    color: 0x1b120c,
    roughness: 0.6,
    metalness: 0.3,
    side: THREE.DoubleSide
  });
  const backing = new THREE.Mesh(backingGeo, backingMat);
  backing.position.set(0, 0, radius - 0.1);
  group.add(backing);

  // Curved LED Display Surface
  const ledCanvas = document.createElement("canvas");
  ledCanvas.width = 1024;
  ledCanvas.height = 512;
  const ctx = ledCanvas.getContext("2d");

  const ledTex = new THREE.CanvasTexture(ledCanvas);
  ledTex.colorSpace = THREE.SRGBColorSpace;

  const screenGeo = new THREE.CylinderGeometry(
    radius,
    radius,
    3.85,
    36,
    1,
    true,
    Math.PI - (arcAngle * 0.94) / 2,
    arcAngle * 0.94
  );
  // Flip UV horizontally so text reads left-to-right from inside the curve
  const uv = screenGeo.attributes.uv;
  for (let i = 0; i < uv.count; i++) {
    uv.setX(i, 1 - uv.getX(i));
  }

  const screenMat = new THREE.MeshBasicMaterial({
    map: ledTex,
    side: THREE.DoubleSide
  });
  const screenMesh = new THREE.Mesh(screenGeo, screenMat);
  screenMesh.position.set(0, 0, radius - 0.1);
  group.add(screenMesh);

  // Soft warm glow light emanating from the LED wall
  const ledGlow = new THREE.PointLight(0xd69a4b, 1.8, 12, 1.5);
  ledGlow.position.set(0, 0.2, 1.8);
  group.add(ledGlow);

  // Collision box for the LED pedestal
  colliders.push({
    minX: -4.5,
    maxX: 4.5,
    minZ: -11.4,
    maxZ: -9.8
  });

  // Floating particles & occasional gentle hearts for LED canvas
  const sparks = Array.from({ length: 28 }, () => ({
    x: Math.random() * 1024,
    y: Math.random() * 512,
    r: 1 + Math.random() * 2.2,
    vy: 0.2 + Math.random() * 0.45,
    alpha: 0.25 + Math.random() * 0.55
  }));

  const hearts = Array.from({ length: 4 }, (_, idx) => ({
    x: 160 + idx * 230,
    y: 480 + Math.random() * 120,
    vy: 0.35 + Math.random() * 0.2,
    size: 10 + Math.random() * 5,
    phase: Math.random() * Math.PI * 2
  }));

  let startTime = null;

  function drawLedFrame(elapsedSec) {
    if (startTime === null) startTime = elapsedSec;
    const t = elapsedSec;

    // Deep warm background
    const grad = ctx.createRadialGradient(512, 240, 40, 512, 256, 560);
    grad.addColorStop(0, "#382313");
    grad.addColorStop(0.6, "#1f140c");
    grad.addColorStop(1, "#120b07");
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 1024, 512);

    // Subtle antique gold border
    ctx.strokeStyle = "rgba(185, 154, 101, 0.55)";
    ctx.lineWidth = 3;
    ctx.strokeRect(24, 24, 976, 464);

    // Golden floating particles
    for (const s of sparks) {
      s.y -= s.vy;
      if (s.y < 10) {
        s.y = 502;
        s.x = Math.random() * 1024;
      }
      ctx.fillStyle = `rgba(232, 185, 108, ${s.alpha})`;
      ctx.beginPath();
      ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
      ctx.fill();
    }

    // Occasional small glowing hearts (tasteful, sparse)
    for (const h of hearts) {
      h.y -= h.vy;
      if (h.y < 30) {
        h.y = 520 + Math.random() * 80;
      }
      const hx = h.x + Math.sin(t * 1.2 + h.phase) * 14;
      const alpha = Math.max(0, Math.min(0.32, Math.sin((h.y / 512) * Math.PI) * 0.32));
      ctx.fillStyle = `rgba(214, 154, 75, ${alpha})`;
      drawSmallHeart(ctx, hx, h.y, h.size);
    }

    // Staged illumination
    const a1 = Math.min(1, Math.max(0, (t - 0.3) / 1.4));
    const a2 = Math.min(1, Math.max(0, (t - 1.2) / 1.3));
    const a3 = Math.min(1, Math.max(0, (t - 2.0) / 1.2));
    const a4 = Math.min(1, Math.max(0, (t - 2.8) / 1.4));

    ctx.textAlign = "center";

    // Headline: HAPPY 3 MONTHS
    ctx.save();
    ctx.globalAlpha = a1;
    ctx.shadowColor = "rgba(214, 154, 75, 0.75)";
    ctx.shadowBlur = 24;
    ctx.fillStyle = "#f2e4c8";
    ctx.font = "700 78px 'Cormorant Garamond', Georgia, serif";
    ctx.fillText(MUSEUM_CONTENT.ledWall.headline, 512, 185);
    ctx.restore();

    // Subheadline: of love, my baby
    ctx.save();
    ctx.globalAlpha = a2;
    ctx.fillStyle = "#d69a4b";
    ctx.font = "italic 500 44px 'Cormorant Garamond', Georgia, serif";
    ctx.fillText(MUSEUM_CONTENT.ledWall.subheadline, 512, 248);
    ctx.restore();

    // Date: DECEMBER 6, 2026
    ctx.save();
    ctx.globalAlpha = a3;
    ctx.fillStyle = "#d7c5a5";
    ctx.font = "600 22px 'DM Sans', sans-serif";
    ctx.fillText(MUSEUM_CONTENT.ledWall.date, 512, 315);
    ctx.restore();

    // Exact dedication
    ctx.save();
    ctx.globalAlpha = a4;
    ctx.fillStyle = "#e8dcc4";
    ctx.font = "italic 28px 'Cormorant Garamond', Georgia, serif";
    ctx.fillText(MUSEUM_CONTENT.ledWall.dedication, 512, 392);
    ctx.restore();

    ledTex.needsUpdate = true;
  }

  drawLedFrame(5); // initial painted state

  return {
    active: false,
    elapsed: 0,
    update(dt) {
      if (!this.active) return;
      this.elapsed += dt;
      drawLedFrame(this.elapsed);
    }
  };
}

function drawSmallHeart(ctx, x, y, size) {
  ctx.beginPath();
  const topCurveHeight = size * 0.3;
  ctx.moveTo(x, y + topCurveHeight);
  ctx.bezierCurveTo(x, y, x - size / 2, y, x - size / 2, y + topCurveHeight);
  ctx.bezierCurveTo(x - size / 2, y + (size + topCurveHeight) / 2, x, y + (size + topCurveHeight) / 1.3, x, y + size);
  ctx.bezierCurveTo(x, y + (size + topCurveHeight) / 1.3, x + size / 2, y + (size + topCurveHeight) / 2, x + size / 2, y + topCurveHeight);
  ctx.bezierCurveTo(x + size / 2, y, x, y, x, y + topCurveHeight);
  ctx.fill();
}

function buildDirectoryBoard(parent, mats, colliders, interactables) {
  const group = new THREE.Group();
  group.position.set(-4.6, 0, 5.2);
  group.rotation.y = Math.PI * 0.18;
  parent.add(group);

  const stand = new THREE.Mesh(new THREE.BoxGeometry(1.7, 1.3, 0.45), mats.deepWood);
  stand.position.y = 0.65;
  const board = new THREE.Mesh(new THREE.BoxGeometry(1.85, 1.5, 0.12), mats.walnut);
  board.position.y = 1.95;
  const trim = new THREE.Mesh(new THREE.BoxGeometry(1.92, 1.57, 0.08), mats.brass);
  trim.position.set(0, 1.95, -0.02);

  const tex = createPlaqueTexture({
    kicker: "MUSEUM DIRECTORY",
    title: "Six Exhibition Wings",
    subtitle: "Tap to view map & guide",
    dark: true
  });
  const face = new THREE.Mesh(
    new THREE.PlaneGeometry(1.68, 1.32),
    new THREE.MeshStandardMaterial({ map: tex, roughness: 0.5 })
  );
  face.position.set(0, 1.95, 0.07);

  group.add(stand, trim, board, face);

  colliders.push({ minX: -5.5, maxX: -3.7, minZ: 4.5, maxZ: 5.9 });
  registerInteractable(interactables, group, {
    type: "directory",
    label: "Tap to open Museum Directory"
  });
}

function buildGuestbookDesk(parent, mats, colliders, interactables) {
  const group = new THREE.Group();
  group.position.set(4.6, 0, 5.2);
  group.rotation.y = -Math.PI * 0.18;
  parent.add(group);

  // Wooden museum desk
  const deskTop = new THREE.Mesh(new THREE.BoxGeometry(1.5, 0.1, 0.9), mats.deepWood);
  deskTop.position.y = 1.05;
  const pedestal = new THREE.Mesh(new THREE.BoxGeometry(1.1, 1.0, 0.65), mats.walnut);
  pedestal.position.y = 0.5;

  // Leather-bound Guestbook
  const bookCover = new THREE.Mesh(new THREE.BoxGeometry(0.56, 0.07, 0.42), mats.leather);
  bookCover.position.set(0, 1.13, 0.04);
  const bookPages = new THREE.Mesh(new THREE.BoxGeometry(0.5, 0.05, 0.36), mats.parchment);
  bookPages.position.set(0, 1.15, 0.04);

  // Small brass plaque
  const tex = createPlaqueTexture({
    kicker: "CLOSING NOTE",
    title: "Museum Guestbook",
    subtitle: "Tap to sign & read"
  });
  const plaque = new THREE.Mesh(
    new THREE.PlaneGeometry(0.65, 0.32),
    new THREE.MeshStandardMaterial({ map: tex, roughness: 0.6 })
  );
  plaque.position.set(0, 1.18, -0.26);
  plaque.rotation.x = -Math.PI / 5;

  group.add(deskTop, pedestal, bookCover, bookPages, plaque);

  colliders.push({ minX: 3.7, maxX: 5.5, minZ: 4.5, maxZ: 5.9 });
  registerInteractable(interactables, group, {
    type: "guestbook",
    label: "Tap to open Museum Guestbook"
  });
}

function buildDustParticles(parent) {
  const count = 140;
  const positions = new Float32Array(count * 3);
  for (let i = 0; i < count; i++) {
    positions[i * 3] = (Math.random() - 0.5) * 18;
    positions[i * 3 + 1] = 0.5 + Math.random() * 5.0;
    positions[i * 3 + 2] = (Math.random() - 0.5) * 20;
  }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute("position", new THREE.BufferAttribute(positions, 3));

  const mat = new THREE.PointsMaterial({
    color: 0xe8c98e,
    size: 0.055,
    transparent: true,
    opacity: 0.48
  });

  const points = new THREE.Points(geo, mat);
  parent.add(points);

  return {
    update(dt) {
      const pos = geo.attributes.position;
      for (let i = 0; i < count; i++) {
        let y = pos.getY(i) + dt * 0.08;
        if (y > 5.5) y = 0.5;
        pos.setY(i, y);
      }
      pos.needsUpdate = true;
    }
  };
}
