import React, { useMemo } from "react";
import { useLocation, useNavigate, Link } from "react-router-dom";
import {
  FaCheckCircle,
  FaMosque,
  FaCalendarAlt,
  FaClock,
  FaUser,
  FaPrint,
  FaHome,
  FaPlusCircle,
  FaReceipt,
  FaShieldAlt,
  FaPhoneAlt,
  FaEnvelope,
} from "react-icons/fa";

const SERVICE_FEES = {
  "Istikhara Guidance": 1000,
  "Ruqyah Support": 1000,
  "Spiritual Counseling": 1000,
  "Personal Guidance": 1000,
  "Online Consultation": 1000,
  "Islamic Lifestyle Guidance": 1000,
};

const formatAmount = (amount) => {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(amount);
};

export default function AppointmentSuccessPage() {
  const location = useLocation();
  const navigate = useNavigate();

  const state = location.state || {};
  const appointment =
    state.appointment || state.appointmentData || {};
  const paymentDetails = state.paymentDetails || state.payment || {};

  const service =
    appointment.service || "Spiritual Guidance Consultation";

  const mode =
    appointment.consultationMode || appointment.mode || "Online";

  const clientName =
    appointment.fullName || appointment.name || "Valued Guest";

  const clientEmail = appointment.email || "";
  const clientPhone =
    appointment.mobileNumber || appointment.phone || "";

  const date = appointment.date
    ? new Date(appointment.date).toLocaleDateString("en-IN", {
        day: "2-digit",
        month: "short",
        year: "numeric",
        timeZone: "UTC",
      })
    : "Scheduled Date";

  const time =
    appointment.timeSlot || appointment.time || "Scheduled Slot";

  const duration = appointment.duration || "45 Minutes";

  const databaseAmount = Number(
    appointment.amount ?? appointment.fee ?? 0
  );

  const amount =
    Number.isFinite(databaseAmount) && databaseAmount > 0
      ? databaseAmount
      : Number(SERVICE_FEES[appointment.service] || 1000);

  const amountLabel = formatAmount(amount);

  const bookingId = useMemo(() => {
    return (
      appointment._id ||
      appointment.id ||
      `APT-${Math.floor(100000 + Math.random() * 900000)}`
    );
  }, [appointment._id, appointment.id]);

  const paymentId =
    paymentDetails.razorpay_payment_id ||
    paymentDetails.paymentId ||
    `PAY-${String(bookingId).slice(-6).toUpperCase()}`;

  const orderId =
    paymentDetails.razorpay_order_id ||
    paymentDetails.orderId ||
    `ORD-${String(bookingId).slice(-6).toUpperCase()}`;

  const receiptDate = new Date().toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });

  const handlePrintReceipt = () => {
    window.print();
  };

  return (
    <main className="min-h-screen bg-[#fcf8ed] pb-16 text-[#173b2b]">
      {/* HERO BANNER */}
      <header className="relative overflow-hidden bg-gradient-to-br from-[#031e13] via-[#06452d] to-[#031e13] px-5 py-14 text-center text-[#fcf8ed] print:bg-[#031e13]">
        <div className="absolute left-8 top-8 text-5xl text-[#d4af37]/30">
          ✧
        </div>
        <div className="absolute right-8 bottom-8 text-5xl text-[#d4af37]/30">
          ✧
        </div>

        <div className="relative mx-auto max-w-2xl">
          <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full border-2 border-[#d4af37] bg-[#072e1e] text-3xl text-emerald-400 shadow-lg">
            <FaCheckCircle />
          </div>

          <span className="text-xs font-bold uppercase tracking-[4px] text-[#ebd082]">
            Appointment Confirmed
          </span>

          <h1 className="mt-3 font-serif text-3xl font-semibold md:text-5xl text-[#fffaf0]">
            Payment Receipt
          </h1>

          <div className="my-4 text-lg text-[#d4af37]">
            ━━━━━ ✧ ━━━━━
          </div>

          <p className="text-sm leading-7 text-emerald-50/85 md:text-base">
            JazakAllah Khair! Your payment has been verified and your
            spiritual guidance session is booked.
          </p>
        </div>
      </header>

      {/* RECEIPT CONTAINER */}
      <div className="relative mx-auto -mt-8 max-w-4xl px-4 md:px-6">
        <div className="overflow-hidden rounded-2xl border border-[#d4af37]/50 bg-white shadow-xl shadow-[#031e13]/10">
          {/* RECEIPT TOP BAR */}
          <div className="flex flex-col justify-between gap-4 border-b border-dashed border-[#d8cfa8] bg-[#031e13] px-6 py-6 text-white sm:flex-row sm:items-center md:px-8">
            <div className="flex items-center gap-3.5">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-[#d4af37]/60 bg-[#083522] text-2xl text-[#ebd082]">
                <FaMosque />
              </div>
              <div>
                <h2 className="font-serif text-xl font-bold text-[#fffdf6]">
                  Official Booking Receipt
                </h2>
                <p className="text-xs text-emerald-100/75">
                  Issued on {receiptDate}
                </p>
              </div>
            </div>

            <div className="sm:text-right">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-500/20 border border-emerald-400/40 px-3.5 py-1 text-xs font-semibold text-emerald-200">
                <FaCheckCircle className="text-[11px]" />
                Paid &amp; Verified
              </span>
              <p className="mt-1.5 text-xs text-amber-200/90 font-mono">
                Receipt #: {paymentId}
              </p>
            </div>
          </div>

          {/* RECEIPT BODY */}
          <div className="p-6 md:p-8 space-y-7">
            {/* Reference IDs Row */}
            <div className="grid grid-cols-1 gap-4 rounded-xl border border-[#e9e3d3] bg-[#fcfaf4] p-4 sm:grid-cols-3 text-xs">
              <div>
                <span className="block text-gray-400 uppercase tracking-wider text-[10px] font-semibold">
                  Booking / Appointment ID
                </span>
                <strong className="mt-1 block font-mono text-sm text-[#031e13] break-all">
                  {bookingId}
                </strong>
              </div>

              <div>
                <span className="block text-gray-400 uppercase tracking-wider text-[10px] font-semibold">
                  Order Reference
                </span>
                <strong className="mt-1 block font-mono text-sm text-[#173b2b] break-all">
                  {orderId}
                </strong>
              </div>

              <div>
                <span className="block text-gray-400 uppercase tracking-wider text-[10px] font-semibold">
                  Payment Status
                </span>
                <strong className="mt-1 inline-block text-sm font-bold text-emerald-700">
                  Completed (INR)
                </strong>
              </div>
            </div>

            {/* Client & Session Details Grid */}
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
              {/* Session Details */}
              <div className="rounded-xl border border-[#e9e3d3] bg-[#fffdf9] p-5">
                <h3 className="mb-4 flex items-center gap-2 font-serif text-base font-bold text-[#031e13]">
                  <FaReceipt className="text-[#a47e17]" />
                  <span>Session Details</span>
                </h3>

                <dl className="space-y-3 text-xs sm:text-sm">
                  <div className="flex justify-between gap-3 border-b border-[#f0ece0] pb-2.5">
                    <dt className="text-gray-500">Service</dt>
                    <dd className="font-semibold text-[#173b2b] text-right">
                      {service}
                    </dd>
                  </div>

                  <div className="flex justify-between gap-3 border-b border-[#f0ece0] pb-2.5">
                    <dt className="text-gray-500">Consultation Mode</dt>
                    <dd className="font-semibold text-[#173b2b] text-right">
                      {mode}
                    </dd>
                  </div>

                  <div className="flex justify-between gap-3 border-b border-[#f0ece0] pb-2.5">
                    <dt className="text-gray-500 flex items-center gap-1.5">
                      <FaCalendarAlt className="text-xs text-[#a47e17]" />
                      Date
                    </dt>
                    <dd className="font-semibold text-[#173b2b] text-right">
                      {date}
                    </dd>
                  </div>

                  <div className="flex justify-between gap-3 border-b border-[#f0ece0] pb-2.5">
                    <dt className="text-gray-500 flex items-center gap-1.5">
                      <FaClock className="text-xs text-[#a47e17]" />
                      Time Slot
                    </dt>
                    <dd className="font-semibold text-[#173b2b] text-right">
                      {time}
                    </dd>
                  </div>

                  <div className="flex justify-between gap-3">
                    <dt className="text-gray-500">Duration</dt>
                    <dd className="font-semibold text-[#173b2b] text-right">
                      {duration}
                    </dd>
                  </div>
                </dl>
              </div>

              {/* Visitor / Client & Fee Breakdown */}
              <div className="flex flex-col justify-between rounded-xl border border-[#e9e3d3] bg-[#fffdf9] p-5">
                <div>
                  <h3 className="mb-4 flex items-center gap-2 font-serif text-base font-bold text-[#031e13]">
                    <FaUser className="text-[#a47e17]" />
                    <span>Visitor &amp; Fee Summary</span>
                  </h3>

                  <div className="mb-4 space-y-1.5 text-xs sm:text-sm border-b border-[#f0ece0] pb-4">
                    <p className="font-semibold text-[#173b2b]">
                      {clientName}
                    </p>
                    {clientPhone && (
                      <p className="text-gray-500 text-xs">{clientPhone}</p>
                    )}
                    {clientEmail && (
                      <p className="text-gray-500 text-xs">{clientEmail}</p>
                    )}
                  </div>

                  <div className="space-y-2.5 text-xs sm:text-sm">
                    <div className="flex justify-between text-gray-600">
                      <span>Consultation Fee</span>
                      <span>{amountLabel}</span>
                    </div>
                    <div className="flex justify-between text-gray-600">
                      <span>Discount</span>
                      <span>− ₹0</span>
                    </div>
                  </div>
                </div>

                <div className="mt-5 flex items-center justify-between border-t-2 border-[#d4af37]/50 pt-4">
                  <span className="font-bold text-[#031e13]">
                    Total Paid
                  </span>
                  <span className="font-serif text-2xl font-bold text-[#a47e17]">
                    {amountLabel}
                  </span>
                </div>
              </div>
            </div>

            {/* Security Note */}
            <div className="flex items-start gap-3 rounded-xl bg-[#f0f5ef] p-4 text-xs text-[#173b2b]">
              <FaShieldAlt className="mt-0.5 shrink-0 text-base text-[#07583f]" />
              <p className="leading-relaxed text-gray-600">
                Please keep this receipt for your records. Our team will share
                session details or reach out at your scheduled time. For any
                assistance, call{" "}
                <strong className="text-[#173b2b]">+91 98765-43210</strong> or
                email{" "}
                <strong className="text-[#173b2b]">info@yourdomain.com</strong>.
              </p>
            </div>

            {/* Action Buttons (Hidden while printing) */}
            <div className="flex flex-wrap items-center justify-between gap-3 pt-2 print:hidden">
              <div className="flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={handlePrintReceipt}
                  className="inline-flex items-center gap-2 rounded-xl border border-[#d4af37] bg-[#031e13] hover:bg-[#07583f] px-5 py-3 text-xs sm:text-sm font-semibold text-white shadow transition"
                >
                  <FaPrint />
                  <span>Print / Save Receipt</span>
                </button>

                <button
                  type="button"
                  onClick={() => navigate("/services")}
                  className="inline-flex items-center gap-2 rounded-xl border border-[#d4af37]/60 bg-[#fcf9ef] hover:bg-[#f5eed8] px-5 py-3 text-xs sm:text-sm font-semibold text-[#173b2b] transition"
                >
                  <FaPlusCircle className="text-[#a47e17]" />
                  <span>Book Another Session</span>
                </button>
              </div>

              <Link
                to="/"
                className="inline-flex items-center gap-2 rounded-xl border border-stone-300 bg-white hover:bg-stone-50 px-5 py-3 text-xs sm:text-sm font-semibold text-stone-700 transition"
              >
                <FaHome />
                <span>Back to Home</span>
              </Link>
            </div>
          </div>

          {/* RECEIPT FOOTER */}
          <div className="flex flex-col items-center justify-between gap-2 border-t border-[#eee9dc] bg-[#fcfaf4] px-6 py-4 text-xs text-gray-500 sm:flex-row md:px-8">
            <div className="flex flex-wrap items-center gap-4">
              <span className="inline-flex items-center gap-1.5">
                <FaPhoneAlt className="text-[#07583f]" />
                +91 98765-43210
              </span>
              <span className="inline-flex items-center gap-1.5">
                <FaEnvelope className="text-[#07583f]" />
                info@yourdomain.com
              </span>
            </div>
            <p className="font-serif italic text-[#927426]">
              “May your journey towards knowledge be blessed.”
            </p>
          </div>
        </div>
      </div>
    </main>
  );
}