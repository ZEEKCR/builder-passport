"use client";

import { useEffect } from "react";

/** Después de un server action con redirect, la página arranca desde arriba. */
export function ScrollToTop() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return null;
}
