import { Pressable } from "react-native";

import { AppText } from "./AppText";
import { useTheme } from "@/theme/useTheme";

interface ButtonProps {
  label: string;
  onPress: () => void;
  disabled?: boolean;
}

export function Button({ label, onPress, disabled = false }: ButtonProps) {
  const { colors, radius, spacing } = useTheme();

  return (
    <Pressable
      accessibilityRole="button"
      accessibilityState={{ disabled }}
      disabled={disabled}
      onPress={onPress}
      style={({ pressed }) => ({
        alignItems: "center",
        justifyContent: "center",

        minHeight: 48,
        padding: spacing.md,

        borderRadius: radius.md,
        backgroundColor: colors.primary,

        opacity: disabled ? 0.5 : pressed ? 0.8 : 1,
      })}
    >
      <AppText variant="label" color="onPrimary">
        {label}
      </AppText>
    </Pressable>
  );
}
