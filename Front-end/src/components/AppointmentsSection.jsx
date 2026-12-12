import React, { useState, useEffect, useMemo, useCallback } from "react";
import {
  FaCalendarAlt,
  FaSearch,
  FaEye,
  FaTimes,
  FaPhoneAlt,
  FaEnvelope,
  FaClock,
  FaRupeeSign,
  FaCheckCircle,
  FaHourglassHalf,
  FaVideo,
  FaMapMarkerAlt,
  FaReceipt,
  FaBan,
  FaSyncAlt,
} from "react-icons/fa";
import { getAllAppointments, updateAppointmentStatus } from "../api/api";

const formatDate = (dateString) => {
  if (!dateString) return "-";
  return new Date(dateString).toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
};

const statusBadgeStyles = {
  Pending: "bg-amber-100 text-amber-700 border-amber-200",
  Confirmed: "bg-emerald-100 text-emerald-700 border-emerald-200",
  Completed: "bg-sky-100 text-sky-700 border-sky-200",
  Cancelled: "bg-red-100 text-red-700 border-red-200",
};

const paymentBadgeStyles = {
  Pending: "bg-amber-50 text-amber-700 border-amber-200",
  Paid: "bg-emerald-50 text-emerald-700 border-emerald-200",
  Failed: "bg-red-50 text-red-700 border-red-200",
};

