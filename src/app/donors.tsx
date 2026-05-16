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

interface Donor {
  id: string;
  name: string;
  contribution: string;
  amount: number;
  projectName: string;
  joinedDate: string;
  rank: "Platinum" | "Gold" | "Silver" | "Bronze";
}

const generateMockDonors = (): Donor[] => {
  const ranks: Array<"Platinum" | "Gold" | "Silver" | "Bronze"> = [
    "Platinum",
    "Gold",
    "Silver",
    "Bronze",
  ];
  const names = [
    "Rajesh Kumar",
    "Priya Sharma",
    "Amit Patel",
    "Neha Gupta",
    "Vikram Singh",
    "Anjali Verma",
    "Rohan Desai",
    "Pooja Nair",
    "Arjun Reddy",
    "Divya Iyer",
    "Sanjay Malhotra",
    "Kavya Menon",
    "Nikhil Chopra",
    "Shreya Bhat",
    "Arun Pillai",
  ];

  const contributions = [
    "Classroom benches",
    "Funds for repairs",
    "Paint and materials",
    "Water tank",
    "Toilet fixtures",
    "Doors and windows",
  ];

  return Array.from({ length: 15 }, (_, i) => ({
    id: String(i + 1),
    name: names[i],
    contribution: contributions[i % contributions.length],
    amount: Math.floor(Math.random() * 100000) + 5000,
    projectName: `Rural School ${String.fromCharCode(65 + (i % 4))}`,
    joinedDate: `${Math.floor(Math.random() * 12) + 1}/2025`,
    rank: ranks[i % 4],
  }));
};

const getRankColor = (rank: string) => {
  switch (rank) {
    case "Platinum":
      return "#E5E7EB";
    case "Gold":
      return "#FCD34D";
    case "Silver":
      return "#E5E7EB";
    case "Bronze":
      return "#CD7F32";
    default:
      return "#999";
  }
};

const getRankBgColor = (rank: string) => {
  switch (rank) {
    case "Platinum":
      return "#F3F4F6";
    case "Gold":
      return "#FFFBEB";
    case "Silver":
      return "#F9FAFB";
    case "Bronze":
      return "#FEF3C7";
    default:
      return "#f5f5f5";
  }
};

