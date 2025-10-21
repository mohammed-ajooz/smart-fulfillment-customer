import { motion, AnimatePresence } from "framer-motion";
import { useState, useEffect } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import ProductCard from "../components/ProductCard";
import FilterDrawer from "../components/FilterDrawer";

const HERO_SLIDES = [
  {
    title: "Big Sale on Electronics ⚡",
    desc: "Up to 50% off on top brands — grab your deal now!",
    img: "https://images.unsplash.com/photo-1510552776732-03e61cf4b144?auto=format&fit=crop&w=1200&q=80",
    color: "from-blue-600 to-indigo-500",
  },
  {
    title: "Fashion Week 👗",
    desc: "Discover the latest trends and exclusive deals!",
    img: "https://images.unsplash.com/photo-1521335629791-ce4aec67dd47?auto=format&fit=crop&w=1200&q=80",
    color: "from-pink-500 to-red-400",
  },
  {
    title: "Home & Furniture 🛋️",
    desc: "Redesign your space — cozy deals you’ll love.",
    img: "https://images.unsplash.com/photo-1616628188417-8e0baf9433c4?auto=format&fit=crop&w=1200&q=80",
    color: "from-emerald-500 to-green-400",
  },
];

const MOCK_PRODUCTS = [
  { id: 1, name: "Smart Watch", price: 89, category: "Electronics", image: "https://picsum.photos/seed/1/600/400", rating: 4.5 },
  { id: 2, name: "Wireless Headphones", price: 59, category: "Electronics", image: "https://picsum.photos/seed/2/600/400", rating: 4.2 },
  { id: 3, name: "Leather Jacket", price: 120, category: "Fashion", image: "https://picsum.photos/seed/3/600/400", rating: 4.8 },
  { id: 4, name: "Office Chair", price: 150, category: "Home", image: "https://picsum.photos/seed/4/600/400", rating: 4.3 },
  { id: 5, name: "Chocolate Box", price: 10, category: "Food", image: "https://picsum.photos/seed/5/600/400", rating: 4.9 },
  { id: 6, name: "Face Cream", price: 25, category: "Beauty", image: "https://picsum.photos/seed/6/600/400", rating: 4.7 },
];

const CATEGORIES = [
  { name: "All", icon: "🛍️" },
  { name: "Electronics", icon: "📱" },
  { name: "Fashion", icon: "👕" },
  { name: "Home", icon: "🏠" },
  { name: "Food", icon: "🍫" },
  { name: "Beauty", icon: "💄" },
];

const Home = () => {
  const [activeSlide, setActiveSlide] = useState(0);
  const [activeCategory, setActiveCategory] = useState("All");
  const [filters, setFilters] = useState({});

  // Auto slide change every 4s
  useEffect(() => {
    const interval = setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  const nextSlide = () =>
    setActiveSlide((prev) => (prev + 1) % HERO_SLIDES.length);
  const prevSlide = () =>
    setActiveSlide((prev) => (prev === 0 ? HERO_SLIDES.length - 1 : prev - 1));

  // تصفية المنتجات حسب الفئة والفلاتر
  const filteredProducts = MOCK_PRODUCTS.filter((p) =>
    activeCategory === "All" ? true : p.category === activeCategory
  )
    .filter((p) =>
      filters.search
        ? p.name.toLowerCase().includes(filters.search.toLowerCase())
        : true
    )
    .filter((p) =>
      filters.minPrice ? p.price >= filters.minPrice : true
    )
    .filter((p) =>
      filters.maxPrice ? p.price <= filters.maxPrice : true
    )
    .filter((p) =>
      filters.rating && filters.rating !== "All"
        ? p.rating >= parseInt(filters.rating)
        : true
    );

  return (
    <div className="min-h-screen dark:bg-gray-900 dark:text-gray-100 transition-all">
      {/* 🖼️ Hero Carousel */}
      <section className="relative overflow-hidden rounded-2xl mb-10 max-w-7xl mx-auto">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeSlide}
            initial={{ opacity: 0, scale: 1.02 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.98 }}
            transition={{ duration: 0.8 }}
            className={`relative h-[360px] bg-gradient-to-r ${HERO_SLIDES[activeSlide].color} text-white flex flex-col md:flex-row justify-between items-center`}
          >
            <div className="p-8 space-y-3 max-w-lg z-10">
              <h1 className="text-4xl md:text-5xl font-bold">
                {HERO_SLIDES[activeSlide].title}
              </h1>
              <p className="text-blue-100 text-lg">
                {HERO_SLIDES[activeSlide].desc}
              </p>
              <button className="mt-4 px-6 py-3 bg-white text-blue-700 font-semibold rounded-lg shadow hover:bg-gray-100 transition">
                Shop Now
              </button>
            </div>

            <motion.img
              src={HERO_SLIDES[activeSlide].img}
              alt="slide"
              className="absolute inset-0 object-cover w-full h-full opacity-30"
            />
          </motion.div>
        </AnimatePresence>

        {/* Navigation Buttons */}
        <button
          onClick={prevSlide}
          className="absolute left-4 top-1/2 transform -translate-y-1/2 bg-white/60 hover:bg-white/90 p-2 rounded-full shadow"
        >
          <ChevronLeft className="text-gray-700" />
        </button>
        <button
          onClick={nextSlide}
          className="absolute right-4 top-1/2 transform -translate-y-1/2 bg-white/60 hover:bg-white/90 p-2 rounded-full shadow"
        >
          <ChevronRight className="text-gray-700" />
        </button>

        {/* Dots */}
        <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 flex gap-2">
          {HERO_SLIDES.map((_, idx) => (
            <div
              key={idx}
              className={`w-3 h-3 rounded-full transition-all ${
                idx === activeSlide ? "bg-white" : "bg-white/40"
              }`}
            ></div>
          ))}
        </div>
      </section>

      {/* 🧭 Categories */}
      <section className="max-w-7xl mx-auto mb-10 px-4">
        <div className="flex gap-3 overflow-x-auto pb-2">
          {CATEGORIES.map((cat) => (
            <button
              key={cat.name}
              onClick={() => setActiveCategory(cat.name)}
              className={`flex items-center gap-2 px-4 py-2 rounded-full whitespace-nowrap font-medium transition-all ${
                activeCategory === cat.name
                  ? "bg-blue-600 text-white shadow"
                  : "bg-gray-100 hover:bg-gray-200 dark:bg-gray-800 dark:hover:bg-gray-700 text-gray-700 dark:text-gray-300"
              }`}
            >
              <span>{cat.icon}</span>
              {cat.name}
            </button>
          ))}
        </div>
      </section>

      {/* 🏆 Featured Products + Filters */}
      <section className="max-w-7xl mx-auto px-4 mb-12">
        <div className="flex flex-col md:flex-row gap-6">
          {/* Filters */}
          <FilterDrawer onApply={(f) => setFilters(f)} />

          {/* Products */}
          <div className="flex-1">
            <h2 className="text-2xl font-bold mb-6">🔥 Featured Products</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
              {filteredProducts.map((p) => (
                <ProductCard key={p.id} product={p} onAdd={() => {}} />
              ))}
            </div>

            {/* No Results */}
            {filteredProducts.length === 0 && (
              <p className="text-gray-500 mt-6 text-center">
                No products found matching your filters.
              </p>
            )}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
