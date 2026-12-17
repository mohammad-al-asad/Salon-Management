// ─── 1. OVERVIEW DATA ──────────────────────────────────────────

export interface FinancesKPICardData {
  id: string;
  title: string;
  value: string;
  trend: string;
  trendType: "up" | "down" | "neutral";
  subtitle: string;
  icon: string;
  bgColor: string;
  iconBg: string;
  iconColor: string;
}

export const FINANCES_OVERVIEW_KPIS: FinancesKPICardData[] = [
  {
    id: "totalExpenses",
    title: "Total Monthly Expenses",
    value: "€ 23,850",
    trend: "+12.5%",
    trendType: "up",
    subtitle: "from last month",
    icon: "cash",
    bgColor: "#EEECFF",
    iconBg: "#635BFF",
    iconColor: "#FFFFFF",
  },
  {
    id: "highestExpense",
    title: "Highest Monthly Expense",
    value: "€ 5,535.52",
    trend: "Products - HR",
    trendType: "neutral",
    subtitle: "Glamour Beauty Roma",
    icon: "trending-up",
    bgColor: "#FFF0F6",
    iconBg: "#F06595",
    iconColor: "#FFFFFF",
  },
  {
    id: "totalTxCount",
    title: "Total Transactions",
    value: "23",
    trend: "+10.5%",
    trendType: "up",
    subtitle: "from last month",
    icon: "swap-horizontal",
    bgColor: "#F0FDFA",
    iconBg: "#14B8A6",
    iconColor: "#FFFFFF",
  },
  {
    id: "avgDailySpending",
    title: "Average Daily Spending",
    value: "€ 435",
    trend: "-10%",
    trendType: "down",
    subtitle: "from last month",
    icon: "calendar",
    bgColor: "#FFFBEB",
    iconBg: "#F59E0B",
    iconColor: "#FFFFFF",
  },
];

export interface CategoryExpenseBreakdown {
  category: string;
  amount: number;
  color: string;
  percentage: number;
}

export const MONTHLY_CATEGORY_EXPENSES: CategoryExpenseBreakdown[] = [
  { category: "HR & Salaries", amount: 7200, color: "#635BFF", percentage: 30 },
  { category: "Products", amount: 6500, color: "#8B5CF6", percentage: 27 },
  { category: "Taxes & F24", amount: 3100, color: "#EC4899", percentage: 13 },
  { category: "Services", amount: 3000, color: "#F59E0B", percentage: 13 },
  { category: "Consumables", amount: 2500, color: "#10B981", percentage: 10 },
  { category: "Utilities", amount: 1000, color: "#06B6D4", percentage: 4 },
  { category: "Internet", amount: 550, color: "#64748B", percentage: 3 },
];

export interface UpcomingPayableItem {
  id: string;
  name: string;
  description: string;
  amount: string;
  dueDate: string;
  avatarEmoji: string;
  category: string;
}

export const UPCOMING_PAYABLES: UpcomingPayableItem[] = [
  {
    id: "up1",
    name: "L'Oréal Professionnel Italia",
    description: "Quarterly Hair Care Supplies Batch",
    amount: "€ 3,450.00",
    dueDate: "Due in 2 days",
    avatarEmoji: "🧴",
    category: "Products",
  },
  {
    id: "up2",
    name: "INPS F24 Contributions",
    description: "Staff Social Security F24 Telematico",
    amount: "€ 2,800.00",
    dueDate: "Due in 5 days",
    avatarEmoji: "🏛️",
    category: "Taxes",
  },
  {
    id: "up3",
    name: "Enel Energia Commerciale",
    description: "Monthly Salon Electricity & Utilities",
    amount: "€ 920.00",
    dueDate: "Due in 9 days",
    avatarEmoji: "⚡",
    category: "Utilities",
  },
];

// ─── 2. INCOME DATA ──────────────────────────────────────────

export interface IncomeKPIData {
  totalRevenue: number;
  averageReceipt: number;
  uniqueCustomers: number;
  servicesRevenue: number;
  productsRevenue: number;
}

export const INCOME_KPIS: IncomeKPIData = {
  totalRevenue: 28450.0,
  averageReceipt: 42.5,
  uniqueCustomers: 342,
  servicesRevenue: 10412.5,
  productsRevenue: 4122.5,
};

export interface CashierClosureItem {
  id: string;
  date: string;
  taxClosure: number;
  platformReceipts: number;
  difference: number;
  status: "Regular" | "Irregular";
}

