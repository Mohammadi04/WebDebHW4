const router   = require("express").Router();
const Order    = require("../models/Order");
const MenuItem = require("../models/MenuItem");

const VALID_STATUSES = ["pending", "preparing", "ready", "delivered", "cancelled"];

// GET /api/orders — fetch all orders
router.get("/", async (req, res, next) => {
  try {
    const filter = req.query.status ? { status: req.query.status } : {};
    const orders = await Order.find(filter).sort({ createdAt: -1 });
    res.json({ success: true, count: orders.length, data: orders });
  } catch (err) { next(err); }
});

// GET /api/orders/:id — fetch one order
router.get("/:id", async (req, res, next) => {
  try {
    const order = await Order.findById(req.params.id);
    if (!order) return res.status(404).json({ success: false, message: "Order not found" });
    res.json({ success: true, data: order });
  } catch (err) { next(err); }
});

// POST /api/orders — place a new order
router.post("/", async (req, res, next) => {
  try {
    const { customerName, items, notes } = req.body;

    if (!customerName?.trim()) {
      return res.status(400).json({ success: false, message: "customerName is required" });
    }
    if (!Array.isArray(items) || items.length === 0) {
      return res.status(400).json({ success: false, message: "items array cannot be empty" });
    }

    let total = 0;
    const resolvedItems = await Promise.all(
      items.map(async ({ menuItemId, quantity }) => {
        const doc = await MenuItem.findById(menuItemId);
        if (!doc) throw Object.assign(new Error(`Menu item ${menuItemId} not found`), { status: 400 });
        if (!doc.available) throw Object.assign(new Error(`"${doc.name}" is not available`), { status: 400 });
        total += doc.price * quantity;
        return { menuItemId: doc._id, name: doc.name, price: doc.price, quantity };
      })
    );

    const order = await Order.create({
      customerName: customerName.trim(),
      items: resolvedItems,
      total: Math.round(total * 100) / 100,
      notes: notes?.trim() || "",
    });

    res.status(201).json({ success: true, data: order });
  } catch (err) { next(err); }
});

// PUT /api/orders/:id — update order status
router.put("/:id", async (req, res, next) => {
  try {
    const { status, notes } = req.body;
    const update = {};

    if (status) {
      if (!VALID_STATUSES.includes(status)) {
        return res.status(400).json({ success: false, message: `status must be one of: ${VALID_STATUSES.join(", ")}` });
      }
      update.status = status;
    }
    if (notes !== undefined) update.notes = notes;

    const order = await Order.findByIdAndUpdate(req.params.id, update, { new: true, runValidators: true });
    if (!order) return res.status(404).json({ success: false, message: "Order not found" });
    res.json({ success: true, data: order });
  } catch (err) { next(err); }
});

// DELETE /api/orders/:id — delete an order
router.delete("/:id", async (req, res, next) => {
  try {
    const order = await Order.findByIdAndDelete(req.params.id);
    if (!order) return res.status(404).json({ success: false, message: "Order not found" });
    res.json({ success: true, message: "Order deleted", data: order });
  } catch (err) { next(err); }
});

module.exports = router;