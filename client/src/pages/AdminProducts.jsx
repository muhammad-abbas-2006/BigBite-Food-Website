import React, { useEffect, useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Plus,
  Pencil,
  Trash2,
  RefreshCw,
  Package,
  Shield,
  Layers,
  CheckCircle2,
  XCircle,
  Image as ImageIcon,
  Search as SearchIcon,
  AlertTriangle,
} from "lucide-react";
import api from "../lib/axios";
import { Button } from "../components/ui/button";
import { Input } from "../components/ui/input";

const emptyForm = {
  name: "",
  description: "",
  price: "",
  category: "",
  imageUrl: "",
  inStock: true,
};

function safeNumber(val) {
  const n = Number(val);
  return Number.isFinite(n) ? n : 0;
}

function clsx(...arr) {
  return arr.filter(Boolean).join(" ");
}

const fadeUp = {
  hidden: { opacity: 0, y: 10 },
  show: { opacity: 1, y: 0 },
};

export default function AdminProducts() {
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  const [products, setProducts] = useState([]);
  const [q, setQ] = useState("");
  const [stockFilter, setStockFilter] = useState("all"); // all | in | out

  // add/edit modal
  const [modalOpen, setModalOpen] = useState(false);
  const [mode, setMode] = useState("add"); // add | edit
  const [selectedId, setSelectedId] = useState(null);
  const [form, setForm] = useState(emptyForm);

  // delete confirm modal
  const [confirmOpen, setConfirmOpen] = useState(false);
  const [deleteTarget, setDeleteTarget] = useState(null);

  const load = async () => {
    setError("");
    setLoading(true);
    try {
      const res = await api.get("/products/getAllProducts");
      setProducts(res.data?.products || []);
    } catch (e) {
      setError(e.response?.data?.message || "Failed to load products");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    load();
  }, []);

  const stats = useMemo(() => {
    const total = products.length;
    const inStock = products.filter((p) => !!p.inStock).length;
    const outStock = total - inStock;
    const categories = new Set((products || []).map((p) => (p.category || "").trim()).filter(Boolean));
    return {
      total,
      inStock,
      outStock,
      categories: categories.size,
    };
  }, [products]);

  const filtered = useMemo(() => {
    const s = q.trim().toLowerCase();

    let list = products;

    if (stockFilter === "in") list = list.filter((p) => !!p.inStock);
    if (stockFilter === "out") list = list.filter((p) => !p.inStock);

    if (!s) return list;

    return list.filter((p) => {
      return (
        (p.name || "").toLowerCase().includes(s) ||
        (p.category || "").toLowerCase().includes(s) ||
        (p.description || "").toLowerCase().includes(s)
      );
    });
  }, [products, q, stockFilter]);

  const openAdd = () => {
    setMode("add");
    setSelectedId(null);
    setForm(emptyForm);
    setError("");
    setModalOpen(true);
  };

  const openEdit = (p) => {
    setMode("edit");
    setSelectedId(p._id);
    setForm({
      name: p.name || "",
      description: p.description || "",
      price: String(p.price ?? ""),
      category: p.category || "",
      imageUrl: p.imageUrl || "",
      inStock: !!p.inStock,
    });
    setError("");
    setModalOpen(true);
  };

  const closeModal = () => {
    if (saving) return;
    setModalOpen(false);
  };

  const submit = async () => {
    setError("");

    // minimal validation
    if (!form.name.trim()) return setError("Name is required");
    if (!form.category.trim()) return setError("Category is required");
    if (!String(form.price).trim()) return setError("Price is required");
    if (!form.imageUrl.trim()) return setError("Image URL is required");
    if (!form.description.trim()) return setError("Description is required");

    const payload = {
      name: form.name.trim(),
      description: form.description.trim(),
      price: safeNumber(form.price),
      category: form.category.trim(),
      imageUrl: form.imageUrl.trim(),
      inStock: !!form.inStock,
    };

    setSaving(true);
    try {
      if (mode === "add") {
        await api.post("/products/addProduct", payload);
      } else {
        await api.patch(`/products/updateProduct/${selectedId}`, payload);
      }
      setModalOpen(false);
      await load();
    } catch (e) {
      setError(e.response?.data?.error || e.response?.data?.message || "Save failed");
    } finally {
      setSaving(false);
    }
  };

  const askDelete = (p) => {
    setDeleteTarget(p);
    setConfirmOpen(true);
  };

  const closeConfirm = () => {
    if (saving) return;
    setConfirmOpen(false);
    setDeleteTarget(null);
  };

  const remove = async () => {
    if (!deleteTarget?._id) return;
    setError("");
    setSaving(true);
    try {
      await api.delete(`/products/deleteProduct/${deleteTarget._id}`);
      setConfirmOpen(false);
      setDeleteTarget(null);
      await load();
    } catch (e) {
      setError(e.response?.data?.error || e.response?.data?.message || "Delete failed");
    } finally {
      setSaving(false);
    }
  };

  const stockPill = (p) => {
    return p.inStock ? (
      <span className="inline-flex items-center gap-1 text-[11px] font-semibold px-2 py-1 rounded-full bg-emerald-500/10 text-emerald-700 border border-emerald-500/15">
        <CheckCircle2 className="w-3.5 h-3.5" />
        In Stock
      </span>
    ) : (
      <span className="inline-flex items-center gap-1 text-[11px] font-semibold px-2 py-1 rounded-full bg-rose-500/10 text-rose-700 border border-rose-500/15">
        <XCircle className="w-3.5 h-3.5" />
        Out
      </span>
    );
  };

  return (
    <div className="min-h-[calc(100vh-120px)]">
      {/* Dashboard Header */}
      <div className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-[var(--color-primary)] via-[var(--color-primary)] to-black/90" />
        <div className="absolute inset-0 opacity-20 pointer-events-none">
          <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <pattern id="admin-grid" width="48" height="48" patternUnits="userSpaceOnUse">
                <path d="M 48 0 L 0 0 0 48" fill="none" stroke="rgba(255,255,255,0.22)" strokeWidth="1" />
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#admin-grid)" />
          </svg>
        </div>

        <div className="container mx-auto px-4 pt-8 pb-10 relative z-10">
          <motion.div initial="hidden" animate="show" variants={fadeUp} transition={{ duration: 0.35 }}>
            <div className="inline-flex items-center gap-2 text-xs font-semibold px-3 py-1.5 rounded-full bg-white/10 border border-white/15 text-white/90">
              <Shield className="w-4 h-4" />
              Admin Dashboard
              <span className="opacity-70">•</span>
              Products
            </div>

            <div className="mt-4 flex flex-col md:flex-row md:items-end md:justify-between gap-6">
              <div>
                <h1 className="text-3xl md:text-4xl font-display font-bold text-white">
                  Product Management
                </h1>
                <p className="text-white/70 mt-2 max-w-2xl text-sm md:text-base">
                  Manage catalog items with a clean workflow — add, update, and remove products.
                </p>
              </div>

              <div className="flex items-center gap-2">
                <Button
                  variant="outline"
                  className="rounded-xl border-white/20 bg-white/10 text-white hover:bg-white/15"
                  onClick={load}
                  disabled={loading}
                >
                  <RefreshCw className={clsx("w-4 h-4 mr-2", loading && "animate-spin")} />
                  Refresh
                </Button>

                <Button className="rounded-xl" onClick={openAdd}>
                  <Plus className="w-4 h-4 mr-2" />
                  Add Product
                </Button>
              </div>
            </div>
          </motion.div>

          {/* Stats */}
          <motion.div
            initial="hidden"
            animate="show"
            variants={fadeUp}
            transition={{ duration: 0.35, delay: 0.05 }}
            className="mt-7 grid grid-cols-2 md:grid-cols-4 gap-3"
          >
            <StatCard icon={<Package className="w-5 h-5" />} label="Total" value={stats.total} />
            <StatCard icon={<CheckCircle2 className="w-5 h-5" />} label="In Stock" value={stats.inStock} />
            <StatCard icon={<XCircle className="w-5 h-5" />} label="Out" value={stats.outStock} />
            <StatCard icon={<Layers className="w-5 h-5" />} label="Categories" value={stats.categories} />
          </motion.div>
        </div>
      </div>

      {/* Body */}
      <div className="container mx-auto px-4 py-8">
        {/* Toolbar */}
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4 mb-5">
          <div className="w-full lg:max-w-md relative">
            <SearchIcon className="w-4 h-4 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <Input
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder="Search products (name, category, description)..."
              className="rounded-2xl pl-9"
            />
          </div>

          <div className="flex items-center gap-2">
            <Button
              variant={stockFilter === "all" ? "primary" : "outline"}
              className="rounded-xl"
              onClick={() => setStockFilter("all")}
            >
              All
            </Button>
            <Button
              variant={stockFilter === "in" ? "primary" : "outline"}
              className="rounded-xl"
              onClick={() => setStockFilter("in")}
            >
              In Stock
            </Button>
            <Button
              variant={stockFilter === "out" ? "primary" : "outline"}
              className="rounded-xl"
              onClick={() => setStockFilter("out")}
            >
              Out
            </Button>
          </div>
        </div>

        {/* Error */}
        {error && (
          <div className="mb-5 rounded-2xl border border-rose-200 bg-rose-50 px-4 py-3 text-rose-700">
            {error}
          </div>
        )}

        {/* List */}
        {loading ? (
          <SkeletonList />
        ) : filtered.length === 0 ? (
          <EmptyState onAdd={openAdd} />
        ) : (
          <>
            {/* Desktop: table-like */}
            <div className="hidden md:block rounded-3xl border border-black/10 bg-white shadow-sm overflow-hidden">
              <div className="grid grid-cols-12 gap-4 px-6 py-4 text-xs font-semibold text-gray-500 bg-gray-50 border-b border-black/5">
                <div className="col-span-5">Product</div>
                <div className="col-span-2">Category</div>
                <div className="col-span-2">Price</div>
                <div className="col-span-2">Stock</div>
                <div className="col-span-1 text-right">Actions</div>
              </div>

              <div className="divide-y divide-black/5">
                {filtered.map((p) => (
                  <motion.div
                    key={p._id}
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.2 }}
                    className="grid grid-cols-12 gap-4 px-6 py-4 hover:bg-gray-50/60 transition-colors"
                  >
                    <div className="col-span-5 flex items-center gap-3">
                      <div className="w-14 h-14 rounded-2xl bg-black/5 overflow-hidden border border-black/5 flex items-center justify-center">
                        {p.imageUrl ? (
                          <img
                            src={p.imageUrl}
                            alt={p.name}
                            className="w-full h-full object-cover"
                            loading="lazy"
                            onError={(e) => {
                              e.currentTarget.style.display = "none";
                            }}
                          />
                        ) : (
                          <ImageIcon className="w-6 h-6 text-gray-400" />
                        )}
                      </div>

                      <div className="min-w-0">
                        <div className="font-semibold text-gray-900 truncate">{p.name}</div>
                        <div className="text-sm text-gray-500 line-clamp-1">{p.description}</div>
                      </div>
                    </div>

                    <div className="col-span-2 flex items-center text-sm text-gray-700">
                      {p.category || "-"}
                    </div>

                    <div className="col-span-2 flex items-center text-sm font-semibold text-gray-900">
                      Rs. {p.price}
                    </div>

                    <div className="col-span-2 flex items-center">{stockPill(p)}</div>

                    <div className="col-span-1 flex items-center justify-end gap-2">
                      <Button
                        variant="outline"
                        className="rounded-xl"
                        onClick={() => openEdit(p)}
                      >
                        <Pencil className="w-4 h-4" />
                      </Button>

                      <Button
                        variant="outline"
                        className="rounded-xl border-rose-200 text-rose-700 hover:bg-rose-50"
                        onClick={() => askDelete(p)}
                      >
                        <Trash2 className="w-4 h-4" />
                      </Button>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>

            {/* Mobile: cards */}
            <motion.div layout className="md:hidden grid grid-cols-1 gap-4">
              <AnimatePresence>
                {filtered.map((p) => (
                  <motion.div
                    layout
                    key={p._id}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 10 }}
                    className="rounded-3xl border border-black/10 bg-white shadow-sm overflow-hidden"
                  >
                    <div className="h-44 bg-black/5 overflow-hidden">
                      <img
                        src={p.imageUrl}
                        alt={p.name}
                        className="w-full h-full object-cover"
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
                              </svg>`
                            );
                        }}
                      />
                    </div>

                    <div className="p-4">
                      <div className="flex items-start justify-between gap-3">
                        <div className="min-w-0">
                          <h3 className="font-semibold text-gray-900 truncate">{p.name}</h3>
                          <p className="text-xs text-gray-500 mt-1">{p.category || "-"}</p>
                        </div>
                        <div className="text-right">
                          <div className="font-bold text-[var(--color-primary)]">Rs. {p.price}</div>
                          <div className="mt-1">{stockPill(p)}</div>
                        </div>
                      </div>

                      <p className="text-sm text-gray-600 mt-3 line-clamp-2">{p.description}</p>

                      <div className="mt-4 flex items-center gap-2">
                        <Button variant="outline" className="rounded-xl flex-1" onClick={() => openEdit(p)}>
                          <Pencil className="w-4 h-4 mr-2" />
                          Edit
                        </Button>

                        <Button
                          variant="outline"
                          className="rounded-xl border-rose-200 text-rose-700 hover:bg-rose-50"
                          onClick={() => askDelete(p)}
                        >
                          <Trash2 className="w-4 h-4" />
                        </Button>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </AnimatePresence>
            </motion.div>
          </>
        )}
      </div>

      {/* Add/Edit Modal */}
      <AnimatePresence>
        {modalOpen && (
          <>
            <motion.div
              className="fixed inset-0 bg-black/45 z-[9998]"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={closeModal}
            />

            <motion.div
              className="fixed inset-0 z-[9999] flex items-center justify-center p-4"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 12 }}
            >
              <div className="w-full max-w-3xl rounded-[28px] bg-white shadow-2xl border border-black/10 overflow-hidden">
                <div className="px-6 py-4 border-b border-black/10 flex items-center justify-between">
                  <div>
                    <div className="text-xs text-gray-500">
                      {mode === "add" ? "Create product" : "Update product"}
                    </div>
                    <div className="text-lg font-semibold text-gray-900">
                      {mode === "add" ? "Add Product" : "Edit Product"}
                    </div>
                  </div>

                  <Button variant="ghost" className="rounded-xl" onClick={closeModal} disabled={saving}>
                    ✕
                  </Button>
                </div>

                <div className="p-6 grid grid-cols-1 lg:grid-cols-2 gap-5">
                  {/* Left: Form */}
                  <div className="space-y-4">
                    <div className="space-y-2">
                      <label className="text-sm font-medium">Name</label>
                      <Input
                        value={form.name}
                        onChange={(e) => setForm((s) => ({ ...s, name: e.target.value }))}
                        className="rounded-2xl"
                        placeholder="Product name"
                      />
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                      <div className="space-y-2">
                        <label className="text-sm font-medium">Category</label>
                        <Input
                          value={form.category}
                          onChange={(e) => setForm((s) => ({ ...s, category: e.target.value }))}
                          className="rounded-2xl"
                          placeholder="e.g. apparel"
                        />
                      </div>

                      <div className="space-y-2">
                        <label className="text-sm font-medium">Price</label>
                        <Input
                          value={form.price}
                          onChange={(e) => setForm((s) => ({ ...s, price: e.target.value }))}
                          className="rounded-2xl"
                          placeholder="e.g. 2500"
                        />
                      </div>
                    </div>

                    <div className="space-y-2">
                      <label className="text-sm font-medium">Image URL</label>
                      <Input
                        value={form.imageUrl}
                        onChange={(e) => setForm((s) => ({ ...s, imageUrl: e.target.value }))}
                        className="rounded-2xl"
                        placeholder="https://..."
                      />
                    </div>

                    <div className="space-y-2">
                      <label className="text-sm font-medium">Description</label>
                      <textarea
                        value={form.description}
                        onChange={(e) => setForm((s) => ({ ...s, description: e.target.value }))}
                        className="w-full min-h-[130px] rounded-2xl border border-black/10 px-4 py-3 outline-none focus:ring-2 focus:ring-[var(--color-primary)]/20"
                        placeholder="Brief product description..."
                      />
                    </div>

                    <div className="flex items-center justify-between gap-3 pt-1">
                      <label className="inline-flex items-center gap-2 text-sm font-medium">
                        <input
                          type="checkbox"
                          checked={!!form.inStock}
                          onChange={(e) => setForm((s) => ({ ...s, inStock: e.target.checked }))}
                        />
                        In Stock
                      </label>

                      <div className="flex items-center gap-2">
                        <Button variant="outline" className="rounded-xl" onClick={closeModal} disabled={saving}>
                          Cancel
                        </Button>

                        <Button className="rounded-xl" onClick={submit} disabled={saving}>
                          {saving ? "Saving..." : mode === "add" ? "Create" : "Update"}
                        </Button>
                      </div>
                    </div>
                  </div>

                  {/* Right: Preview */}
                  <div className="rounded-3xl border border-black/10 bg-gray-50 p-4">
                    <div className="text-xs font-semibold text-gray-500 mb-3">Preview</div>

                    <div className="rounded-3xl overflow-hidden border border-black/5 bg-white shadow-sm">
                      <div className="aspect-[4/3] bg-black/5 overflow-hidden flex items-center justify-center">
                        {form.imageUrl ? (
                          <img
                            src={form.imageUrl}
                            alt="preview"
                            className="w-full h-full object-cover"
                            onError={(e) => {
                              e.currentTarget.style.display = "none";
                            }}
                          />
                        ) : (
                          <div className="flex flex-col items-center text-gray-400">
                            <ImageIcon className="w-10 h-10" />
                            <div className="text-sm mt-2">Image preview</div>
                          </div>
                        )}
                      </div>

                      <div className="p-4">
                        <div className="flex items-start justify-between gap-3">
                          <div className="min-w-0">
                            <div className="font-semibold text-gray-900 truncate">
                              {form.name || "Product Name"}
                            </div>
                            <div className="text-xs text-gray-500 mt-1">
                              {form.category || "Category"}
                            </div>
                          </div>

                          <div className="text-right">
                            <div className="font-bold text-[var(--color-primary)]">
                              Rs. {form.price || "0"}
                            </div>
                            <div className="mt-1">
                              {form.inStock ? (
                                <span className="inline-flex items-center gap-1 text-[11px] font-semibold px-2 py-1 rounded-full bg-emerald-500/10 text-emerald-700 border border-emerald-500/15">
                                  <CheckCircle2 className="w-3.5 h-3.5" />
                                  In Stock
                                </span>
                              ) : (
                                <span className="inline-flex items-center gap-1 text-[11px] font-semibold px-2 py-1 rounded-full bg-rose-500/10 text-rose-700 border border-rose-500/15">
                                  <XCircle className="w-3.5 h-3.5" />
                                  Out
                                </span>
                              )}
                            </div>
                          </div>
                        </div>

                        <div className="text-sm text-gray-600 mt-3 line-clamp-3">
                          {form.description || "Description preview will appear here..."}
                        </div>
                      </div>
                    </div>

                    {error && (
                      <div className="mt-4 rounded-2xl border border-rose-200 bg-rose-50 px-4 py-3 text-rose-700 text-sm">
                        {error}
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* Delete Confirm Modal */}
      <AnimatePresence>
        {confirmOpen && (
          <>
            <motion.div
              className="fixed inset-0 bg-black/45 z-[9998]"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={closeConfirm}
            />

            <motion.div
              className="fixed inset-0 z-[9999] flex items-center justify-center p-4"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 12 }}
            >
              <div className="w-full max-w-md rounded-[26px] bg-white shadow-2xl border border-black/10 overflow-hidden">
                <div className="px-6 py-5">
                  <div className="flex items-start gap-3">
                    <div className="mt-1 w-10 h-10 rounded-2xl bg-amber-500/10 border border-amber-500/15 flex items-center justify-center">
                      <AlertTriangle className="w-5 h-5 text-amber-700" />
                    </div>

                    <div className="flex-1">
                      <div className="text-lg font-semibold text-gray-900">
                        Delete product?
                      </div>
                      <div className="text-sm text-gray-600 mt-1">
                        This will permanently delete{" "}
                        <span className="font-semibold">
                          {deleteTarget?.name || "this product"}
                        </span>
                        .
                      </div>
                    </div>
                  </div>

                  <div className="mt-6 flex items-center justify-end gap-2">
                    <Button
                      variant="outline"
                      className="rounded-xl"
                      onClick={closeConfirm}
                      disabled={saving}
                    >
                      Cancel
                    </Button>

                    <Button
                      className="rounded-xl bg-rose-600 hover:bg-rose-700"
                      onClick={remove}
                      disabled={saving}
                    >
                      {saving ? "Deleting..." : "Delete"}
                    </Button>
                  </div>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}

/* ---- small local components ---- */

function StatCard({ icon, label, value }) {
  return (
    <div className="rounded-2xl bg-white/10 border border-white/15 backdrop-blur px-4 py-3">
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 rounded-2xl bg-white/10 border border-white/15 flex items-center justify-center text-white">
          {icon}
        </div>
        <div>
          <div className="text-xs text-white/70 font-semibold">{label}</div>
          <div className="text-2xl font-bold text-white leading-tight">{value}</div>
        </div>
      </div>
    </div>
  );
}

function SkeletonList() {
  return (
    <div className="rounded-3xl border border-black/10 bg-white shadow-sm overflow-hidden">
      <div className="px-6 py-4 bg-gray-50 border-b border-black/5">
        <div className="h-4 w-40 bg-black/5 rounded animate-pulse" />
      </div>

      <div className="divide-y divide-black/5">
        {Array.from({ length: 7 }).map((_, i) => (
          <div key={i} className="px-6 py-4 flex items-center gap-4">
            <div className="w-14 h-14 rounded-2xl bg-black/5 animate-pulse" />
            <div className="flex-1">
              <div className="h-4 w-2/5 bg-black/5 rounded animate-pulse" />
              <div className="mt-2 h-4 w-3/5 bg-black/5 rounded animate-pulse" />
            </div>
            <div className="hidden md:block h-4 w-20 bg-black/5 rounded animate-pulse" />
            <div className="hidden md:block h-4 w-16 bg-black/5 rounded animate-pulse" />
          </div>
        ))}
      </div>
    </div>
  );
}

function EmptyState({ onAdd }) {
  return (
    <div className="rounded-3xl border border-black/10 bg-white shadow-sm p-10 text-center">
      <div className="mx-auto w-14 h-14 rounded-3xl bg-black/5 flex items-center justify-center">
        <Package className="w-7 h-7 text-gray-500" />
      </div>
      <div className="text-lg font-semibold text-gray-900 mt-4">No products found</div>
      <div className="text-sm text-gray-500 mt-1">
        Try clearing filters or add a new product to your catalog.
      </div>
      <div className="mt-5">
        <Button className="rounded-xl" onClick={onAdd}>
          <Plus className="w-4 h-4 mr-2" />
          Add Product
        </Button>
      </div>
    </div>
  );
}
