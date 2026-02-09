import React, { useMemo } from "react";
import { Link } from "react-router-dom";
import { Button } from "../components/ui/button";
import { Trash2, Minus, Plus, ShoppingBag, ArrowRight } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { useDispatch, useSelector } from "react-redux";
import {
  increaseQty,
  decreaseQty,
  removeFromCart,
  clearCart,
} from "../features/cartSlice";

export default function Cart() {
  const dispatch = useDispatch();
  const items = useSelector((state) => state.cart?.items || []);

  const subtotal = useMemo(() => {
    return items.reduce(
      (sum, x) => sum + (Number(x.price) || 0) * (x.qty || 1),
      0,
    );
  }, [items]);

  const totalQty = useMemo(() => {
    return items.reduce((sum, x) => sum + (x.qty || 1), 0);
  }, [items]);

  if (items.length === 0) {
    return (
      <div className="min-h-[80vh] bg-gradient-to-b from-gray-50 via-white to-white">
        <div className="container mx-auto px-4 py-16">
          <motion.div
            initial={{ opacity: 0, y: 14, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.45, ease: "easeOut" }}
            className="max-w-2xl mx-auto"
          >
            <div className="relative overflow-hidden rounded-3xl border border-black/5 bg-white shadow-sm">
              <div className="absolute inset-0 opacity-70 bg-[radial-gradient(circle_at_20%_20%,rgba(99,102,241,0.16),transparent_55%),radial-gradient(circle_at_80%_70%,rgba(16,185,129,0.12),transparent_55%)]" />
              <div className="relative p-10 text-center">
                <div className="mx-auto w-16 h-16 rounded-2xl bg-[var(--color-primary)]/10 flex items-center justify-center">
                  <span className="text-4xl">🛒</span>
                </div>

                <h2 className="mt-6 text-3xl md:text-4xl font-display font-bold text-gray-900">
                  Your BigBite cart is empty
                </h2>

                <p className="mt-3 text-gray-600 max-w-md mx-auto leading-relaxed">
                  No hungry stomach here? Browse our delicious menu and add your favorite meals!
                </p>

                <div className="mt-8 flex flex-col sm:flex-row gap-3 justify-center">
                  <Link to="/products">
                    <Button
                      size="lg"
                      className="rounded-xl bg-[var(--color-primary)] hover:opacity-95 shadow-sm"
                    >
                      Start Shopping
                      <ArrowRight className="w-4 h-4 ml-2" />
                    </Button>
                  </Link>
                  <Link to="/">
                    <Button
                      size="lg"
                      variant="outline"
                      className="rounded-xl border-gray-200 hover:bg-gray-50"
                    >
                      Back to Home
                    </Button>
                  </Link>
                </div>

                <p className="mt-6 text-xs text-gray-500">
                  Secure checkout • Fast delivery • Premium quality
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 via-white to-white">
      <div className="container mx-auto px-4 py-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, ease: "easeOut" }}
          className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-8"
        >
          <div>
            <h1 className="text-3xl md:text-4xl font-display font-bold text-gray-900">
              🛒 BigBite Order Cart
            </h1>
            <p className="text-gray-600 mt-2">
              {totalQty} item(s) — Ready to checkout your delicious meal!
            </p>
          </div>

          <div className="flex gap-3">
            <Link to="/products">
              <Button
                variant="outline"
                className="rounded-xl border-gray-200 hover:bg-gray-50"
              >
                Continue Shopping
              </Button>
            </Link>
            <Button
              variant="outline"
              className="rounded-xl border-rose-200 text-rose-700 hover:bg-rose-50"
              onClick={() => dispatch(clearCart())}
            >
              Clear Cart
            </Button>
          </div>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Items */}
          <div className="lg:col-span-2 rounded-2xl border border-black/5 bg-white shadow-sm overflow-hidden">
            <div className="p-5 border-b border-gray-100">
              <div className="text-sm font-semibold text-gray-900">Items</div>
              <div className="text-xs text-gray-500 mt-1">
                Adjust quantity or remove items
              </div>
            </div>

            <div className="p-4">
              <AnimatePresence>
                {items.map((item) => (
                  <motion.div
                    key={item._id}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 10 }}
                    transition={{ duration: 0.25 }}
                    className="flex gap-4 p-4 rounded-2xl border border-gray-100 hover:shadow-sm transition bg-white mb-4"
                  >
                    <div className="w-24 h-24 rounded-xl overflow-hidden bg-gray-100 shrink-0">
                      <img
                        src={
                          item.imageUrl ||
                          "https://placehold.co/200x200?text=No+Image"
                        }
                        alt={item.name}
                        className="w-full h-full object-cover"
                      />
                    </div>

                    <div className="flex-1 min-w-0">
                      <div className="flex items-start justify-between gap-3">
                        <div className="min-w-0">
                          <div className="font-semibold text-gray-900 line-clamp-1">
                            {item.name}
                          </div>
                          <div className="text-xs text-gray-500 mt-1 line-clamp-1">
                            {item.category || "—"}
                          </div>
                        </div>

                        <div className="text-right shrink-0">
                          <div className="text-xs text-gray-500">Price</div>
                          <div className="font-bold text-[var(--color-primary)]">
                            Rs. {Number(item.price || 0).toLocaleString()}
                          </div>
                        </div>
                      </div>

                      <div className="mt-4 flex items-center justify-between gap-3">
                        {/* Qty controls */}
                        <div className="inline-flex items-center gap-2 rounded-xl border border-gray-200 bg-gray-50 px-2 py-2">
                          <button
                            className="h-8 w-8 inline-flex items-center justify-center rounded-lg hover:bg-white active:scale-[0.98] transition"
                            onClick={() => dispatch(decreaseQty(item._id))}
                            aria-label="Decrease quantity"
                          >
                            <Minus className="w-4 h-4 text-gray-700" />
                          </button>

                          <div className="min-w-[34px] text-center font-semibold text-gray-900">
                            {item.qty || 1}
                          </div>

                          <button
                            className="h-8 w-8 inline-flex items-center justify-center rounded-lg hover:bg-white active:scale-[0.98] transition"
                            onClick={() => dispatch(increaseQty(item._id))}
                            aria-label="Increase quantity"
                          >
                            <Plus className="w-4 h-4 text-gray-700" />
                          </button>
                        </div>

                        {/* Remove */}
                        <Button
                          variant="outline"
                          className="rounded-xl border-rose-200 text-rose-700 hover:bg-rose-50"
                          onClick={() => dispatch(removeFromCart(item._id))}
                        >
                          <Trash2 className="w-4 h-4 mr-2" />
                          Remove
                        </Button>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>
          </div>

          {/* Summary */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35, ease: "easeOut" }}
            className="rounded-2xl border border-black/5 bg-white shadow-sm p-6 h-fit"
          >
            <h2 className="text-lg font-semibold text-gray-900">
              Order Summary
            </h2>

            <div className="mt-4 space-y-3 text-sm text-gray-600">
              <div className="flex justify-between">
                <span>Subtotal</span>
                <span className="font-semibold text-gray-900">
                  Rs. {subtotal.toLocaleString()}
                </span>
              </div>

              <div className="flex justify-between">
                <span>Shipping</span>
                <span className="font-medium text-gray-900">
                  Calculated at checkout
                </span>
              </div>

              <div className="h-px bg-gray-100 my-2" />

              <div className="flex justify-between">
                <span className="font-semibold text-gray-900">Total</span>
                <span className="font-bold text-[var(--color-primary)]">
                  Rs. {subtotal.toLocaleString()}
                </span>
              </div>
            </div>

            <Button className="w-full mt-6 rounded-xl bg-[var(--color-primary)] hover:opacity-95">
              Checkout
            </Button>

            <p className="mt-3 text-xs text-gray-500">
              Taxes and shipping calculated at checkout.
            </p>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
