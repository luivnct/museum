import * as THREE from "three";
import { MUSEUM_CONTENT } from "./content.js";
import { sfx } from "./sfx.js";

export class InteractionManager {
  constructor(camera, interactables, musicPlayer, onNavigateRoom) {
    this.camera = camera;
    this.interactables = interactables;
    this.musicPlayer = musicPlayer;
    this.onNavigateRoom = onNavigateRoom;

    this.raycaster = new THREE.Raycaster();
    this.raycaster.far = 7.5;

    this.centerTarget = null;
    this.modalOpen = false;
    this.onModalStateChange = null;

    this.els = {
      interactPrompt: document.getElementById("interact-prompt"),
      interactLabel: document.getElementById("interact-label"),

      exhibitModal: document.getElementById("exhibit-modal"),
      exhibitKicker: document.getElementById("exhibit-kicker"),
      exhibitTitle: document.getElementById("exhibit-title"),
      exhibitMeta: document.getElementById("exhibit-meta"),
      exhibitBody: document.getElementById("exhibit-body"),

      portraitModal: document.getElementById("portrait-modal"),
      portraitKicker: document.getElementById("portrait-kicker"),
      portraitTitle: document.getElementById("portrait-title"),
      portraitImg: document.getElementById("portrait-img"),
      portraitMissing: document.getElementById("portrait-missing"),
      portraitMissingPath: document.getElementById("portrait-missing-path"),
      portraitCaption: document.getElementById("portrait-caption"),

      letterModal: document.getElementById("letter-modal"),
      letterKicker: document.getElementById("letter-kicker"),
      letterTitle: document.getElementById("letter-title"),
      letterMeta: document.getElementById("letter-meta"),
      letterOpening: document.getElementById("letter-opening"),
      letterParagraphs: document.getElementById("letter-paragraphs"),
      letterClosingLine: document.getElementById("letter-closing-line"),
      letterSignature: document.getElementById("letter-signature"),

      soundtrackModal: document.getElementById("soundtrack-modal"),
      soundtrackList: document.getElementById("soundtrack-list"),

      directoryModal: document.getElementById("directory-modal"),
      directoryList: document.getElementById("directory-list"),
      directoryGoHall: document.getElementById("directory-go-hall"),

      guestbookModal: document.getElementById("guestbook-modal"),
      guestbookTitle: document.getElementById("guestbook-title"),
      guestbookSubtitle: document.getElementById("guestbook-subtitle"),
      guestbookMessage: document.getElementById("guestbook-message")
    };

    this.bindModalCloseHandlers();
    this.populateDirectory();
    this.populateSoundtrack();

    this.els.interactPrompt.addEventListener("click", () => {
      if (this.centerTarget) {
        this.triggerInteraction(this.centerTarget);
      }
    });

    this.musicPlayer.onChange(() => this.refreshSoundtrackActive());
  }

  bindModalCloseHandlers() {
    document.querySelectorAll("[data-close-modal]").forEach((el) => {
      el.addEventListener("click", () => {
        const id = el.getAttribute("data-close-modal");
        this.closeModal(id);
      });
    });
  }

  openModal(id) {
    const modal = document.getElementById(id);
    if (!modal) return;
    modal.classList.remove("hidden");
    this.modalOpen = true;
    if (this.onModalStateChange) this.onModalStateChange(true);
  }

  closeModal(id) {
    const modal = document.getElementById(id);
    if (!modal) return;
    modal.classList.add("hidden");
    const anyOpen = document.querySelectorAll(".museum-modal:not(.hidden)").length > 0;
    this.modalOpen = anyOpen;
    if (this.onModalStateChange) this.onModalStateChange(anyOpen);
  }

  closeAllModals() {
    document.querySelectorAll(".museum-modal").forEach((m) => m.classList.add("hidden"));
    this.modalOpen = false;
    if (this.onModalStateChange) this.onModalStateChange(false);
  }

  updateCenterHover() {
    if (this.modalOpen) {
      this.els.interactPrompt.classList.add("hidden");
      return;
    }

    this.raycaster.setFromCamera(new THREE.Vector2(0, 0), this.camera);
    const hits = this.raycaster.intersectObjects(this.interactables, true);

    if (hits.length > 0 && hits[0].object.userData.interactable) {
      this.centerTarget = hits[0].object.userData.interactable;
      this.els.interactLabel.textContent = this.centerTarget.label || "Tap to inspect";
      this.els.interactPrompt.classList.remove("hidden");
    } else {
      this.centerTarget = null;
      this.els.interactPrompt.classList.add("hidden");
    }
  }

  handleTapAt(clientX, clientY) {
    if (this.modalOpen) return;
    const ndc = new THREE.Vector2(
      (clientX / window.innerWidth) * 2 - 1,
      -(clientY / window.innerHeight) * 2 + 1
    );
    this.raycaster.setFromCamera(ndc, this.camera);
    const hits = this.raycaster.intersectObjects(this.interactables, true);

    if (hits.length > 0 && hits[0].object.userData.interactable) {
      this.triggerInteraction(hits[0].object.userData.interactable);
    }
  }

