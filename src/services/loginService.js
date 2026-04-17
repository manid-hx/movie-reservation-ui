import { apiFetch } from "../clients/apiClient";

export const login = async (username, password) => {
  const res = await apiFetch("/api/v1/auth/login", {
    method: "POST",
    body: JSON.stringify({ username, password }),
  });

  return res.text(); // JWT
};