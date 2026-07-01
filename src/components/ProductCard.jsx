// components/ProductCard.jsx

export default function ProductCard({ product }) {

  // Prevent crash if product is undefined
  if (!product) return null;

  return (
    <div className="bg-white border border-gray-200 rounded-2xl p-3 hover:shadow-lg duration-300">

      {/* Image */}
      <div className="w-full h-36 overflow-hidden rounded-xl">

        <img
          src={product.thumbnail}
          alt={product.title}
          className="w-full h-full object-cover"
        />

      </div>

      {/* Delivery */}
      <div className="mt-3">

        <span className="bg-gray-100 text-[11px] font-semibold px-2 py-1 rounded">
          10 MINS
        </span>

      </div>

      {/* Title */}
      <h2 className="font-semibold text-sm mt-3 line-clamp-2 min-h-[40px]">

        {product.title}

      </h2>

      {/* Weight */}
      <p className="text-gray-500 text-sm mt-1">

        {product.weight || "500 g"}

      </p>

      {/* Price + Button */}
      <div className="flex items-center justify-between mt-4">

        <span className="font-bold text-sm">

          ₹{product.price}

        </span>

        <button className="border border-green-600 text-green-600 text-sm font-semibold px-4 py-1 rounded-lg hover:bg-green-600 hover:text-white duration-300">

          ADD

        </button>

      </div>

    </div>
  );
}