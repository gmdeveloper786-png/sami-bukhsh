"use client";

import { Menu, X } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { navigation } from "@/content/navigation";

export function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [compact, setCompact] = useState(false);
  const [hidden, setHidden] = useState(false);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const menuButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    let lastScrollY = window.scrollY;
    let frame = 0;

    const updateHeader = () => {
      const currentScrollY = Math.max(window.scrollY, 0);
      const distance = currentScrollY - lastScrollY;

      setCompact(currentScrollY > 28);

      if (open || currentScrollY <= 24) {
        setHidden(false);
        lastScrollY = currentScrollY;
      } else if (Math.abs(distance) >= 6) {
        setHidden(distance > 0 && currentScrollY > 110);
        lastScrollY = currentScrollY;
      }
      frame = 0;
    };

    const onScroll = () => {
      if (!frame) frame = window.requestAnimationFrame(updateHeader);
    };

    updateHeader();
    window.addEventListener("scroll", onScroll, { passive: true });

    return () => {
      window.removeEventListener("scroll", onScroll);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const previousOverflow = document.body.style.overflow;
    const menuButton = menuButtonRef.current;
    document.body.style.overflow = "hidden";
    closeButtonRef.current?.focus();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
      if (event.key !== "Tab") return;
      const panel = document.querySelector<HTMLElement>("#mobile-navigation");
      const focusable = panel?.querySelectorAll<HTMLElement>('button, a[href]');
      if (!focusable?.length) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", handleKeyDown);
      menuButton?.focus();
    };
  }, [open]);

  const isActive = (href: string) => href === "/" ? pathname === "/" : pathname.startsWith(href);

  return (
    <>
      <header className={`site-header${compact ? " site-header--compact" : ""}${hidden ? " site-header--hidden" : ""}`}>
        <div className="container site-header__inner">
          <Link className="brand" href="/" aria-label="Sami Bukhsh home">
            <Image
              className="brand__logo brand__logo--header"
              src="/images/brand/logo.png"
              alt="Sami Bukhsh"
              width={2172}
              height={724}
              priority
            />
          </Link>
          <nav className="desktop-nav" aria-label="Primary navigation">
            {navigation.map((item) => (
              <Link key={item.href} className={isActive(item.href) ? "is-active" : undefined} href={item.href}>
                {item.label}
              </Link>
            ))}
          </nav>
          <Link className="header-cta" href="/contact">Get in touch</Link>
          <button
            ref={menuButtonRef}
            className="menu-button"
            type="button"
            aria-expanded={open}
            aria-controls="mobile-navigation"
            aria-label="Open navigation"
            onClick={() => setOpen(true)}
          >
            <Menu aria-hidden="true" />
          </button>
        </div>
      </header>
      {open ? (
        <div className="mobile-menu-backdrop" role="presentation" onMouseDown={(event) => {
          if (event.currentTarget === event.target) setOpen(false);
        }}>
          <div id="mobile-navigation" className="mobile-menu" role="dialog" aria-modal="true" aria-label="Navigation menu">
            <div className="mobile-menu__top">
              <Link href="/" aria-label="Sami Bukhsh home" onClick={() => setOpen(false)}>
                <Image
                  className="brand__logo brand__logo--mobile"
                  src="/images/brand/mobile-header.png"
                  alt="Sami Bukhsh"
                  width={2172}
                  height={724}
                />
              </Link>
              <button ref={closeButtonRef} className="menu-button" type="button" aria-label="Close navigation" onClick={() => setOpen(false)}>
                <X aria-hidden="true" />
              </button>
            </div>
            <nav aria-label="Mobile navigation">
              {navigation.map((item, index) => (
                <Link key={item.href} className={isActive(item.href) ? "is-active" : undefined} href={item.href} onClick={() => setOpen(false)}>
                  <span aria-hidden="true">0{index + 1}</span>{item.label}
                </Link>
              ))}
            </nav>
            <Link className="button button--primary" href="/contact" onClick={() => setOpen(false)}>Start a conversation</Link>
          </div>
        </div>
      ) : null}
    </>
  );
}
