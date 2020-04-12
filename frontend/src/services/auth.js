import api from "../api";

export async function login(email, password) {
  const { data } = await api.post("/auth/login", { email, password });
  return data; // { token, user }
}
export async function register(email, password, name = "") {
  const { data } = await api.post("/auth/register", { email, password, name });
  return data;
}
