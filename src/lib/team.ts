export const MIN_TO_SUBMIT = 3;
export const MAX_MEMBERS = 6;

export type SlotState = "filled" | "needed" | "empty";

export function deliverySlots(count: number): SlotState[] {
  return Array.from({ length: MAX_MEMBERS }, (_, index) => {
    if (index < count) return "filled";
    if (count < MIN_TO_SUBMIT && index === count) return "needed";
    return "empty";
  });
}

export function deliveryMessage(
  count: number,
): { tone: "info" | "ok"; title: string } | null {
  if (count <= 0) return null;
  if (count < MIN_TO_SUBMIT) {
    const missing = MIN_TO_SUBMIT - count;
    const verb = missing === 1 ? "Falta" : "Faltan";
    const people = missing === 1 ? "1 persona" : `${missing} personas`;
    return {
      tone: "info",
      title: `${verb} ${people} para poder entregar.`,
    };
  }
  if (count > MAX_MEMBERS) {
    return {
      tone: "info",
      title: "Este equipo supera el máximo de 6 personas.",
    };
  }
  return {
    tone: "ok",
    title: "Este equipo ya puede entregar.",
  };
}
