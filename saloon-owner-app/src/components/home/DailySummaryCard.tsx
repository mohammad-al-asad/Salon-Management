import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Modal,
  TextInput,
  Alert,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
} from "react-native";
import { Ionicons, MaterialCommunityIcons } from "@expo/vector-icons";
import { useRouter } from "expo-router";

export default function DailySummaryCard() {
  const router = useRouter();
  const [isRegisterOpen, setIsRegisterOpen] = useState(true);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  
  // Modals
  const [isNewReceiptOpen, setIsNewReceiptOpen] = useState(false);
  const [isRegisterModalOpen, setIsRegisterModalOpen] = useState(false);
  
  // New Receipt Form State
  const [clientName, setClientName] = useState("");
  const [serviceName, setServiceName] = useState("");
  const [amount, setAmount] = useState("");
  const [paymentType, setPaymentType] = useState<"Cash" | "Card" | "Online">("Card");

  // Daily totals state
  const [totalReceived, setTotalReceived] = useState(2300);
  const [receiptsCount, setReceiptsCount] = useState(12);
  const [lastReceipt, setLastReceipt] = useState("#R1042");

  const handleCreateReceipt = () => {
    if (!clientName || !amount) {
      Alert.alert("Missing Information", "Please enter customer name and amount.");
      return;
    }

    const numAmount = parseFloat(amount.replace(/[^0-9.]/g, "")) || 0;
    setTotalReceived((prev) => prev + numAmount);
    setReceiptsCount((prev) => prev + 1);
    const newId = `#R${Math.floor(1000 + Math.random() * 9000)}`;
    setLastReceipt(newId);

    setIsNewReceiptOpen(false);
    setClientName("");
    setServiceName("");
    setAmount("");

    Alert.alert("Receipt Created", `Receipt ${newId} for €${numAmount.toFixed(2)} generated successfully!`);
  };

  const handleToggleRegister = () => {
    setIsRegisterOpen(!isRegisterOpen);
    setIsRegisterModalOpen(false);
    Alert.alert(
      "Cash Register Updated",
      isRegisterOpen
        ? "Cash register closed successfully for today."
        : "Cash register opened and initialized for today."
    );
  };

  return (
    <View style={styles.card}>
      {/* Header */}
      <View style={styles.headerRow}>
        <Text style={styles.title}>Daily Summary</Text>

        <View style={styles.headerRight}>
          {isRegisterOpen ? (
            <View style={styles.statusPillOpen}>
              <View style={styles.statusDotOpen} />
              <Text style={styles.statusTextOpen}>REGISTER OPEN</Text>
            </View>
          ) : (
            <View style={styles.statusPillClosed}>
              <View style={styles.statusDotClosed} />
              <Text style={styles.statusTextClosed}>REGISTER CLOSED</Text>
            </View>
          )}

          <TouchableOpacity
            style={styles.moreBtn}
            onPress={() => setIsMenuOpen(true)}
            activeOpacity={0.7}
          >
            <Ionicons name="ellipsis-vertical" size={16} color="#64748B" />
          </TouchableOpacity>
        </View>
      </View>

      {/* Metrics Row */}
      <View style={styles.metricsRow}>
        <View style={styles.metricBox}>
          <Text style={styles.metricValue}>€ {totalReceived.toLocaleString()}</Text>
          <Text style={[styles.metricLabel, { color: "#635BFF" }]}>Total received</Text>
        </View>
        <View style={styles.metricBox}>
          <Text style={styles.metricValue}>{receiptsCount}</Text>
          <Text style={[styles.metricLabel, { color: "#10B981" }]}>Receipts issued</Text>
        </View>
        <View style={styles.metricBox}>
          <Text style={styles.metricValue}>{lastReceipt}</Text>
          <Text style={[styles.metricLabel, { color: "#14B8A6" }]}>Last receipt</Text>
        </View>
      </View>

      {/* Purple Action Panel */}
      <View style={styles.actionPanel}>
        {/* Action 1: New Receipt */}
        <TouchableOpacity
          style={styles.actionBtnWhite}
          onPress={() => setIsNewReceiptOpen(true)}
          activeOpacity={0.85}
        >
          <View style={styles.actionIconPurple}>
            <Ionicons name="add" size={20} color="#FFFFFF" />
          </View>
          <Text style={styles.actionTitleDark}>New Receipt</Text>
          <Text style={styles.actionSubtitleDark}>Create a receipt</Text>
        </TouchableOpacity>

        {/* Action 2: Receipt History */}
        <TouchableOpacity
          style={styles.actionBtnGlass}
          onPress={() => router.push("/payments")}
          activeOpacity={0.85}
        >
          <View style={styles.actionIconGlass}>
            <Ionicons name="receipt-outline" size={18} color="#FFFFFF" />
          </View>
          <Text style={styles.actionTitleLight}>History</Text>
          <Text style={styles.actionSubtitleLight}>Receipt logs</Text>
        </TouchableOpacity>

        {/* Action 3: Open / Close Register */}
        <TouchableOpacity
          style={styles.actionBtnGlass}
          onPress={() => setIsRegisterModalOpen(true)}
          activeOpacity={0.85}
        >
          <View style={styles.actionIconGlass}>
            <Ionicons
              name={isRegisterOpen ? "close" : "play"}
              size={18}
              color="#FFFFFF"
            />
          </View>
          <Text style={styles.actionTitleLight}>
            {isRegisterOpen ? "Close Register" : "Open Register"}
          </Text>
          <Text style={styles.actionSubtitleLight}>
            {isRegisterOpen ? "End day" : "Start day"}
          </Text>
        </TouchableOpacity>
      </View>

      {/* NEW RECEIPT MODAL */}
      <Modal
        visible={isNewReceiptOpen}
        transparent
        animationType="slide"
        onRequestClose={() => setIsNewReceiptOpen(false)}
      >
        <KeyboardAvoidingView
          behavior={Platform.OS === "ios" ? "padding" : "height"}
          style={styles.modalOverlay}
        >
          <View style={styles.modalContent}>
            <View style={styles.modalHeader}>
              <View>
                <Text style={styles.modalTitle}>Create New Receipt</Text>
                <Text style={styles.modalSubtitle}>Issue an instant sale receipt</Text>
              </View>
              <TouchableOpacity
                onPress={() => setIsNewReceiptOpen(false)}
                style={styles.modalCloseBtn}
              >
                <Ionicons name="close" size={20} color="#64748B" />
              </TouchableOpacity>
            </View>

            <ScrollView showsVerticalScrollIndicator={false}>
              <View style={styles.inputGroup}>
                <Text style={styles.inputLabel}>Client Name *</Text>
                <TextInput
                  style={styles.textInput}
                  placeholder="e.g. Maria Rodriguez"
                  placeholderTextColor="#94A3B8"
                  value={clientName}
                  onChangeText={setClientName}
                />
              </View>

              <View style={styles.inputGroup}>
                <Text style={styles.inputLabel}>Service / Item</Text>
                <TextInput
                  style={styles.textInput}
                  placeholder="e.g. Balayage & Cut"
                  placeholderTextColor="#94A3B8"
                  value={serviceName}
                  onChangeText={setServiceName}
                />
              </View>

              <View style={styles.inputGroup}>
                <Text style={styles.inputLabel}>Amount (€) *</Text>
                <TextInput
                  style={styles.textInput}
                  placeholder="0.00"
                  placeholderTextColor="#94A3B8"
                  keyboardType="decimal-pad"
                  value={amount}
                  onChangeText={setAmount}
                />
              </View>

              <Text style={styles.inputLabel}>Payment Method</Text>
              <View style={styles.paymentMethodRow}>
                {(["Card", "Cash", "Online"] as const).map((method) => {
                  const isSelected = paymentType === method;
                  return (
                    <TouchableOpacity
                      key={method}
                      style={[
                        styles.paymentMethodChip,
                        isSelected && styles.paymentMethodChipActive,
                      ]}
                      onPress={() => setPaymentType(method)}
                    >
                      <Text
                        style={[
                          styles.paymentMethodText,
                          isSelected && styles.paymentMethodTextActive,
                        ]}
                      >
                        {method}
                      </Text>
                    </TouchableOpacity>
                  );
                })}
              </View>

              <TouchableOpacity
                style={styles.createReceiptBtn}
                onPress={handleCreateReceipt}
                activeOpacity={0.85}
              >
                <Text style={styles.createReceiptBtnText}>Generate Receipt</Text>
              </TouchableOpacity>
            </ScrollView>
          </View>
        </KeyboardAvoidingView>
      </Modal>

      {/* REGISTER OPEN/CLOSE CONFIRMATION MODAL */}
      <Modal
        visible={isRegisterModalOpen}
        transparent
        animationType="fade"
        onRequestClose={() => setIsRegisterModalOpen(false)}
      >
        <View style={styles.modalOverlayCenter}>
          <View style={styles.confirmBox}>
            <View
              style={[
                styles.confirmIconCircle,
                { backgroundColor: isRegisterOpen ? "#FEE2E2" : "#DCFCE7" },
              ]}
            >
              <Ionicons
                name={isRegisterOpen ? "lock-closed-outline" : "key-outline"}
                size={28}
                color={isRegisterOpen ? "#EF4444" : "#10B981"}
              />
            </View>

            <Text style={styles.confirmTitle}>
              {isRegisterOpen ? "Close Cash Register?" : "Open Cash Register?"}
            </Text>
            <Text style={styles.confirmDesc}>
              {isRegisterOpen
                ? "This will finalize today's transactions and lock the cash drawer until tomorrow."
                : "This will initialize a new session and enable receipts issuing for the day."}
            </Text>

            <View style={styles.confirmBtnRow}>
              <TouchableOpacity
                style={styles.cancelBtn}
                onPress={() => setIsRegisterModalOpen(false)}
              >
                <Text style={styles.cancelBtnText}>Cancel</Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={[
                  styles.actionConfirmBtn,
                  { backgroundColor: isRegisterOpen ? "#EF4444" : "#10B981" },
                ]}
                onPress={handleToggleRegister}
              >
                <Text style={styles.actionConfirmBtnText}>
                  {isRegisterOpen ? "Yes, Close Register" : "Yes, Open Register"}
                </Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>

      {/* MORE OPTIONS SHEET */}
      <Modal
        visible={isMenuOpen}
        transparent
        animationType="fade"
        onRequestClose={() => setIsMenuOpen(false)}
      >
        <TouchableOpacity
          style={styles.modalOverlayCenter}
          activeOpacity={1}
          onPress={() => setIsMenuOpen(false)}
        >
          <View style={styles.menuBox}>
            <TouchableOpacity
              style={styles.menuItem}
              onPress={() => {
                setIsMenuOpen(false);
                Alert.alert("Cash Register Settings", "Drawer connected. Hardware synced via Bluetooth.");
              }}
            >
              <Ionicons name="settings-outline" size={18} color="#635BFF" />
              <Text style={styles.menuItemText}>Cash Register Settings</Text>
            </TouchableOpacity>

            <View style={styles.menuDivider} />

            <TouchableOpacity
              style={styles.menuItem}
              onPress={() => {
                setIsMenuOpen(false);
                Alert.alert("Export Report", "Daily summary exported to PDF successfully.");
              }}
            >
              <Ionicons name="download-outline" size={18} color="#10B981" />
              <Text style={styles.menuItemText}>Export Daily Report</Text>
            </TouchableOpacity>
          </View>
        </TouchableOpacity>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: "#FFFFFF",
    borderRadius: 20,
    borderWidth: 1,
    borderColor: "#E2E8F0",
    padding: 18,
    marginHorizontal: 20,
    marginBottom: 16,
    shadowColor: "#000000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.03,
    shadowRadius: 10,
    elevation: 2,
  },
  headerRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 16,
  },
  title: {
    fontSize: 16,
    fontFamily: "Manrope_700Bold",
    color: "#1E293B",
  },
  headerRight: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },
  statusPillOpen: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#ECFDF5",
    borderWidth: 1,
    borderColor: "#A7F3D0",
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 20,
    gap: 5,
  },
  statusDotOpen: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: "#10B981",
  },
  statusTextOpen: {
    fontSize: 10,
    fontFamily: "Manrope_700Bold",
    color: "#10B981",
  },
  statusPillClosed: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#FFE4E6",
    borderWidth: 1,
    borderColor: "#FECDD3",
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 20,
    gap: 5,
  },
  statusDotClosed: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: "#F43F5E",
  },
  statusTextClosed: {
    fontSize: 10,
    fontFamily: "Manrope_700Bold",
    color: "#F43F5E",
  },
  moreBtn: {
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: "#F1F5F9",
    alignItems: "center",
    justifyContent: "center",
  },
  metricsRow: {
    flexDirection: "row",
    gap: 8,
    marginBottom: 16,
  },
  metricBox: {
    flex: 1,
    borderWidth: 1,
    borderColor: "#E2E8F0",
    borderRadius: 12,
    padding: 10,
    backgroundColor: "#F8FAFC",
  },
  metricValue: {
    fontSize: 16,
    fontFamily: "Manrope_700Bold",
    color: "#1E293B",
    marginBottom: 2,
  },
  metricLabel: {
    fontSize: 10,
    fontFamily: "Manrope_600SemiBold",
  },
  actionPanel: {
    backgroundColor: "#635BFF",
    borderRadius: 16,
    padding: 12,
    flexDirection: "row",
    gap: 8,
  },
  actionBtnWhite: {
    flex: 1.1,
    backgroundColor: "#FFFFFF",
    borderRadius: 12,
    padding: 10,
    justifyContent: "center",
    shadowColor: "#000000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },
  actionIconPurple: {
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: "#635BFF",
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 6,
  },
  actionTitleDark: {
    fontSize: 11,
    fontFamily: "Manrope_700Bold",
    color: "#1E293B",
  },
  actionSubtitleDark: {
    fontSize: 9,
    fontFamily: "Manrope_500Medium",
    color: "#94A3B8",
  },
  actionBtnGlass: {
    flex: 1,
    backgroundColor: "rgba(255, 255, 255, 0.12)",
    borderRadius: 12,
    padding: 10,
    justifyContent: "center",
  },
  actionIconGlass: {
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: "rgba(255, 255, 255, 0.2)",
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 6,
  },
  actionTitleLight: {
    fontSize: 11,
    fontFamily: "Manrope_700Bold",
    color: "#FFFFFF",
  },
  actionSubtitleLight: {
    fontSize: 9,
    fontFamily: "Manrope_500Medium",
    color: "rgba(255, 255, 255, 0.75)",
  },

  // Modals Styles
  modalOverlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.5)",
    justifyContent: "flex-end",
  },
  modalContent: {
    backgroundColor: "#FFFFFF",
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    padding: 24,
    maxHeight: "85%",
  },
  modalHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
    marginBottom: 20,
  },
  modalTitle: {
    fontSize: 18,
    fontFamily: "Manrope_700Bold",
    color: "#1E293B",
  },
  modalSubtitle: {
    fontSize: 12,
    fontFamily: "Manrope_400Regular",
    color: "#64748B",
    marginTop: 2,
  },
  modalCloseBtn: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: "#F1F5F9",
    alignItems: "center",
    justifyContent: "center",
  },
  inputGroup: {
    marginBottom: 14,
  },
  inputLabel: {
    fontSize: 12,
    fontFamily: "Manrope_600SemiBold",
    color: "#475569",
    marginBottom: 6,
  },
  textInput: {
    borderWidth: 1,
    borderColor: "#E2E8F0",
    borderRadius: 10,
    paddingHorizontal: 12,
    height: 44,
    fontSize: 14,
    fontFamily: "Manrope_500Medium",
    color: "#1E293B",
    backgroundColor: "#F8FAFC",
  },
  paymentMethodRow: {
    flexDirection: "row",
    gap: 8,
    marginBottom: 20,
  },
  paymentMethodChip: {
    flex: 1,
    borderWidth: 1,
    borderColor: "#E2E8F0",
    borderRadius: 10,
    paddingVertical: 10,
    alignItems: "center",
    backgroundColor: "#F8FAFC",
  },
  paymentMethodChipActive: {
    backgroundColor: "#EEF2FF",
    borderColor: "#635BFF",
  },
  paymentMethodText: {
    fontSize: 12,
    fontFamily: "Manrope_600SemiBold",
    color: "#64748B",
  },
  paymentMethodTextActive: {
    color: "#635BFF",
  },
  createReceiptBtn: {
    backgroundColor: "#635BFF",
    borderRadius: 12,
    height: 48,
    alignItems: "center",
    justifyContent: "center",
    shadowColor: "#635BFF",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 8,
    elevation: 3,
    marginBottom: 16,
  },
  createReceiptBtnText: {
    fontSize: 14,
    fontFamily: "Manrope_700Bold",
    color: "#FFFFFF",
  },

  // Confirm Modal
  modalOverlayCenter: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.5)",
    alignItems: "center",
    justifyContent: "center",
    padding: 24,
  },
  confirmBox: {
    width: "100%",
    backgroundColor: "#FFFFFF",
    borderRadius: 20,
    padding: 24,
    alignItems: "center",
  },
  confirmIconCircle: {
    width: 60,
    height: 60,
    borderRadius: 30,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 16,
  },
  confirmTitle: {
    fontSize: 18,
    fontFamily: "Manrope_700Bold",
    color: "#1E293B",
    marginBottom: 8,
    textAlign: "center",
  },
  confirmDesc: {
    fontSize: 13,
    fontFamily: "Manrope_400Regular",
    color: "#64748B",
    textAlign: "center",
    lineHeight: 18,
    marginBottom: 24,
  },
  confirmBtnRow: {
    flexDirection: "row",
    gap: 12,
    width: "100%",
  },
  cancelBtn: {
    flex: 1,
    borderWidth: 1,
    borderColor: "#E2E8F0",
    borderRadius: 10,
    height: 44,
    alignItems: "center",
    justifyContent: "center",
  },
  cancelBtnText: {
    fontSize: 13,
    fontFamily: "Manrope_600SemiBold",
    color: "#64748B",
  },
  actionConfirmBtn: {
    flex: 1.5,
    borderRadius: 10,
    height: 44,
    alignItems: "center",
    justifyContent: "center",
  },
  actionConfirmBtnText: {
    fontSize: 13,
    fontFamily: "Manrope_700Bold",
    color: "#FFFFFF",
  },

  // Menu Sheet
  menuBox: {
    width: 240,
    backgroundColor: "#FFFFFF",
    borderRadius: 14,
    borderWidth: 1,
    borderColor: "#E2E8F0",
    paddingVertical: 8,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.12,
    shadowRadius: 16,
    elevation: 6,
  },
  menuItem: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    paddingHorizontal: 16,
    paddingVertical: 12,
  },
  menuItemText: {
    fontSize: 13,
    fontFamily: "Manrope_600SemiBold",
    color: "#1E293B",
  },
  menuDivider: {
    height: 1,
    backgroundColor: "#F1F5F9",
  },
});
