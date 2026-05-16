import MaterialIcons from "@expo/vector-icons/MaterialIcons";
import { SymbolWeight } from "expo-symbols";
import React from "react";
import { OpaqueColorValue, StyleProp, ViewStyle } from "react-native";

const MAPPING = {
  "house.fill": "home",
  "chart.bar.fill": "bar-chart",
  "photo.fill": "image",
  "star.fill": "star",
  "gearshape.fill": "settings",
  "payments.fill": "payments",
} as Partial<Record<string, string>>;

export interface IconSymbolProps {
  size?: number;
  color?: string | OpaqueColorValue;
  name: keyof typeof MAPPING;
  style?: StyleProp<ViewStyle>;
  weight?: SymbolWeight;
}

export function IconSymbol({ size = 24, color, name, style }: IconSymbolProps) {
  const iconName = MAPPING[name];

  return (
    <MaterialIcons color={color} size={size} name={iconName} style={style} />
  );
}
