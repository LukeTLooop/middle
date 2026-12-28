export type Cents = number & {
  readonly __unit: "USD cents";
};

export function cents(value: number): Cents {
  if (!Number.isSafeInteger(value)) {
    throw new RangeError("Expected safe integer cents");
  }

  return value as Cents;
}
