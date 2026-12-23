"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import { journey, plain, widths } from "@/content/gallery";

const gallery = journey.flatMap(({ year, photos }) => photos.map((photo) => ({ ...photo, year })));
const first = journey[0].photos.slice(0, 4);

/** Arrow and close icons from Lucide (lucide.dev, ISC licence). */
const icons = {
  left: "M19 12H5m7 7-7-7 7-7",
  right: "M5 12h14m-7-7 7 7-7 7",
  close: "M18 6 6 18M6 6l12 12",
};

function Icon({ name }: { name: keyof typeof icons }) {
  return (
    <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <path d={icons[name]} />
    </svg>
  );
}

/** One chapter a year. Pressing a photo opens it large. */
export function GalleryGrid() {
  const viewer = useRef<HTMLDialogElement>(null);
  const [index, setIndex] = useState<number | null>(null);
  const current = index === null ? null : gallery[index];

  const step = (by: number) =>
    setIndex((i) => (i === null ? i : (i + by + gallery.length) % gallery.length));

  return (
    <>
      {journey.map(({ year, line, photos }) => (
        <section className="year" key={year}>
          <header>
            <h2>{year}</h2>
            <p>{line}</p>
          </header>
          <div className="wall">
            {photos.map((photo) => (
              <figure
                key={photo.src}
                style={{ "--ratio": photo.width / photo.height } as React.CSSProperties}
              >
                <button
                  type="button"
                  aria-label={`Open photo: ${photo.caption}`}
                  onClick={() => {
                    setIndex(gallery.findIndex((p) => p.src === photo.src));
                    viewer.current?.showModal();
                  }}
                >
                  <Image
                    src={photo.src}
                    alt={`${plain(photo.caption)} ${year}.`}
                    width={photo.width}
                    height={photo.height}
                    sizes={widths(photo, 200, 260, 380)}
                    loading={first.includes(photo) ? "eager" : "lazy"}
                  />
                </button>
                <figcaption>{photo.caption}</figcaption>
              </figure>
            ))}
          </div>
        </section>
      ))}

      <dialog
        ref={viewer}
        className="viewer"
        aria-label="Photo"
        onClose={() => setIndex(null)}
        onKeyDown={(e) => {
          if (e.key === "ArrowRight") step(1);
          if (e.key === "ArrowLeft") step(-1);
        }}
      >
        {current ? (
          <>
            <Image
              key={current.src}
              src={current.src}
              alt={current.caption}
              width={current.width}
              height={current.height}
              sizes={`min(100vw, ${Math.round((74 * current.width) / current.height)}vh)`}
            />
            <p>
              <span>{current.year}</span> {current.caption}
            </p>
            <button type="button" className="prev" aria-label="Previous photo" onClick={() => step(-1)}>
              <Icon name="left" />
            </button>
            <button type="button" className="next" aria-label="Next photo" onClick={() => step(1)}>
              <Icon name="right" />
            </button>
            <button type="button" className="close" aria-label="Close" onClick={() => viewer.current?.close()}>
              <Icon name="close" />
            </button>
          </>
        ) : null}
      </dialog>
    </>
  );
}
