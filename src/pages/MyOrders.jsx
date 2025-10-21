import { useState, useEffect } from "react";
import { Clock, Truck, CheckCircle, Package, Eye } from "lucide-react";
import { Link } from "react-router-dom";

const statusStyles = {
  Processing: { color: "text-yellow-500", icon: <Clock size={18} /> },
  Shipped: { color: "text-blue-500", icon: <Truck size={18} /> },
  Delivered: { color: "text-green-500", icon: <CheckCircle size={18} /> },
};

const MyOrders = () => {
  const [filter, setFilter] = useState("All");
  const [orders, setOrders] = useState([]);

  useEffect(() => {
    const savedOrders = JSON.parse(localStorage.getItem("orders") || "[]");
    setOrders(savedOrders);
  }, []);

  const filteredOrders =
    filter === "All" ? orders : orders.filter((o) => o.status === filter);

  return (
    <div className="max-w-6xl mx-auto p-4 sm:p-6">
      <h1 className="text-2xl font-bold mb-6 flex items-center gap-2 text-gray-800 dark:text-gray-100">
        <Package /> My Orders
      </h1>

      {/* Filters */}
      <div className="flex flex-wrap gap-3 mb-6">
        {["All", "Processing", "Shipped", "Delivered"].map((f) => (
          <button
            key={f}
            onClick={() => setFilter(f)}
            className={`px-4 py-2 rounded-lg text-sm font-medium transition-all duration-300 ${
              filter === f
                ? "bg-blue-600 text-white shadow"
                : "bg-gray-100 hover:bg-gray-200 dark:bg-gray-800 dark:hover:bg-gray-700 text-gray-700 dark:text-gray-300"
            }`}
          >
            {f}
          </button>
        ))}
      </div>

      {/* Orders List */}
      {filteredOrders.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {filteredOrders.map((o) => (
            <div
              key={o.id}
              className="p-5 rounded-xl shadow-md bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-700 hover:shadow-lg transition-all duration-300"
            >
              <div className="flex justify-between items-center mb-3">
                <span className="text-xs text-gray-500 dark:text-gray-400">
                  Order ID: <b>{o.id}</b>
                </span>
                <span
                  className={`flex items-center gap-1 text-xs font-medium ${statusStyles[o.status]?.color}`}
                >
                  {statusStyles[o.status]?.icon}
                  {o.status}
                </span>
              </div>

              <div className="text-sm text-gray-700 dark:text-gray-300 space-y-1 mb-4">
                <p>Date: <b>{o.date}</b></p>
                <p>Items: <b>{o.items}</b></p>
                <p>Total: <b className="text-blue-600 dark:text-blue-400">${o.total}</b></p>
              </div>

              <div className="flex justify-end">
                <Link
                  to={`/order/${o.id}`}
                  className="inline-flex items-center gap-1 px-3 py-1.5 rounded-md text-sm bg-blue-600 text-white hover:bg-blue-700 dark:bg-blue-500 dark:hover:bg-blue-600 transition"
                >
                  <Eye size={16} /> View Details
                </Link>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="text-center py-20 text-gray-500 dark:text-gray-400">
          <p className="text-lg">No orders found.</p>
          <Link
            to="/"
            className="mt-4 inline-block px-5 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 dark:bg-blue-500 dark:hover:bg-blue-600 transition"
          >
            Start Shopping
          </Link>
        </div>
      )}
    </div>
  );
};

export default MyOrders;
