import * as THREE from "three";
import { MUSEUM_CONTENT } from "./content.js";
import { createMuseumMaterials, buildMainMuseum } from "./museum.js";
import { buildAllRooms } from "./rooms.js";
import { MuseumControls } from "./controls.js";
import { InteractionManager } from "./interactions.js";
import { MusicPlayer } from "./music.js";
import { sfx } from "./sfx.js";

// Room spawn / navigation coordinates
const ROOM_SPAWNS = {
  "main-hall": { x: 0, z: 5.5, yaw: 0 },
  "room-01": { x: -12.2, z: 8, yaw: Math.PI / 2 },
  "room-02": { x: -12.2, z: 0, yaw: Math.PI / 2 },
  "room-03": { x: -12.2, z: -8, yaw: Math.PI / 2 },
  "room-04": { x: 12.2, z: 8, yaw: -Math.PI / 2 },
  "room-05": { x: 12.2, z: 0, yaw: -Math.PI / 2 },
  "room-06": { x: 12.2, z: -8, yaw: -Math.PI / 2 }
};

function isWebGLAvailable() {
  try {
    const canvas = document.createElement("canvas");
    return !!(window.WebGLRenderingContext && (canvas.getContext("webgl") || canvas.getContext("experimental-webgl")));
  } catch {
    return false;
  }
}

function populateTicketFromContent() {
  const t = MUSEUM_CONTENT.ticket;
  document.getElementById("ticket-header").textContent = t.header;
  document.getElementById("ticket-title").textContent = t.title;
  document.getElementById("ticket-belongs-label").textContent = t.belongsToLabel;
  document.getElementById("ticket-recipient").textContent = t.recipient;
  document.getElementById("ticket-date-label").textContent = t.dateLabel;
  document.getElementById("ticket-date").textContent = t.date;
  document.getElementById("ticket-admission-label").textContent = t.admissionLabel;
  document.getElementById("ticket-admission-value").textContent = t.admissionValue;
  document.getElementById("ticket-message").textContent = `"${t.message}"`;
  document.getElementById("ticket-cta").textContent = t.prompt;
  document.getElementById("control-hint-text").textContent = MUSEUM_CONTENT.meta.controlHint;
}

function showWebGLFallback() {
  document.getElementById("loading-screen").classList.remove("active");
  document.getElementById("ticket-screen").classList.remove("active");
  const fallback = document.getElementById("webgl-fallback");
  fallback.classList.remove("hidden");
  fallback.classList.add("active");

  const container = document.getElementById("fallback-sections");
  container.innerHTML = "";
  for (const room of MUSEUM_CONTENT.rooms) {
    const sec = document.createElement("section");
    sec.className = "fallback-section";
    sec.innerHTML = `<h3>${room.number} — ${room.title}</h3><p>${room.description}</p>`;
    container.appendChild(sec);
  }
}

function detectCurrentLocation(x, z) {
  if (x < -10) {
    if (z > 4) return MUSEUM_CONTENT.rooms[0];
    if (z > -4) return MUSEUM_CONTENT.rooms[1];
    return MUSEUM_CONTENT.rooms[2];
  }
  if (x > 10) {
    if (z > 4) return MUSEUM_CONTENT.rooms[3];
    if (z > -4) return MUSEUM_CONTENT.rooms[4];
    return MUSEUM_CONTENT.rooms[5];
  }
  return null; // Main Hall
}

