
import React, { useState, useEffect } from "react";
import {
  FaUsers,
  FaSearch,
  FaBan,
  FaEdit,
  FaTrash,
  FaTimes,
  FaSave,
} from "react-icons/fa";

import {
  
  updateUser,
  deleteUser,
  getAllUsers,
} from "../api/api";

function UsersSection() {
  const [users, setUsers] = useState([]);
  const [query, setQuery] = useState("");

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // EDIT STATES
  const [showModal, setShowModal] = useState(false);
  const [selectedUser, setSelectedUser] = useState(null);

  const [formData, setFormData] = useState({
    username: "",
    email: "",
    role: "user",
  });

  const [saving, setSaving] = useState(false);

  // FETCH USERS
  const fetchUsers = async () => {
    try {
      setLoading(true);
      setError("");

      const data = await getAllUsers();
      setUsers(data.users || []);

    } catch (err) {
      console.error(err);
      setError(err.message || "Failed to fetch users.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  // SEARCH USERS
  const filteredUsers = users.filter((user) => {
    const name = user.username || user.name || "";
    const email = user.email || "";

    return (
      name.toLowerCase().includes(query.toLowerCase()) ||
      email.toLowerCase().includes(query.toLowerCase())
    );
  });

  // FORMAT DATE
  const formatDate = (date) => {
    if (!date) return "-";

    return new Date(date).toLocaleDateString("en-IN", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    });
  };

  // OPEN EDIT MODAL
  const handleEdit = (user) => {
    setSelectedUser(user);

    setFormData({
      username: user.username || "",
      email: user.email || "",
      role: user.role || "user",
    });

    setShowModal(true);
  };

  // HANDLE INPUT
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  // UPDATE USER
  const handleUpdate = async (e) => {
    e.preventDefault();

    if (!selectedUser) return;

    try {
      setSaving(true);

      await updateUser(selectedUser._id, formData);

      alert("User updated successfully!");

      setShowModal(false);
      setSelectedUser(null);

      await fetchUsers();

    } catch (err) {
      console.error(err);
      alert(err.message || "Failed to update user.");
    } finally {
      setSaving(false);
    }
  };

  // DELETE USER
  const handleDelete = async (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this user?"
    );

    if (!confirmDelete) return;

    try {
      await deleteUser(id);

      alert("User deleted successfully!");

      setUsers((prev) =>
        prev.filter((user) => user._id !== id)
      );

    } catch (err) {
      console.error(err);
      alert(err.message || "Failed to delete user.");
    }
  };

  return (
    <main className="flex-1 px-4 lg:px-7 py-5 space-y-5">

      {/* HEADER */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">

        <div>
          <h1 className="font-serif text-xl sm:text-2xl font-bold text-[#0c3622] flex items-center gap-2">
            <FaUsers className="text-[#0d5c38]" />
            Users Management
          </h1>

          <p className="text-xs sm:text-sm text-stone-600">
            View and manage registered community users.
          </p>

          <p className="text-xs text-stone-500 mt-1">
            Total Users: {users.length}
          </p>
        </div>

        {/* SEARCH */}
        <div className="relative">
          <FaSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-xs text-stone-400" />

          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search user..."
            className="rounded-lg border border-stone-200 bg-white py-2 pl-8 pr-3 text-xs sm:text-sm outline-none focus:border-[#083c25]"
          />
        </div>

      </div>

      {/* USERS TABLE */}
      <div className="rounded-xl bg-[#fcfbf7] border border-stone-200 p-4 shadow-sm">

        <div className="overflow-x-auto">

          <table className="w-full text-left border-collapse">

            <thead>
              <tr className="border-b border-stone-200 text-xs text-stone-500">

                <th className="py-3">Name</th>
                <th className="py-3">Email</th>
                <th className="py-3">Role</th>
                <th className="py-3">Joined</th>
                <th className="py-3 text-center">Actions</th>

              </tr>
            </thead>

            <tbody className="divide-y divide-stone-100 text-xs sm:text-sm">

              {loading ? (

                <tr>
                  <td colSpan={5} className="py-8 text-center">
                    Loading users...
                  </td>
                </tr>

              ) : error ? (

                <tr>
                  <td colSpan={5} className="py-8 text-center text-red-600">
                    {error}
                  </td>
                </tr>

              ) : (

                <>
                  {filteredUsers.map((user) => (

                    <tr
                      key={user._id}
                      className="hover:bg-stone-50 transition"
                    >

                      <td className="py-3 font-semibold text-stone-800 whitespace-nowrap">
                        {user.username || user.name || "-"}
                      </td>

                      <td className="py-3 text-stone-600 whitespace-nowrap">
                        {user.email || "-"}
                      </td>

                      <td className="py-3">
                        <span className={`px-2 py-1 rounded-full text-xs font-semibold ${
                          user.role === "admin"
                            ? "bg-green-100 text-green-700"
                            : "bg-stone-100 text-stone-600"
                        }`}>
                          {user.role || "user"}
                        </span>
                      </td>

                      <td className="py-3 text-stone-500 whitespace-nowrap">
                        {formatDate(user.createdAt)}
                      </td>

                      {/* ACTIONS */}
                      <td className="py-3">

                        <div className="flex justify-center items-center gap-2">

                          <button
                            onClick={() => handleEdit(user)}
                            className="p-2 rounded-lg bg-blue-50 text-blue-600 hover:bg-blue-100 transition"
                            title="Edit User"
                          >
                            <FaEdit />
                          </button>

                          <button
                            onClick={() => handleDelete(user._id)}
                            className="p-2 rounded-lg bg-red-50 text-red-600 hover:bg-red-100 transition"
                            title="Delete User"
                          >
                            <FaTrash />
                          </button>

                        </div>

                      </td>

                    </tr>

                  ))}

                  {filteredUsers.length === 0 && (
                    <tr>
                      <td colSpan={5} className="py-8 text-center text-stone-500">
                        <span className="inline-flex items-center gap-2">
                          <FaBan />
                          No users found.
                        </span>
                      </td>
                    </tr>
                  )}
                </>

              )}

            </tbody>

          </table>

        </div>
      </div>

      {/* EDIT USER MODAL */}
      {showModal && (

        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 px-4">

          <div className="w-full max-w-md rounded-2xl bg-white p-6 shadow-xl">

            {/* MODAL HEADER */}
            <div className="flex items-center justify-between mb-5">

              <h2 className="text-xl font-bold text-[#0c3622]">
                Update User
              </h2>

              <button
                onClick={() => setShowModal(false)}
                className="text-stone-500 hover:text-red-600"
              >
                <FaTimes size={20} />
              </button>

            </div>

            {/* FORM */}
            <form onSubmit={handleUpdate} className="space-y-4">

              <div>
                <label className="block text-sm font-semibold text-stone-700 mb-1">
                  Username
                </label>

                <input
                  type="text"
                  name="username"
                  value={formData.username}
                  onChange={handleChange}
                  required
                  className="w-full rounded-lg border border-stone-300 px-3 py-2 outline-none focus:border-[#0c3622]"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-stone-700 mb-1">
                  Email
                </label>

                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className="w-full rounded-lg border border-stone-300 px-3 py-2 outline-none focus:border-[#0c3622]"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-stone-700 mb-1">
                  Role
                </label>

                <select
                  name="role"
                  value={formData.role}
                  onChange={handleChange}
                  className="w-full rounded-lg border border-stone-300 px-3 py-2 outline-none focus:border-[#0c3622]"
                >
                  <option value="user">User</option>
                  <option value="admin">Admin</option>
                </select>
              </div>

              {/* BUTTONS */}
              <div className="flex gap-3 pt-3">

                <button
                  type="button"
                  onClick={() => setShowModal(false)}
                  disabled={saving}
                  className="flex-1 rounded-lg border border-stone-300 py-2 text-stone-700 hover:bg-stone-100"
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  disabled={saving}
                  className="flex-1 flex items-center justify-center gap-2 rounded-lg bg-[#0c3622] py-2 text-white hover:bg-[#145333] disabled:opacity-50"
                >
                  <FaSave />
                  {saving ? "Updating..." : "Update User"}
                </button>

              </div>

            </form>

          </div>

        </div>

      )}

    </main>
  );
}

export default UsersSection;