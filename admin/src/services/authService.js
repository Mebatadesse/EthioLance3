import axios from "axios";

const API_URL =
  import.meta.env.VITE_API_URL || "http://localhost:5000/api";

export const loginAdmin = async (email, password) => {
  const response = await axios.post(`${API_URL}/auth/login`, {
    email: email.trim(),
    password,
  });

  const { success, token, user } = response.data;

  if (!success || !token || !user) {
    throw new Error("Invalid login response from server.");
  }

  if (user.role !== "ADMIN") {
    throw new Error("Access denied. Administrator account required.");
  }

  return { token, user };
};