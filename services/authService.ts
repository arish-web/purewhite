import apiClient from "../lib/api-client";

export const registerUser = async (userData: any) => {
  try {
    const response = await apiClient.post("/auth/register", userData);

    // If successful, store the token in localStorage or cookies
    if (response.data.token) {
      sessionStorage.setItem("token", response.data.token);
      sessionStorage.setItem("user", JSON.stringify(response.data.user));
    }

    return response.data;
  } catch (error: any) {
    // This captures the "Email already registered" message from your controller
    throw error.response?.data?.message || "Registration failed";
  }
};

export const loginUser = async (userData: any) => {
  try {
    const token = sessionStorage.getItem("authToken");

    const response = await apiClient.post("/auth/login", userData, {
      headers: {
        Authorization: token ? `Bearer ${token}` : "",
      },
    });

    if (response.data?.token) {
      sessionStorage.setItem("token", response.data.token);
      sessionStorage.setItem("user", JSON.stringify(response.data.user));
    }

    return response.data;
  } catch (error: any) {
    const errorMessage =
      error.response?.data?.message || "Login failed. Please try again.";
    throw errorMessage;
  }
};
