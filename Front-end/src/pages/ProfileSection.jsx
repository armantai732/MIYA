
import React, { useState, useEffect } from "react";

import {
    FaUserCircle,
    FaSave,
    FaKey,
    FaEnvelope,
    FaPhoneAlt,
    FaMapMarkerAlt,
    FaShieldAlt,
    FaCheckCircle,
} from "react-icons/fa";

import { changePassword, updateUser } from "../api/api";

const PROFILE_STORAGE_KEY = "admin_profile_data";

// ================= GET INITIAL PROFILE =================
const getInitialProfile = () => {
    try {
        const saved = localStorage.getItem(PROFILE_STORAGE_KEY);
        const rawUser = localStorage.getItem("user");

        const parsedUser = rawUser ? JSON.parse(rawUser) : null;
        const savedProfile = saved ? JSON.parse(saved) : {};

        const roleFromStorage = localStorage.getItem("role");

        return {
            fullName:
                savedProfile.fullName ||
                parsedUser?.username ||
                parsedUser?.fullName ||
                parsedUser?.name ||
                "Admin",

            email:
                savedProfile.email ||
                parsedUser?.email ||
                "",

            phone:
                savedProfile.phone ||
                parsedUser?.mobile ||
                parsedUser?.phone ||
                "",

            address:
                savedProfile.address ||
                parsedUser?.address ||
                "",

            role:
                roleFromStorage ||
                parsedUser?.role ||
                "Admin",

            bio:
                savedProfile.bio ||
                parsedUser?.bio ||
                "Managing spiritual guidance, appointments, donations, and community operations.",
        };

    } catch (error) {
        return {
            fullName: "Admin",
            email: "",
            phone: "",
            address: "",
            role: "Admin",
            bio: "Managing spiritual guidance, appointments, donations, and community operations.",
        };
    }
};


