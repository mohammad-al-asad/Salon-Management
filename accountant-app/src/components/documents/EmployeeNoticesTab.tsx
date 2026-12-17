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
import * as DocumentPicker from "expo-document-picker";
import {
  EmployeeNoticeItem,
  MOCK_EMPLOYEE_NOTICES,
} from "@/data/documentsData";
import CustomModal from "@/components/ui/CustomModal";
import CustomInput from "@/components/ui/CustomInput";
import CustomButton from "@/components/ui/CustomButton";

export default function EmployeeNoticesTab() {
  const [notices, setNotices] = useState<EmployeeNoticeItem[]>(MOCK_EMPLOYEE_NOTICES);
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState<"All" | "Unread" | "Read">("All");

  // Selected Notice for Details Modal
  const [selectedNotice, setSelectedNotice] = useState<EmployeeNoticeItem | null>(null);

  // Send Notice Modal State
  const [isSendOpen, setIsSendOpen] = useState(false);
  const [sendRecipientName, setSendRecipientName] = useState("");
  const [sendRecipientEmail, setSendRecipientEmail] = useState("");
  const [sendTitle, setSendTitle] = useState("");
  const [sendMessage, setSendMessage] = useState("");
  const [attachedDoc, setAttachedDoc] = useState<{ name: string; size: string } | null>(null);

  // Upload Notice Modal State
  const [isUploadNoticeOpen, setIsUploadNoticeOpen] = useState(false);
  const [uploadNoticeTitle, setUploadNoticeTitle] = useState("");
  const [uploadNoticeRecipient, setUploadNoticeRecipient] = useState("All Employees");

  const filteredNotices = notices.filter((n) => {
    const matchesSearch =
      n.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      n.recipient.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      n.recipient.email.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesStatus =
      statusFilter === "All" || n.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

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
          : "1.2 MB";

        setAttachedDoc({ name: asset.name, size: sizeStr });
      }
    } catch (e) {
      Alert.alert("Error", "Could not pick document.");
    }
  };

  const handleSendNoticeSubmit = () => {
    if (!sendTitle.trim() || !sendRecipientName.trim()) {
      Alert.alert("Missing Fields", "Please enter Title and Recipient name.");
      return;
    }

    const newNotice: EmployeeNoticeItem = {
      id: `n_${Date.now()}`,
      title: sendTitle,
      recipient: {
        name: sendRecipientName,
        email: sendRecipientEmail || `${sendRecipientName.toLowerCase().replace(/\s+/g, ".")}@salon.it`,
        avatarEmoji: "🧑",
      },
      dateSent: "Today",
      status: "Unread",
      message: sendMessage || "Official notice broadcast from the Accountant.",
      attachmentName: attachedDoc?.name,
      attachmentSize: attachedDoc?.size,
    };

    setNotices([newNotice, ...notices]);
    setIsSendOpen(false);
    setSendTitle("");
    setSendRecipientName("");
    setSendRecipientEmail("");
    setSendMessage("");
    setAttachedDoc(null);
    Alert.alert("Notice Dispatched", `Notice sent to ${newNotice.recipient.name}.`);
  };

  const handleUploadNoticeSubmit = () => {
    if (!uploadNoticeTitle.trim()) {
      Alert.alert("Missing Title", "Please enter a notice title.");
      return;
    }

    const newNotice: EmployeeNoticeItem = {
      id: `n_${Date.now()}`,
      title: uploadNoticeTitle,
      recipient: {
        name: uploadNoticeRecipient,
        email: "staff.broadcast@salon.it",
        avatarEmoji: "📢",
      },
      dateSent: "Today",
      status: "Unread",
      message: "Uploaded corporate notice memo.",
      attachmentName: attachedDoc?.name || `${uploadNoticeTitle}.pdf`,
      attachmentSize: attachedDoc?.size || "1.5 MB",
    };

    setNotices([newNotice, ...notices]);
    setIsUploadNoticeOpen(false);
    setUploadNoticeTitle("");
    setAttachedDoc(null);
    Alert.alert("Notice Uploaded", "Document published to staff records.");
  };

  const handleShareNotice = async (notice: EmployeeNoticeItem) => {
    try {
      await Share.share({
        message: `Official Notice: ${notice.title}\nRecipient: ${notice.recipient.name}\nDate: ${notice.dateSent}\n\n${notice.message}`,
        title: notice.title,
      });
    } catch (e: any) {
      Alert.alert("Share", e.message);
    }
  };

  return (
    <View style={styles.container}>
      {/* Top Action Buttons: Upload Notice + Send Notice */}
      <View style={styles.topActionsRow}>
        <TouchableOpacity
          style={styles.uploadNoticeBtn}
          onPress={() => setIsUploadNoticeOpen(true)}
          activeOpacity={0.8}
        >
          <Ionicons name="cloud-upload-outline" size={16} color="#635BFF" style={{ marginRight: 6 }} />
          <Text style={styles.uploadNoticeBtnText}>Upload Notice</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.sendNoticeBtn}
          onPress={() => setIsSendOpen(true)}
          activeOpacity={0.8}
        >
          <Ionicons name="paper-plane" size={16} color="#FFFFFF" style={{ marginRight: 6 }} />
          <Text style={styles.sendNoticeBtnText}>Send Notice</Text>
        </TouchableOpacity>
      </View>

      {/* Search & Filter Row */}
      <View style={styles.searchBar}>
        <Ionicons name="search-outline" size={18} color="#9CA3AF" style={{ marginRight: 8 }} />
        <TextInput
          style={styles.searchInput}
          placeholder="Search notice title, staff..."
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

      {/* Status Filter Chips */}
      <View style={styles.statusChipsRow}>
        {(["All", "Unread", "Read"] as const).map((s) => (
          <TouchableOpacity
            key={s}
            style={[styles.statusChip, statusFilter === s && styles.statusChipActive]}
            onPress={() => setStatusFilter(s)}
            activeOpacity={0.8}
          >
            <Text style={[styles.statusChipText, statusFilter === s && styles.statusChipTextActive]}>
              {s}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      {/* Notices List */}
      <View style={styles.noticesList}>
        {filteredNotices.length === 0 ? (
          <View style={styles.emptyCard}>
            <Ionicons name="notifications-off-outline" size={44} color="#9CA3AF" />
            <Text style={styles.emptyTitle}>No notices found</Text>
            <Text style={styles.emptySub}>Broadcast a new notice or adjust filters.</Text>
          </View>
        ) : (
          filteredNotices.map((notice) => (
            <View key={notice.id} style={styles.noticeCard}>
              {/* Top Header */}
              <View style={styles.noticeHeader}>
                <View style={styles.noticeTitleWrap}>
                  <Text style={styles.noticeTitle} numberOfLines={2}>
                    {notice.title}
                  </Text>
                  <Text style={styles.noticeDate}>Sent on {notice.dateSent}</Text>
                </View>

                <View
                  style={[
                    styles.noticeStatusBadge,
                    notice.status === "Read"
                      ? styles.statusBadgeRead
                      : styles.statusBadgeUnread,
                  ]}
                >
                  <Text
                    style={[
                      styles.noticeStatusText,
                      notice.status === "Read"
                        ? styles.statusTextRead
                        : styles.statusTextUnread,
                    ]}
                  >
                    {notice.status}
                  </Text>
                </View>
              </View>

              {/* Recipient Row */}
              <View style={styles.recipientBox}>
                <View style={styles.recipientAvatar}>
                  <Text style={{ fontSize: 18 }}>{notice.recipient.avatarEmoji}</Text>
                </View>
                <View style={{ flex: 1 }}>
                  <Text style={styles.recipientName}>{notice.recipient.name}</Text>
                  <Text style={styles.recipientEmail}>{notice.recipient.email}</Text>
                </View>
              </View>

              {/* Attachment Preview (if any) */}
              {notice.attachmentName && (
                <View style={styles.attachmentBox}>
                  <Ionicons name="document-attach-outline" size={16} color="#635BFF" style={{ marginRight: 6 }} />
                  <Text style={styles.attachmentName} numberOfLines={1}>
                    {notice.attachmentName}
                  </Text>
                  {notice.attachmentSize && (
                    <Text style={styles.attachmentSize}>({notice.attachmentSize})</Text>
                  )}
                </View>
              )}

              {/* Actions Footer */}
              <View style={styles.noticeFooter}>
                <TouchableOpacity
                  style={styles.viewDetailsBtn}
                  onPress={() => setSelectedNotice(notice)}
                  activeOpacity={0.7}
                >
                  <Ionicons name="eye-outline" size={16} color="#635BFF" style={{ marginRight: 4 }} />
                  <Text style={styles.viewDetailsText}>View Details</Text>
                </TouchableOpacity>

                <TouchableOpacity
                  style={styles.shareBtn}
                  onPress={() => handleShareNotice(notice)}
                  activeOpacity={0.7}
                >
                  <Ionicons name="share-social-outline" size={16} color="#6B7280" />
                </TouchableOpacity>
              </View>
            </View>
          ))
        )}
      </View>

      {/* ================= MODALS ================= */}

      {/* 1. Notice Details Modal */}
      {selectedNotice && (
        <CustomModal
          visible={!!selectedNotice}
          onClose={() => setSelectedNotice(null)}
          title="Notice Details"
        >
          <ScrollView
            showsVerticalScrollIndicator={false}
            contentContainerStyle={{ paddingBottom: 20 }}
          >
            <View style={styles.detailsHeaderBox}>
              <Text style={styles.detailsTitle}>{selectedNotice.title}</Text>
              <Text style={styles.detailsDate}>Sent: {selectedNotice.dateSent}</Text>
            </View>

            <View style={styles.detailsMetaBox}>
              <View style={styles.detailsMetaRow}>
                <Text style={styles.detailsMetaLabel}>Recipient:</Text>
                <Text style={styles.detailsMetaVal}>
                  {selectedNotice.recipient.name} ({selectedNotice.recipient.email})
                </Text>
              </View>
              <View style={styles.detailsMetaRow}>
                <Text style={styles.detailsMetaLabel}>Delivery Status:</Text>
                <Text
                  style={[
                    styles.detailsMetaVal,
                    {
                      color: selectedNotice.status === "Read" ? "#10B981" : "#F59E0B",
                      fontWeight: "700",
                    },
                  ]}
                >
                  {selectedNotice.status}
                </Text>
              </View>
            </View>

            <Text style={styles.inputLabel}>Notice Message</Text>
            <View style={styles.messageBox}>
              <Text style={styles.messageContent}>{selectedNotice.message}</Text>
            </View>

            {selectedNotice.attachmentName && (
              <View style={{ marginTop: 12 }}>
                <Text style={styles.inputLabel}>Attached Document</Text>
                <View style={styles.docAttachmentCard}>
                  <Ionicons name="document-text" size={24} color="#635BFF" style={{ marginRight: 10 }} />
                  <View style={{ flex: 1 }}>
                    <Text style={styles.attachedDocName}>{selectedNotice.attachmentName}</Text>
                    <Text style={styles.attachedDocSize}>{selectedNotice.attachmentSize || "PDF File"}</Text>
                  </View>
                  <TouchableOpacity
                    style={styles.downloadDocBtn}
                    onPress={() => Alert.alert("Download", `Downloading ${selectedNotice.attachmentName}...`)}
                  >
                    <Ionicons name="download-outline" size={18} color="#635BFF" />
                  </TouchableOpacity>
                </View>
              </View>
            )}

            <CustomButton
              title="Close"
              onPress={() => setSelectedNotice(null)}
              variant="outline"
              style={{ marginTop: 20 }}
            />
          </ScrollView>
        </CustomModal>
      )}

      {/* 2. Send Notice Modal */}
      <CustomModal
        visible={isSendOpen}
        onClose={() => setIsSendOpen(false)}
        title="Send Employee Notice"
      >
        <ScrollView
          showsVerticalScrollIndicator={false}
          contentContainerStyle={{ paddingBottom: 20 }}
        >
          <CustomInput
            label="Notice Title / Subject *"
            value={sendTitle}
            onChangeText={setSendTitle}
            placeholder="e.g. Schedule Update or Safety Advisory"
            iconName="mail-outline"
          />

          <CustomInput
            label="Recipient Full Name *"
            value={sendRecipientName}
            onChangeText={setSendRecipientName}
            placeholder="e.g. Maria Rodriguez"
            iconName="person-outline"
          />

          <CustomInput
            label="Recipient Email"
            value={sendRecipientEmail}
            onChangeText={setSendRecipientEmail}
            placeholder="e.g. maria@chicbeauty.it"
            iconName="at-outline"
          />

          <Text style={styles.inputLabel}>Message Body</Text>
          <TextInput
            style={styles.messageInput}
            multiline
            numberOfLines={4}
            value={sendMessage}
            onChangeText={setSendMessage}
            placeholder="Write official notice contents here..."
            placeholderTextColor="#9CA3AF"
            textAlignVertical="top"
          />

          <Text style={styles.inputLabel}>Attach Document (Optional)</Text>
          {attachedDoc ? (
            <View style={styles.attachedFilePill}>
              <Ionicons name="document-text" size={18} color="#635BFF" style={{ marginRight: 6 }} />
              <Text style={{ flex: 1, fontSize: 12, fontWeight: "600" }} numberOfLines={1}>
                {attachedDoc.name}
              </Text>
              <TouchableOpacity onPress={() => setAttachedDoc(null)}>
                <Ionicons name="close-circle" size={18} color="#EF4444" />
              </TouchableOpacity>
            </View>
          ) : (
            <TouchableOpacity style={styles.attachBtn} onPress={handlePickDocument} activeOpacity={0.8}>
              <Ionicons name="attach-outline" size={18} color="#635BFF" style={{ marginRight: 6 }} />
              <Text style={styles.attachBtnText}>Select PDF / Memo Attachment</Text>
            </TouchableOpacity>
          )}

          <View style={styles.modalBtnsRow}>
            <CustomButton
              title="Cancel"
              onPress={() => setIsSendOpen(false)}
              variant="outline"
              style={{ flex: 1 }}
            />
            <CustomButton
              title="Send Notice"
              onPress={handleSendNoticeSubmit}
              variant="primary"
              style={{ flex: 1 }}
            />
          </View>
        </ScrollView>
      </CustomModal>

      {/* 3. Upload Notice Modal */}
      <CustomModal
        visible={isUploadNoticeOpen}
        onClose={() => setIsUploadNoticeOpen(false)}
        title="Upload Notice File"
      >
        <View style={{ paddingTop: 4 }}>
          <CustomInput
            label="Notice Title *"
            value={uploadNoticeTitle}
            onChangeText={setUploadNoticeTitle}
            placeholder="e.g. Workplace Regulation 2026"
            iconName="document-text-outline"
          />

          <CustomInput
            label="Target Audience"
            value={uploadNoticeRecipient}
            onChangeText={setUploadNoticeRecipient}
            placeholder="e.g. All Employees or Salon Roma Staff"
            iconName="people-outline"
          />

          <Text style={styles.inputLabel}>Attach Notice File</Text>
          {attachedDoc ? (
            <View style={styles.attachedFilePill}>
              <Ionicons name="document-text" size={18} color="#635BFF" style={{ marginRight: 6 }} />
              <Text style={{ flex: 1, fontSize: 12, fontWeight: "600" }} numberOfLines={1}>
                {attachedDoc.name}
              </Text>
              <TouchableOpacity onPress={() => setAttachedDoc(null)}>
                <Ionicons name="close-circle" size={18} color="#EF4444" />
              </TouchableOpacity>
            </View>
          ) : (
            <TouchableOpacity style={styles.attachBtn} onPress={handlePickDocument} activeOpacity={0.8}>
              <Ionicons name="cloud-upload-outline" size={20} color="#635BFF" style={{ marginRight: 6 }} />
              <Text style={styles.attachBtnText}>Browse Notice PDF / Document</Text>
            </TouchableOpacity>
          )}

          <View style={styles.modalBtnsRow}>
            <CustomButton
              title="Cancel"
              onPress={() => setIsUploadNoticeOpen(false)}
              variant="outline"
              style={{ flex: 1 }}
            />
            <CustomButton
              title="Upload"
              onPress={handleUploadNoticeSubmit}
              variant="primary"
              style={{ flex: 1 }}
            />
          </View>
        </View>
      </CustomModal>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    gap: 16,
    paddingBottom: 28,
  },
  topActionsRow: {
    flexDirection: "row",
    gap: 12,
  },
  uploadNoticeBtn: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#EEECFF",
    borderRadius: 12,
    height: 42,
  },
  uploadNoticeBtnText: {
    fontSize: 12,
    fontWeight: "700",
    color: "#635BFF",
  },
  sendNoticeBtn: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#635BFF",
    borderRadius: 12,
    height: 42,
    shadowColor: "#635BFF",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
    elevation: 2,
  },
  sendNoticeBtnText: {
    fontSize: 12,
    fontWeight: "700",
    color: "#FFFFFF",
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
  statusChipsRow: {
    flexDirection: "row",
    gap: 8,
  },
  statusChip: {
    paddingHorizontal: 14,
    paddingVertical: 6,
    borderRadius: 12,
    backgroundColor: "#FFFFFF",
    borderWidth: 1,
    borderColor: "#E5E7EB",
  },
  statusChipActive: {
    backgroundColor: "#635BFF",
    borderColor: "#635BFF",
  },
  statusChipText: {
    fontSize: 12,
    fontWeight: "600",
    color: "#4B5563",
  },
  statusChipTextActive: {
    color: "#FFFFFF",
  },
  noticesList: {
    gap: 12,
  },
  noticeCard: {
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
  noticeHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
    marginBottom: 12,
  },
  noticeTitleWrap: {
    flex: 1,
    marginRight: 8,
  },
  noticeTitle: {
    fontSize: 14,
    fontWeight: "700",
    color: "#111827",
    lineHeight: 18,
    marginBottom: 2,
  },
  noticeDate: {
    fontSize: 11,
    color: "#9CA3AF",
  },
  noticeStatusBadge: {
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 8,
  },
  statusBadgeRead: {
    backgroundColor: "#DCFCE7",
  },
  statusBadgeUnread: {
    backgroundColor: "#FEF3C7",
  },
  noticeStatusText: {
    fontSize: 10,
    fontWeight: "700",
    textTransform: "uppercase",
  },
  statusTextRead: {
    color: "#16A34A",
  },
  statusTextUnread: {
    color: "#D97706",
  },
  recipientBox: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#F9FAFB",
    borderRadius: 10,
    padding: 10,
    marginBottom: 10,
  },
  recipientAvatar: {
    width: 34,
    height: 34,
    borderRadius: 10,
    backgroundColor: "#EEECFF",
    alignItems: "center",
    justifyContent: "center",
    marginRight: 10,
  },
  recipientName: {
    fontSize: 13,
    fontWeight: "700",
    color: "#111827",
  },
  recipientEmail: {
    fontSize: 11,
    color: "#6B7280",
  },
  attachmentBox: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#EEECFF",
    borderRadius: 8,
    paddingHorizontal: 10,
    paddingVertical: 6,
    marginBottom: 12,
  },
  attachmentName: {
    fontSize: 11,
    fontWeight: "600",
    color: "#635BFF",
    flex: 1,
  },
  attachmentSize: {
    fontSize: 10,
    color: "#6B7280",
    marginLeft: 4,
  },
  noticeFooter: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    borderTopWidth: 1,
    borderTopColor: "#F3F4F6",
    paddingTop: 10,
  },
  viewDetailsBtn: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#EEECFF",
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 8,
  },
  viewDetailsText: {
    fontSize: 12,
    fontWeight: "700",
    color: "#635BFF",
  },
  shareBtn: {
    padding: 6,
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
  detailsHeaderBox: {
    marginBottom: 12,
  },
  detailsTitle: {
    fontSize: 16,
    fontWeight: "800",
    color: "#111827",
    marginBottom: 4,
  },
  detailsDate: {
    fontSize: 11,
    color: "#6B7280",
  },
  detailsMetaBox: {
    backgroundColor: "#F9FAFB",
    borderRadius: 12,
    padding: 12,
    marginBottom: 14,
    gap: 6,
  },
  detailsMetaRow: {
    flexDirection: "row",
    justifyContent: "space-between",
  },
  detailsMetaLabel: {
    fontSize: 12,
    color: "#6B7280",
  },
  detailsMetaVal: {
    fontSize: 12,
    fontWeight: "600",
    color: "#111827",
  },
  inputLabel: {
    fontSize: 13,
    fontWeight: "600",
    color: "#374151",
    marginBottom: 8,
  },
  messageBox: {
    backgroundColor: "#F9FAFB",
    borderRadius: 12,
    padding: 12,
    borderWidth: 1,
    borderColor: "#E5E7EB",
  },
  messageContent: {
    fontSize: 13,
    color: "#374151",
    lineHeight: 20,
  },
  docAttachmentCard: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#EEECFF",
    borderRadius: 12,
    padding: 12,
  },
  attachedDocName: {
    fontSize: 13,
    fontWeight: "700",
    color: "#111827",
  },
  attachedDocSize: {
    fontSize: 11,
    color: "#6B7280",
  },
  downloadDocBtn: {
    padding: 6,
  },
  messageInput: {
    backgroundColor: "#FFFFFF",
    borderRadius: 12,
    padding: 12,
    borderWidth: 1,
    borderColor: "#E5E7EB",
    fontSize: 13,
    color: "#111827",
    minHeight: 90,
    marginBottom: 14,
  },
  attachBtn: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#FAF9FF",
    borderWidth: 1,
    borderStyle: "dashed",
    borderColor: "#635BFF",
    borderRadius: 12,
    paddingVertical: 14,
    marginBottom: 16,
  },
  attachBtnText: {
    fontSize: 12,
    fontWeight: "700",
    color: "#635BFF",
  },
  attachedFilePill: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#EEECFF",
    borderRadius: 10,
    paddingHorizontal: 12,
    paddingVertical: 8,
    marginBottom: 16,
  },
  modalBtnsRow: {
    flexDirection: "row",
    gap: 10,
    marginTop: 8,
  },
});
