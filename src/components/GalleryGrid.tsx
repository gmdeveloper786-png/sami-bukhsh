"use client";

import { Maximize2 } from "lucide-react";
import Image from "next/image";
import { useCallback, useMemo, useState } from "react";
import { Lightbox, type LightboxItem } from "@/components/Lightbox";
import { galleryCategories, type GalleryItem } from "@/content/gallery";

export function GalleryGrid({ items, preview = false }: { items: GalleryItem[]; preview?: boolean }) {
  const [category, setCategory] = useState<(typeof galleryCategories)[number]>("All");
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const close = useCallback(() => setActiveIndex(null), []);
  const navigate = useCallback((index: number) => setActiveIndex(index), []);

  const visibleItems = useMemo(() => {
    const filtered = category === "All" ? items : items.filter((item) => item.category === category);
    return preview ? filtered.slice(0, 8) : filtered;
  }, [category, items, preview]);

  const lightboxItems: LightboxItem[] = visibleItems.map((item) => ({
    src: item.src,
    alt: item.alt,
    title: item.title,
    subtitle: [item.organization, item.year].filter(Boolean).join(" • "),
    width: item.width,
    height: item.height,
  }));

  return (
    <>
      {!preview ? (
        <div className="gallery-filters" aria-label="Filter gallery">
          {galleryCategories.map((item) => (
            <button key={item} type="button" aria-pressed={category === item} onClick={() => { setCategory(item); setActiveIndex(null); }}>
              <span>{item}</span>
              <small>{item === "All" ? items.length : items.filter((entry) => entry.category === item).length}</small>
            </button>
          ))}
        </div>
      ) : null}
      {visibleItems.length ? (
        <div className={`gallery-grid${preview ? " gallery-grid--preview" : ""}`}>
          {visibleItems.map((item, index) => (
            <figure className={`gallery-item gallery-item--${index}`} key={item.src}>
              <button type="button" aria-label={`Open ${item.title}`} onClick={() => setActiveIndex(index)}>
                <Image src={item.src} alt={item.alt} width={item.width} height={item.height} sizes="(max-width: 700px) 100vw, (max-width: 1100px) 50vw, 33vw" style={{ objectPosition: item.position }} />
                <span className="gallery-item__overlay">
                  <span><small>{item.category}</small><strong>{item.title}</strong></span>
                  <Maximize2 aria-hidden="true" />
                </span>
              </button>
            </figure>
          ))}
        </div>
      ) : (
        <div className="empty-state"><h3>No images in this category</h3><p>Choose another filter to continue exploring.</p></div>
      )}
      {activeIndex !== null ? <Lightbox items={lightboxItems} activeIndex={activeIndex} onClose={close} onNavigate={navigate} /> : null}
    </>
  );
}
