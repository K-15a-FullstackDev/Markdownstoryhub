const { verifyToken } = require("../utils/auth");

function requireAuth(req, res, next) {
  try {
    const hdr = req.headers.authorization || "";
    const token = hdr.startsWith("Bearer ") ? hdr.slice(7) : null;
    if (!token) return res.status(401).json({ error: "missing token" });
    const payload = verifyToken(token);
    req.user = payload; // { uid, email, iat, exp }
    next();
  } catch (err) {
    console.error("auth error", err.message);
    res.status(401).json({ error: "invalid token" });
  }
}

module.exports = { requireAuth };
