"use client";

import { useRef, useState } from "react";
import { Play } from "lucide-react";
import { courseImageProps } from "../media";

const cover = courseImageProps("quran-recitation");

export default function LessonPreview({ title, webm }: { title: string; webm: string }) {
  const [poster, setPoster] = useState<string | null>(null);
  const [failed, setFailed] = useState(false);
  const image = useRef<HTMLImageElement>(null);

  function showRetry() {
    setFailed(true);
    setPoster(null);
  }

  if (poster) {
    return (
      <video controls autoPlay playsInline poster={poster} aria-label={title}
        onError={event => {
          if (event.target === event.currentTarget) showRetry();
        }}>
        <source src={webm.replace(/\.webm$/, ".mp4")} type="video/mp4" />
        <source src={webm} type="video/webm" onError={showRetry} />
      </video>
    );
  }

  return (
    <button type="button" className="academy-preview" aria-label={`${failed ? "Retry" : "Play"} ${title}`}
      onClick={() => setPoster(image.current?.currentSrc || cover.src)}>
      <img ref={image} {...cover} sizes="(max-width: 1023px) min(90vw, 640px), min(38vw, 840px)"
        className="theater-poster" alt="" fetchPriority="high" />
      <span className="theater-scrim" aria-hidden="true" />
      <span className="theater-play-core" aria-hidden="true">
        <Play size={26} fill="currentColor" />
      </span>
      <span className="theater-play-label">{failed ? "Try again" : "Watch lesson"}</span>
    </button>
  );
}
