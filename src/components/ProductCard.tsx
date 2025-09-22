import type { Product } from "../types/product";

export default function ProductCard({ product }: { product: Product }) {
  return (
    <div className="bg-white p-4 rounded-lg shadow hover:shadow-lg transition">
      <img
        src={product.imageUrl}
        alt={product.name}
        className="w-full h-40 object-cover rounded"
      />
      <div className="mt-2 flex justify-between items-center">
        <h2 className="text-lg font-semibold">{product.name}</h2>
        {product.isHot && (
          <span className="bg-red-500 text-white text-xs px-2 py-1 rounded">
            HOT
          </span>
        )}
      </div>
      <p className="text-gray-600">{product.category}</p>
      <div className="flex gap-2 mt-1">
        <span className="line-through text-gray-500">${product.price}</span>
        <span className="text-green-600 font-bold">${product.discountPrice}</span>
        <span className="text-red-500 text-sm">
          -{product.discountPercent}%
        </span>
      </div>
      <p className="text-sm text-yellow-500">
        ⭐ {product.ratingValue} ({product.ratingCount})
      </p>
    </div>
  );
}
