import { Text } from "react-native";

import { useTheme } from "@/theme/useTheme";

import type { TextProps } from "react-native";
import type { Colors } from "@/theme/colors";
import type { TypographyVariant } from "@/theme/typography";

interface AppTextProps extends TextProps {
  variant?: TypographyVariant;
  color?: keyof Colors;
}

export function AppText({ variant = "body", color = "text", style, ...props }: AppTextProps) {
  const theme = useTheme();

  return (
    <Text {...props} style={[theme.typography[variant], { color: theme.colors[color] }, style]} />
  );
}
