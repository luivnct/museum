import * as THREE from "three";
import { MUSEUM_CONTENT } from "./content.js";
import { addWall, createPlaqueTexture, registerInteractable } from "./museum.js";

/**
 * Helper to construct the shell of a 12m x 7m exhibition wing
 * attached to the Main Hall at x = ±10, centered at z = centerZ.
 */
function buildRoomShell(parent, mats, colliders, side, centerZ, wallMat, lightColor, lightIntensity) {
  const H = 5.4;
  const wallY = H / 2;
  const xCenter = side === "west" ? -16 : 16;
  const xOuter = side === "west" ? -22 : 22;

  const group = new THREE.Group();
  parent.add(group);

  // Floor & Ceiling
  const floor = new THREE.Mesh(new THREE.PlaneGeometry(12, 7), mats.floor);
  floor.rotation.x = -Math.PI / 2;
  floor.position.set(xCenter, 0, centerZ);
  group.add(floor);

  const ceiling = new THREE.Mesh(new THREE.PlaneGeometry(12, 7), mats.ceiling);
  ceiling.rotation.x = Math.PI / 2;
  ceiling.position.set(xCenter, H, centerZ);
  group.add(ceiling);

  // Outer Back Wall
  addWall(group, colliders, xOuter, wallY, centerZ, 0.4, H, 7.4, wallMat);
  // Side Walls (North & South of the room)
  addWall(group, colliders, xCenter, wallY, centerZ - 3.5, 12.2, H, 0.4, wallMat);
  addWall(group, colliders, xCenter, wallY, centerZ + 3.5, 12.2, H, 0.4, wallMat);

  // Warm room light
  const roomLight = new THREE.PointLight(lightColor, lightIntensity, 16, 1.4);
  roomLight.position.set(xCenter, 4.4, centerZ);
  group.add(roomLight);

  return { group, xCenter, xOuter };
}

/**
 * Helper to create a framed wall exhibit plaque.
 */
function createWallExhibit(parent, mats, interactables, {
  x, y, z, rotY, width = 2.0, height = 1.15, kicker, title, subtitle, interactData
}) {
  const group = new THREE.Group();
  group.position.set(x, y, z);
  group.rotation.y = rotY;

  const frame = new THREE.Mesh(
    new THREE.BoxGeometry(width + 0.18, height + 0.18, 0.08),
    mats.deepWood
  );
  const brass = new THREE.Mesh(
    new THREE.BoxGeometry(width + 0.06, height + 0.06, 0.09),
    mats.brass
  );
  const tex = createPlaqueTexture({ kicker, title, subtitle });
  const face = new THREE.Mesh(
    new THREE.PlaneGeometry(width, height),
    new THREE.MeshStandardMaterial({ map: tex, roughness: 0.55 })
  );
  face.position.z = 0.055;

  group.add(frame, brass, face);
  parent.add(group);

  if (interactData) {
    registerInteractable(interactables, group, interactData);
  }
  return group;
}

/**
 * Helper to create a glass display pedestal in the center of a room.
 */
function createDisplayCase(parent, mats, colliders, interactables, {
  x, z, title, kicker, subtitle, interactData, innerBuilder
}) {
  const group = new THREE.Group();
  group.position.set(x, 0, z);

  const base = new THREE.Mesh(new THREE.BoxGeometry(1.5, 1.0, 1.1), mats.deepWood);
  base.position.y = 0.5;
  const trim = new THREE.Mesh(new THREE.BoxGeometry(1.56, 0.06, 1.16), mats.brass);
  trim.position.y = 1.02;
  const glass = new THREE.Mesh(new THREE.BoxGeometry(1.36, 0.8, 0.96), mats.glass);
  glass.position.y = 1.45;

  const tex = createPlaqueTexture({ kicker, title, subtitle, dark: true });
  const frontPlaque = new THREE.Mesh(
    new THREE.PlaneGeometry(0.95, 0.45),
    new THREE.MeshStandardMaterial({ map: tex, roughness: 0.5 })
  );
  frontPlaque.position.set(0, 0.58, 0.56);

  group.add(base, trim, glass, frontPlaque);
  if (innerBuilder) innerBuilder(group);
  parent.add(group);

  colliders.push({
    minX: x - 0.85,
    maxX: x + 0.85,
    minZ: z - 0.65,
    maxZ: z + 0.65
  });

  if (interactData) {
    registerInteractable(interactables, group, interactData);
  }
  return group;
}

/**
 * Builds all SIX exhibition rooms and returns any animated room controllers
 * (such as Room 05's spinning vinyl turntable).
 */
