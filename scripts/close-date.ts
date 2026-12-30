/**
 * Interpreta la fecha de cierre de entregas.
 *
 * - `2026-12-20` → 23:59:59 de ese día en Costa Rica (UTC-6), como pide el plan.
 * - `2026-12-20T23:59:59-06:00` o `...Z` → fecha con hora y zona exactas.
 * - vacío, `ninguna` o `null` → sin fecha de cierre (por confirmar con ZEEK).
 */
export function parseCloseAt(value: string | undefined): Date | null {
  const text = value?.trim() ?? "";
  if (text === "" || ["ninguna", "null"].includes(text.toLowerCase())) {
    return null;
  }

  const dateOnly = /^\d{4}-\d{2}-\d{2}$/.test(text);
  const withOffset =
    /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}(?::\d{2}(?:\.\d+)?)?(Z|[+-]\d{2}:\d{2})$/.test(
      text,
    );

  if (!dateOnly && !withOffset) {
    throw new Error(
      `Fecha inválida: "${text}". Usá AAAA-MM-DD o una fecha ISO con zona horaria.`,
    );
  }

  const normalized = dateOnly ? `${text}T23:59:59-06:00` : text;
  const date = new Date(normalized);

  if (Number.isNaN(date.getTime())) {
    throw new Error(
      `Fecha inválida: "${text}". Usá AAAA-MM-DD o una fecha ISO con zona horaria.`,
    );
  }
  return date;
}

export function describeCloseAt(date: Date | null): string {
  return date ? date.toISOString() : "sin fecha (por confirmar con ZEEK)";
}
