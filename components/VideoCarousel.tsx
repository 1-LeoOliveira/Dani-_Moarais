"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image, { type StaticImageData } from "next/image";

export type VideoItem = {
  id: string;
  title: string;
  thumb?: StaticImageData;
};

const AUTOPLAY_MS = 6000;

function thumbSrc(video: VideoItem) {
  return video.thumb ?? `https://i.ytimg.com/vi/${video.id}/maxresdefault.jpg`;
}

export default function VideoCarousel({ videos }: { videos: VideoItem[] }) {
  const [index, setIndex] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [paused, setPaused] = useState(false);
  const railRef = useRef<HTMLDivElement>(null);

  const active = videos[index];
  const total = videos.length;

  const go = useCallback(
    (dir: number) => {
      setIndex((current) => (current + dir + total) % total);
    },
    [total],
  );

  const select = useCallback((next: number) => {
    setIndex(next);
  }, []);

  // avança sozinho enquanto ninguém está assistindo / interagindo
  useEffect(() => {
    if (playing || paused || total < 2) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const timer = window.setInterval(() => {
      setIndex((current) => (current + 1) % total);
    }, AUTOPLAY_MS);

    return () => window.clearInterval(timer);
  }, [playing, paused, total]);

  // mantém a miniatura ativa visível no trilho (sem rolar a página)
  useEffect(() => {
    const rail = railRef.current;
    const item = rail?.children[index] as HTMLElement | undefined;
    if (!rail || !item) return;

    const target = item.offsetLeft - (rail.clientWidth - item.clientWidth) / 2;
    rail.scrollTo({ left: Math.max(0, target), behavior: "smooth" });
  }, [index]);

  return (
    <div
      className="video-carousel"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocusCapture={() => setPaused(true)}
      onBlurCapture={() => setPaused(false)}
    >
      <div className="video-stage">
        {total > 1 && (
          <button
            type="button"
            className="video-nav prev"
            aria-label="Vídeo anterior"
            onClick={() => go(-1)}
          >
            ‹
          </button>
        )}

        {playing ? (
          <div className="video-frame">
            <iframe
              key={active.id}
              src={`https://www.youtube-nocookie.com/embed/${active.id}?autoplay=1`}
              title={active.title}
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            />
          </div>
        ) : (
          <button
            type="button"
            className="video-frame"
            onClick={() => setPlaying(true)}
            aria-label={`Assistir: ${active.title}`}
          >
            <Image
              key={active.id}
              src={thumbSrc(active)}
              alt={active.title}
              fill
              sizes="(max-width: 900px) 90vw, 860px"
              style={{ objectFit: "cover" }}
              priority={index === 0}
            />
            <span className="play-btn" aria-hidden="true">
              ▶
            </span>
          </button>
        )}

        {total > 1 && (
          <button
            type="button"
            className="video-nav next"
            aria-label="Próximo vídeo"
            onClick={() => go(1)}
          >
            ›
          </button>
        )}
      </div>

      <p className="video-title" aria-live="polite">
        {active.title}
      </p>

      {total > 1 && (
        <div className="video-thumbs" ref={railRef}>
          {videos.map((video, i) => (
            <button
              type="button"
              key={video.id}
              className={`video-thumb${i === index ? " is-active" : ""}`}
              aria-label={video.title}
              aria-current={i === index}
              onClick={() => select(i)}
            >
              <Image
                src={thumbSrc(video)}
                alt=""
                fill
                sizes="200px"
                style={{ objectFit: "cover" }}
              />
              <span className="video-thumb-title">{video.title}</span>
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
