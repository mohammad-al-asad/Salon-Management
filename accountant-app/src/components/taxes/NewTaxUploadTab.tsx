import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  TextInput,
  Alert,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import * as DocumentPicker from "expo-document-picker";
import CustomInput from "@/components/ui/CustomInput";
import CustomButton from "@/components/ui/CustomButton";

const TAX_TYPES = [
  "VAT",
  "Income Tax",
  "Social Security",
  "Property Tax",
  "Corporate Tax",
  "Sales Tax",
  "Other",
];

const SALONS = [
  "Chic Hair & Beauty",
  "Glamour Beauty Roma",
  "Style Studio Milano",
  "Urban Elegance",
  "Luxe Lounge",
];

interface NewTaxUploadTabProps {
  onSuccess: () => void;
}

export default function NewTaxUploadTab({ onSuccess }: NewTaxUploadTabProps) {
  const [selectedSalon, setSelectedSalon] = useState(SALONS[0]);
  const [selectedTaxType, setSelectedTaxType] = useState(TAX_TYPES[0]);
  const [taxPeriod, setTaxPeriod] = useState("Q3 2026");
  const [taxAmount, setTaxAmount] = useState("");
  const [notes, setNotes] = useState("");
  const [attachedFile, setAttachedFile] = useState<{ name: string; size: string; uri: string } | null>(null);

  const handlePickDocument = async () => {
    try {
      const res = await DocumentPicker.getDocumentAsync({
        type: ["application/pdf", "image/*"],
        copyToCacheDirectory: true,
      });

      if (!res.canceled) {
        const asset = res.assets[0];
        const sizeInMb = asset.size ? asset.size / (1024 * 1024) : 0;
        const sizeStr = asset.size
          ? sizeInMb >= 1
            ? `${sizeInMb.toFixed(2)} MB`
            : `${(asset.size / 1024).toFixed(0)} KB`
          : "1.4 MB";

        setAttachedFile({
          name: asset.name,
          size: sizeStr,
          uri: asset.uri,
        });
      }
    } catch (e) {
      Alert.alert("Error", "Could not select file.");
    }
  };

  const handleSubmit = () => {
    if (!attachedFile && !taxAmount.trim()) {
      Alert.alert("Missing Details", "Please attach a tax PDF or specify an amount.");
      return;
    }

    Alert.alert(
      "Tax Declaration Uploaded",
      `Declaration for ${selectedSalon} (${selectedTaxType} - ${taxPeriod}) has been saved and queued for filing.`,
      [
        {
          text: "OK",
          onPress: () => {
            setTaxAmount("");
            setNotes("");
            setAttachedFile(null);
            onSuccess();
          },
        },
      ]
    );
  };

  return (
    <View style={styles.container}>
      <View style={styles.formCard}>
        {/* Salon Selector */}
        <Text style={styles.fieldLabel}>Select Salon *</Text>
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

        {/* Tax Type Selector */}
        <Text style={styles.fieldLabel}>Tax Type *</Text>
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.pillsScroll}
        >
          {TAX_TYPES.map((type) => (
            <TouchableOpacity
              key={type}
              style={[
                styles.selectPill,
                selectedTaxType === type && styles.selectPillActive,
              ]}
              onPress={() => setSelectedTaxType(type)}
              activeOpacity={0.8}
            >
              <Text
                style={[
                  styles.selectPillText,
                  selectedTaxType === type && styles.selectPillTextActive,
                ]}
              >
                {type}
              </Text>
            </TouchableOpacity>
          ))}
        </ScrollView>

        {/* Period & Amount Row */}
        <View style={styles.inputRow}>
          <View style={{ flex: 1 }}>
            <CustomInput
              label="Filing Period *"
              value={taxPeriod}
              onChangeText={setTaxPeriod}
              placeholder="e.g. Q3 2026 or Dec 2026"
              iconName="calendar-outline"
            />
          </View>
          <View style={{ flex: 1 }}>
            <CustomInput
              label="Declared Amount *"
              value={taxAmount}
              onChangeText={setTaxAmount}
              placeholder="e.g. 4200.00"
              iconName="cash-outline"
              keyboardType="numeric"
            />
          </View>
        </View>

        {/* Dropzone Container matching web */}
        <Text style={styles.fieldLabel}>Drop Tax Document *</Text>
        <Text style={styles.dropzoneSub}>
          You can upload multiple employees in one PDF file
        </Text>

        {attachedFile ? (
          <View style={styles.fileAttachedBox}>
            <Ionicons name="document-text" size={32} color="#635BFF" style={{ marginRight: 12 }} />
            <View style={{ flex: 1 }}>
              <Text style={styles.attachedFileName} numberOfLines={1}>
                {attachedFile.name}
              </Text>
              <Text style={styles.attachedFileSize}>{attachedFile.size} • Ready for filing</Text>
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
            <Text style={styles.filePickerTitle}>Tap to browse Modello F24 or Tax PDF</Text>
            <Text style={styles.filePickerSub}>Supports PDF, JPEG, PNG up to 25MB</Text>
          </TouchableOpacity>
        )}

        {/* Notes Textarea */}
        <Text style={styles.fieldLabel}>Notes & Instructions</Text>
        <TextInput
          style={styles.notesInput}
          multiline
          numberOfLines={3}
          value={notes}
          onChangeText={setNotes}
          placeholder="Add any accountant notes or tax credit offsets..."
          placeholderTextColor="#9CA3AF"
          textAlignVertical="top"
        />

        {/* Action Buttons */}
        <View style={styles.buttonsRow}>
          <CustomButton
            title="Cancel"
            onPress={() => {
              setTaxAmount("");
              setNotes("");
              setAttachedFile(null);
            }}
            variant="outline"
            style={{ flex: 1 }}
          />
          <CustomButton
            title="Save & Upload"
            onPress={handleSubmit}
            variant="primary"
            style={{ flex: 1 }}
          />
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingBottom: 28,
  },
  formCard: {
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
  fieldLabel: {
    fontSize: 13,
    fontWeight: "700",
    color: "#374151",
    marginBottom: 8,
    marginTop: 4,
  },
  dropzoneSub: {
    fontSize: 11,
    color: "#6B7280",
    marginTop: -4,
    marginBottom: 10,
  },
  pillsScroll: {
    gap: 8,
    marginBottom: 14,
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
  inputRow: {
    flexDirection: "row",
    gap: 12,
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
  notesInput: {
    backgroundColor: "#F9FAFB",
    borderRadius: 12,
    padding: 12,
    borderWidth: 1,
    borderColor: "#E5E7EB",
    fontSize: 13,
    color: "#111827",
    minHeight: 80,
    marginBottom: 20,
  },
  buttonsRow: {
    flexDirection: "row",
    gap: 12,
  },
});
