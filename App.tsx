import { StatusBar } from "expo-status-bar";
import { StyleSheet, Text, View } from "react-native";
import ScreenWrapper from "./components/screen-wrappers/ScreenWrapper";

export default function App() {
  return (
    <ScreenWrapper center gap={10}>
      <Text>Open up App.tsx to start working on your app!</Text>
      <Text>Testando wrapper</Text>
      <StatusBar style="dark" />
    </ScreenWrapper>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
    alignItems: "center",
    justifyContent: "center",
  },
});
