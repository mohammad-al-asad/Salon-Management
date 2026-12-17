import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  TextInput,
  Alert,
  Share,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import {
  OwnerDocumentItem,
  MOCK_OWNER_DOCUMENTS,
} from "@/data/documentsData";
import CustomModal from "@/components/ui/CustomModal";
import CustomButton from "@/components/ui/CustomButton";

export default function OwnerDocumentsTab() {
  const [documents, setDocuments] = useState<OwnerDocumentItem[]>(MOCK_OWNER_DOCUMENTS);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const [selectedDoc, setSelectedDoc] = useState<OwnerDocumentItem | null>(null);

  const categories = [
    "All",
    "Chamber of Commerce",
    "Lease Agreement",
    "Trade License",
    "Insurance",
    "Corporate Bylaws",
  ];

  const filteredDocs = documents.filter((doc) => {
    const matchesSearch =
      doc.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      doc.salon.toLowerCase().includes(searchQuery.toLowerCase()) ||
      doc.category.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory =
      selectedCategory === "All" || doc.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const handleDownload = (doc: OwnerDocumentItem) => {
    Alert.alert("Download", `Downloading official copy of "${doc.title}"...`);
  };

  const handleShare = async (doc: OwnerDocumentItem) => {
    try {
      await Share.share({
        message: `Corporate Document: ${doc.title}\nSalon: ${doc.salon}\nCategory: ${doc.category}\nStatus: ${doc.status}`,
        title: doc.title,
      });
    } catch (e: any) {
      Alert.alert("Share", e.message);
    }
  };

  return (
    <View style={styles.container}>
      {/* Search Input Bar */}
      <View style={styles.searchBar}>
        <Ionicons name="search-outline" size={18} color="#9CA3AF" style={{ marginRight: 8 }} />
        <TextInput
          style={styles.searchInput}
          placeholder="Search corporate files, licenses..."
          placeholderTextColor="#9CA3AF"
          value={searchQuery}
          onChangeText={setSearchQuery}
        />
        {searchQuery ? (
          <TouchableOpacity onPress={() => setSearchQuery("")}>
            <Ionicons name="close-circle" size={16} color="#9CA3AF" />
          </TouchableOpacity>
        ) : null}
      </View>

      {/* Category Pills */}
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.categoriesContent}
      >
        {categories.map((cat) => (
          <TouchableOpacity
            key={cat}
            style={[
              styles.categoryPill,
              selectedCategory === cat && styles.categoryPillActive,
            ]}
            onPress={() => setSelectedCategory(cat)}
            activeOpacity={0.8}
          >
            <Text
              style={[
                styles.categoryPillText,
                selectedCategory === cat && styles.categoryPillTextActive,
              ]}
            >
              {cat}
            </Text>
          </TouchableOpacity>
        ))}
      </ScrollView>

      {/* Documents List */}
      <View style={styles.docList}>
        {filteredDocs.length === 0 ? (
          <View style={styles.emptyCard}>
            <Ionicons name="folder-open-outline" size={44} color="#9CA3AF" />
            <Text style={styles.emptyTitle}>No documents found</Text>
            <Text style={styles.emptySub}>Try searching for another keyword or category.</Text>
          </View>
        ) : (
          filteredDocs.map((doc) => (
            <View key={doc.id} style={styles.docCard}>
              <View style={styles.docCardHeader}>
                <View style={styles.docIconWrap}>
                  <Ionicons name="ribbon-outline" size={22} color="#635BFF" />
                </View>
                <View style={{ flex: 1, marginRight: 8 }}>
                  <Text style={styles.docTitle} numberOfLines={2}>
                    {doc.title}
                  </Text>
                  <Text style={styles.docCategory}>{doc.category}</Text>
                </View>

                <View
                  style={[
                    styles.statusBadge,
                    doc.status === "Verified"
                      ? styles.statusVerified
                      : doc.status === "Expired"
                      ? styles.statusExpired
                      : styles.statusPending,
                  ]}
                >
                  <Text
                    style={[
                      styles.statusText,
                      doc.status === "Verified"
                        ? styles.statusTextVerified
                        : doc.status === "Expired"
                        ? styles.statusTextExpired
                        : styles.statusTextPending,
                    ]}
                  >
                    {doc.status}
                  </Text>
                </View>
              </View>

              {/* Details Meta Row */}
              <View style={styles.metaRow}>
                <View style={styles.metaCol}>
                  <Text style={styles.metaLabel}>Entity / Salon</Text>
                  <Text style={styles.metaVal}>{doc.salon}</Text>
                </View>
                <View style={styles.metaCol}>
                  <Text style={styles.metaLabel}>Issue Date</Text>
                  <Text style={styles.metaVal}>{doc.issueDate}</Text>
                </View>
                <View style={styles.metaCol}>
                  <Text style={styles.metaLabel}>File Size</Text>
                  <Text style={styles.metaVal}>{doc.size}</Text>
                </View>
              </View>

              {/* Card Footer Actions */}
              <View style={styles.cardFooter}>
                <TouchableOpacity
                  style={styles.viewMetaBtn}
                  onPress={() => setSelectedDoc(doc)}
                  activeOpacity={0.7}
                >
                  <Ionicons name="information-circle-outline" size={16} color="#635BFF" style={{ marginRight: 4 }} />
                  <Text style={styles.viewMetaText}>View Metadata</Text>
                </TouchableOpacity>

                <View style={styles.footerRightBtns}>
                  <TouchableOpacity
                    style={styles.footerIconBtn}
                    onPress={() => handleShare(doc)}
                    activeOpacity={0.7}
                  >
                    <Ionicons name="share-social-outline" size={16} color="#6B7280" />
                  </TouchableOpacity>

                  <TouchableOpacity
                    style={styles.footerIconBtn}
                    onPress={() => handleDownload(doc)}
                    activeOpacity={0.7}
                  >
                    <Ionicons name="download-outline" size={16} color="#10B981" />
                  </TouchableOpacity>
                </View>
              </View>
            </View>
          ))
        )}
      </View>

      {/* Metadata Modal */}
      {selectedDoc && (
        <CustomModal
          visible={!!selectedDoc}
          onClose={() => setSelectedDoc(null)}
          title="Corporate Document"
        >
          <View style={{ paddingTop: 4, gap: 12 }}>
            <View style={styles.modalBanner}>
              <Ionicons name="shield-checkmark" size={32} color="#635BFF" style={{ marginRight: 12 }} />
              <View style={{ flex: 1 }}>
                <Text style={styles.modalDocTitle}>{selectedDoc.title}</Text>
                <Text style={styles.modalDocCategory}>{selectedDoc.category}</Text>
              </View>
            </View>

            <View style={styles.modalInfoBox}>
              <View style={styles.modalInfoRow}>
                <Text style={styles.modalInfoLabel}>Registered Salon:</Text>
                <Text style={styles.modalInfoVal}>{selectedDoc.salon}</Text>
              </View>
              <View style={styles.modalInfoRow}>
                <Text style={styles.modalInfoLabel}>Issue Date:</Text>
                <Text style={styles.modalInfoVal}>{selectedDoc.issueDate}</Text>
              </View>
              <View style={styles.modalInfoRow}>
                <Text style={styles.modalInfoLabel}>Expiration:</Text>
                <Text style={styles.modalInfoVal}>{selectedDoc.expiryDate || "Permanent / Indefinite"}</Text>
              </View>
              <View style={styles.modalInfoRow}>
                <Text style={styles.modalInfoLabel}>Verification Status:</Text>
                <Text style={[styles.modalInfoVal, { color: "#10B981", fontWeight: "700" }]}>
                  {selectedDoc.status}
                </Text>
              </View>
              <View style={styles.modalInfoRow}>
                <Text style={styles.modalInfoLabel}>Encrypted Size:</Text>
                <Text style={styles.modalInfoVal}>{selectedDoc.size}</Text>
              </View>
            </View>

            <View style={{ flexDirection: "row", gap: 10, marginTop: 8 }}>
              <CustomButton
                title="Close"
                onPress={() => setSelectedDoc(null)}
                variant="outline"
                style={{ flex: 1 }}
              />
              <CustomButton
                title="Download PDF"
                onPress={() => {
                  handleDownload(selectedDoc);
                  setSelectedDoc(null);
                }}
                variant="primary"
                style={{ flex: 1 }}
              />
            </View>
          </View>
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
  searchBar: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#FFFFFF",
    borderRadius: 12,
    paddingHorizontal: 12,
    height: 42,
    borderWidth: 1,
    borderColor: "#E5E7EB",
  },
  searchInput: {
    flex: 1,
    fontSize: 13,
    color: "#111827",
  },
  categoriesContent: {
    gap: 8,
  },
  categoryPill: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 12,
    backgroundColor: "#FFFFFF",
    borderWidth: 1,
    borderColor: "#E5E7EB",
  },
  categoryPillActive: {
    backgroundColor: "#635BFF",
    borderColor: "#635BFF",
  },
  categoryPillText: {
    fontSize: 12,
    fontWeight: "600",
    color: "#4B5563",
  },
  categoryPillTextActive: {
    color: "#FFFFFF",
  },
  docList: {
    gap: 12,
  },
  docCard: {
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
  docCardHeader: {
    flexDirection: "row",
    alignItems: "flex-start",
    marginBottom: 12,
  },
  docIconWrap: {
    width: 40,
    height: 40,
    borderRadius: 10,
    backgroundColor: "#EEECFF",
    alignItems: "center",
    justifyContent: "center",
    marginRight: 10,
  },
  docTitle: {
    fontSize: 13,
    fontWeight: "700",
    color: "#111827",
    lineHeight: 18,
  },
  docCategory: {
    fontSize: 11,
    color: "#6B7280",
    marginTop: 2,
  },
  statusBadge: {
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 8,
  },
  statusVerified: {
    backgroundColor: "#DCFCE7",
  },
  statusPending: {
    backgroundColor: "#FEF3C7",
  },
  statusExpired: {
    backgroundColor: "#FEE2E2",
  },
  statusText: {
    fontSize: 10,
    fontWeight: "700",
  },
  statusTextVerified: {
    color: "#16A34A",
  },
  statusTextPending: {
    color: "#D97706",
  },
  statusTextExpired: {
    color: "#DC2626",
  },
  metaRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    backgroundColor: "#F9FAFB",
    borderRadius: 10,
    paddingHorizontal: 10,
    paddingVertical: 8,
    marginBottom: 12,
  },
  metaCol: {
    flex: 1,
  },
  metaLabel: {
    fontSize: 10,
    color: "#9CA3AF",
    fontWeight: "500",
  },
  metaVal: {
    fontSize: 11,
    fontWeight: "700",
    color: "#374151",
    marginTop: 2,
  },
  cardFooter: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    borderTopWidth: 1,
    borderTopColor: "#F3F4F6",
    paddingTop: 10,
  },
  viewMetaBtn: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#EEECFF",
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 8,
  },
  viewMetaText: {
    fontSize: 11,
    fontWeight: "700",
    color: "#635BFF",
  },
  footerRightBtns: {
    flexDirection: "row",
    gap: 8,
  },
  footerIconBtn: {
    padding: 6,
    borderRadius: 8,
    backgroundColor: "#F9FAFB",
  },
  emptyCard: {
    backgroundColor: "#FFFFFF",
    borderRadius: 14,
    padding: 32,
    alignItems: "center",
    justifyContent: "center",
    borderWidth: 1,
    borderColor: "#E5E7EB",
  },
  emptyTitle: {
    fontSize: 14,
    fontWeight: "700",
    color: "#374151",
    marginTop: 8,
  },
  emptySub: {
    fontSize: 11,
    color: "#9CA3AF",
    marginTop: 2,
  },
  modalBanner: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#EEECFF",
    borderRadius: 12,
    padding: 12,
  },
  modalDocTitle: {
    fontSize: 14,
    fontWeight: "700",
    color: "#111827",
  },
  modalDocCategory: {
    fontSize: 11,
    color: "#6B7280",
    marginTop: 2,
  },
  modalInfoBox: {
    backgroundColor: "#F9FAFB",
    borderRadius: 12,
    padding: 12,
    gap: 8,
  },
  modalInfoRow: {
    flexDirection: "row",
    justifyContent: "space-between",
  },
  modalInfoLabel: {
    fontSize: 12,
    color: "#6B7280",
  },
  modalInfoVal: {
    fontSize: 12,
    fontWeight: "600",
    color: "#111827",
  },
});