export function buildAllRooms(scene, mats, colliders, interactables) {
  const c = MUSEUM_CONTENT.exhibits;

  // =========================================================================
  // ROOM 01 — THE ORIGIN OF US (West Wing, z = +8)
  // =========================================================================
  {
    const { group, xCenter, xOuter } = buildRoomShell(
      scene, mats, colliders, "west", 8, mats.walnut, 0xffd296, 2.0
    );

    // Centerpiece: Glass Display Case for the First Move ("mb")
    createDisplayCase(group, mats, colliders, interactables, {
      x: xCenter,
      z: 8,
      kicker: "EXHIBIT 01A",
      title: c.room01.firstMessage.title,
      subtitle: "Tap to read origin",
      interactData: {
        type: "exhibit",
        label: "Tap to inspect: The First Move",
        exhibit: c.room01.firstMessage
      },
      innerBuilder: (g) => {
        const card = new THREE.Mesh(new THREE.BoxGeometry(0.7, 0.04, 0.45), mats.parchment);
        card.position.y = 1.12;
        card.rotation.y = 0.18;
        g.add(card);
      }
    });

    // Back Wall: Framed Timeline
    createWallExhibit(group, mats, interactables, {
      x: xOuter + 0.25,
      y: 2.25,
      z: 8,
      rotY: Math.PI / 2,
      width: 2.8,
      height: 1.5,
      kicker: "EXHIBIT 01B",
      title: c.room01.timeline.title,
      subtitle: "\"the little me heals in the ways of you.\"",
      interactData: {
        type: "exhibit",
        label: "Tap to inspect: Timeline",
        exhibit: c.room01.timeline
      }
    });

    // North Wall: Story Plaque
    createWallExhibit(group, mats, interactables, {
      x: xCenter,
      y: 2.2,
      z: 4.75,
      rotY: 0,
      width: 2.3,
      height: 1.3,
      kicker: "EXHIBIT 01C",
      title: c.room01.plaque.title,
      subtitle: "Tap to read reflection",
      interactData: {
        type: "exhibit",
        label: "Tap to inspect: Choosing You",
        exhibit: c.room01.plaque
      }
    });
  }

  // =========================================================================
  // ROOM 02 — THE DISTANCE BETWEEN US (West Wing, z = 0)
  // =========================================================================
  {
    const { group, xCenter, xOuter } = buildRoomShell(
      scene, mats, colliders, "west", 0, mats.walnut, 0xf2c68a, 2.0
    );

    // Back Wall: Antique Map Wall with Two Illuminated Points & Connecting Golden Arc
    const mapGroup = new THREE.Group();
    mapGroup.position.set(xOuter + 0.25, 2.35, 0);
    mapGroup.rotation.y = Math.PI / 2;

    const mapCanvas = document.createElement("canvas");
    mapCanvas.width = 768;
    mapCanvas.height = 384;
    const mctx = mapCanvas.getContext("2d");
    mctx.fillStyle = "#2b1e16";
    mctx.fillRect(0, 0, 768, 384);
    mctx.strokeStyle = "rgba(185, 154, 101, 0.3)";
    mctx.lineWidth = 1.5;
    // Cartographic grid
    for (let gx = 48; gx < 768; gx += 64) {
      mctx.beginPath(); mctx.moveTo(gx, 24); mctx.lineTo(gx, 360); mctx.stroke();
    }
    for (let gy = 48; gy < 384; gy += 64) {
      mctx.beginPath(); mctx.moveTo(24, gy); mctx.lineTo(744, gy); mctx.stroke();
    }
    // Outer antique border
    mctx.strokeStyle = "#b99a65";
    mctx.lineWidth = 6;
    mctx.strokeRect(14, 14, 740, 356);
    // Connecting golden arc
    mctx.strokeStyle = "#d69a4b";
    mctx.lineWidth = 4;
    mctx.setLineDash([8, 6]);
    mctx.beginPath();
    mctx.moveTo(190, 225);
    mctx.quadraticCurveTo(384, 70, 578, 175);
    mctx.stroke();
    mctx.setLineDash([]);
    // Two distant illuminated points
    for (const [px, py] of [[190, 225], [578, 175]]) {
      const grad = mctx.createRadialGradient(px, py, 2, px, py, 26);
      grad.addColorStop(0, "#fff2d0");
      grad.addColorStop(0.4, "#d69a4b");
      grad.addColorStop(1, "rgba(214, 154, 75, 0)");
      mctx.fillStyle = grad;
      mctx.beginPath(); mctx.arc(px, py, 26, 0, Math.PI * 2); mctx.fill();
    }
    mctx.fillStyle = "#e8dcc4";
    mctx.font = "600 22px 'Cormorant Garamond', Georgia, serif";
    mctx.textAlign = "center";
    mctx.fillText("FAR APART, NEVER DISTANT", 384, 336);

    const mapTex = new THREE.CanvasTexture(mapCanvas);
    mapTex.colorSpace = THREE.SRGBColorSpace;

    const mapFrame = new THREE.Mesh(new THREE.BoxGeometry(3.6, 1.9, 0.1), mats.deepWood);
    const mapPlane = new THREE.Mesh(
      new THREE.PlaneGeometry(3.4, 1.7),
      new THREE.MeshStandardMaterial({ map: mapTex, emissive: 0x2a1808, emissiveIntensity: 0.45 })
    );
    mapPlane.position.z = 0.06;
    mapGroup.add(mapFrame, mapPlane);
    group.add(mapGroup);
    registerInteractable(interactables, mapGroup, {
      type: "exhibit",
      label: "Tap to inspect: The Map",
      exhibit: c.room02.mapWall
    });

    // Center Pedestal: Everyday Conversations & Handwritten Notes
    createDisplayCase(group, mats, colliders, interactables, {
      x: xCenter,
      z: 0,
      kicker: "EXHIBIT 02B",
      title: c.room02.conversations.title,
      subtitle: "Tap to read notes",
      interactData: {
        type: "exhibit",
        label: "Tap to inspect: Everyday Conversations",
        exhibit: c.room02.conversations
      },
      innerBuilder: (g) => {
        const note1 = new THREE.Mesh(new THREE.BoxGeometry(0.45, 0.03, 0.35), mats.parchment);
        note1.position.set(-0.2, 1.1, 0.05);
        note1.rotation.y = 0.25;
        const note2 = new THREE.Mesh(new THREE.BoxGeometry(0.45, 0.03, 0.35), mats.parchment);
        note2.position.set(0.22, 1.12, -0.05);
        note2.rotation.y = -0.2;
        g.add(note1, note2);
      }
    });

    // South Wall: Distant Horizon Window Installation (Future Exhibit)
    createWallExhibit(group, mats, interactables, {
      x: xCenter,
      y: 2.25,
      z: 3.25,
      rotY: Math.PI,
      width: 2.5,
      height: 1.45,
      kicker: "EXHIBIT 02C • THE HORIZON",
      title: c.room02.horizon.title,
      subtitle: "Tap to view everything ahead",
      interactData: {
        type: "exhibit",
        label: "Tap to inspect: The Horizon Ahead",
        exhibit: c.room02.horizon
      }
    });
  }

  // =========================================================================
  // ROOM 03 — THE PORTRAIT OF YOU (West Wing, z = -8)
  // =========================================================================
  {
    const { group, xCenter, xOuter } = buildRoomShell(
      scene, mats, colliders, "west", -8, mats.walnut, 0xffdfb8, 2.2
    );

    // Three Large Ornate Portrait Frames (preserving original aspect ratios)
    const portraitPlacements = [
      { portrait: c.room03.portraits[0], x: xCenter - 1.8, y: 2.35, z: -11.25, rotY: 0 },
      { portrait: c.room03.portraits[1], x: xOuter + 0.25, y: 2.35, z: -8, rotY: Math.PI / 2 },
      { portrait: c.room03.portraits[2], x: xCenter + 1.8, y: 2.35, z: -4.75, rotY: Math.PI }
    ];

    for (const p of portraitPlacements) {
      buildPortraitFrame(group, mats, interactables, p);
    }

    // Separate Antique Glass Case for the Supportive Letter ("hi my babab,")
    createDisplayCase(group, mats, colliders, interactables, {
      x: xCenter,
      z: -8,
      kicker: "SPECIAL EXHIBIT",
      title: "A Letter For You",
      subtitle: "Tap to unfold & read",
      interactData: {
        type: "letter",
        label: "Tap to read: Supportive Letter",
        letter: c.room03.supportiveLetter
      },
      innerBuilder: (g) => {
        const envelope = new THREE.Mesh(new THREE.BoxGeometry(0.62, 0.04, 0.42), mats.parchment);
        envelope.position.y = 1.12;
        const seal = new THREE.Mesh(
          new THREE.CylinderGeometry(0.055, 0.055, 0.02, 16),
          mats.velvetRope
        );
        seal.position.set(0, 1.15, 0.03);
        g.add(envelope, seal);
      }
    });
  }

  // =========================================================================
  // ROOM 04 — THE LITTLE THINGS I REMEMBER (East Wing, z = +8)
  // =========================================================================
  {
    const { group, xCenter, xOuter } = buildRoomShell(
      scene, mats, colliders, "east", 8, mats.walnut, 0xffd296, 2.0
    );

    const ex = c.room04;
    const placements = [
      { exhibit: ex[0], x: xCenter - 2.2, y: 2.25, z: 4.75, rotY: 0 },
      { exhibit: ex[1], x: xCenter + 2.2, y: 2.25, z: 4.75, rotY: 0 },
      { exhibit: ex[2], x: xOuter - 0.25, y: 2.25, z: 6.4, rotY: -Math.PI / 2 },
      { exhibit: ex[3], x: xOuter - 0.25, y: 2.25, z: 9.6, rotY: -Math.PI / 2 },
      { exhibit: ex[4], x: xCenter + 2.2, y: 2.25, z: 11.25, rotY: Math.PI },
      { exhibit: ex[5], x: xCenter - 2.2, y: 2.25, z: 11.25, rotY: Math.PI }
    ];

    for (const item of placements) {
      createWallExhibit(group, mats, interactables, {
        x: item.x,
        y: item.y,
        z: item.z,
        rotY: item.rotY,
        width: 2.05,
        height: 1.2,
        kicker: item.exhibit.label,
        title: item.exhibit.title,
        subtitle: "Tap to read",
        interactData: {
          type: "exhibit",
          label: `Tap to inspect: ${item.exhibit.title}`,
          exhibit: {
            label: `Room 04 • ${item.exhibit.label}`,
            title: item.exhibit.title,
            meta: "Preserved Observation",
            body: item.exhibit.body
          }
        }
      });
    }
  }

  // =========================================================================
  // ROOM 05 — THE SOUNDTRACK OF US (East Wing, z = 0)
  // =========================================================================
  let turntableVinyl = null;
  {
    const { group, xCenter, xOuter } = buildRoomShell(
      scene, mats, colliders, "east", 0, mats.walnut, 0xf5be7b, 2.0
    );

    // Centerpiece: Vintage Record Player Stand & Spinning Vinyl
    createDisplayCase(group, mats, colliders, interactables, {
      x: xCenter,
      z: 0,
      kicker: "LISTENING STATION",
      title: "The Soundtrack of Us",
      subtitle: "Tap to view all 7 records",
      interactData: {
        type: "soundtrack",
        label: "Tap to open Soundtrack Archive"
      },
      innerBuilder: (g) => {
        const plinth = new THREE.Mesh(new THREE.BoxGeometry(0.82, 0.1, 0.65), mats.deepWood);
        plinth.position.y = 1.1;
        const vinyl = new THREE.Mesh(
          new THREE.CylinderGeometry(0.24, 0.24, 0.02, 28),
          new THREE.MeshStandardMaterial({ color: 0x151312, roughness: 0.3, metalness: 0.4 })
        );
        vinyl.position.set(-0.06, 1.16, 0);
        const label = new THREE.Mesh(
          new THREE.CylinderGeometry(0.08, 0.08, 0.024, 20),
          mats.warmGold
        );
        label.position.set(-0.06, 1.16, 0);
        const tonearm = new THREE.Mesh(new THREE.BoxGeometry(0.03, 0.03, 0.34), mats.brass);
        tonearm.position.set(0.24, 1.18, -0.02);
        tonearm.rotation.y = 0.28;
        g.add(plinth, vinyl, label, tonearm);
        turntableVinyl = vinyl;
      }
    });

    // Seven Individual Song Plaques in exact order around the room
    const tracks = c.room05.tracks;
    const songSpots = [
      { x: xCenter - 2.6, y: 2.25, z: -3.25, rotY: 0 },
      { x: xCenter, y: 2.25, z: -3.25, rotY: 0 },
      { x: xCenter + 2.6, y: 2.25, z: -3.25, rotY: 0 },
      { x: xOuter - 0.25, y: 2.25, z: 0, rotY: -Math.PI / 2 },
      { x: xCenter + 2.6, y: 2.25, z: 3.25, rotY: Math.PI },
      { x: xCenter, y: 2.25, z: 3.25, rotY: Math.PI },
      { x: xCenter - 2.6, y: 2.25, z: 3.25, rotY: Math.PI }
    ];

    tracks.forEach((track, idx) => {
      const spot = songSpots[idx];
      createWallExhibit(group, mats, interactables, {
        x: spot.x,
        y: spot.y,
        z: spot.z,
        rotY: spot.rotY,
        width: 1.75,
        height: 1.05,
        kicker: `RECORD ${track.number}`,
        title: track.title,
        subtitle: `${track.artist} • Tap to play`,
        interactData: {
          type: "play-track",
          trackIndex: idx,
          label: `Tap to play: ${track.title}`
        }
      });
    });
  }

  // =========================================================================
  // ROOM 06 — THE FINAL EXHIBITION (East Wing, z = -8)
  // =========================================================================
  {
    const { group, xCenter, xOuter } = buildRoomShell(
      scene, mats, colliders, "east", -8, mats.walnut, 0xffe2ba, 2.2
    );

    // Centerpiece: Intimate Writing Desk & 90-Day Anniversary Letter
    createDisplayCase(group, mats, colliders, interactables, {
      x: xCenter,
      z: -8,
      kicker: "THE FINAL EXHIBITION",
      title: "90 Days of Love",
      subtitle: "Tap to read the letter",
      interactData: {
        type: "letter",
        label: "Tap to read: 90-Day Anniversary Letter",
        letter: c.room06.letter
      },
      innerBuilder: (g) => {
        const paper = new THREE.Mesh(new THREE.BoxGeometry(0.68, 0.03, 0.48), mats.parchment);
        paper.position.y = 1.12;
        const pen = new THREE.Mesh(new THREE.CylinderGeometry(0.015, 0.015, 0.3, 10), mats.brass);
        pen.position.set(0.38, 1.13, 0.08);
        pen.rotation.x = Math.PI / 2;
        pen.rotation.z = 0.4;
        g.add(paper, pen);
      }
    });

    // Quiet Dedication Plaque on the Back Wall
    createWallExhibit(group, mats, interactables, {
      x: xOuter - 0.25,
      y: 2.35,
      z: -8,
      rotY: -Math.PI / 2,
      width: 2.6,
      height: 1.4,
      kicker: "ROOM 06 • DECEMBER 6, 2026",
      title: "happy 90th day to us.",
      subtitle: "Tap the desk in the center to read the full letter",
      interactData: {
        type: "letter",
        label: "Tap to read: 90-Day Anniversary Letter",
        letter: c.room06.letter
      }
    });
  }

  return {
    update(dt, isMusicPlaying) {
      if (turntableVinyl && isMusicPlaying) {
        turntableVinyl.rotation.y += dt * 1.4;
      }
    }
  };
}

