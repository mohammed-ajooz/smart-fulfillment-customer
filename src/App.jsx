import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { useEffect, useState } from "react";
import CustomerNavbar from "./components/CustomerNavbar";
import Home from "./pages/Home";
import ProductDetails from "./pages/ProductDetails";
import Cart from "./pages/Cart";
import Checkout from "./pages/Checkout";
import MyOrders from "./pages/MyOrders";
import ToastProvider from "./components/ToastProvider";
import OrderDetails from "./pages/OrderDetails";
import Profile from "./pages/Profile";

function App() {
  // 🌙 التحكم بالوضع الليلي
  const [dark, setDark] = useState(localStorage.getItem("theme") === "dark");
  const [animate, setAnimate] = useState(false);

  useEffect(() => {
    // تشغيل الأنميشن مؤقتًا عند التبديل
    setAnimate(true);
    const html = document.documentElement;
    html.classList.toggle("dark", dark);
    localStorage.setItem("theme", dark ? "dark" : "light");

    // إيقاف الأنميشن بعد 800ms
    const timer = setTimeout(() => setAnimate(false), 800);
    return () => clearTimeout(timer);
  }, [dark]);

  // 🛒 عداد السلة
  const [cartCount, setCartCount] = useState(0);
  useEffect(() => {
    const cart = JSON.parse(localStorage.getItem("cart") || "[]");
    setCartCount(cart.length);
  }, []);

  return (
    <ToastProvider>
      <Router>
        {/* 🌈 خلفية متدرجة مع تدرج ألوان وانعكاس */}
        <div
          className={`min-h-screen transition-all duration-700 ${
            dark
              ? "bg-gradient-to-br from-gray-900 via-indigo-900 to-gray-950 text-gray-100"
              : "bg-gradient-to-br from-blue-50 via-white to-gray-100 text-gray-800"
          }`}
        >
          {/* ✅ تمرير الخصائص للـ Navbar */}
          <CustomerNavbar dark={dark} setDark={setDark} cartCount={cartCount} />

          {/* ✨ تأثير وميض النصوص */}
          <main
            className={`max-w-7xl mx-auto px-4 py-6 transition-all duration-700 ${
              animate
                ? "animate-fadeSoft"
                : "opacity-100"
            }`}
          >
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/product/:id" element={<ProductDetails />} />
              <Route path="/order/:id" element={<OrderDetails />} />
              <Route path="/cart" element={<Cart />} />
              <Route path="/checkout" element={<Checkout />} />
              <Route path="/orders" element={<MyOrders />} />
              <Route path="/profile" element={<Profile />} />
            </Routes>
          </main>
        </div>
      </Router>
    </ToastProvider>
  );
}

export default App;
