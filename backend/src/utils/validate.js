function requiredStr(name, v) {
  if (!v || typeof v !== "string" || !v.trim()) return `${name} is required`;
  return null;
}
function strArrayOrEmpty(name, v) {
  if (!v) return null;
  if (!Array.isArray(v)) return `${name} must be an array of strings`;
  for (const t of v) {
    if (typeof t !== "string") return `${name} must be an array of strings`;
  }
  return null;
}
module.exports = { requiredStr, strArrayOrEmpty };