/**
 * Builds one of the three large antique portrait frames in Room 03.
 * Preserves the image's natural aspect ratio inside cream matting.
 */
function buildPortraitFrame(parent, mats, interactables, { portrait, x, y, z, rotY }) {
  const group = new THREE.Group();
  group.position.set(x, y, z);
  group.rotation.y = rotY;

  const outerW = 2.15;
  const outerH = 2.45;
  const matW = 1.78;
  const matH = 2.08;

  // Ornate wooden frame + brass inner border + cream matting
  const outerFrame = new THREE.Mesh(new THREE.BoxGeometry(outerW, outerH, 0.12), mats.deepWood);
  const brassBorder = new THREE.Mesh(new THREE.BoxGeometry(outerW - 0.16, outerH - 0.16, 0.13), mats.brass);
  const matting = new THREE.Mesh(new THREE.BoxGeometry(matW, matH, 0.14), mats.parchment);

  // Placeholder / Art surface
  const placeholderTex = createPlaqueTexture({
    kicker: portrait.label.toUpperCase(),
    title: portrait.title,
    subtitle: "Tap to view portrait"
  });
  const artMat = new THREE.MeshStandardMaterial({
    map: placeholderTex,
    roughness: 0.45
  });
  const artPlane = new THREE.Mesh(new THREE.PlaneGeometry(matW - 0.18, matH - 0.18), artMat);
  artPlane.position.z = 0.08;

  // Attempt to load the real photograph without cropping or distorting
  const img = new Image();
  img.onload = () => {
    const tex = new THREE.Texture(img);
    tex.colorSpace = THREE.SRGBColorSpace;
    tex.needsUpdate = true;

    const imgAspect = img.naturalWidth / img.naturalHeight;
    const maxW = matW - 0.22;
    const maxH = matH - 0.22;
    let drawW = maxW;
    let drawH = maxW / imgAspect;
    if (drawH > maxH) {
      drawH = maxH;
      drawW = maxH * imgAspect;
    }

    artPlane.geometry.dispose();
    artPlane.geometry = new THREE.PlaneGeometry(drawW, drawH);
    artMat.map = tex;
    artMat.needsUpdate = true;
  };
  img.src = portrait.src;

  group.add(outerFrame, brassBorder, matting, artPlane);
  parent.add(group);

  registerInteractable(interactables, group, {
    type: "portrait",
    label: `Tap to inspect: ${portrait.label}`,
    portrait
  });
}
