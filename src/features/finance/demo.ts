import { cents } from "./money";

import type { Snapshot } from "./models";

export const demo: Snapshot = {
  account: {
    id: "checking",
    name: "Checking",
    postedBalance: cents(325147),
  },

  reserves: [
    {
      id: "rent-jan",
      seriesId: "rent",
      label: "January rent",
      kind: "bill",
      amount: cents(120000),
    },

    {
      id: "gym-jan",
      seriesId: "gym",
      label: "Gym",
      kind: "subscription",
      amount: cents(4999),
    },

    {
      id: "buffer",
      label: "Emergency fund",
      kind: "savings",
      amount: cents(30000),
    },
  ],

  transactions: [
    {
      id: "t1",
      label: "Gym",
      amount: cents(-4999),
      status: "pending",
      reserveId: "gym-jan",
    },

    {
      id: "t2",
      label: "Groceries",
      amount: cents(-7668),
      status: "pending",
    },
  ],
};
