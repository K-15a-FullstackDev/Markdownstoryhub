const express = require("express");
const router = express.Router();
const User = require("../models/User");
const { hashPassword, verifyPassword, signToken } = require("../utils/auth");

// POST /auth/register
// body: { email, password, name? }
router.post("/register", async (req, res) => {
  try {
    const { email, password, name = "" } = req.body || {};
    if (!email || !password)
      return res.status(400).json({ error: "email and password are required" });

    const exists = await User.findOne({ email: email.toLowerCase().trim() });
    if (exists)
      return res.status(409).json({ error: "email already registered" });

    const passwordHash = await hashPassword(password);
    const user = await User.create({
      email: email.toLowerCase().trim(),
      passwordHash,
      name: name.trim(),
    });

    // Return a token directly on register (common for MVP)
    const token = signToken({ uid: user._id, email: user.email });
    res
      .status(201)
      .json({
        token,
        user: { id: user._id, email: user.email, name: user.name },
      });
  } catch (err) {
    console.error("register failed", err);
    res.status(500).json({ error: "register failed" });
  }
});

// POST /auth/login
// body: { email, password }
router.post("/login", async (req, res) => {
  try {
    const { email, password } = req.body || {};
    if (!email || !password)
      return res.status(400).json({ error: "email and password are required" });

    const user = await User.findOne({ email: email.toLowerCase().trim() });
    if (!user) return res.status(401).json({ error: "invalid credentials" });

    const ok = await verifyPassword(password, user.passwordHash);
    if (!ok) return res.status(401).json({ error: "invalid credentials" });

    const token = signToken({ uid: user._id, email: user.email });
    res.json({
      token,
      user: { id: user._id, email: user.email, name: user.name },
    });
  } catch (err) {
    console.error("login failed", err);
    res.status(500).json({ error: "login failed" });
  }
});

module.exports = router;
