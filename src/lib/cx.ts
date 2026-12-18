/** Junta clases sin depender de espacios dentro de template literals. */
export function cx(
  ...values: Array<string | false | null | undefined>
): string {
  return values.filter(Boolean).join(" ");
}
