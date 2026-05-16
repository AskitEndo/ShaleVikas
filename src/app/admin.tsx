import React, { useState } from "react";
import {
  StyleSheet,
  ScrollView,
  SafeAreaView,
  View,
  TextInput,
  TouchableOpacity,
  Switch,
  Alert,
  FlatList,
} from "react-native";
import { ThemedText } from "@/components/themed-text";
import { ThemedView } from "@/components/themed-view";
import { useAuth } from "@/context/auth-context";

interface AdminNeed {
  id: string;
  title: string;
  cost: string;
  priority: "High" | "Medium" | "Low";
  status: "Pending" | "In Progress" | "Completed";
}

export default function AdminPanelScreen() {
  const { logout, username } = useAuth();
  const [newNeedTitle, setNewNeedTitle] = useState("");
  const [newNeedCost, setNewNeedCost] = useState("");
  const [newNeedPriority, setNewNeedPriority] = useState<
    "High" | "Medium" | "Low"
  >("Medium");
  const [adminNeeds, setAdminNeeds] = useState<AdminNeed[]>([
    {
      id: "1",
      title: "5 Classroom benches",
      cost: "15000",
      priority: "High",
      status: "Pending",
    },
    {
      id: "2",
      title: "Toilet renovation",
      cost: "50000",
      priority: "High",
      status: "In Progress",
    },
  ]);

  const handleAddNeed = () => {
    if (!newNeedTitle || !newNeedCost) {
      Alert.alert("Error", "Please fill in all fields");
      return;
    }

    const newNeed: AdminNeed = {
      id: String(adminNeeds.length + 1),
      title: newNeedTitle,
      cost: newNeedCost,
      priority: newNeedPriority,
      status: "Pending",
    };

    setAdminNeeds([...adminNeeds, newNeed]);
    setNewNeedTitle("");
    setNewNeedCost("");
    setNewNeedPriority("Medium");
    Alert.alert("Success", "New need added successfully!");
  };

  const handleDeleteNeed = (id: string) => {
    Alert.alert("Delete", "Are you sure you want to delete this need?", [
      { text: "Cancel", onPress: () => {} },
      {
        text: "Delete",
        onPress: () => {
          setAdminNeeds(adminNeeds.filter((need) => need.id !== id));
          Alert.alert("Success", "Need deleted successfully!");
        },
      },
    ]);
  };

  const handleUpdateStatus = (id: string) => {
    const statuses: Array<"Pending" | "In Progress" | "Completed"> = [
      "Pending",
      "In Progress",
      "Completed",
    ];

    Alert.alert("Update Status", "Select new status:", [
      ...statuses.map((status) => ({
        text: status,
        onPress: () => {
          setAdminNeeds(
            adminNeeds.map((need) =>
              need.id === id ? { ...need, status } : need,
            ),
          );
        },
      })),
      { text: "Cancel", onPress: () => {} },
    ]);
  };

  const renderNeedItem = ({ item }: { item: AdminNeed }) => (
    <View style={styles.needItem}>
      <View style={styles.needHeader}>
        <ThemedText style={styles.needTitle}>{item.title}</ThemedText>
        <TouchableOpacity
          onPress={() => handleDeleteNeed(item.id)}
          style={styles.deleteButton}
        >
          <ThemedText style={styles.deleteButtonText}>✕</ThemedText>
        </TouchableOpacity>
      </View>

      <View style={styles.needDetails}>
        <ThemedText style={styles.detail}>
          Cost: <ThemedText style={styles.detailValue}>₹{item.cost}</ThemedText>
        </ThemedText>
        <ThemedText style={styles.detail}>
          Priority:{" "}
          <ThemedText
            style={[
              styles.detailValue,
              { color: getPriorityColor(item.priority) },
            ]}
          >
            {item.priority}
          </ThemedText>
        </ThemedText>
      </View>

      <TouchableOpacity
        style={[
          styles.statusButton,
          { borderColor: getStatusColor(item.status) },
        ]}
        onPress={() => handleUpdateStatus(item.id)}
      >
        <ThemedText
          style={[
            styles.statusButtonText,
            { color: getStatusColor(item.status) },
          ]}
        >
          Status: {item.status}
        </ThemedText>
      </TouchableOpacity>
    </View>
  );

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

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView>
        <ThemedView style={styles.header}>
          <View style={styles.headerTop}>
            <View>
              <ThemedText type="title" style={styles.title}>
                Admin Panel
              </ThemedText>
              <ThemedText style={styles.subtitle}>
                School ID: {username}
              </ThemedText>
            </View>
            <TouchableOpacity
              style={styles.logoutButton}
              onPress={() => {
                Alert.alert("Logout", "Are you sure?", [
                  { text: "Cancel", onPress: () => {} },
                  {
                    text: "Logout",
                    onPress: () => logout(),
                  },
                ]);
              }}
            >
              <ThemedText style={styles.logoutButtonText}>Logout</ThemedText>
            </TouchableOpacity>
          </View>
        </ThemedView>

        <View style={styles.section}>
          <ThemedText style={styles.sectionTitle}>
            Add New School Need
          </ThemedText>

          <View style={styles.formGroup}>
            <ThemedText style={styles.label}>Need Title</ThemedText>
            <TextInput
              style={styles.input}
              placeholder="e.g., Classroom benches needed"
              value={newNeedTitle}
              onChangeText={setNewNeedTitle}
              placeholderTextColor="#999"
            />
          </View>

          <View style={styles.formGroup}>
            <ThemedText style={styles.label}>Cost Estimation (₹)</ThemedText>
            <TextInput
              style={styles.input}
              placeholder="e.g., 15000"
              value={newNeedCost}
              onChangeText={setNewNeedCost}
              keyboardType="numeric"
              placeholderTextColor="#999"
            />
          </View>

          <View style={styles.formGroup}>
            <ThemedText style={styles.label}>Priority Level</ThemedText>
            <View style={styles.priorityButtons}>
              {(["High", "Medium", "Low"] as const).map((priority) => (
                <TouchableOpacity
                  key={priority}
                  style={[
                    styles.priorityButton,
                    newNeedPriority === priority && styles.priorityButtonActive,
                  ]}
                  onPress={() => setNewNeedPriority(priority)}
                >
                  <ThemedText
                    style={[
                      styles.priorityButtonText,
                      newNeedPriority === priority &&
                        styles.priorityButtonTextActive,
                    ]}
                  >
                    {priority}
                  </ThemedText>
                </TouchableOpacity>
              ))}
            </View>
          </View>

          <TouchableOpacity style={styles.addButton} onPress={handleAddNeed}>
            <ThemedText style={styles.addButtonText}>+ Add New Need</ThemedText>
          </TouchableOpacity>
        </View>

        <View style={styles.section}>
          <ThemedText style={styles.sectionTitle}>
            Manage School Needs ({adminNeeds.length})
          </ThemedText>

          <FlatList
            data={adminNeeds}
            renderItem={renderNeedItem}
            keyExtractor={(item) => item.id}
            scrollEnabled={false}
            ItemSeparatorComponent={() => <View style={styles.separator} />}
          />
        </View>

        <View style={styles.statsSection}>
          <ThemedText style={styles.sectionTitle}>Dashboard Stats</ThemedText>
          <View style={styles.statsGrid}>
            <View style={styles.statItem}>
              <ThemedText style={styles.statValue}>
                {adminNeeds.filter((n) => n.status === "Pending").length}
              </ThemedText>
              <ThemedText style={styles.statLabel}>Pending</ThemedText>
            </View>
            <View style={styles.statItem}>
              <ThemedText style={styles.statValue}>
                {adminNeeds.filter((n) => n.status === "In Progress").length}
              </ThemedText>
              <ThemedText style={styles.statLabel}>In Progress</ThemedText>
            </View>
            <View style={styles.statItem}>
              <ThemedText style={styles.statValue}>
                {adminNeeds.filter((n) => n.status === "Completed").length}
              </ThemedText>
              <ThemedText style={styles.statLabel}>Completed</ThemedText>
            </View>
            <View style={styles.statItem}>
              <ThemedText style={styles.statValue}>
                ₹{adminNeeds.reduce((sum, n) => sum + parseInt(n.cost), 0)}
              </ThemedText>
              <ThemedText style={styles.statLabel}>Total Cost</ThemedText>
            </View>
          </View>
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
  headerTop: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
  },
  title: {
    fontSize: 24,
    fontWeight: "bold",
    marginBottom: 4,
  },
  subtitle: {
    fontSize: 12,
    opacity: 0.7,
  },
  logoutButton: {
    paddingVertical: 6,
    paddingHorizontal: 12,
    backgroundColor: "#FF3B30",
    borderRadius: 6,
  },
  logoutButtonText: {
    color: "#fff",
    fontSize: 12,
    fontWeight: "600",
  },
  section: {
    paddingHorizontal: 16,
    paddingVertical: 20,
    borderBottomWidth: 1,
    borderBottomColor: "#e0e0e0",
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: "700",
    marginBottom: 16,
  },
  formGroup: {
    marginBottom: 16,
  },
  label: {
    fontSize: 13,
    fontWeight: "600",
    marginBottom: 6,
  },
  input: {
    borderWidth: 1,
    borderColor: "#ddd",
    borderRadius: 8,
    padding: 12,
    fontSize: 14,
    backgroundColor: "#f5f5f5",
    color: "#000",
  },
  priorityButtons: {
    flexDirection: "row",
    gap: 8,
  },
  priorityButton: {
    flex: 1,
    paddingVertical: 10,
    paddingHorizontal: 8,
    borderWidth: 1.5,
    borderColor: "#ddd",
    borderRadius: 6,
    alignItems: "center",
    backgroundColor: "#f5f5f5",
  },
  priorityButtonActive: {
    borderColor: "#007AFF",
    backgroundColor: "#007AFF",
  },
  priorityButtonText: {
    fontSize: 12,
    fontWeight: "600",
    color: "#666",
  },
  priorityButtonTextActive: {
    color: "#fff",
  },
  addButton: {
    paddingVertical: 12,
    paddingHorizontal: 16,
    backgroundColor: "#34C759",
    borderRadius: 8,
    alignItems: "center",
    marginTop: 8,
  },
  addButtonText: {
    color: "#fff",
    fontSize: 14,
    fontWeight: "700",
  },
  needItem: {
    backgroundColor: "#f5f5f5",
    borderRadius: 8,
    padding: 12,
    borderWidth: 1,
    borderColor: "#e0e0e0",
  },
  needHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 10,
  },
  needTitle: {
    flex: 1,
    fontSize: 13,
    fontWeight: "600",
  },
  deleteButton: {
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: "#FF3B30",
    justifyContent: "center",
    alignItems: "center",
  },
  deleteButtonText: {
    color: "#fff",
    fontSize: 14,
    fontWeight: "bold",
  },
  needDetails: {
    gap: 6,
    marginBottom: 10,
  },
  detail: {
    fontSize: 12,
  },
  detailValue: {
    fontWeight: "700",
  },
  statusButton: {
    paddingVertical: 8,
    paddingHorizontal: 10,
    borderWidth: 1.5,
    borderRadius: 6,
    alignItems: "center",
  },
  statusButtonText: {
    fontSize: 12,
    fontWeight: "600",
  },
  separator: {
    height: 8,
  },
  statsSection: {
    paddingHorizontal: 16,
    paddingVertical: 20,
    paddingBottom: 40,
  },
  statsGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 12,
  },
  statItem: {
    flex: 1,
    minWidth: "45%",
    backgroundColor: "#007AFF",
    borderRadius: 8,
    padding: 14,
    alignItems: "center",
  },
  statValue: {
    color: "#fff",
    fontSize: 18,
    fontWeight: "bold",
    marginBottom: 4,
  },
  statLabel: {
    color: "#fff",
    fontSize: 11,
    opacity: 0.9,
  },
});
