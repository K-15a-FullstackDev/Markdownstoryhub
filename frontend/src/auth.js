// src/auth.js
export function getToken() {
  return localStorage.getItem("msh_token");
}
export function setToken(t) {
  if (t) localStorage.setItem("msh_token", t);
}
export function clearToken() {
  localStorage.removeItem("msh_token");
}
export function isAuthed() {
  return !!getToken();
}
