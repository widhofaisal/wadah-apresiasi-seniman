"use client";

import { Play } from "lucide-react";
import { useState } from "react";
import { extractYoutubeId } from "@/lib/youtube";

export function GalleryVideoEmbed({ videoUrl, title }: { videoUrl: string; title: string }) {
  const [loaded, setLoaded] = useState(false);
  const videoId = extractYoutubeId(videoUrl);

  if (!videoId) return null;

  if (loaded) {
    return (
      <iframe
        className="size-full"
        src={`https://www.youtube-nocookie.com/embed/${videoId}?autoplay=1`}
        title={title}
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
        allowFullScreen
      />
    );
  }

  return (
    <button
      type="button"
      onClick={() => setLoaded(true)}
      className="group relative block size-full cursor-pointer overflow-hidden bg-black"
      aria-label={`Putar video: ${title}`}
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={`https://img.youtube.com/vi/${videoId}/hqdefault.jpg`}
        alt={title}
        className="size-full object-cover opacity-90 transition-opacity group-hover:opacity-70"
        loading="lazy"
      />
      <span className="absolute inset-0 flex items-center justify-center">
        <span className="flex size-14 items-center justify-center rounded-full bg-white/90 text-primary shadow-lg transition-transform group-hover:scale-110">
          <Play className="size-6 fill-current" />
        </span>
      </span>
    </button>
  );
}
