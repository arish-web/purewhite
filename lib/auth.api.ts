import { apiRequest } from "./api";

export interface AuthPayload {
  name?: string;
  email: string;
  password: string;
  role?: "buyer" | "seller";
}

function getToken() {
  return sessionStorage.getItem("token");
}

export async function registerUser(payload: AuthPayload) {
  return apiRequest("/auth/register", {
    method: "POST",
    body: JSON.stringify(payload),
  });
}

export async function loginUser(payload: AuthPayload) {
  return apiRequest("/auth/login", {
    method: "POST",
    body: JSON.stringify(payload),
  });
}
