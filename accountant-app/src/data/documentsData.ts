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
  ccnlLevel?: string;
  trialPeriod?: string;
  weeklyHours?: string;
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
    ccnlLevel: "Livello 2 - Stilista Senior",
    trialPeriod: "60 Giorni",
    weeklyHours: "40h / Settimana",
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
    ccnlLevel: "Livello 3 - Colorista",
    trialPeriod: "30 Giorni",
    weeklyHours: "24h / Settimana",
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
    ccnlLevel: "Livello 3 - Estetista Specializzata",
    trialPeriod: "45 Giorni",
    weeklyHours: "20h / Settimana",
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
    ccnlLevel: "P.IVA Regime Forfettario",
    trialPeriod: "N/A Autonomo",
    weeklyHours: "Flessibile",
  },
  {
    id: "c5",
    employee: { name: "Francesca Neri", avatarEmoji: "👱‍♀️", role: "Junior Stylist" },
    salon: { name: "Glamour Beauty Roma", city: "Roma" },
    type: "Stage",
    startDate: "Jun 01, 2025",
    endDate: "Dec 01, 2025",
    status: "Active",
    salary: "€800 / month",
    ccnlLevel: "Tirocinio Formativo Regionale",
    trialPeriod: "15 Giorni",
    weeklyHours: "30h / Settimana",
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
    ccnlLevel: "Livello 1 - Quadro Direttivo",
    trialPeriod: "Completato",
    weeklyHours: "40h / Settimana",
  },
];

export const MOCK_EMPLOYEE_NOTICES: EmployeeNoticeItem[] = [
  {
    id: "n1",
    title: "Mandatory Safety & Chemical Handling Training",
    recipient: { name: "All Salon Stylists", email: "team@chichair.it", avatarEmoji: "💇‍♀️" },
    dateSent: "Aug 12, 2026",
    status: "Read",
    message: "Reminder to attend the mandatory certification course on new color dye chemicals.",
    attachmentName: "Safety_Protocol_2026.pdf",
    attachmentSize: "2.4 MB",
  },
  {
    id: "n2",
    title: "August Holiday Shift Schedule (Turni Ferie)",
    recipient: { name: "Maria Rodriguez", email: "maria@beautywellness.com", avatarEmoji: "👩" },
    dateSent: "Aug 08, 2026",
    status: "Unread",
    message: "Here is your approved holiday rotation timetable for the upcoming two weeks.",
    attachmentName: "Ferie_Agosto_Schedule.pdf",
    attachmentSize: "840 KB",
  },
  {
    id: "n3",
    title: "Formal Notice: Medical Certificate Pending",
    recipient: { name: "Marco Rossi", email: "marco.r@gmail.com", avatarEmoji: "👨" },
    dateSent: "Jul 22, 2026",
    status: "Read",
    message: "Please transmit the INPS electronic medical illness certificate number for your recent absence.",
  },
];

export const MOCK_OWNER_DOCUMENTS: OwnerDocumentItem[] = [
  {
    id: "od1",
    title: "Visura Camerale Storica CCIAA",
    category: "Chamber of Commerce",
    salon: "Glamour Beauty Roma S.r.l.",
    issueDate: "15 Jan 2026",
    expiryDate: "15 Jan 2027",
    status: "Verified",
    size: "1.2 MB",
  },
  {
    id: "od2",
    title: "SCIA Autorizzazione Sanitaria e Amministrativa",
    category: "Trade License",
    salon: "Glamour Beauty Roma S.r.l.",
    issueDate: "04 Mar 2023",
    status: "Verified",
    size: "3.4 MB",
  },
  {
    id: "od3",
    title: "Contratto di Locazione Commerciale 6+6",
    category: "Lease Agreement",
    salon: "Style Studio Milano",
    issueDate: "01 Sep 2021",
    expiryDate: "31 Aug 2027",
    status: "Verified",
    size: "5.8 MB",
  },
  {
    id: "od4",
    title: "Polizza Assicurativa R.C. Professionale & Terzi",
    category: "Insurance",
    salon: "Chic Hair & Beauty Roma",
    issueDate: "01 Feb 2026",
    expiryDate: "31 Jan 2027",
    status: "Verified",
    size: "890 KB",
  },
  {
    id: "od5",
    title: "Atto Costitutivo e Statuto Societario",
    category: "Corporate Bylaws",
    salon: "Glamour Beauty Roma S.r.l.",
    issueDate: "10 Dec 2020",
    status: "Verified",
    size: "4.1 MB",
  },
];
