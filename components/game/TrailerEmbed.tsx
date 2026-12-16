"use client";

import Image from "next/image";
import { useState } from "react";
import { FOURTH_SHADOW } from "@/lib/site";

const { youtubeId, title } = FOURTH_SHADOW.trailer;

/**
 * The official trailer. A facade over a self-hosted thumbnail until someone
 * presses play, so YouTube's player, scripts and cookies only load on intent.
 */
export default function TrailerEmbed() {
  const [playing, setPlaying] = useState(false);

  return (
    <figure>
      <div className="relative aspect-video w-full overflow-hidden border border-chalk/10 bg-black">
        {playing ? (
          <iframe
            src={`https://www.youtube-nocookie.com/embed/${youtubeId}?autoplay=1&rel=0`}
            title={title}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            referrerPolicy="strict-origin-when-cross-origin"
            allowFullScreen
            className="absolute inset-0 h-full w-full"
          />
        ) : (
          <button
            type="button"
            onClick={() => setPlaying(true)}
            aria-label={`Play ${title}`}
            className="group absolute inset-0 grid place-items-center"
          >
            <Image
              src="/game/trailer.webp"
              alt=""
              fill
              unoptimized
              sizes="(max-width: 1200px) 100vw, 1200px"
              className="object-cover opacity-80 transition-opacity duration-700 group-hover:opacity-100"
            />
            <span className="absolute inset-0 bg-linear-to-t from-black/70 via-transparent to-black/30" />
            <span className="relative grid h-20 w-20 place-items-center rounded-full border border-chalk/40 bg-black/40 transition-all duration-500 group-hover:border-blood-lit group-hover:bg-blood/40">
              <svg viewBox="0 0 24 24" aria-hidden className="h-6 w-6 translate-x-[2px] fill-chalk/90">
                <path d="M8 5.14v13.72L19 12 8 5.14Z" />
              </svg>
            </span>
          </button>
        )}
      </div>
      <figcaption className="mt-4 flex items-center justify-between gap-4 text-[0.62rem] uppercase tracking-[0.22em] text-chalk/30">
        <span>Official trailer</span>
        <a
          href={`https://www.youtube.com/watch?v=${youtubeId}`}
          target="_blank"
          rel="noopener noreferrer"
          className="transition-colors duration-300 hover:text-blood-lit"
        >
          Watch on YouTube ↗
        </a>
      </figcaption>
    </figure>
  );
}
