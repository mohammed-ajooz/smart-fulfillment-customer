import { Link, useLocation } from "react-router-dom";

const categories = [
  { name: "All", icon: "✨" },
  { name: "Electronics", icon: "💻" },
  { name: "Clothes", icon: "👕" },
  { name: "Furniture", icon: "🪑" },
  { name: "Food", icon: "🍔" },
  { name: "Beauty", icon: "💄" },
];

const CustomerSidebar = () => {
  const location = useLocation();
  const search = new URLSearchParams(location.search);
  const current = search.get("category") || "All";

  return (
    <aside className="hidden md:flex flex-col w-64 bg-white shadow-lg border-r">
      <div className="p-4 text-xl font-semibold border-b">Categories</div>
      <nav className="flex-1 overflow-y-auto p-3">
        {categories.map((cat) => (
          <Link
            key={cat.name}
            to={`/?category=${cat.name}`}
            className={`flex items-center gap-3 p-2 rounded-lg transition ${
              current === cat.name
                ? "bg-blue-100 text-blue-700 font-semibold"
                : "hover:bg-gray-100 text-gray-700"
            }`}
          >
            <span className="text-lg">{cat.icon}</span>
            {cat.name}
          </Link>
        ))}
      </nav>
      <div className="p-3 text-center text-xs text-gray-400 border-t">
        © 2025 SmartLogix
      </div>
    </aside>
  );
};

export default CustomerSidebar;
