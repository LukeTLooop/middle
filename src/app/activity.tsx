import { ActivityIndicator, ScrollView } from "react-native";

import { AppText } from "@/components/ui/AppText";
import { Card } from "@/components/ui/Card";
import { Screen } from "@/components/ui/Screen";

import { useTheme } from "@/theme/useTheme";

export default function Activity() {
  const { colors, spacing } = useTheme();

  const loading = false;

  return (
    <Screen>
      <ScrollView
        contentContainerStyle={{
          paddingVertical: spacing.lg,
          gap: spacing.lg,
        }}
      >
        <AppText accessibilityRole="header" variant="heading1">
          Activity
        </AppText>

        <Card>
          {loading ? (
            <ActivityIndicator
              color={colors.accentText}
              accessibilityLabel="Loading transactions"
            />
          ) : (
            <AppText color="textSecondary">No transactions yet.</AppText>
          )}
        </Card>
      </ScrollView>
    </Screen>
  );
}
