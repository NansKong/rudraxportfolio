"use client";

import { useEffect, useState } from "react";

export default function Preloader() {
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const root = document.documentElement;
    if (root.dataset.preloader !== "active") {
      return;
    }

    const done = () => {
      delete root.dataset.preloader;
      setVisible(false);
    };

    // Unmount cleanly after the full ~3.2s disperse + hero materialize finishes
    const timer = window.setTimeout(done, 3500);

    const skip = () => {
      window.clearTimeout(timer);
      done();
    };
    window.addEventListener("keydown", skip, { once: true });
    window.addEventListener("pointerdown", skip, { once: true });

    return () => {
      window.clearTimeout(timer);
      window.removeEventListener("keydown", skip);
      window.removeEventListener("pointerdown", skip);
    };
  }, []);

  if (!visible) return null;

  return (
    <div className="preloader" aria-hidden="true">
      <div className="preloader-center" translate="no">
        <div className="preloader-words">
          <span className="preloader-w preloader-w-mni" lang="mni">
            ꯔꯨꯗ꯭ꯔꯥꯛꯁ
          </span>
          <span className="preloader-w preloader-w-en">RUDRAX</span>
        </div>
        <div className="preloader-bar">
          <span className="preloader-bar-fill" />
        </div>
      </div>
    </div>
  );
}
