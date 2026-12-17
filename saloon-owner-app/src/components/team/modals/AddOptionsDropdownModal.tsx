import React from "react";
import {
  View,
  Text,
  StyleSheet,
  Modal,
  TouchableOpacity,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";

interface AddOptionsDropdownModalProps {
  visible: boolean;
  onClose: () => void;
  onSelectOption: (option: "time_off" | "blocked_time" | "closed_period" | "employee" | "shift") => void;
}

export default function AddOptionsDropdownModal({
  visible,
  onClose,
  onSelectOption,
}: AddOptionsDropdownModalProps) {
  return (
    <Modal visible={visible} transparent animationType="fade" onRequestClose={onClose}>
      <TouchableOpacity style={styles.overlay} activeOpacity={1} onPress={onClose}>
        <View style={styles.dropdownCard}>
          <TouchableOpacity
            style={styles.optionItem}
            onPress={() => {
              onClose();
              onSelectOption("time_off");
            }}
            activeOpacity={0.7}
          >
            <Ionicons name="calendar-outline" size={18} color="#635BFF" style={styles.optionIcon} />
            <Text style={styles.optionText}>Add Time Off</Text>
          </TouchableOpacity>

          <View style={styles.divider} />

          <TouchableOpacity
            style={styles.optionItem}
            onPress={() => {
              onClose();
              onSelectOption("blocked_time");
            }}
            activeOpacity={0.7}
          >
            <Ionicons name="lock-closed-outline" size={18} color="#0D9488" style={styles.optionIcon} />
            <Text style={styles.optionText}>Add Blocked Time</Text>
          </TouchableOpacity>

          <View style={styles.divider} />

          <TouchableOpacity
            style={styles.optionItem}
            onPress={() => {
              onClose();
              onSelectOption("closed_period");
            }}
            activeOpacity={0.7}
          >
            <Ionicons name="business-outline" size={18} color="#F59E0B" style={styles.optionIcon} />
            <Text style={styles.optionText}>Business Closed Period</Text>
          </TouchableOpacity>

          <View style={styles.divider} />

          <TouchableOpacity
            style={styles.optionItem}
            onPress={() => {
              onClose();
              onSelectOption("shift");
            }}
            activeOpacity={0.7}
          >
            <Ionicons name="time-outline" size={18} color="#3B82F6" style={styles.optionIcon} />
            <Text style={styles.optionText}>Add Shift / Schedule</Text>
          </TouchableOpacity>

          <View style={styles.divider} />

          <TouchableOpacity
            style={styles.optionItem}
            onPress={() => {
              onClose();
              onSelectOption("employee");
            }}
            activeOpacity={0.7}
          >
            <Ionicons name="person-add-outline" size={18} color="#10B981" style={styles.optionIcon} />
            <Text style={styles.optionText}>Add Employee Member</Text>
          </TouchableOpacity>
        </View>
      </TouchableOpacity>
    </Modal>
  );
}

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.3)",
    justifyContent: "flex-start",
    alignItems: "flex-end",
    paddingTop: 155,
    paddingRight: 16,
  },
  dropdownCard: {
    width: 220,
    backgroundColor: "#FFFFFF",
    borderRadius: 14,
    paddingVertical: 6,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.15,
    shadowRadius: 16,
    elevation: 8,
    borderWidth: 1,
    borderColor: "#E2E8F0",
  },
  optionItem: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 12,
    paddingHorizontal: 14,
  },
  optionIcon: {
    marginRight: 10,
  },
  optionText: {
    fontSize: 13,
    fontFamily: "Manrope_600SemiBold",
    color: "#1E293B",
  },
  divider: {
    height: 1,
    backgroundColor: "#F1F5F9",
    marginHorizontal: 10,
  },
});
