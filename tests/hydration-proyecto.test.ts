import { createElement } from "react";
import { renderToString } from "react-dom/server";

import { DemoProvider } from "@/components/demo-provider";
import { ProyectoScreen } from "@/components/screens/proyecto-screen";
import { describe, expect, it } from "vitest";

describe("hidratación de mi proyecto", () => {
  it("el servidor y el primer render muestran el mismo estado de carga", () => {
    const html = renderToString(
      createElement(
        DemoProvider,
        null,
        createElement(ProyectoScreen, { ejemplo: null }),
      ),
    );
    expect(html).toContain("Cargando…");
    expect(html).not.toContain("Para entregar un proyecto");
  });
});
