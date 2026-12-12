
import React, { useState, useEffect } from "react";

import {
  FaCog,
  FaSave,
  FaUndo,
  FaMosque,
  FaCalendarAlt,
  FaCheckCircle,
  FaPlus,
  FaTrash,
  FaClock,
} from "react-icons/fa";

import {
  getPortalSettings,
  createPortalSettings,
  updatePortalSettings,
  getAppointmentSettings,
  createAppointmentSettings,
  updateAppointmentSettings,
} from "../api/api";

const DEFAULT_PORTAL_SETTINGS = {
  portalName: "Sufi Portal",
  brandSubtitle: "Spiritual Guidance & Hikmat",
  supportEmail: "support@sufiportal.com",
  supportPhone: "9876543210",
  address: "Viramgam, Gujarat, India",
  sidebarQuote: "Spiritual Peace Begins Here...",
};

const DEFAULT_APPOINTMENT_SETTINGS = {
  defaultMode: "In Person",
  autoConfirmPaid: true,
  timeSlots: ["10:00", "11:00", "12:00", "16:00"],
};

// Convert 24-hour time to AM/PM
const formatTime = (time) => {
  if (!time) return "";

  const [hours, minutes] = time.split(":");
  const date = new Date();

  date.setHours(Number(hours), Number(minutes), 0, 0);

  return date.toLocaleTimeString("en-US", {
    hour: "2-digit",
    minute: "2-digit",
    hour12: true,
  });
};