  triggerInteraction(data) {
    if (!data) return;

    if (data.type === "exhibit") {
      sfx.playExhibitTap();
      this.showExhibit(data.exhibit);
    } else if (data.type === "portrait") {
      sfx.playExhibitTap();
      this.showPortrait(data.portrait);
    } else if (data.type === "letter") {
      sfx.playPageTurn();
      this.showLetter(data.letter);
    } else if (data.type === "directory") {
      sfx.playExhibitTap();
      this.openModal("directory-modal");
    } else if (data.type === "guestbook") {
      sfx.playPageTurn();
      this.showGuestbook();
    } else if (data.type === "soundtrack") {
      sfx.playExhibitTap();
      this.refreshSoundtrackActive();
      this.openModal("soundtrack-modal");
    } else if (data.type === "play-track") {
      sfx.playExhibitTap();
      this.musicPlayer.selectTrack(data.trackIndex);
    }
  }

  showExhibit(exhibit) {
    this.els.exhibitKicker.textContent = exhibit.label || "EXHIBIT";
    this.els.exhibitTitle.textContent = exhibit.title || "";
    this.els.exhibitMeta.textContent = exhibit.meta || "";
    this.els.exhibitBody.innerHTML = "";

    for (const para of exhibit.body || []) {
      const p = document.createElement("p");
      p.textContent = para;
      this.els.exhibitBody.appendChild(p);
    }
    this.openModal("exhibit-modal");
  }

  showPortrait(portrait) {
    this.els.portraitKicker.textContent = `ROOM 03 • ${portrait.label.toUpperCase()}`;
    this.els.portraitTitle.textContent = portrait.title;
    this.els.portraitCaption.textContent = portrait.caption || "";

    this.els.portraitImg.classList.add("hidden");
    this.els.portraitMissing.classList.add("hidden");

    const testImg = new Image();
    testImg.onload = () => {
      this.els.portraitImg.src = portrait.src;
      this.els.portraitImg.classList.remove("hidden");
    };
    testImg.onerror = () => {
      this.els.portraitMissingPath.textContent = portrait.src;
      this.els.portraitMissing.classList.remove("hidden");
    };
    testImg.src = portrait.src;

    this.openModal("portrait-modal");
  }

  showLetter(letter) {
    this.els.letterKicker.textContent = letter.label || "ARCHIVED LETTER";
    this.els.letterTitle.textContent = letter.title || "";
    this.els.letterMeta.textContent = letter.meta || "";
    this.els.letterOpening.textContent = letter.opening || "";
    this.els.letterClosingLine.textContent = letter.closingLine || "";
    this.els.letterSignature.textContent = letter.signature || "";

    this.els.letterParagraphs.innerHTML = "";
    (letter.paragraphs || []).forEach((text) => {
      const p = document.createElement("p");
      if (text.startsWith("[PASTE") || text.startsWith("Topics preserved")) {
        p.className = "letter-placeholder-note";
      }
      p.textContent = text;
      this.els.letterParagraphs.appendChild(p);
    });

    this.openModal("letter-modal");
  }

  showGuestbook() {
    this.els.guestbookTitle.textContent = MUSEUM_CONTENT.guestbook.title;
    this.els.guestbookSubtitle.textContent = `${MUSEUM_CONTENT.meta.date} • Visitor: ${MUSEUM_CONTENT.meta.recipient}`;
    this.els.guestbookMessage.textContent = MUSEUM_CONTENT.guestbook.message;
    this.openModal("guestbook-modal");
  }

  populateDirectory() {
    this.els.directoryList.innerHTML = "";
    for (const room of MUSEUM_CONTENT.rooms) {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "directory-item";
      btn.innerHTML = `
        <span class="dir-num">${room.number}</span>
        <span class="dir-text">
          <strong>${room.title}</strong>
          <span>${room.subtitle}</span>
        </span>
      `;
      btn.addEventListener("click", () => {
        sfx.playExhibitTap();
        this.closeModal("directory-modal");
        this.onNavigateRoom(room.id);
      });
      this.els.directoryList.appendChild(btn);
    }

    this.els.directoryGoHall.addEventListener("click", () => {
      sfx.playExhibitTap();
      this.closeModal("directory-modal");
      this.onNavigateRoom("main-hall");
    });
  }

  populateSoundtrack() {
    this.els.soundtrackList.innerHTML = "";
    const tracks = MUSEUM_CONTENT.exhibits.room05.tracks;
    tracks.forEach((track, idx) => {
      const li = document.createElement("li");
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "soundtrack-item";
      btn.dataset.index = String(idx);
      btn.innerHTML = `
        <span class="soundtrack-item-num">${track.number}</span>
        <span class="soundtrack-item-info">
          <span class="soundtrack-item-title">${track.title}</span>
          <span class="soundtrack-item-artist">${track.artist}</span>
        </span>
        <span class="soundtrack-item-badge">Play</span>
      `;
      btn.addEventListener("click", () => {
        sfx.playExhibitTap();
        this.musicPlayer.selectTrack(idx);
      });
      li.appendChild(btn);
      this.els.soundtrackList.appendChild(li);
    });
    this.refreshSoundtrackActive();
  }

  refreshSoundtrackActive() {
    const items = this.els.soundtrackList.querySelectorAll(".soundtrack-item");
    items.forEach((btn, idx) => {
      const active = idx === this.musicPlayer.currentIndex;
      btn.classList.toggle("active", active);
      const badge = btn.querySelector(".soundtrack-item-badge");
      if (badge) {
        badge.textContent = active ? (this.musicPlayer.isPlaying ? "Playing" : "Selected") : "Play";
      }
    });
  }
}
