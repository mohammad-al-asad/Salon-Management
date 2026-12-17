import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  Alert,
  Share,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import {
  OVERVIEW_METRIC_CARDS,
  MOCK_CONTRACTS,
  MOCK_EMPLOYEE_NOTICES,
  MOCK_OWNER_DOCUMENTS,
} from "@/data/documentsData";

interface DocumentsOverviewTabProps {
  onNavigateToTab: (tab: "Contracts" | "Notices" | "OwnerDocs" | "Upload") => void;
}

export default function DocumentsOverviewTab({ onNavigateToTab }: DocumentsOverviewTabProps) {
  const [docTypeFilter, setDocTypeFilter] = useState<"Daily" | "Weekly" | "Monthly">("Daily");
  const [noticesFilter, setNoticesFilter] = useState<"Daily" | "Weekly" | "Monthly">("Daily");

  const handleShare = async (title: string) => {
    try {
      await Share.share({ message: `Document: ${title}` });
    } catch (e: any) {
      Alert.alert("Share", e.message);
    }
  };

  return (
    <View style={styles.container}>
      {/* 4 Metric KPI Cards matching web */}
      <View style={styles.metricsGrid}>
        {OVERVIEW_METRIC_CARDS.map((card) => (
          <View
            key={card.id}
            style={[styles.metricCard, { backgroundColor: card.bgColor }]}
          >
            <View style={styles.metricHeaderRow}>
              <View style={[styles.metricIconWrap, { backgroundColor: card.iconBg }]}>
                <Ionicons name={card.icon as any} size={18} color="#FFFFFF" />
              </View>
              <Text style={styles.metricVal}>{card.value}</Text>
            </View>
            <Text style={styles.metricTitle}>{card.title}</Text>
          </View>
        ))}
      </View>

      {/* Document Type Distribution Card */}
      <View style={styles.cardContainer}>
        <View style={styles.cardHeaderRow}>
          <View style={{ flex: 1, marginRight: 12 }}>
            <Text style={styles.cardTitle}>Document Type Distribution</Text>
            <Text style={styles.cardSubtitle}>Categorization across active salons</Text>
          </View>
          <View style={styles.filterPillGroup}>
            {(["Daily", "Weekly", "Monthly"] as const).map((period) => (
              <TouchableOpacity
                key={period}
                style={[
                  styles.filterPill,
                  docTypeFilter === period && styles.filterPillActive,
                ]}
                onPress={() => setDocTypeFilter(period)}
                activeOpacity={0.7}
              >
                <Text
                  style={[
                    styles.filterPillText,
                    docTypeFilter === period && styles.filterPillTextActive,
                  ]}
                >
                  {period}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        {/* Distribution Progress Bar */}
        <View style={styles.distributionBar}>
          <View style={[styles.distBarSegment, { flex: 25, backgroundColor: "#FACC15" }]} />
          <View style={[styles.distBarSegment, { flex: 25, backgroundColor: "#22C55E" }]} />
          <View style={[styles.distBarSegment, { flex: 25, backgroundColor: "#06B6D4" }]} />
          <View style={[styles.distBarSegment, { flex: 25, backgroundColor: "#8B5CF6" }]} />
        </View>

        {/* Distribution Legend */}
        <View style={styles.legendGrid}>
          <View style={styles.legendItem}>
            <View style={[styles.legendDot, { backgroundColor: "#FACC15" }]} />
            <Text style={styles.legendLabel}>Notices (25%)</Text>
          </View>
          <View style={styles.legendItem}>
            <View style={[styles.legendDot, { backgroundColor: "#22C55E" }]} />
            <Text style={styles.legendLabel}>Contracts (25%)</Text>
          </View>
          <View style={styles.legendItem}>
            <View style={[styles.legendDot, { backgroundColor: "#06B6D4" }]} />
            <Text style={styles.legendLabel}>Receipts (25%)</Text>
          </View>
          <View style={styles.legendItem}>
            <View style={[styles.legendDot, { backgroundColor: "#8B5CF6" }]} />
            <Text style={styles.legendLabel}>Others (25%)</Text>
          </View>
        </View>
      </View>

      {/* Employee Notices Distribution */}
      <View style={styles.cardContainer}>
        <View style={styles.cardHeaderRow}>
          <View style={{ flex: 1, marginRight: 12 }}>
            <Text style={styles.cardTitle}>Employee Notices Breakdown</Text>
            <Text style={styles.cardSubtitle}>Read vs Unread delivery metrics</Text>
          </View>
          <View style={styles.filterPillGroup}>
            {(["Daily", "Weekly", "Monthly"] as const).map((period) => (
              <TouchableOpacity
                key={period}
                style={[
                  styles.filterPill,
                  noticesFilter === period && styles.filterPillActive,
                ]}
                onPress={() => setNoticesFilter(period)}
                activeOpacity={0.7}
              >
                <Text
                  style={[
                    styles.filterPillText,
                    noticesFilter === period && styles.filterPillTextActive,
                  ]}
                >
                  {period}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        <View style={styles.breakdownRow}>
          <View style={styles.breakdownBox}>
            <View style={styles.breakdownLabelRow}>
              <View style={[styles.legendDot, { backgroundColor: "#22C55E" }]} />
              <Text style={styles.breakdownName}>Read Notices</Text>
            </View>
            <Text style={styles.breakdownVal}>70%</Text>
            <View style={styles.miniBarTrack}>
              <View style={[styles.miniBarFill, { width: "70%", backgroundColor: "#22C55E" }]} />
            </View>
          </View>

          <View style={styles.breakdownBox}>
            <View style={styles.breakdownLabelRow}>
              <View style={[styles.legendDot, { backgroundColor: "#FACC15" }]} />
              <Text style={styles.breakdownName}>Unread Notices</Text>
            </View>
            <Text style={styles.breakdownVal}>30%</Text>
            <View style={styles.miniBarTrack}>
              <View style={[styles.miniBarFill, { width: "30%", backgroundColor: "#FACC15" }]} />
            </View>
          </View>
        </View>
      </View>

      {/* Contracts Status Breakdown */}
      <View style={styles.cardContainer}>
        <View style={styles.cardHeaderRow}>
          <View>
            <Text style={styles.cardTitle}>Contracts Status</Text>
            <Text style={styles.cardSubtitle}>Active portfolio health</Text>
          </View>
          <TouchableOpacity
            style={styles.cardActionLink}
            onPress={() => onNavigateToTab("Contracts")}
            activeOpacity={0.7}
          >
            <Text style={styles.cardActionLinkText}>View All</Text>
            <Ionicons name="chevron-forward" size={14} color="#635BFF" />
          </TouchableOpacity>
        </View>

        <View style={styles.contractsStatusRow}>
          <View style={styles.contractStatusCol}>
            <Text style={[styles.contractStatusNum, { color: "#22C55E" }]}>18</Text>
            <Text style={styles.contractStatusLabel}>Active</Text>
          </View>
          <View style={styles.contractStatusDivider} />
          <View style={styles.contractStatusCol}>
            <Text style={[styles.contractStatusNum, { color: "#F59E0B" }]}>3</Text>
            <Text style={styles.contractStatusLabel}>Expiring Soon</Text>
          </View>
          <View style={styles.contractStatusDivider} />
          <View style={styles.contractStatusCol}>
            <Text style={[styles.contractStatusNum, { color: "#EF4444" }]}>2</Text>
            <Text style={styles.contractStatusLabel}>Expired</Text>
          </View>
        </View>
      </View>

      {/* Quick Recent Documents */}
      <View style={styles.cardContainer}>
        <View style={styles.cardHeaderRow}>
          <Text style={styles.cardTitle}>Recent Corporate Records</Text>
          <TouchableOpacity
            style={styles.cardActionLink}
            onPress={() => onNavigateToTab("OwnerDocs")}
            activeOpacity={0.7}
          >
            <Text style={styles.cardActionLinkText}>View All</Text>
            <Ionicons name="chevron-forward" size={14} color="#635BFF" />
          </TouchableOpacity>
        </View>

        <View style={styles.recentDocsList}>
          {MOCK_OWNER_DOCUMENTS.slice(0, 3).map((doc) => (
            <View key={doc.id} style={styles.recentDocItem}>
              <View style={styles.recentDocIconBox}>
                <Ionicons name="document-text" size={20} color="#635BFF" />
              </View>
              <View style={{ flex: 1, marginRight: 8 }}>
                <Text style={styles.recentDocTitle} numberOfLines={1}>
                  {doc.title}
                </Text>
                <Text style={styles.recentDocMeta}>
                  {doc.salon} • {doc.size} • {doc.issueDate}
                </Text>
              </View>
              <TouchableOpacity
                style={styles.recentDocActionBtn}
                onPress={() => handleShare(doc.title)}
                activeOpacity={0.7}
              >
                <Ionicons name="share-social-outline" size={16} color="#635BFF" />
              </TouchableOpacity>
            </View>
          ))}
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    gap: 16,
    paddingBottom: 24,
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
    borderColor: "rgba(0,0,0,0.04)",
  },
  metricHeaderRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 10,
  },
  metricIconWrap: {
    width: 32,
    height: 32,
    borderRadius: 8,
    alignItems: "center",
    justifyContent: "center",
  },
  metricVal: {
    fontSize: 22,
    fontWeight: "800",
    color: "#111827",
  },
  metricTitle: {
    fontSize: 12,
    fontWeight: "700",
    color: "#4B5563",
  },
  cardContainer: {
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
  cardHeaderRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
    marginBottom: 14,
  },
  cardTitle: {
    fontSize: 14,
    fontWeight: "700",
    color: "#111827",
  },
  cardSubtitle: {
    fontSize: 11,
    color: "#6B7280",
    marginTop: 1,
  },
  filterPillGroup: {
    flexDirection: "row",
    backgroundColor: "#F3F4F6",
    borderRadius: 8,
    padding: 2,
    flexShrink: 0,
  },
  filterPill: {
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 6,
  },
  filterPillActive: {
    backgroundColor: "#FFFFFF",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 1,
  },
  filterPillText: {
    fontSize: 10,
    fontWeight: "600",
    color: "#6B7280",
  },
  filterPillTextActive: {
    color: "#635BFF",
    fontWeight: "700",
  },
  cardActionLink: {
    flexDirection: "row",
    alignItems: "center",
  },
  cardActionLinkText: {
    fontSize: 12,
    fontWeight: "700",
    color: "#635BFF",
    marginRight: 2,
  },
  distributionBar: {
    height: 10,
    borderRadius: 5,
    flexDirection: "row",
    overflow: "hidden",
    marginBottom: 12,
  },
  distBarSegment: {
    height: "100%",
  },
  legendGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
    rowGap: 8,
  },
  legendItem: {
    flexDirection: "row",
    alignItems: "center",
    width: "48%",
  },
  legendDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    marginRight: 6,
  },
  legendLabel: {
    fontSize: 11,
    fontWeight: "600",
    color: "#4B5563",
  },
  breakdownRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    gap: 12,
  },
  breakdownBox: {
    flex: 1,
    backgroundColor: "#F9FAFB",
    borderRadius: 12,
    padding: 12,
    borderWidth: 1,
    borderColor: "#E5E7EB",
  },
  breakdownLabelRow: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 4,
  },
  breakdownName: {
    fontSize: 11,
    fontWeight: "600",
    color: "#4B5563",
  },
  breakdownVal: {
    fontSize: 18,
    fontWeight: "800",
    color: "#111827",
    marginBottom: 8,
  },
  miniBarTrack: {
    height: 6,
    backgroundColor: "#E5E7EB",
    borderRadius: 3,
    overflow: "hidden",
  },
  miniBarFill: {
    height: "100%",
    borderRadius: 3,
  },
  contractsStatusRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-around",
    backgroundColor: "#F9FAFB",
    borderRadius: 12,
    paddingVertical: 14,
    borderWidth: 1,
    borderColor: "#E5E7EB",
  },
  contractStatusCol: {
    alignItems: "center",
    flex: 1,
  },
  contractStatusNum: {
    fontSize: 22,
    fontWeight: "800",
    marginBottom: 2,
  },
  contractStatusLabel: {
    fontSize: 11,
    fontWeight: "600",
    color: "#6B7280",
  },
  contractStatusDivider: {
    width: 1,
    height: 32,
    backgroundColor: "#E5E7EB",
  },
  recentDocsList: {
    gap: 8,
  },
  recentDocItem: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#F9FAFB",
    borderRadius: 12,
    padding: 10,
    borderWidth: 1,
    borderColor: "#E5E7EB",
  },
  recentDocIconBox: {
    width: 36,
    height: 36,
    borderRadius: 8,
    backgroundColor: "#EEECFF",
    alignItems: "center",
    justifyContent: "center",
    marginRight: 10,
  },
  recentDocTitle: {
    fontSize: 12,
    fontWeight: "700",
    color: "#111827",
  },
  recentDocMeta: {
    fontSize: 10,
    color: "#6B7280",
    marginTop: 2,
  },
  recentDocActionBtn: {
    padding: 6,
  },
});
