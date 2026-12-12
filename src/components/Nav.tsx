"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import styles from "./Nav.module.css";
import { SITE } from "@/lib/config";
import { burstConfetti } from "@/lib/confetti";

const links = [
  { href: "/#about", label: "About" },
  { href: "/#projects", label: "Work" },
  { href: "/#chapters", label: "Chapters" },
  { href: "/#experience", label: "Experience" },
  { href: "/projects", label: "Projects" },
  { href: "/#contact", label: "Contact" },
];

function ThemeToggle() {
  const [dark, setDark] = useState<boolean | null>(null);
  useEffect(() => {
    const sync = () => setDark(document.documentElement.dataset.theme === "dark");
    sync();
    const mo = new MutationObserver(sync);
    mo.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
    return () => mo.disconnect();
  }, []);
  const toggle = () => {
    const next = dark ? "light" : "dark";
    document.documentElement.dataset.theme = next;
    try {
      localStorage.setItem("theme", next);
    } catch {}
  };
  return (
    <button
      type="button"
      className={styles.theme}
      onClick={toggle}
      aria-pressed={dark ?? false}
      aria-label="Dark mode"
    >
      <span className={styles.themeTrack} aria-hidden="true">
        <span className={styles.themeKnob} />
      </span>
    </button>
  );
}

export default function Nav() {
  const [menuOpen, setMenuOpen] = useState(false);
  const pathname = usePathname();
  const buttonRef = useRef<HTMLButtonElement>(null);
  const menuRef = useRef<HTMLDivElement>(null);

  // The full-screen menu: Esc closes it, Tab stays inside it (and on the close button), the page
  // behind doesn't scroll, and focus goes back to the menu button when it closes.
  useEffect(() => {
    if (!menuOpen) return;
    const button = buttonRef.current;
    const focusables = () => [
      ...(button ? [button] : []),
      ...Array.from(menuRef.current?.querySelectorAll<HTMLElement>("a[href]") ?? []),
    ];
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setMenuOpen(false);
        return;
      }
      if (e.key !== "Tab") return;
      const items = focusables();
      if (items.length === 0) return;
      const first = items[0];
      const last = items[items.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };
    const root = document.documentElement;
    const prevOverflow = root.style.overflow;
    root.style.overflow = "hidden";
    document.addEventListener("keydown", onKey);
    menuRef.current?.querySelector<HTMLElement>("a[href]")?.focus();
    return () => {
      root.style.overflow = prevOverflow;
      document.removeEventListener("keydown", onKey);
      button?.focus();
    };
  }, [menuOpen]);

  const isCurrent = (href: string) => href === "/projects" && pathname.startsWith("/projects");

  return (
    <>
      <header className={styles.nav}>
        <Link href="/#top" className={styles.brand} aria-label="Ichsan, home">
          <span aria-hidden="true">i.</span>
        </Link>
        <div className={styles.right}>
          <ThemeToggle />
          <a
            href={SITE.resumeUrl}
            download={SITE.resumeDownloadName}
            className={styles.resume}
            onClick={(e) => burstConfetti(e.clientX, e.clientY)}
          >
            Resume ↓
          </a>
          <button
            ref={buttonRef}
            type="button"
            className={`${styles.menuButton} ${menuOpen ? styles.menuButtonOpen : ""}`}
            aria-expanded={menuOpen}
            aria-controls="site-menu"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            onClick={() => setMenuOpen((o) => !o)}
          >
            <span />
            <span />
          </button>
        </div>
      </header>
      {menuOpen && (
        <div
          id="site-menu"
          ref={menuRef}
          className={styles.menu}
          role="dialog"
          aria-modal="true"
          aria-label="Menu"
        >
          <nav className={styles.menuLinks}>
            {links.map((link, i) => (
              <Link
                key={link.href}
                href={link.href}
                className={`${styles.menuLink} ${isCurrent(link.href) ? styles.menuLinkActive : ""}`}
                style={{ "--i": i } as React.CSSProperties}
                aria-current={isCurrent(link.href) ? "page" : undefined}
                onClick={() => setMenuOpen(false)}
              >
                {link.label}
              </Link>
            ))}
          </nav>
          <div className={styles.menuFoot}>
            <a href={`mailto:${SITE.email}`}>{SITE.email}</a>
            <a href={SITE.linkedinUrl} target="_blank" rel="noreferrer">
              {SITE.linkedinHandle}
            </a>
            <span>{SITE.location}</span>
          </div>
        </div>
      )}
    </>
  );
}
