"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { heroMediaStrategy } from "@/config/media.mts";

interface HeroMediaProps {
  desktopVideo?: string;
  mobileVideo?: string;
  desktopPoster?: string;
  mobilePoster?: string;
}

export function HeroMedia({ desktopVideo, mobileVideo, desktopPoster, mobilePoster }: HeroMediaProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [hasPlayed, setHasPlayed] = useState(false);
  const [hasPlaybackError, setHasPlaybackError] = useState(false);
  const poster = desktopPoster ?? mobilePoster;

  const selectVideo = () => window.matchMedia(heroMediaStrategy.mobileQuery).matches
    ? mobileVideo ?? desktopVideo : desktopVideo ?? mobileVideo;

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    const motionPreference = window.matchMedia(heroMediaStrategy.reducedMotionQuery);
    // Attach only one source, after checking motion preferences. Retain it on
    // resize to avoid downloading both files and resetting a visitor's pause.
    const source = window.matchMedia(heroMediaStrategy.mobileQuery).matches
      ? mobileVideo ?? desktopVideo : desktopVideo ?? mobileVideo;
    if (!motionPreference.matches && source) {
      video.src = source;
      video.muted = true;
      void video.play().catch(() => { /* The poster and Play control remain available. */ });
    }
    const stopForReducedMotion = () => {
      if (motionPreference.matches) { video.pause(); setHasPlayed(false); }
    };
    motionPreference.addEventListener("change", stopForReducedMotion);
    return () => {
      motionPreference.removeEventListener("change", stopForReducedMotion);
      video.pause();
      video.removeAttribute("src");
      video.load();
    };
  }, [desktopVideo, mobileVideo]);

  async function togglePlayback() {
    const video = videoRef.current;
    if (!video) return;
    if (!video.paused) { video.pause(); return; }
    const source = selectVideo();
    if (!source) return;
    if (!video.getAttribute("src")) video.src = source;
    try { await video.play(); } catch { setIsPlaying(false); }
  }

  return (
    <>
      <div className="hero-media" aria-hidden="true">
        {poster && <picture>
          {mobilePoster && <source media={heroMediaStrategy.mobileQuery} srcSet={mobilePoster} />}
          <Image src={poster} alt="" fill sizes="100vw" unoptimized loading="eager" fetchPriority="high" className="hero-poster" />
        </picture>}
        {(desktopVideo || mobileVideo) && <video ref={videoRef} muted playsInline loop preload="none"
          className={`hero-video ${hasPlayed && !hasPlaybackError ? "hero-video--visible" : ""}`}
          onPlaying={() => { setIsPlaying(true); setHasPlayed(true); }}
          onPause={() => setIsPlaying(false)}
          onError={() => { setHasPlaybackError(true); setIsPlaying(false); }}
        />}
        <div className="hero-scrim" />
      </div>
      {(desktopVideo || mobileVideo) && !hasPlaybackError && <button type="button" className="hero-playback"
        aria-label={isPlaying ? "Pause background video" : "Play background video"}
        title={isPlaying ? "Pause background video" : "Play background video"}
        onClick={togglePlayback}><svg aria-hidden="true" viewBox="0 0 24 24" width="20" height="20" fill="currentColor">{isPlaying ? <path d="M6 4h4v16H6zm8 0h4v16h-4z" /> : <path d="m7 4 13 8-13 8z" />}</svg></button>}
    </>
  );
}
