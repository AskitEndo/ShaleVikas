import React, { useMemo, useState } from "react";
import {
  Alert,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";

import { ThemedText } from "@/components/themed-text";

type Pledge = {
  id: string;
  school: string;
  amount: number;
  donor: string;
};

const initialPledges: Pledge[] = [
  { id: "1", school: "Rural School A", amount: 5000, donor: "Alumni Group 1" },
  { id: "2", school: "Rural School B", amount: 12000, donor: "Alumni Group 2" },
  { id: "3", school: "Rural School C", amount: 8000, donor: "Alumni Group 3" },
];

export default function PledgesScreen() {
  const [pledges, setPledges] = useState<Pledge[]>(initialPledges);
  const [school, setSchool] = useState("Rural School A");
  const [amount, setAmount] = useState("2500");
  const [donor, setDonor] = useState("My Family Fund");

  const totalPledged = useMemo(
    () => pledges.reduce((sum, pledge) => sum + pledge.amount, 0),
    [pledges],
  );

  const addPledge = () => {
    const pledgeAmount = Number(amount);

    if (
      !school.trim() ||
      !donor.trim() ||
      !Number.isFinite(pledgeAmount) ||
      pledgeAmount <= 0
    ) {
      Alert.alert(
        "Invalid pledge",
        "Enter a valid school, donor name, and amount.",
      );
      return;
    }

    setPledges((current) => [
      {
        id: String(Date.now()),
        school: school.trim(),
        amount: pledgeAmount,
        donor: donor.trim(),
      },
      ...current,
    ]);
    setAmount("2500");
    setDonor("My Family Fund");
    Alert.alert("Pledge saved", "Your pledge has been added to the list.");
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.content}>
        <View style={styles.hero}>
          <ThemedText type="title" style={styles.title}>
            Pledge Center
          </ThemedText>
          <ThemedText style={styles.subtitle}>
            Keep track of quick alumni pledges for school needs.
          </ThemedText>
        </View>

        <View style={styles.summaryRow}>
          <View style={styles.summaryCard}>
            <ThemedText style={styles.summaryValue}>
              ₹{totalPledged.toLocaleString()}
            </ThemedText>
            <ThemedText style={styles.summaryLabel}>Total pledged</ThemedText>
          </View>
          <View style={styles.summaryCard}>
            <ThemedText style={styles.summaryValue}>
              {pledges.length}
            </ThemedText>
            <ThemedText style={styles.summaryLabel}>Active pledges</ThemedText>
          </View>
        </View>

        <View style={styles.formCard}>
          <ThemedText style={styles.sectionTitle}>Add a pledge</ThemedText>
          <TextInput
            style={styles.input}
            value={donor}
            onChangeText={setDonor}
            placeholder="Donor / group name"
            placeholderTextColor="#94A3B8"
          />
          <TextInput
            style={styles.input}
            value={school}
            onChangeText={setSchool}
            placeholder="School name"
            placeholderTextColor="#94A3B8"
          />
          <TextInput
            style={styles.input}
            value={amount}
            onChangeText={setAmount}
            keyboardType="numeric"
            placeholder="Amount in rupees"
            placeholderTextColor="#94A3B8"
          />
          <TouchableOpacity style={styles.actionButton} onPress={addPledge}>
            <ThemedText style={styles.actionButtonText}>Add pledge</ThemedText>
          </TouchableOpacity>
        </View>

        <View style={styles.listCard}>
          <ThemedText style={styles.sectionTitle}>Recent pledges</ThemedText>
          {pledges.map((pledge) => (
            <View key={pledge.id} style={styles.pledgeItem}>
              <View>
                <ThemedText style={styles.pledgeDonor}>
                  {pledge.donor}
                </ThemedText>
                <ThemedText style={styles.pledgeSchool}>
                  {pledge.school}
                </ThemedText>
              </View>
              <ThemedText style={styles.pledgeAmount}>
                ₹{pledge.amount.toLocaleString()}
              </ThemedText>
            </View>
          ))}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#F8FAFC" },
  content: { padding: 16, gap: 16 },
  hero: {
    backgroundColor: "#FFFFFF",
    borderRadius: 24,
    padding: 20,
    borderWidth: 1,
    borderColor: "#E2E8F0",
  },
  title: { fontSize: 28, fontWeight: "800", color: "#0F172A", marginBottom: 6 },
  subtitle: { fontSize: 14, color: "#475569", lineHeight: 20 },
  summaryRow: { flexDirection: "row", gap: 12 },
  summaryCard: {
    flex: 1,
    backgroundColor: "#FFFFFF",
    borderRadius: 20,
    padding: 16,
    borderWidth: 1,
    borderColor: "#E2E8F0",
  },
  summaryValue: { fontSize: 22, fontWeight: "800", color: "#2563EB" },
  summaryLabel: { fontSize: 12, color: "#64748B", marginTop: 4 },
  formCard: {
    backgroundColor: "#FFFFFF",
    borderRadius: 24,
    padding: 20,
    borderWidth: 1,
    borderColor: "#E2E8F0",
    gap: 12,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: "700",
    color: "#0F172A",
    marginBottom: 4,
  },
  input: {
    backgroundColor: "#F8FAFC",
    borderWidth: 1,
    borderColor: "#CBD5E1",
    borderRadius: 14,
    paddingHorizontal: 14,
    paddingVertical: 12,
    color: "#0F172A",
    fontSize: 15,
  },
  actionButton: {
    backgroundColor: "#2563EB",
    borderRadius: 14,
    paddingVertical: 14,
    alignItems: "center",
    marginTop: 4,
  },
  actionButtonText: { color: "#FFFFFF", fontWeight: "700", fontSize: 15 },
  listCard: {
    backgroundColor: "#FFFFFF",
    borderRadius: 24,
    padding: 20,
    borderWidth: 1,
    borderColor: "#E2E8F0",
    gap: 12,
  },
  pledgeItem: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: "#E2E8F0",
  },
  pledgeDonor: { fontSize: 15, fontWeight: "700", color: "#0F172A" },
  pledgeSchool: { fontSize: 13, color: "#64748B", marginTop: 2 },
  pledgeAmount: { fontSize: 15, fontWeight: "800", color: "#16A34A" },
});
