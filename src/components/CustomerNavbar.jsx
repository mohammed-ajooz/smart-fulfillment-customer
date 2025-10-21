import { Link } from "react-router-dom";
import { ShoppingCart, Package, User, Search } from "lucide-react";
import ThemeToggle from "./ThemeToggle";

const CustomerNavbar = ({ dark, setDark, cartCount }) => {
  return (
    <header className="bg-white dark:bg-gray-900 shadow-sm border-b sticky top-0 z-40">
      <div className="max-w-6xl mx-auto flex justify-between items-center px-4 py-3">
        {/* Logo */}
        <Link to="/" className="text-2xl font-bold text-blue-700 dark:text-blue-400">
          SmartShop
        </Link>

        {/* Search */}
        <div className="hidden md:flex items-center bg-gray-100 dark:bg-gray-800 px-3 py-2 rounded-lg w-96">
          <Search className="text-gray-400 w-4 h-4" />
          <input
            type="text"
            placeholder="Search products..."
            className="bg-transparent outline-none px-2 w-full text-sm text-gray-800 dark:text-gray-100"
          />
        </div>

        {/* Icons */}
        {/* Icons */}
<div className="flex items-center gap-5 text-gray-600 dark:text-gray-300">
  <ThemeToggle dark={dark} setDark={setDark} />

  {[
    { to: "/orders", icon: <Package />, label: "Orders" },
    {
      to: "/cart",
      icon: (
        <div className="relative">
          <ShoppingCart />
          {cartCount > 0 && (
            <span className="absolute -top-2 -right-3 bg-red-500 text-white text-xs rounded-full px-1.5">
              {cartCount}
            </span>
          )}
        </div>
      ),
      label: "Cart",
    },
    { to: "/profile", icon: <User />, label: "Profile" },
  ].map((item, index) => (
    <Link
      key={index}
      to={item.to}
      className="hover:text-blue-600 dark:hover:text-blue-400 transition transform hover:scale-110 active:scale-95 duration-300"
      title={item.label}
    >
      <span className="animate-icon">{item.icon}</span>
    </Link>
  ))}
</div>

      </div>
    </header>
  );
};

export default CustomerNavbar;
