import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  Alert,
  ActivityIndicator,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import * as DocumentPicker from "expo-document-picker";
import {
  ExtractedSalaryPacket,
  MOCK_EXTRACTED_SALARIES,
} from "@/data/salariesData";
import CustomButton from "@/components/ui/CustomButton";
import CustomModal from "@/components/ui/CustomModal";
import CustomInput from "@/components/ui/CustomInput";

const SALONS = [
  "Glamour Beauty Roma",
  "Style Studio Milano",
  "Chic Hair & Beauty",
];

interface NewSalaryUploadTabProps {
  onSuccess: () => void;
}

export default function NewSalaryUploadTab({ onSuccess }: NewSalaryUploadTabProps) {
  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [selectedSalon, setSelectedSalon] = useState(SALONS[0]);
  const [attachedFile, setAttachedFile] = useState<{ name: string; size: string } | null>(null);
  const [isExtracting, setIsExtracting] = useState(false);
  const [salaries, setSalaries] = useState<ExtractedSalaryPacket[]>([]);
  const [selectedEditSalary, setSelectedEditSalary] = useState<ExtractedSalaryPacket | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [termsAccepted, setTermsAccepted] = useState(true);

  // Edit State
  const [editName, setEditName] = useState("");
  const [editGross, setEditGross] = useState("");
  const [editNet, setEditNet] = useState("");
  const [editTfr, setEditTfr] = useState("");

  const handlePickDocument = async () => {
    try {
      const res = await DocumentPicker.getDocumentAsync({
        type: ["application/pdf", "application/zip"],
        copyToCacheDirectory: true,
      });

      if (!res.canceled) {
        const asset = res.assets[0];
        const sizeInMb = asset.size ? asset.size / (1024 * 1024) : 0;
        const sizeStr = asset.size
          ? sizeInMb >= 1
            ? `${sizeInMb.toFixed(2)} MB`
            : `${(asset.size / 1024).toFixed(0)} KB`
          : "3.2 MB";

        setAttachedFile({
          name: asset.name,
          size: sizeStr,
        });
      }
    } catch (e) {
      Alert.alert("Error", "Could not select file.");
    }
  };

  const handleStartExtraction = () => {
    if (!attachedFile) {
      Alert.alert("No File", "Please choose a Cedolini PDF or ZIP bundle first.");
      return;
    }

    setIsExtracting(true);
    setTimeout(() => {
      setIsExtracting(false);
      setSalaries(MOCK_EXTRACTED_SALARIES);
      setStep(2);
    }, 1500);
  };

  const handleOpenEdit = (item: ExtractedSalaryPacket) => {
    setSelectedEditSalary(item);
    setEditName(item.employeeName);
    setEditGross(item.grossSalary.toString());
    setEditNet(item.netSalary.toString());
    setEditTfr(item.trfThisYear.toString());
  };

  const handleSaveEdit = () => {
    if (!selectedEditSalary) return;

    setSalaries((prev) =>
      prev.map((s) =>
        s.id === selectedEditSalary.id
          ? {
              ...s,
              employeeName: editName,
              grossSalary: parseFloat(editGross) || s.grossSalary,
              netSalary: parseFloat(editNet) || s.netSalary,
              trfThisYear: parseFloat(editTfr) || s.trfThisYear,
              status: "Approved",
            }
          : s
      )
    );
    setSelectedEditSalary(null);
  };

  const handleSubmitAll = () => {
    if (!termsAccepted) {
      Alert.alert("Terms Required", "Please accept the verification declaration before dispatching.");
      return;
    }

    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      Alert.alert(
        "Salaries Dispatched",
        `${salaries.length} salary packets for ${selectedSalon} have been sent to the salon owner for payment authorization.`,
        [
          {
            text: "Go to Pending",
            onPress: onSuccess,
          },
        ]
      );
    }, 1200);
  };

  const totalGross = salaries.reduce((acc, curr) => acc + curr.grossSalary, 0);
  const totalNet = salaries.reduce((acc, curr) => acc + curr.netSalary, 0);
  const totalTfr = salaries.reduce((acc, curr) => acc + curr.trfThisYear, 0);

  return (
    <View style={styles.container}>
      {/* 3-Step Wizard Header Bar */}
      <View style={styles.stepProgressBar}>
        {[
          { stepNum: 1, label: "Upload & Extract" },
          { stepNum: 2, label: "Review & Verify" },
          { stepNum: 3, label: "Authorize & Send" },
        ].map((s) => (
          <TouchableOpacity
            key={s.stepNum}
            style={[styles.stepItem, step === s.stepNum && styles.stepItemActive]}
            onPress={() => {
              if (s.stepNum === 1 || salaries.length > 0) {
                setStep(s.stepNum as any);
              }
            }}
            activeOpacity={0.8}
          >
            <View
              style={[
                styles.stepCircle,
                step === s.stepNum && styles.stepCircleActive,
                step > s.stepNum && styles.stepCircleCompleted,
              ]}
            >
              {step > s.stepNum ? (
                <Ionicons name="checkmark" size={12} color="#FFFFFF" />
              ) : (
                <Text
                  style={[
                    styles.stepNumberText,
                    step === s.stepNum && styles.stepNumberTextActive,
                  ]}
                >
                  {s.stepNum}
                </Text>
              )}
            </View>
            <Text
              style={[
                styles.stepLabelText,
                step === s.stepNum && styles.stepLabelTextActive,
              ]}
              numberOfLines={1}
            >
              {s.label}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      {/* STEP 1: Upload & Extract */}
      {step === 1 && (
        <View style={styles.stepCard}>
          <Text style={styles.sectionTitle}>Step 1: Upload Cedolini & Extract Data</Text>
          <Text style={styles.sectionSubtitle}>
            Select target salon and attach the payroll PDF/ZIP generated by your payroll software.
          </Text>

          {/* Salon Selector */}
          <Text style={styles.inputLabel}>Select Salon *</Text>
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.pillsScroll}
          >
            {SALONS.map((salon) => (
              <TouchableOpacity
                key={salon}
                style={[
                  styles.selectPill,
                  selectedSalon === salon && styles.selectPillActive,
                ]}
                onPress={() => setSelectedSalon(salon)}
                activeOpacity={0.8}
              >
                <Ionicons
                  name="business-outline"
                  size={14}
                  color={selectedSalon === salon ? "#FFFFFF" : "#6B7280"}
                  style={{ marginRight: 6 }}
                />
                <Text
                  style={[
                    styles.selectPillText,
                    selectedSalon === salon && styles.selectPillTextActive,
                  ]}
                >
                  {salon}
                </Text>
              </TouchableOpacity>
            ))}
          </ScrollView>

          {/* Dropzone File Picker */}
          <Text style={styles.inputLabel}>Cedolini Document Bundle *</Text>
          {attachedFile ? (
            <View style={styles.fileAttachedBox}>
              <Ionicons name="document-text" size={32} color="#635BFF" style={{ marginRight: 12 }} />
              <View style={{ flex: 1 }}>
                <Text style={styles.attachedFileName} numberOfLines={1}>
                  {attachedFile.name}
                </Text>
                <Text style={styles.attachedFileSize}>{attachedFile.size} • Ready for OCR</Text>
              </View>
              <TouchableOpacity
                onPress={() => setAttachedFile(null)}
                style={styles.fileDeleteBtn}
              >
                <Ionicons name="trash-outline" size={20} color="#EF4444" />
              </TouchableOpacity>
            </View>
          ) : (
            <TouchableOpacity
              style={styles.filePickerBox}
              onPress={handlePickDocument}
              activeOpacity={0.8}
            >
              <View style={styles.uploadIconWrap}>
                <Ionicons name="cloud-upload-outline" size={32} color="#635BFF" />
              </View>
              <Text style={styles.filePickerTitle}>Tap to select Cedolini PDF/ZIP</Text>
              <Text style={styles.filePickerSub}>
                Compatible with Zucchetti, Wolters Kluwer, TeamSystem
              </Text>
            </TouchableOpacity>
          )}

          {/* Extract Button */}
          <CustomButton
            title={isExtracting ? "Extracting Cedolini..." : "Extract Salary Data (OCR)"}
            onPress={handleStartExtraction}
            variant="primary"
            disabled={isExtracting}
            style={{ marginTop: 10 }}
          />
        </View>
      )}

      {/* STEP 2: Review & Verify */}
      {step === 2 && (
        <View style={styles.stepCard}>
          <View style={styles.stepHeaderRow}>
            <View style={{ flex: 1, marginRight: 12 }}>
              <Text style={styles.sectionTitle}>Step 2: Review Extracted Packets</Text>
              <Text style={styles.sectionSubtitle}>
                {salaries.length} employee slips extracted from payroll document.
              </Text>
            </View>
            <TouchableOpacity
              style={styles.reExtractBtn}
              onPress={() => setStep(1)}
              activeOpacity={0.7}
            >
              <Ionicons name="refresh" size={13} color="#635BFF" style={{ marginRight: 4 }} />
              <Text style={styles.reExtractText}>Re-extract</Text>
            </TouchableOpacity>
          </View>

          {/* Extracted Items */}
          <View style={styles.extractedList}>
            {salaries.map((s) => (
              <View key={s.id} style={styles.extractedCard}>
                <View style={styles.extractedTop}>
                  <View style={styles.avatarWrap}>
                    <Text style={{ fontSize: 18 }}>{s.avatarEmoji}</Text>
                  </View>
                  <View style={{ flex: 1, marginHorizontal: 8 }}>
                    <Text style={styles.staffName} numberOfLines={1}>
                      {s.employeeName}
                    </Text>
                    <Text style={styles.staffMeta}>
                      {s.cf} • {s.period}
                    </Text>
                  </View>

                  <View style={styles.confidenceBadge}>
                    <Ionicons name="sparkles" size={10} color="#10B981" style={{ marginRight: 3 }} />
                    <Text style={styles.confidenceText}>{s.confidence}% AI</Text>
                  </View>
                </View>

                <View style={styles.extractedFigRow}>
                  <View>
                    <Text style={styles.figLabel}>Gross</Text>
                    <Text style={styles.figGross}>€{s.grossSalary.toFixed(2)}</Text>
                  </View>
                  <View style={{ alignItems: "center" }}>
                    <Text style={styles.figLabel}>TFR Provision</Text>
                    <Text style={styles.figTfr}>€{s.trfThisYear.toFixed(2)}</Text>
                  </View>
                  <View style={{ alignItems: "flex-end" }}>
                    <Text style={styles.figLabel}>Net Salary</Text>
                    <Text style={styles.figNet}>€{s.netSalary.toFixed(2)}</Text>
                  </View>
                </View>

                <View style={styles.extractedFooter}>
                  <Text style={styles.vendorText}>Engine: {s.vendor}</Text>
                  <TouchableOpacity
                    style={styles.editPacketBtn}
                    onPress={() => handleOpenEdit(s)}
                    activeOpacity={0.7}
                  >
                    <Ionicons name="create-outline" size={14} color="#635BFF" style={{ marginRight: 4 }} />
                    <Text style={styles.editPacketText}>Edit Values</Text>
                  </TouchableOpacity>
                </View>
              </View>
            ))}
          </View>

          <View style={{ flexDirection: "row", gap: 10, marginTop: 16 }}>
            <CustomButton
              title="Back"
              onPress={() => setStep(1)}
              variant="outline"
              style={{ flex: 1 }}
            />
            <CustomButton
              title="Proceed to Summary"
              onPress={() => setStep(3)}
              variant="primary"
              textStyle={{ fontSize: 13, textAlign: "center" }}
              style={{ flex: 1 }}
            />
          </View>
        </View>
      )}

      {/* STEP 3: Summary & Dispatch */}
      {step === 3 && (
        <View style={styles.stepCard}>
          <Text style={styles.sectionTitle}>Step 3: Payroll Summary & Authorization</Text>
          <Text style={styles.sectionSubtitle}>
            Verify aggregate payout totals before routing to salon owner for final signature.
          </Text>

          {/* Grand Total Box */}
          <View style={styles.summaryCard}>
            <View style={styles.summaryRow}>
              <Text style={styles.summaryLabel}>Total Staff Packets:</Text>
              <Text style={styles.summaryVal}>{salaries.length} Employees</Text>
            </View>
            <View style={styles.summaryRow}>
              <Text style={styles.summaryLabel}>Cumulative Gross Payroll:</Text>
              <Text style={styles.summaryVal}>€{totalGross.toLocaleString("en-US", { minimumFractionDigits: 2 })}</Text>
            </View>
            <View style={styles.summaryRow}>
              <Text style={styles.summaryLabel}>Accrued TFR Provision:</Text>
              <Text style={styles.summaryVal}>€{totalTfr.toLocaleString("en-US", { minimumFractionDigits: 2 })}</Text>
            </View>
            <View style={[styles.summaryRow, { borderTopWidth: 1, borderTopColor: "#E5E7EB", paddingTop: 10, marginTop: 4 }]}>
              <Text style={[styles.summaryLabel, { fontWeight: "700", color: "#111827" }]}>
                Net Payout (Bonifici):
              </Text>
              <Text style={[styles.summaryVal, { color: "#10B981", fontSize: 16, fontWeight: "800" }]}>
                €{totalNet.toLocaleString("en-US", { minimumFractionDigits: 2 })}
              </Text>
            </View>
          </View>

          {/* Terms Declaration */}
          <TouchableOpacity
            style={styles.termsRow}
            onPress={() => setTermsAccepted(!termsAccepted)}
            activeOpacity={0.8}
          >
            <Ionicons
              name={termsAccepted ? "checkbox" : "square-outline"}
              size={20}
              color={termsAccepted ? "#635BFF" : "#9CA3AF"}
              style={{ marginRight: 10 }}
            />
            <Text style={styles.termsText}>
              I confirm that the extracted cedolini match statutory INPS guidelines and collective agreements.
            </Text>
          </TouchableOpacity>

          <View style={{ flexDirection: "row", gap: 10, marginTop: 16 }}>
            <CustomButton
              title="Back"
              onPress={() => setStep(2)}
              variant="outline"
              style={{ flex: 1 }}
            />
            <CustomButton
              title={isSubmitting ? "Dispatching..." : "Send to Owner"}
              onPress={handleSubmitAll}
              variant="primary"
              disabled={isSubmitting}
              style={{ flex: 1 }}
            />
          </View>
        </View>
      )}

      {/* Edit Extracted Packet Modal */}
      {selectedEditSalary && (
        <CustomModal
          visible={!!selectedEditSalary}
          onClose={() => setSelectedEditSalary(null)}
          title={`Edit ${selectedEditSalary.employeeName}`}
        >
          <ScrollView
            showsVerticalScrollIndicator={false}
            contentContainerStyle={{ paddingBottom: 16 }}
          >
            <CustomInput
              label="Employee Name *"
              value={editName}
              onChangeText={setEditName}
            />
            <CustomInput
              label="Gross Salary (€) *"
              value={editGross}
              onChangeText={setEditGross}
              keyboardType="numeric"
            />
            <CustomInput
              label="Net Salary (€) *"
              value={editNet}
              onChangeText={setEditNet}
              keyboardType="numeric"
            />
            <CustomInput
              label="Monthly TFR Provision (€) *"
              value={editTfr}
              onChangeText={setEditTfr}
              keyboardType="numeric"
            />

            <View style={{ flexDirection: "row", gap: 10, marginTop: 12 }}>
              <CustomButton
                title="Cancel"
                onPress={() => setSelectedEditSalary(null)}
                variant="outline"
                style={{ flex: 1 }}
              />
              <CustomButton
                title="Save Changes"
                onPress={handleSaveEdit}
                variant="primary"
                style={{ flex: 1 }}
              />
            </View>
          </ScrollView>
        </CustomModal>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    gap: 16,
    paddingBottom: 28,
  },
  stepProgressBar: {
    flexDirection: "row",
    backgroundColor: "#FFFFFF",
    borderRadius: 14,
    padding: 8,
    borderWidth: 1,
    borderColor: "#E5E7EB",
  },
  stepItem: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: 6,
    borderRadius: 8,
  },
  stepItemActive: {
    backgroundColor: "#EEECFF",
  },
  stepCircle: {
    width: 20,
    height: 20,
    borderRadius: 10,
    backgroundColor: "#E5E7EB",
    alignItems: "center",
    justifyContent: "center",
    marginRight: 6,
  },
  stepCircleActive: {
    backgroundColor: "#635BFF",
  },
  stepCircleCompleted: {
    backgroundColor: "#10B981",
  },
  stepNumberText: {
    fontSize: 10,
    fontWeight: "700",
    color: "#6B7280",
  },
  stepNumberTextActive: {
    color: "#FFFFFF",
  },
  stepLabelText: {
    fontSize: 10,
    fontWeight: "600",
    color: "#6B7280",
  },
  stepLabelTextActive: {
    color: "#635BFF",
    fontWeight: "700",
  },
  stepCard: {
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
  sectionTitle: {
    fontSize: 15,
    fontWeight: "800",
    color: "#111827",
  },
  sectionSubtitle: {
    fontSize: 12,
    color: "#6B7280",
    marginTop: 2,
    marginBottom: 14,
  },
  inputLabel: {
    fontSize: 12,
    fontWeight: "700",
    color: "#374151",
    marginBottom: 8,
  },
  pillsScroll: {
    gap: 8,
    marginBottom: 16,
  },
  selectPill: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 12,
    paddingVertical: 7,
    borderRadius: 12,
    backgroundColor: "#F9FAFB",
    borderWidth: 1,
    borderColor: "#E5E7EB",
  },
  selectPillActive: {
    backgroundColor: "#635BFF",
    borderColor: "#635BFF",
  },
  selectPillText: {
    fontSize: 12,
    fontWeight: "600",
    color: "#4B5563",
  },
  selectPillTextActive: {
    color: "#FFFFFF",
    fontWeight: "700",
  },
  filePickerBox: {
    borderWidth: 1.5,
    borderStyle: "dashed",
    borderColor: "#635BFF",
    borderRadius: 14,
    padding: 24,
    alignItems: "center",
    backgroundColor: "#FAF9FF",
    marginBottom: 16,
  },
  uploadIconWrap: {
    width: 48,
    height: 48,
    borderRadius: 12,
    backgroundColor: "#EEECFF",
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 8,
  },
  filePickerTitle: {
    fontSize: 13,
    fontWeight: "700",
    color: "#635BFF",
    marginBottom: 2,
  },
  filePickerSub: {
    fontSize: 11,
    color: "#9CA3AF",
  },
  fileAttachedBox: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#EEECFF",
    borderRadius: 14,
    padding: 14,
    marginBottom: 16,
  },
  attachedFileName: {
    fontSize: 13,
    fontWeight: "700",
    color: "#111827",
  },
  attachedFileSize: {
    fontSize: 11,
    color: "#6B7280",
    marginTop: 2,
  },
  fileDeleteBtn: {
    padding: 6,
  },
  stepHeaderRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
    marginBottom: 14,
  },
  reExtractBtn: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#EEECFF",
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 8,
  },
  reExtractText: {
    fontSize: 11,
    fontWeight: "700",
    color: "#635BFF",
  },
  extractedList: {
    gap: 12,
  },
  extractedCard: {
    backgroundColor: "#F9FAFB",
    borderRadius: 14,
    padding: 12,
    borderWidth: 1,
    borderColor: "#E5E7EB",
  },
  extractedTop: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 10,
  },
  avatarWrap: {
    width: 34,
    height: 34,
    borderRadius: 8,
    backgroundColor: "#FFFFFF",
    alignItems: "center",
    justifyContent: "center",
    borderWidth: 1,
    borderColor: "#E5E7EB",
  },
  staffName: {
    fontSize: 13,
    fontWeight: "700",
    color: "#111827",
  },
  staffMeta: {
    fontSize: 10,
    color: "#6B7280",
    marginTop: 1,
  },
  confidenceBadge: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#DCFCE7",
    paddingHorizontal: 6,
    paddingVertical: 3,
    borderRadius: 6,
  },
  confidenceText: {
    fontSize: 10,
    fontWeight: "700",
    color: "#16A34A",
  },
  extractedFigRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    backgroundColor: "#FFFFFF",
    borderRadius: 10,
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderWidth: 1,
    borderColor: "#E5E7EB",
    marginBottom: 10,
  },
  figLabel: {
    fontSize: 9,
    color: "#9CA3AF",
    fontWeight: "500",
  },
  figGross: {
    fontSize: 12,
    fontWeight: "700",
    color: "#4B5563",
    marginTop: 1,
  },
  figTfr: {
    fontSize: 12,
    fontWeight: "700",
    color: "#635BFF",
    marginTop: 1,
  },
  figNet: {
    fontSize: 13,
    fontWeight: "800",
    color: "#10B981",
    marginTop: 1,
  },
  extractedFooter: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  vendorText: {
    fontSize: 10,
    color: "#9CA3AF",
  },
  editPacketBtn: {
    flexDirection: "row",
    alignItems: "center",
  },
  editPacketText: {
    fontSize: 11,
    fontWeight: "700",
    color: "#635BFF",
  },
  summaryCard: {
    backgroundColor: "#F9FAFB",
    borderRadius: 14,
    padding: 14,
    borderWidth: 1,
    borderColor: "#E5E7EB",
    gap: 8,
    marginBottom: 16,
  },
  summaryRow: {
    flexDirection: "row",
    justifyContent: "space-between",
  },
  summaryLabel: {
    fontSize: 12,
    color: "#4B5563",
  },
  summaryVal: {
    fontSize: 12,
    fontWeight: "700",
    color: "#111827",
  },
  termsRow: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#FAF9FF",
    borderRadius: 12,
    padding: 12,
    borderWidth: 1,
    borderColor: "#EEECFF",
  },
  termsText: {
    flex: 1,
    fontSize: 11,
    color: "#4B5563",
    lineHeight: 16,
  },
});
