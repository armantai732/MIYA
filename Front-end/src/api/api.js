
const BASE_URL =
  import.meta.env.VITE_API_URL || "http://localhost:8080/api";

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