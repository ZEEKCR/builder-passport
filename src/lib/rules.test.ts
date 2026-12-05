import { describe, expect, it } from "vitest";
import { countdownTo, eventStatus, isSubmissionsClosed, shouldShowLive } from "@/lib/event";
import { getVisibleProjects } from "@/lib/gallery";
import { isCurrentPath, navItems } from "@/lib/nav";
import { deliveryMessage, deliverySlots, leaveTeam, shouldRevertProject } from "@/lib/team";
import {
  projectGaps,
  safeDecodeSegment,
  safeNextPath,
  suggestUsername,
  validatePhoto,
  validateRegister,
  validateReset,
} from "@/lib/validation";
import { exampleTeam, galleryExamples } from "@/mocks/fixtures";
import type { Project } from "@/types/domain";

const openNow = new Date("2026-12-05T15:00:00.000Z");
const before = new Date("2026-11-01T15:00:00.000Z");
const after = new Date("2026-12-12T06:00:00.000Z");

describe("evento", () => {
  it("marca abierto, próximo y cerrado según las fechas del prototipo", () => {
    expect(eventStatus(before)).toBe("upcoming");
    expect(eventStatus(openNow)).toBe("open");
    expect(eventStatus(after)).toBe("closed");
    expect(isSubmissionsClosed(openNow)).toBe(false);
    expect(isSubmissionsClosed(after)).toBe(true);
  });

  it("cuenta el tiempo hasta el cierre y no muestra el live si no hay URL", () => {
    const closeAt = new Date("2026-12-12T05:59:59.000Z");
    const left = countdownTo(closeAt, new Date("2026-12-11T05:59:59.000Z"));
    expect(left).toMatchObject({ days: 1, hours: 0, minutes: 0, seconds: 0, ended: false });
    expect(countdownTo(closeAt, after).ended).toBe(true);
    expect(shouldShowLive(null)).toBe(false);
    expect(shouldShowLive("  ")).toBe(false);
    expect(shouldShowLive("https://example.com/live")).toBe(true);
  });
});

describe("registro y proyecto", () => {
  it("exige consentimiento y contraseña de 8 caracteres", () => {
    const errors = validateRegister({
      name: "A",
      email: "no-es-correo",
      password: "corta",
      consent: false,
    });
    expect(errors.name).toBeTruthy();
    expect(errors.email).toBeTruthy();
    expect(errors.password).toBeTruthy();
    expect(errors.consent).toBeTruthy();
    expect(validateReset({ password: "12345678", confirm: "12345679" }).confirm).toBeTruthy();
  });

  it("sugiere un usuario y valida la foto", () => {
    expect(suggestUsername("Ana.Pérez@zeek.test")).toBe("ana-perez");
    expect(validatePhoto({ type: "image/gif", size: 100 })).toBeTruthy();
    expect(validatePhoto({ type: "image/png", size: 3 * 1024 * 1024 })).toBeTruthy();
    expect(validatePhoto({ type: "image/webp", size: 1000 })).toBeNull();
  });

  it("lista lo que falta para enviar", () => {
    expect(
      projectGaps(
        {
          name: "Nombre",
          problem: "Problema",
          solution: "Solución",
          repo_url: "https://example.com/repo",
          demo_url: "",
          video_url: "",
          slides_url: "",
        },
        2,
      ),
    ).toEqual(["Equipo de 3 a 6"]);
    expect(
      projectGaps(
        {
          name: "",
          problem: "",
          solution: "",
          repo_url: "nota-url",
          demo_url: "",
          video_url: "",
          slides_url: "",
        },
        3,
      ),
    ).toContain("Repositorio con URL válida");
  });
});

