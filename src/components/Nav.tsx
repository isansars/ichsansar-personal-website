"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import styles from "./Nav.module.css";
import { SITE } from "@/lib/config";
import { burstConfetti } from "@/lib/confetti";

const BRAND = "ichsan.".split("");

const links = [
  { href: "/#about", label: "About" },
  { href: "/#chapters", label: "Chapters" },
  { href: "/#work", label: "Work" },
  { href: "/#aksene", label: "Aksene" },
  { href: "/#education", label: "Education" },
  { href: "/projects", label: "Projects" },
  { href: "/#contact", label: "Contact" },
];

export default function Nav() {
  const [activeHash, setActiveHash] = useState("");
  const [menuOpen, setMenuOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMenuOpen(false);
    };
    const onResize = () => {
      if (window.innerWidth > 700) setMenuOpen(false);
    };
    document.addEventListener("keydown", onKey);
    window.addEventListener("resize", onResize);
    return () => {
      document.removeEventListener("keydown", onKey);
      window.removeEventListener("resize", onResize);
    };
  }, [menuOpen]);

  useEffect(() => {
    if (pathname !== "/") return;
    const sections = links
      .map((l) => l.href.split("#")[1])
      .filter(Boolean)
      .map((id) => document.getElementById(id as string))
      .filter((el): el is HTMLElement => Boolean(el));

    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActiveHash(entry.target.id);
        }
      },
      { rootMargin: "-45% 0px -45% 0px", threshold: 0 }
    );

    sections.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [pathname]);

  const isActive = (href: string) => {
    if (href === "/projects") return pathname.startsWith("/projects");
    const hash = href.split("#")[1];
    return pathname === "/" && activeHash === hash;
  };

  return (
    <div className={styles.nav}>
      <Link href="/#top" className={styles.brand}>
        {BRAND.map((char, i) => (
          <span key={i} className={styles.letter} style={{ "--i": i } as React.CSSProperties}>
            {char}
          </span>
        ))}
      </Link>
      <div className={styles.links}>
        {links.map((link) => (
          <Link
            key={link.href}
            href={link.href}
            className={`nav-link ${styles.link} ${isActive(link.href) ? "active" : ""}`}
          >
            {link.label}
          </Link>
        ))}
        <a
          href={SITE.resumeUrl}
          download={SITE.resumeDownloadName}
          className="btn btn-solid-accent"
          onClick={(e) => burstConfetti(e.clientX, e.clientY)}
        >
          <span className={styles.resumeLong}>Download resume</span>
          <span className={styles.resumeShort}>Resume</span>
        </a>
        <button
          type="button"
          className={`${styles.menuButton} ${menuOpen ? styles.menuButtonOpen : ""}`}
          aria-expanded={menuOpen}
          aria-controls="mobile-menu"
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          onClick={() => setMenuOpen((o) => !o)}
        >
          <span />
          <span />
          <span />
        </button>
      </div>
      {menuOpen && (
        <div id="mobile-menu" className={styles.mobileMenu}>
          {links.map((link, i) => (
            <Link
              key={link.href}
              href={link.href}
              className={`${styles.mobileLink} ${isActive(link.href) ? styles.mobileLinkActive : ""}`}
              style={{ "--i": i } as React.CSSProperties}
              onClick={() => setMenuOpen(false)}
            >
              {link.label}
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
