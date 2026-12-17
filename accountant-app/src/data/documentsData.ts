export interface ContractItem {
  id: string;
  employee: {
    name: string;
    avatarEmoji: string;
    role: string;
  };
  salon: {
    name: string;
    city: string;
  };
  type: "Full Time" | "Part Time" | "Vat collaboration" | "Stage";
  startDate: string;
  endDate: string;
  status: "Active" | "Inactive" | "Pending";
  salary?: string;
}

export interface EmployeeNoticeItem {
  id: string;
  title: string;
  recipient: {
    name: string;
    email: string;
    avatarEmoji: string;
  };
  dateSent: string;
  status: "Read" | "Unread";
  message: string;
  attachmentName?: string;
  attachmentSize?: string;
}

export interface OwnerDocumentItem {
  id: string;
  title: string;
  category: "Corporate Bylaws" | "Trade License" | "Lease Agreement" | "Chamber of Commerce" | "Insurance";
  salon: string;
  issueDate: string;
  expiryDate?: string;
  status: "Verified" | "Pending Review" | "Expired";
  size: string;
}

export const OVERVIEW_METRIC_CARDS = [
  {
    id: "notices",
    title: "Employee Notices",
    value: "24",
    icon: "people",
    bgColor: "#FFFBEB",
    iconBg: "#F59E0B",
    iconColor: "#FFFFFF",
  },
  {
    id: "contracts",
    title: "Contracts",
    value: "18",
    icon: "document-text",
    bgColor: "#F0FDF4",
    iconBg: "#10B981",
    iconColor: "#FFFFFF",
  },
  {
    id: "ownerDocs",
    title: "Owner Documents",
    value: "12",
    icon: "ribbon",
    bgColor: "#EEECFF",
    iconBg: "#635BFF",
    iconColor: "#FFFFFF",
  },
  {
    id: "receipts",
    title: "Receipts",
    value: "156",
    icon: "receipt",
    bgColor: "#ECFEFF",
    iconBg: "#06B6D4",
    iconColor: "#FFFFFF",
  },
];

export const CONTRACT_METRIC_CARDS = [
  {
    title: "Active Contracts",
    value: 18,
    icon: "document-text",
    color: "#10B981",
    bgColor: "#F0FDF4",
  },
  {
    title: "Expiring Soon",
    value: 3,
    icon: "calendar",
    color: "#F59E0B",
    bgColor: "#FFFBEB",
  },
  {
    title: "Expired",
    value: 2,
    icon: "alert-circle",
    color: "#EF4444",
    bgColor: "#FEF2F2",
  },
];

export const MOCK_CONTRACTS: ContractItem[] = [
  {
    id: "c1",
    employee: { name: "Maria Rodriguez", avatarEmoji: "👩", role: "Senior Hair Stylist" },
    salon: { name: "Chic Hair & Beauty", city: "Roma" },
    type: "Full Time",
    startDate: "Jan 14, 2024",
    endDate: "Dec 30, 2026",
    status: "Active",
    salary: "€2,400 / month",
  },
  {
    id: "c2",
    employee: { name: "Marco Rossi", avatarEmoji: "👨", role: "Color Specialist" },
    salon: { name: "Style Studio Milano", city: "Milano" },
    type: "Part Time",
    startDate: "Feb 01, 2024",
    endDate: "Jan 31, 2026",
    status: "Inactive",
    salary: "€1,350 / month",
  },
  {
    id: "c3",
    employee: { name: "Sofia Bianchi", avatarEmoji: "👩💼", role: "Esthetician" },
    salon: { name: "Style Studio Milano", city: "Milano" },
    type: "Part Time",
    startDate: "Mar 15, 2024",
    endDate: "Mar 14, 2026",
    status: "Pending",
    salary: "€1,200 / month",
  },
  {
    id: "c4",
    employee: { name: "Luca Conti", avatarEmoji: "🧑", role: "Barber Master" },
    salon: { name: "Chic Hair & Beauty", city: "Roma" },
    type: "Vat collaboration",
    startDate: "May 01, 2024",
    endDate: "Apr 30, 2027",
    status: "Active",
    salary: "Commission 45%",
  },
  {
    id: "c5",
    employee: { name: "Francesca Neri", avatarEmoji: "👱♀️", role: "Junior Stylist" },
    salon: { name: "Glamour Beauty Roma", city: "Roma" },
    type: "Stage",
    startDate: "Jun 01, 2025",
    endDate: "Dec 01, 2025",
    status: "Active",
    salary: "€800 / month",
  },
  {
    id: "c6",
    employee: { name: "Giuseppe Romano", avatarEmoji: "🧔", role: "Salon Manager" },
    salon: { name: "Chic Hair & Beauty", city: "Roma" },
    type: "Full Time",
    startDate: "Jan 01, 2023",
    endDate: "Indefinite",
    status: "Active",
    salary: "€3,100 / month",
  },
];