describe("equipo y galería", () => {
  it("marca el cupo y devuelve el proyecto a borrador si bajan de 3", () => {
    expect(deliverySlots(2)).toEqual(["filled", "filled", "needed", "empty", "empty", "empty"]);
    const project = { ...galleryExamples[0]!, status: "submitted" as const };
    expect(shouldRevertProject(2, project)).toBe(true);
    expect(shouldRevertProject(3, project)).toBe(false);
    const team = exampleTeam("completo");
    const self = team.members.find((member) => member.self);
    const next = leaveTeam(team, self!.username);
    expect(next?.members.some((member) => member.role === "lead")).toBe(true);
    expect(next?.members.some((member) => member.self)).toBe(false);
  });

  it("aplica la visibilidad de la galería", () => {
    const own: Project = {
      ...galleryExamples[0]!,
      id: "mi-proyecto",
      team_id: "equipo-propio",
    };
    const draft: Project = { ...own, id: "borrador", status: "draft" };
    const all = [...galleryExamples, own, draft];
    expect(
      getVisibleProjects(all, { role: "participant", teamId: "equipo-propio", closed: false }).map(
        (item) => item.id,
      ),
    ).toEqual(["mi-proyecto"]);
    expect(
      getVisibleProjects(all, { role: "judge", teamId: null, closed: false }).map(
        (item) => item.id,
      ),
    ).toEqual(["ejemplo-1", "ejemplo-2", "ejemplo-3", "mi-proyecto"]);
    expect(
      getVisibleProjects(all, { role: "participant", teamId: "equipo-propio", closed: true }),
    ).toHaveLength(4);
    expect(getVisibleProjects(all, null)).toEqual([]);
  });
});

describe("ruta interna después del login", () => {
  it("acepta rutas internas", () => {
    expect(safeNextPath("/perfil")).toBe("/perfil");
    expect(safeNextPath("/equipo/unirse/XXXXXXXX")).toBe("/equipo/unirse/XXXXXXXX");
    expect(safeNextPath("/proyectos/ejemplo-1?ejemplo=despues-del-cierre")).toBe(
      "/proyectos/ejemplo-1?ejemplo=despues-del-cierre",
    );
    expect(safeNextPath(null)).toBe("/");
    expect(safeNextPath("")).toBe("/");
  });

  it("no vuelve a login ni a registro", () => {
    const blocked = [
      "/login",
      "/registro",
      "/login/",
      "/registro/",
      "/login/extra",
      "/registro/paso",
      "/LOGIN",
      "/Registro",
      "/login?next=/perfil",
      "/registro?x=1",
      "/login#sesion",
      "/registro#top",
      "/login?next=/perfil#listo",
      "/%6Cogin",
      "/%72egistro",
    ];
    for (const value of blocked) {
      expect(safeNextPath(value), value).toBe("/");
    }
  });

  it("rechaza redirecciones abiertas y variantes codificadas", () => {
    const blocked = [
      "https://example.com",
      "//example.com",
      "/\\example.com",
      "\\\\example.com",
      "/%5Cexample.com",
      "/%5c%5cexample.com",
      "/%2F%2Fexample.com",
      "/%2f%2fexample.com",
      "/%252F%252Fexample.com",
      "/%255Cexample.com",
      "/\\/example.com",
      "javascript:alert(1)",
      " /\\example.com",
      "/\texample.com",
    ];
    for (const value of blocked) {
      expect(safeNextPath(value), value).toBe("/");
    }
  });

  it("no decodifica un segmento roto", () => {
    expect(safeDecodeSegment("%E0%A4%A")).toBeNull();
    expect(safeDecodeSegment("usuario")).toBe("usuario");
  });
});

describe("aviso de cupo", () => {
  it("usa Falta en singular y Faltan en plural", () => {
    expect(deliveryMessage(2)?.title).toBe("Falta 1 persona para poder entregar.");
    expect(deliveryMessage(1)?.title).toBe("Faltan 2 personas para poder entregar.");
  });
});
describe("navegación", () => {
  it("cambia según la sesión y el rol", () => {
    expect(navItems(null).map((item) => item.label)).toContain("Creá tu perfil");
    expect(navItems("participant").map((item) => item.href)).toContain("/equipo");
    expect(navItems("judge").map((item) => item.href)).not.toContain("/equipo");
    expect(navItems("admin").map((item) => item.label)).toContain("Proyectos");
    expect(isCurrentPath("/proyectos", "/proyectos/ejemplo-1")).toBe(true);
    expect(isCurrentPath("/", "/login")).toBe(false);
  });
});
