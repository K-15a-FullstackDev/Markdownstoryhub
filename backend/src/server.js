require("dotenv").config();
const express = require("express");
const cors = require("cors");
const { connectDB } = require("./db");

const app = express();
app.use(cors());
app.use(express.json());

const authRouter = require("./routes/auth");
app.use("/auth", authRouter);

const { requireAuth } = require("./middleware/requireAuth");
app.get("/me", requireAuth, (req, res) => {
  res.json({ ok: true, user: req.user });
});

const postsRouter = require("./routes/posts");
app.use("/posts", postsRouter);

// healthcheck
app.get("/health", (_req, res) => {
  res.json({ status: "ok", time: new Date().toISOString() });
});

// (Step 1 later) we'll add /auth and /posts routes

const PORT = process.env.PORT || 4010;
connectDB().then(() => {
  app.listen(PORT, () => {
    console.log(`MarkdownStoryHub API running on http://localhost:${PORT}`);
  });
});
