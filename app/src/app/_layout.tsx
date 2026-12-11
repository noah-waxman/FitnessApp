import { DefaultTheme, Stack, ThemeProvider } from "expo-router";
import { SessionProvider, useSession } from "../../AuthContext";
import { SafeAreaProvider } from "react-native-safe-area-context";
import { Colors } from "../../colors";
import { View } from "react-native";
import { KeyboardProvider } from "react-native-keyboard-controller";

export default function Root() {
  return (
    <SessionProvider>
      <RootLayout />
    </SessionProvider>
  );
}

function RootLayout() {
  const { isAuthenticated, isLoading } = useSession();
  if (isLoading) return null;

  return (
    <KeyboardProvider>
      <SafeAreaProvider>
        <View style={{ flex: 1, backgroundColor: Colors.background }}>
          <Stack
            screenOptions={{
              headerShown: false,
              contentStyle: { backgroundColor: Colors.background },
            }}
          >
            <Stack.Protected guard={!!isAuthenticated}>
              <Stack.Screen name="(protected)" />
            </Stack.Protected>
            <Stack.Protected guard={!isAuthenticated}>
              <Stack.Screen name="index" />
              <Stack.Screen name="create-account" />
              <Stack.Screen name="login-account" />
            </Stack.Protected>
          </Stack>
        </View>
      </SafeAreaProvider>
    </KeyboardProvider>
  );
}
