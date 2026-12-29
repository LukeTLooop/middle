import { Tabs } from "expo-router";
import { StatusBar } from "expo-status-bar";
import { SymbolView } from "expo-symbols";

import { ThemeProvider } from "@/theme/ThemeProvider";
import { useTheme } from "@/theme/useTheme";

import { FinanceProvider } from "@/features/finance/FinanceProvider";

export default function RootLayout() {
  return (
    <ThemeProvider>
      <FinanceProvider>
        <MainTabs />
      </FinanceProvider>

      <StatusBar style="auto" />
    </ThemeProvider>
  );
}

function MainTabs() {
  const { colors } = useTheme();

  return (
    <Tabs
      screenOptions={{
        headerShown: false,

        tabBarActiveTintColor: colors.accentText,
        tabBarInactiveTintColor: colors.textSecondary,

        tabBarStyle: {
          backgroundColor: colors.surface,
          borderTopColor: colors.border,
        },

        sceneStyle: {
          backgroundColor: colors.background,
        },
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          title: "Overview",
          tabBarIcon: ({ color, size }) => (
            <SymbolView name="house.fill" tintColor={color} size={size} />
          ),
        }}
      />

      <Tabs.Screen
        name="activity"
        options={{
          title: "Activity",
          tabBarIcon: ({ color, size }) => (
            <SymbolView name="list.bullet" tintColor={color} size={size} />
          ),
        }}
      />

      <Tabs.Screen
        name="planning"
        options={{
          title: "Planning",

          tabBarIcon: ({ color, size }) => (
            <SymbolView name="calendar" tintColor={color} size={size} />
          ),
        }}
      />
    </Tabs>
  );
}
