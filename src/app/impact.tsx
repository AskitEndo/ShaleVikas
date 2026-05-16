import React, { useState, useEffect } from "react";
import {
  StyleSheet,
  ScrollView,
  SafeAreaView,
  View,
  FlatList,
  TouchableOpacity,
  Dimensions,
  RefreshControl,
} from "react-native";
import { ThemedText } from "@/components/themed-text";
import { ThemedView } from "@/components/themed-view";

interface ImpactPhoto {
  id: string;
  projectName: string;
  school: string;
  beforePhoto: string;
  afterPhoto: string;
  completionDate: string;
  impact: string;
}

const generateMockPhotos = (): ImpactPhoto[] => {
  return [
    {
      id: "1",
      projectName: "Classroom Renovation",
      school: "Rural School A",
      beforePhoto: "🔨",
      afterPhoto: "✨",
      completionDate: "Oct 2025",
      impact: "3 classrooms successfully painted and renovated",
    },
    {
      id: "2",
      projectName: "Roof Repair",
      school: "Rural School C",
      beforePhoto: "⚠️",
      afterPhoto: "✅",
      completionDate: "Sep 2025",
      impact: "Main building roof completely repaired",
    },
    {
      id: "3",
      projectName: "Toilet Facilities",
      school: "Rural School B",
      beforePhoto: "🚫",
      afterPhoto: "🚽",
      completionDate: "Aug 2025",
      impact: "5 new toilet blocks constructed",
    },
    {
      id: "4",
      projectName: "Furniture Supply",
      school: "Rural School A",
      beforePhoto: "📦",
      afterPhoto: "🪑",
      completionDate: "Jul 2025",
      impact: "50 new desks and benches installed",
    },
    {
      id: "5",
      projectName: "Water System",
      school: "Rural School D",
      beforePhoto: "💧",
      afterPhoto: "🚰",
      completionDate: "Jun 2025",
      impact: "Clean water facility installed for 500+ students",
    },
  ];
};

const { width } = Dimensions.get("window");

