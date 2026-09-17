// ─── 1. OVERVIEW DATA ──────────────────────────────────────────────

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
  { category: "Products", amount: 8450, color: "#635BFF", percentage: 35 },
  { category: "HR Payroll", amount: 6200, color: "#8B5CF6", percentage: 26 },
  { category: "Services", amount: 4100, color: "#EC4899", percentage: 17 },
  { category: "Taxes F24", amount: 2550, color: "#F59E0B", percentage: 11 },
  { category: "Consumables", amount: 1000, color: "#10B981", percentage: 4 },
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

// ─── 2. INCOME DATA ────────────────────────────────────────────────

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
  id: string;
  name: string;
  revenue: number;
  servicesCount: number;
  avatarEmoji: string;
}

export const STAFF_PERFORMANCE: StaffPerformanceRevenue[] = [
  { id: "staff-1", name: "Maria Rodriguez", revenue: 5400, servicesCount: 84, avatarEmoji: "👩" },
  { id: "staff-2", name: "Sofia Bianchi", revenue: 4800, servicesCount: 76, avatarEmoji: "👩‍🦰" },
  { id: "staff-3", name: "Lucia Moretti", revenue: 4200, servicesCount: 65, avatarEmoji: "👱‍♀️" },
  { id: "staff-4", name: "Elena Romano", revenue: 3600, servicesCount: 52, avatarEmoji: "👩‍💼" },
  { id: "staff-5", name: "Clara Santi", revenue: 2900, servicesCount: 41, avatarEmoji: "👧" },
];

// ─── 3. EXPENSE DATA ───────────────────────────────────────────────

export interface ExpenseItem {
  id: string;
  date: string;
  salon: string;
  macroCategory: "Internet" | "HR" | "Consumables" | "Products" | "Taxes" | "Services" | "Utilities";
  category: string;
  cost: number;
  supplier: string;
  paymentMethod: "Cash" | "Credit Card" | "Online Payment" | "Card Terminal";
  note?: string;
  hasAttachment: boolean;
  attachmentName?: string;
  avatarEmoji: string;
}

export const INITIAL_EXPENSES: ExpenseItem[] = [
  {
    id: "exp-1",
    date: "02/01/2025 17:00",
    salon: "Glamour Beauty",
    macroCategory: "Internet",
    category: "Category 1",
    cost: 5535.52,
    supplier: "Supplier Name",
    paymentMethod: "Cash",
    note: "High-speed optical fiber and POS failover sim",
    hasAttachment: true,
    attachmentName: "internet_invoice.pdf",
    avatarEmoji: "👩",
  },
  {
    id: "exp-2",
    date: "02/01/2025 17:00",
    salon: "Style Studio",
    macroCategory: "Products",
    category: "Category 1",
    cost: 5535.52,
    supplier: "Supplier Name",
    paymentMethod: "Credit Card",
    note: "Professional salon cosmetics and shampoos batch",
    hasAttachment: true,
    attachmentName: "cosmetics_invoice.pdf",
    avatarEmoji: "👩‍🦰",
  },
  {
    id: "exp-3",
    date: "02/01/2025 17:00",
    salon: "Style Studio",
    macroCategory: "Taxes",
    category: "Category 1",
    cost: 5535.52,
    supplier: "Supplier Name",
    paymentMethod: "Credit Card",
    note: "Municipal waste tax (TARI) quarterly payment",
    hasAttachment: false,
    avatarEmoji: "👱‍♀️",
  },
  {
    id: "exp-4",
    date: "02/01/2025 17:00",
    salon: "Style Studio",
    macroCategory: "Services",
    category: "Category 1",
    cost: 5535.52,
    supplier: "Supplier Name",
    paymentMethod: "Online Payment",
    note: "HVAC and styling station monthly maintenance",
    hasAttachment: true,
    attachmentName: "maintenance_service.pdf",
    avatarEmoji: "👩‍💼",
  },
  {
    id: "exp-5",
    date: "02/01/2025 17:00",
    salon: "Glamour Beauty",
    macroCategory: "Utilities",
    category: "Category 1",
    cost: 5535.52,
    supplier: "Supplier Name",
    paymentMethod: "Online Payment",
    note: "Commercial energy supply and water utility",
    hasAttachment: true,
    attachmentName: "energy_bill.pdf",
    avatarEmoji: "👧",
  },
];

