"use client";

import { useEffect, useState } from "react";
import { X, Check, Loader2, Printer, Plus, User } from "lucide-react";
import { ServiceRow } from "@/@types/salon-owner/service.type";
import PageHeader from "@/components/common-component/PageHeader";
import AppointmentServiceList from "@/components/saloonOwner/appointment/AppointmentServiceList";
import Image from "next/image";
import { useRouter } from "next/navigation";
import SearchClientModal from "@/components/checkout/SearchClientModal";
import SearchServiceModal from "@/components/checkout/SearchServiceModal";

export interface CheckoutContentProps {
  onBack?: () => void;
  onSave?: () => void;
  breadcrumb?: { label: string; active: boolean }[];
  showClientCard?: boolean;
  initialClient?: {
    id?: number | string;
    name: string;
    avatar: string;
    phone?: string;
    email?: string;
  } | null;
  initialServices?: ServiceRow[];
  allowAddService?: boolean;
  allowDeleteService?: boolean;
}

export type CheckoutPageProps = CheckoutContentProps;

type PaymentMethodId = "cash" | "card" | "online" | "gift";

type ActiveModal =
  | null
  | "cash"
  | "card"
  | "online"
  | "gift"
  | "divide"
  | "online-combo";

interface IconProps {
  white?: boolean;
}

interface ModalProps {
  open: boolean;
  onClose: () => void;
  children: React.ReactNode;
  width?: string;
  title?: string;
}

interface PrintReceiptModalProps {
  open: boolean;
  onClose: () => void;
  twoOptions?: boolean;
  onComplete?: () => void;
}

interface DividePaymentModalProps {
  open: boolean;
  onClose: () => void;
  methodA: PaymentMethodId;
  methodB: PaymentMethodId;
}

interface GiftCardItem {
  id: string;
  name: string;
  code: string;
  bg: string;
  type: "colored" | "vip";
}

interface GiftCardVisualProps {
  card: GiftCardItem;
  selected: boolean;
}

const INITIAL_SERVICES: ServiceRow[] = [
  {
    name: "Haircut",
    date: "2025-08-02",
    price: 170,
    startTime: "11:00",
    duration: "15 min",
    employee: "Maria Rodriguez",
  },
];

const PAYMENT_METHODS: {
  id: PaymentMethodId;
  label: string;
  Icon: React.FC<IconProps>;
}[] = [
    { id: "cash", label: "Cash", Icon: CashIcon },
    { id: "card", label: "Card Terminal", Icon: CardIcon },
    { id: "online", label: "Online Payment", Icon: OnlineIcon },
    { id: "gift", label: "Gift Card", Icon: GiftIcon },
  ];

const MOCK_GIFT_CARDS: GiftCardItem[] = [
  {
    id: "gc1",
    name: "Name",
    code: "#code",
    bg: "linear-gradient(135deg,#6C5CE7 0%,#a29bfe 100%)",
    type: "colored",
  },
  {
    id: "gc2",
    name: "Name",
    code: "#code",
    bg: "linear-gradient(135deg,#d4a96a 0%,#f0ddb0 50%,#c8a04a 100%)",
    type: "vip",
  },
];

const METHOD_LABELS: Record<PaymentMethodId, string> = {
  cash: "Cash",
  card: "Card Terminal",
  gift: "Gift Card",
  online: "Online Payment",
};

function CashIcon({ white = false }: IconProps) {
  const c = white ? "#fff" : "#635BFF";
  return (
    <svg width="28" height="28" viewBox="0 0 32 32" fill="none">
      <rect
        x="2"
        y="8"
        width="28"
        height="18"
        rx="3"
        stroke={c}
        strokeWidth="2"
      />
      <circle cx="16" cy="17" r="4" stroke={c} strokeWidth="2" />
      <path
        d="M6 12h2M24 12h2M6 22h2M24 22h2"
        stroke={c}
        strokeWidth="2"
        strokeLinecap="round"
      />
    </svg>
  );
}

function CardIcon({ white = false }: IconProps) {
  const c = white ? "#fff" : "#635BFF";
  return (
    <svg width="28" height="28" viewBox="0 0 32 32" fill="none">
      <rect
        x="2"
        y="7"
        width="28"
        height="18"
        rx="3"
        stroke={c}
        strokeWidth="2"
      />
      <path d="M2 13h28" stroke={c} strokeWidth="2" />
      <rect x="6" y="18" width="6" height="3" rx="1" fill={c} />
    </svg>
  );
}

function OnlineIcon({ white = false }: IconProps) {
  const c = white ? "#fff" : "#635BFF";
  return (
    <svg width="28" height="28" viewBox="0 0 32 32" fill="none">
      <circle cx="16" cy="16" r="13" stroke={c} strokeWidth="2" />
      <path
        d="M16 3c-4 5-4 21 0 26M16 3c4 5 4 21 0 26M3 16h26"
        stroke={c}
        strokeWidth="2"
        strokeLinecap="round"
      />
    </svg>
  );
}

