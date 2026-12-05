"use client";

import { useEffect, useRef } from "react";

const CRITERIA = [
  {
    name: "Problema",
    description: "Qué tan claro y real es el problema que resuelve.",
  },
  {
    name: "Solución",
    description: "Qué tan bien la propuesta responde a ese problema.",
  },
  {
    name: "Ejecución técnica",
    description: "Calidad, funcionamiento y solidez de lo construido.",
  },
  {
    name: "Impacto",
    description: "Valor para las personas, la comunidad o el ecosistema.",
  },
  {
    name: "Presentación",
    description: "Pitch, demo, video y diapositivas del proyecto.",
  },
];

/**
 * Los criterios se encienden uno por uno a medida que se baja por la página.
 * Sin JS o con movimiento reducido, el contenido sigue siendo legible.
 */
export function CriteriaScroll() {
  const listRef = useRef<HTMLOListElement>(null);

  useEffect(() => {
    const list = listRef.current;
    const block = list?.closest(".criteria-block");
    if (!list || !block) return;

    const items = Array.from(list.children) as HTMLElement[];
    const reduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    if (reduced) {
      items.forEach((item) => item.classList.add("is-active"));
      return;
    }

    let frame = 0;

    function update() {
      const rect = block!.getBoundingClientRect();
      const viewport = window.innerHeight;
      const start = viewport * 0.9;
      const distance = start + rect.height * 0.9;
      const progress = Math.min(1, Math.max(0, (start - rect.top) / distance));
      const active = Math.min(
        items.length,
        Math.floor(progress * items.length * 1.25),
      );

      items.forEach((item, index) => {
        item.classList.toggle("is-active", index < active);
      });
    }

    function onScroll() {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(update);
    }

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);

    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  return (
    <div className="criteria-block">
      <div className="criteria-grid">
        <div className="criteria-head">
          <p className="kicker">Evaluación</p>
          <h3>Criterios de calificación</h3>
          <p className="hint">
            Después del cierre, los jueces califican cada proyecto del 1 al 5 en
            estos cinco criterios.
          </p>
        </div>

        <ol ref={listRef} className="criteria-ladder">
          {CRITERIA.map((criterion, index) => (
            <li key={criterion.name} className="criterion">
              <span className="num" aria-hidden="true">
                {String(index + 1).padStart(2, "0")}
              </span>
              <span>
                <span className="name">{criterion.name}</span>
                <span className="desc">{criterion.description}</span>
              </span>
            </li>
          ))}
        </ol>
      </div>
    </div>
  );
}
