import { View } from "react-native";

import { useTheme } from "@/theme/useTheme";

import type { ViewProps } from "react-native";

export function Card({ style, ...props }: ViewProps) {
  const { colors, radius, spacing } = useTheme();

  return (
    <View
      {...props}
      style={[
        {
          backgroundColor: colors.surface,
          borderRadius: radius.lg,
          padding: spacing.lg,
          gap: spacing.sm,
        },
        style,
      ]}
    />
  );
}