// ================= PROFILE COMPONENT =================
function ProfileSection() {

    const [profile, setProfile] = useState(getInitialProfile);

    const [savingProfile, setSavingProfile] = useState(false);
    const [profileNotice, setProfileNotice] = useState("");
    const [profileError, setProfileError] = useState("");

    // ================= PASSWORD STATES =================
    const [passwords, setPasswords] = useState({
        currentPassword: "",
        newPassword: "",
        confirmPassword: "",
    });

    const [savingPassword, setSavingPassword] = useState(false);
    const [passwordNotice, setPasswordNotice] = useState("");
    const [passwordError, setPasswordError] = useState("");


    // ================= AUTO HIDE SUCCESS MESSAGES =================
    useEffect(() => {
        if (!profileNotice) return;

        const timer = setTimeout(() => {
            setProfileNotice("");
        }, 3000);

        return () => clearTimeout(timer);

    }, [profileNotice]);


    useEffect(() => {
        if (!passwordNotice) return;

        const timer = setTimeout(() => {
            setPasswordNotice("");
        }, 3000);

        return () => clearTimeout(timer);

    }, [passwordNotice]);


    // ================= PROFILE CHANGE =================
    const handleProfileChange = (field, value) => {

        setProfile((prev) => ({
            ...prev,
            [field]: value,
        }));

        setProfileError("");
    };


    // ================= SAVE PROFILE =================
    const handleProfileSubmit = async (e) => {
        e.preventDefault();

        setProfileError("");
        setProfileNotice("");

        if (!profile.fullName.trim()) {
            setProfileError("Full name is required.");
            return;
        }

        if (!profile.email.trim()) {
            setProfileError("Email address is required.");
            return;
        }

        if (!/^[0-9]{10}$/.test(profile.phone.trim())) {
            setProfileError("Please enter a valid 10-digit phone number.");
            return;
        }

        if (!profile.address.trim()) {
            setProfileError("Address is required.");
            return;
        }

        // GET LOGGED-IN USER
        let parsedUser;

        try {
            const rawUser = localStorage.getItem("user");
            parsedUser = rawUser ? JSON.parse(rawUser) : null;
        } catch {
            setProfileError("Invalid user data. Please login again.");
            return;
        }

        if (!parsedUser?.id) {
            setProfileError("User ID not found. Please login again.");
            return;
        }

        setSavingProfile(true);

        try {

            const cleaned = {
                ...profile,
                fullName: profile.fullName.trim(),
                email: profile.email.trim().toLowerCase(),
                phone: profile.phone.trim(),
                address: profile.address.trim(),
                bio: profile.bio.trim(),
            };

            // BACKEND API CALL
            const data = await updateUser(parsedUser.id, {
                username: cleaned.fullName,
                email: cleaned.email,
                mobile: cleaned.phone,
                address: cleaned.address,
            });

            // UPDATE LOCAL USER DATA
            const updatedUser = {
                ...parsedUser,
                id: data.user.id || data.user._id || parsedUser.id,
                username: data.user.username,
                email: data.user.email,
                mobile: data.user.mobile,
                address: data.user.address,
                role: data.user.role,
            };

            localStorage.setItem(
                "user",
                JSON.stringify(updatedUser)
            );

            // UPDATE PROFILE STORAGE
            localStorage.setItem(
                PROFILE_STORAGE_KEY,
                JSON.stringify(cleaned)
            );

            setProfile({
                ...cleaned,
                role: updatedUser.role,
            });

            setProfileNotice(
                data.message || "Profile updated successfully."
            );

        } catch (error) {

            setProfileError(
                error.message || "Could not update profile."
            );

        } finally {

            setSavingProfile(false);
        }
    };


    // ================= PASSWORD FIELD CHANGE =================
    const handlePasswordChange = (field, value) => {

        setPasswords((prev) => ({
            ...prev,
            [field]: value,
        }));

        setPasswordError("");
        setPasswordNotice("");
    };


    // ================= CHANGE PASSWORD API =================
    const handlePasswordSubmit = async (e) => {
        e.preventDefault();

        setPasswordError("");
        setPasswordNotice("");

        if (!passwords.currentPassword) {
            setPasswordError("Please enter your current password.");
            return;
        }

        if (!passwords.newPassword) {
            setPasswordError("Please enter your new password.");
            return;
        }

        if (passwords.newPassword.length < 6) {
            setPasswordError(
                "New password must be at least 6 characters."
            );
            return;
        }

        if (
            passwords.newPassword !== passwords.confirmPassword
        ) {
            setPasswordError(
                "New password and confirm password do not match."
            );
            return;
        }

        if (
            passwords.currentPassword === passwords.newPassword
        ) {
            setPasswordError(
                "New password must be different from current password."
            );
            return;
        }

        setSavingPassword(true);

        try {

            const data = await changePassword({
                currentPassword: passwords.currentPassword,
                newPassword: passwords.newPassword,
            });

            setPasswords({
                currentPassword: "",
                newPassword: "",
                confirmPassword: "",
            });

            setPasswordNotice(
                data.message || "Password updated successfully."
            );

        } catch (error) {

            setPasswordError(
                error.message || "Could not update password."
            );

        } finally {

            setSavingPassword(false);
        }
    };


    // ================= PROFILE INITIALS =================
    const initials = (profile.fullName || "A")
        .split(" ")
        .filter(Boolean)
        .slice(0, 2)
        .map((part) => part[0].toUpperCase())
        .join("");


    // ================= UI =================
    return (

        <main className="flex-1 px-4 lg:px-7 py-5 space-y-5">

            {/* HEADER */}
            <div>
                <h1 className="font-serif text-xl sm:text-2xl font-bold text-[#0c3622] flex items-center gap-2">

                    <FaUserCircle className="text-[#0d5c38]" />

                    <span>Admin Profile</span>

                </h1>

                <p className="text-xs sm:text-sm text-stone-600">
                    Manage your personal details, contact info, and account security.
                </p>
            </div>


            <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">

                {/* ================= LEFT COLUMN ================= */}
                <div className="lg:col-span-5 space-y-5">

                    {/* PROFILE SUMMARY CARD */}
                    <div className="rounded-xl bg-[#fcfbf7] border border-stone-200/80 p-5 shadow-2xs text-center">

                        <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-gradient-to-br from-[#083c25] to-[#042315] text-2xl font-serif font-bold text-[#f3c64f] border-2 border-[#d4af37]/60 shadow-sm">

                            {initials || "A"}

                        </div>

                        <h2 className="font-serif text-xl font-bold text-[#0c3622] mt-3">
                            {profile.fullName}
                        </h2>

                        <span className="mt-1 inline-flex items-center gap-1.5 rounded-full bg-emerald-100 px-3 py-0.5 text-xs font-semibold text-emerald-800">

                            <FaShieldAlt className="text-[11px]" />

                            {profile.role}

                        </span>

                        <p className="mt-3 text-xs text-stone-600 leading-relaxed">
                            {profile.bio}
                        </p>


                        {/* CONTACT DETAILS */}
                        <div className="mt-4 pt-4 border-t border-stone-200/70 text-left space-y-3 text-xs text-stone-700">

                            {/* EMAIL */}
                            <p className="flex items-center gap-2.5 truncate">

                                <FaEnvelope className="text-[#0d5c38] shrink-0" />

                                <span className="truncate">
                                    {profile.email || "Email not added"}
                                </span>

                            </p>


                            {/* MOBILE */}
                            <p className="flex items-center gap-2.5">

                                <FaPhoneAlt className="text-[#0d5c38] shrink-0" />

                                <span>
                                    {profile.phone || "Mobile number not added"}
                                </span>

                            </p>


                            {/* ADDRESS */}
                            <p className="flex items-start gap-2.5">

                                <FaMapMarkerAlt className="text-[#0d5c38] shrink-0 mt-0.5" />

                                <span>
                                    {profile.address || "Address not added"}
                                </span>

                            </p>

                        </div>

                    </div>


                    {/* ================= CHANGE PASSWORD CARD ================= */}
                    <form
                        onSubmit={handlePasswordSubmit}
                        className="rounded-xl bg-[#fcfbf7] border border-stone-200/80 p-5 shadow-2xs space-y-3.5"
                    >

                        <h2 className="font-serif text-base font-bold text-[#0f2e1e] flex items-center gap-2 border-b border-stone-200/70 pb-2.5">

                            <FaKey className="text-[#d97706]" />

                            <span>Change Password</span>

                        </h2>


                        {/* SUCCESS MESSAGE */}
                        {passwordNotice && (

                            <div className="rounded-lg border border-emerald-200 bg-emerald-50 px-3 py-2 text-xs text-emerald-800 flex items-center gap-2">

                                <FaCheckCircle className="text-emerald-600 shrink-0" />

                                <span>{passwordNotice}</span>

                            </div>

                        )}


                        {/* ERROR MESSAGE */}
                        {passwordError && (

                            <div className="rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-xs text-red-700">

                                {passwordError}

                            </div>

                        )}


                        {/* CURRENT PASSWORD */}
                        <div>

                            <label className="block text-xs font-semibold text-stone-700 mb-1">
                                Current Password
                            </label>

                            <input
                                type="password"
                                required
                                value={passwords.currentPassword}
                                onChange={(e) =>
                                    handlePasswordChange(
                                        "currentPassword",
                                        e.target.value
                                    )
                                }
                                placeholder="Enter current password"
                                autoComplete="current-password"
                                className="w-full rounded-lg border border-stone-200 bg-white px-3 py-2 text-xs sm:text-sm text-stone-800 focus:border-[#083c25] focus:outline-none"
                            />

                        </div>


                        {/* NEW PASSWORD */}
                        <div>

                            <label className="block text-xs font-semibold text-stone-700 mb-1">
                                New Password
                            </label>

                            <input
                                type="password"
                                required
                                minLength={6}
                                value={passwords.newPassword}
                                onChange={(e) =>
                                    handlePasswordChange(
                                        "newPassword",
                                        e.target.value
                                    )
                                }
                                placeholder="At least 6 characters"
                                autoComplete="new-password"
                                className="w-full rounded-lg border border-stone-200 bg-white px-3 py-2 text-xs sm:text-sm text-stone-800 focus:border-[#083c25] focus:outline-none"
                            />

                        </div>


                        {/* CONFIRM PASSWORD */}
                        <div>

                            <label className="block text-xs font-semibold text-stone-700 mb-1">
                                Confirm New Password
                            </label>

                            <input
                                type="password"
                                required
                                minLength={6}
                                value={passwords.confirmPassword}
                                onChange={(e) =>
                                    handlePasswordChange(
                                        "confirmPassword",
                                        e.target.value
                                    )
                                }
                                placeholder="Re-enter new password"
                                autoComplete="new-password"
                                className="w-full rounded-lg border border-stone-200 bg-white px-3 py-2 text-xs sm:text-sm text-stone-800 focus:border-[#083c25] focus:outline-none"
                            />

                        </div>


                        {/* SUBMIT BUTTON */}
                        <button
                            type="submit"
                            disabled={savingPassword}
                            className="w-full inline-flex items-center justify-center gap-2 rounded-lg bg-[#083c25] hover:bg-[#062d1c] px-4 py-2.5 text-xs font-semibold text-[#f3c64f] shadow-xs disabled:opacity-60 transition"
                        >

                            <FaKey />

                            <span>
                                {savingPassword
                                    ? "Updating..."
                                    : "Update Password"}
                            </span>

                        </button>

                    </form>

                </div>


                {/* ================= RIGHT COLUMN: EDIT PROFILE ================= */}
                <form
                    onSubmit={handleProfileSubmit}
                    className="lg:col-span-7 rounded-xl bg-[#fcfbf7] border border-stone-200/80 p-5 shadow-2xs space-y-4"
                >

                    <h2 className="font-serif text-base font-bold text-[#0f2e1e] flex items-center gap-2 border-b border-stone-200/70 pb-2.5">

                        <FaUserCircle className="text-[#0d5c38]" />

                        <span>Personal Information</span>

                    </h2>


                    {/* PROFILE SUCCESS */}
                    {profileNotice && (

                        <div className="rounded-lg border border-emerald-200 bg-emerald-50 px-3.5 py-2.5 text-xs sm:text-sm text-emerald-800 flex items-center gap-2">

                            <FaCheckCircle className="text-emerald-600 shrink-0" />

                            <span>{profileNotice}</span>

                        </div>

                    )}


                    {/* PROFILE ERROR */}
                    {profileError && (

                        <div className="rounded-lg border border-red-200 bg-red-50 px-3.5 py-2.5 text-xs sm:text-sm text-red-700">

                            {profileError}

                        </div>

                    )}


                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">

                        {/* FULL NAME */}
                        <div>

                            <label className="block text-xs font-semibold text-stone-700 mb-1">
                                Full Name *
                            </label>

                            <input
                                type="text"
                                required
                                value={profile.fullName}
                                onChange={(e) =>
                                    handleProfileChange("fullName", e.target.value)
                                }
                                className="w-full rounded-lg border border-stone-200 bg-white px-3 py-2 text-xs sm:text-sm text-stone-800 focus:border-[#083c25] focus:outline-none"
                            />

                        </div>


                        {/* EMAIL */}
                        <div>

                            <label className="block text-xs font-semibold text-stone-700 mb-1">
                                Email Address *
                            </label>

                            <input
                                type="email"
                                required
                                value={profile.email}
                                onChange={(e) =>
                                    handleProfileChange("email", e.target.value)
                                }
                                className="w-full rounded-lg border border-stone-200 bg-white px-3 py-2 text-xs sm:text-sm text-stone-800 focus:border-[#083c25] focus:outline-none"
                            />

                        </div>


                        {/* MOBILE NUMBER */}
                        <div>

                            <label className="block text-xs font-semibold text-stone-700 mb-1">
                                Mobile Number *
                            </label>

                            <input
                                type="tel"
                                required
                                maxLength={10}
                                value={profile.phone}
                                onChange={(e) =>
                                    handleProfileChange(
                                        "phone",
                                        e.target.value.replace(/\D/g, "").slice(0, 10)
                                    )
                                }
                                placeholder="10-digit mobile number"
                                className="w-full rounded-lg border border-stone-200 bg-white px-3 py-2 text-xs sm:text-sm text-stone-800 focus:border-[#083c25] focus:outline-none"
                            />

                        </div>


                        {/* ROLE */}
                        <div>

                            <label className="block text-xs font-semibold text-stone-700 mb-1">
                                Role
                            </label>

                            <input
                                type="text"
                                value={profile.role}
                                readOnly
                                className="w-full rounded-lg border border-stone-200 bg-stone-100 px-3 py-2 text-xs sm:text-sm text-stone-600 cursor-not-allowed focus:outline-none"
                            />

                        </div>


                        {/* ADDRESS */}
                        <div className="sm:col-span-2">

                            <label className="block text-xs font-semibold text-stone-700 mb-1">
                                Address *
                            </label>

                            <textarea
                                rows={3}
                                required
                                value={profile.address}
                                onChange={(e) =>
                                    handleProfileChange("address", e.target.value)
                                }
                                placeholder="Enter your complete address"
                                className="w-full rounded-lg border border-stone-200 bg-white px-3 py-2 text-xs sm:text-sm text-stone-800 focus:border-[#083c25] focus:outline-none resize-none"
                            />

                        </div>

                    </div>


                    {/* SAVE PROFILE BUTTON */}
                    <div className="pt-1 flex justify-end">

                        <button
                            type="submit"
                            disabled={savingProfile}
                            className="inline-flex items-center gap-2 rounded-lg bg-[#083c25] hover:bg-[#062d1c] px-5 py-2.5 text-xs sm:text-sm font-semibold text-[#f3c64f] shadow-xs disabled:opacity-60 transition"
                        >

                            <FaSave />

                            <span>
                                {savingProfile ? "Saving..." : "Save Profile"}
                            </span>

                        </button>

                    </div>

                </form>

            </div>

        </main>
    );
}

export default ProfileSection;
