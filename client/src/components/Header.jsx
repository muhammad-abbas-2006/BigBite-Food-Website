import React, { useEffect, useMemo, useState } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import {
  ShoppingCart,
  User,
  Menu,
  Search,
  LogOut,
  X,
  Shield,
} from "lucide-react";
import { Button } from "./ui/button";
import { useSelector } from "react-redux";
import { motion, AnimatePresence } from "framer-motion";
import api from "../lib/axios";

const PatternBackground = () => (
  <div className="absolute inset-0 opacity-10 pointer-events-none overflow-hidden z-0">
    <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <pattern
          id="mughal-pattern"
          x="0"
          y="0"
          width="40"
          height="40"
          patternUnits="userSpaceOnUse"
        >
          <path
            d="M20 0L40 20L20 40L0 20Z"
            fill="none"
            stroke="currentColor"
            strokeWidth="1"
          />
          <circle
            cx="20"
            cy="20"
            r="5"
            fill="none"
            stroke="currentColor"
            strokeWidth="1"
          />
        </pattern>
      </defs>
      <rect
        x="0"
        y="0"
        width="100%"
        height="100%"
        fill="url(#mughal-pattern)"
      />
    </svg>
  </div>
);

export function Header() {
  const navigate = useNavigate();
  const location = useLocation();

  // ✅ Cart badge
  const cartCount = useSelector((s) =>
    (s.cart?.items || []).reduce((sum, it) => sum + (it.qty || 0), 0),
  );

  // ✅ Auth state via cookie session
  const [authLoading, setAuthLoading] = useState(true);
  const [user, setUser] = useState(null);

  // ✅ Mobile menu
  const [open, setOpen] = useState(false);

  const isAuthed = !!user;

  // ✅ Admin role check (UX only)
  const isAdmin = user?.role === "admin" || user?.role === "superadmin";

  // ✅ Superadmin role check (UX only)
  const isSuperAdmin = user?.role === "superadmin";

  useEffect(() => {
    let mounted = true;

    (async () => {
      try {
        const res = await api.get("/auth/me");
        if (!mounted) return;
        setUser(res.data?.user || null);
      } catch (e) {
        if (!mounted) return;
        setUser(null);
      } finally {
        if (!mounted) return;
        setAuthLoading(false);
      }
    })();

    return () => {
      mounted = false;
    };
  }, []);

  const handleLogout = async () => {
    try {
      await api.post("/auth/logout");
    } catch (e) {
      // even if it fails, we still reset UI to logged out (cookie might already be cleared)
    } finally {
      setUser(null);
      navigate("/", { replace: true });
    }
  };

  const authButtonsDesktop = useMemo(() => {
    if (authLoading) {
      return (
        <div className="hidden md:flex items-center gap-2">
          <div className="h-9 w-24 rounded-xl bg-white/10 animate-pulse" />
          <div className="h-9 w-24 rounded-xl bg-white/10 animate-pulse" />
        </div>
      );
    }

    if (isAuthed) {
      return (
        <div className="hidden md:flex items-center gap-2">
          <Button
            variant="ghost"
            className="text-[var(--color-primary-foreground)] hover:bg-white/10 rounded-xl"
            onClick={() => navigate("/account")}
          >
            <User className="w-4 h-4 mr-2" />
            {user?.name ? user.name : "Account"}
          </Button>

          <Button
            variant="outline"
            className="rounded-xl border-white/20 bg-white/5 text-[var(--color-primary-foreground)] hover:bg-white/10"
            onClick={handleLogout}
          >
            <LogOut className="w-4 h-4 mr-2" />
            Logout
          </Button>
        </div>
      );
    }

    return (
      <div className="hidden md:flex items-center gap-2">
        <Link to="/login" state={{ from: location }}>
          <Button
            variant="ghost"
            className="text-[var(--color-primary-foreground)] hover:bg-white/10 hover:text-[var(--color-accent)] rounded-xl"
          >
            Login
          </Button>
        </Link>

        <Link to="/signup">
          <Button variant="accent" size="sm" className="font-bold rounded-xl">
            Sign Up
          </Button>
        </Link>
      </div>
    );
  }, [authLoading, isAuthed, user, location, navigate]);

  return (
    <header className="sticky top-0 z-50 shadow-xl">
      <div className="relative bg-gradient-to-r from-[#8B0000] via-[#A20000] to-[#1a1a1a] text-white overflow-hidden">
        {/* Animated background */}
        <motion.div
          animate={{ x: [0, 20, -20, 0] }}
          transition={{ duration: 5, repeat: Infinity }}
          className="absolute inset-0 opacity-8 pointer-events-none"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.5'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
          }}
        />

        {/* subtle glass line */}
        <div className="absolute inset-x-0 bottom-0 h-1 bg-gradient-to-r from-white/0 via-white/40 to-white/0" />

        <div className="container mx-auto px-4 py-4 relative z-10 flex items-center justify-between gap-4">
          {/* Brand */}
          <Link to="/" className="flex items-center gap-2">
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, type: "spring", stiffness: 200 }}
              className="text-3xl md:text-4xl"
            >
              <img style={{height:'60px', borderRadius:'50%'}} src="https://www.creativefabrica.com/wp-content/uploads/2022/04/17/Burger-Logo-Design-Graphics-29136403-2-580x387.jpg" alt="" />
            </motion.div>
            <motion.h1
              initial={{ opacity: 0, y: -6 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35 }}
              className="text-2xl md:text-3xl font-bold font-display tracking-wider text-white"
            >
              BigBite
            </motion.h1>
            <span className="hidden md:inline-block text-xs px-2 py-1 rounded-full bg-white/20 border border-white/30 text-white/90">
              Fresh & Fast
            </span>
          </Link>

          {/* Nav */}
          <nav className="hidden md:flex items-center gap-8 ">
            <Link
              to="/"
              className="relative hover:text-white transition-colors pb-1 group"
            >
              <h1 style={{fontSize:'20px', color:'white'}}>Home</h1>
              <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-white group-hover:w-full transition-all duration-300" />
            </Link>

            <Link
              to="/products"
              className="relative hover:text-white transition-colors pb-1 group"
            >
              <h1 style={{fontSize:'20px', color:'white'}}>Order Now</h1>
              <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-white group-hover:w-full transition-all duration-300" />
            </Link>

            {/* ✅ Admin link (ONLY for admin, NOT for superadmin) */}
            {!authLoading && isAdmin && !isSuperAdmin && (
              <Link
                to="/admin/products"
                className="relative inline-flex items-center gap-2 hover:text-white transition-colors pb-1 group"
              >
                <Shield className="w-4 h-4" />
               <h1 style={{fontSize:'20px', color:'white'}}>Admin</h1>
                <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-white group-hover:w-full transition-all duration-300" />
              </Link>
            )}

            {/* ✅ Super Admin link (only for superadmin) */}
            {!authLoading && isSuperAdmin && (
              <Link
                to="/superadmin"
                className="relative inline-flex items-center gap-2 hover:text-white transition-colors pb-1 group"
              >
                <Shield className="w-4 h-4" />
                Super Admin
                <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-white group-hover:w-full transition-all duration-300" />
              </Link>
            )}
          </nav>

          {/* Actions */}
          <div className="flex items-center gap-2 md:gap-3">
            {/* Search (UI only for now) */}
            <motion.div whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.95 }}>
              <Button
                variant="ghost"
                size="icon"
                className="text-white hover:bg-white/20 rounded-full w-10 h-10"
                onClick={() => {
                  // You can later connect this to a search modal
                }}
              >
                <Search className="w-5 h-5" />
              </Button>
            </motion.div>

            {/* Cart */}
            <Link to="/cart">
              <motion.div whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.95 }}>
                <Button
                  variant="ghost"
                  size="icon"
                  className="text-white hover:bg-white/20 hover:text-white relative rounded-full w-10 h-10"
                >
                  <ShoppingCart className="w-5 h-5" />

                  {cartCount > 0 && (
                    <motion.span 
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      className="absolute -top-2 -right-2 h-5 min-w-[20px] px-1.5 bg-[var(--color-accent)] text-white text-[11px] flex items-center justify-center rounded-full font-bold shadow-lg pulse-hot"
                    >
                      {cartCount}
                    </motion.span>
                  )}
                </Button>
              </motion.div>
            </Link>

            {/* Desktop auth */}
            {authButtonsDesktop}

            {/* Mobile menu button */}
            <motion.div whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.95 }}>
              <Button
                variant="ghost"
                size="icon"
                className="md:hidden text-white hover:bg-white/20 rounded-full w-10 h-10"
                onClick={() => setOpen((v) => !v)}
              >
                {open ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </Button>
            </motion.div>
          </div>
        </div>

        {/* Mobile dropdown */}
        <AnimatePresence>
          {open && (
            <motion.div
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.2 }}
              className="md:hidden relative z-10 px-4 pb-4"
            >
              <div className="rounded-2xl border border-white/20 bg-white/10 backdrop-blur-md p-4 space-y-3 shadow-lg\">
                <Link
                  to="/"
                  className="block text-sm font-medium text-white hover:text-[var(--color-accent)] transition-colors"
                  onClick={() => setOpen(false)}
                >
                  Home
                </Link>

                <Link
                  to="/products"
                  className="block text-sm font-medium text-white hover:text-[var(--color-accent)] transition-colors"
                  onClick={() => setOpen(false)}
                >
                  🍕 Order Now
                </Link>

                {/* ✅ Admin link (ONLY for admin, NOT for superadmin) */}
                {!authLoading && isAdmin && !isSuperAdmin && (
                  <Link
                    to="/admin/products"
                    className="block text-sm font-medium hover:text-[var(--color-accent)]"
                    onClick={() => setOpen(false)}
                  >
                    Admin
                  </Link>
                )}

                {/* ✅ Super Admin link (mobile) */}
                {!authLoading && isSuperAdmin && (
                  <Link
                    to="/superadmin"
                    className="block text-sm font-medium hover:text-[var(--color-accent)]"
                    onClick={() => setOpen(false)}
                  >
                    Super Admin
                  </Link>
                )}

                <div className="h-px bg-white/10" />

                {/* Mobile auth */}
                {authLoading ? (
                  <div className="space-y-2">
                    <div className="h-10 rounded-xl bg-white/10 animate-pulse" />
                    <div className="h-10 rounded-xl bg-white/10 animate-pulse" />
                  </div>
                ) : isAuthed ? (
                  <div className="space-y-2">
                    <Button
                      className="w-full rounded-xl bg-white/10 hover:bg-white/15 text-[var(--color-primary-foreground)]"
                      onClick={() => {
                        setOpen(false);
                        navigate("/account");
                      }}
                    >
                      <User className="w-4 h-4 mr-2" />
                      {user?.name ? user.name : "Account"}
                    </Button>

                    <Button
                      variant="outline"
                      className="w-full rounded-xl border-white/20 bg-white/5 text-[var(--color-primary-foreground)] hover:bg-white/10"
                      onClick={() => {
                        setOpen(false);
                        handleLogout();
                      }}
                    >
                      <LogOut className="w-4 h-4 mr-2" />
                      Logout
                    </Button>
                  </div>
                ) : (
                  <div className="space-y-2">
                    <Link
                      to="/login"
                      state={{ from: location }}
                      onClick={() => setOpen(false)}
                    >
                      <Button className="w-full rounded-xl bg-white/10 hover:bg-white/15 text-[var(--color-primary-foreground)]">
                        Login
                      </Button>
                    </Link>
                    <Link to="/signup" onClick={() => setOpen(false)}>
                      <Button
                        variant="accent"
                        className="w-full rounded-xl font-bold"
                      >
                        Sign Up
                      </Button>
                    </Link>
                  </div>
                )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </header>
  );
}
