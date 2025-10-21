import { Link } from "react-router-dom";
import { ShoppingBag, Star } from "lucide-react";

const ProductCard = ({ product, onAdd }) => {
  return (
    <div className="bg-white rounded-2xl shadow-sm hover:shadow-xl transition-all duration-300 overflow-hidden group flex flex-col border border-gray-100">
      {/* ✅ صورة المنتج */}
      <div className="relative overflow-hidden">
        <Link to={`/product/${product.id}`}>
          <img
            src={product.image}
            alt={product.name}
            className="w-full h-56 object-cover transform group-hover:scale-105 transition-transform duration-500"
          />
        </Link>

        {/* شارة خصم إن وجدت */}
        {product.discount && (
          <span className="absolute top-2 left-2 bg-red-500 text-white text-xs font-semibold px-2 py-1 rounded-full shadow">
            -{product.discount}%
          </span>
        )}
      </div>

      {/* ✅ تفاصيل المنتج */}
      <div className="p-4 flex flex-col flex-1">
        <h3
          className="font-semibold text-gray-800 text-sm md:text-base mb-1 truncate"
          title={product.name}
        >
          {product.name}
        </h3>

        <p className="text-gray-500 text-xs md:text-sm mb-3">
          {product.category}
        </p>

        {/* ✅ التقييم */}
        <div className="flex items-center gap-1 text-yellow-400 text-xs mb-3">
          {[...Array(5)].map((_, i) => (
            <Star
              key={i}
              size={14}
              fill={i < (product.rating || 4) ? "#facc15" : "none"}
              stroke="#facc15"
            />
          ))}
          <span className="text-gray-500 text-xs ml-1">
            ({product.reviews || 32})
          </span>
        </div>

        {/* ✅ السعر وزر السلة */}
        <div className="flex justify-between items-center mt-auto">
          <div>
            <span className="font-bold text-blue-700 text-base">
              ${product.price}
            </span>
            {product.oldPrice && (
              <span className="text-gray-400 line-through text-xs ml-2">
                ${product.oldPrice}
              </span>
            )}
          </div>

          <button
            onClick={() => onAdd?.(product)}
            className="bg-blue-600 text-white p-2 rounded-full hover:bg-blue-700 shadow hover:shadow-md transition-transform duration-300 hover:scale-105"
            title="Add to cart"
          >
            <ShoppingBag className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
