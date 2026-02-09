import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Button } from "../components/ui/button";
import { Link } from "react-router-dom";
import { useGetProductsQuery } from "../services/products";
import { useDispatch } from "react-redux";
import { addToCart } from "../features/cartSlice";
import api from "../lib/axios";

export default function Home() {
  const dispatch = useDispatch();
  const [userRole, setUserRole] = useState(null);
  const [isAdmin, setIsAdmin] = useState(false);

  const { data, isLoading, isError } = useGetProductsQuery();
  const products = data?.products || []; // your backend returns { message, products }

  useEffect(() => {
    const fetchUserRole = async () => {
      try {
        const res = await api.get("/auth/me");
        const role = res.data?.user?.role;
        setUserRole(role);
        setIsAdmin(role === "admin" || role === "superadmin");
      } catch (e) {
        // User not logged in or error fetching
        setIsAdmin(false);
      }
    };

    fetchUserRole();
  }, []);

  return (
    <div className="flex flex-col gap-16 pb-16">
      {/* Hero Section - Hidden for Admins */}
      {!isAdmin && (
        <section className="relative h-[80vh] w-full bg-[var(--color-primary)] text-[var(--color-primary-foreground)] overflow-hidden flex items-center justify-center">
        <div
          className="absolute inset-0 opacity-20 pointer-events-none"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.4'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
          }}
        />

        <div className="container mx-auto px-4 relative z-10 grid md:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="space-y-6"
          >
            <div className="inline-block px-3 py-1 bg-[var(--color-accent)] text-[var(--color-accent-foreground)] rounded-full text-xs font-bold uppercase tracking-widest mb-2">
              🚚 Fast Delivery
            </div>

            <h1 className="text-5xl md:text-7xl font-bold font-display leading-tight text-white">
              Taste the <br />{" "}
              <span className="text-yellow-300">Difference</span>
            </h1>

            <p className="text-lg md:text-xl opacity-90 max-w-lg leading-relaxed">
              Order your favorite meals in minutes. Fresh, delicious, and delivered
              hot to your doorstep. Experience food like never before!
            </p>

            <div className="flex gap-4 pt-4">
              <Link to="/products">
                <Button
                  size="lg"
                 className="bg-[var(--color-accent)] text-[var(--color-accent-foreground)] hover:bg-white hover:text-[var(--color-primary)] text-lg px-8 py-6"

                >
                  Shop Now
                </Button>
              </Link>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9, rotate: -5 }}
            animate={{ opacity: 1, scale: 1, rotate: 0 }}
            transition={{ duration: 0.8, delay: 0.2, type: "spring" }}
            className="relative hidden md:block"
          >
            <motion.div 
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 3, repeat: Infinity }}
              className="absolute inset-0 bg-[var(--color-accent)]/30 rounded-full blur-3xl -z-10"
            />
            <img
              src="https://static.vecteezy.com/system/resources/previews/027/564/797/large_2x/burger-with-flying-ingredients-and-splashes-and-fire-on-a-dark-background-generative-ai-free-photo.jpg"
              alt="Delicious Burger"
              className="relative rounded-3xl shadow-2xl object-cover h-[500px] w-full transform hover:scale-105 transition-transform duration-300"
            />
          </motion.div>
        </div>
      </section>
      )}

      <br />

      {/* Featured Products */}
      <section className="container mx-auto px-4">
        <div className="flex items-end justify-between gap-6 mb-10">
          <div>
            <h2 className="text-3xl font-display font-bold">
              🍽️ Popular Meals
            </h2>
            <p className="text-sm opacity-70 mt-2">
              Most loved dishes by our customers
            </p>
          </div>

          <Link to="/products" className="hidden md:block">
            <Button variant="accent" className="font-bold">
              View All
            </Button>
          </Link>
        </div>

        {isLoading ? (
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
            {Array.from({ length: 8 }).map((_, i) => (
              <div
                key={i}
                className="rounded-xl overflow-hidden border border-white/10 bg-white/5 animate-pulse"
              >
                <div className="h-40 bg-white/10" />
                <div className="p-4 space-y-3">
                  <div className="h-4 bg-white/10 rounded" />
                  <div className="h-4 bg-white/10 rounded w-2/3" />
                  <div className="h-8 bg-white/10 rounded" />
                </div>
              </div>
            ))}
          </div>
        ) : isError ? (
          <div className="rounded-lg border border-white/10 bg-white/5 p-6">
            <p className="font-medium">Unable to load products.</p>
            <p className="text-sm opacity-70 mt-1">
              Check your backend port. Your RTK Query baseUrl must match your
              server port.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
            {products.slice(0, 8).map((p) => (
              <motion.div
                key={p._id}
                whileHover={{ y: -6 }}
                transition={{ type: "spring", stiffness: 260, damping: 18 }}
                className="group rounded-2xl overflow-hidden border border-black/5 bg-white shadow-sm hover:shadow-xl transition-all"
              >
                {/* Image */}
                <div className="relative h-44 bg-gradient-to-b from-gray-50 to-gray-100 overflow-hidden">
                  <img
                    src={p.imageUrl}
                    alt={p.name}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.06]"
                    loading="lazy"
                    onError={(e) => {
                      e.currentTarget.src =
                        "data:image/svg+xml;charset=utf-8," +
                        encodeURIComponent(
                          `<svg xmlns='http://www.w3.org/2000/svg' width='800' height='500'>
                <rect width='100%' height='100%' fill='#f3f4f6'/>
                <text x='50%' y='50%' dominant-baseline='middle' text-anchor='middle' fill='#6b7280' font-family='Arial' font-size='24'>
                  No Image
                </text>
              </svg>`,
                        );
                    }}
                  />

                  {/* Top badges */}
                  <div className="absolute top-3 left-3 flex gap-2">
                    <motion.span 
                      animate={{ scale: [1, 1.05, 1] }}
                      transition={{ duration: 2, repeat: Infinity }}
                      className="text-[10px] font-semibold px-2 py-1 rounded-full bg-[var(--color-primary)]/90 text-white"
                    >
                      🔥 Hot Deal
                    </motion.span>
                    <span
                      className={`text-[11px] font-semibold px-2 py-1 rounded-full ${
                        p.inStock
                          ? "bg-emerald-500/90 text-white"
                          : "bg-red-500/90 text-white"
                      }`}
                    >
                      {p.inStock ? "✓ Ready" : "❌ Sold Out"}
                    </span>
                  </div>

                  {/* Subtle overlay */}
                  <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity bg-gradient-to-t from-black/25 via-transparent to-transparent" />
                </div>

                {/* Content */}
                <div className="p-4">
                  <div className="flex items-start justify-between gap-3">
                    <div className="min-w-0">
                      <h3 className="font-semibold text-[15px] leading-snug text-gray-900 line-clamp-2">
                        {p.name}
                      </h3>
                      {p.restaurantName && (
                        <p className="text-xs text-[var(--color-primary)] font-semibold mt-0.5 line-clamp-1">
                          🏪 {p.restaurantName}
                        </p>
                      )}
                      <p className="text-xs text-gray-500 mt-1 line-clamp-1">
                        {p.category}
                      </p>
                    </div>

                    <div className="text-right shrink-0">
                      <div className="text-[11px] text-gray-500">Price</div>
                      <div className="text-lg font-bold text-[var(--color-primary)]">
                        ${p.price}
                      </div>
                    </div>
                  </div>

                  {/* Divider */}
                  <div className="my-4 h-px bg-gray-100" />

                  {/* Actions */}
                  <div className="grid grid-cols-2 gap-2">
                    <Link to={`/products/${p._id}`}>
                      <Button
                        variant="outline"
                        className="w-full rounded-xl border-2 border-gray-200 hover:border-[var(--color-primary)] hover:bg-white/80 transition-all duration-300"
                      >
                        View Details
                      </Button>
                    </Link>

                    {!isAdmin && (
                      <motion.div
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                      >
                        <Button
                          className="w-full rounded-xl bg-[var(--color-primary)] hover:bg-[var(--color-accent)] text-white font-bold shadow-lg"
                          onClick={() => dispatch(addToCart(p))}
                          disabled={!p.inStock}
                        >
                          🛒 Add
                        </Button>
                      </motion.div>
                    )}
                  </div>

                  {/* Micro text */}
                  <p className="mt-3 text-[11px] text-gray-500">
                    Premium quality • Secure checkout
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
