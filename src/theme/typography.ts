import type { TextStyle } from "react-native";

export const typography = {
  display: {
    fontSize: 44,
    lineHeight: 52,
    fontWeight: "700",
    letterSpacing: -1.5,
  },

  heading1: {
    fontSize: 32,
    lineHeight: 40,
    fontWeight: "700",
    letterSpacing: -0.8,
  },

  heading2: {
    fontSize: 24,
    lineHeight: 32,
    fontWeight: "600",
    letterSpacing: -0.4,
  },

  heading3: {
    fontSize: 20,
    lineHeight: 28,
    fontWeight: "600",
  },

  body: {
    fontSize: 16,
    lineHeight: 24,
    fontWeight: "400",
  },

  bodyMedium: {
    fontSize: 16,
    lineHeight: 24,
    fontWeight: "500",
  },

  caption: {
    fontSize: 13,
    lineHeight: 18,
    fontWeight: "400",
  },

  label: {
    fontSize: 14,
    lineHeight: 20,
    fontWeight: "600",
  },
} as const satisfies Record<string, TextStyle>;

export type TypographyVariant = keyof typeof typography;
