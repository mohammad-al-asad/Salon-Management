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
import DocumentsOverviewTab from "@/components/documents/DocumentsOverviewTab";
import ContractsTab from "@/components/documents/ContractsTab";
import EmployeeNoticesTab from "@/components/documents/EmployeeNoticesTab";
import OwnerDocumentsTab from "@/components/documents/OwnerDocumentsTab";
import FolderWiseUpload from "@/components/documents/FolderWiseUpload";
import SalonGlobalHeader from "@/components/ui/SalonGlobalHeader";

type TabType = "Overview" | "Contracts" | "Notices" | "OwnerDocs" | "Upload";

export default function DocumentsScreen() {
  const [activeTab, setActiveTab] = useState<TabType>("Overview");

  const tabItems: { key: "Overview" | "Contracts" | "Notices" | "OwnerDocs"; label: string }[] = [
    { key: "Overview", label: "Overview" },
    { key: "Contracts", label: "Contracts" },
    { key: "Notices", label: "Notices" },
    { key: "OwnerDocs", label: "Owner Docs" },
  ];

  return (
    <SafeAreaView style={styles.container} edges={["top", "left", "right"]}>
      <StatusBar barStyle="dark-content" backgroundColor="#FFFFFF" />

      {/* Global Salon Switcher Header */}
      <SalonGlobalHeader title="Documents" />

      {/* Screen Header */}
      <View style={styles.header}>
        <View>
          <Text style={styles.headerSubtitle}>Document Archive</Text>
          <Text style={styles.headerTitle}>Legal & Financial Docs</Text>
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
          <DocumentsOverviewTab onNavigateToTab={(tab) => setActiveTab(tab)} />
        )}
        {activeTab === "Contracts" && <ContractsTab />}
        {activeTab === "Notices" && <EmployeeNoticesTab />}
        {activeTab === "OwnerDocs" && <OwnerDocumentsTab />}
        {activeTab === "Upload" && <FolderWiseUpload />}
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