export const MOCK_EMPLOYEE_NOTICES: EmployeeNoticeItem[] = [
  {
    id: "n1",
    title: "Summer Vacation Schedule & Office Closures",
    recipient: { name: "Maria Rodriguez", email: "maria@chicbeauty.it", avatarEmoji: "👩" },
    dateSent: "14 Jul 2026",
    status: "Read",
    message: "Please note that the salon will operate on reduced summer hours from August 10th to August 24th. Submit all pending holiday requests by Friday.",
    attachmentName: "Holiday_Schedule_2026.pdf",
    attachmentSize: "1.2 MB",
  },
  {
    id: "n2",
    title: "Mandatory Health & Safety Refresher Course",
    recipient: { name: "Marco Rossi", email: "marco@stylestudio.it", avatarEmoji: "👨" },
    dateSent: "02 Aug 2026",
    status: "Unread",
    message: "As per workplace safety compliance (D.Lgs 81/08), your annual safety certification module must be completed online before the end of the month.",
    attachmentName: "Course_Instructions.pdf",
    attachmentSize: "840 KB",
  },
  {
    id: "n3",
    title: "Q3 Incentive & Commission Bonus Scheme",
    recipient: { name: "Sofia Bianchi", email: "sofia@stylestudio.it", avatarEmoji: "👩💼" },
    dateSent: "28 Jul 2026",
    status: "Read",
    message: "Here is your breakdown for the Q3 retail product sales bonus target. Thresholds and tiered payouts are outlined in the attached sheet.",
    attachmentName: "Bonus_Thresholds_Q3.pdf",
    attachmentSize: "2.1 MB",
  },
  {
    id: "n4",
    title: "Attendance & Shift Swapping Guidelines",
    recipient: { name: "Luca Conti", email: "luca@chicbeauty.it", avatarEmoji: "🧑" },
    dateSent: "15 Jun 2026",
    status: "Read",
    message: "Reminder regarding proper logging of shift swaps in the staff management portal at least 48 hours in advance.",
  },
  {
    id: "n5",
    title: "Contract Extension & Role Progression Notice",
    recipient: { name: "Francesca Neri", email: "francesca@glamourroma.it", avatarEmoji: "👱♀️" },
    dateSent: "01 Aug 2026",
    status: "Unread",
    message: "Congratulations on the successful completion of your evaluation period. Please review your updated contract draft.",
    attachmentName: "Draft_Contract_Amendment.pdf",
    attachmentSize: "1.8 MB",
  },
];

export const MOCK_OWNER_DOCUMENTS: OwnerDocumentItem[] = [
  {
    id: "od1",
    title: "Visura Camerale Ordinaria (Chamber of Commerce)",
    category: "Chamber of Commerce",
    salon: "Chic Hair & Beauty SRL",
    issueDate: "12 Jan 2026",
    expiryDate: "12 Jan 2027",
    status: "Verified",
    size: "1.6 MB",
  },
  {
    id: "od2",
    title: "Commercial Property Lease Deed 2024-2030",
    category: "Lease Agreement",
    salon: "Style Studio Milano",
    issueDate: "01 Mar 2024",
    expiryDate: "28 Feb 2030",
    status: "Verified",
    size: "4.8 MB",
  },
  {
    id: "od3",
    title: "Municipal Business Operation License (SCIA)",
    category: "Trade License",
    salon: "Chic Hair & Beauty SRL",
    issueDate: "15 Oct 2023",
    expiryDate: "Permanent",
    status: "Verified",
    size: "2.2 MB",
  },
  {
    id: "od4",
    title: "Professional Liability & Property Insurance Policy",
    category: "Insurance",
    salon: "Glamour Beauty Roma",
    issueDate: "01 Jan 2026",
    expiryDate: "31 Dec 2026",
    status: "Verified",
    size: "3.1 MB",
  },
  {
    id: "od5",
    title: "Articles of Incorporation & Corporate Bylaws",
    category: "Corporate Bylaws",
    salon: "Chic Hair & Beauty SRL",
    issueDate: "10 Feb 2022",
    expiryDate: "Permanent",
    status: "Verified",
    size: "5.4 MB",
  },
];
