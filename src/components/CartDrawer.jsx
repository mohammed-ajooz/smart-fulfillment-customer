// src/components/CartDrawer.jsx
import { motion, AnimatePresence } from "framer-motion";
import { X, Trash2, Minus, Plus } from "lucide-react";

const CartDrawer = ({
  open,
  onClose,
  items,
  onQtyChange,
  onRemove,
  onCheckout,
}) => {
  const subtotal = items.reduce((s, it) => s + it.price * it.qty, 0);

  return (
    <AnimatePresence>
      {open && (
        <>
          {/* Backdrop */}
          <motion.div
            className="fixed inset-0 bg-black/40 z-40"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
          />
          {/* Panel */}
          <motion.aside
            className="fixed right-0 top-0 h-full w-[92%] sm:w-[420px] bg-white z-50 shadow-xl flex flex-col"
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", stiffness: 260, damping: 26 }}
          >
            {/* Header */}
            <div className="flex items-center justify-between px-4 py-3 border-b">
              <h3 className="text-lg font-semibold">Your Cart</h3>
              <button
                onClick={onClose}
                className="p-2 hover:bg-gray-100 rounded-lg"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* List */}
            <div className="flex-1 overflow-auto p-4 space-y-3">
              {items.length === 0 ? (
                <div className="text-center text-gray-500 py-10">
                  Your cart is empty.
                </div>
              ) : (
                items.map((it) => (
                  <div
                    key={it.id}
                    className="flex items-center gap-3 border rounded-lg p-3"
                  >
                    <img
                      src={it.image}
                      alt={it.name}
                      className="w-16 h-16 object-cover rounded-md"
                    />
                    <div className="flex-1">
                      <div className="font-medium text-sm">{it.name}</div>
                      <div className="text-blue-700 font-semibold text-sm">
                        ${it.price.toFixed(2)}
                      </div>
                      {/* qty */}
                      <div className="mt-2 inline-flex items-center gap-2 border rounded-lg">
                        <button
                          className="p-1.5 hover:bg-gray-100"
                          onClick={() => onQtyChange(it.id, Math.max(1, it.qty - 1))}
                        >
                          <Minus className="w-4 h-4" />
                        </button>
                        <span className="px-2 text-sm">{it.qty}</span>
                        <button
                          className="p-1.5 hover:bg-gray-100"
                          onClick={() => onQtyChange(it.id, it.qty + 1)}
                        >
                          <Plus className="w-4 h-4" />
                        </button>
                      </div>
                    </div>

                    <button
                      className="p-2 hover:bg-red-50 text-red-600 rounded-lg"
                      onClick={() => onRemove(it.id)}
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                ))
              )}
            </div>

            {/* Footer */}
            <div className="border-t p-4 space-y-3">
              <div className="flex justify-between text-sm">
                <span className="text-gray-600">Subtotal</span>
                <span className="font-semibold">${subtotal.toFixed(2)}</span>
              </div>
              <button
                disabled={items.length === 0}
                onClick={onCheckout}
                className="w-full bg-blue-600 text-white py-2.5 rounded-lg hover:bg-blue-700 disabled:opacity-50"
              >
                Proceed to Checkout
              </button>
            </div>
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
};

export default CartDrawer;
