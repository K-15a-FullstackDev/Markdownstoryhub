import React from "react";
import { Link, useHistory } from "react-router-dom";
import { isAuthed, clearToken } from "../auth";

export default function Nav() {
  const history = useHistory();
  function logout() {
    clearToken();
    history.push("/");
  }
  return (
    <div
      style={{
        display: "flex",
        gap: 12,
        alignItems: "center",
        padding: "10px 0",
        borderBottom: "1px solid #eee",
      }}
    >
      <Link to="/">
        <strong>MarkdownStoryHub</strong>
      </Link>
      <Link to="/new">New Post</Link>
      <span style={{ marginLeft: "auto" }}>
        {isAuthed() ? (
          <button onClick={logout}>Logout</button>
        ) : (
          <Link to="/login">Login</Link>
        )}
      </span>
    </div>
  );
}
