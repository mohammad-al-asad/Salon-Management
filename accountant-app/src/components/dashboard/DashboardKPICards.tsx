import React from "react";
import { View, Text, StyleSheet, TouchableOpacity } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { KPI_DATA_BY_SALON } from "@/data/dashboardData";

interface DashboardKPICardsProps {
  selectedSalon: string;
}

export default function DashboardKPICards({ selectedSalon }: DashboardKPICardsProps) {
  const router = useRouter();
  const kpis = KPI_DATA_BY_SALON[selectedSalon] || KPI_DATA_BY_SALON["All Salons"];

  const handleCardPress = (title: string) => {
    if (title.includes("Salaries")) {
      router.push("/(drawer)/(tabs)/salaries" as any);
    } else if (title.includes("Taxes")) {
      router.push("/(drawer)/(tabs)/taxes" as any);
    } else if (title.includes("Deadlines") || title.includes("Warnings")) {
      router.push("/(drawer)/(tabs)/documents" as any);
    }
  };

  return (
    <View style={styles.container}>
      {kpis.map((card, index) => (
        <TouchableOpacity
          key={index}
          style={[styles.kpiCard, { backgroundColor: card.bgColor }]}
          onPress={() => handleCardPress(card.title)}
          activeOpacity={0.8}
        >
          <View style={styles.cardHeader}>
            <View style={[styles.iconWrap, { backgroundColor: card.iconBg }]}>
              <Ionicons name={card.icon as any} size={16} color={card.iconColor} />
            </View>
            <Text style={styles.cardVal}>{card.value}</Text>
          </View>

          <Text style={styles.cardTitle}>{card.title}</Text>
          <Text style={styles.cardSubtext}>{card.subtext}</Text>

          {card.change && (
            <View style={styles.changeBadge}>
              <Text style={styles.changeText}>{card.change}</Text>
            </View>
          )}
        </TouchableOpacity>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
    rowGap: 12,
  },
  kpiCard: {
    width: "48%",
    borderRadius: 16,
    padding: 14,
    borderWidth: 1,
    borderColor: "rgba(0,0,0,0.04)",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.03,
    shadowRadius: 3,
    elevation: 1,
  },
  cardHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 8,
  },
  iconWrap: {
    width: 30,
    height: 30,
    borderRadius: 8,
    alignItems: "center",
    justifyContent: "center",
  },
  cardVal: {
    fontSize: 22,
    fontWeight: "800",
    color: "#111827",
  },
  cardTitle: {
    fontSize: 12,
    fontWeight: "700",
    color: "#374151",
    marginBottom: 2,
  },
  cardSubtext: {
    fontSize: 10,
    color: "#6B7280",
    marginBottom: 6,
  },
  changeBadge: {
    alignSelf: "flex-start",
    backgroundColor: "rgba(0,0,0,0.04)",
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 6,
  },
  changeText: {
    fontSize: 9,
    fontWeight: "700",
    color: "#4B5563",
  },
});
