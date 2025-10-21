import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { CreditCard, Home, CheckCircle2 } from "lucide-react";
import { useToast } from "../components/ToastProvider";

const Checkout = () => {
  const navigate = useNavigate();
  const { addToast } = useToast();

  const [cart] = useState(() => JSON.parse(localStorage.getItem("cart") || "[]"));
  const [form, setForm] = useState({
    name: "",
    address: "",
    city: "",
    payment: "card",
  });

  const total = cart.reduce((sum, item) => sum + item.price * item.qty, 0);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.name || !form.address || !form.city) {
      addToast("Please fill all fields", { type: "error" });
      return;
    }

    // 🔹 إنشاء طلب جديد
    const newOrder = {
      id: "ORD-" + Math.floor(Math.random() * 10000),
      date: new Date().toISOString().split("T")[0],
      total,
      status: "Processing",
      items: cart.length,
    };

    // 🔹 حفظ الطلب في localStorage
    const orders = JSON.parse(localStorage.getItem("orders") || "[]");
    localStorage.setItem("orders", JSON.stringify([newOrder, ...orders]));

    // 🔹 إفراغ السلة
    localStorage.removeItem("cart");

    addToast("✅ Order placed successfully!", { type: "success" });

    // ⏳ انتقال بعد ثانيتين
    setTimeout(() => navigate("/orders"), 1500);
  };

  if (cart.length === 0) {
    return (
      <div className="text-center py-20 text-gray-500">
        🛒 No items to checkout.
        <div className="mt-4">
          <button
            onClick={() => navigate("/")}
            className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
          >
            Go Back Home
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto bg-white dark:bg-gray-800 shadow-lg rounded-xl p-6">
      <h1 className="text-2xl font-bold mb-6 flex items-center gap-2">
        <CreditCard /> Checkout
      </h1>

      <form onSubmit={handleSubmit} className="grid md:grid-cols-2 gap-6">
        {/* معلومات الشحن */}
        <div>
          <h2 className="text-lg font-semibold mb-3 flex items-center gap-2">
            <Home className="w-5 h-5 text-blue-600" /> Shipping Info
          </h2>

          <div className="space-y-3">
            <input
              type="text"
              name="name"
              value={form.name}
              onChange={handleChange}
              placeholder="Full Name"
              className="w-full border rounded px-3 py-2 focus:ring-2 focus:ring-blue-400 dark:bg-gray-700"
            />
            <input
              type="text"
              name="address"
              value={form.address}
              onChange={handleChange}
              placeholder="Address"
              className="w-full border rounded px-3 py-2 focus:ring-2 focus:ring-blue-400 dark:bg-gray-700"
            />
            <input
              type="text"
              name="city"
              value={form.city}
              onChange={handleChange}
              placeholder="City"
              className="w-full border rounded px-3 py-2 focus:ring-2 focus:ring-blue-400 dark:bg-gray-700"
            />
          </div>
        </div>

        {/* الدفع والمراجعة */}
        <div>
          <h2 className="text-lg font-semibold mb-3">Payment Method</h2>
          <div className="space-y-3 mb-6">
            <label className="flex items-center gap-2">
              <input
                type="radio"
                name="payment"
                value="card"
                checked={form.payment === "card"}
                onChange={handleChange}
              />
              Credit Card
            </label>
            <label className="flex items-center gap-2">
              <input
                type="radio"
                name="payment"
                value="cash"
                checked={form.payment === "cash"}
                onChange={handleChange}
              />
              Cash on Delivery
            </label>
          </div>

          <div className="bg-gray-50 dark:bg-gray-700 p-4 rounded-lg mb-4">
            <p className="text-gray-600 dark:text-gray-300">
              <b>Total Items:</b> {cart.length}
            </p>
            <p className="text-gray-600 dark:text-gray-300">
              <b>Amount:</b> ${total.toFixed(2)}
            </p>
          </div>

          <button
            type="submit"
            className="w-full flex items-center justify-center gap-2 bg-blue-600 text-white py-2.5 rounded-lg hover:bg-blue-700 transition"
          >
            <CheckCircle2 className="w-5 h-5" /> Place Order
          </button>
        </div>
      </form>
    </div>
  );
};

export default Checkout;
