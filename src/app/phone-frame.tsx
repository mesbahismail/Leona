"use client";

import { useEffect, useState } from "react";

import styles from "./page.module.css";

// iPhone 15/16 Pro logical size; the Expo web export renders at exactly this viewport.
const SCREEN = { width: 393, height: 852 };
const BEZEL = 12;
const FRAME = { width: SCREEN.width + BEZEL * 2, height: SCREEN.height + BEZEL * 2 };
const MARGIN = 48;
const SRC = "/preview/";

/** The Leona app (public/preview) in an iPhone frame, or full screen on phones. */
export function PhoneFrame() {
  const [scale, setScale] = useState(1);
  const [compact, setCompact] = useState(false);

  useEffect(() => {
    const fit = () => {
      setCompact(window.innerWidth <= 500);
      setScale(
        Math.min(1, (window.innerWidth - MARGIN) / FRAME.width, (window.innerHeight - MARGIN) / FRAME.height)
      );
    };
    fit();
    window.addEventListener("resize", fit);
    return () => window.removeEventListener("resize", fit);
  }, []);

  if (compact) return <iframe src={SRC} title="Leona" className={styles.fullscreen} />;

  return (
    <div className={styles.phoneBox} style={{ width: FRAME.width * scale, height: FRAME.height * scale }}>
      <div className={styles.phone} style={{ width: FRAME.width, height: FRAME.height, transform: `scale(${scale})` }}>
        <span className={`${styles.sideButton} ${styles.action}`} aria-hidden />
        <span className={`${styles.sideButton} ${styles.volumeUp}`} aria-hidden />
        <span className={`${styles.sideButton} ${styles.volumeDown}`} aria-hidden />
        <span className={`${styles.sideButton} ${styles.power}`} aria-hidden />
        <div className={styles.screen} style={{ width: SCREEN.width, height: SCREEN.height }}>
          <iframe src={SRC} title="Leona" width={SCREEN.width} height={SCREEN.height} className={styles.iframe} />
          <span className={styles.island} aria-hidden />
        </div>
      </div>
    </div>
  );
}
