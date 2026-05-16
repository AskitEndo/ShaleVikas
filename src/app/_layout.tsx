import { DefaultTheme, ThemeProvider } from "@react-navigation/native";
import { Stack } from "expo-router";
import React from "react";
import { ActivityIndicator, View } from "react-native";
import { Platform } from "react-native";

import { AuthProvider, useAuth } from "@/context/auth-context";
import { Colors } from "@/constants/Colors";

function RootLayoutNav() {
  const { isLoggedIn, isReady } = useAuth();

  if (!isReady) {
    return (
      <View
        style={{
          flex: 1,
          alignItems: "center",
          justifyContent: "center",
          backgroundColor: Colors.light.background,
        }}
      >
        <ActivityIndicator size="large" color={Colors.light.tint} />
      </View>
    );
  }

  return (
    <ThemeProvider
      value={{
        ...DefaultTheme,
        dark: false,
        fonts: {
          regular: {
            fontFamily: Platform.select({
              ios: "System",
              android: "sans-serif",
              default: "System",
            }),
            fontWeight: "400",
          },
          medium: {
            fontFamily: Platform.select({
              ios: "System",
              android: "sans-serif-medium",
              default: "System",
            }),
            fontWeight: "500",
          },
          bold: {
            fontFamily: Platform.select({
              ios: "System",
              android: "sans-serif-medium",
              default: "System",
            }),
            fontWeight: "700",
          },
          heavy: {
            fontFamily: Platform.select({
              ios: "System",
              android: "sans-serif-black",
              default: "System",
            }),
            fontWeight: "900",
          },
        },
        colors: {
          ...DefaultTheme.colors,
          primary: Colors.light.tint,
          background: Colors.light.background,
          card: "#FFFFFF",
          text: Colors.light.text,
          border: "#E2E8F0",
          notification: Colors.light.tint,
        },
      }}
    >
      <Stack>
        {isLoggedIn ? (
          <Stack.Screen
            name="(tabs)"
            options={{
              headerShown: false,
            }}
          />
        ) : (
          <Stack.Screen
            name="login"
            options={{
              headerShown: false,
              animationEnabled: false,
            }}
          />
        )}
      </Stack>
    </ThemeProvider>
  );
}

export default function RootLayout() {
  return (
    <AuthProvider>
      <RootLayoutNav />
    </AuthProvider>
  );
}
