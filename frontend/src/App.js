import React from "react";
import { BrowserRouter as Router, Switch, Route } from "react-router-dom";
import Nav from "./components/Nav";
import Home from "./pages/Home";
import Post from "./pages/Post";
import Login from "./pages/Login";
import NewPost from "./pages/NewPost";
import "./index.css";

export default function App() {
  return (
    <Router>
      <div
        style={{
          maxWidth: 900,
          margin: "20px auto",
          padding: "0 12px",
          fontFamily: "system-ui, sans-serif",
        }}
      >
        <Nav />
        <div style={{ marginTop: 16 }}>
          <Switch>
            <Route exact path="/" component={Home} />
            <Route path="/p/:slug" component={Post} />
            <Route path="/login" component={Login} />
            <Route path="/new" component={NewPost} />
          </Switch>
        </div>
      </div>
    </Router>
  );
}
