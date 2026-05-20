module.exports = function errorHandler(err, _req, res, _next) {
  console.error("[ERROR]", err.message);

  // Missing required field, wrong type, etc.
  if (err.name === "ValidationError") {
    const messages = Object.values(err.errors).map((e) => e.message);
    return res.status(400).json({ success: false, message: messages.join("; ") });
  }

  // Bad ID format in the URL (e.g. /api/menu/notanid)
  if (err.name === "CastError") {
    return res.status(400).json({ success: false, message: `Invalid ID: "${err.value}"` });
  }

  // Duplicate name (unique: true on MenuItem)
  if (err.code === 11000) {
    const field = Object.keys(err.keyValue)[0];
    return res.status(409).json({ success: false, message: `A menu item with that ${field} already exists` });
  }

  res.status(err.status || 500).json({ success: false, message: err.message || "Internal server error" });
};