function GiftIcon({ white = false }: IconProps) {
  const c = white ? "#fff" : "#635BFF";
  return (
    <svg width="28" height="28" viewBox="0 0 32 32" fill="none">
      <rect
        x="4"
        y="14"
        width="24"
        height="14"
        rx="2"
        stroke={c}
        strokeWidth="2"
      />
      <path d="M2 10h28v4H2z" stroke={c} strokeWidth="2" />
      <path
        d="M16 10V28M16 10c0-3-2-6-4-6s-3 2-3 3 1 3 7 3zM16 10c0-3 2-6 4-6s3 2 3 3-1 3-7 3z"
        stroke={c}
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function MethodIcon({ id, white }: { id: PaymentMethodId; white?: boolean }) {
  switch (id) {
    case "cash":
      return <CashIcon white={white} />;
    case "card":
      return <CardIcon white={white} />;
    case "online":
      return <OnlineIcon white={white} />;
    case "gift":
      return <GiftIcon white={white} />;
  }
}

function ReceiptIllustration() {
  return (
    <svg width="80" height="96" viewBox="0 0 80 96" fill="none">
      <rect
        x="8"
        y="4"
        width="64"
        height="76"
        rx="5"
        fill="#F4F6FA"
        stroke="#E0E6EB"
        strokeWidth="2"
      />
      <path
        d="M8 80l9-9 9 9 9-9 9 9 9-9 9 9"
        stroke="#E0E6EB"
        strokeWidth="2"
        strokeLinejoin="round"
      />
      <rect
        x="18"
        y="18"
        width="36"
        height="5"
        rx="2.5"
        fill="#635BFF"
        opacity=".25"
      />
      <rect x="18" y="30" width="28" height="4" rx="2" fill="#C7C4FF" />
      <rect x="18" y="40" width="32" height="4" rx="2" fill="#C7C4FF" />
      <rect x="18" y="50" width="22" height="4" rx="2" fill="#C7C4FF" />
      <rect
        x="18"
        y="62"
        width="36"
        height="5"
        rx="2.5"
        fill="#635BFF"
        opacity=".45"
      />
    </svg>
  );
}

function TerminalIllustration() {
  return (
    <svg width="80" height="96" viewBox="0 0 80 96" fill="none">
      <rect
        x="12"
        y="6"
        width="56"
        height="72"
        rx="7"
        fill="#F4F6FA"
        stroke="#E0E6EB"
        strokeWidth="2"
      />
      <rect x="20" y="14" width="40" height="22" rx="4" fill="#DDDBFF" />
      <rect
        x="20"
        y="44"
        width="10"
        height="10"
        rx="2.5"
        fill="#635BFF"
        opacity=".35"
      />
      <rect
        x="35"
        y="44"
        width="10"
        height="10"
        rx="2.5"
        fill="#635BFF"
        opacity=".35"
      />
      <rect
        x="50"
        y="44"
        width="10"
        height="10"
        rx="2.5"
        fill="#635BFF"
        opacity=".35"
      />
      <rect
        x="20"
        y="58"
        width="10"
        height="10"
        rx="2.5"
        fill="#635BFF"
        opacity=".35"
      />
      <rect
        x="35"
        y="58"
        width="10"
        height="10"
        rx="2.5"
        fill="#635BFF"
        opacity=".35"
      />
      <rect
        x="50"
        y="58"
        width="10"
        height="10"
        rx="2.5"
        fill="#635BFF"
        opacity=".6"
      />
      <rect x="16" y="82" width="48" height="7" rx="3.5" fill="#E0E6EB" />
    </svg>
  );
}

function Modal({
  open,
  onClose,
  children,
  width = "420px",
  title,
}: ModalProps) {
  if (!open) return null;
  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center"
      style={{ background: "rgba(41,52,61,0.4)", backdropFilter: "blur(2px)" }}
    >
      <div
        className="bg-white rounded-2xl shadow-2xl relative"
        style={{ width, maxWidth: "96vw", fontFamily: "'Manrope', sans-serif" }}
      >
        {title ? (
          <div className="flex items-center justify-between px-6 pt-5 pb-0">
            <p className="text-base font-bold text-[#29343D]">{title}</p>
            <button
              onClick={onClose}
              className="w-7 h-7 flex items-center justify-center rounded-full hover:bg-[#F4F6FA] transition-colors"
            >
              <X size={16} color="#98A4AE" />
            </button>
          </div>
        ) : (
          <button
            onClick={onClose}
            className="absolute top-4 right-4 w-7 h-7 flex items-center justify-center rounded-full hover:bg-[#F4F6FA] transition-colors z-10"
          >
            <X size={16} color="#98A4AE" />
          </button>
        )}
        {children}
      </div>
    </div>
  );
}

function PrintReceiptModal({
  open,
  onClose,
  twoOptions = false,
  onComplete,
}: PrintReceiptModalProps) {
  const [printing, setPrinting] = useState<boolean>(false);
  const [done, setDone] = useState<boolean>(false);

  function handleAction(isPrint: boolean): void {
    if (isPrint) {
      setPrinting(true);
      setTimeout(() => {
        setPrinting(false);
        setDone(true);
        setTimeout(() => {
          setDone(false);
          onClose();
          onComplete?.();
        }, 1600);
      }, 1500);
    } else {
      setDone(true);
      setTimeout(() => {
        setDone(false);
        onClose();
        onComplete?.();
      }, 1600);
    }
  }

  return (
    <Modal open={open} onClose={onClose}>
      <div className="p-8 flex flex-col items-center text-center">
        {printing ? (
          <>
            <div className="w-16 h-16 rounded-full bg-[#E0E7FF] flex items-center justify-center mb-4">
              <Loader2 size={32} className="animate-spin text-[#635BFF]" />
            </div>
            <p className="text-base font-bold text-[#29343D]">Printing...</p>
          </>
        ) : done ? (
          <>
            <div className="w-16 h-16 rounded-full bg-[#DDDBFF] flex items-center justify-center mb-4">
              <Check size={28} color="#635BFF" strokeWidth={2.5} />
            </div>
            <p className="text-sm font-bold text-[#29343D]">Done!</p>
          </>
        ) : (
          <>
            <div className="mb-5">
              <ReceiptIllustration />
            </div>
            <p className="text-base font-bold text-[#29343D] mb-1">
              Print Receipt
            </p>

            {twoOptions ? (
              <>
                <p className="text-xs text-[#98A4AE] mb-6">
                  Online payment is part of this transaction. Choose what to
                  print now.
                </p>
                <div className="flex flex-col sm:flex-row gap-3 w-full">
                  <button
                    onClick={() => handleAction(true)}
                    className="flex-1 py-2.5 border border-[#E0E6EB] rounded-[8px] text-xs font-semibold text-[#29343D] hover:bg-[#F4F6FA] transition-colors cursor-pointer"
                  >
                    Entirely (Including what will be paid later)
                  </button>
                  <button
                    onClick={() => handleAction(true)}
                    className="flex-1 py-2.5 bg-[#635BFF] hover:bg-[#4f49e0] text-white text-xs font-semibold rounded-[8px] transition-colors cursor-pointer"
                  >
                    Print online payment part once received
                  </button>
                </div>
              </>
            ) : (
              <>
                <p className="text-xs text-[#98A4AE] mb-6">
                  Would you like to print a receipt?
                </p>
                <div className="flex gap-3 w-full">
                  <button
                    onClick={() => handleAction(false)}
                    className="flex-1 py-2.5 border border-[#E0E6EB] rounded-[8px] text-sm font-semibold text-[#29343D] hover:bg-[#F4F6FA] transition-colors cursor-pointer"
                  >
                    No Print
                  </button>
                  <button
                    onClick={() => handleAction(true)}
                    className="flex-1 py-2.5 bg-[#635BFF] hover:bg-[#4f49e0] text-white text-sm font-semibold rounded-[8px] transition-colors cursor-pointer"
                  >
                    Print Now
                  </button>
                </div>
              </>
            )}
          </>
        )}
      </div>
    </Modal>
  );
}

type CardState = "waiting" | "processing" | "success";

function CardTerminalModal({
  open,
  onClose,
  total,
  onComplete,
}: {
  open: boolean;
  onClose: () => void;
  total: number;
  onComplete?: () => void;
}) {
  const [state, setState] = useState<CardState>("waiting");

  function simulate(): void {
    setState("processing");
    setTimeout(() => setState("success"), 2200);
  }

  function handleClose(): void {
    setState("waiting");
    onClose();
  }

  function handleDone(): void {
    handleClose();
    onComplete?.();
  }

  return (
    <Modal open={open} onClose={handleClose}>
      <div className="p-8 flex flex-col items-center text-center min-h-[260px] justify-center">
        {state === "waiting" && (
          <>
            <div className="mb-5">
              <TerminalIllustration />
            </div>
            <p className="text-base font-bold text-[#29343D] mb-1">
              Waiting for payment processing...
            </p>
            <p className="text-xs text-[#98A4AE] mb-6">
              Please tap, insert, or swipe card on the terminal.
            </p>
            <button
              onClick={simulate}
              className="w-full py-2.5 bg-[#635BFF] hover:bg-[#4f49e0] text-white text-sm font-semibold rounded-[8px] transition-colors cursor-pointer"
            >
              Simulate Card Tap
            </button>
          </>
        )}
        {state === "processing" && (
          <>
            <div className="w-16 h-16 rounded-full bg-[#DDDBFF] flex items-center justify-center mb-5">
              <Loader2 size={28} color="#635BFF" className="animate-spin" />
            </div>
            <p className="text-base font-bold text-[#29343D] mb-1">
              Processing Payment...
            </p>
            <p className="text-xs text-[#98A4AE]">
              Please do not remove your card.
            </p>
          </>
        )}
        {state === "success" && (
          <>
            <div className="w-16 h-16 rounded-full bg-[#DDDBFF] flex items-center justify-center mb-5">
              <Check size={28} color="#635BFF" strokeWidth={2.5} />
            </div>
            <p className="text-base font-bold text-[#29343D] mb-1">
              Payment Successful!
            </p>
            <p className="text-xs text-[#98A4AE] mb-6">
              € {total.toFixed ? total.toFixed(2) : total} charged successfully.
            </p>
            <button
              onClick={handleDone}
              className="w-full py-2.5 bg-[#635BFF] hover:bg-[#4f49e0] text-white text-sm font-semibold rounded-[8px] transition-colors cursor-pointer"
            >
              Done
            </button>
          </>
        )}
      </div>
    </Modal>
  );
}

interface OnlineFormState {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
}

function OnlinePaymentModal({
  open,
  onClose,
  client,
  onComplete,
}: {
  open: boolean;
  onClose: () => void;
  client?: { name: string; avatar?: string; phone?: string; email?: string } | null;
  onComplete?: () => void;
}) {
  const [step, setStep] = useState<"form" | "print">("form");
  const [sendLink, setSendLink] = useState<boolean>(true);
  const clientName = client?.name || "Maria Fernandez";
  const clientAvatar = client?.avatar || "/avatar/icon1.png";
  const nameParts = clientName.split(" ");
  const [form, setForm] = useState<OnlineFormState>({
    firstName: nameParts[0] || "Maria",
    lastName: nameParts.slice(1).join(" ") || "Fernandez",
    email: client?.email || "maria@example.com",
    phone: client?.phone || "+34 634 123 4567",
  });

  useEffect(() => {
    if (client) {
      const parts = (client.name || "").split(" ");
      setForm({
        firstName: parts[0] || "",
        lastName: parts.slice(1).join(" ") || "",
        email: client.email || "client@example.com",
        phone: client.phone || "+34 634 123 4567",
      });
    }
  }, [client]);

  function handleClose(): void {
    onClose();
    setTimeout(() => setStep("form"), 300);
  }

  function handlePrintAction(): void {
    handleClose();
    onComplete?.();
  }

  function updateField(key: keyof OnlineFormState, value: string): void {
    setForm((prev) => ({ ...prev, [key]: value }));
  }

  const fields: { label: string; key: keyof OnlineFormState }[] = [
    { label: "First Name*", key: "firstName" },
    { label: "Last Name*", key: "lastName" },
    { label: "E-mail*", key: "email" },
    { label: "Phone*", key: "phone" },
  ];

  return (
    <Modal
      open={open}
      onClose={handleClose}
      title={step === "form" ? "Online Payment" : undefined}
      width="460px"
    >
      {step === "form" ? (
        <div className="px-6 pb-6 pt-4">
          {/* Client row */}
          <div className="flex items-center gap-3 mb-5 p-3 bg-[#F4F6FA] rounded-xl">
            <div className="w-10 h-10 rounded-full overflow-hidden bg-[#E2E8F0] shrink-0">
              <img
                src={clientAvatar}
                alt={clientName}
                className="w-full h-full object-cover"
              />
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-semibold text-[#29343D]">
                {clientName}
              </p>
              <p className="text-xs text-[#98A4AE]">Client</p>
            </div>
            <div className="flex items-center gap-2 flex-shrink-0">
              <span className="text-xs text-[#526B7A]">Send payment link</span>
              <div
                onClick={() => setSendLink((v) => !v)}
                className={`w-9 h-5 rounded-full relative cursor-pointer transition-colors ${sendLink ? "bg-[#635BFF]" : "bg-[#E0E6EB]"
                  }`}
              >
                <div
                  className={`absolute top-0.5 w-4 h-4 bg-white rounded-full shadow transition-transform ${sendLink ? "translate-x-4" : "translate-x-0.5"
                    }`}
                />
              </div>
            </div>
          </div>

          {/* Fields */}
          <div className="grid grid-cols-2 gap-3 mb-4">
            {fields.map(({ label, key }) => (
              <div key={key}>
                <label className="text-xs font-semibold text-[#526B7A] block mb-1">
                  {label}
                </label>
                <input
                  value={form[key]}
                  onChange={(e) => updateField(key, e.target.value)}
                  className="w-full px-3 py-2 text-sm border border-[#E0E6EB] rounded-[8px] text-[#29343D] outline-none focus:border-[#635BFF] transition-colors bg-white"
                />
              </div>
            ))}
          </div>

          <button
            onClick={() => setStep("print")}
            className="w-full py-2.5 bg-[#635BFF] hover:bg-[#4f49e0] text-white text-sm font-semibold rounded-[8px] transition-colors cursor-pointer"
          >
            Send payment Email
          </button>
        </div>
      ) : (
        <div className="p-8 flex flex-col items-center text-center">
          <div className="mb-5">
            <ReceiptIllustration />
          </div>
          <p className="text-base font-bold text-[#29343D] mb-1">
            Print Receipt
          </p>
          <p className="text-xs text-[#98A4AE] mb-6">
            Payment link sent. Choose what to print.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 w-full">
            <button
              onClick={handlePrintAction}
              className="flex-1 py-2.5 border border-[#E0E6EB] rounded-[8px] text-xs font-semibold text-[#29343D] hover:bg-[#F4F6FA] transition-colors cursor-pointer"
            >
              Entirely (Including what will be paid later)
            </button>
            <button
              onClick={handlePrintAction}
              className="flex-1 py-2.5 bg-[#635BFF] hover:bg-[#4f49e0] text-white text-xs font-semibold rounded-[8px] transition-colors cursor-pointer"
            >
              Print online payment part once received
            </button>
          </div>
        </div>
      )}
    </Modal>
  );
}

function GiftCardVisual({ card, selected }: GiftCardVisualProps) {
  return (
    <div
      className={`rounded-xl border-2 cursor-pointer transition-all overflow-hidden ${selected ? "border-[#635BFF]" : "border-[#EFF4FA]"
        }`}
    >
      <div
        className="h-36 w-full flex flex-col justify-between p-3.5 relative"
        style={{ background: card.bg }}
      >
        {/* Logo */}
        <div className="flex items-center gap-1.5">
          <div className="w-5 h-5 rounded bg-white/25 flex items-center justify-center">
            <span
              style={{
                fontSize: 9,
                color: card.type === "vip" ? "#7a5c1e" : "#fff",
              }}
            >
              M
            </span>
          </div>
          <span
            className="text-xs font-bold"
            style={{
              color:
                card.type === "vip"
                  ? "rgba(90,60,10,0.8)"
                  : "rgba(255,255,255,0.9)",
            }}
          >
            Your logo
          </span>
        </div>

        {card.type === "colored" ? (
          <div>
            <p className="text-2xl font-extrabold text-white drop-shadow">
              € 200
            </p>
            <p className="text-xs text-white/70">Gift Card</p>
          </div>
        ) : (
          <div className="self-end">
            <div className="w-12 h-12 rounded-full border-2 border-[#c8a04a] bg-[#f0ddb0]/80 flex items-center justify-center">
              <span className="text-xs font-bold text-[#7a5c1e]">VIP</span>
            </div>
          </div>
        )}
      </div>

      <div className="px-3 py-2.5 bg-white">
        <p className="text-sm font-semibold text-[#29343D]">{card.name}</p>
        <p className="text-xs text-[#98A4AE]">{card.code}</p>
      </div>
    </div>
  );
}

function GiftCardModal({
  open,
  onClose,
  total,
  onComplete,
}: {
  open: boolean;
  onClose: () => void;
  total: number;
  onComplete?: () => void;
}) {
  const [selectedCard, setSelectedCard] = useState<string | null>(null);
  const [showCode, setShowCode] = useState<boolean>(false);
  const [code, setCode] = useState<string>("");
  const [applied, setApplied] = useState<boolean>(false);

  function handleClose(): void {
    setSelectedCard(null);
    setShowCode(false);
    setCode("");
    setApplied(false);
    onClose();
  }

  function handleConfirm(): void {
    handleClose();
    onComplete?.();
  }

  function handleApply(): void {
    if (code.trim()) setApplied(true);
  }

  const canConfirm = selectedCard !== null || applied;

  return (
    <Modal open={open} onClose={handleClose} title="Gift Card" width="560px">
      <div className="px-6 pb-6 pt-4">
        <p className="text-xs text-[#98A4AE] mb-4">
          Select one or more Gifts Cards
        </p>

        {/* Card grid */}
        <div className="grid grid-cols-2 gap-4 mb-4">
          {MOCK_GIFT_CARDS.map((card) => (
            <div
              key={card.id}
              onClick={() =>
                setSelectedCard(selectedCard === card.id ? null : card.id)
              }
            >
              <GiftCardVisual card={card} selected={selectedCard === card.id} />
            </div>
          ))}
        </div>

        {/* Manual code input */}
        {showCode && (
          <div className="mb-4">
            <label className="text-xs font-semibold text-[#29343D] block mb-1.5">
              Insert Code Manually *
            </label>
            <div className="flex items-center gap-2 border border-[#E0E6EB] rounded-[8px] px-3 py-2 focus-within:border-[#635BFF] transition-colors">
              <input
                value={code}
                onChange={(e) => {
                  setCode(e.target.value);
                  setApplied(false);
                }}
                placeholder="Enter code"
                className="flex-1 text-sm text-[#29343D] outline-none bg-transparent"
              />
              {applied ? (
                <span className="text-xs font-semibold text-[#635BFF] flex items-center gap-1 whitespace-nowrap">
                  Applied <Check size={12} strokeWidth={2.5} />
                </span>
              ) : (
                <button
                  onClick={handleApply}
                  className="text-xs font-semibold text-[#635BFF] hover:text-[#4f49e0] transition-colors whitespace-nowrap cursor-pointer"
                >
                  Save
                </button>
              )}
            </div>
          </div>
        )}

        {applied && (
          <div className="flex justify-between items-center px-4 py-3 bg-[#F4F6FA] rounded-xl mb-4">
            <span className="text-sm font-semibold text-[#29343D]">Total</span>
            <span className="text-sm font-bold text-[#29343D]">€ {total.toFixed ? total.toFixed(2) : total}</span>
          </div>
        )}

        {/* Footer */}
        <div className="flex items-center justify-between pt-1">
          <button
            onClick={() => setShowCode((v) => !v)}
            className="flex items-center gap-1.5 text-xs font-semibold text-[#635BFF] border border-[#DDDBFF] rounded-[8px] px-3 py-2 hover:bg-[#F4F3FF] transition-colors cursor-pointer"
          >
            <Plus size={13} strokeWidth={2.5} /> Insert Code Manually
          </button>
          <div className="flex gap-3">
            <button
              onClick={handleClose}
              className="px-4 py-2 text-sm font-semibold text-[#29343D] hover:bg-[#F4F6FA] rounded-[8px] transition-colors cursor-pointer"
            >
              Cancel
            </button>
            <button
              onClick={canConfirm ? handleConfirm : undefined}
              disabled={!canConfirm}
              className={`px-4 py-2 text-sm font-semibold rounded-[8px] transition-colors ${canConfirm
                ? "bg-[#635BFF] hover:bg-[#4f49e0] text-white cursor-pointer"
                : "bg-[#E0E6EB] text-[#98A4AE] cursor-not-allowed"
                }`}
            >
              Confirm Payment
            </button>
          </div>
        </div>
      </div>
    </Modal>
  );
}

function DividePaymentModal({
  open,
  onClose,
  methodA,
  methodB,
  total,
  onComplete,
}: DividePaymentModalProps & { total: number; onComplete?: () => void }) {
  const [amountA, setAmountA] = useState<number>(total / 2);
  const amountB = total - amountA;

  // Update amounts if total changes while modal is open
  useEffect(() => {
    setAmountA(total / 2);
  }, [total, open]);

  function handleCollect(): void {
    onClose();
    onComplete?.();
  }

  return (
    <Modal open={open} onClose={onClose} title="Divide Payment" width="440px">
      <div className="px-6 pb-6 pt-4">
        {/* Total pill */}
        <div className="flex items-center justify-between p-3 bg-[#F4F6FA] rounded-xl mb-5">
          <span className="text-xs text-[#526B7A]">Total Amount</span>
          <span className="text-sm font-bold text-[#635BFF]">€ {total.toFixed ? total.toFixed(2) : total}</span>
        </div>

        <div className="grid grid-cols-2 gap-3 mb-4">
          {/* Method A — editable */}
          <div className="border border-[#EFF4FA] rounded-xl p-4">
            <div className="flex items-center gap-2 mb-3">
              <div className="w-8 h-8 rounded-full bg-[#DDDBFF] flex items-center justify-center">
                <MethodIcon id={methodA} />
              </div>
              <span className="text-xs font-semibold text-[#29343D]">
                {METHOD_LABELS[methodA]}
              </span>
            </div>
            <div className="flex items-center gap-1 border-b border-[#E0E6EB] pb-0.5 focus-within:border-[#635BFF] transition-colors">
              <span className="text-xs text-[#98A4AE]">€</span>
              <input
                type="number"
                value={amountA}
                min={0}
                max={total}
                onChange={(e) =>
                  setAmountA(
                    Math.min(total, Math.max(0, Number(e.target.value))),
                  )
                }
                className="w-full text-sm font-bold text-[#29343D] outline-none bg-transparent"
              />
            </div>
          </div>

          {/* Method B — auto-calculated */}
          <div className="border border-[#EFF4FA] rounded-xl p-4">
            <div className="flex items-center gap-2 mb-3">
              <div className="w-8 h-8 rounded-full bg-[#DDDBFF] flex items-center justify-center">
                <MethodIcon id={methodB} />
              </div>
              <span className="text-xs font-semibold text-[#29343D]">
                {METHOD_LABELS[methodB]}
              </span>
            </div>
            <div className="flex items-center gap-1">
              <span className="text-xs text-[#98A4AE]">€</span>
              <span className="text-sm font-bold text-[#29343D]">
                {amountB.toFixed ? amountB.toFixed(2) : amountB}
              </span>
            </div>
          </div>
        </div>

        {/* Slider */}
        <div className="mb-5 px-0.5">
          <input
            type="range"
            min={0}
            max={total}
            value={amountA}
            onChange={(e) => setAmountA(Number(e.target.value))}
            className="w-full accent-[#635BFF]"
          />
          <div className="flex justify-between text-xs text-[#98A4AE] mt-1">
            <span>€ 0</span>
            <span>€ {total.toFixed ? total.toFixed(2) : total}</span>
          </div>
        </div>

        <div className="flex gap-3">
          <button
            onClick={onClose}
            className="flex-1 py-2.5 border border-[#E0E6EB] rounded-[8px] text-sm font-semibold text-[#29343D] hover:bg-[#F4F6FA] transition-colors cursor-pointer"
          >
            None
          </button>
          <button
            onClick={handleCollect}
            className="flex-1 py-2.5 bg-[#635BFF] hover:bg-[#4f49e0] text-white text-sm font-semibold rounded-[8px] transition-colors cursor-pointer"
          >
            Collect Payment
          </button>
        </div>
      </div>
    </Modal>
  );
}

export default function AppointmentCheckoutContent({
  onBack,
  onSave,
  breadcrumb = [{ label: "Appointments", active: true }],
  showClientCard = false,
  initialClient = null,
  initialServices = INITIAL_SERVICES,
  allowAddService = false,
  allowDeleteService = false,
}: CheckoutContentProps) {
  const router = useRouter();

  const [client, setClient] = useState(initialClient);
  const [isClientModalOpen, setIsClientModalOpen] = useState(false);
  const [isServiceModalOpen, setIsServiceModalOpen] = useState(false);

  const [services, setServices] = useState<ServiceRow[]>(initialServices);
  const [discountType, setDiscountType] = useState<string>("Percentage");
  const [discountAmount, setDiscountAmount] = useState<string>("");

  useEffect(() => {
    if (initialClient !== undefined) {
      setClient(initialClient);
    }
  }, [initialClient]);

  useEffect(() => {
    if (initialServices && initialServices.length > 0) {
      setServices(initialServices);
    }
  }, [initialServices]);

  const baseTotal = services.reduce((sum, s) => sum + Number(s.price), 0);
  const total = discountType === "Fixed Amount"
    ? Math.max(0, baseTotal - (parseFloat(discountAmount) || 0))
    : Math.max(0, baseTotal * (1 - (parseFloat(discountAmount) || 0) / 100));

  const [selected, setSelected] = useState<PaymentMethodId[]>([]);
  const [activeModal, setActiveModal] = useState<ActiveModal>(null);

  const handlePaymentComplete = () => {
    if (onSave) {
      onSave();
    }
  };

  function toggleMethod(id: PaymentMethodId): void {
    setSelected((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id],
    );
  }

  function handleContinue(): void {
    const hasOnline = selected.includes("online");
    const others = selected.filter((x) => x !== "online") as PaymentMethodId[];

    if (hasOnline && others.length >= 1) {
      setActiveModal("online-combo");
      return;
    }
    if (selected.length >= 2) {
      setActiveModal("divide");
      return;
    }
    if (selected.includes("cash")) {
      setActiveModal("cash");
      return;
    }
    if (selected.includes("card")) {
      setActiveModal("card");
      return;
    }
    if (selected.includes("online")) {
      setActiveModal("online");
      return;
    }
    if (selected.includes("gift")) {
      setActiveModal("gift");
      return;
    }
  }

  const close = (): void => setActiveModal(null);

  const nonOnline = selected.filter((x) => x !== "online") as PaymentMethodId[];
  const divideA: PaymentMethodId = nonOnline[0] ?? "cash";
  const divideB: PaymentMethodId = nonOnline[1] ?? "card";

  return (
    <div className="min-h-screen bg-[#F4F6FA] font-manrope flex flex-col">
      <PageHeader
        title="Checkout"
        onBack={onBack || (() => router.back())}
        breadcrumb={breadcrumb}
        showBackButton={true}
      />

      <div className="flex-1 overflow-y-auto mt-6 space-y-4 pb-6">
        {/* Client Information Card (when showClientCard is true) */}
        {showClientCard && (
          <div className="bg-white rounded-xl p-[24px] border border-[#E0E6EB]">
            <div className="flex items-center justify-between mb-1">
              <h3 className="text-sm font-semibold text-[#29343D]">Client Information</h3>
              <button
                type="button"
                onClick={() => setIsClientModalOpen(true)}
                className="text-xs font-semibold text-[#635BFF] hover:underline cursor-pointer"
              >
                {client ? "Change Client" : "Select Client"}
              </button>
            </div>
            <p className="text-xs text-[#98A4AE] mb-4">
              {client ? "Associated client for this receipt." : "Select a client or proceed as walk-in customer."}
            </p>

            {client ? (
              <div className="flex items-center justify-between p-3.5 bg-[#F4F6FA] rounded-xl">
                <div className="flex items-center gap-3.5">
                  <div className="w-11 h-11 rounded-xl overflow-hidden bg-[#E2E8F0] shrink-0">
                    <img
                      src={client.avatar || "/avatar/icon1.png"}
                      alt={client.name}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div>
                    <div className="text-sm font-bold text-[#29343D]">{client.name}</div>
                    <div className="text-xs text-[#98A4AE] font-medium">{client.phone || client.email || "Registered Client"}</div>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-[11px] font-semibold text-[#635BFF] bg-[#EEF2FF] px-2.5 py-1 rounded-full">
                    Client
                  </span>
                </div>
              </div>
            ) : (
              <div
                onClick={() => setIsClientModalOpen(true)}
                className="flex items-center justify-between p-3.5 bg-[#F8FAFC] border border-dashed border-[#CBD5E1] hover:border-[#635BFF] rounded-xl cursor-pointer transition-colors group"
              >
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-[#EEF2FF] flex items-center justify-center text-[#635BFF] group-hover:scale-105 transition-transform">
                    <User className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-sm font-semibold text-[#29343D]">Walk-in Client (None Selected)</div>
                    <div className="text-xs text-[#98A4AE]">Click to assign a registered client to this receipt</div>
                  </div>
                </div>
                <button
                  type="button"
                  className="text-xs font-semibold text-[#635BFF] px-3 py-1.5 rounded-[8px] bg-[#EEF2FF] group-hover:bg-[#635BFF] group-hover:text-white transition-colors cursor-pointer"
                >
                  Select Client
                </button>
              </div>
            )}
          </div>
        )}

        {/* Payment Methods */}
        <div className="bg-white rounded-xl p-[30px] border border-[#E0E6EB]">
          <div className="flex items-center justify-between mb-2">
            <h3 className="text-sm font-semibold text-[#29343D]">
              Payment Methods
            </h3>
            <button
              onClick={handleContinue}
              disabled={selected.length === 0}
              className={`px-4 py-2 rounded-[8px] text-xs font-semibold transition-colors ${selected.length > 0
                ? "bg-[#635BFF] hover:bg-[#4f49e0] text-white cursor-pointer"
                : "bg-[#E0E6EB] text-[#98A4AE] cursor-not-allowed"
                }`}
            >
              Continue Payment
            </button>
          </div>
          <p className="text-xs font-manrope text-[#98A4AE] mb-4">
            Select one or more methods.
          </p>

          <div className="grid lg:grid-cols-4 md:grid-cols-2 grid-cols-1 gap-3">
            {PAYMENT_METHODS.map(({ id, label, Icon }) => {
              const isSelected = selected.includes(id);
              return (
                <button
                  key={id}
                  onClick={() => toggleMethod(id)}
                  className={`flex flex-col items-center justify-center py-6 rounded-xl border-2 transition-all cursor-pointer ${isSelected
                    ? "border-[#635BFF] bg-[#F4F3FF]"
                    : "border-[#EFF4FA] bg-white hover:border-[#DDDBFF]"
                    }`}
                >
                  <div
                    className={`w-20 h-20 rounded-full flex items-center justify-center mb-3 transition-colors ${isSelected ? "bg-[#635BFF]" : "bg-[#DDDBFF]"
                      }`}
                  >
                    <Icon white={isSelected} />
                  </div>
                  <span className="text-sm font-medium text-[#29343D]">
                    {label}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Services */}
        <AppointmentServiceList
          services={services}
          onUpdateServices={setServices}
          baseTotal={baseTotal}
          discountType={discountType}
          discountAmount={discountAmount}
          onUpdateDiscount={(type, amount) => {
            setDiscountType(type);
            setDiscountAmount(amount);
          }}
          onBack={onBack}
          onSave={onSave}
          onAddService={allowAddService ? () => setIsServiceModalOpen(true) : undefined}
          onDeleteService={allowDeleteService ? (index) => setServices((prev) => prev.filter((_, i) => i !== index)) : undefined}
        />
      </div>

      <PrintReceiptModal
        open={activeModal === "cash"}
        onClose={close}
        twoOptions={false}
        onComplete={handlePaymentComplete}
      />
      <CardTerminalModal
        open={activeModal === "card"}
        onClose={close}
        total={total}
        onComplete={handlePaymentComplete}
      />
      <OnlinePaymentModal
        open={activeModal === "online"}
        onClose={close}
        client={client}
        onComplete={handlePaymentComplete}
      />
      <GiftCardModal
        open={activeModal === "gift"}
        onClose={close}
        total={total}
        onComplete={handlePaymentComplete}
      />
      <DividePaymentModal
        open={activeModal === "divide"}
        onClose={close}
        methodA={divideA}
        methodB={divideB}
        total={total}
        onComplete={handlePaymentComplete}
      />
      <PrintReceiptModal
        open={activeModal === "online-combo"}
        onClose={close}
        twoOptions={true}
        onComplete={handlePaymentComplete}
      />

      <SearchClientModal
        isOpen={isClientModalOpen}
        onClose={() => setIsClientModalOpen(false)}
        onSelectClient={(c) => {
          setClient(c);
          setIsClientModalOpen(false);
        }}
      />
      <SearchServiceModal
        isOpen={isServiceModalOpen}
        onClose={() => setIsServiceModalOpen(false)}
        onSelectService={(s) => {
          const rawPrice = typeof s.estimatedPrice === "string"
            ? parseFloat(s.estimatedPrice.replace(/[^0-9.]/g, "")) || 170
            : s.estimatedPrice || 170;
          const newService: ServiceRow = {
            id: String(Date.now()),
            name: s.name,
            date: "2025-08-02",
            price: rawPrice,
            startTime: "11:00",
            duration: s.duration || "45 min",
            employee: "Maria Rodriguez",
            employeeAvatar: "/avatar/icon1.png",
          };
          setServices((prev) => [...prev, newService]);
          setIsServiceModalOpen(false);
        }}
      />
    </div>
  );
}
