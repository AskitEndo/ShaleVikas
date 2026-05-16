import { useSafeAreaInsets } from "react-native-safe-area-context";
import React from "react";
import { Platform, StyleSheet, View } from "react-native";
import { useColorScheme } from "@/hooks/use-color-scheme";
import { Colors } from "@/constants/Colors";

export default function TabBarBackground() {
  const { bottom } = useSafeAreaInsets();
  const colorScheme = useColorScheme();

  return (
    <View
      style={[
        styles.background,
        {
          backgroundColor: Colors[colorScheme ?? "light"].background,
          paddingBottom: bottom,
        },
      ]}
    />
  );
}

const styles = StyleSheet.create({
  background: {
    flex: 1,
    backgroundColor: "#fff",
  },
});
