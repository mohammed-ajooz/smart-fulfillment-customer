import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, SlidersHorizontal, RotateCcw } from "lucide-react";

const FilterDrawer = ({ onApply }) => {
  const [show, setShow] = useState(false);
  const defaultFilters = {
    search: "",
    category: "All",
    minPrice: "",
    maxPrice: "",
    rating: "All",
    sort: "Newest",
  };
  const [filters, setFilters] = useState(defaultFilters);

  const handleApply = () => {
    onApply?.(filters);
    setShow(false);
  };

  const handleReset = () => {
    setFilters(defaultFilters);
    onApply?.(defaultFilters);
  };

  const categories = ["All", "Electronics", "Clothes", "Food", "Furniture"];
  const sortOptions = ["Newest", "Price: Low → High", "Price: High → Low", "Top Rated"];

  return (
    <>
      {/* Mobile button */}
      <button
        onClick={() => setShow(true)}
        className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 md:hidden"
      >
        <SlidersHorizontal size={18} /> Filters
      </button>

      {/* Desktop Sidebar */}
      <div className="hidden md:block w-64 bg-white dark:bg-gray-800 rounded-xl shadow p-4 h-fit sticky top-20">
        <div className="flex justify-between items-center mb-3">
          <h2 className="font-semibold text-gray-700 dark:text-gray-200">Filters</h2>
          <button
            onClick={handleReset}
            className="flex items-center gap-1 text-xs text-gray-500 hover:text-blue-600 dark:hover:text-blue-400 transition"
          >
            <RotateCcw size={14} /> Reset
          </button>
        </div>

        {/* Search */}
        <input
          type="text"
          placeholder="🔍 Search..."
          value={filters.search}
          onChange={(e) => setFilters({ ...filters, search: e.target.value })}
          className="w-full border rounded-lg px-3 py-2 mb-3 dark:bg-gray-700 dark:text-gray-100"
        />

        {/* Category */}
        <label className="text-sm font-medium">Category</label>
        <select
          value={filters.category}
          onChange={(e) => setFilters({ ...filters, category: e.target.value })}
          className="w-full border rounded-lg px-3 py-2 mb-3 dark:bg-gray-700 dark:text-gray-100"
        >
          {categories.map((c) => (
            <option key={c}>{c}</option>
          ))}
        </select>

        {/* Price */}
        <label className="text-sm font-medium">Price Range ($)</label>
        <div className="flex gap-2 mb-3">
          <input
            type="number"
            placeholder="Min"
            value={filters.minPrice}
            onChange={(e) => setFilters({ ...filters, minPrice: e.target.value })}
            className="w-1/2 border rounded-lg px-2 py-2 dark:bg-gray-700 dark:text-gray-100"
          />
          <input
            type="number"
            placeholder="Max"
            value={filters.maxPrice}
            onChange={(e) => setFilters({ ...filters, maxPrice: e.target.value })}
            className="w-1/2 border rounded-lg px-2 py-2 dark:bg-gray-700 dark:text-gray-100"
          />
        </div>

        {/* Rating */}
        <label className="text-sm font-medium">Rating</label>
        <select
          value={filters.rating}
          onChange={(e) => setFilters({ ...filters, rating: e.target.value })}
          className="w-full border rounded-lg px-3 py-2 mb-3 dark:bg-gray-700 dark:text-gray-100"
        >
          <option>All</option>
          <option value="4">4★ & up</option>
          <option value="3">3★ & up</option>
          <option value="2">2★ & up</option>
        </select>

        {/* Sort */}
        <label className="text-sm font-medium">Sort By</label>
        <select
          value={filters.sort}
          onChange={(e) => setFilters({ ...filters, sort: e.target.value })}
          className="w-full border rounded-lg px-3 py-2 mb-4 dark:bg-gray-700 dark:text-gray-100"
        >
          {sortOptions.map((s) => (
            <option key={s}>{s}</option>
          ))}
        </select>

        <button
          onClick={handleApply}
          className="w-full bg-blue-600 text-white rounded-lg py-2 hover:bg-blue-700 transition"
        >
          Apply Filters
        </button>
      </div>

      {/* Drawer for Mobile */}
      <AnimatePresence>
        {show && (
          <motion.div
            initial={{ x: "-100%" }}
            animate={{ x: 0 }}
            exit={{ x: "-100%" }}
            transition={{ type: "spring", stiffness: 100 }}
            className="fixed inset-0 bg-black bg-opacity-40 z-50 flex"
          >
            <div className="bg-white dark:bg-gray-800 w-72 h-full p-4 shadow-lg flex flex-col">
              <div className="flex justify-between items-center mb-3">
                <h2 className="text-lg font-semibold text-gray-700 dark:text-gray-200">
                  Filters
                </h2>
                <button
                  onClick={() => setShow(false)}
                  className="text-gray-500 hover:text-gray-800 dark:hover:text-gray-300"
                >
                  <X size={20} />
                </button>
              </div>

              {/* Reset button */}
              <button
                onClick={handleReset}
                className="flex items-center gap-1 mb-4 text-sm text-gray-500 hover:text-blue-600 dark:hover:text-blue-400"
              >
                <RotateCcw size={14} /> Reset Filters
              </button>

              {/* Filters Content */}
              <div className="flex-1 overflow-y-auto space-y-3">
                <input
                  type="text"
                  placeholder="🔍 Search..."
                  value={filters.search}
                  onChange={(e) => setFilters({ ...filters, search: e.target.value })}
                  className="w-full border rounded-lg px-3 py-2 dark:bg-gray-700 dark:text-gray-100"
                />

                <select
                  value={filters.category}
                  onChange={(e) => setFilters({ ...filters, category: e.target.value })}
                  className="w-full border rounded-lg px-3 py-2 dark:bg-gray-700 dark:text-gray-100"
                >
                  {categories.map((c) => (
                    <option key={c}>{c}</option>
                  ))}
                </select>

                <div className="flex gap-2">
                  <input
                    type="number"
                    placeholder="Min"
                    value={filters.minPrice}
                    onChange={(e) => setFilters({ ...filters, minPrice: e.target.value })}
                    className="w-1/2 border rounded-lg px-2 py-2 dark:bg-gray-700 dark:text-gray-100"
                  />
                  <input
                    type="number"
                    placeholder="Max"
                    value={filters.maxPrice}
                    onChange={(e) => setFilters({ ...filters, maxPrice: e.target.value })}
                    className="w-1/2 border rounded-lg px-2 py-2 dark:bg-gray-700 dark:text-gray-100"
                  />
                </div>

                <select
                  value={filters.rating}
                  onChange={(e) => setFilters({ ...filters, rating: e.target.value })}
                  className="w-full border rounded-lg px-3 py-2 dark:bg-gray-700 dark:text-gray-100"
                >
                  <option>All</option>
                  <option value="4">4★ & up</option>
                  <option value="3">3★ & up</option>
                  <option value="2">2★ & up</option>
                </select>

                <select
                  value={filters.sort}
                  onChange={(e) => setFilters({ ...filters, sort: e.target.value })}
                  className="w-full border rounded-lg px-3 py-2 dark:bg-gray-700 dark:text-gray-100"
                >
                  {sortOptions.map((s) => (
                    <option key={s}>{s}</option>
                  ))}
                </select>
              </div>

              <button
                onClick={handleApply}
                className="mt-4 bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition"
              >
                Apply Filters
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default FilterDrawer;
