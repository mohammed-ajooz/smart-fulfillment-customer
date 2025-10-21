import { useEffect, useState } from "react";
import { Trash2, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import { useToast } from "../components/ToastProvider";

const Cart = () => {
  const [cart, setCart] = useState(() => JSON.parse(localStorage.getItem("cart") || "[]"));
  const { addToast } = useToast();

  useEffect(() => {
    localStorage.setItem("cart", JSON.stringify(cart));
  }, [cart]);

  const handleRemove = (id) => {
    setCart((prev) => prev.filter((item) => item.id !== id));
    addToast("🗑️ Item removed from cart", { type: "info" });
  };

  const handleQuantityChange = (id, qty) => {
    setCart((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, qty: qty > 0 ? qty : 1 } : item
      )
    );
  };

  const total = cart.reduce((sum, item) => sum + item.price * item.qty, 0);

  if (cart.length === 0) {
    return (
      <div className="text-center py-20 text-gray-600 dark:text-gray-300 transition-colors duration-500">
        🛍️ Your cart is empty.
        <div className="mt-4">
          <Link
            to="/"
            className="px-5 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 dark:bg-blue-500 dark:hover:bg-blue-600 transition-colors"
          >
            Go Shopping
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-5xl mx-auto p-4">
      <h1 className="text-2xl font-bold mb-6 text-gray-800 dark:text-gray-100 transition-colors">
        🛒 Your Shopping Cart
      </h1>

      <div className="bg-white dark:bg-gray-900 shadow-md rounded-xl overflow-hidden transition-colors duration-500">
        <table className="w-full text-sm">
          <thead className="bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 transition-colors duration-500">
            <tr>
              <th className="text-left px-4 py-3">Product</th>
              <th className="text-center px-4 py-3">Quantity</th>
              <th className="text-right px-4 py-3">Price</th>
              <th className="text-right px-4 py-3">Subtotal</th>
              <th className="text-center px-4 py-3">Action</th>
            </tr>
          </thead>
          <tbody>
            {cart.map((item) => (
              <tr
                key={item.id}
                className="border-t border-gray-200 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors duration-300"
              >
                <td className="px-4 py-3 flex items-center gap-3">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-12 h-12 rounded object-cover shadow-sm"
                  />
                  <div>
                    <p className="font-medium text-gray-800 dark:text-gray-100">{item.name}</p>
                    <p className="text-gray-500 dark:text-gray-400 text-xs">{item.category}</p>
                  </div>
                </td>
                <td className="text-center px-4 py-3">
                  <input
                    type="number"
                    value={item.qty}
                    onChange={(e) =>
                      handleQuantityChange(item.id, Number(e.target.value))
                    }
                    className="w-16 border border-gray-300 dark:border-gray-600 rounded text-center bg-gray-50 dark:bg-gray-800 text-gray-800 dark:text-gray-100 focus:ring-2 focus:ring-blue-500 transition-all"
                    min="1"
                  />
                </td>
                <td className="text-right px-4 py-3 text-gray-700 dark:text-gray-200">
                  ${item.price}
                </td>
                <td className="text-right px-4 py-3 font-medium text-gray-800 dark:text-gray-100">
                  ${(item.price * item.qty).toFixed(2)}
                </td>
                <td className="text-center px-4 py-3">
                  <button
                    onClick={() => handleRemove(item.id)}
                    className="text-red-600 dark:text-red-400 hover:text-red-700 dark:hover:text-red-500 transition-colors"
                  >
                    <Trash2 size={18} />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Summary */}
      <div className="flex justify-end mt-6">
        <div className="w-full sm:w-1/3 bg-gray-50 dark:bg-gray-800 rounded-lg p-5 shadow-inner transition-colors duration-500">
          <div className="flex justify-between mb-2 text-gray-700 dark:text-gray-300">
            <span>Total Items:</span>
            <span>{cart.length}</span>
          </div>
          <div className="flex justify-between text-lg font-semibold text-blue-700 dark:text-blue-400">
            <span>Total:</span>
            <span>${total.toFixed(2)}</span>
          </div>
          <Link
            to="/checkout"
            className="mt-4 w-full inline-flex items-center justify-center gap-2 bg-blue-600 text-white dark:bg-blue-500 py-2 rounded-lg hover:bg-blue-700 dark:hover:bg-blue-600 transition-colors"
          >
            Proceed to Checkout <ArrowRight size={16} />
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Cart;
