import { useState } from "react";
import { Keyboard, ScrollView, TextInput } from "react-native";

import { AppText } from "@/components/ui/AppText";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { Screen } from "@/components/ui/Screen";

import { useFinance } from "@/features/finance/FinanceProvider";
import { selectUnlinked } from "@/features/finance/financeReducer";
import { parseAmount } from "@/features/finance/parseAmount";

import { useTheme } from "@/theme/useTheme";
import { formatUsd } from "@/utils/formatUsd";

export default function Planning() {
  const { snapshot, dispatch } = useFinance();

  const { colors, spacing, radius } = useTheme();

  const [label, setLabel] = useState("");
  const [text, setText] = useState("");

  const amount = parseAmount(text);

  const disabled = !label.trim() || amount === null;

  const field = {
    color: colors.text,
    backgroundColor: colors.background,
    borderRadius: radius.sm,
    padding: spacing.md,
  };

  function add(kind: "savings" | "purchase") {
    if (!label.trim() || amount === null) {
      return;
    }

    dispatch({
      type: "add",
      kind,
      label,
      amount,
    });

    setLabel("");
    setText("");

    Keyboard.dismiss();
  }

  return (
    <Screen>
      <ScrollView
        automaticallyAdjustKeyboardInsets
        keyboardShouldPersistTaps="handled"
        contentContainerStyle={{
          paddingVertical: spacing.lg,
          gap: spacing.md,
        }}
      >
        <AppText variant="heading1">Planning</AppText>

        <AppText color="textSecondary">Demo only. Changes reset on reload.</AppText>

        <Card>
          <AppText>Label</AppText>

          <TextInput
            accessibilityLabel="Label"
            style={field}
            value={label}
            onChangeText={setLabel}
          />

          <AppText>Amount (USD)</AppText>

          <TextInput
            accessibilityLabel="Amount in dollars"
            style={field}
            value={text}
            onChangeText={setText}
            keyboardType="decimal-pad"
          />

          {text !== "" && amount === null && (
            <AppText color="error">
              Enter a positive amount like 19.99, without a currency symbol or grouping.
            </AppText>
          )}

          <Button label="Set aside savings" disabled={disabled} onPress={() => add("savings")} />

          <Button label="Plan purchase" disabled={disabled} onPress={() => add("purchase")} />
        </Card>

        <AppText variant="heading2">Unlinked reserves</AppText>

        {selectUnlinked(snapshot).map((reserve) => (
          <Card key={reserve.id}>
            <AppText>
              {reserve.label} · {formatUsd(reserve.amount)}
            </AppText>

            {reserve.kind === "purchase" && (
              <Button
                label="Simulate purchase"
                onPress={() =>
                  dispatch({
                    type: "buy",
                    id: reserve.id,
                  })
                }
              />
            )}

            <Button
              label="Release reserve"
              onPress={() =>
                dispatch({
                  type: "remove",
                  id: reserve.id,
                })
              }
            />
          </Card>
        ))}
      </ScrollView>
    </Screen>
  );
}
