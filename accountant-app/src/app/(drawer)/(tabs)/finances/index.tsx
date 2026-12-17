import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  StatusBar,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";
import { useNavigation } from "expo-router";
import { DrawerNavigationProp } from "@react-navigation/drawer";

// Modular Subtab Components matching Web Dashboard budgeting/*
import FinancesOverviewTab from "@/components/finances/FinancesOverviewTab";
import FinancesIncomeTab from "@/components/finances/FinancesIncomeTab";
import FinancesExpenseTab from "@/components/finances/FinancesExpenseTab";
import FinancesPaymentsTab from "@/components/finances/FinancesPaymentsTab";
import FinancesReceiptsTab from "@/components/finances/FinancesReceiptsTab";

type FinanceTabType = "Overview" | "Income" | "Expenses" | "Payments" | "Receipts";

export default function FinancesScreen() {
  const navigation = useNavigation<DrawerNavigationProp<any>>();
  const [activeTab, setActiveTab] = useState<FinanceTabType>("Overview");

  return (
    <SafeAreaView style={styles.container} edges={["top", "left", "right"]}>
      <StatusBar barStyle="dark-content" backgroundColor="#FFFFFF" />

      {/* Screen Header matching web layout */}
      <View style={styles.header}>
        <View style={styles.headerLeft}>
          <TouchableOpacity
            style={styles.drawerToggle}
            onPress={() => navigation.openDrawer()}
            activeOpacity={0.7}
          >
            <Ionicons name="menu-outline" size={26} color="#1F2937" />
          </TouchableOpacity>
          <View>
            <Text style={styles.headerSub}>FINANCIAL LEDGER & BUDGETING</Text>
            <Text style={styles.headerTitle}>Finances & Cash Flow</Text>
          </View>
        </View>

        <View style={styles.headerRight}>
          <View style={styles.fiscalLiveBadge}>
            <View style={styles.livePulseDot} />
            <Text style={styles.liveText}>Live Sync</Text>
          </View>
        </View>
      </View>

      {/* 5 Subtabs Navigation Bar matching web */}
      <View style={styles.subtabsContainer}>
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.subtabsScroll}
        >
          {(["Overview", "Income", "Expenses", "Payments", "Receipts"] as FinanceTabType[]).map(
            (tab) => {
              const isActive = activeTab === tab;

              return (
                <TouchableOpacity
                  key={tab}
                  style={[styles.subtabBtn, isActive && styles.subtabBtnActive]}
                  onPress={() => setActiveTab(tab)}
                  activeOpacity={0.8}
                >
                  <Text
                    style={[styles.subtabText, isActive && styles.subtabTextActive]}
                  >
                    {tab}
                  </Text>
                </TouchableOpacity>
              );
            }
          )}
        </ScrollView>
      </View>

      {/* Tab Screen Content */}
      <ScrollView
        style={{ backgroundColor: "#F9FAFB" }}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {activeTab === "Overview" && (
          <FinancesOverviewTab onNavigateToTab={(tab) => setActiveTab(tab)} />
        )}
        {activeTab === "Income" && <FinancesIncomeTab />}
        {activeTab === "Expenses" && <FinancesExpenseTab />}
        {activeTab === "Payments" && <FinancesPaymentsTab />}
        {activeTab === "Receipts" && <FinancesReceiptsTab />}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#FFFFFF",
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: "#F3F4F6",
    backgroundColor: "#FFFFFF",
  },
  headerLeft: {
    flexDirection: "row",
    alignItems: "center",
    flex: 1,
  },
  drawerToggle: {
    padding: 6,
    marginRight: 8,
    borderRadius: 8,
  },
  headerSub: {
    fontSize: 9,
    fontWeight: "700",
    color: "#6B7280",
    letterSpacing: 0.5,
    textTransform: "uppercase",
  },
  headerTitle: {
    fontSize: 16,
    fontWeight: "800",
    color: "#111827",
  },
  headerRight: {
    flexDirection: "row",
    alignItems: "center",
  },
  fiscalLiveBadge: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#EEECFF",
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
  },
  livePulseDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: "#635BFF",
    marginRight: 5,
  },
  liveText: {
    fontSize: 10,
    fontWeight: "700",
    color: "#635BFF",
  },
  subtabsContainer: {
    backgroundColor: "#FFFFFF",
    borderBottomWidth: 1,
    borderBottomColor: "#F3F4F6",
  },
  subtabsScroll: {
    paddingHorizontal: 16,
    paddingVertical: 10,
    gap: 8,
  },
  subtabBtn: {
    paddingHorizontal: 16,
    paddingVertical: 7,
    borderRadius: 20,
    backgroundColor: "#F3F4F6",
  },
  subtabBtnActive: {
    backgroundColor: "#635BFF",
  },
  subtabText: {
    fontSize: 12,
    fontWeight: "600",
    color: "#4B5563",
  },
  subtabTextActive: {
    color: "#FFFFFF",
    fontWeight: "700",
  },
  scrollContent: {
    paddingHorizontal: 16,
    paddingTop: 16,
    paddingBottom: 40,
  },
});
