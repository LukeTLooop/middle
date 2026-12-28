import { createContext } from "react";
import { useColorScheme } from "react-native";

import { themes } from "./theme";

import type { PropsWithChildren } from "react";
import type { Theme } from "./theme";

export const ThemeContext = createContext<Theme | undefined>(undefined);

export function ThemeProvider({ children }: PropsWithChildren) {
  const systemScheme = useColorScheme();
  const theme = systemScheme === "dark" ? themes.dark : themes.light;

  return <ThemeContext.Provider value={theme}>{children}</ThemeContext.Provider>;
}