// ─── 4. PAYMENTS DATA ──────────────────────────────────────────────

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

// ─── 5. RECEIPTS DATA ──────────────────────────────────────────────

export interface ElectronicReceiptItem {
  id: string;
  code: string;
  date: string;
  clientName: string;
  clientEmail: string;
  salon: string;
  amount: number;
  vatAmount: number;
  netAmount: number;
  method: "Cash" | "Card Terminal" | "Gif Card" | "Online Payment";
  status: "Issued" | "Draft" | "Canceled";
}

export interface ReceiptsSummaryKPIData {
  total: string;
  media: string;
  receiptsCount: string;
  uniqueCustomers: string;
}

export const RECEIPTS_SUMMARY_KPIS: ReceiptsSummaryKPIData = {
  total: "€ 947",
  media: "€ 118.38",
  receiptsCount: "9",
  uniqueCustomers: "1",
};

export const INITIAL_RECEIPTS_DATA: ElectronicReceiptItem[] = [
  {
    id: "rec-1",
    code: "#000",
    date: "5 Aug 2025, 12:30",
    clientName: "Maria Rodriguez",
    clientEmail: "maria@beautywellness.com",
    salon: "Glamour Beauty",
    amount: 2300.0,
    vatAmount: 414.75,
    netAmount: 1885.25,
    method: "Cash",
    status: "Issued",
  },
  {
    id: "rec-2",
    code: "#000",
    date: "5 Aug 2025, 12:30",
    clientName: "Maria Rodriguez",
    clientEmail: "maria@beautywellness.com",
    salon: "Style Studio",
    amount: 2300.0,
    vatAmount: 414.75,
    netAmount: 1885.25,
    method: "Card Terminal",
    status: "Issued",
  },
  {
    id: "rec-3",
    code: "#000",
    date: "5 Aug 2025, 12:30",
    clientName: "Maria Rodriguez",
    clientEmail: "maria@beautywellness.com",
    salon: "Style Studio",
    amount: 2300.0,
    vatAmount: 414.75,
    netAmount: 1885.25,
    method: "Gif Card",
    status: "Draft",
  },
  {
    id: "rec-4",
    code: "#000",
    date: "5 Aug 2025, 12:30",
    clientName: "Maria Rodriguez",
    clientEmail: "maria@beautywellness.com",
    salon: "Style Studio",
    amount: 2300.0,
    vatAmount: 414.75,
    netAmount: 1885.25,
    method: "Online Payment",
    status: "Canceled",
  },
  {
    id: "rec-5",
    code: "#000",
    date: "5 Aug 2025, 12:30",
    clientName: "Maria Rodriguez",
    clientEmail: "maria@beautywellness.com",
    salon: "Glamour Beauty",
    amount: 2300.0,
    vatAmount: 414.75,
    netAmount: 1885.25,
    method: "Online Payment",
    status: "Canceled",
  },
];

// ─── 5. NEW OVERVIEW DASHBOARD DATA (MATCHING WEB DASHBOARD) ────────

export interface DailySpendingTrendPoint {
  day: string;
  amount: number;
  label: string;
}

export const DAILY_SPENDING_TRENDS: DailySpendingTrendPoint[] = [
  { day: "Sun", amount: 1350, label: "€1.35k" },
  { day: "Mon", amount: 1600, label: "€1.60k" },
  { day: "Tue", amount: 1450, label: "€1.45k" },
  { day: "Wed", amount: 6850, label: "€6.85k" },
  { day: "Thu", amount: 1200, label: "€1.20k" },
  { day: "Fri", amount: 1750, label: "€1.75k" },
  { day: "Sat", amount: 1400, label: "€1.40k" },
];

export interface SalonExpensePoint {
  salonName: string;
  amount: number;
}

export const SALON_EXPENSES_BREAKDOWN: SalonExpensePoint[] = [
  { salonName: "Salon 1", amount: 2450 },
  { salonName: "Salon 2", amount: 1750 },
  { salonName: "Salon 3", amount: 4900 },
  { salonName: "Salon 4", amount: 4150 },
  { salonName: "Salon 5", amount: 1500 },
  { salonName: "Salon 6", amount: 4300 },
];

