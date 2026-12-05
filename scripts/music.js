import { MUSEUM_CONTENT } from "./content.js";

/**
 * Persistent Museum Soundtrack Player
 * -----------------------------------
 * Rules enforced:
 * - Track 01 ("An Art Gallery Could Never Be as Unique as You" — MRLD) selected by default.
 * - Starts playback after first user interaction (ticket tap).
 * - Sequential next/prev only; NO shuffle, NO individual loop, NO continuous cycling.
 * - Does not restart when changing rooms.
 * - Friendly notice if an audio file is missing.
 */
export class MusicPlayer {
  constructor() {
    this.tracks = MUSEUM_CONTENT.exhibits.room05.tracks;
    this.currentIndex = 0;
    this.isPlaying = false;
    this.isMuted = false;
    this.lastVolume = 0.7;

    this.audio = new Audio();
    this.audio.preload = "metadata";
    this.audio.loop = false;
    this.audio.volume = this.lastVolume;

    this.els = {
      title: document.getElementById("player-title"),
      artist: document.getElementById("player-artist"),
      time: document.getElementById("player-time"),
      notice: document.getElementById("player-notice"),
      progressFill: document.getElementById("player-progress-fill"),
      progressTrack: document.getElementById("player-progress-track"),
      btnPlayPause: document.getElementById("btn-play-pause"),
      btnPrev: document.getElementById("btn-prev-track"),
      btnNext: document.getElementById("btn-next-track"),
      btnMute: document.getElementById("btn-mute"),
      volume: document.getElementById("player-volume")
    };

    this.onTrackChangeListeners = [];
    this.bindEvents();
    this.loadTrack(0, false);
  }

  onChange(fn) {
    this.onTrackChangeListeners.push(fn);
  }

  notifyChange() {
    for (const fn of this.onTrackChangeListeners) {
      fn(this.currentIndex, this.isPlaying);
    }
  }

  bindEvents() {
    this.els.btnPlayPause.addEventListener("click", () => this.togglePlay());
    this.els.btnPrev.addEventListener("click", () => this.prevTrack());
    this.els.btnNext.addEventListener("click", () => this.nextTrack());

    this.els.volume.addEventListener("input", (e) => {
      const val = parseFloat(e.target.value);
      this.audio.volume = val;
      if (val > 0) {
        this.lastVolume = val;
        this.isMuted = false;
        this.els.btnMute.textContent = "♪";
      } else {
        this.isMuted = true;
        this.els.btnMute.textContent = "✕";
      }
    });

    this.els.btnMute.addEventListener("click", () => {
      this.isMuted = !this.isMuted;
      if (this.isMuted) {
        this.audio.volume = 0;
        this.els.volume.value = 0;
        this.els.btnMute.textContent = "✕";
      } else {
        this.audio.volume = this.lastVolume || 0.7;
        this.els.volume.value = this.audio.volume;
        this.els.btnMute.textContent = "♪";
      }
    });

    this.els.progressTrack.addEventListener("click", (e) => {
      if (!this.audio.duration || !isFinite(this.audio.duration)) return;
      const rect = this.els.progressTrack.getBoundingClientRect();
      const ratio = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
      this.audio.currentTime = ratio * this.audio.duration;
    });

    this.audio.addEventListener("timeupdate", () => this.updateTimeUI());
    this.audio.addEventListener("loadedmetadata", () => this.updateTimeUI());

    // Automatically advance sequentially to the next song when one ends (no looping after track 07)
    this.audio.addEventListener("ended", () => {
      if (this.currentIndex < this.tracks.length - 1) {
        this.loadTrack(this.currentIndex + 1, true);
      } else {
        this.isPlaying = false;
        this.els.btnPlayPause.textContent = "▶";
        this.notifyChange();
      }
    });

    this.audio.addEventListener("error", () => {
      const track = this.tracks[this.currentIndex];
      this.isPlaying = false;
      this.els.btnPlayPause.textContent = "▶";
      this.showNotice(`Add audio file at ${track.src} to listen`);
      this.notifyChange();
    });
  }

  loadTrack(index, autoplay = false) {
    if (index < 0 || index >= this.tracks.length) return;
    this.currentIndex = index;
    const track = this.tracks[index];

    this.clearNotice();
    this.els.title.textContent = track.title;
    this.els.artist.textContent = track.artist;
    this.els.progressFill.style.width = "0%";
    this.els.time.textContent = "0:00 / 0:00";

    this.audio.src = track.src;
    this.audio.load();

    if (autoplay) {
      this.play();
    } else {
      this.isPlaying = false;
      this.els.btnPlayPause.textContent = "▶";
      this.notifyChange();
    }
  }

  async play() {
    try {
      await this.audio.play();
      this.isPlaying = true;
      this.els.btnPlayPause.textContent = "❚❚";
      this.clearNotice();
    } catch (err) {
      this.isPlaying = false;
      this.els.btnPlayPause.textContent = "▶";
      const track = this.tracks[this.currentIndex];
      if (err && err.name === "NotAllowedError") {
        this.showNotice("Tap ▶ to start the soundtrack");
      } else {
        this.showNotice(`Audio file not found: ${track.src}`);
      }
    }
    this.notifyChange();
  }

  pause() {
    this.audio.pause();
    this.isPlaying = false;
    this.els.btnPlayPause.textContent = "▶";
    this.notifyChange();
  }

  togglePlay() {
    if (this.isPlaying) {
      this.pause();
    } else {
      this.play();
    }
  }

  nextTrack() {
    if (this.currentIndex < this.tracks.length - 1) {
      this.loadTrack(this.currentIndex + 1, true);
    } else {
      this.showNotice("End of the 7-song soundtrack");
    }
  }

  prevTrack() {
    if (this.audio.currentTime > 3) {
      this.audio.currentTime = 0;
      return;
    }
    if (this.currentIndex > 0) {
      this.loadTrack(this.currentIndex - 1, true);
    }
  }

  selectTrack(index) {
    if (index === this.currentIndex && this.isPlaying) return;
    this.loadTrack(index, true);
  }

  updateTimeUI() {
    const cur = this.audio.currentTime || 0;
    const dur = isFinite(this.audio.duration) ? this.audio.duration : 0;
    const pct = dur > 0 ? (cur / dur) * 100 : 0;
    this.els.progressFill.style.width = `${pct}%`;
    this.els.time.textContent = `${formatTime(cur)} / ${dur > 0 ? formatTime(dur) : "0:00"}`;
  }

  showNotice(msg) {
    this.els.notice.textContent = msg;
    this.els.notice.classList.remove("hidden");
  }

  clearNotice() {
    this.els.notice.textContent = "";
    this.els.notice.classList.add("hidden");
  }
}

function formatTime(sec) {
  const s = Math.floor(sec);
  const m = Math.floor(s / 60);
  const r = s % 60;
  return `${m}:${r < 10 ? "0" : ""}${r}`;
}
