import { configureStore } from "@reduxjs/toolkit";
import todoReducer from "../features/todoSlice";
import cartReducer from "../features/cartSlice";
import { productApi } from "../services/products";

export const store = configureStore({
  reducer: {
    todo: todoReducer,
    cart: cartReducer, // ✅ ADD THIS
    [productApi.reducerPath]: productApi.reducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware().concat(productApi.middleware),
});
