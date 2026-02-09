import { createSlice } from "@reduxjs/toolkit";

function loadCart() {
  try {
    const raw = localStorage.getItem("cart_items_v1");
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function saveCart(items) {
  try {
    localStorage.setItem("cart_items_v1", JSON.stringify(items));
  } catch {
    // ignore
  }
}

const initialState = {
  items: loadCart(),
  toast: null, // ✅ { message, ts }
};

const cartSlice = createSlice({
  name: "cart",
  initialState,
  reducers: {
    addToCart: (state, action) => {
      const p = action.payload;
      if (!p || !p._id) return;

      const existing = state.items.find((x) => x._id === p._id);
      if (existing) {
        existing.qty = (existing.qty || 1) + 1;
        state.toast = { message: "Quantity updated in cart", ts: Date.now() };
      } else {
        state.items.push({
          _id: p._id,
          name: p.name,
          price: Number(p.price) || 0,
          imageUrl: p.imageUrl,
          inStock: p.inStock,
          category: p.category,
          description: p.description,
          qty: 1,
        });
        state.toast = { message: "Added to cart", ts: Date.now() };
      }

      saveCart(state.items);
    },

    increaseQty: (state, action) => {
      const id = action.payload;
      const item = state.items.find((x) => x._id === id);
      if (!item) return;

      item.qty = (item.qty || 1) + 1;
      state.toast = { message: "Quantity updated", ts: Date.now() };
      saveCart(state.items);
    },

    decreaseQty: (state, action) => {
      const id = action.payload;
      const item = state.items.find((x) => x._id === id);
      if (!item) return;

      const nextQty = (item.qty || 1) - 1;

      if (nextQty <= 0) {
        state.items = state.items.filter((x) => x._id !== id);
        state.toast = { message: "Removed from cart", ts: Date.now() };
      } else {
        item.qty = nextQty;
        state.toast = { message: "Quantity updated", ts: Date.now() };
      }

      saveCart(state.items);
    },

    removeFromCart: (state, action) => {
      const id = action.payload;
      state.items = state.items.filter((x) => x._id !== id);
      state.toast = { message: "Removed from cart", ts: Date.now() };
      saveCart(state.items);
    },

    clearCart: (state) => {
      state.items = [];
      state.toast = { message: "Cart cleared", ts: Date.now() };
      saveCart(state.items);
    },

    clearCartToast: (state) => {
      state.toast = null;
    },
  },
});

export const {
  addToCart,
  increaseQty,
  decreaseQty,
  removeFromCart,
  clearCart,
  clearCartToast,
} = cartSlice.actions;

export default cartSlice.reducer;
