import React, { useEffect, useState } from "react";
import {
  StyleSheet,
  TextInput,
  TouchableOpacity,
  View,
  SafeAreaView,
} from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import { useRouter } from "expo-router";
import { ThemedText } from "@/components/themed-text";
import { useAuth } from "@/context/auth-context";

export default function LoginScreen() {
  const [username, setUsername] = useState("1234567890");
  const [password, setPassword] = useState("9876543210");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const router = useRouter();

  const { login, isLoggedIn } = useAuth();

  useEffect(() => {
    if (isLoggedIn) {
      router.replace("/dashboard");
    }
  }, [isLoggedIn, router]);

  const handleLogin = async () => {
    setError("");

    if (!username || !password) {
      setError("Please enter both username and password");
      return;
    }

    if (username.length !== 10 || password.length !== 10) {
      setError("Username and password must be exactly 10 digits");
      return;
    }

    setLoading(true);

    // Simulate network delay
    setTimeout(() => {
      try {
        const success = login(username, password);
        if (success) {
          console.log("Login successful!");
          router.replace("/dashboard");
        } else {
          setError("Login failed. Invalid credentials.");
        }
      } catch (err) {
        setError("An error occurred. Please try again.");
      }
      setLoading(false);
    }, 500);
  };

  const handleDemo = () => {
    setUsername("1234567890");
    setPassword("9876543210");
    login("1234567890", "9876543210");
    router.replace("/dashboard");
  };

  return (
    <SafeAreaView style={styles.container}>
      <LinearGradient
        colors={["#F8FAFC", "#E0F2FE", "#DBEAFE"]}
        style={styles.gradient}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
      >
        <View style={styles.content}>
          {/* Header */}
          <View style={styles.header}>
            <ThemedText style={styles.icon}>🏫</ThemedText>
            <ThemedText style={styles.title}>Shaale-Vikas</ThemedText>
            <ThemedText style={styles.subtitle}>
              School-Alumni Bridge
            </ThemedText>
            <ThemedText style={styles.description}>
              Empowering Rural Schools Through Alumni Support
            </ThemedText>
          </View>

          {/* Form */}
          <View style={styles.formContainer}>
            {/* Error Message */}
            {error && <ThemedText style={styles.errorText}>{error}</ThemedText>}

            {/* Username Input */}
            <View style={styles.inputGroup}>
              <ThemedText style={styles.label}>
                👤 Username (10 digits)
              </ThemedText>
              <TextInput
                style={styles.input}
                placeholder="1234567890"
                placeholderTextColor="rgba(255,255,255,0.5)"
                value={username}
                onChangeText={setUsername}
                keyboardType="numeric"
                maxLength={10}
                editable={!loading}
                selectionColor="#fff"
              />
              <ThemedText style={styles.counter}>
                {username.length}/10
              </ThemedText>
            </View>

            {/* Password Input */}
            <View style={styles.inputGroup}>
              <ThemedText style={styles.label}>
                🔐 Password (10 digits)
              </ThemedText>
              <TextInput
                style={styles.input}
                placeholder="9876543210"
                placeholderTextColor="rgba(255,255,255,0.5)"
                value={password}
                onChangeText={setPassword}
                keyboardType="numeric"
                secureTextEntry
                maxLength={10}
                editable={!loading}
                selectionColor="#fff"
              />
              <ThemedText style={styles.counter}>
                {password.length}/10
              </ThemedText>
            </View>

            {/* Login Button */}
            <TouchableOpacity
              style={[styles.loginButton, loading && styles.buttonDisabled]}
              onPress={handleLogin}
              disabled={loading}
            >
              <ThemedText style={styles.loginButtonText}>
                {loading ? "⏳ Logging in..." : "🚀 Login"}
              </ThemedText>
            </TouchableOpacity>

            {/* Demo Button */}
            <TouchableOpacity
              style={styles.demoButton}
              onPress={handleDemo}
              disabled={loading}
            >
              <ThemedText style={styles.demoButtonText}>
                📋 Use Demo Credentials
              </ThemedText>
            </TouchableOpacity>
          </View>

          {/* Footer */}
          <View style={styles.footer}>
            <ThemedText style={styles.footerTitle}>Demo Access</ThemedText>
            <View style={styles.credentialBox}>
              <ThemedText style={styles.credentialLabel}>Username:</ThemedText>
              <ThemedText style={styles.credentialValue}>1234567890</ThemedText>
            </View>
            <View style={styles.credentialBox}>
              <ThemedText style={styles.credentialLabel}>Password:</ThemedText>
              <ThemedText style={styles.credentialValue}>9876543210</ThemedText>
            </View>
          </View>
        </View>
      </LinearGradient>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  gradient: {
    flex: 1,
  },
  content: {
    flex: 1,
    justifyContent: "space-between",
    paddingHorizontal: 24,
    paddingVertical: 40,
  },
  header: {
    alignItems: "center",
    marginTop: 20,
  },
  icon: {
    fontSize: 60,
    marginBottom: 16,
  },
  title: {
    fontSize: 36,
    fontWeight: "800",
    color: "#0F172A",
    marginBottom: 8,
    letterSpacing: 0.5,
  },
  subtitle: {
    fontSize: 18,
    fontWeight: "600",
    color: "#334155",
    marginBottom: 12,
  },
  description: {
    fontSize: 14,
    color: "#475569",
    textAlign: "center",
  },
  formContainer: {
    backgroundColor: "rgba(255,255,255,0.92)",
    borderRadius: 24,
    padding: 24,
    borderWidth: 1,
    borderColor: "#E2E8F0",
    shadowColor: "#0F172A",
    shadowOffset: { width: 0, height: 12 },
    shadowOpacity: 0.08,
    shadowRadius: 24,
    elevation: 6,
  },
  inputGroup: {
    marginBottom: 20,
  },
  label: {
    fontSize: 14,
    fontWeight: "600",
    color: "#1E293B",
    marginBottom: 8,
  },
  input: {
    backgroundColor: "#FFFFFF",
    borderRadius: 12,
    paddingHorizontal: 16,
    paddingVertical: 14,
    color: "#0F172A",
    fontSize: 16,
    fontWeight: "600",
    marginBottom: 8,
    borderWidth: 1,
    borderColor: "#CBD5E1",
  },
  counter: {
    fontSize: 12,
    color: "#64748B",
    textAlign: "right",
  },
  loginButton: {
    backgroundColor: "#fff",
    borderRadius: 12,
    paddingVertical: 14,
    paddingHorizontal: 24,
    alignItems: "center",
    marginBottom: 12,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 8,
  },
  loginButtonText: {
    fontSize: 16,
    fontWeight: "700",
    color: "#667eea",
  },
  demoButton: {
    backgroundColor: "rgba(255,255,255,0.7)",
    borderRadius: 12,
    paddingVertical: 12,
    paddingHorizontal: 24,
    alignItems: "center",
    borderWidth: 2,
    borderColor: "#93C5FD",
  },
  demoButtonText: {
    fontSize: 14,
    fontWeight: "600",
    color: "#1D4ED8",
  },
  buttonDisabled: {
    opacity: 0.6,
  },
  errorText: {
    color: "#B91C1C",
    fontSize: 14,
    fontWeight: "600",
    marginBottom: 16,
    textAlign: "center",
    backgroundColor: "#FEE2E2",
    paddingVertical: 10,
    paddingHorizontal: 12,
    borderRadius: 8,
  },
  footer: {
    backgroundColor: "rgba(255,255,255,0.82)",
    borderRadius: 16,
    padding: 16,
    marginTop: 20,
    borderWidth: 1,
    borderColor: "#E2E8F0",
  },
  footerTitle: {
    fontSize: 14,
    fontWeight: "700",
    color: "#0F172A",
    marginBottom: 12,
    textAlign: "center",
  },
  credentialBox: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 8,
    paddingHorizontal: 8,
  },
  credentialLabel: {
    fontSize: 12,
    fontWeight: "600",
    color: "#475569",
  },
  credentialValue: {
    fontSize: 12,
    fontWeight: "700",
    color: "#0F172A",
    letterSpacing: 1,
  },
});