export default function ImpactPhotosScreen() {
  const [photos, setPhotos] = useState<ImpactPhoto[]>([]);
  const [refreshing, setRefreshing] = useState(false);

  useEffect(() => {
    setPhotos(generateMockPhotos());
  }, []);

  const onRefresh = () => {
    setRefreshing(true);
    setTimeout(() => {
      setPhotos(generateMockPhotos());
      setRefreshing(false);
    }, 1000);
  };

  const renderPhotoItem = ({ item }: { item: ImpactPhoto }) => (
    <View style={styles.photoCard}>
      <View style={styles.photoHeader}>
        <View style={styles.projectInfo}>
          <ThemedText style={styles.projectName}>{item.projectName}</ThemedText>
          <ThemedText style={styles.schoolName}>{item.school}</ThemedText>
        </View>
        <ThemedText style={styles.completionDate}>
          {item.completionDate}
        </ThemedText>
      </View>

      <View style={styles.comparisonContainer}>
        <View style={styles.photoSection}>
          <View style={styles.photoLabel}>
            <ThemedText style={styles.labelText}>BEFORE</ThemedText>
          </View>
          <View style={styles.photoPlaceholder}>
            <ThemedText style={styles.photoEmoji}>
              {item.beforePhoto}
            </ThemedText>
          </View>
        </View>

        <View style={styles.arrowContainer}>
          <ThemedText style={styles.arrow}>→</ThemedText>
        </View>

        <View style={styles.photoSection}>
          <View style={styles.photoLabel}>
            <ThemedText style={styles.labelText}>AFTER</ThemedText>
          </View>
          <View style={[styles.photoPlaceholder, styles.afterPhoto]}>
            <ThemedText style={styles.photoEmoji}>{item.afterPhoto}</ThemedText>
          </View>
        </View>
      </View>

      <View style={styles.impactSection}>
        <ThemedText style={styles.impactLabel}>Impact:</ThemedText>
        <ThemedText style={styles.impactText}>{item.impact}</ThemedText>
      </View>

      <TouchableOpacity style={styles.viewDetailsButton}>
        <ThemedText style={styles.viewDetailsText}>
          View Full Details
        </ThemedText>
      </TouchableOpacity>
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
            Impact Photos
          </ThemedText>
          <ThemedText style={styles.subtitle}>
            Before and after transformation stories
          </ThemedText>
        </ThemedView>

        <View style={styles.statsContainer}>
          <View style={styles.statCard}>
            <ThemedText style={styles.statValue}>{photos.length}</ThemedText>
            <ThemedText style={styles.statLabel}>Completed Projects</ThemedText>
          </View>
          <View style={styles.statCard}>
            <ThemedText style={styles.statValue}>100%</ThemedText>
            <ThemedText style={styles.statLabel}>
              Transparent Tracking
            </ThemedText>
          </View>
        </View>

        <View style={styles.listContainer}>
          <FlatList
            data={photos}
            renderItem={renderPhotoItem}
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
    marginBottom: 20,
  },
  statCard: {
    flex: 1,
    backgroundColor: "#34C759",
    borderRadius: 8,
    padding: 14,
    alignItems: "center",
  },
  statValue: {
    color: "#fff",
    fontSize: 24,
    fontWeight: "bold",
    marginBottom: 6,
  },
  statLabel: {
    color: "#fff",
    fontSize: 12,
    opacity: 0.9,
  },
  listContainer: {
    paddingHorizontal: 16,
    paddingBottom: 20,
  },
  photoCard: {
    backgroundColor: "#f5f5f5",
    borderRadius: 12,
    padding: 16,
    borderWidth: 1,
    borderColor: "#e0e0e0",
  },
  photoHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
    marginBottom: 16,
  },
  projectInfo: {
    flex: 1,
  },
  projectName: {
    fontSize: 14,
    fontWeight: "700",
    marginBottom: 4,
  },
  schoolName: {
    fontSize: 12,
    opacity: 0.7,
  },
  completionDate: {
    fontSize: 12,
    fontWeight: "600",
    color: "#007AFF",
  },
  comparisonContainer: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 16,
    gap: 8,
  },
  photoSection: {
    flex: 1,
    alignItems: "center",
  },
  photoLabel: {
    marginBottom: 8,
  },
  labelText: {
    fontSize: 11,
    fontWeight: "700",
    letterSpacing: 0.5,
    opacity: 0.6,
  },
  photoPlaceholder: {
    width: "100%",
    aspectRatio: 1,
    backgroundColor: "#ddd",
    borderRadius: 8,
    justifyContent: "center",
    alignItems: "center",
    borderWidth: 2,
    borderColor: "#999",
  },
  afterPhoto: {
    backgroundColor: "#c6f6d5",
    borderColor: "#34C759",
  },
  photoEmoji: {
    fontSize: 48,
  },
  arrowContainer: {
    justifyContent: "center",
    paddingHorizontal: 8,
  },
  arrow: {
    fontSize: 28,
    fontWeight: "700",
    color: "#007AFF",
  },
  impactSection: {
    paddingTop: 12,
    paddingBottom: 12,
    borderTopWidth: 1,
    borderTopColor: "#ddd",
    borderBottomWidth: 1,
    borderBottomColor: "#ddd",
    marginBottom: 12,
  },
  impactLabel: {
    fontSize: 12,
    fontWeight: "600",
    marginBottom: 6,
  },
  impactText: {
    fontSize: 13,
    lineHeight: 18,
  },
  viewDetailsButton: {
    paddingVertical: 10,
    paddingHorizontal: 16,
    backgroundColor: "#007AFF",
    borderRadius: 8,
    alignItems: "center",
  },
  viewDetailsText: {
    color: "#fff",
    fontSize: 13,
    fontWeight: "600",
  },
  separator: {
    height: 12,
  },
});
