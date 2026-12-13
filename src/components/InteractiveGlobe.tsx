"use client";

import { useEffect, useRef } from "react";

const radians = Math.PI / 180;
// Kasaragod's position on the illustrated texture used to render the video.
const studioLatitude = 11 * radians;
const studioLongitude = 60 * radians;
const cameraPitch = 12 * radians;
const cameraLongitude = 48 * radians;

export function InteractiveGlobe() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const locationRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const video = videoRef.current;
    const location = locationRef.current;
    if (!video || !location) return;
    const player = video;
    const marker = location;
    const motion = matchMedia("(prefers-reduced-motion: reduce)");
    let visible = false;
    let pointer: number | null = null;
    let lastX = 0;
    let resumeTimer = 0;
    let targetAngle: number | null = null;
    let markerFrame = 0;
    let requestedMetadata = false;

    function positionMarker(time: number) {
      const duration = Number.isFinite(player.duration) ? player.duration : 24;
      const longitude = studioLongitude - cameraLongitude - time / duration * 2 * Math.PI;
      const x = Math.cos(studioLatitude) * Math.sin(longitude);
      const latitude = Math.sin(studioLatitude);
      const forward = Math.cos(studioLatitude) * Math.cos(longitude);
      const y = latitude * Math.cos(cameraPitch) + forward * Math.sin(cameraPitch);
      const depth = forward * Math.cos(cameraPitch) - latitude * Math.sin(cameraPitch);
      marker.style.left = `${50 + x * 50}%`;
      marker.style.top = `${50 - y * 50}%`;
      marker.style.opacity = String(Math.min(1, Math.max(0, (depth - 0.12) / 0.24)));
    }

    function trackMarker() {
      if (typeof player.requestVideoFrameCallback === "function") {
        markerFrame = player.requestVideoFrameCallback((_, frame) => {
          positionMarker(frame.mediaTime);
          trackMarker();
        });
      }
    }

    function syncMarker() {
      positionMarker(player.currentTime);
    }

    function playback() {
      if (visible && !motion.matches && pointer === null && !resumeTimer) {
        void player.play().catch(() => {});
      } else {
        player.pause();
      }
    }

    function seek() {
      if (targetAngle === null || !Number.isFinite(player.duration) || player.seeking) return;
      const time = Math.min(targetAngle / 360 * player.duration, player.duration - 1 / 30);
      if (Math.abs(player.currentTime - time) > 1 / 60) player.currentTime = time;
    }

    function rotate(degrees: number) {
      player.pause();
      const current = Number.isFinite(player.duration) ? player.currentTime / player.duration * 360 : 0;
      targetAngle = ((targetAngle ?? current) + degrees) % 360;
      if (targetAngle < 0) targetAngle += 360;
      if (player.readyState === 0 && !requestedMetadata) {
        requestedMetadata = true;
        player.preload = "metadata";
        player.load();
        return;
      }
      seek();
    }

    function resume() {
      window.clearTimeout(resumeTimer);
      resumeTimer = window.setTimeout(() => {
        resumeTimer = 0;
        if (Number.isFinite(player.duration)) targetAngle = null;
        playback();
      }, 500);
    }

    function down(event: PointerEvent) {
      if (!event.isPrimary || event.button !== 0) return;
      window.clearTimeout(resumeTimer);
      resumeTimer = 0;
      pointer = event.pointerId;
      lastX = event.clientX;
      player.setPointerCapture(pointer);
      player.pause();
    }

    function move(event: PointerEvent) {
      if (event.pointerId !== pointer) return;
      rotate((lastX - event.clientX) / player.clientWidth * 150);
      lastX = event.clientX;
    }

    function release(event: PointerEvent) {
      if (event.pointerId !== pointer) return;
      pointer = null;
      resume();
    }

    function wheel(event: WheelEvent) {
      if (event.ctrlKey) return;
      event.preventDefault();
      const delta = Math.abs(event.deltaX) > Math.abs(event.deltaY) ? event.deltaX : event.deltaY;
      const unit = event.deltaMode === 1 ? 16 : event.deltaMode === 2 ? player.clientWidth : 1;
      rotate(delta * unit * 0.3);
      resume();
    }

    function key(event: KeyboardEvent) {
      if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
      event.preventDefault();
      rotate(event.key === "ArrowRight" ? 12 : -12);
      resume();
    }

    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      playback();
    });
    observer.observe(player);
    const events = new AbortController();
    const options = { signal: events.signal };
    player.addEventListener("pointerdown", down, options);
    player.addEventListener("pointermove", move, options);
    player.addEventListener("lostpointercapture", release, options);
    player.addEventListener("wheel", wheel, { ...options, passive: false });
    player.addEventListener("keydown", key, options);
    player.addEventListener("loadedmetadata", seek, options);
    player.addEventListener("seeked", seek, options);
    player.addEventListener("seeked", syncMarker, options);
    if (typeof player.requestVideoFrameCallback !== "function") {
      player.addEventListener("timeupdate", syncMarker, options);
    }
    motion.addEventListener("change", playback, options);
    syncMarker();
    trackMarker();
    return () => {
      events.abort();
      observer.disconnect();
      if (markerFrame) player.cancelVideoFrameCallback(markerFrame);
      window.clearTimeout(resumeTimer);
      player.pause();
    };
  }, []);

  return (
    <div className="global-reach-globe">
      <video ref={videoRef} muted playsInline loop preload="none" tabIndex={0}
        aria-label="Globe marking Haberry Studio in Kasaragod, Kerala, India. Rotate by dragging, scrolling, or using the left and right arrow keys."
        src="/global-earth.mp4" poster="/global-earth.webp" width={768} height={768} />
      <span ref={locationRef} className="global-reach-location" aria-hidden="true">
        <span>Haberry Studio</span>
      </span>
    </div>
  );
}
