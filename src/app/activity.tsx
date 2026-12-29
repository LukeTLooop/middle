import { ScrollView } from "react-native";

import { AppText } from "@/components/ui/AppText";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { Screen } from "@/components/ui/Screen";

import { useFinance } from "@/features/finance/FinanceProvider";
import { useTheme } from "@/theme/useTheme";

import { formatUsd } from "@/utils/formatUsd";

export default function Activity() {
  const { spacing } = useTheme();
  const { snapshot, dispatch } = useFinance();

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

        {snapshot.transactions.length === 0 && <AppText>No transactions yet.</AppText>}

        {snapshot.transactions.map((tx) => (
          <Card key={tx.id}>
            <AppText>
              {tx.label} · {formatUsd(tx.amount)}
            </AppText>

            <AppText color="textSecondary">{tx.status}</AppText>

            {tx.status === "pending" && (
              <Button
                label="Simulate posting"
                onPress={() =>
                  dispatch({
                    type: "post",
                    id: tx.id,
                  })
                }
              />
            )}
          </Card>
        ))}
      </ScrollView>
    </Screen>
  );
}
