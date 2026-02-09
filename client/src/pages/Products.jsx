import React, { useMemo, useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import { useDispatch } from "react-redux";
import { addToCart } from "../features/cartSlice";
import { motion, AnimatePresence } from "framer-motion";
import api from "../lib/axios";
import { Button } from "../components/ui/button";

const fetchProducts = async () => {
  const { data } = await api.get("/products/getAllProducts");
  return data.products;
};

const Products = () => {
  const [isAdmin, setIsAdmin] = useState(false);

  const {
    data: products,
    isLoading,
    isError,
  } = useQuery({
    queryKey: ["products"],
    queryFn: fetchProducts,
  });

  const [filter, setFilter] = useState("all");
  const dispatch = useDispatch();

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

  // ✅ Build categories from real data (fallback to your mock list if empty)
  const categories = useMemo(() => {
    const unique = Array.from(
      new Set((products || []).map((p) => p.category).filter(Boolean)),
    );

    if (unique.length > 0) return unique;

    // fallback (your original mock categories)
    return ["apparel", "decor", "crafts"];
  }, [products]);

  const filteredProducts = useMemo(() => {
    return (products || []).filter(
      (p) => filter === "all" || p.category === filter,
    );
  }, [products, filter]);

  if (isLoading)
    return (
      <div className="min-h-screen flex justify-center items-center bg-gradient-to-b from-gray-50 to-white">
        <div className="text-sm text-gray-500">Loading products...</div>
      </div>
    );

  if (isError) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-gradient-to-b from-gray-50 to-white">
        <div className="text-center bg-white border border-black/5 rounded-2xl p-8 shadow-sm">
          <h2 className="text-2xl font-semibold text-rose-600 mb-2">
            Error Loading Products
          </h2>
          <p className="text-gray-500">Please try again later.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 via-white to-white">
      <div className="container mx-auto px-4 py-10">
        {/* Header */}
        <div className="flex flex-col lg:flex-row justify-between items-start lg:items-end gap-6 mb-8">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[var(--color-primary)]/10 text-[var(--color-primary)] text-xs font-bold">
              🍔 BigBite Kitchen
              <span className="h-1.5 w-1.5 rounded-full bg-[var(--color-accent)]" />
              Fresh & Hot
            </div>

            <h1 className="mt-3 text-4xl md:text-5xl font-display font-bold text-gray-900 leading-tight">
              Delicious{" "}
              <span className="text-[var(--color-primary)]">Meals</span>
            </h1>
            <p className="text-gray-600 mt-2 max-w-xl">
              Order your favorite dishes from BigBite. Fresh ingredients, fast delivery, unforgettable taste. Get food within 30 minutes!
            </p>
          </div>

          {/* Category Pills */}
          <div className="w-full lg:w-auto">
            <div className="flex items-center gap-2 overflow-x-auto pb-2">
              <Button
                variant={filter === "all" ? "primary" : "outline"}
                size="sm"
                onClick={() => setFilter("all")}
                className="rounded-full px-4"
              >
                All
              </Button>

              {categories.map((cat) => (
                <Button
                  key={cat}
                  variant={filter === cat ? "primary" : "outline"}
                  size="sm"
                  onClick={() => setFilter(cat)}
                  className="capitalize rounded-full px-4"
                >
                  {cat}
                </Button>
              ))}
            </div>
          </div>
        </div>

        {/* Grid */}
        <motion.div
          layout
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
        >
          <AnimatePresence>
            {filteredProducts?.map((product) => (
              <motion.div
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                key={product._id}
                className="group bg-white rounded-2xl shadow-sm hover:shadow-xl transition-all duration-300 border border-black/5 overflow-hidden"
              >
                {/* Link ONLY around image + content */}
                <Link to={`/products/${product._id}`} className="block">
                  <div className="aspect-[4/5] overflow-hidden bg-gray-100 relative">
                    <img
                      src={
                        product.imageUrl ||
                        "https://placehold.co/400x500?text=No+Image"
                      }
                      alt={product.name}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.06]"
                    />

                    {/* Optional stock badge */}
                    <div className="absolute top-3 left-3">
                      <span
                        className={`text-[11px] font-semibold px-2 py-1 rounded-full ${
                          product.inStock
                            ? "bg-emerald-500/15 text-emerald-700"
                            : "bg-rose-500/15 text-rose-700"
                        }`}
                      >
                        {product.inStock ? "In Stock" : "Out"}
                      </span>
                    </div>

                    {/* nice overlay */}
                    <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity bg-gradient-to-t from-black/25 via-transparent to-transparent" />
                  </div>

                  <div className="p-4">
                    <div className="flex justify-between items-start mb-1 gap-3">
                      <h3 className="font-semibold text-[15px] text-gray-900 line-clamp-1 group-hover:text-[var(--color-primary)] transition-colors">
                        {product.name}
                      </h3>
                      <span className="font-bold text-[var(--color-primary)] whitespace-nowrap">
                        Rs. {product.price}
                      </span>
                    </div>
                    {product.restaurantName && (
                      <p className="text-xs text-[var(--color-primary)] font-semibold mb-1">
                        🏪 {product.restaurantName}
                      </p>
                    )}
                    <p className="text-sm text-gray-500 line-clamp-2 mb-2">
                      {product.description}
                    </p>
                    <p className="text-xs text-gray-400">Tap to view details</p>
                  </div>
                </Link>

                {/* ✅ Quick Add OUTSIDE Link → never navigates */}
                {!isAdmin && (
                  <div className="px-4 pb-4">
                    <Button
                      className="w-full rounded-xl bg-[var(--color-primary)] hover:opacity-95"
                      disabled={!product.inStock}
                      onClick={() => dispatch(addToCart(product))}
                    >
                      Quick Add
                    </Button>
                  </div>
                )}
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* Empty State */}
        {(!filteredProducts || filteredProducts.length === 0) && (
          <div className="text-center py-20">
            <div className="inline-block bg-white border border-black/5 rounded-2xl p-8 shadow-sm">
              <p className="text-gray-700 font-medium">No products found.</p>
              <p className="text-gray-500 text-sm mt-1">
                Try selecting a different category.
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Products;
