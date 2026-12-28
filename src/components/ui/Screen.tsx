import { StyleSheet } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import { useTheme } from "@/theme/useTheme";

import type { ViewProps } from "react-native";

interface ScreenProps extends ViewProps {
  padded?: boolean;
}

export function Screen({ padded = true, style, ...props }: ScreenProps) {
  const theme = useTheme();

  return (
    <SafeAreaView
      edges={["top", "left", "right"]}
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
