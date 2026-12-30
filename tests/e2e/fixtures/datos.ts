/* eslint-disable @typescript-eslint/ban-ts-comment -- Los tipos de Playwright están en tests/e2e, no en la raíz. */
// @ts-nocheck
import datos from "../test-data/datos-qa.json";

export type UsuarioQA = (typeof datos.users)[number];
export const CLAVE = datos.password;
export const equipos = datos.teams;

export function usuario(key: string): UsuarioQA {
  const u = datos.users.find((x) => x.key === key);
  if (!u) throw new Error(`No existe el usuario QA "${key}" en datos-qa.json`);
  return u;
}

/**
 * Identificador de ESTA corrida: los correos y usuarios que crean las pruebas
 * llevan este sufijo, así ninguna prueba depende de otra ni de que la base esté
 * limpia (repetir la suite no choca con registros de una corrida anterior).
 */
export const CORRIDA = Date.now().toString(36);
let contador = 0;
export function unico(etiqueta = "p") {
  contador += 1;
  const n = `${CORRIDA}${contador}`;
  return {
    email: `${etiqueta}.${n}@zeek-qa.test`,
    username: `qa${n}`.slice(0, 24),
    name: `QA ${etiqueta} ${contador}`,
  };
}
