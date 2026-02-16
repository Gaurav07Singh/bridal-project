import { Product } from '../lib/supabase';

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
  return (
    <div className="group relative bg-white rounded-lg overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300">
      <div className="relative overflow-hidden aspect-square">
        {product.badge && (
          <span className="absolute top-2 left-2 bg-yellow-400 text-xs font-semibold px-2 py-1 rounded z-10">
            {product.badge}
          </span>
        )}
        <img
          src={product.image_url}
          alt={product.name}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
        />
      </div>

      <div className="p-4">
        <h3 className="text-sm font-medium text-gray-800 mb-2 line-clamp-2 h-10">
          {product.name}
        </h3>

        <div className="flex items-center space-x-2 mb-3">
          <span className="text-lg font-semibold text-gray-900">
            Rs. {product.price.toLocaleString('en-IN', { minimumFractionDigits: 2 })}
          </span>
          {product.original_price && (
            <span className="text-sm text-gray-500 line-through">
              Rs. {product.original_price.toLocaleString('en-IN', { minimumFractionDigits: 2 })}
            </span>
          )}
        </div>

        <button className="w-full border border-gray-300 text-gray-700 py-2 px-4 hover:bg-rose-900 hover:text-white hover:border-rose-900 transition-colors duration-300 text-sm font-medium">
          ADD TO CART
        </button>
      </div>
    </div>
  );
}
