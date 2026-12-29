import type { Cents } from "./money";

export interface Reserve {
  id: string;
  label: string;

  kind: "bill" | "subscription" | "savings" | "purchase";

  amount: Cents;

  seriesId?: string;
}

export interface Transaction {
  id: string;
  label: string;

  amount: Cents;

  status: "pending" | "posted"; // TODO: add support for upcoming transaction - e.g. user specifies transaction intended to purchase on this check

  reserveId?: string;
}

export interface Snapshot {
  account: {
    id: string;
    name: string;
    postedBalance: Cents;
  };

  reserves: readonly Reserve[];
  transactions: readonly Transaction[];
}
