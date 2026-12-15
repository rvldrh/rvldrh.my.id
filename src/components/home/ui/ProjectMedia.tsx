"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import type { IProjectMedia } from "@/types";

/**
 * Card preview. Images use next/image; videos stay paused until the card
 * scrolls into view, so a long project grid doesn't decode every clip at once.
 * A missing file falls back to a quiet placeholder instead of a broken icon.
 */
const ProjectMedia = ({
  media,
  title,
  icon,
  priority = false,
}: {
  media?: IProjectMedia;
  title: string;
  icon: string;
  priority?: boolean;
}) => {
  const [failed, setFailed] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (reduceMotion) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          video.play().catch(() => undefined);
        } else {
          video.pause();
        }
      },
      { threshold: 0.35 }
    );
    observer.observe(video);
    return () => observer.disconnect();
  }, []);

  if (!media || failed) {
    return (
      <div className="relative flex h-full w-full items-center justify-center bg-[var(--textColor10)]">
        <div
          aria-hidden
          className="absolute inset-0 opacity-[0.35] [background-image:linear-gradient(var(--textColor10)_1px,transparent_1px),linear-gradient(90deg,var(--textColor10)_1px,transparent_1px)] [background-size:24px_24px]"
        />
        <div className="relative flex h-14 w-14 items-center justify-center rounded-2xl border border-[var(--textColor20)] bg-[var(--dialogColor)] p-3">
          <Image
            src={icon}
            alt=""
            width={56}
            height={56}
            className="h-full w-full object-contain"
          />
        </div>
        <span className="sr-only">{title}</span>
      </div>
    );
  }

  if (media.type === "video") {
    return (
      <video
        ref={videoRef}
        src={media.src}
        muted
        loop
        playsInline
        preload="metadata"
        aria-label={media.alt}
        onError={() => setFailed(true)}
        className="h-full w-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.03]"
      />
    );
  }

  return (
    <Image
      src={media.src}
      alt={media.alt}
      fill
      priority={priority}
      sizes="(min-width: 1024px) 66vw, (min-width: 768px) 50vw, 100vw"
      onError={() => setFailed(true)}
      className="object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.03]"
    />
  );
};

export default ProjectMedia;
