import jewelry1 from '../lib/images/graphe-tween-K9zyG48nxIg-unsplash.jpg';
import jewelry2 from '../lib/images/ankitha-v-rao-AJIwIMN4XLw-unsplash.jpg';
import jewelry3 from '../lib/images/pexels-mysara-hassan-116278479-29038003.jpg';
import jewelry4 from '../lib/images/onkar-singh-xwdjxCVfhJw-unsplash.jpg';
import jewelry5 from '../lib/images/anik-das-CEaFv7IlgLU-unsplash.jpg';
import jewelry6 from '../lib/images/hush-naidoo-jade-photography-lwjBhbslaF4-unsplash.jpg';

export default function DualCarousel() {
  const products = [
    {
      id: 1,
      name: 'Traditional Bridal Set',
      price: 25000,
      original_price: 35000,
      image_url: jewelry1,
      badge: 'LIMITED EDITION'
    },
    {
      id: 2,
      name: 'Royal Kundan Necklace',
      price: 45000,
      original_price: null,
      image_url: jewelry2,
      badge: 'BESTSELLER'
    },
    {
      id: 3,
      name: 'Elegant Pearl Set',
      price: 18000,
      original_price: 22000,
      image_url: jewelry3,
      badge: 'NEW ARRIVAL'
    },
    {
      id: 4,
      name: 'Temple Jewelry Collection',
      price: 32000,
      original_price: null,
      image_url: jewelry4,
      badge: 'EXCLUSIVE'
    },
    {
      id: 5,
      name: 'Bridal Matha Patti',
      price: 15000,
      original_price: 18000,
      image_url: jewelry5,
      badge: 'TRENDING'
    },
    {
      id: 6,
      name: 'Antique Jhumka Set',
      price: 12000,
      original_price: null,
      image_url: jewelry1,
      badge: 'CLASSIC'
    },
    {
      id: 7,
      name: 'Diamond Choker Set',
      price: 55000,
      original_price: 65000,
      image_url: jewelry2,
      badge: 'LUXURY'
    },
    {
      id: 8,
      name: 'Bridal Nose Ring',
      price: 8000,
      original_price: null,
      image_url: jewelry3,
      badge: 'TRADITIONAL'
    },
    {
      id: 9,
      name: 'Royal Bridal Set',
      price: 28000,
      original_price: 32000,
      image_url: jewelry4,
      badge: 'PREMIUM'
    },
    {
      id: 10,
      name: 'Classic Pearl Necklace',
      price: 20000,
      original_price: null,
      image_url: jewelry5,
      badge: 'TIMELESS'
    },
    {
      id: 11,
      name: 'Elegant Kundan Set',
      price: 38000,
      original_price: 45000,
      image_url: jewelry1,
      badge: 'ELEGANT'
    },
    {
      id: 12,
      name: 'Traditional Matha Patti',
      price: 10000,
      original_price: null,
      image_url: jewelry2,
      badge: 'HERITAGE'
    }
  ];

  const firstRow = products.slice(0, 6);
  const secondRow = products.slice(6, 12);

  return (
    <section className="py-16 bg-[#FFFBEB] overflow-hidden">
      <div className="max-w-full">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-serif text-rose-900 mb-4">ALL PRODUCTS</h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Discover our exquisite bridal collection featuring elegant designs crafted for your most precious moments
          </p>
        </div>

        <div className="mb-8">
          <div className="flex animate-scroll-left space-x-6">
            {[...firstRow, ...firstRow, ...firstRow].map((product, index) => (
              <div key={`${product.id}-${index}`} className="flex-shrink-0 w-72">
                <div className="group relative bg-[#FFFBEB] rounded-lg overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300">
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
              </div>
            ))}
          </div>
        </div>

        <div>
          <div className="flex animate-scroll-right space-x-6">
            {[...secondRow, ...secondRow, ...secondRow].map((product, index) => (
              <div key={`${product.id}-${index}`} className="flex-shrink-0 w-72">
                <div className="group relative bg-[#FFFBEB] rounded-lg overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300">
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
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
