import type { Snapshot } from "./models";
import { cents, type Cents } from "./money";

// O(R + T)
export function calculateAvailable(snapshot: Snapshot) {
  const balance = cents(snapshot.account.postedBalance);

  const remaining = new Map<string, Cents>();
  const seen = new Set<string>();

  let pending = cents(0);

  for (const reserve of snapshot.reserves) {
    if (remaining.has(reserve.id)) {
      throw new Error("Duplicate reserve");
    }

    if (reserve.amount < 0) {
      throw new RangeError("Negative reserve");
    }

    remaining.set(reserve.id, cents(reserve.amount));
  }

  for (const tx of snapshot.transactions) {
    if (seen.has(tx.id)) {
      throw new Error("Duplicate transaction");
    }

    seen.add(tx.id);

    const amount = cents(tx.amount);

    // !pending <= 0
    // Since pending amount is less than 0, subtract from pending to calculate total pending value
    if (tx.status === "pending" && amount < 0) {
      pending = cents(pending - amount);
    }

    if (tx.reserveId !== undefined) {
      const left = remaining.get(tx.reserveId);

      if (left === undefined || amount >= 0) {
        throw new Error("Invalid payment link");
      }

      remaining.set(tx.reserveId, cents(Math.max(0, left + amount)));
    }
  }

  let reserved = cents(0);

  for (const left of remaining.values()) {
    reserved = cents(reserved + left);
  }

  const available = cents(balance - pending - reserved);

  return {
    balance,
    pending,
    reserved,
    available,
  };
}
