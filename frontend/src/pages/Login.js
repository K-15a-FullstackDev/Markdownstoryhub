import React, { useState } from "react";
import { useHistory } from "react-router-dom";
import { login } from "../services/auth";
import { setToken } from "../auth";

export default function Login() {
  const [email, setEmail] = useState("demo@example.com");
  const [password, setPassword] = useState("Pass@123");
  const [loading, setLoading] = useState(false);
  const history = useHistory();

  async function onSubmit(e) {
    e.preventDefault();
    setLoading(true);
    try {
      const { token } = await login(email, password);
      setToken(token);
      history.push("/new");
    } catch (e) {
      alert("Login failed");
    } finally {
      setLoading(false);
    }
  }

  return (
    <form
      onSubmit={onSubmit}
      style={{ display: "grid", gap: 8, maxWidth: 360 }}
    >
      <h2>Login</h2>
      <input
        placeholder="email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      />
      <input
        placeholder="password"
        type="password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
      />
      <button disabled={loading}>{loading ? "Signing in…" : "Login"}</button>
    </form>
  );
}
