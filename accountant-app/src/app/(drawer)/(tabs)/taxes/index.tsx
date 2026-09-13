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

// Modular Tab Components matching Web Dashboard
import TaxesOverviewTab from "@/components/taxes/TaxesOverviewTab";
import TaxesPendingTab from "@/components/taxes/TaxesPendingTab";
import TaxesHistoryTab from "@/components/taxes/TaxesHistoryTab";
import NewTaxUploadTab from "@/components/taxes/NewTaxUploadTab";
import SalonGlobalHeader from "@/components/ui/SalonGlobalHeader";

type TaxTabType = "Overview" | "Pending" | "History" | "Upload";

export default function TaxesScreen() {
  const [activeTab, setActiveTab] = useState<TaxTabType>("Overview");

  const tabItems: { key: "Overview" | "Pending" | "History"; label: string }[] = [
    { key: "Overview", label: "Overview" },
    { key: "Pending", label: "Pending" },
    { key: "History", label: "History" },
  ];

  return (
    <SafeAreaView style={styles.container} edges={["top", "left", "right"]}>
      <StatusBar barStyle="dark-content" backgroundColor="#FFFFFF" />

      {/* Global Salon Switcher Header */}
      <SalonGlobalHeader title="Taxes" />

      {/* Screen Header */}
      <View style={styles.header}>
        <View>
          <Text style={styles.headerSubtitle}>Tax & Compliance</Text>
          <Text style={styles.headerTitle}>Tax Declarations & F24</Text>
        </View>

        <TouchableOpacity
          style={[
            styles.uploadNavBtn,
            activeTab === "Upload" && styles.uploadNavBtnActive,
          ]}
          onPress={() => setActiveTab(activeTab === "Upload" ? "Overview" : "Upload")}
          activeOpacity={0.8}
        >
          <Ionicons
            name={activeTab === "Upload" ? "close" : "cloud-upload-outline"}
            size={16}
            color="#FFFFFF"
            style={{ marginRight: 4 }}
          />
          <Text style={styles.uploadNavBtnText}>
            {activeTab === "Upload" ? "Close Upload" : "New Upload"}
          </Text>
        </TouchableOpacity>
      </View>

      {/* Sub Tabs Bar */}
      <View style={styles.subTabsContainer}>
        {tabItems.map((tab) => (
          <TouchableOpacity
            key={tab.key}
            style={[styles.subTabButton, activeTab === tab.key && styles.subTabButtonActive]}
            onPress={() => setActiveTab(tab.key)}
            activeOpacity={0.8}
          >
            <Text style={[styles.subTabText, activeTab === tab.key && styles.subTabTextActive]}>
              {tab.label}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      {/* Main Scrollable Content */}
      <ScrollView
        style={{ backgroundColor: "#F9FAFB" }}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {activeTab === "Overview" && (
          <TaxesOverviewTab onNavigateToTab={(t) => setActiveTab(t)} />
        )}
        {activeTab === "Pending" && <TaxesPendingTab />}
        {activeTab === "History" && <TaxesHistoryTab />}
        {activeTab === "Upload" && (
          <NewTaxUploadTab onSuccess={() => setActiveTab("Pending")} />
        )}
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
    paddingVertical: 10,
    borderBottomWidth: 1,
    borderBottomColor: "#F3F4F6",
  },
  headerSubtitle: {
    fontSize: 10,
    color: "#6B7280",
    fontWeight: "600",
    textTransform: "uppercase",
    letterSpacing: 0.5,
  },
  headerTitle: {
    fontSize: 17,
    fontWeight: "800",
    color: "#111827",
  },
  uploadNavBtn: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#635BFF",
    paddingHorizontal: 12,
    paddingVertical: 7,
    borderRadius: 20,
  },
  uploadNavBtnActive: {
    backgroundColor: "#EF4444",
  },
  uploadNavBtnText: {
    fontSize: 12,
    fontWeight: "700",
    color: "#FFFFFF",
  },
  subTabsContainer: {
    flexDirection: "row",
    paddingHorizontal: 16,
    paddingVertical: 8,
    gap: 8,
    backgroundColor: "#FFFFFF",
    borderBottomWidth: 1,
    borderBottomColor: "#F3F4F6",
  },
  subTabButton: {
    paddingHorizontal: 14,
    paddingVertical: 6,
    borderRadius: 12,
    backgroundColor: "#F4F5F7",
  },
  subTabButtonActive: {
    backgroundColor: "#EEECFF",
  },
  subTabText: {
    fontSize: 12,
    fontWeight: "600",
    color: "#6B7280",
  },
  subTabTextActive: {
    color: "#635BFF",
    fontWeight: "700",
  },
  scrollContent: {
    paddingHorizontal: 16,
    paddingTop: 16,
    paddingBottom: 40,
  },
});
