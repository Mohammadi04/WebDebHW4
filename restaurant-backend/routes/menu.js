const router   = require("express").Router();
const MenuItem = require("../models/MenuItem");

router.get("/", async (_req, res, next) => {
  try {
    const items = await MenuItem.find({ available: true }).sort({ createdAt: 1 });
    res.json({ success: true, count: items.length, data: items });
  } catch (err) { next(err); }
});

router.get("/:id", async (req, res, next) => {
  try {
    const item = await MenuItem.findById(req.params.id);
    if (!item) return res.status(404).json({ success: false, message: "Item not found" });
    res.json({ success: true, data: item });
  } catch (err) { next(err); }
});

router.post("/", async (req, res, next) => {
  try {
    const item = await MenuItem.create(req.body);
    res.status(201).json({ success: true, data: item });
  } catch (err) { next(err); }
});

router.put("/:id", async (req, res, next) => {
  try {
    const item = await MenuItem.findByIdAndUpdate(req.params.id, req.body, {
      new: true, runValidators: true,
    });
    if (!item) return res.status(404).json({ success: false, message: "Item not found" });
    res.json({ success: true, data: item });
  } catch (err) { next(err); }
});

router.delete("/:id", async (req, res, next) => {
  try {
    const item = await MenuItem.findByIdAndDelete(req.params.id);
    if (!item) return res.status(404).json({ success: false, message: "Item not found" });
    res.json({ success: true, message: "Deleted", data: item });
  } catch (err) { next(err); }
});

module.exports = router;