"use client";

import { Maximize2 } from "lucide-react";
import Image from "next/image";
import { useCallback, useState } from "react";
import { Lightbox, type LightboxItem } from "@/components/Lightbox";
import type { Certification } from "@/content/certifications";

export function CertificateGallery({ items }: { items: Certification[] }) {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const close = useCallback(() => setActiveIndex(null), []);
  const navigate = useCallback((index: number) => setActiveIndex(index), []);
  const lightboxItems: LightboxItem[] = items.map((item) => ({
    src: item.image,
    alt: `${item.title} certificate issued by ${item.issuer}`,
    title: item.title,
    subtitle: item.issuer,
    width: item.width,
    height: item.height,
  }));

  return (
    <>
      <div className="certificate-grid">
        {items.map((item, index) => (
          <article className="certificate-card" key={item.image}>
            <button type="button" aria-label={`Open ${item.title} certificate`} onClick={() => setActiveIndex(index)}>
              <span className="certificate-card__image">
                <Image src={item.image} alt="" width={item.width} height={item.height} sizes="(max-width: 700px) 90vw, (max-width: 1100px) 42vw, 28vw" />
                <span className="certificate-card__expand"><Maximize2 aria-hidden="true" /></span>
              </span>
              <span className="certificate-card__copy">
                <strong>{item.title}</strong>
                <small>{item.issuer}</small>
              </span>
            </button>
          </article>
        ))}
      </div>
      {activeIndex !== null ? <Lightbox items={lightboxItems} activeIndex={activeIndex} onClose={close} onNavigate={navigate} /> : null}
    </>
  );
}
