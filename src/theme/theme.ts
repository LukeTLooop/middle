import { darkColors, lightColors } from "./colors";
import { radius, spacing } from "./spacing";
import { typography } from "./typography";

import type { Colors } from "./colors";

export type ThemeMode = "light" | "dark";

export interface Theme {
  mode: ThemeMode;
  colors: Colors;
  spacing: typeof spacing;
  radius: typeof radius;
  typography: typeof typography;
}

const sharedTheme = {
  spacing,
  radius,
  typography,
};

export const themes = {
  light: {
    ...sharedTheme,
    mode: "light" as const,
    colors: lightColors,
  },

  dark: {
    ...sharedTheme,
    mode: "dark" as const,
    colors: darkColors,
  },
} as const satisfies Record<ThemeMode, Theme>;
