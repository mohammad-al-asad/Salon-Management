"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  Plus,
  Search,
  Repeat,
  Pause,
  Play,
  Edit2,
  Trash2,
  Calendar,
  Clock,
  AlertCircle,
  CheckCircle2,
  X,
  CreditCard
} from "lucide-react";
import { CustomSelect } from "@/components/common/CustomSelect";
import { AddExpenseModal } from "@/components/budgeting/expenses/modals/AddExpenseModal";

interface RecurringPayment {
  id: string;
  payee: string;
  category: string;
  macroCategory: string;
  amount: string;
  amountNum: number;
  frequency: "Weekly" | "Bi-weekly" | "Monthly" | "Quarterly" | "Yearly";
  day: string;
  nextDate: string;
  expiration: string;
  status: "Active" | "Paused";
  note?: string;
}

const INITIAL_RECURRING_PAYMENTS: RecurringPayment[] = [
  {
    id: "REC-001",
    payee: "Wella Professional",
    category: "Products",
    macroCategory: "Supplies",
    amount: "€ 670",
    amountNum: 670,
    frequency: "Monthly",
    day: "6th of the month",
    nextDate: "06/02/2025",
    expiration: "Expires 31/12/2025",
    status: "Active",
    note: "Automated monthly hair dye and care supply restock."
  },
  {
    id: "REC-002",
    payee: "Salon Premises Rent",
    category: "Rent & Facilities",
    macroCategory: "Operational",
    amount: "€ 1,200",
    amountNum: 1200,
    frequency: "Monthly",
    day: "1st of the month",
    nextDate: "01/03/2025",
    expiration: "Never (Ongoing)",
    status: "Active",
    note: "Commercial lease automated bank debit."
  },
  {
    id: "REC-003",
    payee: "Enel Energia",
    category: "Utilities",
    macroCategory: "Operational",
    amount: "€ 240",
    amountNum: 240,
    frequency: "Monthly",
    day: "22nd of the month",
    nextDate: "22/02/2025",
    expiration: "Never (Ongoing)",
    status: "Active",
    note: "Electricity and water utility billing."
  },
  {
    id: "REC-004",
    payee: "TIM Fiber Business",
    category: "Internet & Telecom",
    macroCategory: "IT",
    amount: "€ 120",
    amountNum: 120,
    frequency: "Monthly",
    day: "15th of the month",
    nextDate: "15/02/2025",
    expiration: "Never (Ongoing)",
    status: "Active",
    note: "High-speed salon Wi-Fi and POS connection."
  },
  {
    id: "REC-005",
    payee: "EcoClean Service",
    category: "Cleaning & Maintenance",
    macroCategory: "Operational",
    amount: "€ 235",
    amountNum: 235,
    frequency: "Bi-weekly",
    day: "Every other Monday",
    nextDate: "17/02/2025",
    expiration: "Expires 30/06/2025",
    status: "Active",
    note: "Bi-weekly deep cleaning and sanitization."
  },
  {
    id: "REC-006",
    payee: "Harem Software Pro",
    category: "Software Subscription",
    macroCategory: "IT",
    amount: "€ 89",
    amountNum: 89,
    frequency: "Monthly",
    day: "10th of the month",
    nextDate: "10/02/2025",
    expiration: "Never (Ongoing)",
    status: "Paused",
    note: "Paused during testing period."
  }
];

