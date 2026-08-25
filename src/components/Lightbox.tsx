"use client";

import { ChevronLeft, ChevronRight, X } from "lucide-react";
import Image from "next/image";
import { useEffect, useRef } from "react";
import { createPortal } from "react-dom";

export type LightboxItem = {
  src: string;
  alt: string;
  title: string;
  subtitle?: string;
  width: number;
  height: number;
};

type LightboxProps = {
  items: LightboxItem[];
  activeIndex: number;
  onClose: () => void;
  onNavigate: (index: number) => void;
};

export function Lightbox({ items, activeIndex, onClose, onNavigate }: LightboxProps) {
  const closeRef = useRef<HTMLButtonElement>(null);
  const item = items[activeIndex];

  useEffect(() => {
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
      if (event.key === "ArrowLeft") onNavigate((activeIndex - 1 + items.length) % items.length);
      if (event.key === "ArrowRight") onNavigate((activeIndex + 1) % items.length);
      if (event.key === "Tab") {
        const dialog = document.querySelector<HTMLElement>("#media-lightbox");
        const controls = dialog?.querySelectorAll<HTMLElement>("button");
        if (!controls?.length) return;
        const first = controls[0];
        const last = controls[controls.length - 1];
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }
    };
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [activeIndex, items.length, onClose, onNavigate]);

  return createPortal(
    <div className="lightbox-backdrop" role="presentation" onMouseDown={(event) => {
      if (event.target === event.currentTarget) onClose();
    }}>
      <div id="media-lightbox" className="lightbox" role="dialog" aria-modal="true" aria-label={item.title}>
        <div className="lightbox__top">
          <div>
            <strong>{item.title}</strong>
            {item.subtitle ? <span>{item.subtitle}</span> : null}
          </div>
          <button ref={closeRef} type="button" aria-label="Close image viewer" onClick={onClose}><X aria-hidden="true" /></button>
        </div>
        <div className="lightbox__media">
          <Image src={item.src} alt={item.alt} fill sizes="90vw" priority style={{ objectFit: "contain", objectPosition: "center" }} />
        </div>
        {items.length > 1 ? (
          <div className="lightbox__controls">
            <button type="button" aria-label="Previous image" onClick={() => onNavigate((activeIndex - 1 + items.length) % items.length)}><ChevronLeft aria-hidden="true" /></button>
            <span>{activeIndex + 1} / {items.length}</span>
            <button type="button" aria-label="Next image" onClick={() => onNavigate((activeIndex + 1) % items.length)}><ChevronRight aria-hidden="true" /></button>
          </div>
        ) : null}
      </div>
    </div>,
    document.body,
  );
}
