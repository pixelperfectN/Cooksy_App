import { Stack } from "expo-router";
import { RecipeProvider } from "./context/RecipeContext";
import { ThemeProvider } from "./context/ThemeContext"; // ✅ ADDED

import {
  useFonts,
  Poppins_400Regular,
  Poppins_500Medium,
  Poppins_600SemiBold,
  Poppins_700Bold,
} from "@expo-google-fonts/poppins";

import { View, ActivityIndicator } from "react-native";

export default function RootLayout() {
  const [fontsLoaded] = useFonts({
    Poppins_400Regular,
    Poppins_500Medium,
    Poppins_600SemiBold,
    Poppins_700Bold,
  });

  // 🔥 WAIT UNTIL FONTS LOAD
  if (!fontsLoaded) {
    return (
      <View
        style={{
          flex: 1,
          justifyContent: "center",
          alignItems: "center",
          backgroundColor: "#F7F5F3",
        }}
      >
        <ActivityIndicator size="large" color="#C0392B" />
      </View>
    );
  }

  return (
    <ThemeProvider> {/* ✅ ADDED */}
      <RecipeProvider>
        <Stack screenOptions={{ headerShown: false }}>
          <Stack.Screen name="index" />
          <Stack.Screen name="login" />
          <Stack.Screen name="signup" />
          <Stack.Screen name="(tabs)" />
        </Stack>
      </RecipeProvider>
    </ThemeProvider>
  );
}