import { useParams, useNavigate } from "react-router-dom";
import { ShoppingBag, ArrowLeft, Heart } from "lucide-react";
import { useToast } from "../components/ToastProvider";
import { useState, useEffect } from "react";

const MOCK = [
  {
    id: 1,
    name: "Smart Watch",
    price: 89,
    category: "Electronics",
    image: "https://picsum.photos/seed/1/600/400",
    description: "High-quality smart watch with health tracking and notifications.",
  },
  {
    id: 2,
    name: "Desk Chair",
    price: 120,
    category: "Furniture",
    image: "https://picsum.photos/seed/2/600/400",
    description: "Ergonomic chair with adjustable height and soft leather.",
  },
  {
    id: 3,
    name: "Headphones",
    price: 45,
    category: "Electronics",
    image: "https://picsum.photos/seed/3/600/400",
    description: "Noise-cancelling headphones with rich bass and long battery life.",
  },
  {
    id: 4,
    name: "T-Shirt",
    price: 15,
    category: "Clothes",
    image: "https://picsum.photos/seed/4/600/400",
    description: "Comfortable cotton t-shirt with modern design.",
  },
  {
    id: 5,
    name: "Chocolate Box",
    price: 9,
    category: "Food",
    image: "https://picsum.photos/seed/5/600/400",
    description: "Delicious assorted chocolates for every occasion.",
  },
];

const ProductDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addToast } = useToast();
  const [wishlist, setWishlist] = useState(() => JSON.parse(localStorage.getItem("wishlist") || "[]"));

  const product = MOCK.find((p) => p.id === Number(id));

  const isFavorite = wishlist.some((item) => item.id === product?.id);

  useEffect(() => {
    localStorage.setItem("wishlist", JSON.stringify(wishlist));
  }, [wishlist]);

  if (!product) {
    return <div className="text-center mt-20 text-gray-500">Product not found</div>;
  }

  const handleAddToCart = () => {
    addToast(`${product.name} added to cart`, { type: "success" });
  };

  const handleWishlistToggle = () => {
    if (isFavorite) {
      setWishlist((prev) => prev.filter((item) => item.id !== product.id));
      addToast(`${product.name} removed from wishlist`, { type: "info" });
    } else {
      setWishlist((prev) => [...prev, product]);
      addToast(`${product.name} added to wishlist ❤️`, { type: "success" });
    }
  };

  return (
    <div className="max-w-5xl mx-auto py-10 px-4">
      <button
        onClick={() => navigate(-1)}
        className="flex items-center gap-2 text-gray-500 hover:text-blue-600 mb-6 transition"
      >
        <ArrowLeft size={18} /> Back
      </button>

      <div className="grid md:grid-cols-2 gap-10">
        {/* صورة المنتج */}
        <div className="relative bg-gray-100 dark:bg-gray-800 rounded-xl overflow-hidden">
          <img
            src={product.image}
            alt={product.name}
            className="w-full h-96 object-cover hover:scale-105 transition-transform duration-500"
          />
          <button
            onClick={handleWishlistToggle}
            className={`absolute top-4 right-4 p-2 rounded-full ${
              isFavorite ? "bg-red-500 text-white" : "bg-white text-gray-700"
            } shadow-md hover:scale-110 transition-transform`}
            title={isFavorite ? "Remove from Wishlist" : "Add to Wishlist"}
          >
            <Heart fill={isFavorite ? "currentColor" : "none"} className="w-5 h-5" />
          </button>
        </div>

        {/* التفاصيل */}
        <div>
          <h1 className="text-3xl font-bold text-gray-800 dark:text-gray-100 mb-3">
            {product.name}
          </h1>
          <p className="text-gray-500 dark:text-gray-400 mb-2">
            Category: <span className="font-medium">{product.category}</span>
          </p>
          <p className="text-lg text-gray-700 dark:text-gray-200 mb-6 leading-relaxed">
            {product.description}
          </p>

          <div className="flex items-center justify-between mb-8">
            <span className="text-2xl font-semibold text-blue-600 dark:text-blue-400">
              ${product.price}
            </span>

            <div className="flex gap-3">
              <button
                onClick={handleWishlistToggle}
                className={`px-5 py-2.5 rounded-lg flex items-center gap-2 font-medium transition ${
                  isFavorite
                    ? "bg-red-500 hover:bg-red-600 text-white"
                    : "bg-gray-200 dark:bg-gray-700 hover:bg-gray-300 dark:hover:bg-gray-600 text-gray-800 dark:text-gray-100"
                }`}
              >
                <Heart fill={isFavorite ? "currentColor" : "none"} className="w-4 h-4" />{" "}
                {isFavorite ? "Wishlisted" : "Add to Wishlist"}
              </button>

              <button
                onClick={handleAddToCart}
                className="bg-blue-600 text-white px-5 py-2.5 rounded-lg flex items-center gap-2 hover:bg-blue-700 transition"
              >
                <ShoppingBag className="w-5 h-5" /> Add to Cart
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetails;