export const CASHIER_CLOSURES: CashierClosureItem[] = [
  { id: "c1", date: "16 Aug 2026", taxClosure: 1240, platformReceipts: 1240, difference: 0, status: "Regular" },
  { id: "c2", date: "15 Aug 2026", taxClosure: 1580, platformReceipts: 1580, difference: 0, status: "Regular" },
  { id: "c3", date: "14 Aug 2026", taxClosure: 980, platformReceipts: 980, difference: 0, status: "Regular" },
  { id: "c4", date: "13 Aug 2026", taxClosure: 1350, platformReceipts: 1325, difference: 25, status: "Irregular" },
  { id: "c5", date: "12 Aug 2026", taxClosure: 1100, platformReceipts: 1100, difference: 0, status: "Regular" },
];

export interface StaffPerformanceRevenue {
  name: string;
  revenue: number;
  avatarEmoji: string;
}

export const STAFF_PERFORMANCE: StaffPerformanceRevenue[] = [
  { name: "Maria Rodriguez", revenue: 5400, avatarEmoji: "👩" },
  { name: "Sofia Bianchi", revenue: 4800, avatarEmoji: "👩‍🦰" },
  { name: "Lucia Moretti", revenue: 4200, avatarEmoji: "👱‍♀️" },
  { name: "Elena Romano", revenue: 3600, avatarEmoji: "👩‍💼" },
  { name: "Clara Santi", revenue: 2900, avatarEmoji: "👧" },
];

// ─── 3. EXPENSE DATA ──────────────────────────────────────────

export interface ExpenseItem {
  id: string;
  date: string;
  salon: string;
  macroCategory: "Internet" | "HR" | "Consumables" | "Products" | "Taxes" | "Services" | "Utilities";
  category: string;
  cost: number;
  supplier: string;
  paymentMethod: "Cash" | "Credit Card" | "Online Payment" | "Terminal";
  note?: string;
  hasAttachment: boolean;
  attachmentName?: string;
  avatarEmoji: string;
}

export const INITIAL_EXPENSES: ExpenseItem[] = [
  {
    id: "exp-1",
    date: "14 Aug 2026",
    salon: "Glamour Beauty Roma",
    macroCategory: "Products",
    category: "Hair Cosmetics",
    cost: 5535.52,
    supplier: "L'Oréal Professionnel",
    paymentMethod: "Credit Card",
    note: "Restock for Autumn Color Balayage Campaign",
    hasAttachment: true,
    attachmentName: "invoice_products_aug2026.pdf",
    avatarEmoji: "💄",
  },
  {
    id: "exp-2",
    date: "12 Aug 2026",
    salon: "Style Studio Milano",
    macroCategory: "HR",
    category: "Consulting",
    cost: 2100.0,
    supplier: "Studio Commercialista & HR",
    paymentMethod: "Online Payment",
    note: "Employment contract revisions & payroll filing",
    hasAttachment: true,
    attachmentName: "consulting_receipt.pdf",
    avatarEmoji: "👔",
  },
  {
    id: "exp-3",
    date: "10 Aug 2026",
    salon: "Chic Hair & Beauty",
    macroCategory: "Consumables",
    category: "Disposables & Towels",
    cost: 840.0,
    supplier: "Sanitary Beauty Supply",
    paymentMethod: "Cash",
    note: "Eco-friendly towels and styling foils",
    hasAttachment: false,
    avatarEmoji: "✂️",
  },
  {
    id: "exp-4",
    date: "08 Aug 2026",
    salon: "Glamour Beauty Roma",
    macroCategory: "Utilities",
    category: "Electricity",
    cost: 920.0,
    supplier: "Enel Energia Commerciale",
    paymentMethod: "Online Payment",
    note: "Monthly salon electricity bill",
    hasAttachment: true,
    attachmentName: "enel_bill_july.pdf",
    avatarEmoji: "⚡",
  },
  {
    id: "exp-5",
    date: "05 Aug 2026",
    salon: "Style Studio Milano",
    macroCategory: "Internet",
    category: "Fiber & POS Line",
    cost: 110.0,
    supplier: "TIM Business Fibra",
    paymentMethod: "Credit Card",
    note: "Dedicated gigabit line for POS terminals",
    hasAttachment: true,
    attachmentName: "tim_invoice.pdf",
    avatarEmoji: "📶",
  },
];

// ─── 4. PAYMENTS DATA ──────────────────────────────────────────

