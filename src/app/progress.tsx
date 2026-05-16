import React, { useState, useEffect } from "react";
import {
  StyleSheet,
  ScrollView,
  SafeAreaView,
  View,
  FlatList,
  RefreshControl,
} from "react-native";
import { ThemedText } from "@/components/themed-text";
import { ThemedView } from "@/components/themed-view";

interface ProgressItem {
  id: string;
  needTitle: string;
  school: string;
  targetAmount: number;
  collectedAmount: number;
  estimatedCompletion: string;
}

const generateMockProgress = (): ProgressItem[] => {
  return [
    {
      id: "1",
      needTitle: "5 Classroom benches",
      school: "Rural School A",
      targetAmount: 15000,
      collectedAmount: Math.floor(Math.random() * 15000),
      estimatedCompletion: "Dec 2025",
    },
    {
      id: "2",
      needTitle: "Toilet renovation",
      school: "Rural School B",
      targetAmount: 50000,
      collectedAmount: Math.floor(Math.random() * 50000),
      estimatedCompletion: "Jan 2026",
    },
    {
      id: "3",
      needTitle: "Roof leakage repair",
      school: "Rural School C",
      targetAmount: 75000,
      collectedAmount: Math.floor(Math.random() * 75000),
      estimatedCompletion: "Feb 2026",
    },
    {
      id: "4",
      needTitle: "Classroom wall painting",
      school: "Rural School A",
      targetAmount: 20000,
      collectedAmount: Math.floor(Math.random() * 20000),
      estimatedCompletion: "Dec 2025",
    },
    {
      id: "5",
      needTitle: "Drinking water facility",
      school: "Rural School D",
      targetAmount: 30000,
      collectedAmount: Math.floor(Math.random() * 30000),
      estimatedCompletion: "Jan 2026",
    },
  ];
};

