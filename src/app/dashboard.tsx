import React, { useState, useEffect } from "react";
import {
  StyleSheet,
  ScrollView,
  SafeAreaView,
  View,
  TouchableOpacity,
  RefreshControl,
} from "react-native";
import { useRouter } from "expo-router";
import { ThemedText } from "@/components/themed-text";
import { ThemedView } from "@/components/themed-view";

interface Need {
  id: string;
  title: string;
  school: string;
  cost: number;
  priority: "High" | "Medium" | "Low";
  status: "Pending" | "In Progress" | "Completed";
  progress: number;
}

const generateMockNeeds = (): Need[] => {
  const statuses: Array<"Pending" | "In Progress" | "Completed"> = [
    "Pending",
    "In Progress",
    "Completed",
  ];
  const priorities: Array<"High" | "Medium" | "Low"> = [
    "High",
    "Medium",
    "Low",
  ];

  const needs: Need[] = [
    {
      id: "1",
      title: "5 Classroom benches needed",
      school: "Rural School A",
      cost: 15000,
      priority: priorities[Math.floor(Math.random() * 3)],
      status: statuses[Math.floor(Math.random() * 3)],
      progress: Math.floor(Math.random() * 100),
    },
    {
      id: "2",
      title: "Toilet renovation required",
      school: "Rural School B",
      cost: 50000,
      priority: priorities[Math.floor(Math.random() * 3)],
      status: statuses[Math.floor(Math.random() * 3)],
      progress: Math.floor(Math.random() * 100),
    },
    {
      id: "3",
      title: "Roof leakage repair",
      school: "Rural School C",
      cost: 75000,
      priority: priorities[Math.floor(Math.random() * 3)],
      status: statuses[Math.floor(Math.random() * 3)],
      progress: Math.floor(Math.random() * 100),
    },
    {
      id: "4",
      title: "Classroom wall painting",
      school: "Rural School A",
      cost: 20000,
      priority: priorities[Math.floor(Math.random() * 3)],
      status: statuses[Math.floor(Math.random() * 3)],
      progress: Math.floor(Math.random() * 100),
    },
    {
      id: "5",
      title: "Drinking water facility repair",
      school: "Rural School D",
      cost: 30000,
      priority: priorities[Math.floor(Math.random() * 3)],
      status: statuses[Math.floor(Math.random() * 3)],
      progress: Math.floor(Math.random() * 100),
    },
  ];
  return needs;
};

const getPriorityColor = (priority: string) => {
  switch (priority) {
    case "High":
      return "#FF3B30";
    case "Medium":
      return "#FF9500";
    case "Low":
      return "#34C759";
    default:
      return "#999";
  }
};

const getStatusColor = (status: string) => {
  switch (status) {
    case "Completed":
      return "#34C759";
    case "In Progress":
      return "#007AFF";
    case "Pending":
      return "#FF9500";
    default:
      return "#999";
  }
};