function SettingsSection() {
  const [portalSettings, setPortalSettings] = useState(
    DEFAULT_PORTAL_SETTINGS
  );

  const [appointmentSettings, setAppointmentSettings] = useState(
    DEFAULT_APPOINTMENT_SETTINGS
  );

  const [newTimeSlot, setNewTimeSlot] = useState("");

  const [portalExists, setPortalExists] = useState(false);
  const [appointmentExists, setAppointmentExists] = useState(false);

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  const [savedNotice, setSavedNotice] = useState("");
  const [errorMsg, setErrorMsg] = useState("");

  // ================= LOAD SETTINGS =================
  useEffect(() => {
    const loadSettings = async () => {
      setLoading(true);
      setErrorMsg("");

      try {
        const [portalData, appointmentData] = await Promise.all([
          getPortalSettings(),
          getAppointmentSettings(),
        ]);

        if (portalData.settings) {
          setPortalSettings({
            ...DEFAULT_PORTAL_SETTINGS,
            ...portalData.settings,
          });

          setPortalExists(true);
        } else {
          setPortalSettings(DEFAULT_PORTAL_SETTINGS);
          setPortalExists(false);
        }

        if (appointmentData.settings) {
          setAppointmentSettings({
            ...DEFAULT_APPOINTMENT_SETTINGS,
            ...appointmentData.settings,
          });

          setAppointmentExists(true);
        } else {
          setAppointmentSettings(DEFAULT_APPOINTMENT_SETTINGS);
          setAppointmentExists(false);
        }
      } catch (error) {
        setErrorMsg(error.message || "Failed to load settings.");
      } finally {
        setLoading(false);
      }
    };

    loadSettings();
  }, []);

  // ================= AUTO HIDE SUCCESS =================
  useEffect(() => {
    if (!savedNotice) return;

    const timer = setTimeout(() => {
      setSavedNotice("");
    }, 3000);

    return () => clearTimeout(timer);
  }, [savedNotice]);

  // ================= PORTAL FIELD CHANGE =================
  const handlePortalChange = (field, value) => {
    setPortalSettings((prev) => ({
      ...prev,
      [field]: value,
    }));

    setErrorMsg("");
  };

  // ================= APPOINTMENT FIELD CHANGE =================
  const handleAppointmentChange = (field, value) => {
    setAppointmentSettings((prev) => ({
      ...prev,
      [field]: value,
    }));

    setErrorMsg("");
  };

  // ================= ADD TIME SLOT =================
  const addTimeSlot = () => {
    if (!newTimeSlot) {
      setErrorMsg("Please select a time first.");
      return;
    }

    if (appointmentSettings.timeSlots.includes(newTimeSlot)) {
      setErrorMsg("This time slot already exists.");
      return;
    }

    const updatedSlots = [
      ...appointmentSettings.timeSlots,
      newTimeSlot,
    ].sort();

    setAppointmentSettings((prev) => ({
      ...prev,
      timeSlots: updatedSlots,
    }));

    setNewTimeSlot("");
    setErrorMsg("");
  };

  // ================= EDIT TIME SLOT =================
  const editTimeSlot = (oldTime, newTime) => {
    if (!newTime) return;

    if (
      appointmentSettings.timeSlots.some(
        (slot) => slot !== oldTime && slot === newTime
      )
    ) {
      setErrorMsg("This time slot already exists.");
      return;
    }

    const updatedSlots = appointmentSettings.timeSlots
      .map((slot) => (slot === oldTime ? newTime : slot))
      .sort();

    setAppointmentSettings((prev) => ({
      ...prev,
      timeSlots: updatedSlots,
    }));

    setErrorMsg("");
  };

  // ================= DELETE TIME SLOT =================
  const deleteTimeSlot = (slotToDelete) => {
    if (appointmentSettings.timeSlots.length === 1) {
      setErrorMsg("At least one time slot is required.");
      return;
    }

    setAppointmentSettings((prev) => ({
      ...prev,
      timeSlots: prev.timeSlots.filter(
        (slot) => slot !== slotToDelete
      ),
    }));

    setErrorMsg("");
  };

  // ================= SAVE SETTINGS =================
  const saveSettings = async (
    portalData,
    appointmentData,
    isPortalCreated,
    isAppointmentCreated
  ) => {
    const [portalResponse, appointmentResponse] = await Promise.all([
      isPortalCreated
        ? updatePortalSettings(portalData)
        : createPortalSettings(portalData),

      isAppointmentCreated
        ? updateAppointmentSettings(appointmentData)
        : createAppointmentSettings(appointmentData),
    ]);

    setPortalExists(true);
    setAppointmentExists(true);

    if (portalResponse.settings) {
      setPortalSettings({
        ...DEFAULT_PORTAL_SETTINGS,
        ...portalResponse.settings,
      });
    }

    if (appointmentResponse.settings) {
      setAppointmentSettings({
        ...DEFAULT_APPOINTMENT_SETTINGS,
        ...appointmentResponse.settings,
      });
    }
  };

  const handleSave = async (e) => {
    e.preventDefault();

    setErrorMsg("");
    setSavedNotice("");

    if (!portalSettings.portalName.trim()) {
      setErrorMsg("Portal name is required.");
      return;
    }

    if (
      portalSettings.supportPhone &&
      !/^[0-9]{10}$/.test(portalSettings.supportPhone)
    ) {
      setErrorMsg("Please enter a valid 10-digit support phone number.");
      return;
    }

    if (!appointmentSettings.timeSlots.length) {
      setErrorMsg("At least one appointment time slot is required.");
      return;
    }

    setSaving(true);

    try {
      await saveSettings(
        portalSettings,
        appointmentSettings,
        portalExists,
        appointmentExists
      );

      setSavedNotice("Settings saved successfully.");
    } catch (error) {
      setErrorMsg(error.message || "Could not save settings.");
    } finally {
      setSaving(false);
    }
  };

  // ================= RESET DEFAULT =================
  const handleReset = async () => {
    setSaving(true);
    setErrorMsg("");
    setSavedNotice("");

    try {
      await saveSettings(
        DEFAULT_PORTAL_SETTINGS,
        DEFAULT_APPOINTMENT_SETTINGS,
        portalExists,
        appointmentExists
      );

      setPortalSettings(DEFAULT_PORTAL_SETTINGS);
      setAppointmentSettings(DEFAULT_APPOINTMENT_SETTINGS);
      setNewTimeSlot("");

      setSavedNotice("Default settings restored successfully.");
    } catch (error) {
      setErrorMsg(error.message || "Could not reset settings.");
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <main className="flex-1 px-4 lg:px-7 py-10">
        <div className="text-center text-sm text-stone-600">
          Loading settings...
        </div>
      </main>
    );
  }

  return (
    <main className="flex-1 px-4 lg:px-7 py-5 space-y-5">

      {/* HEADER */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">

        <div>
          <h1 className="font-serif text-xl sm:text-2xl font-bold text-[#0c3622] flex items-center gap-2">
            <FaCog className="text-[#0d5c38]" />
            <span>Admin Settings</span>
          </h1>

          <p className="text-xs sm:text-sm text-stone-600">
            Configure portal details and appointment timings.
          </p>
        </div>

        <div className="flex items-center gap-2.5">

          <button
            type="button"
            onClick={handleReset}
            disabled={saving}
            className="inline-flex items-center gap-1.5 rounded-lg border border-stone-300 bg-white px-3.5 py-2 text-xs font-semibold text-stone-700 hover:bg-stone-100 transition disabled:opacity-60"
          >
            <FaUndo />
            <span>Reset Default</span>
          </button>

          <button
            type="submit"
            form="admin-settings-form"
            disabled={saving}
            className="inline-flex items-center gap-2 rounded-lg bg-[#083c25] hover:bg-[#062d1c] px-4 py-2 text-xs font-semibold text-[#f3c64f] shadow-xs disabled:opacity-60 transition"
          >
            <FaSave />
            <span>{saving ? "Saving..." : "Save Settings"}</span>
          </button>

        </div>
      </div>

      {/* SUCCESS */}
      {savedNotice && (
        <div className="rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-xs sm:text-sm text-emerald-800 flex items-center gap-2">
          <FaCheckCircle className="text-emerald-600 shrink-0" />
          <span>{savedNotice}</span>
        </div>
      )}

      {/* ERROR */}
      {errorMsg && (
        <div className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-xs sm:text-sm text-red-700">
          {errorMsg}
        </div>
      )}

      <form
        id="admin-settings-form"
        onSubmit={handleSave}
        className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start"
      >

        {/* ================= PORTAL & CONTACT DETAILS ================= */}
        <div className="lg:col-span-7">

          <div className="rounded-xl bg-[#fcfbf7] border border-stone-200/80 p-5 shadow-2xs space-y-4">

            <h2 className="font-serif text-base font-bold text-[#0f2e1e] flex items-center gap-2 border-b border-stone-200/70 pb-2.5">
              <FaMosque className="text-[#0d5c38]" />
              <span>Portal & Contact Details</span>
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">

              {/* PORTAL NAME */}
              <div>
                <label className="block text-xs font-semibold text-stone-700 mb-1">
                  Portal Name *
                </label>

                <input
                  type="text"
                  required
                  value={portalSettings.portalName}
                  onChange={(e) =>
                    handlePortalChange("portalName", e.target.value)
                  }
                  className="w-full rounded-lg border border-stone-200 bg-white px-3 py-2 text-xs sm:text-sm text-stone-800 focus:border-[#083c25] focus:outline-none"
                />
              </div>

              {/* BRAND SUBTITLE */}
              <div>
                <label className="block text-xs font-semibold text-stone-700 mb-1">
                  Brand Subtitle
                </label>

                <input
                  type="text"
                  value={portalSettings.brandSubtitle}
                  onChange={(e) =>
                    handlePortalChange("brandSubtitle", e.target.value)
                  }
                  className="w-full rounded-lg border border-stone-200 bg-white px-3 py-2 text-xs sm:text-sm text-stone-800 focus:border-[#083c25] focus:outline-none"
                />
              </div>

              {/* SUPPORT EMAIL */}
              <div>
                <label className="block text-xs font-semibold text-stone-700 mb-1">
                  Support Email
                </label>

                <input
                  type="email"
                  value={portalSettings.supportEmail}
                  onChange={(e) =>
                    handlePortalChange("supportEmail", e.target.value)
                  }
                  className="w-full rounded-lg border border-stone-200 bg-white px-3 py-2 text-xs sm:text-sm text-stone-800 focus:border-[#083c25] focus:outline-none"
                />
              </div>

              {/* SUPPORT PHONE */}
              <div>
                <label className="block text-xs font-semibold text-stone-700 mb-1">
                  Support Phone
                </label>

                <input
                  type="tel"
                  maxLength={10}
                  value={portalSettings.supportPhone}
                  onChange={(e) =>
                    handlePortalChange(
                      "supportPhone",
                      e.target.value.replace(/\D/g, "").slice(0, 10)
                    )
                  }
                  className="w-full rounded-lg border border-stone-200 bg-white px-3 py-2 text-xs sm:text-sm text-stone-800 focus:border-[#083c25] focus:outline-none"
                />
              </div>

            </div>

            {/* ADDRESS */}
            <div>
              <label className="block text-xs font-semibold text-stone-700 mb-1">
                Center / Office Address
              </label>

              <textarea
                rows={2}
                value={portalSettings.address}
                onChange={(e) =>
                  handlePortalChange("address", e.target.value)
                }
                className="w-full rounded-lg border border-stone-200 bg-white px-3 py-2 text-xs sm:text-sm text-stone-800 focus:border-[#083c25] focus:outline-none resize-none"
              />
            </div>

            {/* SIDEBAR QUOTE */}
            <div>
              <label className="block text-xs font-semibold text-stone-700 mb-1">
                Sidebar Bottom Quote
              </label>

              <input
                type="text"
                value={portalSettings.sidebarQuote}
                onChange={(e) =>
                  handlePortalChange("sidebarQuote", e.target.value)
                }
                className="w-full rounded-lg border border-stone-200 bg-white px-3 py-2 text-xs sm:text-sm text-stone-800 focus:border-[#083c25] focus:outline-none"
              />
            </div>

          </div>
        </div>

        {/* ================= APPOINTMENT CONFIGURATION ================= */}
        <div className="lg:col-span-5">

          <div className="rounded-xl bg-[#fcfbf7] border border-stone-200/80 p-5 shadow-2xs space-y-4">

            <h2 className="font-serif text-base font-bold text-[#0f2e1e] flex items-center gap-2 border-b border-stone-200/70 pb-2.5">
              <FaCalendarAlt className="text-[#d97706]" />
              <span>Appointment Configuration</span>
            </h2>

            {/* CONSULTATION MODE */}
            <div>
              <label className="block text-xs font-semibold text-stone-700 mb-1">
                Default Consultation Mode
              </label>

              <select
                value={appointmentSettings.defaultMode}
                onChange={(e) =>
                  handleAppointmentChange("defaultMode", e.target.value)
                }
                className="w-full rounded-lg border border-stone-200 bg-white px-3 py-2 text-xs sm:text-sm text-stone-800 focus:border-[#083c25] focus:outline-none"
              >
                <option value="In Person">In Person</option>
                <option value="Online">Online</option>
              </select>
            </div>

            {/* AUTO CONFIRM */}
            <label className="flex items-center justify-between gap-3 rounded-lg border border-stone-200 bg-white p-3 cursor-pointer">

              <span className="text-xs font-semibold text-stone-700">
                Auto-Confirm on Paid Payment
              </span>

              <input
                type="checkbox"
                checked={appointmentSettings.autoConfirmPaid}
                onChange={(e) =>
                  handleAppointmentChange(
                    "autoConfirmPaid",
                    e.target.checked
                  )
                }
                className="h-4 w-4 accent-[#083c25]"
              />

            </label>

            {/* TIME SLOTS */}
            <div className="space-y-3">

              <div>
                <label className="block text-xs font-semibold text-stone-700 mb-2">
                  Active Appointment Time Slots
                </label>

                <p className="text-[11px] text-stone-500">
                  Add, edit or remove available appointment timings.
                </p>
              </div>

              {/* EXISTING SLOTS */}
              <div className="space-y-2">

                {appointmentSettings.timeSlots.map((slot) => (

                  <div
                    key={slot}
                    className="flex items-center gap-2 rounded-lg border border-stone-200 bg-white p-2.5"
                  >

                    <FaClock className="text-[#0d5c38] shrink-0" />

                    <div className="flex-1 min-w-0">

                      <input
                        type="time"
                        value={slot}
                        onChange={(e) =>
                          editTimeSlot(slot, e.target.value)
                        }
                        className="w-full bg-transparent text-xs sm:text-sm text-stone-800 outline-none"
                      />

                      <p className="text-[10px] text-stone-500 mt-0.5">
                        {formatTime(slot)}
                      </p>

                    </div>

                    <button
                      type="button"
                      onClick={() => deleteTimeSlot(slot)}
                      disabled={appointmentSettings.timeSlots.length === 1}
                      title="Delete time slot"
                      className="flex h-8 w-8 items-center justify-center rounded-lg text-red-500 hover:bg-red-50 disabled:opacity-30 disabled:cursor-not-allowed"
                    >
                      <FaTrash size={12} />
                    </button>

                  </div>

                ))}

              </div>

              {/* ADD NEW SLOT */}
              <div className="rounded-lg border border-dashed border-stone-300 bg-white p-3 space-y-2">

                <label className="block text-xs font-semibold text-stone-700">
                  Add New Time
                </label>

                <div className="flex gap-2">

                  <input
                    type="time"
                    value={newTimeSlot}
                    onChange={(e) => {
                      setNewTimeSlot(e.target.value);
                      setErrorMsg("");
                    }}
                    className="flex-1 min-w-0 rounded-lg border border-stone-200 bg-white px-3 py-2 text-xs sm:text-sm text-stone-800 focus:border-[#083c25] focus:outline-none"
                  />

                  <button
                    type="button"
                    onClick={addTimeSlot}
                    className="inline-flex items-center justify-center gap-1.5 rounded-lg bg-[#083c25] hover:bg-[#062d1c] px-3 py-2 text-xs font-semibold text-[#f3c64f] transition"
                  >
                    <FaPlus />
                    Add
                  </button>

                </div>

              </div>

              <p className="text-[11px] text-stone-500">
                {appointmentSettings.timeSlots.length} active time slot(s).
                Save Settings to apply changes.
              </p>

            </div>

          </div>
        </div>

      </form>
    </main>
  );
}

export default SettingsSection;