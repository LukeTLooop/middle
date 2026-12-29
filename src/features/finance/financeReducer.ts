import { demo } from "./demo";

import type { Snapshot, Reserve, Transaction } from "./models";
import { cents, type Cents } from "./money";

export const initialState = {
  snapshot: demo,
  nextId: 1,
};

type State = typeof initialState;

export type Action =
  | {
      type: "add";
      kind: "savings" | "purchase";
      label: string;
      amount: Cents;
    }
  | {
      type: "remove";
      id: string;
    }
  | {
      type: "buy";
      id: string;
    }
  | {
      type: "post";
      id: string;
    };

export function selectUnlinked(snapshot: Snapshot) {
  const linked = new Set(snapshot.transactions.map((tx) => tx.reserveId));

  return snapshot.reserves.filter((reserve) => !linked.has(reserve.id));
}

export function financeReducer(state: State, action: Action): State {
  const { snapshot, nextId } = state;
  const { account, reserves, transactions } = snapshot;

  switch (action.type) {
    case "add":
      const label = action.label.trim();

      if (!label || action.amount <= 0) {
        return state;
      }

      const reserve: Reserve = {
        id: `local-${nextId}`,
        label,
        amount: cents(action.amount),
        kind: action.kind,
      };

      return {
        nextId: nextId + 1,

        snapshot: {
          ...snapshot,
          reserves: [...reserves, reserve],
        },
      };
    case "remove":
    case "buy":
      const item = selectUnlinked(snapshot).find((reserve) => reserve.id === action.id);

      if (!item) {
        return state;
      }

      if (action.type === "remove") {
        return {
          ...state,
          snapshot: {
            ...snapshot,
            reserves: reserves.filter((reserve) => reserve.id !== item.id),
          },
        };
      }

      if (item.kind !== "purchase") {
        return state;
      }

      const ptx: Transaction = {
        id: `payment-${item.id}`,
        reserveId: item.id,
        label: item.label,
        amount: cents(-item.amount),
        status: "pending",
      };

      return {
        ...state,
        snapshot: {
          ...snapshot,
          transactions: [...transactions, ptx],
        },
      };
    case "post":
      const tx = transactions.find((transaction) => transaction.id === action.id);

      if (!tx || tx.status !== "pending") {
        return state;
      }

      return {
        ...state,

        snapshot: {
          ...snapshot,

          account: {
            ...account,
            postedBalance: cents(account.postedBalance + tx.amount),
          },

          transactions: transactions.map((transaction) =>
            transaction.id === tx.id
              ? {
                  ...transaction,
                  status: "posted",
                }
              : transaction,
          ),
        },
      };
    default:
      return state;
  }
}
