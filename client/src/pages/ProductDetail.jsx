import React, { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import { Star, Truck, ShieldCheck, Heart, ArrowLeft } from "lucide-react";
import api from "../lib/axios";
import { useDispatch } from "react-redux";
import { addToCart } from "../features/cartSlice";
import { Button } from "../components/ui/button";
import { motion } from "framer-motion";

const fetchProduct = async (id) => {
  const { data } = await api.get(`/products/getProduct/${id}`);
  return data.product;
};

export default function ProductDetail() {
  const { id } = useParams();
  const dispatch = useDispatch();
  const [isAdmin, setIsAdmin] = useState(false);

  const {
    data: product,
    isLoading,
    isError,
  } = useQuery({
    queryKey: ["product", id],
    queryFn: () => fetchProduct(id),
  });

  useEffect(() => {
    const fetchUserRole = async () => {
      try {
        const res = await api.get("/auth/me");
        const role = res.data?.user?.role;
        setIsAdmin(role === "admin" || role === "superadmin");
      } catch (e) {
        setIsAdmin(false);
      }
    };

    fetchUserRole();
  }, []);

  if (isLoading) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center">
        <div className="text-sm text-gray-500">Loading product...</div>
      </div>
    );
  }

  if (isError || !product) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center">
        <div className="text-sm text-red-500">Error loading product</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 via-white to-white">
      <div className="container mx-auto px-4 py-8">
        {/* Top bar */}
        <div className="flex items-center justify-between gap-4 mb-6">
          <Link
            to="/products"
            className="inline-flex items-center gap-2 text-sm text-gray-600 hover:text-gray-900"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Products
          </Link>

          <span className="text-xs font-medium px-3 py-1 rounded-full bg-black/5 text-gray-700">
            {product.category}
          </span>
        </div>

        {/* Main */}
        <div className="grid lg:grid-cols-2 gap-10">
          {/* Image + glow */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
            className="relative"
          >
            <div className="absolute -inset-2 bg-[radial-gradient(circle_at_30%_20%,rgba(99,102,241,0.18),transparent_55%),radial-gradient(circle_at_70%_70%,rgba(16,185,129,0.12),transparent_55%)] blur-xl" />
            <div className="relative rounded-2xl overflow-hidden border border-black/5 bg-white shadow-sm">
              <div className="aspect-square bg-gray-100 overflow-hidden group">
                <img
                  src={
                    product.imageUrl ||
                    "https://placehold.co/600x600?text=No+Image"
                  }
                  alt={product.name}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.05]"
                />
              </div>
            </div>
          </motion.div>

          {/* Details */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.08 }}
            className="space-y-6"
          >
            <div className="space-y-2">
              <h1 className="text-3xl md:text-4xl font-semibold text-gray-900 leading-tight">
                {product.name}
              </h1>

              {product.restaurantName && (
                <p className="text-sm text-[var(--color-primary)] font-semibold">
                  🏪 {product.restaurantName}
                </p>
              )}

              <div className="flex items-center gap-3 flex-wrap">
                <div className="flex items-center gap-1 text-yellow-500">
                  {[1, 2, 3, 4, 5].map((i) => (
                    <Star key={i} className="w-4 h-4 fill-current" />
                  ))}
                </div>
                <span className="text-sm text-gray-500">(24 reviews)</span>

                <span
                  className={`text-xs font-semibold px-2 py-1 rounded-full ${
                    product.inStock
                      ? "bg-emerald-500/15 text-emerald-700"
                      : "bg-rose-500/15 text-rose-700"
                  }`}
                >
                  {product.inStock ? "In Stock" : "Out of Stock"}
                </span>
              </div>
            </div>

            <div className="rounded-2xl border border-black/5 bg-white shadow-sm p-5">
              <div className="flex items-end justify-between gap-4">
                <div>
                  <p className="text-xs text-gray-500">Price</p>
                  <p className="text-3xl font-bold text-[var(--color-primary)]">
                    PKR {product.price?.toLocaleString()}
                  </p>
                </div>

                <Button
                  variant="outline"
                  size="icon"
                  className="rounded-xl border-gray-200 text-gray-500 hover:text-rose-600 hover:border-rose-200"
                >
                  <Heart className="w-5 h-5" />
                </Button>
              </div>

              <div className="mt-4 text-sm text-gray-600 leading-relaxed">
                {product.description}
              </div>

              <div className="mt-5 grid grid-cols-2 gap-3 text-sm text-gray-700">
                <div className="flex items-center gap-2 rounded-xl bg-gray-50 border border-gray-100 p-3">
                  <Truck className="w-5 h-5 text-[var(--color-accent)]" />
                  <span>Free delivery</span>
                </div>
                <div className="flex items-center gap-2 rounded-xl bg-gray-50 border border-gray-100 p-3">
                  <ShieldCheck className="w-5 h-5 text-[var(--color-accent)]" />
                  <span>Authenticity</span>
                </div>
              </div>

              <div className="mt-5 flex gap-3">
                {!isAdmin && (
                  <motion.div whileTap={{ scale: 0.98 }} className="flex-1">
                    <Button
                      className="w-full h-12 rounded-xl text-base shadow-sm hover:shadow-md transition-shadow bg-[var(--color-primary)]"
                      disabled={!product.inStock}
                      onClick={() => dispatch(addToCart(product))}
                    >
                      Add to Cart
                    </Button>
                  </motion.div>
                )}

                <Button
                  variant="outline"
                  className="h-12 rounded-xl border-gray-200 hover:bg-gray-50"
                  onClick={() => window.history.back()}
                >
                  Back
                </Button>
              </div>

              {!product.inStock && (
                <p className="mt-3 text-xs text-rose-600">
                  This product is currently out of stock.
                </p>
              )}
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
