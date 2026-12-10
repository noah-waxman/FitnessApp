import { DefaultTheme, Stack, ThemeProvider } from "expo-router";
import { Colors } from "../../../colors";

export default function ProtectedLayout() {
  return (
    <Stack
      screenOptions={{
        headerShown: false,
        contentStyle: { backgroundColor: Colors.background },
      }}
    >
      <Stack.Screen name="index" />
    </Stack>
  );
}
