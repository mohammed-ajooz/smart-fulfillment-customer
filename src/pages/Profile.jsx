import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { User, Mail, MapPin, Phone, Edit3, Save, Package } from "lucide-react";

const Profile = () => {
  const [editing, setEditing] = useState(false);
  const [user, setUser] = useState({
    name: "Mohammed Ajooz",
    email: "mohammed@example.com",
    phone: "+964 770 000 0000",
    city: "Erbil, Iraq",
    avatar: "https://i.pravatar.cc/150?img=12",
  });

  const [stats, setStats] = useState({
    orders: 14,
    delivered: 11,
    pending: 3,
  });

  const [form, setForm] = useState(user);

  // Load user info from localStorage if exists
  useEffect(() => {
    const saved = localStorage.getItem("profile");
    if (saved) setUser(JSON.parse(saved));
  }, []);

  const handleSave = () => {
    setUser(form);
    localStorage.setItem("profile", JSON.stringify(form));
    setEditing(false);
  };

  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg p-6"
      >
        {/* Header */}
        <div className="flex flex-col sm:flex-row items-center sm:items-start gap-6 border-b pb-6 mb-6">
          <img
            src={user.avatar}
            alt="avatar"
            className="w-28 h-28 rounded-full object-cover border-4 border-blue-500"
          />
          <div className="flex-1 text-center sm:text-left">
            <h1 className="text-2xl font-bold text-gray-800 dark:text-gray-100">
              {user.name}
            </h1>
            <p className="text-gray-500 dark:text-gray-400">{user.city}</p>
            <div className="flex justify-center sm:justify-start gap-3 mt-3">
              {editing ? (
                <button
                  onClick={handleSave}
                  className="px-4 py-2 bg-blue-600 text-white rounded-lg flex items-center gap-2 hover:bg-blue-700"
                >
                  <Save size={18} /> Save Changes
                </button>
              ) : (
                <button
                  onClick={() => setEditing(true)}
                  className="px-4 py-2 bg-gray-200 dark:bg-gray-700 dark:text-gray-100 rounded-lg flex items-center gap-2 hover:bg-gray-300 dark:hover:bg-gray-600"
                >
                  <Edit3 size={18} /> Edit Profile
                </button>
              )}
            </div>
          </div>
        </div>

        {/* Profile Form */}
        <div className="grid sm:grid-cols-2 gap-6">
          {[
            { label: "Full Name", value: "name", icon: <User size={18} /> },
            { label: "Email Address", value: "email", icon: <Mail size={18} /> },
            { label: "Phone Number", value: "phone", icon: <Phone size={18} /> },
            { label: "City", value: "city", icon: <MapPin size={18} /> },
          ].map((field) => (
            <div key={field.value}>
              <label className="block text-sm font-medium text-gray-600 dark:text-gray-300 mb-1">
                {field.label}
              </label>
              <div className="flex items-center border rounded-lg px-3 py-2 dark:bg-gray-700">
                {field.icon}
                {editing ? (
                  <input
                    type="text"
                    value={form[field.value]}
                    onChange={(e) =>
                      setForm({ ...form, [field.value]: e.target.value })
                    }
                    className="flex-1 ml-2 bg-transparent outline-none text-gray-800 dark:text-gray-100"
                  />
                ) : (
                  <span className="ml-2 text-gray-700 dark:text-gray-200">
                    {user[field.value]}
                  </span>
                )}
              </div>
            </div>
          ))}
        </div>

        {/* Stats Section */}
        <div className="mt-10 border-t pt-6">
          <h2 className="text-xl font-semibold text-gray-800 dark:text-gray-100 mb-4 flex items-center gap-2">
            <Package size={20} /> Order Summary
          </h2>
          <div className="grid grid-cols-3 gap-4 text-center">
            <div className="bg-blue-100 dark:bg-blue-900/40 rounded-lg p-4">
              <p className="text-2xl font-bold text-blue-700 dark:text-blue-400">
                {stats.orders}
              </p>
              <p className="text-sm text-gray-600 dark:text-gray-400">
                Total Orders
              </p>
            </div>
            <div className="bg-green-100 dark:bg-green-900/40 rounded-lg p-4">
              <p className="text-2xl font-bold text-green-700 dark:text-green-400">
                {stats.delivered}
              </p>
              <p className="text-sm text-gray-600 dark:text-gray-400">
                Delivered
              </p>
            </div>
            <div className="bg-yellow-100 dark:bg-yellow-900/40 rounded-lg p-4">
              <p className="text-2xl font-bold text-yellow-700 dark:text-yellow-400">
                {stats.pending}
              </p>
              <p className="text-sm text-gray-600 dark:text-gray-400">
                In Progress
              </p>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export default Profile;
