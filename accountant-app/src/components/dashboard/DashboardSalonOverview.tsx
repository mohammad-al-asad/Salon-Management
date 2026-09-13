import React from "react";
import { View, Text, StyleSheet, TouchableOpacity } from "react-native";
import { useRouter } from "expo-router";
import { DASHBOARD_SALONS } from "@/data/dashboardData";

interface DashboardSalonOverviewProps {
  selectedSalon: string;
  onSelectSalon: (salonName: string) => void;
}

export default function DashboardSalonOverview({
  selectedSalon,
  onSelectSalon,
}: DashboardSalonOverviewProps) {
  const router = useRouter();

  return (
    <View style={styles.container}>
      <View style={styles.headerRow}>
        <View style={{ flex: 1 }}>
          <Text style={styles.title}>Salon Overview</Text>
          <Text style={styles.subtitle}>Branch budget health & pending workloads</Text>
        </View>
        <TouchableOpacity
          onPress={() => router.push("/salons" as any)}
          activeOpacity={0.7}
        >
          <Text style={styles.viewAllText}>View All</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.salonList}>
        {DASHBOARD_SALONS.map((item) => {
          const isSelected = selectedSalon === item.name;
          const isOverBudget = item.status === "Over Budget";

          return (
            <TouchableOpacity
              key={item.id}
              style={[
                styles.salonCard,
                isSelected && styles.salonCardSelected,
              ]}
              onPress={() => onSelectSalon(item.name)}
              activeOpacity={0.8}
            >
              <View style={styles.salonTop}>
                <View style={styles.avatarWrap}>
                  <Text style={{ fontSize: 20 }}>{item.avatarEmoji}</Text>
                </View>

                <View style={{ flex: 1, marginHorizontal: 8 }}>
                  <Text style={styles.salonName} numberOfLines={1}>
                    {item.name}
                  </Text>
                  <Text style={styles.salonSub}>
                    {item.pendingSalaries} pending salaries • {item.pendingTaxes} pending taxes
                  </Text>
                </View>

                <View
                  style={[
                    styles.statusBadge,
                    isOverBudget ? styles.badgeOverBudget : styles.badgeOnTrack,
                  ]}
                >
                  <Text
                    style={[
                      styles.statusText,
                      isOverBudget ? styles.textOverBudget : styles.textOnTrack,
                    ]}
                  >
                    {item.status}
                  </Text>
                </View>
              </View>

              {/* Workload Progress Track */}
              <View style={styles.workloadBarWrap}>
                <View style={styles.workloadTrack}>
                  <View
                    style={[
                      styles.workloadFill,
                      {
                        width: isOverBudget ? "85%" : "45%",
                        backgroundColor: isOverBudget ? "#F06595" : "#20C997",
                      },
                    ]}
                  />
                </View>
                <Text style={styles.workloadText}>
                  {isOverBudget ? "High Attention" : "Normal Flow"}
                </Text>
              </View>
            </TouchableOpacity>
          );
        })}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: "#FFFFFF",
    borderRadius: 16,
    padding: 16,
    borderWidth: 1,
    borderColor: "#E5E7EB",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.04,
    shadowRadius: 4,
    elevation: 1,
  },
  headerRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 12,
  },
  title: {
    fontSize: 15,
    fontWeight: "800",
    color: "#111827",
  },
  subtitle: {
    fontSize: 11,
    color: "#6B7280",
    marginTop: 1,
  },
  viewAllText: {
    fontSize: 12,
    fontWeight: "700",
    color: "#635BFF",
  },
  salonList: {
    gap: 10,
  },
  salonCard: {
    backgroundColor: "#F9FAFB",
    borderRadius: 12,
    padding: 12,
    borderWidth: 1,
    borderColor: "#E5E7EB",
  },
  salonCardSelected: {
    borderColor: "#635BFF",
    backgroundColor: "#FAF9FF",
  },
  salonTop: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 8,
  },
  avatarWrap: {
    width: 36,
    height: 36,
    borderRadius: 10,
    backgroundColor: "#FFFFFF",
    alignItems: "center",
    justifyContent: "center",
    borderWidth: 1,
    borderColor: "#E5E7EB",
  },
  salonName: {
    fontSize: 13,
    fontWeight: "700",
    color: "#111827",
  },
  salonSub: {
    fontSize: 10,
    color: "#6B7280",
    marginTop: 1,
  },
  statusBadge: {
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 8,
  },
  badgeOverBudget: {
    backgroundColor: "#FFE8EC",
  },
  badgeOnTrack: {
    backgroundColor: "#E2F9F0",
  },
  statusText: {
    fontSize: 10,
    fontWeight: "700",
  },
  textOverBudget: {
    color: "#FF4B72",
  },
  textOnTrack: {
    color: "#20C997",
  },
  workloadBarWrap: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },
  workloadTrack: {
    flex: 1,
    height: 6,
    backgroundColor: "#E5E7EB",
    borderRadius: 3,
    overflow: "hidden",
  },
  workloadFill: {
    height: "100%",
    borderRadius: 3,
  },
  workloadText: {
    fontSize: 9,
    fontWeight: "600",
    color: "#6B7280",
  },
});
