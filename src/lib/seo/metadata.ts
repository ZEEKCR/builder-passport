import type { Metadata } from "next";

/** Páginas privadas o de utilidad: no deben aparecer en buscadores. */
export const noindex: Metadata["robots"] = {
  index: false,
  follow: false,
  nocache: true,
  googleBot: {
    index: false,
    follow: false,
    noimageindex: true,
  },
};
