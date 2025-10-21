import { useParams, useNavigate } from "react-router-dom";
import { ArrowLeft, Truck, CheckCircle, Clock } from "lucide-react";
import { useEffect, useState } from "react";

const OrderDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [order, setOrder] = useState(null);

  const statusIcons = {
    Processing: <Clock className="text-yellow-600 w-5 h-5" />,
    Shipped: <Truck className="text-blue-600 w-5 h-5" />,
    Delivered: <CheckCircle className="text-green-600 w-5 h-5" />,
  };

  useEffect(() => {
    const orders = JSON.parse(localStorage.getItem("orders") || "[]");
    const found = orders.find((o) => o.id === id);
    setOrder(found);
  }, [id]);

  if (!order) {
    return (
      <div className="text-center py-20 text-gray-500">
        Order not found
        <div className="mt-4">
          <button
            onClick={() => navigate("/orders")}
            className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
          >
            Back to Orders
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto p-6 bg-white dark:bg-gray-800 rounded-xl shadow">
      {/* Back Button */}
      <button
        onClick={() => navigate(-1)}
        className="flex items-center gap-2 text-gray-500 hover:text-blue-600 mb-6 transition"
      >
        <ArrowLeft size={18} /> Back
      </button>

      {/* Header */}
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold">
          Order <span className="text-blue-600">#{order.id}</span>
        </h1>
        <div className="flex items-center gap-2 text-gray-700">
          {statusIcons[order.status]} <b>{order.status}</b>
        </div>
      </div>

      <div className="border-t border-gray-200 pt-4 grid md:grid-cols-2 gap-6">
        <div>
          <h3 className="text-lg font-semibold mb-2">Order Info</h3>
          <p className="text-gray-600">
            <b>Date:</b> {order.date}
          </p>
          <p className="text-gray-600">
            <b>Items:</b> {order.items}
          </p>
          <p className="text-gray-600">
            <b>Total:</b> ${order.total}
          </p>
        </div>

        <div>
          <h3 className="text-lg font-semibold mb-2">Shipping Info</h3>
          <p className="text-gray-600">
            <b>Name:</b> {order.name || "Customer Name"}
          </p>
          <p className="text-gray-600">
            <b>City:</b> {order.city || "Erbil"}
          </p>
          <p className="text-gray-600">
            <b>Address:</b> {order.address || "Default Address"}
          </p>
        </div>
      </div>

      <div className="mt-6">
        <h3 className="text-lg font-semibold mb-2">Items Ordered</h3>
        <div className="bg-gray-50 dark:bg-gray-700 rounded-lg p-4 text-gray-700 dark:text-gray-200">
          <p>🛍️ Example items list (to be filled from API or cart data)</p>
          <ul className="list-disc pl-6 mt-2 space-y-1">
            <li>Item 1 - Qty: 2</li>
            <li>Item 2 - Qty: 1</li>
            <li>Item 3 - Qty: 3</li>
          </ul>
        </div>
      </div>

      <div className="mt-8 text-right">
        <button
          onClick={() => navigate("/orders")}
          className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 transition"
        >
          Back to My Orders
        </button>
      </div>
    </div>
  );
};

export default OrderDetails;
