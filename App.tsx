import { StatusBar } from "expo-status-bar";
import { StyleSheet, View } from "react-native";

import { AppText } from "@/components/ui/AppText";
import { Screen } from "@/components/ui/Screen";
import { ThemeProvider } from "@/theme/ThemeProvider";
import { useTheme } from "@/theme/useTheme";

export default function App() {
  return (
    <ThemeProvider>
      <ThemePreview />
      <StatusBar style="auto" />
    </ThemeProvider>
  );
}

function ThemePreview() {
  const theme = useTheme();

  return (
    <Screen style={styles.screen}>
      <AppText variant="display">
        middle
        <AppText variant="display" color="primary">
          .
        </AppText>
      </AppText>

      <View
        style={{
          backgroundColor: theme.colors.surface,
          borderRadius: theme.radius.lg,
          padding: theme.spacing.lg,
          gap: theme.spacing.sm,
          marginTop: theme.spacing.xl,
        }}
      >
        <AppText variant="caption" color="textSecondary">
          Available to spend
        </AppText>

        <AppText variant="heading1">$1,305.51</AppText>

        <AppText variant="bodyMedium" color="success">
          +$250.00
        </AppText>

        <AppText variant="bodyMedium" color="error">
          -$49.99
        </AppText>
      </View>

      <AppText variant="caption" color="textSecondary" style={{ marginTop: theme.spacing.md }}>
        Current theme: {theme.mode}
      </AppText>
    </Screen>
  );
}

const styles = StyleSheet.create({
  screen: {
    justifyContent: "center",
  },
});