function AppointmentsSection() {
  const [appointments, setAppointments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [updatingId, setUpdatingId] = useState(null);
  const [error, setError] = useState("");
  const [query, setQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [paymentFilter, setPaymentFilter] = useState("All");
  const [modeFilter, setModeFilter] = useState("All");
  const [selectedAppointment, setSelectedAppointment] = useState(null);

  const fetchAppointments = useCallback(async () => {
    setLoading(true);
    setError("");
    try {
      const data = await getAllAppointments();
      const list = Array.isArray(data)
        ? data
        : data.appointments || data.data || [];
      setAppointments(list);
    } catch (err) {
      setError(err.message || "Failed to load appointments");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchAppointments();
  }, [fetchAppointments]);

  // Update appointment status via API
  const handleStatusChange = async (id, newStatus) => {
    const previousAppointment = appointments.find((apt) => apt._id === id);
    const previousStatus = previousAppointment?.status;

    setError("");
    setUpdatingId(id);

    // Optimistic UI update
    setAppointments((prev) =>
      prev.map((apt) => (apt._id === id ? { ...apt, status: newStatus } : apt))
    );
    setSelectedAppointment((prev) =>
      prev && prev._id === id ? { ...prev, status: newStatus } : prev
    );

    try {
      const response = await updateAppointmentStatus(id, newStatus);
      const updated = response?.appointment || response?.data;

      if (updated?.status) {
        setAppointments((prev) =>
          prev.map((apt) =>
            apt._id === id ? { ...apt, ...updated, status: updated.status } : apt
          )
        );
        setSelectedAppointment((prev) =>
          prev && prev._id === id
            ? { ...prev, ...updated, status: updated.status }
            : prev
        );
      }
    } catch (err) {
      // Revert on failure
      if (previousStatus) {
        setAppointments((prev) =>
          prev.map((apt) =>
            apt._id === id ? { ...apt, status: previousStatus } : apt
          )
        );
        setSelectedAppointment((prev) =>
          prev && prev._id === id ? { ...prev, status: previousStatus } : prev
        );
      }
      setError(err.message || "Failed to update appointment status");
    } finally {
      setUpdatingId(null);
    }
  };

  // Filtered list
  const filteredAppointments = useMemo(() => {
    const q = query.trim().toLowerCase();
    return appointments.filter((apt) => {
      const matchesQuery =
        !q ||
        (apt.fullName || "").toLowerCase().includes(q) ||
        (apt.mobileNumber || "").includes(q) ||
        (apt.email || "").toLowerCase().includes(q) ||
        (apt.service || "").toLowerCase().includes(q) ||
        (apt.razorpayPaymentId || "").toLowerCase().includes(q);

      const matchesStatus = statusFilter === "All" || apt.status === statusFilter;
      const matchesPayment =
        paymentFilter === "All" || apt.paymentStatus === paymentFilter;
      const matchesMode =
        modeFilter === "All" || apt.consultationMode === modeFilter;

      return matchesQuery && matchesStatus && matchesPayment && matchesMode;
    });
  }, [appointments, query, statusFilter, paymentFilter, modeFilter]);

  // Summary Stats
  const stats = useMemo(() => {
    return {
      total: appointments.length,
      pending: appointments.filter((a) => a.status === "Pending").length,
      confirmed: appointments.filter((a) => a.status === "Confirmed").length,
      paidAmount: appointments
        .filter((a) => a.paymentStatus === "Paid")
        .reduce((sum, a) => sum + (Number(a.amount) || 0), 0),
    };
  }, [appointments]);

  return (
    <main className="flex-1 px-4 lg:px-7 py-5 space-y-5">
      {/* HEADER */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        <div>
          <h1 className="font-serif text-xl sm:text-2xl font-bold text-[#0c3622] flex items-center gap-2">
            <FaCalendarAlt className="text-[#d97706]" />
            <span>Appointments Management</span>
          </h1>
          <p className="text-xs sm:text-sm text-stone-600">
            View bookings, payment status, and update appointment status.
          </p>
        </div>

        <button
          type="button"
          onClick={fetchAppointments}
          disabled={loading}
          className="inline-flex items-center gap-2 self-start sm:self-auto rounded-lg border border-[#083c25]/25 bg-white px-3.5 py-2 text-xs font-semibold text-[#083c25] hover:bg-[#083c25] hover:text-[#ebd082] disabled:opacity-50 transition"
        >
          <FaSyncAlt className={loading ? "animate-spin" : ""} />
          <span>Refresh</span>
        </button>
      </div>

      {/* MINI KPI CARDS */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
        <div className="rounded-xl bg-[#fcfbf7] border border-stone-200/80 p-3.5 shadow-2xs flex items-center gap-3">
          <div className="h-10 w-10 rounded-lg bg-emerald-100 flex items-center justify-center text-[#0d5c38]">
            <FaCalendarAlt />
          </div>
          <div>
            <p className="text-lg font-bold text-[#0f2e1e]">{stats.total}</p>
            <p className="text-[11px] text-stone-500">Total Bookings</p>
          </div>
        </div>

        <div className="rounded-xl bg-[#fcfbf7] border border-stone-200/80 p-3.5 shadow-2xs flex items-center gap-3">
          <div className="h-10 w-10 rounded-lg bg-amber-100 flex items-center justify-center text-amber-700">
            <FaHourglassHalf />
          </div>
          <div>
            <p className="text-lg font-bold text-[#0f2e1e]">{stats.pending}</p>
            <p className="text-[11px] text-stone-500">Pending</p>
          </div>
        </div>

        <div className="rounded-xl bg-[#fcfbf7] border border-stone-200/80 p-3.5 shadow-2xs flex items-center gap-3">
          <div className="h-10 w-10 rounded-lg bg-emerald-100 flex items-center justify-center text-emerald-700">
            <FaCheckCircle />
          </div>
          <div>
            <p className="text-lg font-bold text-[#0f2e1e]">{stats.confirmed}</p>
            <p className="text-[11px] text-stone-500">Confirmed</p>
          </div>
        </div>

        <div className="rounded-xl bg-[#fcfbf7] border border-stone-200/80 p-3.5 shadow-2xs flex items-center gap-3">
          <div className="h-10 w-10 rounded-lg bg-amber-100 flex items-center justify-center text-[#b3861b]">
            <FaRupeeSign />
          </div>
          <div>
            <p className="text-lg font-bold text-[#0f2e1e]">
              ₹{stats.paidAmount.toLocaleString("en-IN")}
            </p>
            <p className="text-[11px] text-stone-500">Paid Revenue</p>
          </div>
        </div>
      </div>

      {/* SEARCH & FILTERS BAR */}
      <div className="rounded-xl bg-[#fcfbf7] border border-stone-200/80 p-3.5 shadow-2xs flex flex-wrap items-center gap-2.5">
        <div className="relative flex-1 min-w-[200px]">
          <FaSearch className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-xs text-stone-400" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search name, mobile, service, payment ID..."
            className="w-full rounded-lg border border-stone-200 bg-white py-2 pl-8 pr-3 text-xs sm:text-sm text-stone-700 focus:border-[#083c25] focus:outline-none"
          />
        </div>

        <select
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
          className="rounded-lg border border-stone-200 bg-white px-3 py-2 text-xs sm:text-sm text-stone-700 focus:border-[#083c25] focus:outline-none"
        >
          <option value="All">All Status</option>
          <option value="Pending">Pending</option>
          <option value="Confirmed">Confirmed</option>
          <option value="Completed">Completed</option>
          <option value="Cancelled">Cancelled</option>
        </select>

        <select
          value={paymentFilter}
          onChange={(e) => setPaymentFilter(e.target.value)}
          className="rounded-lg border border-stone-200 bg-white px-3 py-2 text-xs sm:text-sm text-stone-700 focus:border-[#083c25] focus:outline-none"
        >
          <option value="All">All Payments</option>
          <option value="Paid">Paid</option>
          <option value="Pending">Pending</option>
          <option value="Failed">Failed</option>
        </select>

        <select
          value={modeFilter}
          onChange={(e) => setModeFilter(e.target.value)}
          className="rounded-lg border border-stone-200 bg-white px-3 py-2 text-xs sm:text-sm text-stone-700 focus:border-[#083c25] focus:outline-none"
        >
          <option value="All">All Modes</option>
          <option value="In Person">In Person</option>
          <option value="Online">Online</option>
        </select>
      </div>

      {/* ERROR BANNER */}
      {error && (
        <div className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-xs sm:text-sm text-red-700 flex items-center justify-between gap-3">
          <span>{error}</span>
          <button
            type="button"
            onClick={() => setError("")}
            className="font-semibold underline hover:text-red-900"
          >
            Dismiss
          </button>
        </div>
      )}

      {/* APPOINTMENTS TABLE */}
      <div className="rounded-xl bg-[#fcfbf7] border border-stone-200/80 p-4 shadow-2xs">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-stone-200/80 text-xs text-stone-500">
                <th className="py-2.5 pr-3 font-semibold">Client</th>
                <th className="py-2.5 pr-3 font-semibold">Service &amp; Mode</th>
                <th className="py-2.5 pr-3 font-semibold">Date &amp; Slot</th>
                <th className="py-2.5 pr-3 font-semibold">Payment</th>
                <th className="py-2.5 pr-3 font-semibold">Status</th>
                <th className="py-2.5 text-right font-semibold">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-stone-100 text-xs sm:text-sm">
              {loading ? (
                <tr>
                  <td colSpan={6} className="py-8 text-center text-stone-500">
                    Loading appointments...
                  </td>
                </tr>
              ) : (
                filteredAppointments.map((apt) => (
                  <tr key={apt._id} className="hover:bg-stone-50/80 align-top">
                    {/* Client */}
                    <td className="py-3 pr-3 whitespace-nowrap">
                      <p className="font-semibold text-stone-800">
                        {apt.fullName}
                      </p>
                      <p className="text-[11px] text-stone-500 flex items-center gap-1 mt-0.5">
                        <FaPhoneAlt className="text-[9px]" />
                        {apt.mobileNumber}
                      </p>
                    </td>

                    {/* Service & Mode */}
                    <td className="py-3 pr-3 whitespace-nowrap">
                      <p className="font-medium text-stone-800">{apt.service}</p>
                      <span className="mt-0.5 inline-flex items-center gap-1 text-[11px] text-stone-500">
                        {apt.consultationMode === "Online" ? (
                          <FaVideo className="text-[10px] text-sky-600" />
                        ) : (
                          <FaMapMarkerAlt className="text-[10px] text-emerald-700" />
                        )}
                        {apt.consultationMode}
                      </span>
                    </td>

                    {/* Date & Slot */}
                    <td className="py-3 pr-3 whitespace-nowrap">
                      <p className="font-medium text-stone-700">
                        {formatDate(apt.date)}
                      </p>
                      <p className="text-[11px] text-stone-500 flex items-center gap-1 mt-0.5">
                        <FaClock className="text-[9px]" />
                        {apt.timeSlot}
                      </p>
                    </td>

                    {/* Payment */}
                    <td className="py-3 pr-3 whitespace-nowrap">
                      <p className="font-semibold text-stone-800">
                        ₹{apt.amount || 0}
                      </p>
                      <span
                        className={`mt-0.5 inline-block rounded-full border px-2 py-0.5 text-[10px] font-semibold ${
                          paymentBadgeStyles[apt.paymentStatus] ||
                          "bg-stone-100 text-stone-600 border-stone-200"
                        }`}
                      >
                        {apt.paymentStatus}
                      </span>
                    </td>

                    {/* Status Dropdown */}
                    <td className="py-3 pr-3 whitespace-nowrap">
                      <select
                        value={apt.status}
                        disabled={updatingId === apt._id}
                        onChange={(e) =>
                          handleStatusChange(apt._id, e.target.value)
                        }
                        className={`rounded-full border px-2.5 py-1 text-xs font-semibold focus:outline-none cursor-pointer disabled:opacity-60 ${
                          statusBadgeStyles[apt.status] ||
                          "bg-stone-100 text-stone-700 border-stone-200"
                        }`}
                      >
                        <option value="Pending">Pending</option>
                        <option value="Confirmed">Confirmed</option>
                        <option value="Completed">Completed</option>
                        <option value="Cancelled">Cancelled</option>
                      </select>
                    </td>

                    {/* Action */}
                    <td className="py-3 text-right whitespace-nowrap">
                      <button
                        type="button"
                        onClick={() => setSelectedAppointment(apt)}
                        className="inline-flex items-center gap-1.5 rounded-lg border border-[#083c25]/25 bg-white px-2.5 py-1.5 text-xs font-semibold text-[#083c25] hover:bg-[#083c25] hover:text-[#ebd082] transition"
                      >
                        <FaEye />
                        <span>View</span>
                      </button>
                    </td>
                  </tr>
                ))
              )}

              {!loading && filteredAppointments.length === 0 && (
                <tr>
                  <td colSpan={6} className="py-8 text-center text-stone-500">
                    <span className="inline-flex items-center gap-2">
                      <FaBan />
                      No appointments found.
                    </span>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* APPOINTMENT DETAILS MODAL */}
      {selectedAppointment && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-xs"
          onClick={() => setSelectedAppointment(null)}
        >
          <div
            className="w-full max-w-lg rounded-2xl border border-[#d4af37]/40 bg-[#fcfbf7] p-5 sm:p-6 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal Header */}
            <div className="flex items-start justify-between gap-3 border-b border-stone-200 pb-3">
              <div>
                <h2 className="font-serif text-xl font-bold text-[#0c3622]">
                  {selectedAppointment.fullName}
                </h2>
                <p className="text-xs text-stone-500">
                  {selectedAppointment.service} •{" "}
                  {selectedAppointment.consultationMode}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setSelectedAppointment(null)}
                aria-label="Close modal"
                className="rounded-lg p-1.5 text-stone-500 hover:bg-stone-200/70"
              >
                <FaTimes />
              </button>
            </div>

            {/* Modal Body */}
            <div className="mt-4 space-y-3 text-xs sm:text-sm">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="rounded-lg bg-white border border-stone-200/80 p-3">
                  <p className="text-[11px] text-stone-500 flex items-center gap-1">
                    <FaPhoneAlt className="text-[10px]" /> Mobile Number
                  </p>
                  <p className="font-semibold text-stone-800 mt-0.5">
                    {selectedAppointment.mobileNumber}
                  </p>
                </div>

                <div className="rounded-lg bg-white border border-stone-200/80 p-3">
                  <p className="text-[11px] text-stone-500 flex items-center gap-1">
                    <FaEnvelope className="text-[10px]" /> Email
                  </p>
                  <p className="font-semibold text-stone-800 mt-0.5 truncate">
                    {selectedAppointment.email || "Not provided"}
                  </p>
                </div>

                <div className="rounded-lg bg-white border border-stone-200/80 p-3">
                  <p className="text-[11px] text-stone-500 flex items-center gap-1">
                    <FaCalendarAlt className="text-[10px]" /> Date &amp; Time Slot
                  </p>
                  <p className="font-semibold text-stone-800 mt-0.5">
                    {formatDate(selectedAppointment.date)} •{" "}
                    {selectedAppointment.timeSlot}
                  </p>
                </div>

                <div className="rounded-lg bg-white border border-stone-200/80 p-3">
                  <p className="text-[11px] text-stone-500 flex items-center gap-1">
                    <FaReceipt className="text-[10px]" /> Payment (
                    {selectedAppointment.paymentMethod})
                  </p>
                  <p className="font-semibold text-stone-800 mt-0.5">
                    ₹{selectedAppointment.amount} —{" "}
                    {selectedAppointment.paymentStatus}
                  </p>
                </div>
              </div>

              {/* Message */}
              <div className="rounded-lg bg-white border border-stone-200/80 p-3">
                <p className="text-[11px] text-stone-500">Message</p>
                <p className="text-stone-700 mt-1 leading-relaxed">
                  {selectedAppointment.message || "No message provided."}
                </p>
              </div>

              {/* Razorpay IDs */}
              <div className="rounded-lg bg-[#f4f2ea] border border-stone-200/80 p-3 text-[11px] space-y-1 text-stone-600">
                <p>
                  <span className="font-semibold text-stone-800">
                    Order ID:
                  </span>{" "}
                  {selectedAppointment.razorpayOrderId || "-"}
                </p>
                <p>
                  <span className="font-semibold text-stone-800">
                    Payment ID:
                  </span>{" "}
                  {selectedAppointment.razorpayPaymentId || "-"}
                </p>
                <p>
                  <span className="font-semibold text-stone-800">
                    Booked On:
                  </span>{" "}
                  {formatDate(selectedAppointment.createdAt)}
                </p>
              </div>

              {/* Quick Status Update */}
              <div className="flex items-center justify-between gap-3 pt-2">
                <span className="text-xs font-semibold text-stone-700">
                  Update Status:
                </span>
                <select
                  value={selectedAppointment.status}
                  disabled={updatingId === selectedAppointment._id}
                  onChange={(e) =>
                    handleStatusChange(selectedAppointment._id, e.target.value)
                  }
                  className={`rounded-lg border px-3 py-1.5 text-xs font-semibold focus:outline-none disabled:opacity-60 ${
                    statusBadgeStyles[selectedAppointment.status]
                  }`}
                >
                  <option value="Pending">Pending</option>
                  <option value="Confirmed">Confirmed</option>
                  <option value="Completed">Completed</option>
                  <option value="Cancelled">Cancelled</option>
                </select>
              </div>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}

export default AppointmentsSection;