export interface PaymentSaleItem {
  id: string;
  paymentDate: string;
  clientName: string;
  clientEmail: string;
  teamMember: string;
  salon: string;
  method: "Cash" | "Card Terminal" | "Gift Card" | "Online Payment";
  status: "Fully Paid" | "Half Paid" | "Not Paid";
  receiptIssue: "Completed" | "Half Printed" | "Not Issued";
  amount: number;
  service: string;
}

export const INITIAL_PAYMENTS_DATA: PaymentSaleItem[] = [
  {
    id: "PAY-001",
    paymentDate: "16 Aug 2026, 14:30",
    clientName: "Giulia Marchetti",
    clientEmail: "giulia.m@gmail.com",
    teamMember: "Maria Rodriguez",
    salon: "Glamour Beauty Roma",
    method: "Card Terminal",
    status: "Fully Paid",
    receiptIssue: "Completed",
    amount: 145.0,
    service: "Balayage Highlight & Cut",
  },
  {
    id: "PAY-002",
    paymentDate: "16 Aug 2026, 12:15",
    clientName: "Marco Bellini",
    clientEmail: "bellini.m@studio.it",
    teamMember: "Sofia Bianchi",
    salon: "Style Studio Milano",
    method: "Cash",
    status: "Fully Paid",
    receiptIssue: "Completed",
    amount: 45.0,
    service: "Executive Men's Grooming",
  },
  {
    id: "PAY-003",
    paymentDate: "15 Aug 2026, 18:00",
    clientName: "Francesca Neri",
    clientEmail: "francesca.neri@live.com",
    teamMember: "Lucia Moretti",
    salon: "Chic Hair & Beauty",
    method: "Gift Card",
    status: "Half Paid",
    receiptIssue: "Half Printed",
    amount: 80.0,
    service: "Hydra Facial Spa Treatment",
  },
  {
    id: "PAY-004",
    paymentDate: "15 Aug 2026, 16:45",
    clientName: "Alessia Costa",
    clientEmail: "alessia.costa@hotmail.it",
    teamMember: "Maria Rodriguez",
    salon: "Glamour Beauty Roma",
    method: "Online Payment",
    status: "Not Paid",
    receiptIssue: "Not Issued",
    amount: 210.0,
    service: "Keratin Smoothing Treatment",
  },
];

// ─── 5. RECEIPTS DATA ──────────────────────────────────────────

export interface ElectronicReceiptItem {
  id: string;
  receiptNumber: string;
  date: string;
  clientName: string;
  clientEmail: string;
  salon: string;
  amount: number;
  vatAmount: number;
  netAmount: number;
  method: string;
  status: "Issued" | "Draft" | "Canceled";
}

export const INITIAL_RECEIPTS_DATA: ElectronicReceiptItem[] = [
  {
    id: "REC-901",
    receiptNumber: "FATT-EL-2026-00491",
    date: "16 Aug 2026, 14:30",
    clientName: "Giulia Marchetti",
    clientEmail: "giulia.m@gmail.com",
    salon: "Glamour Beauty Roma",
    amount: 145.0,
    vatAmount: 26.15,
    netAmount: 118.85,
    method: "Card Terminal",
    status: "Issued",
  },
  {
    id: "REC-902",
    receiptNumber: "FATT-EL-2026-00492",
    date: "16 Aug 2026, 12:15",
    clientName: "Marco Bellini",
    clientEmail: "bellini.m@studio.it",
    salon: "Style Studio Milano",
    amount: 45.0,
    vatAmount: 8.11,
    netAmount: 36.89,
    method: "Cash",
    status: "Issued",
  },
  {
    id: "REC-903",
    receiptNumber: "DRAFT-2026-0012",
    date: "15 Aug 2026, 18:00",
    clientName: "Francesca Neri",
    clientEmail: "francesca.neri@live.com",
    salon: "Chic Hair & Beauty",
    amount: 80.0,
    vatAmount: 14.43,
    netAmount: 65.57,
    method: "Gift Card",
    status: "Draft",
  },
  {
    id: "REC-904",
    receiptNumber: "FATT-CAN-2026-0008",
    date: "14 Aug 2026, 11:20",
    clientName: "Roberta Serra",
    clientEmail: "roberta.serra@libero.it",
    salon: "Glamour Beauty Roma",
    amount: 120.0,
    vatAmount: 21.64,
    netAmount: 98.36,
    method: "Online Payment",
    status: "Canceled",
  },
];
