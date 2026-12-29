import { cents, type Cents } from "./money";

export function parseAmount(input: string): Cents | null {
  const match = /^(\d{1,9})(?:[.,](\d{1,2}))?$/.exec(input.trim());

  if (!match) {
    return null;
  }

  const fraction = (match[2] ?? "").padEnd(2, "0");
  const value = Number(match[1] + fraction);

  return Number.isSafeInteger(value) && value > 0 ? cents(value) : null;
}