export default function ProgressTrackerScreen() {
  const [progress, setProgress] = useState<ProgressItem[]>([]);
  const [refreshing, setRefreshing] = useState(false);

  useEffect(() => {
    setProgress(generateMockProgress());
  }, []);

  const onRefresh = () => {
    setRefreshing(true);
    setTimeout(() => {
      setProgress(generateMockProgress());
      setRefreshing(false);
    }, 1000);
  };

  const getProgressPercentage = (collected: number, target: number) => {
    return Math.min(Math.round((collected / target) * 100), 100);
  };

  const getTotalProgress = () => {
    const totalTarget = progress.reduce(
      (sum, item) => sum + item.targetAmount,
      0,
    );
    const totalCollected = progress.reduce(
      (sum, item) => sum + item.collectedAmount,
      0,
    );
    return getProgressPercentage(totalCollected, totalTarget);
  };

  const getTotalCollected = () => {
    return progress.reduce((sum, item) => sum + item.collectedAmount, 0);
  };

  const getTotalTarget = () => {
    return progress.reduce((sum, item) => sum + item.targetAmount, 0);
  };

  const renderProgressItem = ({ item }: { item: ProgressItem }) => {
    const progressPercent = getProgressPercentage(
      item.collectedAmount,
      item.targetAmount,
    );
    const remaining = item.targetAmount - item.collectedAmount;

    return (
      <View style={styles.progressCard}>
        <View style={styles.cardHeader}>
          <View style={styles.headerContent}>
            <ThemedText style={styles.needTitle}>{item.needTitle}</ThemedText>
            <ThemedText style={styles.schoolName}>{item.school}</ThemedText>
          </View>
          <ThemedText style={styles.progressPercent}>
            {progressPercent}%
          </ThemedText>
        </View>

        <View style={styles.progressBar}>
          <View
            style={[styles.progressFill, { width: `${progressPercent}%` }]}
          />
        </View>

        <View style={styles.amountRow}>
          <View style={styles.amountItem}>
            <ThemedText style={styles.amountLabel}>Collected</ThemedText>
            <ThemedText style={styles.amountValue}>
              ₹{item.collectedAmount.toLocaleString()}
            </ThemedText>
          </View>
          <View style={styles.amountItem}>
            <ThemedText style={styles.amountLabel}>Target</ThemedText>
            <ThemedText style={styles.amountValue}>
              ₹{item.targetAmount.toLocaleString()}
            </ThemedText>
          </View>
          <View style={styles.amountItem}>
            <ThemedText style={styles.amountLabel}>Remaining</ThemedText>
            <ThemedText
              style={[
                styles.amountValue,
                { color: remaining > 0 ? "#FF3B30" : "#34C759" },
              ]}
            >
              ₹{Math.max(0, remaining).toLocaleString()}
            </ThemedText>
          </View>
        </View>

        <View style={styles.completionRow}>
          <ThemedText style={styles.completionLabel}>
            Est. Completion:
          </ThemedText>
          <ThemedText style={styles.completionDate}>
            {item.estimatedCompletion}
          </ThemedText>
        </View>
      </View>
    );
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
            Progress Tracker
          </ThemedText>
          <ThemedText style={styles.subtitle}>
            Track collection progress on all school needs
          </ThemedText>
        </ThemedView>

        <View style={styles.overallStatsContainer}>
          <View style={styles.overallStatBox}>
            <ThemedText style={styles.overallStatLabel}>
              Overall Progress
            </ThemedText>
            <ThemedText style={styles.overallStatValue}>
              {getTotalProgress()}%
            </ThemedText>
            <View style={styles.overallProgressBar}>
              <View
                style={[
                  styles.overallProgressFill,
                  { width: `${getTotalProgress()}%` },
                ]}
              />
            </View>
          </View>

          <View style={styles.statsRow}>
            <View style={styles.statCard}>
              <ThemedText style={styles.statLabel}>Total Collected</ThemedText>
              <ThemedText style={styles.statValue}>
                ₹{getTotalCollected().toLocaleString()}
              </ThemedText>
            </View>
            <View style={styles.statCard}>
              <ThemedText style={styles.statLabel}>Total Target</ThemedText>
              <ThemedText style={styles.statValue}>
                ₹{getTotalTarget().toLocaleString()}
              </ThemedText>
            </View>
          </View>
        </View>

        <ThemedText style={styles.sectionTitle}>Individual Projects</ThemedText>

        <View style={styles.listContainer}>
          <FlatList
            data={progress}
            renderItem={renderProgressItem}
            keyExtractor={(item) => item.id}
            scrollEnabled={false}
            ItemSeparatorComponent={() => <View style={styles.separator} />}
          />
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
  overallStatsContainer: {
    paddingHorizontal: 16,
    marginBottom: 20,
    gap: 12,
  },
  overallStatBox: {
    backgroundColor: "#007AFF",
    borderRadius: 12,
    padding: 16,
  },
  overallStatLabel: {
    color: "#fff",
    fontSize: 13,
    opacity: 0.9,
    marginBottom: 8,
  },
  overallStatValue: {
    color: "#fff",
    fontSize: 28,
    fontWeight: "bold",
    marginBottom: 12,
  },
  overallProgressBar: {
    height: 8,
    backgroundColor: "rgba(255,255,255,0.3)",
    borderRadius: 4,
    overflow: "hidden",
  },
  overallProgressFill: {
    height: "100%",
    backgroundColor: "#34C759",
  },
  statsRow: {
    flexDirection: "row",
    gap: 12,
  },
  statCard: {
    flex: 1,
    backgroundColor: "#f5f5f5",
    borderRadius: 8,
    padding: 12,
    alignItems: "center",
  },
  statLabel: {
    fontSize: 12,
    opacity: 0.7,
    marginBottom: 6,
  },
  statValue: {
    fontSize: 16,
    fontWeight: "700",
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: "600",
    paddingHorizontal: 16,
    marginBottom: 12,
  },
  listContainer: {
    paddingHorizontal: 16,
    paddingBottom: 20,
  },
  progressCard: {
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
    marginBottom: 12,
  },
  headerContent: {
    flex: 1,
  },
  needTitle: {
    fontSize: 14,
    fontWeight: "600",
    marginBottom: 4,
  },
  schoolName: {
    fontSize: 12,
    opacity: 0.7,
  },
  progressPercent: {
    fontSize: 18,
    fontWeight: "700",
    color: "#007AFF",
  },
  progressBar: {
    height: 8,
    backgroundColor: "#ddd",
    borderRadius: 4,
    overflow: "hidden",
    marginBottom: 12,
  },
  progressFill: {
    height: "100%",
    backgroundColor: "#34C759",
  },
  amountRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 12,
    paddingTop: 12,
    borderTopWidth: 1,
    borderTopColor: "#ddd",
  },
  amountItem: {
    flex: 1,
    alignItems: "center",
  },
  amountLabel: {
    fontSize: 11,
    opacity: 0.7,
    marginBottom: 4,
  },
  amountValue: {
    fontSize: 12,
    fontWeight: "700",
  },
  completionRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    paddingTop: 12,
    borderTopWidth: 1,
    borderTopColor: "#ddd",
  },
  completionLabel: {
    fontSize: 12,
    fontWeight: "600",
  },
  completionDate: {
    fontSize: 12,
    fontWeight: "700",
    color: "#007AFF",
  },
  separator: {
    height: 12,
  },
});
