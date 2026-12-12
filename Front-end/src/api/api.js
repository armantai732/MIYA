
const BASE_URL =
  import.meta.env.VITE_API_URL || "http://localhost:8080/api";


// const BASE_URL = "http://localhost:8080/api";

// REGISTER USER
export const registerUser = async (userData) => {
  const response = await fetch(`${BASE_URL}/auth/register`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(userData),
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message || "Registration failed");
  }

  return data;
};

// LOGIN USER
export const loginUser = async (userData) => {
  const response = await fetch(`${BASE_URL}/auth/login`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(userData),
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message || "Login failed");
  }

  return data;
};

// GET ALL USERS
// GET ALL USERS
export const getAllUsers = async () => {
  const token = localStorage.getItem("token");

  if (!token) {
    throw new Error("Token not found. Please login again.");
  }

  const response = await fetch(`${BASE_URL}/auth/users`, {
    method: "GET",
    headers: {
      Authorization: `Bearer ${token}`,
      "Content-Type": "application/json",
    },
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message || "Failed to fetch users");
  }

  return data;
};


// CREATE CONTACT
export const createContact = async (contactData) => {
  const response = await fetch(`${BASE_URL}/contacts`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(contactData),
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message || "Contact submission failed");
  }

  return data;
};

// ===============================
// APPOINTMENT APIs
// ===============================

// CREATE APPOINTMENT
export const createAppointment = async (appointmentData) => {
  const response = await fetch(`${BASE_URL}/appointments`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(appointmentData),
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message || "Appointment booking failed");
  }

  return data;
};

// GET ALL APPOINTMENTS
export const getAllAppointments = async () => {
  const response = await fetch(`${BASE_URL}/appointments`);

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message || "Failed to fetch appointments");
  }

  return data;
};

// GET SINGLE APPOINTMENT
export const getAppointmentById = async (id) => {
  const response = await fetch(`${BASE_URL}/appointments/${id}`);

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message || "Failed to fetch appointment");
  }

  return data;
};

// UPDATE APPOINTMENT STATUS
export const updateAppointmentStatus = async (id, status) => {
  const response = await fetch(`${BASE_URL}/appointments/${id}/status`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ status }),
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message || "Failed to update appointment status");
  }

  return data;
};

// DELETE APPOINTMENT
export const deleteAppointment = async (id) => {
  const response = await fetch(`${BASE_URL}/appointments/${id}`, {
    method: "DELETE",
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message || "Failed to delete appointment");
  }

  return data;
};


export const getAllDonations = async () => {
  const token = localStorage.getItem("token");

  const response = await fetch(`${BASE_URL}/donations`, {
    method: "GET",
    headers: {
      "Content-Type": "application/json",
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
    },
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message || "Failed to fetch donations");
  }

  return data;
};


// ===============================
// CHANGE PASSWORD
// ===============================

// CHANGE PASSWORD
export const changePassword = async (passwordData) => {
  const token = localStorage.getItem("token");

  if (!token) {
    throw new Error("Please login again. Token not found.");
  }

  const response = await fetch(`${BASE_URL}/auth/change-password`, {
    method: "PATCH",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify({
      currentPassword: passwordData.currentPassword,
      newPassword: passwordData.newPassword,
    }),
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message || "Password change failed");
  }

  return data;
};



// ===============================
// UPDATE USER (ADMIN PATCH)
// ===============================
export const updateUser = async (id, userData) => {
  const token = localStorage.getItem("token");

  const response = await fetch(`${BASE_URL}/auth/users/${id}`, {
    method: "PATCH",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify(userData),
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message || "Failed to update user");
  }

  return data;
};


// ===============================
// DELETE USER (ADMIN)
// ===============================
export const deleteUser = async (id) => {
  const token = localStorage.getItem("token");

  const response = await fetch(`${BASE_URL}/auth/users/${id}`, {
    method: "DELETE",
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message || "Failed to delete user");
  }

  return data;
};




const getAuthHeaders = () => {
  const token = localStorage.getItem("token");

  if (!token) {
    throw new Error("Please login again. Token not found.");
  }

  return {
    "Content-Type": "application/json",
    Authorization: `Bearer ${token}`,
  };
};

// ================= PORTAL SETTINGS =================

export const getPortalSettings = async () => {
  const response = await fetch(`${BASE_URL}/portal-settings`, {
    headers: getAuthHeaders(),
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message || "Failed to fetch portal settings");
  }

  return data;
};

export const createPortalSettings = async (settings) => {
  const response = await fetch(`${BASE_URL}/portal-settings`, {
    method: "POST",
    headers: getAuthHeaders(),
    body: JSON.stringify(settings),
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message || "Failed to create portal settings");
  }

  return data;
};

export const updatePortalSettings = async (settings) => {
  const response = await fetch(`${BASE_URL}/portal-settings`, {
    method: "PUT",
    headers: getAuthHeaders(),
    body: JSON.stringify(settings),
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message || "Failed to update portal settings");
  }

  return data;
};


// ================= APPOINTMENT SETTINGS =================

export const getAppointmentSettings = async () => {
  const response = await fetch(`${BASE_URL}/appointment-settings`, {
    headers: getAuthHeaders(),
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message || "Failed to fetch appointment settings");
  }

  return data;
};

export const createAppointmentSettings = async (settings) => {
  const response = await fetch(`${BASE_URL}/appointment-settings`, {
    method: "POST",
    headers: getAuthHeaders(),
    body: JSON.stringify(settings),
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message || "Failed to create appointment settings");
  }

  return data;
};

export const updateAppointmentSettings = async (settings) => {
  const response = await fetch(`${BASE_URL}/appointment-settings`, {
    method: "PUT",
    headers: getAuthHeaders(),
    body: JSON.stringify(settings),
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message || "Failed to update appointment settings");
  }

  return data;
};
