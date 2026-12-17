import React from "react";
import {
  View,
  Text,
  StyleSheet,
  Modal,
  TouchableOpacity,
  ScrollView,
  Alert,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import Avatar from "@/components/Avatar";

interface ViewPayslipModalProps {
  visible: boolean;
  onClose: () => void;
  record: {
    name: string;
    uploader?: string;
    role: string;
    avatarUrl: string;
    month?: string;
    date: string;
    grossSalary?: string;
    netSalary?: string;
    trfMonthly?: string;
    cumulativeTrf?: string;
    iban?: string;
    netAmount?: string;
  } | null;
}

export default function ViewPayslipModal({
  visible,
  onClose,
  record,
}: ViewPayslipModalProps) {
  if (!record) return null;

  const handleDownload = () => {
    Alert.alert("Payslip Download", `Payslip PDF for ${record.name} (${record.month || "December 2024"}) downloaded successfully.`);
  };

  return (
    <Modal visible={visible} transparent animationType="fade" onRequestClose={onClose}>
      <TouchableOpacity style={styles.overlay} activeOpacity={1} onPress={onClose}>
        <TouchableOpacity style={styles.container} activeOpacity={1} onPress={(e) => e.stopPropagation()}>
          {/* Header */}
          <View style={styles.header}>
            <View>
              <Text style={styles.headerTitle}>Payslip Breakdown</Text>
              <Text style={styles.headerSub}>{record.month || "December 2024"}</Text>
            </View>
            <TouchableOpacity onPress={onClose} style={styles.closeBtn}>
              <Ionicons name="close" size={20} color="#64748B" />
            </TouchableOpacity>
          </View>

          <ScrollView style={styles.body} contentContainerStyle={styles.bodyContent} showsVerticalScrollIndicator={false}>
            {/* Employee Banner */}
            <View style={styles.employeeCard}>
              <Avatar name={record.name} uri={record.avatarUrl} size={46} />
              <View style={{ flex: 1 }}>
                <Text style={styles.empName}>{record.name}</Text>
                <Text style={styles.empRole}>{record.role} • Uploaded by {record.uploader || "Mario Rossi"}</Text>
              </View>
              <View style={styles.periodBadge}>
                <Text style={styles.periodText}>{record.date}</Text>
              </View>
            </View>

            {/* Earnings Breakdown */}
            <View style={styles.sectionCard}>
              <Text style={styles.sectionHeader}>EARNINGS & REMUNERATION</Text>
              <View style={styles.lineItem}>
                <Text style={styles.itemLabel}>Base Monthly Salary</Text>
                <Text style={styles.itemValue}>{record.grossSalary || "€ 3,200.00"}</Text>
              </View>
              <View style={styles.lineItem}>
                <Text style={styles.itemLabel}>Performance Commissions</Text>
                <Text style={styles.itemValue}>€ 0.00</Text>
              </View>
              <View style={[styles.lineItem, styles.lineItemTotal]}>
                <Text style={styles.itemTotalLabel}>Gross Salary</Text>
                <Text style={styles.itemTotalValue}>{record.grossSalary || "€ 3,200.00"}</Text>
              </View>
            </View>

            {/* Severance & TFR */}
            <View style={styles.sectionCard}>
              <Text style={styles.sectionHeader}>TFR & SEVERANCE ACCRUAL</Text>
              <View style={styles.lineItem}>
                <Text style={styles.itemLabel}>TFR Accrual (Monthly)</Text>
                <Text style={styles.itemValue}>{record.trfMonthly || "€ 600.00"}</Text>
              </View>
              <View style={styles.lineItem}>
                <Text style={styles.itemLabel}>Cumulative TFR Balance</Text>
                <Text style={styles.itemValue}>{record.cumulativeTrf || "€ 3,800.00"}</Text>
              </View>
            </View>

            {/* Payment Details */}
            <View style={styles.sectionCard}>
              <Text style={styles.sectionHeader}>PAYMENT METHOD & IBAN</Text>
              <View style={styles.lineItem}>
                <Text style={styles.itemLabel}>Bank IBAN</Text>
                <Text style={styles.itemValueMono}>{record.iban || "IT60 X054 ******** 123"}</Text>
              </View>
            </View>

            {/* Net Payout Summary Card */}
            <View style={styles.netCard}>
              <Text style={styles.netLabel}>Net Take-Home Pay</Text>
              <Text style={styles.netValue}>{record.netSalary || record.netAmount || "€ 2,600.00"}</Text>
            </View>
          </ScrollView>

          {/* Footer Actions */}
          <View style={styles.footer}>
            <TouchableOpacity style={styles.downloadBtn} onPress={handleDownload} activeOpacity={0.85}>
              <Ionicons name="download-outline" size={16} color="#635BFF" />
              <Text style={styles.downloadBtnText}>Download PDF</Text>
            </TouchableOpacity>

            <TouchableOpacity style={styles.closeActionBtn} onPress={onClose} activeOpacity={0.85}>
              <Text style={styles.closeActionBtnText}>Close</Text>
            </TouchableOpacity>
          </View>
        </TouchableOpacity>
      </TouchableOpacity>
    </Modal>
  );
}

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.5)",
    justifyContent: "center",
    alignItems: "center",
    padding: 16,
  },
  container: {
    width: "100%",
    maxWidth: 420,
    maxHeight: "88%",
    backgroundColor: "#FFFFFF",
    borderRadius: 16,
    overflow: "hidden",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.15,
    shadowRadius: 20,
    elevation: 10,
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 20,
    paddingVertical: 16,
    borderBottomWidth: 1,
    borderBottomColor: "#E2E8F0",
  },
  headerTitle: {
    fontSize: 16,
    fontFamily: "Manrope_700Bold",
    color: "#1E293B",
  },
  headerSub: {
    fontSize: 12,
    fontFamily: "Manrope_500Medium",
    color: "#64748B",
    marginTop: 2,
  },
  closeBtn: {
    padding: 4,
  },
  body: {
    maxHeight: 480,
  },
  bodyContent: {
    padding: 20,
    gap: 14,
  },
  employeeCard: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    backgroundColor: "#F8FAFC",
    padding: 14,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: "#E2E8F0",
  },
  empName: {
    fontSize: 15,
    fontFamily: "Manrope_700Bold",
    color: "#1E293B",
  },
  empRole: {
    fontSize: 11,
    fontFamily: "Manrope_500Medium",
    color: "#64748B",
    marginTop: 2,
  },
  periodBadge: {
    backgroundColor: "#EEF2FF",
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 8,
  },
  periodText: {
    fontSize: 11,
    fontFamily: "Manrope_700Bold",
    color: "#635BFF",
  },
  sectionCard: {
    backgroundColor: "#FFFFFF",
    borderRadius: 10,
    borderWidth: 1,
    borderColor: "#E2E8F0",
    padding: 14,
    gap: 10,
  },
  sectionHeader: {
    fontSize: 11,
    fontFamily: "Manrope_700Bold",
    color: "#94A3B8",
    letterSpacing: 0.5,
  },
  lineItem: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  itemLabel: {
    fontSize: 13,
    fontFamily: "Manrope_500Medium",
    color: "#475569",
  },
  itemValue: {
    fontSize: 13,
    fontFamily: "Manrope_600SemiBold",
    color: "#1E293B",
  },
  itemValueMono: {
    fontSize: 12,
    fontFamily: "Manrope_600SemiBold",
    color: "#1E293B",
  },
  lineItemTotal: {
    borderTopWidth: 1,
    borderTopColor: "#F1F5F9",
    paddingTop: 8,
    marginTop: 2,
  },
  itemTotalLabel: {
    fontSize: 13,
    fontFamily: "Manrope_700Bold",
    color: "#1E293B",
  },
  itemTotalValue: {
    fontSize: 14,
    fontFamily: "Manrope_700Bold",
    color: "#1E293B",
  },
  netCard: {
    backgroundColor: "#635BFF",
    borderRadius: 12,
    padding: 16,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  netLabel: {
    fontSize: 14,
    fontFamily: "Manrope_700Bold",
    color: "#FFFFFF",
  },
  netValue: {
    fontSize: 18,
    fontFamily: "Manrope_700Bold",
    color: "#FFFFFF",
  },
  footer: {
    flexDirection: "row",
    gap: 12,
    paddingHorizontal: 20,
    paddingVertical: 14,
    borderTopWidth: 1,
    borderTopColor: "#E2E8F0",
    backgroundColor: "#FFFFFF",
  },
  downloadBtn: {
    flex: 1,
    height: 44,
    borderRadius: 8,
    backgroundColor: "#EEF2FF",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 6,
  },
  downloadBtnText: {
    fontSize: 13,
    fontFamily: "Manrope_700Bold",
    color: "#635BFF",
  },
  closeActionBtn: {
    flex: 1,
    height: 44,
    borderRadius: 8,
    backgroundColor: "#1E293B",
    alignItems: "center",
    justifyContent: "center",
  },
  closeActionBtnText: {
    fontSize: 13,
    fontFamily: "Manrope_700Bold",
    color: "#FFFFFF",
  },
});
