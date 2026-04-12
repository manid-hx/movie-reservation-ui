import { apiFetch } from "../clients/apiClient.js";

export const fetchMovies = async () => {
  const res = await apiFetch("/api/movies");
  return res.json();
};