import React, { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";

import {
  FaArrowRight,
  FaShieldAlt,
  FaCheckCircle,
  FaCreditCard,
  FaMobileAlt,
  FaUniversity,
  FaWallet,
  FaCalendarAlt,
  FaClock,
  FaUser,
  FaMosque,
  FaLock,
  FaPhoneAlt,
  FaEnvelope,
  FaSpinner,
} from "react-icons/fa";

// API URL
const API_BASE = (
  import.meta.env.VITE_API_URL || "http://localhost:8080/api"
).replace(/\/$/, "");

// Service fees
// Apni actual fees yahan set karna
const SERVICE_FEES = {
  "Istikhara Guidance": 1000,
  "Ruqyah Support": 1000,
  "Spiritual Counseling": 1000,
  "Personal Guidance": 1000,
  "Online Consultation": 1000,
  "Islamic Lifestyle Guidance": 1000,
};

// Payment methods
const methods = [
  {
    id: "upi",
    title: "UPI",
    detail: "Google Pay, PhonePe, Paytm, etc.",
    icon: FaMobileAlt,
    recommended: true,
  },
  {
    id: "card",
    title: "Credit / Debit Card",
    detail: "Visa, Mastercard, RuPay",
    icon: FaCreditCard,
  },
  {
    id: "netbanking",
    title: "Net Banking",
    detail: "All major banks supported",
    icon: FaUniversity,
  },
  {
    id: "wallet",
    title: "Wallet",
    detail: "Paytm, PhonePe, Mobikwik, etc.",
    icon: FaWallet,
  },
];

// Load Razorpay script
const loadRazorpay = () => {
  return new Promise((resolve) => {
    if (window.Razorpay) {
      resolve(true);
      return;
    }

    const script = document.createElement("script");

    script.src = "https://checkout.razorpay.com/v1/checkout.js";

    script.onload = () => resolve(true);
    script.onerror = () => resolve(false);

    document.body.appendChild(script);
  });
};

// Format amount
const formatAmount = (amount) => {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(amount);
};

export default function PaymentPage() {
  const location = useLocation();
  const navigate = useNavigate();

  // Appointment data
  const appointment =
    location.state?.appointment ||
    location.state?.appointmentData ||
    location.state ||
    {};

  // States
  const [selectedMethod, setSelectedMethod] = useState("upi");
  const [busy, setBusy] = useState(false);
  const [redirecting, setRedirecting] = useState(false);
  const [message, setMessage] = useState("");
  const [paymentSuccess, setPaymentSuccess] = useState(false);

  // Appointment details
  const service =
    appointment.service || "Spiritual Guidance Consultation";

  const mode =
    appointment.consultationMode ||
    appointment.mode ||
    "Online";

  const date = appointment.date
    ? new Date(appointment.date).toLocaleDateString("en-IN", {
        day: "2-digit",
        month: "short",
        year: "numeric",
        timeZone: "UTC",
      })
    : "Not selected";

  const time =
    appointment.timeSlot ||
    appointment.time ||
    "Not selected";

  const duration =
    appointment.duration || "45 Minutes";

  // Calculate amount
  const databaseAmount = Number(
    appointment.amount ?? appointment.fee ?? 0
  );

  const amount =
    Number.isFinite(databaseAmount) && databaseAmount > 0
      ? databaseAmount
      : Number(SERVICE_FEES[appointment.service] || 0);

  const amountLabel = formatAmount(amount);

  const appointmentId = appointment._id || appointment.id;

  // Create and verify payment
  const handlePayment = async () => {
    if (!appointmentId) {
      setMessage(
        "Appointment ID nahi mili. Pehle appointment save karo."
      );
      return;
    }

    if (!Number.isFinite(amount) || amount <= 0) {
      setMessage("Appointment amount valid nahi hai.");
      return;
    }

    setBusy(true);
    setRedirecting(false);
    setMessage("");

    try {
      // Load Razorpay
      const loaded = await loadRazorpay();

      if (!loaded) {
        throw new Error("Razorpay Checkout load nahi ho paya.");
      }

      // Create Razorpay order
      const orderResponse = await fetch(
        `${API_BASE}/payment/create-order`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            appointmentId,
          }),
        }
      );

      const orderData = await orderResponse.json();

      if (!orderResponse.ok || !orderData.orderId || !orderData.keyId) {
        throw new Error(
          orderData.message ||
            orderData.error ||
            "Razorpay order create nahi hua."
        );
      }

      // Razorpay options
      const options = {
        key: orderData.keyId,
        amount: orderData.amount,
        currency: orderData.currency || "INR",
        name: "Royal Appointment",
        description: service,
        order_id: orderData.orderId,

        theme: {
          color: "#07583f",
        },

        prefill: {
          name: appointment.fullName || appointment.name || "",
          email: appointment.email || "",
          contact:
            appointment.mobileNumber || appointment.phone || "",
        },

        notes: {
          appointmentId: String(appointmentId),
          service,
        },

        handler: async (response) => {
          try {
            const verifyResponse = await fetch(
              `${API_BASE}/payment/verify`,
              {
                method: "POST",
                headers: {
                  "Content-Type": "application/json",
                },
                body: JSON.stringify({
                  razorpay_order_id: response.razorpay_order_id,
                  razorpay_payment_id: response.razorpay_payment_id,
                  razorpay_signature: response.razorpay_signature,
                  appointmentId,
                }),
              }
            );

            const verifyData = await verifyResponse.json();

            if (!verifyResponse.ok || !verifyData.verified) {
              throw new Error(
                verifyData.message ||
                  verifyData.error ||
                  "Payment verification failed."
              );
            }

            setPaymentSuccess(true);
            setRedirecting(true);
            setMessage(
              "Payment successful! Preparing your receipt..."
            );

            setTimeout(() => {
              navigate("/appointment-success", {
                state: {
                  appointment,
                  paymentSuccess: true,
                  paymentDetails: response,
                },
              });
            }, 1200);
          } catch (error) {
            setRedirecting(false);
            setMessage(error.message);
            setBusy(false);
          }
        },

        modal: {
          ondismiss: () => {
            setBusy(false);
            setRedirecting(false);
            setMessage(
              "Payment window closed. You can try again."
            );
          },
        },
      };

      const checkout = new window.Razorpay(options);

      checkout.on("payment.failed", (response) => {
        setMessage(
          response.error?.description ||
            "Payment failed. Please try again."
        );

        setRedirecting(false);
        setBusy(false);
      });

      checkout.open();
    } catch (error) {
      console.error("Payment Error:", error);

      setMessage(error.message || "Something went wrong.");

      setRedirecting(false);
      setBusy(false);
    }
  };

  return (
    <main className="min-h-screen bg-[#fcf8ed] pb-16 text-[#173b2b]">

      {/* HERO */}

      <header className="relative overflow-hidden bg-gradient-to-br from-[#031e13] via-[#06452d] to-[#031e13] px-5 py-16 text-center text-[#fcf8ed]">
        <div className="absolute left-8 top-8 text-5xl text-[#d4af37]/30">
          ✧
        </div>

        <div className="absolute right-8 bottom-8 text-5xl text-[#d4af37]/30">
          ✧
        </div>

        <div className="relative mx-auto max-w-2xl">
          <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-full border border-[#d4af37] text-3xl text-[#d4af37]">
            <FaMosque />
          </div>

          <span className="text-xs font-bold uppercase tracking-[5px] text-[#d4af37]">
            Royal Appointment
          </span>

          <h1 className="mt-4 font-serif text-4xl font-semibold md:text-5xl">
            Payment
          </h1>

          <div className="my-4 text-xl text-[#d4af37]">
            ━━━━━ ✧ ━━━━━
          </div>

          <p className="text-sm leading-7 text-white/75 md:text-base">
            Complete your payment to confirm your appointment.
          </p>
        </div>
      </header>

      {/* MAIN LAYOUT */}

      <div className="relative mx-auto -mt-8 grid max-w-7xl grid-cols-1 items-start gap-7 px-4 md:px-6 lg:grid-cols-[1.6fr_0.9fr]">

        {/* LEFT SECTION */}

        <section className="rounded-2xl border border-[#e9e3d3] bg-white p-5 shadow-xl shadow-[#031e13]/5 md:p-8">

          {/* SECURE PAYMENT */}

          <div className="mb-8 flex items-center gap-4 rounded-xl bg-[#f0f5ef] p-4">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#dcebdd] text-xl text-[#07583f]">
              <FaShieldAlt />
            </div>

            <div>
              <h3 className="font-bold text-[#031e13]">
                Secure Payment
              </h3>

              <p className="mt-1 text-xs text-gray-500">
                Your information is safe and encrypted.
              </p>
            </div>

            <FaCheckCircle className="ml-auto text-xl text-green-700" />
          </div>

          {/* APPOINTMENT DETAILS */}

          <div className="mb-8">
            <h2 className="mb-5 flex items-center gap-3 text-lg font-bold text-[#031e13]">
              <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#031e13] text-sm text-[#d4af37]">
                1
              </span>
              Appointment Details
            </h2>

            <div className="flex flex-col gap-4 rounded-xl border border-[#e9e3d3] bg-[#fcfaf4] p-4 sm:flex-row sm:items-center">
              <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-[#e7eee5] text-2xl text-[#07583f]">
                <FaUser />
              </div>

              <div className="min-w-0 flex-1">
                <h3 className="font-bold text-[#173b2b]">
                  {service}
                </h3>

                <p className="mt-1 text-sm text-gray-500">
                  {mode}
                </p>

                <p className="mt-2 flex flex-wrap items-center gap-2 text-xs text-gray-500">
                  <FaCalendarAlt />
                  {date}
                  <span>|</span>
                  <FaClock />
                  {time}
                </p>
              </div>

              <div className="sm:text-right">
                <p className="text-xs text-gray-500">
                  Total Amount
                </p>

                <h3 className="mt-1 text-xl font-bold text-[#a47e17]">
                  {amountLabel}
                </h3>
              </div>
            </div>
          </div>

          {/* PAYMENT METHODS */}

          <div className="mb-8">
            <h2 className="mb-5 flex items-center gap-3 text-lg font-bold text-[#031e13]">
              <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#031e13] text-sm text-[#d4af37]">
                2
              </span>
              Select Payment Method
            </h2>

            <div className="space-y-3">
              {methods.map((method) => {
                const Icon = method.icon;

                return (
                  <button
                    type="button"
                    key={method.id}
                    onClick={() => setSelectedMethod(method.id)}
                    aria-pressed={selectedMethod === method.id}
                    className={`flex w-full items-center gap-3 rounded-xl border p-4 text-left transition-all duration-200 ${
                      selectedMethod === method.id
                        ? "border-[#b89935] bg-[#fcf9ef] shadow-sm"
                        : "border-[#e9e3d3] bg-white hover:border-[#b89935]"
                    }`}
                  >
                    <span
                      className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-full border text-xs ${
                        selectedMethod === method.id
                          ? "border-[#a47e17] text-[#a47e17]"
                          : "border-gray-300"
                      }`}
                    >
                      {selectedMethod === method.id ? "●" : ""}
                    </span>

                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-[#edf3ed] text-xl text-[#145638]">
                      <Icon />
                    </span>

                    <span className="min-w-0 flex-1">
                      <strong className="block text-sm text-[#173b2b]">
                        {method.title}
                      </strong>

                      <small className="mt-1 block text-xs text-gray-500">
                        {method.detail}
                      </small>
                    </span>

                    {method.recommended && (
                      <span className="rounded-full bg-[#e8f2e6] px-2 py-1 text-[10px] font-bold text-green-800">
                        Recommended
                      </span>
                    )}
                  </button>
                );
              })}
            </div>
          </div>

          {/* RAZORPAY */}

          <div className="mb-8">
            <h2 className="mb-5 flex items-center gap-3 text-lg font-bold text-[#031e13]">
              <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#031e13] text-sm text-[#d4af37]">
                3
              </span>
              Pay Securely with Razorpay
            </h2>

            <div className="flex flex-col gap-5 rounded-xl border border-[#e9e3d3] bg-[#fcfaf4] p-5 sm:flex-row sm:items-center">
              <div className="flex h-28 w-full shrink-0 flex-col items-center justify-center rounded-xl border border-dashed border-[#c6b98d] bg-white sm:w-32">
                <span className="text-4xl font-bold text-[#07583f]">
                  R
                </span>

                <small className="mt-2 text-[10px] tracking-widest text-gray-500">
                  SECURE CHECKOUT
                </small>
              </div>

              <div className="flex-1">
                <h3 className="font-bold text-[#173b2b]">
                  Fast & Secure Checkout
                </h3>

                <p className="my-2 text-xs leading-6 text-gray-500">
                  Continue to Razorpay to pay using UPI, cards,
                  net banking or supported wallets.
                </p>

                <button
                  type="button"
                  onClick={handlePayment}
                  disabled={busy || paymentSuccess || amount <= 0}
                  className="flex w-full items-center justify-center gap-2 rounded-lg border border-[#d4af37] bg-[#031e13] px-6 py-3.5 font-bold text-white transition hover:bg-[#07583f] disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto"
                >
                  {redirecting ? (
                    <>
                      <FaSpinner className="animate-spin text-sm text-[#ebd082]" />
                      <span>Redirecting to Receipt...</span>
                    </>
                  ) : busy ? (
                    <>
                      <FaSpinner className="animate-spin text-sm text-[#ebd082]" />
                      <span>Please wait...</span>
                    </>
                  ) : paymentSuccess ? (
                    "Payment Completed"
                  ) : (
                    `Pay ${amountLabel}`
                  )}

                  {!busy && !paymentSuccess && <FaArrowRight />}
                </button>
              </div>
            </div>
          </div>

          {/* MESSAGE */}

          {message && (
            <div
              role="status"
              className={`mb-5 rounded-lg border p-4 text-sm ${
                paymentSuccess
                  ? "border-green-300 bg-green-50 text-green-800"
                  : "border-[#d4af37] bg-[#fcf9ef] text-[#173b2b]"
              }`}
            >
              <div className="flex items-center gap-2.5">
                {redirecting ? (
                  <FaSpinner className="shrink-0 animate-spin text-green-700" />
                ) : (
                  paymentSuccess && <FaCheckCircle className="shrink-0 text-green-700" />
                )}
                <span>{message}</span>
              </div>

              {paymentSuccess && !redirecting && (
                <button
                  type="button"
                  onClick={() =>
                    navigate("/appointment-success", {
                      state: {
                        appointment,
                        paymentSuccess: true,
                      },
                    })
                  }
                  className="mt-4 rounded-lg bg-[#031e13] px-5 py-2 text-white"
                >
                  View Confirmation
                </button>
              )}
            </div>
          )}

          {/* INSTRUCTIONS */}

          <div className="rounded-xl border border-[#e8e1cd] bg-[#fffdf7] p-5">
            <h3 className="mb-4 font-bold text-[#173b2b]">
              ⓘ &nbsp; Important Instructions
            </h3>

            {[
              "Complete your payment in the secure Razorpay checkout.",
              "Do not refresh the page while payment is processing.",
              "Your appointment is confirmed only after server-side verification.",
            ].map((item, index) => (
              <p
                key={index}
                className="mb-3 flex gap-2 text-xs leading-5 text-gray-600 last:mb-0"
              >
                <span className="font-bold text-green-700">✓</span>
                {item}
              </p>
            ))}
          </div>

          {/* SECURITY FOOTER */}

          <div className="mt-6 flex items-center gap-3 border-t border-[#eee9dc] pt-5">
            <FaLock className="text-2xl text-[#a47e17]" />

            <div>
              <h4 className="text-sm font-bold text-[#173b2b]">
                100% Secure Payments
              </h4>

              <p className="mt-1 text-xs text-gray-500">
                Payment verification is handled securely on our server.
              </p>
            </div>
          </div>
        </section>

        {/* RIGHT SUMMARY */}

        <aside className="overflow-hidden rounded-2xl border border-[#e9e3d3] bg-white shadow-xl shadow-[#031e13]/5">
          <div className="bg-[#031e13] p-6 text-white">
            <h2 className="font-serif text-2xl font-bold">
              Order Summary
            </h2>

            <p className="mt-2 text-xs text-white/60">
              Check your order details before making payment.
            </p>
          </div>

          <div className="p-5 md:p-6">
            {[
              {
                icon: FaUser,
                title: "Service",
                value: service,
              },
              {
                icon: FaMosque,
                title: "Mode",
                value: mode,
              },
              {
                icon: FaCalendarAlt,
                title: "Date & Time",
                value: `${date} | ${time}`,
              },
              {
                icon: FaClock,
                title: "Duration",
                value: duration,
              },
            ].map((item, index) => {
              const Icon = item.icon;

              return (
                <div
                  key={index}
                  className="mb-5 flex gap-3 border-b border-[#eee9dc] pb-5"
                >
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#edf3ed] text-lg text-[#145638]">
                    <Icon />
                  </span>

                  <div className="min-w-0">
                    <p className="text-xs text-gray-400">
                      {item.title}
                    </p>

                    <p className="mt-1 break-words text-sm font-semibold text-[#173b2b]">
                      {item.value}
                    </p>
                  </div>
                </div>
              );
            })}

            {/* PRICE BREAKDOWN */}

            <div className="space-y-4 border-b border-[#eee9dc] pb-5">
              <div className="flex justify-between text-sm">
                <span className="text-gray-500">Subtotal</span>
                <strong>{amountLabel}</strong>
              </div>

              <div className="flex justify-between text-sm">
                <span className="text-gray-500">Discount</span>
                <strong>− ₹0</strong>
              </div>
            </div>

            {/* TOTAL */}

            <div className="flex items-center justify-between py-6">
              <strong className="text-[#173b2b]">
                Total Amount
              </strong>

              <strong className="text-2xl text-[#a47e17]">
                {amountLabel}
              </strong>
            </div>

            {/* HELP */}

            <div className="rounded-xl bg-[#f1f5ee] p-5">
              <h3 className="font-bold text-[#173b2b]">
                <FaPhoneAlt className="mr-2 inline" />
                Need Help?
              </h3>

              <p className="my-3 text-xs leading-6 text-gray-500">
                If you face any issue during payment, feel free
                to contact us.
              </p>

              <div className="space-y-3 text-xs text-[#315c43]">
                <p>
                  <FaPhoneAlt className="mr-2 inline" />
                  +91 98765-43210
                </p>

                <p>
                  <FaEnvelope className="mr-2 inline" />
                  info@yourdomain.com
                </p>

                <p>
                  <FaClock className="mr-2 inline" />
                  Mon to Sun: 9 AM to 9 PM
                </p>
              </div>
            </div>

            {/* QUOTE */}

            <div className="mt-7 text-center">
              <p className="font-serif text-base italic leading-7 text-[#927426]">
                “May your journey towards
                <br />
                knowledge be blessed.”
              </p>

              <div className="mt-5 text-2xl tracking-[8px] text-[#d4af37]">
                ☾ ♜ ♜ ♜ ☾
              </div>
            </div>
          </div>
        </aside>
      </div>
    </main>
  );
}