"use client";

import { usePathname } from "next/navigation";
import Link from "next/link";
import styles from "./Navbar.module.css";
import FlowerBogoStrip from "./FlowerBogoStrip";
import SixRedLeafTopBanner from "./SixRedLeafTopBanner";
import { useCigaretteState } from "./CigaretteStateProvider";

const ALL_LINKS = [
  { href: "/exotic-weed", label: "Exotic Weed" },
  { href: "/premium-weed", label: "Premium Weed" },
  { href: "/aaa-weed", label: "AAA+ Weed" },
  { href: "/aa-weed", label: "AA Weed" },
  { href: "/budget-weed", label: "Budget Weed" },
  { href: "/items/edibles", label: "Edibles" },
  { href: "/items/prerolls", label: "Pre-Rolls" },
  { href: "/items/vapes", label: "Nicotine Vape" },
  { href: "/items/vape-disposables", label: "THC Vape" },
  { href: "/items/concentrates", label: "Concentrates" },
  { href: "/items/magic", label: "Magic Stuff" },
  { href: "/items/cigarettes", label: "Cigarettes" },
  { href: "/items/add-ons", label: "Accessories" },
  { href: "/delivery", label: "🚗 Delivery" },
  { href: "/faq", label: "FAQ" },
  { href: "/resources", label: "Resources" },
  { href: "/guides", label: "Guides" },
  { href: "/games", label: "🎮" },
];

export default function Navbar() {
  const pathname = usePathname();
  const showCigarettes = useCigaretteState().web;
  const navLinks = showCigarettes ? ALL_LINKS : ALL_LINKS.filter((link) => link.href !== "/items/cigarettes");
  const isStoreMenuActive = ["/exotic-weed", "/premium-weed", "/aaa-weed", "/aa-weed", "/budget-weed"].includes(pathname);

  return (
    <>
      <nav className={styles.navbar} id="main-nav">
        {/* Top bar — logo + open now */}
        <div className={styles.topBar}>
          <Link href="/" className={styles.logo} style={{ display: "flex", alignItems: "center", gap: "8px", textDecoration: "none" }}>
            <img src="/storeFavicon.webp" alt="St Clair Cannabis Logo" style={{ height: "30px", width: "30px", objectFit: "contain", borderRadius: "4px" }} />
            <span style={{
              fontFamily: "var(--font-display)",
              fontWeight: 900,
              fontSize: "18px",
              letterSpacing: "0.04em",
              color: "white",
              textShadow: "0 0 12px rgba(255,255,255,0.2)"
            }}>
              ST CLAIR CANNABIS
            </span>
          </Link>
          <div className={styles.topBarRight}>
            <div className={styles.menuChoices} aria-label="Choose a store action">
              <Link href="/exotic-weed" className={`${styles.menuChoice} ${isStoreMenuActive ? styles.menuChoiceActive : ""}`}>STORE MENU</Link>
              <Link href="/#visit" className={`${styles.menuChoice} ${styles.visitMenuChoice}`}>Visit / Hours</Link>
            </div>
            <Link href="/games" className={styles.gamesBtn}>
              🎮 Play Games
            </Link>
            <span className={styles.open}>
              <span className={styles.dot}></span>
              Open Now
            </span>
          </div>
        </div>

        {/* Scrollable link bar */}
        <div className={styles.scrollBar}>
          <div className={styles.scrollInner}>
            {navLinks.map((link) => {
              const isActive = pathname === link.href;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`${styles.pill} ${isActive ? styles.pillActive : ""}`}
                >
                  {link.label}
                </Link>
              );
            })}
          </div>
        </div>
        {pathname !== "/" ? <FlowerBogoStrip /> : null}
      </nav>
      <SixRedLeafTopBanner />
    </>
  );
}
