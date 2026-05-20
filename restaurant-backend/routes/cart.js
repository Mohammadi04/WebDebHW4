const router = require("express").Router();
const Cart = require("../models/Cart");
const MenuItem = require("../models/MenuItem");

function calculateTotal(items) {
  return Math.round(
    items.reduce((sum, item) => sum + item.price * item.quantity, 0) * 100
  ) / 100;
}

// GET cart
router.get("/", async (_req, res, next) => {
  try {
    let cart = await Cart.findOne();

    if (!cart) {
      cart = await Cart.create({ customerName: "Guest", items: [], total: 0 });
    }

    res.json({ success: true, data: cart });
  } catch (err) {
    next(err);
  }
});

// ADD item to cart
router.post("/items", async (req, res, next) => {
  try {
    const { menuItemId } = req.body;

    const menuItem = await MenuItem.findById(menuItemId);

    if (!menuItem) {
      return res.status(404).json({
        success: false,
        message: "Menu item not found",
      });
    }

    let cart = await Cart.findOne();

    if (!cart) {
      cart = await Cart.create({ customerName: "Guest", items: [], total: 0 });
    }

    const existingItem = cart.items.find(
      (item) => item.menuItemId.toString() === menuItemId
    );

    if (existingItem) {
      existingItem.quantity += 1;
    } else {
      cart.items.push({
        menuItemId: menuItem._id,
        name: menuItem.name,
        price: menuItem.price,
        quantity: 1,
      });
    }

    cart.total = calculateTotal(cart.items);

    await cart.save();

    res.json({ success: true, data: cart });
  } catch (err) {
    next(err);
  }
});

// UPDATE item quantity
router.put("/items/:menuItemId", async (req, res, next) => {
  try {
    const { quantity } = req.body;

    let cart = await Cart.findOne();

    if (!cart) {
      return res.status(404).json({
        success: false,
        message: "Cart not found",
      });
    }

    const item = cart.items.find(
      (item) => item.menuItemId.toString() === req.params.menuItemId
    );

    if (!item) {
      return res.status(404).json({
        success: false,
        message: "Item not found in cart",
      });
    }

    item.quantity = quantity;
    cart.total = calculateTotal(cart.items);

    await cart.save();

    res.json({ success: true, data: cart });
  } catch (err) {
    next(err);
  }
});

// DELETE item from cart
router.delete("/items/:menuItemId", async (req, res, next) => {
  try {
    let cart = await Cart.findOne();

    if (!cart) {
      return res.status(404).json({
        success: false,
        message: "Cart not found",
      });
    }

    cart.items = cart.items.filter(
      (item) => item.menuItemId.toString() !== req.params.menuItemId
    );

    cart.total = calculateTotal(cart.items);

    await cart.save();

    res.json({ success: true, data: cart });
  } catch (err) {
    next(err);
  }
});

// CLEAR cart
router.delete("/", async (_req, res, next) => {
  try {
    let cart = await Cart.findOne();

    if (!cart) {
      cart = await Cart.create({ customerName: "Guest", items: [], total: 0 });
    }

    cart.items = [];
    cart.total = 0;

    await cart.save();

    res.json({ success: true, data: cart });
  } catch (err) {
    next(err);
  }
});

module.exports = router;