export default function DonorHallOfFameScreen() {
  const [donors, setDonors] = useState<Donor[]>([]);
  const [refreshing, setRefreshing] = useState(false);

  useEffect(() => {
    setDonors(generateMockDonors().sort((a, b) => b.amount - a.amount));
  }, []);

  const onRefresh = () => {
    setRefreshing(true);
    setTimeout(() => {
      setDonors(generateMockDonors().sort((a, b) => b.amount - a.amount));
      setRefreshing(false);
    }, 1000);
  };

  const getTotalDonations = () => {
    return donors.reduce((sum, donor) => sum + donor.amount, 0);
  };

  const getPlatinumCount = () =>
    donors.filter((d) => d.rank === "Platinum").length;
  const getGoldCount = () => donors.filter((d) => d.rank === "Gold").length;

  const renderDonorItem = ({ item, index }: { item: Donor; index: number }) => (
    <View
      style={[styles.donorCard, { backgroundColor: getRankBgColor(item.rank) }]}
    >
      <View style={styles.donorContent}>
        <View style={styles.rankAndNumber}>
          <View
            style={[
              styles.rankBadge,
              { backgroundColor: getRankColor(item.rank) },
            ]}
          >
            <ThemedText style={styles.rankText}>{item.rank}</ThemedText>
          </View>
          <ThemedText style={styles.rank}>#{index + 1}</ThemedText>
        </View>

        <View style={styles.donorInfo}>
          <ThemedText style={styles.donorName}>{item.name}</ThemedText>
          <ThemedText style={styles.contribution}>
            {item.contribution}
          </ThemedText>
          <ThemedText style={styles.project}>{item.projectName}</ThemedText>
        </View>

        <View style={styles.amountAndDate}>
          <ThemedText style={styles.amount}>
            ₹{item.amount.toLocaleString()}
          </ThemedText>
          <ThemedText style={styles.joinedDate}>
            Joined {item.joinedDate}
          </ThemedText>
        </View>
      </View>
    </View>
  );

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
        }
      >
        <ThemedView style={styles.header}>
          <ThemedText type="title" style={styles.title}>
            Hall of Fame
          </ThemedText>
          <ThemedText style={styles.subtitle}>
            Recognizing our generous contributors
          </ThemedText>
        </ThemedView>

        <View style={styles.statsContainer}>
          <View style={styles.statBox}>
            <ThemedText style={styles.statLabel}>Total Donors</ThemedText>
            <ThemedText style={styles.statValue}>{donors.length}</ThemedText>
          </View>
          <View style={styles.statBox}>
            <ThemedText style={styles.statLabel}>Total Donations</ThemedText>
            <ThemedText style={styles.statValue}>
              ₹{getTotalDonations().toLocaleString("en-IN")}
            </ThemedText>
          </View>
        </View>

        <View style={styles.tierStatsContainer}>
          <View style={styles.tierStat}>
            <View
              style={[
                styles.tierDot,
                { backgroundColor: getRankColor("Platinum") },
              ]}
            />
            <ThemedText style={styles.tierLabel}>
              Platinum: {getPlatinumCount()}
            </ThemedText>
          </View>
          <View style={styles.tierStat}>
            <View
              style={[
                styles.tierDot,
                { backgroundColor: getRankColor("Gold") },
              ]}
            />
            <ThemedText style={styles.tierLabel}>
              Gold: {getGoldCount()}
            </ThemedText>
          </View>
        </View>

        <ThemedText style={styles.sectionTitle}>Featured Donors</ThemedText>

        <View style={styles.listContainer}>
          <FlatList
            data={donors}
            renderItem={renderDonorItem}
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
  statsContainer: {
    flexDirection: "row",
    paddingHorizontal: 16,
    gap: 12,
    marginBottom: 16,
  },
  statBox: {
    flex: 1,
    backgroundColor: "#007AFF",
    borderRadius: 8,
    padding: 14,
    alignItems: "center",
  },
  statLabel: {
    color: "#fff",
    fontSize: 12,
    opacity: 0.9,
    marginBottom: 6,
  },
  statValue: {
    color: "#fff",
    fontSize: 18,
    fontWeight: "bold",
  },
  tierStatsContainer: {
    paddingHorizontal: 16,
    gap: 8,
    marginBottom: 20,
  },
  tierStat: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },
  tierDot: {
    width: 12,
    height: 12,
    borderRadius: 6,
  },
  tierLabel: {
    fontSize: 13,
    fontWeight: "600",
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
  donorCard: {
    borderRadius: 12,
    padding: 16,
    borderWidth: 1,
    borderColor: "#e0e0e0",
  },
  donorContent: {
    gap: 12,
  },
  rankAndNumber: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    marginBottom: 4,
  },
  rankBadge: {
    paddingVertical: 4,
    paddingHorizontal: 10,
    borderRadius: 6,
  },
  rankText: {
    fontSize: 11,
    fontWeight: "700",
    color: "#000",
  },
  rank: {
    fontSize: 13,
    fontWeight: "700",
    color: "#007AFF",
  },
  donorInfo: {
    gap: 4,
  },
  donorName: {
    fontSize: 15,
    fontWeight: "700",
  },
  contribution: {
    fontSize: 12,
    opacity: 0.8,
  },
  project: {
    fontSize: 11,
    opacity: 0.6,
    fontStyle: "italic",
  },
  amountAndDate: {
    flexDirection: "row",
    justifyContent: "space-between",
    paddingTop: 8,
    borderTopWidth: 1,
    borderTopColor: "#ddd",
  },
  amount: {
    fontSize: 14,
    fontWeight: "700",
    color: "#34C759",
  },
  joinedDate: {
    fontSize: 11,
    opacity: 0.7,
  },
  separator: {
    height: 10,
  },
});
