"use client";

import { useLayoutEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import styles from "./SixRedLeafTopBanner.module.css";
import { useSixRedLeafBannerConfig } from "./useSixRedLeafBannerConfig";

const DESKTOP_SRC = "/images/sixredleaf-delivery-desktop.webp";
const MOBILE_SRC = "/images/sixredleaf-delivery-mobile.webp";
const ALT = "Native cigarette carton delivery Toronto - Six Red Leaf (Sponsored)";
const ARIA_LABEL = "SixRedLeaf Smoke Shop - Native Smoke Delivery (Sponsored)";
const LEFTOVER_CLEARANCE_PX = 72;

function isTvBoardPath(pathname: string | null): boolean {
  if (!pathname) return false;
  return (
    pathname === "/tv" ||
    pathname === "/tv2" ||
    pathname.startsWith("/tv/") ||
    pathname.startsWith("/tv2/")
  );
}

function isSkippable(el: HTMLElement): boolean {
  const cs = window.getComputedStyle(el);
  return (
    el.tagName === "SCRIPT" ||
    el.tagName === "STYLE" ||
    cs.display === "none" ||
    cs.position === "fixed" ||
    cs.position === "absolute" ||
    el.getBoundingClientRect().height < 1
  );
}

export default function SixRedLeafTopBanner() {
  const pathname = usePathname();
  const wrapRef = useRef<HTMLElement>(null);
  const hidden = isTvBoardPath(pathname);
  const srl = useSixRedLeafBannerConfig();

  useLayoutEffect(() => {
    if (hidden || !srl.visible) return;
    const banner = wrapRef.current;
    if (!banner) return;

    const restored: Array<() => void> = [];

    const collapseLeftoverClearance = (el: HTMLElement): boolean => {
      if (el.hasAttribute("data-cigarette-seasonal-wrap") || el.hasAttribute("data-sixredleaf-top-banner")) {
        return false;
      }
      const cs = window.getComputedStyle(el);
      const pad = Number.parseFloat(cs.paddingTop) || 0;
      const mar = Number.parseFloat(cs.marginTop) || 0;
      let changed = false;
      if (pad >= LEFTOVER_CLEARANCE_PX) {
        const prev = el.style.paddingTop;
        el.style.paddingTop = "16px";
        restored.push(() => {
          el.style.paddingTop = prev;
        });
        changed = true;
      }
      if (mar >= LEFTOVER_CLEARANCE_PX) {
        const prev = el.style.marginTop;
        el.style.marginTop = "0px";
        restored.push(() => {
          el.style.marginTop = prev;
        });
        changed = true;
      }
      return changed;
    };

    const apply = () => {
      let el = banner.nextElementSibling as HTMLElement | null;
      while (el) {
        if (!isSkippable(el)) {
          if (collapseLeftoverClearance(el)) return;
          const child = el.firstElementChild as HTMLElement | null;
          if (child && !isSkippable(child) && collapseLeftoverClearance(child)) return;
        }
        el = el.nextElementSibling as HTMLElement | null;
      }
    };

    apply();
    const late = window.setTimeout(apply, 400);
    window.addEventListener("resize", apply);
    return () => {
      window.clearTimeout(late);
      window.removeEventListener("resize", apply);
      restored.forEach((restore) => restore());
    };
  }, [hidden, pathname, srl.visible]);

  if (hidden || !srl.visible) return null;

  return (
    <aside
      ref={wrapRef}
      className={styles.wrap}
      data-sixredleaf-top-banner=""
      aria-label="Sponsored delivery banner"
    >
      <a
        className={styles.link}
        href={srl.href}
        target="_blank"
        rel="sponsored noopener noreferrer"
        aria-label={ARIA_LABEL}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          className={styles.desktop}
          src={srl.desktopImage ?? DESKTOP_SRC}
          alt={ALT}
          width={1440}
          height={480}
        />
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          className={styles.mobile}
          src={srl.mobileImage ?? MOBILE_SRC}
          alt={ALT}
          width={800}
          height={800}
        />
      </a>
    </aside>
  );
}
