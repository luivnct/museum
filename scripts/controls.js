import * as THREE from "three";
import { sfx } from "./sfx.js";

/**
 * Mobile-First First-Person Museum Controls
 * -----------------------------------------
 * - Left Side: Virtual Joystick (forward, backward, left, right)
 * - Right Side: Swipe to rotate camera (yaw + clamped pitch)
 * - Tap anywhere (without dragging) to inspect a 3D exhibit
 * - Axis-separated AABB collision so movement is smooth and never snags
 */
export class MuseumControls {
  constructor(camera, colliders, onTapScreen, onFirstMove) {
    this.camera = camera;
    this.colliders = colliders;
    this.onTapScreen = onTapScreen;
    this.onFirstMove = onFirstMove;

    this.enabled = false;
    this.yaw = 0; // 0 looks toward -Z (into the museum)
    this.pitch = 0;
    this.moveSpeed = 3.6; // meters / sec
    this.playerRadius = 0.44;
    this.eyeHeight = 1.65;

    // Joystick state
    this.joyInput = { x: 0, y: 0 };
    this.joyActiveId = null;
    this.joyMaxRadius = 38;

    // Look swipe state
    this.lookActiveId = null;
    this.lookStart = { x: 0, y: 0, time: 0 };
    this.lookPrev = { x: 0, y: 0 };

    // Optional keyboard fallback for desktop testing
    this.keys = new Set();
    this.hasMovedOnce = false;

    this.els = {
      joystickZone: document.getElementById("joystick-zone"),
      joystickBase: document.getElementById("joystick-base"),
      joystickKnob: document.getElementById("joystick-knob"),
      lookZone: document.getElementById("look-zone")
    };

    this.bindJoystick();
    this.bindLookZone();
    this.bindKeyboard();
  }

  setEnabled(val) {
    this.enabled = val;
    if (!val) {
      this.resetInputs();
    }
  }

  resetInputs() {
    this.joyInput.x = 0;
    this.joyInput.y = 0;
    this.joyActiveId = null;
    this.lookActiveId = null;
    this.keys.clear();
    this.els.joystickKnob.style.transform = "translate(0px, 0px)";
  }

  markMoved() {
    if (!this.hasMovedOnce) {
      this.hasMovedOnce = true;
      if (this.onFirstMove) this.onFirstMove();
    }
  }

  bindJoystick() {
    const zone = this.els.joystickZone;

    const updateStick = (clientX, clientY) => {
      const rect = this.els.joystickBase.getBoundingClientRect();
      const cx = rect.left + rect.width / 2;
      const cy = rect.top + rect.height / 2;
      let dx = clientX - cx;
      let dy = clientY - cy;
      const dist = Math.hypot(dx, dy);

      if (dist > this.joyMaxRadius) {
        dx = (dx / dist) * this.joyMaxRadius;
        dy = (dy / dist) * this.joyMaxRadius;
      }

      this.els.joystickKnob.style.transform = `translate(${dx}px, ${dy}px)`;
      this.joyInput.x = dx / this.joyMaxRadius;
      this.joyInput.y = dy / this.joyMaxRadius;

      if (Math.hypot(this.joyInput.x, this.joyInput.y) > 0.15) {
        this.markMoved();
      }
    };

    zone.addEventListener("pointerdown", (e) => {
      if (!this.enabled) return;
      e.preventDefault();
      this.joyActiveId = e.pointerId;
      zone.setPointerCapture(e.pointerId);
      updateStick(e.clientX, e.clientY);
    });

    zone.addEventListener("pointermove", (e) => {
      if (!this.enabled || e.pointerId !== this.joyActiveId) return;
      e.preventDefault();
      updateStick(e.clientX, e.clientY);
    });

    const endStick = (e) => {
      if (e.pointerId !== this.joyActiveId) return;
      this.joyActiveId = null;
      this.joyInput.x = 0;
      this.joyInput.y = 0;
      this.els.joystickKnob.style.transform = "translate(0px, 0px)";
    };

    zone.addEventListener("pointerup", endStick);
    zone.addEventListener("pointercancel", endStick);
  }

