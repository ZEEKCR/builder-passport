/* eslint-disable @typescript-eslint/ban-ts-comment -- Los tipos de Playwright están en tests/e2e, no en la raíz. */
// @ts-nocheck
import type { APIRequestContext, Page } from "@playwright/test";
import { readFileSync, writeFileSync, mkdirSync, existsSync } from "node:fs";
import path from "node:path";

/**
 * Una «acción del servidor» es la llamada que hace un botón o formulario de la
 * app al servidor (Next.js Server Action). Se captura una vez, con una persona
 * que sí tiene permiso, y se REPITE (con cambios) desde otra sesión o sin sesión:
 * así se prueba que el servidor rechaza aunque la pantalla no muestre el botón.
 */
export type Accion = {
  url: string;
  headers: Record<string, string>;
  /** Cuerpo de la solicitud (base64, para no perder bytes). */
  cuerpo: string;
};

const PERMITIDOS = [
  "next-action",
  "content-type",
  "next-router-state-tree",
  "accept",
];

export async function capturar(
  page: Page,
  disparar: () => Promise<unknown>,
): Promise<Accion> {
  const espera = page.waitForRequest(
    (r) => r.method() === "POST" && !!r.headers()["next-action"],
    { timeout: 30_000 },
  );
  await disparar();
  const r = await espera;
  const headers: Record<string, string> = {};
  for (const [k, v] of Object.entries(r.headers()))
    if (PERMITIDOS.includes(k)) headers[k] = v;
  return {
    url: r.url(),
    headers,
    cuerpo: (r.postDataBuffer() ?? Buffer.alloc(0)).toString("base64"),
  };
}

/** Reemplaza texto dentro del cuerpo (por ejemplo el id de otra persona). */
export function conCambios(a: Accion, cambios: [string, string][]): Accion {
  let texto = Buffer.from(a.cuerpo, "base64").toString("utf8");
  for (const [de, a2] of cambios) {
    if (!texto.includes(de))
      throw new Error(`El cuerpo capturado no contiene «${de}»`);
    texto = texto.split(de).join(a2);
  }
  return { ...a, cuerpo: Buffer.from(texto, "utf8").toString("base64") };
}

/** Agrega un campo de formulario (multipart) que la pantalla nunca envía. */
export function conCampo(a: Accion, nombre: string, valor: string): Accion {
  const ct = a.headers["content-type"] ?? "";
  const m = /boundary=(.+)$/.exec(ct);
  if (!m) throw new Error("La acción capturada no es multipart");
  const b = m[1];
  // Las acciones de Next.js nombran los campos con prefijo («_1_nombre»): se usa el mismo para que el servidor los lea.
  const prefijo =
    /name="(_\d+_)/.exec(
      Buffer.from(a.cuerpo, "base64").toString("utf8"),
    )?.[1] ?? "";
  nombre = prefijo + nombre;
  const texto = Buffer.from(a.cuerpo, "base64").toString("utf8");
  const parte = `--${b}\r\nContent-Disposition: form-data; name="${nombre}"\r\n\r\n${valor}\r\n`;
  const fin = `--${b}--`;
  return {
    ...a,
    cuerpo: Buffer.from(texto.replace(fin, parte + fin), "utf8").toString(
      "base64",
    ),
  };
}

export async function repetir(api: APIRequestContext, a: Accion) {
  const res = await api.post(a.url, {
    headers: a.headers,
    data: Buffer.from(a.cuerpo, "base64"),
    maxRedirects: 0,
  });
  return {
    status: res.status(),
    texto: await res.text(),
    headers: res.headers(),
  };
}

const ARCHIVO = path.resolve(
  __dirname,
  "../resultados/acciones-capturadas.json",
);
/** La fase de cierre reutiliza lo capturado en la fase abierta (mismo build). */
export function guardarAcciones(nuevas: Record<string, Accion>) {
  mkdirSync(path.dirname(ARCHIVO), { recursive: true });
  const previas = existsSync(ARCHIVO)
    ? JSON.parse(readFileSync(ARCHIVO, "utf8"))
    : {};
  writeFileSync(ARCHIVO, JSON.stringify({ ...previas, ...nuevas }, null, 1));
}
export function leerAcciones(): Record<string, Accion> {
  return existsSync(ARCHIVO) ? JSON.parse(readFileSync(ARCHIVO, "utf8")) : {};
}

/** Cambia el valor de un campo del formulario capturado (sea cual sea su valor anterior). */
export function conValorDeCampo(
  a: Accion,
  nombre: string,
  valor: string,
): Accion {
  const texto = Buffer.from(a.cuerpo, "base64").toString("utf8");
  const re = new RegExp(`(name="(?:_\\d+_)?${nombre}"\\r\\n\\r\\n)[^\\r]*`);
  if (!re.test(texto))
    throw new Error(`El cuerpo capturado no tiene el campo «${nombre}»`);
  return {
    ...a,
    cuerpo: Buffer.from(texto.replace(re, `$1${valor}`), "utf8").toString(
      "base64",
    ),
  };
}
