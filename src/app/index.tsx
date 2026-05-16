import { Redirect } from "expo-router";

// This file is intentionally empty - routing is handled by _layout.tsx
export default function Index() {
  return <Redirect href="/login" />;
}
