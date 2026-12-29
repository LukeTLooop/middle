import {
  createContext,
  useContext,
  useReducer,
  type Dispatch,
  type PropsWithChildren,
} from "react";

import { financeReducer, initialState, type Action } from "./financeReducer";

import type { Snapshot } from "./models";

type Value = {
  snapshot: Snapshot;
  dispatch: Dispatch<Action>;
};

const FinanceContext = createContext<Value | null>(null);

export function FinanceProvider({ children }: PropsWithChildren) {
  const [state, dispatch] = useReducer(financeReducer, initialState);

  return (
    <FinanceContext.Provider
      value={{
        snapshot: state.snapshot,
        dispatch,
      }}
    >
      {children}
    </FinanceContext.Provider>
  );
}

export function useFinance() {
  const value = useContext(FinanceContext);

  if (!value) {
    throw new Error("useFinance requires FinanceProvider");
  }

  return value;
}
