import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Modal,
  TouchableWithoutFeedback,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import {
  SALARIES_KPI_CONFIG,
  SALARY_PAYROLL_MONTHS,
  SALARY_EXPENDITURES_BY_YEAR,
  SALARY_DISTRIBUTION_BRACKETS,
  SALARY_DISTRIBUTION_COUNTS_BY_YEAR,
  EXPENDITURES_Y_MAX,
  EXPENDITURES_Y_TICKS,
  DISTRIBUTION_Y_MAX,
  DISTRIBUTION_Y_TICKS,
  RECENTLY_DECLINED_SALARIES,
} from "@/data/salariesData";
import ExportModal from "@/components/modal/ExportModal";

interface SalariesOverviewTabProps {
  onNavigateToTab: (tab: "Pending" | "History" | "Upload") => void;
}

export default function SalariesOverviewTab({ onNavigateToTab }: SalariesOverviewTabProps) {
  // Monthly Salary Expenditures state
  const [expendituresYear, setExpendituresYear] = useState<"2026" | "2025" | "2024">("2025");
  const [activeExpIndex, setActiveExpIndex] = useState<number | null>(null);
  const [expYearModalOpen, setExpYearModalOpen] = useState(false);
  const [exportExpOpen, setExportExpOpen] = useState(false);

  // Salary Distribution state
  const [distYear, setDistYear] = useState<"2026" | "2025" | "2024">("2025");
  const [activeDistIndex, setActiveDistIndex] = useState<number | null>(null);
  const [distYearModalOpen, setDistYearModalOpen] = useState(false);
  const [exportDistOpen, setExportDistOpen] = useState(false);

  // Data lookups
  const expendituresData =
    SALARY_EXPENDITURES_BY_YEAR[expendituresYear] || SALARY_EXPENDITURES_BY_YEAR["2025"];
  const distributionData =
    SALARY_DISTRIBUTION_COUNTS_BY_YEAR[distYear] || SALARY_DISTRIBUTION_COUNTS_BY_YEAR["2025"];

  return (
    <View style={styles.container}>
      {/* 4 KPI Cards */}
      <View style={styles.metricsGrid}>
        {SALARIES_KPI_CONFIG.map((card) => (
          <View
            key={card.id}
            style={[styles.metricCard, { backgroundColor: card.bgColor }]}
          >
            <View style={styles.metricHeaderRow}>
              <View style={[styles.metricIconWrap, { backgroundColor: card.iconBg }]}>
                <Ionicons name={card.icon as any} size={16} color="#FFFFFF" />
              </View>
              <Text style={styles.metricTitle} numberOfLines={2}>
                {card.title}
              </Text>
            </View>

            <View style={styles.metricValueWrap}>
              <Text style={styles.metricVal}>{card.value}</Text>
              <Text style={styles.metricSub}>{card.subtext}</Text>
              {card.change ? (
                <Text style={styles.changeText}>{card.change}</Text>
              ) : null}
            </View>
          </View>
        ))}
      </View>

      {/* ─────────────────────────────────────────────────────────────
          1. MONTHLY SALARY EXPENDITURES (Line / Stepped-Area Chart)
         ───────────────────────────────────────────────────────────── */}
      <View style={styles.card}>
        {/* Header with Title and Action Buttons */}
        <View style={styles.cardHeader}>
          <View style={styles.titleWrap}>
            <Text style={styles.cardTitle}>Monthly Salary Expenditures</Text>
            <Text style={styles.cardSubtitle}>Last 12 Months</Text>
          </View>

          <View style={styles.headerActions}>
            {/* Year Selector Dropdown */}
            <TouchableOpacity
              style={styles.yearSelectButton}
              onPress={() => setExpYearModalOpen(true)}
              activeOpacity={0.7}
            >
              <Text style={styles.yearSelectText}>{expendituresYear}</Text>
              <Ionicons name="chevron-down" size={13} color="#64748B" />
            </TouchableOpacity>

            {/* Export Button */}
            <TouchableOpacity
              style={styles.exportButton}
              onPress={() => setExportExpOpen(true)}
              activeOpacity={0.7}
            >
              <Ionicons name="download-outline" size={14} color="#635BFF" />
              <Text style={styles.exportButtonText}>Export Data</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Chart Area */}
        <View style={styles.chartWrapper}>
          {/* Grid & Chart Canvas */}
          <View style={styles.canvasContainer}>
            {/* Y-Axis and Grid Lines */}
            <View style={styles.gridLayer}>
              {EXPENDITURES_Y_TICKS.map((tick, idx) => (
                <View key={idx} style={styles.gridRow}>
                  <Text style={styles.yAxisLabel}>
                    {tick === 0 ? "0" : `${(tick / 1000).toFixed(tick % 1000 !== 0 ? 1 : 0)}k`}
                  </Text>
                  <View style={styles.gridLine} />
                </View>
              ))}
            </View>

            {/* Data Columns Layer */}
            <View style={styles.dataColsLayer}>
              {expendituresData.map((val, idx) => {
                const heightRatio = Math.min(Math.max(val / EXPENDITURES_Y_MAX, 0), 1);
                const isActive = activeExpIndex === idx;

                return (
                  <TouchableOpacity
                    key={idx}
                    style={styles.dataCol}
                    onPress={() => setActiveExpIndex(isActive ? null : idx)}
                    activeOpacity={0.8}
                  >
                    {/* Stepped fill & line point */}
                    <View style={styles.pointTrack}>
                      <View
                        style={[
                          styles.areaSteppedFill,
                          {
                            height: `${heightRatio * 100}%`,
                            backgroundColor: isActive
                              ? "rgba(12, 166, 120, 0.25)"
                              : "rgba(12, 166, 120, 0.08)",
                          },
                        ]}
                      />
                      <View
                        style={[
                          styles.pointCircle,
                          {
                            bottom: `${Math.max(heightRatio * 100 - 3, 0)}%`,
                            backgroundColor: isActive ? "#0CA678" : "#FFFFFF",
                            borderColor: "#0CA678",
                            borderWidth: isActive ? 3 : 2,
                            transform: [{ scale: isActive ? 1.25 : 1.0 }],
                          },
                        ]}
                      />
                    </View>

                    {/* Month Label */}
                    <Text
                      style={[
                        styles.xAxisLabel,
                        isActive && styles.xAxisLabelActive,
                      ]}
                    >
                      {SALARY_PAYROLL_MONTHS[idx]}
                    </Text>
                  </TouchableOpacity>
                );
              })}
            </View>
          </View>
        </View>
      </View>

      {/* ─────────────────────────────────────────────────────────────
          2. SALARY DISTRIBUTION (Vertical Bar Chart)
         ───────────────────────────────────────────────────────────── */}
      <View style={styles.card}>
        {/* Header with Title and Action Buttons */}
        <View style={styles.cardHeader}>
          <View style={styles.titleWrap}>
            <Text style={styles.cardTitle}>Salary Distribution</Text>
            <Text style={styles.cardSubtitle}>Across All Staff Brackets</Text>
          </View>

          <View style={styles.headerActions}>
            {/* Year Selector Dropdown */}
            <TouchableOpacity
              style={styles.yearSelectButton}
              onPress={() => setDistYearModalOpen(true)}
              activeOpacity={0.7}
            >
              <Text style={styles.yearSelectText}>{distYear}</Text>
              <Ionicons name="chevron-down" size={13} color="#64748B" />
            </TouchableOpacity>

            {/* Export Button */}
            <TouchableOpacity
              style={styles.exportButton}
              onPress={() => setExportDistOpen(true)}
              activeOpacity={0.7}
            >
              <Ionicons name="download-outline" size={14} color="#635BFF" />
              <Text style={styles.exportButtonText}>Export Data</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Chart Area */}
        <View style={styles.chartWrapper}>
          <View style={styles.canvasContainer}>
            {/* Y-Axis and Grid Lines */}
            <View style={styles.gridLayer}>
              {DISTRIBUTION_Y_TICKS.map((tick, idx) => (
                <View key={idx} style={styles.gridRow}>
                  <Text style={styles.yAxisLabel}>{tick}</Text>
                  <View style={styles.gridLine} />
                </View>
              ))}
            </View>

            {/* Distribution Vertical Bars */}
            <View style={styles.dataColsLayer}>
              {distributionData.map((count, idx) => {
                const heightRatio = Math.min(Math.max(count / DISTRIBUTION_Y_MAX, 0), 1);
                const isActive = activeDistIndex === idx;

                return (
                  <TouchableOpacity
                    key={idx}
                    style={styles.dataCol}
                    onPress={() => setActiveDistIndex(isActive ? null : idx)}
                    activeOpacity={0.8}
                  >
                    {/* Vertical Bar Fill */}
                    <View style={styles.barTrack}>
                      <View
                        style={[
                          styles.barFill,
                          {
                            height: `${Math.max(heightRatio * 100, 8)}%`,
                            backgroundColor: isActive ? "#4F46E5" : "#635BFF",
                            opacity: isActive ? 1 : 0.88,
                          },
                        ]}
                      />
                    </View>

                    {/* Bracket Label */}
                    <Text
                      style={[
                        styles.bracketAxisLabel,
                        isActive && styles.xAxisLabelActive,
                      ]}
                      numberOfLines={1}
                    >
                      {SALARY_DISTRIBUTION_BRACKETS[idx]}
                    </Text>
                  </TouchableOpacity>
                );
              })}
            </View>
          </View>
        </View>
      </View>

      {/* ─────────────────────────────────────────────────────────────
          3. RECENTLY DECLINED SALARIES LIST
         ───────────────────────────────────────────────────────────── */}
      <View style={styles.card}>
        <View style={styles.declinedHeader}>
          <View style={styles.declinedTitleGroup}>
            <View style={styles.declinedIconBadge}>
              <Ionicons name="alert-circle" size={16} color="#DC2626" />
            </View>
            <View>
              <Text style={styles.declinedTitle}>Recently Declined Salaries</Text>
              <Text style={styles.declinedSub}>
                Requires immediate accountant revision
              </Text>
            </View>
          </View>

          <TouchableOpacity
            style={styles.viewPendingLink}
            onPress={() => onNavigateToTab("Pending")}
            activeOpacity={0.7}
          >
            <Text style={styles.viewPendingLinkText}>View Pending</Text>
            <Ionicons name="arrow-forward" size={14} color="#635BFF" />
          </TouchableOpacity>
        </View>

        <View style={styles.declinedList}>
          {RECENTLY_DECLINED_SALARIES.map((item) => (
            <View key={item.id} style={styles.declinedItem}>
              <View style={styles.declinedItemTop}>
                <View style={styles.staffMeta}>
                  <Text style={styles.staffName}>{item.name}</Text>
                  <Text style={styles.staffRole}>{item.salon}</Text>
                </View>
                <Text style={styles.declinedAmount}>€{item.net.toLocaleString()}</Text>
              </View>

              <View style={styles.reasonBox}>
                <Ionicons
                  name="information-circle-outline"
                  size={14}
                  color="#DC2626"
                  style={{ marginTop: 1 }}
                />
                <Text style={styles.reasonText}>{item.reason}</Text>
              </View>
            </View>
          ))}
        </View>
      </View>

      {/* ─────────────────────────────────────────────────────────────
          Year Selector Modals
         ───────────────────────────────────────────────────────────── */}
      {/* Expenditures Year Picker Modal */}
      <Modal
        visible={expYearModalOpen}
        transparent
        animationType="fade"
        onRequestClose={() => setExpYearModalOpen(false)}
      >
        <TouchableWithoutFeedback onPress={() => setExpYearModalOpen(false)}>
          <View style={styles.modalOverlay}>
            <TouchableWithoutFeedback>
              <View style={styles.yearPickerCard}>
                <Text style={styles.yearPickerTitle}>Select Year</Text>
                {(["2026", "2025", "2024"] as const).map((yr) => (
                  <TouchableOpacity
                    key={yr}
                    style={[
                      styles.yearOption,
                      expendituresYear === yr && styles.yearOptionActive,
                    ]}
                    onPress={() => {
                      setExpendituresYear(yr);
                      setExpYearModalOpen(false);
                    }}
                  >
                    <Text
                      style={[
                        styles.yearOptionText,
                        expendituresYear === yr && styles.yearOptionTextActive,
                      ]}
                    >
                      {yr}
                    </Text>
                    {expendituresYear === yr && (
                      <Ionicons name="checkmark" size={18} color="#635BFF" />
                    )}
                  </TouchableOpacity>
                ))}
              </View>
            </TouchableWithoutFeedback>
          </View>
        </TouchableWithoutFeedback>
      </Modal>

      {/* Distribution Year Picker Modal */}
      <Modal
        visible={distYearModalOpen}
        transparent
        animationType="fade"
        onRequestClose={() => setDistYearModalOpen(false)}
      >
        <TouchableWithoutFeedback onPress={() => setDistYearModalOpen(false)}>
          <View style={styles.modalOverlay}>
            <TouchableWithoutFeedback>
              <View style={styles.yearPickerCard}>
                <Text style={styles.yearPickerTitle}>Select Year</Text>
                {(["2026", "2025", "2024"] as const).map((yr) => (
                  <TouchableOpacity
                    key={yr}
                    style={[
                      styles.yearOption,
                      distYear === yr && styles.yearOptionActive,
                    ]}
                    onPress={() => {
                      setDistYear(yr);
                      setDistYearModalOpen(false);
                    }}
                  >
                    <Text
                      style={[
                        styles.yearOptionText,
                        distYear === yr && styles.yearOptionTextActive,
                      ]}
                    >
                      {yr}
                    </Text>
                    {distYear === yr && (
                      <Ionicons name="checkmark" size={18} color="#635BFF" />
                    )}
                  </TouchableOpacity>
                ))}
              </View>
            </TouchableWithoutFeedback>
          </View>
        </TouchableWithoutFeedback>
      </Modal>

      {/* Export Modals */}
      <ExportModal
        isOpen={exportExpOpen}
        onClose={() => setExportExpOpen(false)}
        title="Monthly Salary Expenditures Analytics"
      />
      <ExportModal
        isOpen={exportDistOpen}
        onClose={() => setExportDistOpen(false)}
        title="Salary Distribution Analytics"
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    gap: 16,
    paddingBottom: 28,
  },
  metricsGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
    rowGap: 12,
  },
  metricCard: {
    width: "48%",
    borderRadius: 16,
    padding: 14,
    borderWidth: 1,
    borderColor: "rgba(0,0,0,0.03)",
    justifyContent: "space-between",
    minHeight: 125,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.04,
    shadowRadius: 4,
    elevation: 1,
  },
  metricHeaderRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },
  metricIconWrap: {
    width: 30,
    height: 30,
    borderRadius: 8,
    alignItems: "center",
    justifyContent: "center",
    flexShrink: 0,
  },
  metricTitle: {
    fontSize: 11,
    fontWeight: "700",
    color: "#334155",
    flex: 1,
    lineHeight: 14,
  },
  metricValueWrap: {
    marginTop: 12,
  },
  metricVal: {
    fontSize: 20,
    fontWeight: "800",
    color: "#1E293B",
    letterSpacing: -0.5,
  },
  metricSub: {
    fontSize: 10,
    fontWeight: "600",
    color: "#475569",
    marginTop: 3,
  },
  changeText: {
    fontSize: 10,
    fontWeight: "500",
    color: "#64748B",
    marginTop: 1,
  },
  card: {
    backgroundColor: "#FFFFFF",
    borderRadius: 16,
    padding: 16,
    borderWidth: 1,
    borderColor: "#F1F5F9",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.04,
    shadowRadius: 6,
    elevation: 2,
    gap: 16,
  },
  cardHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
    flexWrap: "wrap",
    gap: 10,
  },
  titleWrap: {
    flex: 1,
  },
  cardTitle: {
    fontSize: 15,
    fontWeight: "700",
    color: "#1E293B",
  },
  cardSubtitle: {
    fontSize: 11,
    color: "#94A3B8",
    marginTop: 2,
  },
  headerActions: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },
  yearSelectButton: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
    backgroundColor: "#FFFFFF",
    borderWidth: 1,
    borderColor: "#E2E8F0",
    borderRadius: 8,
    paddingHorizontal: 10,
    paddingVertical: 6,
  },
  yearSelectText: {
    fontSize: 12,
    fontWeight: "600",
    color: "#334155",
  },
  exportButton: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
    borderWidth: 1,
    borderColor: "#635BFF",
    borderRadius: 8,
    paddingHorizontal: 10,
    paddingVertical: 6,
    backgroundColor: "transparent",
  },
  exportButtonText: {
    fontSize: 12,
    fontWeight: "600",
    color: "#635BFF",
  },
  chartWrapper: {
    marginTop: 4,
  },
  canvasContainer: {
    height: 180,
    position: "relative",
    justifyContent: "flex-end",
  },
  gridLayer: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    bottom: 22,
    justifyContent: "space-between",
  },
  gridRow: {
    flexDirection: "row",
    alignItems: "center",
  },
  yAxisLabel: {
    width: 32,
    fontSize: 10,
    color: "#94A3B8",
    fontWeight: "500",
    textAlign: "right",
    marginRight: 6,
  },
  gridLine: {
    flex: 1,
    height: 1,
    backgroundColor: "#F1F5F9",
  },
  dataColsLayer: {
    position: "absolute",
    top: 0,
    left: 38,
    right: 0,
    bottom: 0,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-end",
  },
  dataCol: {
    flex: 1,
    alignItems: "center",
    height: "100%",
    justifyContent: "flex-end",
  },
  pointTrack: {
    flex: 1,
    width: "100%",
    justifyContent: "flex-end",
    alignItems: "center",
    position: "relative",
    marginBottom: 4,
  },
  areaSteppedFill: {
    width: "75%",
    borderTopLeftRadius: 4,
    borderTopRightRadius: 4,
  },
  pointCircle: {
    position: "absolute",
    width: 8,
    height: 8,
    borderRadius: 4,
    alignSelf: "center",
  },
  barTrack: {
    flex: 1,
    width: "100%",
    justifyContent: "flex-end",
    alignItems: "center",
    marginBottom: 4,
  },
  barFill: {
    width: 14,
    borderTopLeftRadius: 4,
    borderTopRightRadius: 4,
  },
  xAxisLabel: {
    fontSize: 9,
    color: "#94A3B8",
    fontWeight: "500",
    height: 16,
    textAlign: "center",
  },
  bracketAxisLabel: {
    fontSize: 8,
    color: "#94A3B8",
    fontWeight: "500",
    height: 16,
    textAlign: "center",
    width: "100%",
  },
  xAxisLabelActive: {
    color: "#635BFF",
    fontWeight: "700",
  },
  declinedHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  declinedTitleGroup: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },
  declinedIconBadge: {
    width: 28,
    height: 28,
    borderRadius: 8,
    backgroundColor: "#FEE2E2",
    alignItems: "center",
    justifyContent: "center",
  },
  declinedTitle: {
    fontSize: 13,
    fontWeight: "700",
    color: "#1E293B",
  },
  declinedSub: {
    fontSize: 10,
    color: "#64748B",
    marginTop: 1,
  },
  viewPendingLink: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
  },
  viewPendingLinkText: {
    fontSize: 11,
    fontWeight: "700",
    color: "#635BFF",
  },
  declinedList: {
    gap: 8,
  },
  declinedItem: {
    backgroundColor: "#F8FAFC",
    borderRadius: 10,
    padding: 10,
    borderWidth: 1,
    borderColor: "#E2E8F0",
    gap: 6,
  },
  declinedItemTop: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  staffMeta: {
    flex: 1,
  },
  staffName: {
    fontSize: 12,
    fontWeight: "700",
    color: "#1E293B",
  },
  staffRole: {
    fontSize: 10,
    color: "#64748B",
  },
  declinedAmount: {
    fontSize: 12,
    fontWeight: "800",
    color: "#DC2626",
  },
  reasonBox: {
    flexDirection: "row",
    alignItems: "flex-start",
    gap: 4,
    backgroundColor: "#FEF2F2",
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 6,
  },
  reasonText: {
    fontSize: 10,
    color: "#991B1B",
    flex: 1,
    lineHeight: 13,
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: "rgba(15, 23, 42, 0.4)",
    justifyContent: "center",
    alignItems: "center",
    padding: 24,
  },
  yearPickerCard: {
    width: 240,
    backgroundColor: "#FFFFFF",
    borderRadius: 16,
    padding: 16,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.15,
    shadowRadius: 10,
    elevation: 8,
  },
  yearPickerTitle: {
    fontSize: 13,
    fontWeight: "700",
    color: "#1E293B",
    marginBottom: 12,
  },
  yearOption: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingVertical: 10,
    paddingHorizontal: 8,
    borderRadius: 8,
  },
  yearOptionActive: {
    backgroundColor: "#F4F3FF",
  },
  yearOptionText: {
    fontSize: 13,
    fontWeight: "600",
    color: "#475569",
  },
  yearOptionTextActive: {
    color: "#635BFF",
    fontWeight: "700",
  },
});