export default function DashboardScreen() {
  const [needs, setNeeds] = useState<Need[]>([]);
  const [refreshing, setRefreshing] = useState(false);
  const router = useRouter();

  useEffect(() => {
    setNeeds(generateMockNeeds());
  }, []);

  const onRefresh = () => {
    setRefreshing(true);
    setTimeout(() => {
      setNeeds(generateMockNeeds());
      setRefreshing(false);
    }, 1000);
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
        }
      >
        <ThemedView style={styles.header}>
          <ThemedText type="title" style={styles.title}>
            School Needs Dashboard
          </ThemedText>
          <ThemedText style={styles.subtitle}>
            Help schools with infrastructure needs
          </ThemedText>
        </ThemedView>

        <View style={styles.statsContainer}>
          <View style={styles.statBox}>
            <ThemedText style={styles.statNumber}>{needs.length}</ThemedText>
            <ThemedText style={styles.statLabel}>Total Needs</ThemedText>
          </View>
          <View style={styles.statBox}>
            <ThemedText style={styles.statNumber}>
              {needs.filter((n) => n.status === "Completed").length}
            </ThemedText>
            <ThemedText style={styles.statLabel}>Completed</ThemedText>
          </View>
          <View style={styles.statBox}>
            <ThemedText style={styles.statNumber}>
              {needs.filter((n) => n.priority === "High").length}
            </ThemedText>
            <ThemedText style={styles.statLabel}>Urgent</ThemedText>
          </View>
        </View>

        <View style={styles.needsContainer}>
          {needs.map((need) => (
            <View key={need.id} style={styles.needCard}>
              <View style={styles.cardHeader}>
                <ThemedText style={styles.needTitle}>{need.title}</ThemedText>
                <View
                  style={[
                    styles.priorityBadge,
                    { backgroundColor: getPriorityColor(need.priority) },
                  ]}
                >
                  <ThemedText style={styles.priorityText}>
                    {need.priority}
                  </ThemedText>
                </View>
              </View>

              <ThemedText style={styles.schoolName}>{need.school}</ThemedText>

              <View style={styles.detailRow}>
                <ThemedText style={styles.label}>Cost Estimate:</ThemedText>
                <ThemedText style={styles.value}>₹{need.cost}</ThemedText>
              </View>

              <View style={styles.detailRow}>
                <ThemedText style={styles.label}>Status:</ThemedText>
                <View
                  style={[
                    styles.statusBadge,
                    { backgroundColor: getStatusColor(need.status) },
                  ]}
                >
                  <ThemedText style={styles.statusText}>
                    {need.status}
                  </ThemedText>
                </View>
              </View>

              <View style={styles.progressSection}>
                <View style={styles.progressHeader}>
                  <ThemedText style={styles.progressLabel}>
                    Collection Progress
                  </ThemedText>
                  <ThemedText style={styles.progressPercent}>
                    {need.progress}%
                  </ThemedText>
                </View>
                <View style={styles.progressBar}>
                  <View
                    style={[
                      styles.progressFill,
                      { width: `${need.progress}%` },
                    ]}
                  />
                </View>
              </View>

              <TouchableOpacity
                style={styles.pledgeButton}
                onPress={() => router.push("/pledges")}
              >
                <ThemedText style={styles.pledgeButtonText}>
                  Pledge Support
                </ThemedText>
              </TouchableOpacity>
            </View>
          ))}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    padding: 16,
    paddingTop: 20,
  },
  title: {
    fontSize: 24,
    fontWeight: "bold",
    marginBottom: 4,
  },
  subtitle: {
    fontSize: 14,
    opacity: 0.7,
  },
  statsContainer: {
    flexDirection: "row",
    paddingHorizontal: 16,
    gap: 10,
    marginBottom: 20,
  },
  statBox: {
    flex: 1,
    backgroundColor: "#007AFF",
    borderRadius: 8,
    padding: 12,
    alignItems: "center",
  },
  statNumber: {
    fontSize: 20,
    fontWeight: "bold",
    color: "#fff",
  },
  statLabel: {
    fontSize: 12,
    color: "#fff",
    opacity: 0.9,
    marginTop: 4,
  },
  needsContainer: {
    paddingHorizontal: 16,
    paddingBottom: 20,
    gap: 16,
  },
  needCard: {
    backgroundColor: "#f5f5f5",
    borderRadius: 12,
    padding: 16,
    borderWidth: 1,
    borderColor: "#e0e0e0",
  },
  cardHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
    marginBottom: 8,
    gap: 10,
  },
  needTitle: {
    fontSize: 14,
    fontWeight: "600",
    flex: 1,
  },
  priorityBadge: {
    paddingVertical: 4,
    paddingHorizontal: 8,
    borderRadius: 6,
  },
  priorityText: {
    color: "#fff",
    fontSize: 11,
    fontWeight: "600",
  },
  schoolName: {
    fontSize: 12,
    opacity: 0.7,
    marginBottom: 12,
  },
  detailRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 8,
  },
  label: {
    fontSize: 12,
    fontWeight: "600",
  },
  value: {
    fontSize: 12,
    fontWeight: "700",
  },
  statusBadge: {
    paddingVertical: 4,
    paddingHorizontal: 10,
    borderRadius: 6,
  },
  statusText: {
    color: "#fff",
    fontSize: 11,
    fontWeight: "600",
  },
  progressSection: {
    marginTop: 12,
    paddingTop: 12,
    borderTopWidth: 1,
    borderTopColor: "#ddd",
  },
  progressHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 8,
  },
  progressLabel: {
    fontSize: 12,
    fontWeight: "600",
  },
  progressPercent: {
    fontSize: 12,
    fontWeight: "700",
    color: "#007AFF",
  },
  progressBar: {
    height: 6,
    backgroundColor: "#ddd",
    borderRadius: 3,
    overflow: "hidden",
  },
  progressFill: {
    height: "100%",
    backgroundColor: "#34C759",
  },
  pledgeButton: {
    marginTop: 12,
    paddingVertical: 10,
    paddingHorizontal: 16,
    backgroundColor: "#007AFF",
    borderRadius: 8,
    alignItems: "center",
  },
  pledgeButtonText: {
    color: "#fff",
    fontSize: 13,
    fontWeight: "600",
  },
});
