import { Stack, Redirect } from "expo-router";
import { useState } from "react";

export default function RootLayout() {
  // TEMP: replace later with real auth logic
  const isLoggedIn = false;

  if (!isLoggedIn) {
    return <Redirect href="/(auth)/login" />;
  }

  return (
    <Stack screenOptions={{ headerShown: false }}>
      <Stack.Screen name="(tabs)" />
    </Stack>
  );
}
