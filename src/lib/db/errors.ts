/** Error de restricción única de Postgres (23505). */
export function isUniqueViolation(
  error: unknown,
  constraint?: string,
): boolean {
  if (!error || typeof error !== "object") return false;
  const value = error as {
    code?: string;
    constraint?: string;
    message?: string;
    cause?: unknown;
  };

  if (value.code === "23505") {
    if (!constraint) return true;
    return (
      value.constraint === constraint ||
      Boolean(value.message?.includes(constraint))
    );
  }

  return isUniqueViolation(value.cause, constraint);
}
