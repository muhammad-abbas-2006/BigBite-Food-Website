import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { motion, AnimatePresence } from "framer-motion";
import { CheckCircle2 } from "lucide-react";
import { clearCartToast } from "../features/cartSlice";

export default function CartToast() {
  const dispatch = useDispatch();
  const toast = useSelector((s) => s.cart?.toast);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (!toast) return;

    setVisible(true);

    const t1 = setTimeout(() => setVisible(false), 2000);
    const t2 = setTimeout(() => dispatch(clearCartToast()), 2400);

    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
    };
  }, [toast, dispatch]);

  return (
    <AnimatePresence>
      {toast && visible && (
        <motion.div
          initial={{ opacity: 0, y: 16, scale: 0.98 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 16, scale: 0.98 }}
          transition={{ duration: 0.18 }}
          className="fixed z-[9999] bottom-6 left-1/2 -translate-x-1/2"
        >
          <div className="flex items-center gap-3 rounded-2xl border border-black/10 bg-white shadow-lg px-4 py-3">
            <div className="h-9 w-9 rounded-xl bg-emerald-500/10 flex items-center justify-center">
              <CheckCircle2 className="w-5 h-5 text-emerald-600" />
            </div>
            <div className="text-sm font-medium text-gray-900">
              {toast.message}
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
