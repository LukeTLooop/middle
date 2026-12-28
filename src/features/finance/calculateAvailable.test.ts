import { expect, test } from "vitest";

import { calculateAvailable } from "./calculateAvailable";
import { demo } from "./demo";
import { cents } from "./money";

import type { Snapshot, Transaction } from "./models";

const base: Snapshot = {
  account: {
    id: "a",
    name: "Checking",
    postedBalance: cents(10000),
  },

  reserves: [
    {
      id: "bill",
      label: "Phone",
      kind: "bill",
      amount: cents(3000),
    },
  ],

  transactions: [],
};

const payment: Transaction = {
  id: "p",
  label: "Phone",
  amount: cents(-3000),
  status: "pending",
  reserveId: "bill",
};

// Test 1
test("calculates the expected demo balance breakdown", () => {
  const result = calculateAvailable(demo);

  expect(result).toEqual({
    balance: 325147,
    pending: 12667,
    reserved: 150000,
    available: 162480,
  });
});

// Test 2
test("deducts the same bill only once across all three stages", () => {
  expect(calculateAvailable(base).available).toBe(7000);

  const pending = calculateAvailable({
    ...base,
    transactions: [payment],
  });

  expect(pending.available).toBe(7000);

  const posted = calculateAvailable({
    ...base,

    account: {
      ...base.account,
      postedBalance: cents(7000),
    },

    transactions: [
      {
        ...payment,
        status: "posted",
      },
    ],
  });

  expect(posted.available).toBe(7000);
});

// Test 3
test("keeps the unpaid portion of reserve protected", () => {
  const result = calculateAvailable({
    ...base,

    transactions: [
      {
        ...payment,
        amount: cents(-1000),
      },
    ],
  });

  expect(result.reserved).toBe(2000);
  expect(result.available).toBe(7000);
});

// Test 4
test("pending income cannot hide a financial shortfall", () => {
  const result = calculateAvailable({
    ...base,

    account: {
      ...base.account,
      postedBalance: cents(1000),
    },

    transactions: [
      {
        id: "pay",
        label: "Paycheck",
        status: "pending",
        amount: cents(5000),
      },
    ],
  });

  expect(result.available).toBe(-2000);
});

// Test 5
test("rejects duplicate transactions and fractional cents", () => {
  expect(() =>
    calculateAvailable({
      ...base,
      transactions: [payment, payment],
    }),
  ).toThrow("Duplicate transaction");

  expect(() => cents(1.5)).toThrow(RangeError);
});

// Test 6
test("empty account with no reserves is zero", () => {
  const result = calculateAvailable({
    account: {
      id: "a",
      name: "Checking",
      postedBalance: cents(0),
    },

    reserves: [],

    transactions: [],
  });

  expect(result.available).toBe(0);
});

// Test 7
test("duplicate reserve ids throws error", () => {
  expect(() =>
    calculateAvailable({
      ...base,

      reserves: [
        ...base.reserves,

        {
          id: "bill",
          label: "Phone",
          kind: "bill",
          amount: cents(3000),
        },
      ],
    }),
  ).toThrow("Duplicate reserve");
});

// Test 8
test("negative reserve amount throws error", () => {
  expect(() =>
    calculateAvailable({
      ...base,

      reserves: [
        {
          id: "bill",
          label: "Phone",
          kind: "bill",
          amount: cents(-3000),
        },
      ],
    }),
  ).toThrow("Negative reserve");
});

// Test 9
test("rejects payments linked to unknown reserve", () => {
  expect(() =>
    calculateAvailable({
      ...base,

      transactions: [
        {
          ...payment,
          reserveId: "nonexistent-reserve",
        },
      ],
    }),
  ).toThrow("Invalid payment link");
}); // not working

// Test 10
test("handles payments exceeding the reserved amount", () => {
  const result = calculateAvailable({
    ...base,
    transactions: [
      {
        ...payment,
        amount: cents(-4000),
      },
    ],
  });

  expect(result.pending).toBe(4000);
  expect(result.reserved).toBe(0);
  expect(result.available).toBe(6000);
});

// Test 11
test("reduces the remaining reserve across multiple partial payments", () => {
  const result = calculateAvailable({
    ...base,
    transactions: [
      {
        ...payment,
        id: "payment-1",
        amount: cents(-1000),
      },
      {
        ...payment,
        id: "payment-2",
        amount: cents(-500),
      },
    ],
  });

  expect(result.pending).toBe(1500);
  expect(result.reserved).toBe(1500);
  expect(result.available).toBe(7000);
});

test("does not deduct on already posted unlinked transaction", () => {
  const result = calculateAvailable({
    ...base,
    account: {
      ...base.account,
      postedBalance: cents(8000),
    },
    transactions: [
      {
        id: "grocery-1",
        label: "Groceries",
        amount: cents(-2000),
        status: "posted",
      },
    ],
  });

  expect(result.balance).toBe(8000);
  expect(result.pending).toBe(0);
  expect(result.reserved).toBe(3000);
  expect(result.available).toBe(5000);
});
