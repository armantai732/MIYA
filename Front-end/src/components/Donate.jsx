import React, { useState, useEffect, useMemo, useCallback } from "react";
import {
  FaHeart,
  FaSearch,
  FaSyncAlt,
  FaPhoneAlt,
  FaEnvelope,
  FaRupeeSign,
  FaUserSecret,
  FaEye,
  FaTimes,
  FaBan,
  FaCheckCircle,
  FaHourglassHalf,
} from "react-icons/fa";
import { getAllDonations } from "../api/api";

const formatDate = (dateString) => {
  if (!dateString) return "-";
  return new Date(dateString).toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
};

const CAUSE_LABELS = {
  sadaqah: "General Sadaqah & Welfare",
  masjid: "Mosque & Spiritual Center",
  education: "Knowledge & Youth Education",
  food: "Food & Medical Support",
};

const paymentBadgeStyles = {
  Paid: "bg-emerald-100 text-emerald-700 border-emerald-200",
  Completed: "bg-emerald-100 text-emerald-700 border-emerald-200",
  Success: "bg-emerald-100 text-emerald-700 border-emerald-200",
  Pending: "bg-amber-100 text-amber-700 border-amber-200",
  Failed: "bg-red-100 text-red-700 border-red-200",
};

function DonationsSection() {
  const [donations, setDonations] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [query, setQuery] = useState("");
  const [frequencyFilter, setFrequencyFilter] = useState("All");
  const [causeFilter, setCauseFilter] = useState("All");
  const [selectedDonation, setSelectedDonation] = useState(null);

  const fetchDonations = useCallback(async () => {
    setLoading(true);
    setError("");
    try {
      const data = await getAllDonations();
      const list = Array.isArray(data)
        ? data
        : data.donations || data.data || [];
      setDonations(list);
    } catch (err) {
      setError(err.message || "Failed to load donations");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchDonations();
  }, [fetchDonations]);

  const filteredDonations = useMemo(() => {
    const q = query.trim().toLowerCase();
    return donations.filter((item) => {
      const donorName = item.isAnonymous
        ? "Anonymous Donor"
        : item.fullName || item.donorName || "";
      const causeName = CAUSE_LABELS[item.cause] || item.cause || "";

      const matchesQuery =
        !q ||
        donorName.toLowerCase().includes(q) ||
        (item.fullName || "").toLowerCase().includes(q) ||
        (item.mobileNumber || "").includes(q) ||
        (item.email || "").toLowerCase().includes(q) ||
        causeName.toLowerCase().includes(q) ||
        (item.razorpayPaymentId || item.receiptId || "")
          .toLowerCase()
          .includes(q);

      const matchesFrequency =
        frequencyFilter === "All" ||
        (item.frequency || "One-Time") === frequencyFilter;

      const matchesCause =
        causeFilter === "All" || (item.cause || "sadaqah") === causeFilter;

      return matchesQuery && matchesFrequency && matchesCause;
    });
  }, [donations, query, frequencyFilter, causeFilter]);

  const stats = useMemo(() => {
    const totalCount = donations.length;
    const totalAmount = donations.reduce(
      (sum, d) => sum + (Number(d.amount) || 0),
      0
    );
    const monthlyCount = donations.filter(
      (d) => d.frequency === "Monthly"
    ).length;
    const oneTimeCount = donations.filter(
      (d) => (d.frequency || "One-Time") === "One-Time"
    ).length;

    return { totalCount, totalAmount, monthlyCount, oneTimeCount };
  }, [donations]);

  return (
    <main className="flex-1 px-4 lg:px-7 py-5 space-y-5">
      {/* HEADER */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        <div>
          <h1 className="font-serif text-xl sm:text-2xl font-bold text-[#0c3622] flex items-center gap-2">
            <FaHeart className="text-[#0d5c38]" />
            <span>Donations Management</span>
          </h1>
          <p className="text-xs sm:text-sm text-stone-600">
            See who donated, how much they contributed, and payment details.
          </p>
        </div>

        <button
          type="button"
          onClick={fetchDonations}
          disabled={loading}
          className="inline-flex items-center gap-2 self-start sm:self-auto rounded-lg border border-[#083c25]/25 bg-white px-3.5 py-2 text-xs font-semibold text-[#083c25] hover:bg-[#083c25] hover:text-[#ebd082] disabled:opacity-50 transition"
        >
          <FaSyncAlt className={loading ? "animate-spin" : ""} />
          <span>Refresh</span>
        </button>
      </div>

      {/* SUMMARY CARDS */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
        <div className="rounded-xl bg-[#fcfbf7] border border-stone-200/80 p-3.5 shadow-2xs flex items-center gap-3">
          <div className="h-10 w-10 rounded-lg bg-emerald-100 flex items-center justify-center text-[#0d5c38]">
            <FaRupeeSign />
          </div>
          <div>
            <p className="text-lg font-bold text-[#0f2e1e]">
              ₹{stats.totalAmount.toLocaleString("en-IN")}
            </p>
            <p className="text-[11px] text-stone-500">Total Donated</p>
          </div>
        </div>

        <div className="rounded-xl bg-[#fcfbf7] border border-stone-200/80 p-3.5 shadow-2xs flex items-center gap-3">
          <div className="h-10 w-10 rounded-lg bg-amber-100 flex items-center justify-center text-[#b3861b]">
            <FaHeart />
          </div>
          <div>
            <p className="text-lg font-bold text-[#0f2e1e]">{stats.totalCount}</p>
            <p className="text-[11px] text-stone-500">Total Donations</p>
          </div>
        </div>

        <div className="rounded-xl bg-[#fcfbf7] border border-stone-200/80 p-3.5 shadow-2xs flex items-center gap-3">
          <div className="h-10 w-10 rounded-lg bg-emerald-100 flex items-center justify-center text-emerald-700">
            <FaCheckCircle />
          </div>
          <div>
            <p className="text-lg font-bold text-[#0f2e1e]">
              {stats.oneTimeCount}
            </p>
            <p className="text-[11px] text-stone-500">One-Time</p>
          </div>
        </div>

        <div className="rounded-xl bg-[#fcfbf7] border border-stone-200/80 p-3.5 shadow-2xs flex items-center gap-3">
          <div className="h-10 w-10 rounded-lg bg-amber-100 flex items-center justify-center text-amber-700">
            <FaHourglassHalf />
          </div>
          <div>
            <p className="text-lg font-bold text-[#0f2e1e]">
              {stats.monthlyCount}
            </p>
            <p className="text-[11px] text-stone-500">Monthly</p>
          </div>
        </div>
      </div>

      {/* SEARCH & FILTERS */}
      <div className="rounded-xl bg-[#fcfbf7] border border-stone-200/80 p-3.5 shadow-2xs flex flex-wrap items-center gap-2.5">
        <div className="relative flex-1 min-w-[200px]">
          <FaSearch className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-xs text-stone-400" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search donor name, mobile, email, cause..."
            className="w-full rounded-lg border border-stone-200 bg-white py-2 pl-8 pr-3 text-xs sm:text-sm text-stone-700 focus:border-[#083c25] focus:outline-none"
          />
        </div>

        <select
          value={frequencyFilter}
          onChange={(e) => setFrequencyFilter(e.target.value)}
          className="rounded-lg border border-stone-200 bg-white px-3 py-2 text-xs sm:text-sm text-stone-700 focus:border-[#083c25] focus:outline-none"
        >
          <option value="All">All Frequency</option>
          <option value="One-Time">One-Time</option>
          <option value="Monthly">Monthly</option>
        </select>

        <select
          value={causeFilter}
          onChange={(e) => setCauseFilter(e.target.value)}
          className="rounded-lg border border-stone-200 bg-white px-3 py-2 text-xs sm:text-sm text-stone-700 focus:border-[#083c25] focus:outline-none"
        >
          <option value="All">All Causes</option>
          <option value="sadaqah">General Sadaqah &amp; Welfare</option>
          <option value="masjid">Mosque &amp; Spiritual Center</option>
          <option value="education">Knowledge &amp; Youth Education</option>
          <option value="food">Food &amp; Medical Support</option>
        </select>
      </div>

      {/* ERROR BANNER */}
      {error && (
        <div className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-xs sm:text-sm text-red-700 flex items-center justify-between gap-3">
          <span>{error}</span>
          <button
            type="button"
            onClick={fetchDonations}
            className="font-semibold underline hover:text-red-900"
          >
            Try Again
          </button>
        </div>
      )}

      {/* DONATIONS TABLE */}
      <div className="rounded-xl bg-[#fcfbf7] border border-stone-200/80 p-4 shadow-2xs">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-stone-200/80 text-xs text-stone-500">
                <th className="py-2.5 pr-3 font-semibold">Donor</th>
                <th className="py-2.5 pr-3 font-semibold">Amount</th>
                <th className="py-2.5 pr-3 font-semibold">Cause &amp; Type</th>
                <th className="py-2.5 pr-3 font-semibold">Date</th>
                <th className="py-2.5 pr-3 font-semibold">Status</th>
                <th className="py-2.5 text-right font-semibold">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-stone-100 text-xs sm:text-sm">
              {loading ? (
                <tr>
                  <td colSpan={6} className="py-8 text-center text-stone-500">
                    Loading donations...
                  </td>
                </tr>
              ) : (
                filteredDonations.map((item, idx) => {
                  const displayName = item.isAnonymous
                    ? "Anonymous Donor"
                    : item.fullName || item.donorName || "Donor";
                  const payStatus =
                    item.paymentStatus || item.status || "Paid";

                  return (
                    <tr
                      key={item._id || item.id || idx}
                      className="hover:bg-stone-50/80 align-top"
                    >
                      {/* Donor */}
                      <td className="py-3 pr-3 whitespace-nowrap">
                        <p className="font-semibold text-stone-800 flex items-center gap-1.5">
                          {item.isAnonymous && (
                            <FaUserSecret className="text-stone-500 text-xs" />
                          )}
                          <span>{displayName}</span>
                        </p>
                        {item.phone && (
                          <p className="text-[11px] text-stone-500 flex items-center gap-1 mt-0.5">
                            <FaPhoneAlt className="text-[9px]" />
                            {item.phone}
                          </p>
                        )}
                      </td>

                      {/* Amount */}
                      <td className="py-3 pr-3 whitespace-nowrap">
                        <span className="font-bold text-[#0c3622] text-sm">
                          ₹{(Number(item.amount) || 0).toLocaleString("en-IN")}
                        </span>
                      </td>

                      {/* Cause & Type */}
                      <td className="py-3 pr-3 whitespace-nowrap">
                        <p className="font-medium text-stone-800">
                          {CAUSE_LABELS[item.cause] ||
                            item.cause ||
                            "General Sadaqah"}
                        </p>
                        <p className="text-[11px] text-stone-500 mt-0.5">
                          {item.frequency || "One-Time"}
                        </p>
                      </td>

                      {/* Date */}
                      <td className="py-3 pr-3 whitespace-nowrap text-stone-600">
                        {formatDate(item.createdAt || item.date)}
                      </td>

                      {/* Payment Status */}
                      <td className="py-3 pr-3 whitespace-nowrap">
                        <span
                          className={`inline-block rounded-full border px-2.5 py-0.5 text-xs font-semibold ${
                            paymentBadgeStyles[payStatus] ||
                            "bg-emerald-100 text-emerald-700 border-emerald-200"
                          }`}
                        >
                          {payStatus}
                        </span>
                      </td>

                      {/* Action */}
                      <td className="py-3 text-right whitespace-nowrap">
                        <button
                          type="button"
                          onClick={() => setSelectedDonation(item)}
                          className="inline-flex items-center gap-1.5 rounded-lg border border-[#083c25]/25 bg-white px-2.5 py-1.5 text-xs font-semibold text-[#083c25] hover:bg-[#083c25] hover:text-[#ebd082] transition"
                        >
                          <FaEye />
                          <span>View</span>
                        </button>
                      </td>
                    </tr>
                  );
                })
              )}

              {!loading && filteredDonations.length === 0 && (
                <tr>
                  <td colSpan={6} className="py-8 text-center text-stone-500">
                    <span className="inline-flex items-center gap-2">
                      <FaBan />
                      No donations found.
                    </span>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* DONATION DETAILS MODAL */}
      {selectedDonation && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-xs"
          onClick={() => setSelectedDonation(null)}
        >
          <div
            className="w-full max-w-md rounded-2xl border border-[#d4af37]/40 bg-[#fcfbf7] p-5 sm:p-6 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-3 border-b border-stone-200 pb-3">
              <div>
                <h2 className="font-serif text-xl font-bold text-[#0c3622]">
                  {selectedDonation.isAnonymous
                    ? "Anonymous Donor"
                    : selectedDonation.fullName ||
                      selectedDonation.donorName ||
                      "Donor"}
                </h2>
                <p className="text-xs text-stone-500">
                  {CAUSE_LABELS[selectedDonation.cause] ||
                    selectedDonation.cause ||
                    "General Sadaqah"}{" "}
                  • {selectedDonation.frequency || "One-Time"}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setSelectedDonation(null)}
                aria-label="Close modal"
                className="rounded-lg p-1.5 text-stone-500 hover:bg-stone-200/70"
              >
                <FaTimes />
              </button>
            </div>

            <div className="mt-4 space-y-3 text-xs sm:text-sm">
              <div className="rounded-xl bg-[#031e13] text-[#fff8e7] p-4 flex items-center justify-between">
                <span className="text-xs text-emerald-100/80">
                  Donated Amount
                </span>
                <span className="font-serif text-2xl font-bold text-[#ebd082]">
                  ₹
                  {(Number(selectedDonation.amount) || 0).toLocaleString(
                    "en-IN"
                  )}
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="rounded-lg bg-white border border-stone-200/80 p-3">
                  <p className="text-[11px] text-stone-500 flex items-center gap-1">
                    <FaPhoneAlt className="text-[10px]" /> Mobile Number
                  </p>
                  <p className="font-semibold text-stone-800 mt-0.5">
                    {selectedDonation.mobileNumber || "-"}
                  </p>
                </div>

                <div className="rounded-lg bg-white border border-stone-200/80 p-3">
                  <p className="text-[11px] text-stone-500 flex items-center gap-1">
                    <FaEnvelope className="text-[10px]" /> Email
                  </p>
                  <p className="font-semibold text-stone-800 mt-0.5 truncate">
                    {selectedDonation.email || "Not provided"}
                  </p>
                </div>
              </div>

              <div className="rounded-lg bg-[#f4f2ea] border border-stone-200/80 p-3 text-[11px] space-y-1 text-stone-600">
                {selectedDonation.fullName && selectedDonation.isAnonymous && (
                  <p>
                    <span className="font-semibold text-stone-800">
                      Actual Name (Admin):
                    </span>{" "}
                    {selectedDonation.fullName}
                  </p>
                )}
                <p>
                  <span className="font-semibold text-stone-800">Date:</span>{" "}
                  {formatDate(
                    selectedDonation.createdAt || selectedDonation.date
                  )}
                </p>
                <p>
                  <span className="font-semibold text-stone-800">
                    Payment ID:
                  </span>{" "}
                  {selectedDonation.razorpayPaymentId ||
                    selectedDonation.receiptId ||
                    "-"}
                </p>
              </div>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}

export default DonationsSection;