export interface PaymentMethodShare {
  method: string;
  percentage: number;
  color: string;
}

export const PAYMENT_METHODS_DISTRIBUTION: PaymentMethodShare[] = [
  { method: "Gift Card", percentage: 15, color: "#8B5CF6" },
  { method: "Cash", percentage: 35, color: "#22C55E" },
  { method: "Online Payment", percentage: 25, color: "#3B82F6" },
  { method: "Card Terminal", percentage: 25, color: "#F59E0B" },
];

export interface MacroCategoryExpense {
  category: string;
  percentage: number;
  color: string;
}

export const MACRO_CATEGORIES_EXPENSES: MacroCategoryExpense[] = [
  { category: "Products", percentage: 30, color: "#635BFF" },
  { category: "Consumables", percentage: 20, color: "#10B981" },
  { category: "Services", percentage: 15, color: "#F59E0B" },
  { category: "HR", percentage: 15, color: "#EC4899" },
  { category: "Fixed", percentage: 10, color: "#8B5CF6" },
  { category: "Internet", percentage: 5, color: "#06B6D4" },
  { category: "Utilities", percentage: 5, color: "#64748B" },
];

export interface CategoryBarPoint {
  category: string;
  amount: number;
}

export const CATEGORIES_EXPENSES_BAR: CategoryBarPoint[] = [
  { category: "Category 1", amount: 1100 },
  { category: "Category 2", amount: 820 },
  { category: "Category 3", amount: 1380 },
  { category: "Category 4", amount: 960 },
  { category: "Category 5", amount: 240 },
  { category: "Category 6", amount: 210 },
];

export interface SupplierExpensePoint {
  supplier: string;
  amount: number;
}

export const SUPPLIER_EXPENSES_DATA: SupplierExpensePoint[] = [
  { supplier: "Supplier 1", amount: 1100 },
  { supplier: "Supplier 2", amount: 1200 },
  { supplier: "Supplier 3", amount: 1250 },
  { supplier: "Supplier 4", amount: 850 },
  { supplier: "Supplier 5", amount: 1150 },
  { supplier: "Supplier 6", amount: 1200 },
  { supplier: "Supplier 7", amount: 1950 },
];

export interface LatestFinanceTransaction {
  id: string;
  date: string;
  salon: string;
  avatarEmoji: string;
  macroCategory: "Internet" | "HR" | "Consumables" | "Products" | "Services" | "Utilities";
  category: string;
  cost: string;
  supplier: string;
  paymentMethod: "Cash" | "Credit Card" | "Online Payment" | "Card Terminal";
}

export const LATEST_FINANCE_TRANSACTIONS: LatestFinanceTransaction[] = [
  {
    id: "tx-1",
    date: "02/01/2026 17:00",
    salon: "Glamour Beauty",
    avatarEmoji: "👩",
    macroCategory: "Internet",
    category: "Category 1",
    cost: "€ 5,839.52",
    supplier: "Supplier Name",
    paymentMethod: "Cash",
  },
  {
    id: "tx-2",
    date: "02/01/2026 17:00",
    salon: "Style Studio",
    avatarEmoji: "👩‍🦰",
    macroCategory: "HR",
    category: "Category 1",
    cost: "€ 5,839.52",
    supplier: "Supplier Name",
    paymentMethod: "Cash",
  },
  {
    id: "tx-3",
    date: "02/01/2026 17:00",
    salon: "Glamour Beauty",
    avatarEmoji: "👱‍♀️",
    macroCategory: "Consumables",
    category: "Category 1",
    cost: "€ 5,839.52",
    supplier: "Supplier Name",
    paymentMethod: "Cash",
  },
  {
    id: "tx-4",
    date: "02/01/2026 17:00",
    salon: "Style Studio",
    avatarEmoji: "👩‍💼",
    macroCategory: "Products",
    category: "Category 1",
    cost: "€ 5,839.52",
    supplier: "Supplier Name",
    paymentMethod: "Credit Card",
  },
  {
    id: "tx-5",
    date: "02/01/2026 17:00",
    salon: "Glamour Beauty",
    avatarEmoji: "👧",
    macroCategory: "Internet",
    category: "Category 1",
    cost: "€ 5,839.52",
    supplier: "Supplier Name",
    paymentMethod: "Credit Card",
  },
];

