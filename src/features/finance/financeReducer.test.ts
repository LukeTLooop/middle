import { expect, test } from "vitest";

import { financeReducer as reduce, initialState as start } from "./financeReducer";

import { calculateAvailable } from "./calculateAvailable";
import { parseAmount } from "./parseAmount";
import { cents } from "./money";

const summary = (state: typeof start) => calculateAvailable(state.snapshot);

// Test 1
test("parses exact cents and rejects invalid inputs", () => {
  expect(parseAmount("19.99")).toBe(1999);
  expect(parseAmount("0,5")).toBe(50);
  expect(parseAmount("100")).toBe(10000);

  for (const input of ["", "0", "-1", "1.234", "10abc"]) {
    expect(parseAmount(input)).toBeNull();
  }
});

// Test 2
test("saving and releasing $100 leaves the original unchanged", () => {
  const saved = reduce(start, {
    type: "add",
    kind: "savings",
    label: "Trip",
    amount: cents(10000),
  });

  expect(summary(saved).available).toBe(152480);
  expect(summary(start).available).toBe(162480);

  const released = reduce(saved, {
    type: "remove",
    id: "local-1",
  });

  expect(released.snapshot).toEqual(start.snapshot);
});

// Test 3
test("a planned purchase costs exactly once", () => {
  const plan = reduce(start, {
    type: "add",
    kind: "purchase",
    label: "Deck",
    amount: cents(10000),
  });

  const pending = reduce(plan, {
    type: "buy",
    id: "local-1",
  });

  const posted = reduce(pending, {
    type: "post",
    id: "payment-local-1",
  });

  for (const state of [plan, pending, posted]) {
    expect(summary(state).available).toBe(152480);
  }

  expect(summary(pending).pending).toBe(22667);
  expect(summary(posted).balance).toBe(315147);
  expect(summary(posted).pending).toBe(12667);

  expect(
    reduce(pending, {
      type: "buy",
      id: "local-1",
    }),
  ).toBe(pending);

  expect(
    reduce(posted, {
      type: "post",
      id: "payment-local-1",
    }),
  ).toBe(posted);
});

// Test 4
test("cannot remove a linked reserve", () => {
  const result = reduce(start, {
    type: "remove",
    id: "gym-jan",
  });

  expect(result).toBe(start);
});

// Test 5
test("rejects reserves with empty or whitespace-only labels", () => {
  for (const label of ["", " ", "    ", "\t", "\n"]) {
    const result = reduce(start, {
      type: "add",
      kind: "savings",
      label,
      amount: cents(10000),
    });

    expect(result).toBe(start);
  }
});

// Test 6
test("rejects zero-dollar and negative reserves", () => {
  for (const amount of [0, -1, -10000]) {
    const result = reduce(start, {
      type: "add",
      kind: "savings",
      label: "Emergency fund",
      amount: cents(amount),
    });

    expect(result).toBe(start);
  }
});

// Test 7
test("adding multiple reserves generates unique identifiers", () => {
  const first = reduce(start, {
    type: "add",
    kind: "savings",
    label: "Vacation",
    amount: cents(10000),
  });

  const second = reduce(first, {
    type: "add",
    kind: "purchase",
    label: "New skateboard",
    amount: cents(15000),
  });

  const reserves = second.snapshot.reserves;

  expect(reserves).toHaveLength(start.snapshot.reserves.length + 2);

  const ids = reserves.map((reserve) => reserve.id);

  expect(new Set(ids).size).toBe(ids.length);

  expect(reserves).toContainEqual({
    id: "local-1",
    kind: "savings",
    label: "Vacation",
    amount: cents(10000),
  });

  expect(reserves).toContainEqual({
    id: "local-2",
    kind: "purchase",
    label: "New skateboard",
    amount: cents(15000),
  });

  expect(second.nextId).toBe(3);
  expect(summary(second).available).toBe(137480);
});

// Test 8
test("prevents purchasing a savings reserve", () => {
  const saved = reduce(start, {
    type: "add",
    kind: "savings",
    label: "Vacation",
    amount: cents(10000),
  });

  const result = reduce(saved, {
    type: "buy",
    id: "local-1",
  });

  expect(result).toBe(saved);
  expect(summary(result).available).toBe(152480);
  expect(result.snapshot.transactions).toHaveLength(start.snapshot.transactions.length);
});

// Test 9
test("ignores purchase requests for unknown reserves", () => {
  const result = reduce(start, {
    type: "buy",
    id: "nonexistent-reserve",
  });

  expect(result).toBe(start);
});

// Test 10
test("ignores posting requests for unknown transactions", () => {
  const result = reduce(start, {
    type: "post",
    id: "nonexistent-transaction",
  });

  expect(result).toBe(start);
});

// Test 11
test("allows planned purchases to produce a negative available balance", () => {
  const result = reduce(start, {
    type: "add",
    kind: "purchase",
    label: "New laptop",
    amount: cents(200000),
  });

  const financialSummary = summary(result);

  expect(financialSummary.balance).toBe(325147);
  expect(financialSummary.pending).toBe(12667);
  expect(financialSummary.reserved).toBe(350000);
  expect(financialSummary.available).toBe(-37520);

  expect(financialSummary.available).toBeLessThan(0);
});

// Test 12
test("removing a reserve twice only releases funds once", () => {
  const saved = reduce(start, {
    type: "add",
    kind: "savings",
    label: "Vacation",
    amount: cents(10000),
  });

  const removed = reduce(saved, {
    type: "remove",
    id: "local-1",
  });

  const repeated = reduce(removed, {
    type: "remove",
    id: "local-1",
  });

  expect(summary(saved).available).toBe(152480);
  expect(summary(removed).available).toBe(162480);
  expect(repeated).toBe(removed);
  expect(summary(repeated).available).toBe(162480);
  expect(repeated.snapshot.reserves).toEqual(start.snapshot.reserves);
});
