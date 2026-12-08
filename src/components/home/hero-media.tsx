"use client";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { heroMediaStrategy } from "@/config/media.mts";
import { backgroundMotionEvent, getSessionMotionOverride, type BackgroundMotionDetail } from "./background-motion";

interface HeroMediaProps { desktopVideo?: string; mobileVideo?: string; desktopPoster?: string; mobilePoster?: string }

export function HeroMedia({ desktopVideo, mobileVideo, desktopPoster, mobilePoster }: HeroMediaProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const posterRef = useRef<HTMLImageElement>(null);
  const [isFrameVisible, setIsFrameVisible] = useState(false);
  const poster = desktopPoster ?? mobilePoster;

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    const mobileQuery = window.matchMedia(heroMediaStrategy.mobileQuery);
    const motionQuery = window.matchMedia(heroMediaStrategy.reducedMotionQuery);
    const connection = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection;
    let enabled = getSessionMotionOverride() ?? (!motionQuery.matches && !connection?.saveData);
    let generation = 0;
    let frameCallback = 0;
    let pendingPlay = false;
    let selectedSource: string | undefined;
    const sourceForViewport = () => mobileQuery.matches ? mobileVideo ?? desktopVideo : desktopVideo ?? mobileVideo;
    const cancelFrame = () => { if (frameCallback && "cancelVideoFrameCallback" in video) video.cancelVideoFrameCallback(frameCallback); frameCallback = 0; };
    const showFirstFrame = (currentGeneration: number) => {
      if (currentGeneration !== generation || !enabled || video.paused || video.readyState < HTMLMediaElement.HAVE_CURRENT_DATA) return;
      if ("requestVideoFrameCallback" in video) {
        cancelFrame();
        frameCallback = video.requestVideoFrameCallback(() => { if (currentGeneration === generation && enabled && !video.paused) setIsFrameVisible(true); });
      } else setIsFrameVisible(true);
    };
    const playWhenReady = () => {
      if (!enabled || !selectedSource || video.readyState < HTMLMediaElement.HAVE_CURRENT_DATA || pendingPlay || !video.paused) return;
      const currentGeneration = generation;
      pendingPlay = true;
      void video.play().then(() => { pendingPlay = false; showFirstFrame(currentGeneration); }).catch(() => { pendingPlay = false; if (currentGeneration === generation) setIsFrameVisible(false); });
    };
    const selectSource = () => {
      const nextSource = sourceForViewport();
      if (!enabled || !nextSource) { video.pause(); setIsFrameVisible(false); return; }
      if (nextSource === selectedSource) { playWhenReady(); return; }
      generation++;
      cancelFrame();
      selectedSource = nextSource;
      setIsFrameVisible(false);
      video.pause();
      video.src = nextSource;
      video.load();
    };
    const onWaiting = () => { cancelFrame(); setIsFrameVisible(false); };
    const onPlaying = () => showFirstFrame(generation);
    const onError = () => { cancelFrame(); setIsFrameVisible(false); };
    const onMotion = (event: Event) => {
      enabled = (event as CustomEvent<BackgroundMotionDetail>).detail.enabled;
      if (!enabled) { video.pause(); cancelFrame(); setIsFrameVisible(false); }
      else selectSource();
    };
    const onSystemMotion = () => { enabled = !motionQuery.matches && !connection?.saveData; if (enabled) selectSource(); else { video.pause(); cancelFrame(); setIsFrameVisible(false); } };
    video.addEventListener("canplay", playWhenReady);
    video.addEventListener("playing", onPlaying);
    video.addEventListener("waiting", onWaiting);
    video.addEventListener("stalled", onWaiting);
    video.addEventListener("error", onError);
    const onViewportChange = () => {
      setIsFrameVisible(false);
      video.pause();
      // picture changes currentSrc at the breakpoint; keep its new poster
      // visible until it is decoded before selecting the new video.
      const nextPoster = posterRef.current;
      void nextPoster?.decode().catch(() => undefined).then(() => { if (mounted) selectSource(); });
    };
    mobileQuery.addEventListener("change", onViewportChange);
    motionQuery.addEventListener("change", onSystemMotion);
    window.addEventListener(backgroundMotionEvent, onMotion);
    // The responsive poster is part of initial HTML. Decode it before any
    // video request, including when the poster is already cached.
    const image = posterRef.current;
    const posterReady = image ? (image.complete ? Promise.resolve() : image.decode().catch(() => undefined)) : Promise.resolve();
    let mounted = true;
    void posterReady.then(() => { if (mounted) selectSource(); });
    return () => {
      mounted = false; generation++; cancelFrame();
      video.removeEventListener("canplay", playWhenReady); video.removeEventListener("playing", onPlaying);
      video.removeEventListener("waiting", onWaiting); video.removeEventListener("stalled", onWaiting); video.removeEventListener("error", onError);
      mobileQuery.removeEventListener("change", onViewportChange); motionQuery.removeEventListener("change", onSystemMotion);
      window.removeEventListener(backgroundMotionEvent, onMotion);
      video.pause(); video.removeAttribute("src"); video.load();
    };
  }, [desktopVideo, mobileVideo, desktopPoster, mobilePoster]);

  return <div className="hero-media" aria-hidden="true">
    {poster && <picture>{mobilePoster && <source media={heroMediaStrategy.mobileQuery} srcSet={mobilePoster} />}
      <Image ref={posterRef} src={poster} alt="" fill sizes="100vw" unoptimized loading="eager" fetchPriority="high" className="hero-poster" />
    </picture>}
    {(desktopVideo || mobileVideo) && <video ref={videoRef} muted playsInline loop preload="none" className={`hero-video ${isFrameVisible ? "hero-video--visible" : ""}`} />}
    <div className="hero-scrim" />
  </div>;
}
