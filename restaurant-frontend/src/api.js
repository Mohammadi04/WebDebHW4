/*const BASE = process.env.REACT_APP_API_URL || "http://localhost:5000/api";

async function request(path, options = {}) {
  const res  = await fetch(`${BASE}${path}`, {
    headers: { "Content-Type": "application/json" },
    ...options,
  });
  const json = await res.json();
  if (!res.ok) throw new Error(json.message || res.statusText);
  return json;
}

export const fetchMenu         = ()          => request("/menu");
export const placeOrder        = (body)      => request("/orders", { method: "POST", body: JSON.stringify(body) });
export const updateOrderStatus = (id, body)  => request(`/orders/${id}`, { method: "PUT", body: JSON.stringify(body) });
export const deleteOrder       = (id)        => request(`/orders/${id}`, { method: "DELETE" });
*/

//Update
const BASE = process.env.REACT_APP_API_URL || "http://localhost:5000/api";

async function request(path, options = {}) {
  const res = await fetch(`${BASE}${path}`, {
    headers: {
      "Content-Type": "application/json",
      ...(options.headers || {}),
    },
    ...options,
  });

  const json = await res.json();

  if (!res.ok) {
    throw new Error(json.message || res.statusText);
  }

  return json;
}

/* =========================
   MENU API
========================= */

// Get all menu items from MongoDB
export const fetchMenu = () => request("/menu");

// Add a menu item
export const addMenuItem = (body) =>
  request("/menu", {
    method: "POST",
    body: JSON.stringify(body),
  });

// Update a menu item
export const updateMenuItem = (id, body) =>
  request(`/menu/${id}`, {
    method: "PUT",
    body: JSON.stringify(body),
  });

// Delete a menu item
export const deleteMenuItem = (id) =>
  request(`/menu/${id}`, {
    method: "DELETE",
  });

/* =========================
   ORDER API
========================= */

// Place a new order
export const placeOrder = (body) =>
  request("/orders", {
    method: "POST",
    body: JSON.stringify(body),
  });

// Get all orders
export const fetchOrders = () => request("/orders");

// Update order status
export const updateOrderStatus = (id, body) =>
  request(`/orders/${id}`, {
    method: "PUT",
    body: JSON.stringify(body),
  });

// Delete an order
export const deleteOrder = (id) =>
  request(`/orders/${id}`, {
    method: "DELETE",
  });

/* =========================
   CART API
========================= */

// Get current cart from MongoDB
export const fetchCart = () => request("/cart");

// Add item to cart
export const addCartItem = (menuItemId) =>
  request("/cart/items", {
    method: "POST",
    body: JSON.stringify({ menuItemId }),
  });

// Update cart item quantity
export const updateCartItem = (menuItemId, quantity) =>
  request(`/cart/items/${menuItemId}`, {
    method: "PUT",
    body: JSON.stringify({ quantity }),
  });

// Delete one item from cart
export const deleteCartItem = (menuItemId) =>
  request(`/cart/items/${menuItemId}`, {
    method: "DELETE",
  });

// Clear whole cart
export const clearCart = () =>
  request("/cart", {
    method: "DELETE",
  });