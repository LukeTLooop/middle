import { StyleSheet, View } from "react-native";

import { useTheme } from "@/theme/useTheme";

import type { ViewProps } from "react-native";

interface ScreenProps extends ViewProps {
  padded?: boolean;
}

export function Screen({ padded = true, style, ...props }: ScreenProps) {
  const theme = useTheme();

  return (
    <View
      {...props}
      style={[
        styles.container,
        {
          backgroundColor: theme.colors.background,
          paddingHorizontal: padded ? theme.spacing.lg : 0,
        },
        style,
      ]}
    />
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
});
