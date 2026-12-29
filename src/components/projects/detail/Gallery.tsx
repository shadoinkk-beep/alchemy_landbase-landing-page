"use client";

import Image from "next/image";
import { useState } from "react";
import styles from "./detail.module.css";

export default function Gallery({ photos, name }: { photos: string[]; name: string }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [showAll, setShowAll] = useState(false);
  const visible = showAll ? photos : photos.slice(0, 6);

  return (
    <section id="gallery" className="bg-light py-6">
      <div className={`${styles.content} grid gap-8`}>
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className={`${styles.line} mb-3 text-sm tracking-widest text-dark`}>GALLERY</p>
            <h2 className="text-4xl font-semibold">Project Gallery</h2>
          </div>
          {photos.length > 6 && (
            <button
              type="button"
              onClick={() => {
                if (showAll && activeIndex >= 6) setActiveIndex(0);
                setShowAll(!showAll);
              }}
              aria-expanded={showAll}
              aria-controls="gallery-thumbnails"
              className={`${styles.action} chat-clearance`}
            >
              {showAll ? "View Less" : "View All"}
            </button>
          )}
        </div>
        <div className="grid gap-4 lg:grid-cols-[1.25fr_0.75fr]">
          <div className="relative min-h-[320px] overflow-hidden rounded-lg bg-cream-deep sm:min-h-[520px]">
            <Image
              src={photos[activeIndex]}
              alt={`${name} gallery image ${activeIndex + 1}`}
              fill
              sizes="(min-width: 1024px) 65vw, 100vw"
              className="object-cover"
            />
            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-brown-deep/65 to-transparent p-5 text-light">
              <p aria-live="polite" className="text-sm font-medium">
                {String(activeIndex + 1).padStart(2, "0")} / {String(photos.length).padStart(2, "0")}
              </p>
            </div>
          </div>
          <div id="gallery-thumbnails" className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-2">
            {visible.map((photo, index) => (
              <button
                key={photo}
                type="button"
                onClick={() => setActiveIndex(index)}
                className={`relative aspect-[4/3] cursor-pointer overflow-hidden rounded-md border transition ${
                  activeIndex === index
                    ? "border-brown-deep ring-2 ring-brown-soft"
                    : "border-cream-deep hover:border-brown-soft"
                }`}
                aria-label={`Show gallery image ${index + 1}`}
                aria-pressed={activeIndex === index}
              >
                <Image
                  src={photo}
                  alt=""
                  fill
                  sizes="(min-width: 1024px) 20vw, 50vw"
                  className="object-cover transition duration-500 hover:scale-105"
                />
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
