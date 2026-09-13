import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Alert,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import CustomButton from "@/components/ui/CustomButton";

interface StagedPayment {
  id: string;
  client: string;
  amount: string;
  method: string;
  date: string;
  status: "Valid" | "Warning" | "Mapped";
}

const MOCK_STAGED: StagedPayment[] = [
  { id: "#IMP-001", client: "Chiara Ferrari", amount: "€85.00", method: "SumUp Card", date: "Today, 11:20", status: "Valid" },
  { id: "#IMP-002", client: "Marco Bellini", amount: "€35.00", method: "Cash", date: "Today, 12:15", status: "Valid" },
  { id: "#IMP-003", client: "Elena Bianchi", amount: "€140.00", method: "Nexi POS", date: "Today, 13:40", status: "Mapped" },
  { id: "#IMP-004", client: "Unknown (Walk-in)", amount: "€25.00", method: "Cash", date: "Today, 14:05", status: "Warning" },
];

export default function ImportPaymentsScreen() {
  const router = useRouter();
  const [selectedFile, setSelectedFile] = useState<{ name: string; size: string } | null>(null);
  const [stagedList, setStagedList] = useState<StagedPayment[]>([]);

  const handlePickFile = () => {
    // Simulate file selection
    setSelectedFile({
      name: "pos_export_2025_08_05.xlsx",
      size: "142 KB",
    });
    setStagedList(MOCK_STAGED);
  };

  const handleRemoveFile = () => {
    setSelectedFile(null);
    setStagedList([]);
  };

  const handleDownloadTemplate = (type: "CSV" | "Excel") => {
    Alert.alert(`Download Template`, `Sample payment_import_template.${type.toLowerCase()} downloaded to device.`);
  };

  const handleSaveImport = () => {
    Alert.alert(
      "Import Completed",
      `Successfully imported ${stagedList.length} transactions into Salon payments ledger.`,
      [
        {
          text: "View Payments",
          onPress: () => router.back(),
        },
      ]
    );
  };

  return (
    <SafeAreaView style={styles.container} edges={["top", "left", "right"]}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity
          style={styles.backBtn}
          onPress={() => router.back()}
          activeOpacity={0.7}
        >
          <Ionicons name="chevron-back" size={24} color="#111827" />
          <Text style={styles.headerTitle}>Import Payments & Sales</Text>
        </TouchableOpacity>

        <View style={styles.breadcrumbBadge}>
          <Ionicons name="cloud-upload-outline" size={13} color="#635BFF" />
          <Text style={styles.breadcrumbText}>CSV/XLSX</Text>
        </View>
      </View>

      <ScrollView
        style={styles.scrollArea}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Info Banner matching ImportBanner.tsx */}
        <View style={styles.infoBanner}>
          <View style={styles.bannerIconWrap}>
            <Ionicons name="information-circle" size={22} color="#635BFF" />
          </View>
          <View style={{ flex: 1 }}>
            <Text style={styles.bannerTitle}>Batch Import POS & Bank Logs</Text>
            <Text style={styles.bannerDesc}>
              Upload exported sales files from SumUp, Nexi POS, Satispay or your banking portal. Transactions will be matched with fiscal register closure records.
            </Text>
          </View>
        </View>

        {/* Download Sample Templates Card matching ImportTemplatesAndFile.tsx */}
        <View style={styles.card}>
          <Text style={styles.cardTitle}>Templates & Supported Formats</Text>
          <Text style={styles.cardSub}>
            Download a pre-formatted template to ensure seamless column mapping.
          </Text>

          <View style={styles.templateRow}>
            <TouchableOpacity
              style={styles.templateBtn}
              onPress={() => handleDownloadTemplate("Excel")}
              activeOpacity={0.7}
            >
              <Ionicons name="document-outline" size={16} color="#10B981" />
              <Text style={styles.templateBtnText}>Excel Template (.xlsx)</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.templateBtn}
              onPress={() => handleDownloadTemplate("CSV")}
              activeOpacity={0.7}
            >
              <Ionicons name="document-text-outline" size={16} color="#635BFF" />
              <Text style={styles.templateBtnText}>CSV Template (.csv)</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Upload Zone Card */}
        <View style={styles.card}>
          <Text style={styles.cardTitle}>Upload File</Text>

          {selectedFile ? (
            <View style={styles.fileCard}>
              <View style={styles.fileLeft}>
                <View style={styles.fileIcon}>
                  <Ionicons name="document-attach" size={22} color="#635BFF" />
                </View>
                <View>
                  <Text style={styles.fileName}>{selectedFile.name}</Text>
                  <Text style={styles.fileMeta}>{selectedFile.size} • Ready for audit</Text>
                </View>
              </View>

              <TouchableOpacity
                onPress={handleRemoveFile}
                style={styles.removeBtn}
                activeOpacity={0.7}
              >
                <Ionicons name="close-circle" size={20} color="#EF4444" />
              </TouchableOpacity>
            </View>
          ) : (
            <TouchableOpacity
              style={styles.dropzone}
              onPress={handlePickFile}
              activeOpacity={0.8}
            >
              <View style={styles.dropzoneIconWrap}>
                <Ionicons name="cloud-upload" size={28} color="#635BFF" />
              </View>
              <Text style={styles.dropzoneTitle}>Tap to select CSV or XLSX file</Text>
              <Text style={styles.dropzoneSub}>Supports SumUp, Nexi, or Custom Excel sheet</Text>
            </TouchableOpacity>
          )}
        </View>

        {/* Staged Data Preview Table */}
        {stagedList.length > 0 && (
          <View style={styles.card}>
            <View style={styles.previewHeader}>
              <View>
                <Text style={styles.cardTitle}>Preview Parsed Records</Text>
                <Text style={styles.cardSub}>{stagedList.length} payment rows found</Text>
              </View>
              <View style={styles.badgeValid}>
                <Text style={styles.badgeValidText}>Parsed Cleanly</Text>
              </View>
            </View>

            <View style={styles.previewList}>
              {stagedList.map((item) => (
                <View key={item.id} style={styles.previewItem}>
                  <View style={{ flex: 1 }}>
                    <View style={styles.previewTop}>
                      <Text style={styles.previewClient}>{item.client}</Text>
                      <Text style={styles.previewAmount}>{item.amount}</Text>
                    </View>
                    <View style={styles.previewMeta}>
                      <Text style={styles.previewMetaText}>{item.method} • {item.date}</Text>
                      <View
                        style={[
                          styles.statusPill,
                          item.status === "Valid"
                            ? styles.statusPillValid
                            : item.status === "Mapped"
                            ? styles.statusPillMapped
                            : styles.statusPillWarn,
                        ]}
                      >
                        <Text
                          style={[
                            styles.statusPillText,
                            item.status === "Valid"
                              ? styles.statusTextValid
                              : item.status === "Mapped"
                              ? styles.statusTextMapped
                              : styles.statusTextWarn,
                          ]}
                        >
                          {item.status}
                        </Text>
                      </View>
                    </View>
                  </View>
                </View>
              ))}
            </View>

            <View style={{ marginTop: 16 }}>
              <CustomButton
                title={`Commit & Save ${stagedList.length} Payments`}
                onPress={handleSaveImport}
                variant="primary"
                icon={<Ionicons name="checkmark-circle-outline" size={18} color="#FFFFFF" />}
              />
            </View>
          </View>
        )}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F9FAFB",
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    backgroundColor: "#FFFFFF",
    paddingHorizontal: 16,
    paddingVertical: 14,
    borderBottomWidth: 1,
    borderBottomColor: "#E5E7EB",
  },
  backBtn: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    flex: 1,
  },
  headerTitle: {
    fontSize: 15,
    fontWeight: "800",
    color: "#111827",
  },
  breadcrumbBadge: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
    backgroundColor: "#EEECFF",
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 8,
  },
  breadcrumbText: {
    fontSize: 11,
    fontWeight: "700",
    color: "#635BFF",
  },
  scrollArea: {
    flex: 1,
  },
  scrollContent: {
    padding: 16,
    gap: 14,
    paddingBottom: 40,
  },
  infoBanner: {
    flexDirection: "row",
    gap: 12,
    backgroundColor: "#EEECFF",
    borderRadius: 14,
    padding: 14,
    borderWidth: 1,
    borderColor: "#DDD6FE",
  },
  bannerIconWrap: {
    marginTop: 2,
  },
  bannerTitle: {
    fontSize: 13,
    fontWeight: "800",
    color: "#4338CA",
  },
  bannerDesc: {
    fontSize: 11,
    color: "#5B21B6",
    lineHeight: 16,
    marginTop: 3,
  },
  card: {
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
  cardTitle: {
    fontSize: 14,
    fontWeight: "800",
    color: "#111827",
  },
  cardSub: {
    fontSize: 11,
    color: "#6B7280",
    marginTop: 2,
    marginBottom: 12,
  },
  templateRow: {
    flexDirection: "row",
    gap: 10,
  },
  templateBtn: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 6,
    backgroundColor: "#F9FAFB",
    paddingVertical: 10,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: "#E5E7EB",
  },
  templateBtnText: {
    fontSize: 11,
    fontWeight: "700",
    color: "#374151",
  },
  dropzone: {
    alignItems: "center",
    justifyContent: "center",
    borderWidth: 1.5,
    borderColor: "#635BFF",
    borderStyle: "dashed",
    borderRadius: 14,
    backgroundColor: "#FAF9FF",
    paddingVertical: 28,
  },
  dropzoneIconWrap: {
    width: 52,
    height: 52,
    borderRadius: 26,
    backgroundColor: "#EEECFF",
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 10,
  },
  dropzoneTitle: {
    fontSize: 13,
    fontWeight: "700",
    color: "#111827",
  },
  dropzoneSub: {
    fontSize: 11,
    color: "#6B7280",
    marginTop: 2,
  },
  fileCard: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    backgroundColor: "#F9FAFB",
    borderRadius: 12,
    padding: 12,
    borderWidth: 1,
    borderColor: "#E5E7EB",
  },
  fileLeft: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
  },
  fileIcon: {
    width: 38,
    height: 38,
    borderRadius: 8,
    backgroundColor: "#EEECFF",
    alignItems: "center",
    justifyContent: "center",
  },
  fileName: {
    fontSize: 12,
    fontWeight: "700",
    color: "#111827",
  },
  fileMeta: {
    fontSize: 10,
    color: "#6B7280",
    marginTop: 2,
  },
  removeBtn: {
    padding: 4,
  },
  previewHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  badgeValid: {
    backgroundColor: "#DCFCE7",
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 6,
  },
  badgeValidText: {
    fontSize: 10,
    fontWeight: "700",
    color: "#16A34A",
  },
  previewList: {
    gap: 10,
    marginTop: 10,
  },
  previewItem: {
    backgroundColor: "#F9FAFB",
    borderRadius: 10,
    padding: 12,
    borderWidth: 1,
    borderColor: "#F3F4F6",
  },
  previewTop: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  previewClient: {
    fontSize: 12,
    fontWeight: "700",
    color: "#111827",
  },
  previewAmount: {
    fontSize: 13,
    fontWeight: "800",
    color: "#111827",
  },
  previewMeta: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginTop: 4,
  },
  previewMetaText: {
    fontSize: 11,
    color: "#6B7280",
  },
  statusPill: {
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 4,
  },
  statusPillValid: {
    backgroundColor: "#DCFCE7",
  },
  statusPillMapped: {
    backgroundColor: "#EEECFF",
  },
  statusPillWarn: {
    backgroundColor: "#FEF3C7",
  },
  statusPillText: {
    fontSize: 9,
    fontWeight: "700",
  },
  statusTextValid: {
    color: "#16A34A",
  },
  statusTextMapped: {
    color: "#635BFF",
  },
  statusTextWarn: {
    color: "#D97706",
  },
});