  bindLookZone() {
    const zone = this.els.lookZone;

    zone.addEventListener("pointerdown", (e) => {
      if (!this.enabled) return;
      e.preventDefault();
      this.lookActiveId = e.pointerId;
      zone.setPointerCapture(e.pointerId);
      this.lookStart = { x: e.clientX, y: e.clientY, time: performance.now() };
      this.lookPrev = { x: e.clientX, y: e.clientY };
    });

    zone.addEventListener("pointermove", (e) => {
      if (!this.enabled || e.pointerId !== this.lookActiveId) return;
      e.preventDefault();
      const dx = e.clientX - this.lookPrev.x;
      const dy = e.clientY - this.lookPrev.y;
      this.lookPrev = { x: e.clientX, y: e.clientY };

      const sensitivity = 0.0042;
      this.yaw -= dx * sensitivity;
      this.pitch -= dy * sensitivity;
      const maxPitch = Math.PI * 0.36;
      this.pitch = Math.max(-maxPitch, Math.min(maxPitch, this.pitch));

      if (Math.abs(dx) + Math.abs(dy) > 2) {
        this.markMoved();
      }
    });

    const endLook = (e) => {
      if (e.pointerId !== this.lookActiveId) return;
      const totalDist = Math.hypot(e.clientX - this.lookStart.x, e.clientY - this.lookStart.y);
      const elapsed = performance.now() - this.lookStart.time;
      this.lookActiveId = null;

      // Tap without drag -> inspect object at tap location
      if (totalDist < 12 && elapsed < 360 && this.onTapScreen) {
        this.onTapScreen(e.clientX, e.clientY);
      }
    };

    zone.addEventListener("pointerup", endLook);
    zone.addEventListener("pointercancel", endLook);
  }

  bindKeyboard() {
    window.addEventListener("keydown", (e) => {
      if (!this.enabled) return;
      this.keys.add(e.code);
    });
    window.addEventListener("keyup", (e) => {
      this.keys.delete(e.code);
    });
  }

  applyCameraRotation() {
    const euler = new THREE.Euler(this.pitch, this.yaw, 0, "YXZ");
    this.camera.quaternion.setFromEuler(euler);
  }

  update(dt) {
    this.applyCameraRotation();
    if (!this.enabled) return;

    let forwardInput = -this.joyInput.y;
    let strafeInput = this.joyInput.x;

    if (this.keys.has("KeyW") || this.keys.has("ArrowUp")) forwardInput += 1;
    if (this.keys.has("KeyS") || this.keys.has("ArrowDown")) forwardInput -= 1;
    if (this.keys.has("KeyD") || this.keys.has("ArrowRight")) strafeInput += 1;
    if (this.keys.has("KeyA") || this.keys.has("ArrowLeft")) strafeInput -= 1;

    const mag = Math.hypot(forwardInput, strafeInput);
    if (mag > 0.08) {
      const clampedMag = Math.min(1, mag);
      const nf = (forwardInput / mag) * clampedMag;
      const ns = (strafeInput / mag) * clampedMag;

      const sinY = Math.sin(this.yaw);
      const cosY = Math.cos(this.yaw);

      // Forward is (-sinY, -cosY); Right is (cosY, -sinY)
      const vx = (-sinY * nf + cosY * ns) * this.moveSpeed * dt;
      const vz = (-cosY * nf - sinY * ns) * this.moveSpeed * dt;

      const nextX = this.camera.position.x + vx;
      if (!this.collides(nextX, this.camera.position.z)) {
        this.camera.position.x = nextX;
      }

      const nextZ = this.camera.position.z + vz;
      if (!this.collides(this.camera.position.x, nextZ)) {
        this.camera.position.z = nextZ;
      }

      this.camera.position.y = this.eyeHeight;
      sfx.playFootstep();
    }
  }

  collides(x, z) {
    const r = this.playerRadius;
    for (const box of this.colliders) {
      if (
        x + r > box.minX &&
        x - r < box.maxX &&
        z + r > box.minZ &&
        z - r < box.maxZ
      ) {
        return true;
      }
    }
    return false;
  }
}
