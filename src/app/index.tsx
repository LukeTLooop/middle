import { router } from "expo-router";
import { ScrollView } from "react-native";

import { AppText } from "@/components/ui/AppText";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { Screen } from "@/components/ui/Screen";

import { useTheme } from "@/theme/useTheme";
import { formatUsd } from "@/utils/formatUsd";

import { calculateAvailable } from "@/features/finance/calculateAvailable";
import { useFinance } from "@/features/finance/FinanceProvider";

export default function Overview() {
  const { spacing } = useTheme();
  const { snapshot } = useFinance();

  const summary = calculateAvailable(snapshot);

  return (
    <Screen>
      <ScrollView
        contentContainerStyle={{
          paddingVertical: spacing.lg,
          gap: spacing.lg,
        }}
      >
        <AppText accessibilityRole="header" variant="heading1">
          middle
          <AppText variant="heading1" color="primary">
            .
          </AppText>
        </AppText>

        <Card>
          <AppText color="textSecondary">Available to spend - Demo</AppText>

          <AppText variant="display" style={{ fontVariant: ["tabular-nums"] }}>
            {formatUsd(summary.available)}
          </AppText>

          <AppText>Posted balance: {formatUsd(summary.balance)}</AppText>

          <AppText>Less pending debits: {formatUsd(summary.pending)}</AppText>

          <AppText>Less remaining reserves: {formatUsd(summary.reserved)}</AppText>
        </Card>

        <Button label="View activity" onPress={() => router.navigate("/activity")} />
      </ScrollView>
    </Screen>
  );
}