export default function RecurringPaymentsPage() {
  const [payments, setPayments] = useState<RecurringPayment[]>(INITIAL_RECURRING_PAYMENTS);
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [frequencyFilter, setFrequencyFilter] = useState("All");

  // Modals
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [editPayment, setEditPayment] = useState<RecurringPayment | null>(null);
  const [deletePayment, setDeletePayment] = useState<RecurringPayment | null>(null);

  // Toggle Pause/Stop/Resume
  const handleToggleStatus = (id: string) => {
    setPayments((prev) =>
      prev.map((p) => {
        if (p.id === id) {
          const nextStatus = p.status === "Active" ? "Paused" : "Active";
          return { ...p, status: nextStatus };
        }
        return p;
      })
    );
  };

  // Edit save
  const handleSaveEdit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editPayment) return;
    setPayments((prev) =>
      prev.map((p) => (p.id === editPayment.id ? editPayment : p))
    );
    setEditPayment(null);
  };

  // Delete confirm
  const handleConfirmDelete = () => {
    if (!deletePayment) return;
    setPayments((prev) => prev.filter((p) => p.id !== deletePayment.id));
    setDeletePayment(null);
  };

  // Filter
  const filteredPayments = payments.filter((item) => {
    const matchesSearch =
      item.payee.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.category.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.amount.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.id.toLowerCase().includes(searchQuery.toLowerCase());
    if (!matchesSearch) return false;

    if (statusFilter !== "All" && item.status !== statusFilter) return false;
    if (frequencyFilter !== "All" && item.frequency !== frequencyFilter) return false;

    return true;
  });

  // KPI Calculations
  const activePayments = payments.filter((p) => p.status === "Active");
  const totalMonthlyAmount = activePayments.reduce((acc, p) => {
    if (p.frequency === "Monthly") return acc + p.amountNum;
    if (p.frequency === "Bi-weekly") return acc + p.amountNum * 2;
    if (p.frequency === "Weekly") return acc + p.amountNum * 4;
    if (p.frequency === "Quarterly") return acc + Math.round(p.amountNum / 3);
    if (p.frequency === "Yearly") return acc + Math.round(p.amountNum / 12);
    return acc + p.amountNum;
  }, 0);

  return (
    <div className="w-full space-y-6 pb-14 font-manrope">
      {/* Top Breadcrumb Header */}
      <div className="flex items-center gap-2 text-[12px] font-semibold text-[#64748B]">
        <Link
          href="/dashboard/budgeting/overview"
          className="hover:text-[#635BFF] flex items-center gap-1.5 transition-colors"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>Budgeting Overview</span>
        </Link>
        <span>/</span>
        <span className="text-[#1E293B]">Recurring Payments</span>
      </div>

      {/* Main Header Card */}
      <div className="bg-white rounded-lg p-6 sm:p-8 shadow-sm border border-[#E2E8F0]">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2.5 mb-1">
              <div className="w-8 h-8 rounded-lg bg-[#EEF2FF] text-[#635BFF] flex items-center justify-center">
                <Repeat className="w-4 h-4" />
              </div>
              <h1 className="text-xl font-bold text-[#1E293B]">Recurring Payments</h1>
            </div>
            <p className="text-[12px] text-[#64748B]">
              Manage automated recurring expenses, subscription schedules, and set expiration controls.
            </p>
          </div>

          <button
            onClick={() => setIsAddModalOpen(true)}
            className="bg-[#635BFF] hover:bg-[#524be0] text-white px-5 py-2.5 rounded-lg font-bold text-[13px] flex items-center justify-center gap-2 transition-colors whitespace-nowrap shadow-sm shadow-[#635BFF]/20"
          >
            <Plus className="w-4 h-4" />
            Add Recurring Payment
          </button>
        </div>
      </div>

      {/* KPI Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        <div className="bg-white border border-[#E2E8F0] rounded-lg p-5 shadow-sm">
          <div className="flex items-center justify-between mb-3">
            <span className="text-[12px] font-bold text-[#64748B]">Total Monthly Recurring</span>
            <div className="w-8 h-8 rounded-lg bg-[#EEF2FF] text-[#635BFF] flex items-center justify-center">
              <CreditCard className="w-4 h-4" />
            </div>
          </div>
          <div className="text-[24px] font-bold text-[#1E293B]">
            € {totalMonthlyAmount.toLocaleString("en-US")}
          </div>
          <p className="text-[11px] text-[#10B981] font-semibold mt-1">
            Calculated across {activePayments.length} active recurring plans
          </p>
        </div>

        <div className="bg-white border border-[#E2E8F0] rounded-lg p-5 shadow-sm">
          <div className="flex items-center justify-between mb-3">
            <span className="text-[12px] font-bold text-[#64748B]">Active Schedules</span>
            <div className="w-8 h-8 rounded-lg bg-[#DCFCE7] text-[#16A34A] flex items-center justify-center">
              <CheckCircle2 className="w-4 h-4" />
            </div>
          </div>
          <div className="text-[24px] font-bold text-[#1E293B]">
            {activePayments.length} <span className="text-[14px] text-[#64748B] font-normal">/ {payments.length} total</span>
          </div>
          <p className="text-[11px] text-[#64748B] font-medium mt-1">
            {payments.length - activePayments.length} paused or stopped
          </p>
        </div>

        <div className="bg-white border border-[#E2E8F0] rounded-lg p-5 shadow-sm">
          <div className="flex items-center justify-between mb-3">
            <span className="text-[12px] font-bold text-[#64748B]">Next Due Payment</span>
            <div className="w-8 h-8 rounded-lg bg-[#FEF3C7] text-[#D97706] flex items-center justify-center">
              <Calendar className="w-4 h-4" />
            </div>
          </div>
          <div className="text-[24px] font-bold text-[#1E293B]">
            € 670
          </div>
          <p className="text-[11px] text-[#64748B] font-medium mt-1">
            Wella Professional • Due 06/02/2025
          </p>
        </div>
      </div>

      {/* Main Table Card */}
      <div className="bg-white rounded-lg shadow-sm border border-[#E2E8F0] overflow-hidden">
        {/* Search & Filters Bar */}
        <div className="p-5 sm:p-6 border-b border-[#E2E8F0] flex flex-col md:flex-row justify-between items-stretch md:items-center gap-4">
          <div className="relative w-full md:w-[320px]">
            <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-[#94A3B8]" />
            <input
              type="text"
              placeholder="Search recurring payment..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2 bg-[#F8FAFC] border border-[#E2E8F0] rounded-lg text-[13px] font-semibold text-[#1E293B] outline-none placeholder:text-[#94A3B8] focus:border-[#635BFF] focus:bg-white transition-colors"
            />
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <div className="min-w-[130px]">
              <CustomSelect
                value={statusFilter}
                options={["All", "Active", "Paused"]}
                onChange={setStatusFilter}
                className="w-full"
                buttonClassName="w-full justify-between"
                align="left"
              />
            </div>

            <div className="min-w-[140px]">
              <CustomSelect
                value={frequencyFilter}
                options={["All", "Monthly", "Bi-weekly", "Weekly", "Quarterly", "Yearly"]}
                onChange={setFrequencyFilter}
                className="w-full"
                buttonClassName="w-full justify-between"
                align="left"
              />
            </div>
          </div>
        </div>

        {/* Table */}
        <div className="overflow-x-auto min-h-[350px]">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-[#F8F9FE] border-b border-[#E2E8F0]">
                <th className="py-4 px-6 text-[12px] font-bold text-[#1E293B] border-r border-[#E2E8F0]">Payee / Supplier</th>
                <th className="py-4 px-6 text-[12px] font-bold text-[#1E293B] border-r border-[#E2E8F0]">Amount</th>
                <th className="py-4 px-6 text-[12px] font-bold text-[#1E293B] border-r border-[#E2E8F0]">Frequency</th>
                <th className="py-4 px-6 text-[12px] font-bold text-[#1E293B] border-r border-[#E2E8F0]">Next Payment</th>
                <th className="py-4 px-6 text-[12px] font-bold text-[#1E293B] border-r border-[#E2E8F0]">Expiration</th>
                <th className="py-4 px-6 text-[12px] font-bold text-[#1E293B] border-r border-[#E2E8F0]">Status</th>
                <th className="py-4 px-6 text-[12px] font-bold text-[#1E293B] text-center">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E2E8F0]">
              {filteredPayments.length === 0 ? (
                <tr>
                  <td colSpan={7} className="py-12 text-center text-[13px] text-[#94A3B8]">
                    No recurring payments found matching your filters.
                  </td>
                </tr>
              ) : (
                filteredPayments.map((item) => {
                  const isActive = item.status === "Active";
                  return (
                    <tr key={item.id} className="hover:bg-slate-50/60 transition-colors">
                      {/* Payee */}
                      <td className="py-4 px-6 border-r border-[#E2E8F0]">
                        <div className="flex items-center gap-3">
                          <div className={`w-9 h-9 rounded-lg flex items-center justify-center shrink-0 ${
                            isActive ? "bg-[#EEF2FF] text-[#635BFF]" : "bg-[#F1F5F9] text-[#94A3B8]"
                          }`}>
                            <Repeat className="w-4 h-4" />
                          </div>
                          <div>
                            <h4 className="text-[13px] font-bold text-[#1E293B]">{item.payee}</h4>
                            <div className="flex items-center gap-2 mt-0.5">
                              <span className="text-[11px] font-medium text-[#64748B]">{item.category}</span>
                              <span className="text-[#CBD5E1]">•</span>
                              <span className="text-[10px] font-medium text-[#94A3B8]">{item.id}</span>
                            </div>
                          </div>
                        </div>
                      </td>

                      {/* Amount */}
                      <td className="py-4 px-6 border-r border-[#E2E8F0]">
                        <span className="text-[14px] font-bold text-[#1E293B]">{item.amount}</span>
                      </td>

                      {/* Frequency */}
                      <td className="py-4 px-6 border-r border-[#E2E8F0]">
                        <div>
                          <span className="text-[12px] font-bold text-[#334155]">{item.frequency}</span>
                          <div className="text-[11px] text-[#94A3B8]">{item.day}</div>
                        </div>
                      </td>

                      {/* Next Payment */}
                      <td className="py-4 px-6 border-r border-[#E2E8F0]">
                        <div className="flex items-center gap-1.5 text-[12px] font-semibold text-[#475569]">
                          <Clock className="w-3.5 h-3.5 text-[#94A3B8]" />
                          <span>{item.nextDate}</span>
                        </div>
                      </td>

                      {/* Expiration */}
                      <td className="py-4 px-6 border-r border-[#E2E8F0]">
                        <span className={`text-[12px] font-medium ${
                          item.expiration.includes("Expires") ? "text-[#D97706]" : "text-[#64748B]"
                        }`}>
                          {item.expiration}
                        </span>
                      </td>

                      {/* Status Badge */}
                      <td className="py-4 px-6 border-r border-[#E2E8F0]">
                        <span
                          className={`px-3 py-1 rounded-full text-[11px] font-bold inline-flex items-center gap-1.5 ${
                            isActive
                              ? "bg-[#DCFCE7] text-[#16A34A]"
                              : "bg-[#F1F5F9] text-[#64748B]"
                          }`}
                        >
                          <span className={`w-1.5 h-1.5 rounded-full ${isActive ? "bg-[#16A34A]" : "bg-[#64748B]"}`}></span>
                          {item.status}
                        </span>
                      </td>

                      {/* Actions */}
                      <td className="py-4 px-6 text-center">
                        <div className="flex items-center justify-center gap-2">
                          {/* Stop / Resume Button */}
                          <button
                            onClick={() => handleToggleStatus(item.id)}
                            className={`px-2.5 py-1.5 rounded-lg text-[11px] font-bold flex items-center gap-1 transition-colors ${
                              isActive
                                ? "bg-[#FFF1F2] text-[#F43F5E] hover:bg-[#FFE4E6]"
                                : "bg-[#DCFCE7] text-[#16A34A] hover:bg-[#BBF7D0]"
                            }`}
                            title={isActive ? "Stop / Pause this recurring payment" : "Resume recurring payment"}
                          >
                            {isActive ? (
                              <>
                                <Pause className="w-3 h-3" />
                                <span>Stop</span>
                              </>
                            ) : (
                              <>
                                <Play className="w-3 h-3" />
                                <span>Resume</span>
                              </>
                            )}
                          </button>

                          {/* Edit Button */}
                          <button
                            onClick={() => setEditPayment({ ...item })}
                            className="p-1.5 text-[#64748B] hover:text-[#635BFF] hover:bg-[#EEF2FF] rounded-lg transition-colors"
                            title="Edit Recurring Details"
                          >
                            <Edit2 className="w-4 h-4" />
                          </button>

                          {/* Delete Button */}
                          <button
                            onClick={() => setDeletePayment(item)}
                            className="p-1.5 text-[#64748B] hover:text-[#EF4444] hover:bg-[#FEE2E2] rounded-lg transition-colors"
                            title="Delete Recurring Payment"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>

        {/* Footer info */}
        <div className="p-4 border-t border-[#E2E8F0] flex items-center justify-between text-[12px] text-[#94A3B8]">
          <span>Showing {filteredPayments.length} of {payments.length} recurring schedules</span>
          <span className="font-medium text-[#64748B]">All dates formatted in DD/MM/YYYY</span>
        </div>
      </div>

      {/* Add Expense Modal (with recurring toggled) */}
      <AddExpenseModal
        isOpen={isAddModalOpen}
        onClose={() => setIsAddModalOpen(false)}
        onSave={(data) => {
          if (data && data.isRecurring) {
            const newPayment: RecurringPayment = {
              id: `REC-00${payments.length + 1}`,
              payee: "New Recurring Expense",
              category: "Supplies",
              macroCategory: "Operational",
              amount: "€ 350",
              amountNum: 350,
              frequency: data.recurringFrequency || "Monthly",
              day: data.recurringDay || "1st of the month",
              nextDate: "01/03/2025",
              expiration: data.recurringExpiration || "Never (Ongoing)",
              status: "Active",
              note: "Created via Recurring Expense modal"
            };
            setPayments([newPayment, ...payments]);
          }
          setIsAddModalOpen(false);
        }}
        initialData={{ isRecurring: true }}
      />

      {/* Edit Recurring Payment Modal */}
      {editPayment && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-sm animate-in fade-in duration-200">
          <div className="bg-white rounded-lg shadow-2xl w-full max-w-md p-6 border border-[#E2E8F0]">
            <div className="flex items-center justify-between pb-4 mb-4 border-b border-[#E2E8F0]">
              <h3 className="text-[16px] font-bold text-[#1E293B]">Edit Recurring Payment</h3>
              <button
                onClick={() => setEditPayment(null)}
                className="text-[#94A3B8] hover:text-[#EF4444] p-1 rounded-lg transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSaveEdit} className="space-y-4">
              <div>
                <label className="block text-[11px] font-bold text-[#475569] mb-1">Payee / Supplier *</label>
                <input
                  type="text"
                  value={editPayment.payee}
                  onChange={(e) => setEditPayment({ ...editPayment, payee: e.target.value })}
                  className="w-full px-3 py-2 border border-[#E2E8F0] rounded-lg text-[13px] font-semibold text-[#1E293B] outline-none focus:border-[#635BFF]"
                  required
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-[11px] font-bold text-[#475569] mb-1">Amount *</label>
                  <input
                    type="text"
                    value={editPayment.amount}
                    onChange={(e) => setEditPayment({ ...editPayment, amount: e.target.value })}
                    className="w-full px-3 py-2 border border-[#E2E8F0] rounded-lg text-[13px] font-semibold text-[#1E293B] outline-none focus:border-[#635BFF]"
                    required
                  />
                </div>

                <div>
                  <label className="block text-[11px] font-bold text-[#475569] mb-1">Frequency *</label>
                  <select
                    value={editPayment.frequency}
                    onChange={(e) => setEditPayment({ ...editPayment, frequency: e.target.value as any })}
                    className="w-full px-3 py-2 border border-[#E2E8F0] rounded-lg text-[13px] font-bold text-[#1E293B] outline-none focus:border-[#635BFF] bg-white"
                  >
                    <option value="Weekly">Weekly</option>
                    <option value="Bi-weekly">Bi-weekly</option>
                    <option value="Monthly">Monthly</option>
                    <option value="Quarterly">Quarterly</option>
                    <option value="Yearly">Yearly</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-[11px] font-bold text-[#475569] mb-1">When it pays itself (Day) *</label>
                <input
                  type="text"
                  value={editPayment.day}
                  onChange={(e) => setEditPayment({ ...editPayment, day: e.target.value })}
                  className="w-full px-3 py-2 border border-[#E2E8F0] rounded-lg text-[13px] font-semibold text-[#1E293B] outline-none focus:border-[#635BFF]"
                  placeholder="e.g. 6th of the month"
                  required
                />
              </div>

              <div>
                <label className="block text-[11px] font-bold text-[#475569] mb-1">Expiration / Until *</label>
                <select
                  value={editPayment.expiration}
                  onChange={(e) => setEditPayment({ ...editPayment, expiration: e.target.value })}
                  className="w-full px-3 py-2 border border-[#E2E8F0] rounded-lg text-[13px] font-bold text-[#1E293B] outline-none focus:border-[#635BFF] bg-white"
                >
                  <option value="Never (Ongoing)">Never (Ongoing)</option>
                  <option value="Expires 30/06/2025">Expires 30/06/2025</option>
                  <option value="Expires 31/12/2025">Expires 31/12/2025</option>
                  <option value="Expires in 1 year">Expires in 1 year</option>
                </select>
              </div>

              <div>
                <label className="block text-[11px] font-bold text-[#475569] mb-1">Status *</label>
                <div className="flex items-center gap-3">
                  <button
                    type="button"
                    onClick={() => setEditPayment({ ...editPayment, status: "Active" })}
                    className={`flex-1 py-2 rounded-lg text-[12px] font-bold border transition-colors ${
                      editPayment.status === "Active"
                        ? "bg-[#DCFCE7] text-[#16A34A] border-[#16A34A]"
                        : "bg-white text-[#64748B] border-[#E2E8F0]"
                    }`}
                  >
                    Active
                  </button>
                  <button
                    type="button"
                    onClick={() => setEditPayment({ ...editPayment, status: "Paused" })}
                    className={`flex-1 py-2 rounded-lg text-[12px] font-bold border transition-colors ${
                      editPayment.status === "Paused"
                        ? "bg-[#F1F5F9] text-[#475569] border-[#94A3B8]"
                        : "bg-white text-[#64748B] border-[#E2E8F0]"
                    }`}
                  >
                    Paused / Stopped
                  </button>
                </div>
              </div>

              <div className="flex justify-end gap-3 pt-3 border-t border-[#E2E8F0]">
                <button
                  type="button"
                  onClick={() => setEditPayment(null)}
                  className="px-4 py-2 border border-[#E2E8F0] text-[#64748B] hover:bg-[#F8FAFC] text-[12px] font-bold rounded-lg transition-colors"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 bg-[#635BFF] text-white hover:bg-[#524be0] text-[12px] font-bold rounded-lg transition-colors shadow-sm shadow-[#635BFF]/20"
                >
                  Save Changes
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Delete Confirmation Modal */}
      {deletePayment && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-sm animate-in fade-in duration-200">
          <div className="bg-white rounded-lg shadow-2xl w-full max-w-sm p-6 border border-[#E2E8F0]">
            <div className="flex items-center gap-3 text-[#EF4444] mb-3">
              <div className="w-10 h-10 rounded-full bg-[#FEE2E2] flex items-center justify-center">
                <Trash2 className="w-5 h-5" />
              </div>
              <h3 className="text-[15px] font-bold text-[#1E293B]">Delete Recurring Payment</h3>
            </div>
            <p className="text-[13px] text-[#64748B] mb-5">
              Are you sure you want to stop and delete recurring schedule for{" "}
              <strong className="text-[#1E293B]">{deletePayment.payee}</strong> ({deletePayment.amount})?
            </p>
            <div className="flex justify-end gap-3">
              <button
                onClick={() => setDeletePayment(null)}
                className="px-4 py-2 border border-[#E2E8F0] text-[#64748B] hover:bg-[#F8FAFC] text-[12px] font-bold rounded-lg transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={handleConfirmDelete}
                className="px-5 py-2 bg-[#EF4444] text-white hover:bg-[#DC2626] text-[12px] font-bold rounded-lg transition-colors shadow-sm shadow-[#EF4444]/20"
              >
                Delete
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
