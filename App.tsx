import { StatusBar } from "expo-status-bar";
import { StyleSheet, Text, useColorScheme, View } from "react-native";

export default function App() {
  const isDark = useColorScheme() === "dark";

  const backgroundColor = isDark ? "#000" : "#fff";
  const color = isDark ? "#fff" : "#000";

  return (
    <View style={[styles.container, { backgroundColor }]}>
      <Text style={{ color }}>
        middle<Text style={{ color: "#FF731A" }}>.</Text>
      </Text>
      <StatusBar style="auto" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
  },
});