function init() {
  populateTicketFromContent();

  if (!isWebGLAvailable()) {
    showWebGLFallback();
    return;
  }

  const loadingBar = document.getElementById("loading-bar-fill");
  const loadingStatus = document.getElementById("loading-status");
  loadingBar.style.width = "35%";

  // 1. Scene, Camera, Renderer
  const container = document.getElementById("canvas-container");
  const scene = new THREE.Scene();
  scene.background = new THREE.Color(0x160f0a);
  scene.fog = new THREE.FogExp2(0x1b120c, 0.018);

  const camera = new THREE.PerspectiveCamera(
    62,
    window.innerWidth / window.innerHeight,
    0.1,
    60
  );
  // Start in the Entrance Vestibule facing the closed Grand Wooden Doors
  camera.position.set(0, 1.65, 15.2);

  const renderer = new THREE.WebGLRenderer({
    antialias: true,
    powerPreference: "high-performance"
  });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.75));
  renderer.setSize(window.innerWidth, window.innerHeight);
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.08;
  container.appendChild(renderer.domElement);

  loadingBar.style.width = "65%";
  loadingStatus.textContent = "Curating the six exhibition wings…";

  // 2. Build Museum Architecture & Six Rooms
  const mats = createMuseumMaterials();
  const colliders = [];
  const interactables = [];

  const mainMuseum = buildMainMuseum(scene, mats, colliders, interactables);
  const roomsController = buildAllRooms(scene, mats, colliders, interactables);

  loadingBar.style.width = "90%";

  // 3. Music Player, Controls, Interactions
  const musicPlayer = new MusicPlayer();
  let isPaused = false;
  let entranceCompleted = false;

  const transitionVeil = document.getElementById("transition-veil");
  const hud = document.getElementById("museum-hud");
  const hudRoomNum = document.getElementById("hud-room-number");
  const hudRoomName = document.getElementById("hud-room-name");
  const btnMainHall = document.getElementById("btn-main-hall");
  const controlHint = document.getElementById("control-hint");

  function navigateToRoom(roomKey) {
    const target = ROOM_SPAWNS[roomKey] || ROOM_SPAWNS["main-hall"];
    controls.setEnabled(false);
    transitionVeil.classList.add("active");

    setTimeout(() => {
      camera.position.set(target.x, controls.eyeHeight, target.z);
      controls.yaw = target.yaw;
      controls.pitch = 0;
      controls.applyCameraRotation();

      setTimeout(() => {
        transitionVeil.classList.remove("active");
        if (!isPaused && !interactions.modalOpen) {
          controls.setEnabled(true);
        }
      }, 240);
    }, 420);
  }

  const interactions = new InteractionManager(camera, interactables, musicPlayer, navigateToRoom);

  const controls = new MuseumControls(
    camera,
    colliders,
    (cx, cy) => interactions.handleTapAt(cx, cy),
    () => {
      // Fade out control hint after first movement
      setTimeout(() => {
        controlHint.classList.add("fade-out");
        setTimeout(() => controlHint.classList.add("hidden"), 650);
      }, 2200);
    }
  );

  interactions.onModalStateChange = (open) => {
    if (entranceCompleted && !isPaused) {
      controls.setEnabled(!open);
    }
  };

  // HUD Buttons
  document.getElementById("btn-directory").addEventListener("click", () => {
    sfx.playExhibitTap();
    interactions.openModal("directory-modal");
  });

  btnMainHall.addEventListener("click", () => {
    sfx.playExhibitTap();
    navigateToRoom("main-hall");
  });

  const btnSfx = document.getElementById("btn-sfx-toggle");
  const sfxIcon = document.getElementById("sfx-icon");
  let sfxOn = true;
  btnSfx.addEventListener("click", () => {
    sfxOn = !sfxOn;
    sfx.setEnabled(sfxOn);
    sfxIcon.textContent = sfxOn ? "🔊" : "🔇";
  });

  document.getElementById("btn-pause").addEventListener("click", () => {
    isPaused = true;
    controls.setEnabled(false);
    interactions.openModal("pause-modal");
  });

  document.getElementById("btn-resume").addEventListener("click", () => {
    isPaused = false;
    interactions.closeModal("pause-modal");
  });

  document.getElementById("btn-pause-hall").addEventListener("click", () => {
    isPaused = false;
    interactions.closeModal("pause-modal");
    navigateToRoom("main-hall");
  });

  function openExitScreen() {
    sfx.playExhibitTap();
    isPaused = true;
    controls.setEnabled(false);
    musicPlayer.pause();
    interactions.closeAllModals();
    interactions.openModal("exit-modal");
  }

  document.getElementById("btn-exit").addEventListener("click", openExitScreen);
  document.getElementById("btn-pause-exit").addEventListener("click", openExitScreen);

  document.getElementById("btn-reenter").addEventListener("click", () => {
    sfx.playExhibitTap();
    isPaused = false;
    entranceCompleted = false;
    introAnimating = false;
    introProgress = 0;

    interactions.closeAllModals();
    controls.setEnabled(false);
    hud.classList.add("hidden");

    // Reset camera to entrance vestibule & close wooden doors
    camera.position.set(0, 1.65, 15.2);
    controls.yaw = 0;
    controls.pitch = 0;
    controls.applyCameraRotation();

    mainMuseum.doors.isOpening = false;
    mainMuseum.doors.openProgress = 0;
    mainMuseum.doors.leftPivot.rotation.y = 0;
    mainMuseum.doors.rightPivot.rotation.y = 0;

    // Reset ticket & show admission ticket screen
    ticketBtn.disabled = false;
    ticketStamp.classList.remove("stamped");
    ticketWrapper.classList.remove("exiting");
    ticketScreen.classList.remove("hidden");
    ticketScreen.classList.add("active");
  });

  document.getElementById("btn-exit-guestbook").addEventListener("click", () => {
    sfx.playPageTurn();
    isPaused = false;
    interactions.closeModal("exit-modal");
    interactions.showGuestbook();
  });

  // 4. Ticket Validation & Grand Door Entrance Sequence
  const ticketBtn = document.getElementById("museum-ticket");
  const ticketStamp = document.getElementById("ticket-stamp");
  const ticketWrapper = document.getElementById("ticket-wrapper");
  const ticketScreen = document.getElementById("ticket-screen");

  let introAnimating = false;
  let introProgress = 0;

  ticketBtn.addEventListener("click", () => {
    if (introAnimating || entranceCompleted) return;
    ticketBtn.disabled = true;

    sfx.playTicketStamp();
    ticketStamp.classList.add("stamped");

    // Start background music after first user interaction
    musicPlayer.play();

    setTimeout(() => {
      ticketWrapper.classList.add("exiting");
      setTimeout(() => {
        ticketScreen.classList.remove("active");
        ticketScreen.classList.add("hidden");

        // Begin opening the Grand Wooden Doors and gliding camera in
        mainMuseum.doors.isOpening = true;
        sfx.playDoorOpen();
        introAnimating = true;
      }, 650);
    }, 650);
  });

  // 5. Resize Handling
  window.addEventListener("resize", () => {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
  });

  // Reveal Ticket Screen once ready
  loadingBar.style.width = "100%";
  loadingStatus.textContent = "Ready.";
  setTimeout(() => {
    document.getElementById("loading-screen").classList.remove("active");
    document.getElementById("loading-screen").classList.add("hidden");
    ticketScreen.classList.add("active");
  }, 450);

  // 6. Main Animation Loop
  let lastTime = performance.now();
  let lastRoomId = "hall";

  function animate(now) {
    requestAnimationFrame(animate);
    const dt = Math.min(0.05, (now - lastTime) / 1000);
    lastTime = now;

    // Grand Doors Opening + Camera Entrance Glide
    if (mainMuseum.doors.isOpening && mainMuseum.doors.openProgress < 1) {
      mainMuseum.doors.openProgress = Math.min(1, mainMuseum.doors.openProgress + dt * 0.55);
      const ease = 1 - Math.pow(1 - mainMuseum.doors.openProgress, 3);
      const angle = ease * (Math.PI * 0.54);
      mainMuseum.doors.leftPivot.rotation.y = -angle;
      mainMuseum.doors.rightPivot.rotation.y = angle;
    }

    if (introAnimating) {
      introProgress = Math.min(1, introProgress + dt * 0.36);
      const ease = 1 - Math.pow(1 - introProgress, 3);
      camera.position.z = 15.2 - ease * 10.0; // glides to z = 5.2 in Main Hall
      camera.position.y = 1.65;

      if (introProgress > 0.45 && !mainMuseum.ledController.active) {
        mainMuseum.ledController.active = true;
      }

      if (introProgress >= 1) {
        introAnimating = false;
        entranceCompleted = true;
        hud.classList.remove("hidden");
        controlHint.classList.remove("hidden");
        controls.setEnabled(true);
      }
    }

    if (!isPaused) {
      controls.update(dt);
      mainMuseum.ledController.update(dt);
      mainMuseum.dust.update(dt);
      roomsController.update(dt, musicPlayer.isPlaying);

      if (entranceCompleted) {
        interactions.updateCenterHover();

        const room = detectCurrentLocation(camera.position.x, camera.position.z);
        const currentId = room ? room.id : "hall";
        if (currentId !== lastRoomId) {
          lastRoomId = currentId;
          if (room) {
            hudRoomNum.textContent = room.number;
            hudRoomName.textContent = room.title;
            btnMainHall.classList.remove("hidden");
          } else {
            hudRoomNum.textContent = "HALL";
            hudRoomName.textContent = "MAIN EXHIBITION HALL";
            btnMainHall.classList.add("hidden");
          }
        }
      }
    }

    renderer.render(scene, camera);
  }

  requestAnimationFrame(animate);
}

init();
