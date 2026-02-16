import jewelry1 from '../lib/images/pexels-ishhaara-jewellery-2151367824-33154633.jpg';
import jewelry2 from '../lib/images/pexels-martabranco-1395306.jpg';
import jewelry3 from '../lib/images/pexels-the-glorious-studio-3584518-16702313.jpg';
import jewelry4 from '../lib/images/pexels-tima-miroshnichenko-6262842.jpg';
import jewelry5 from '../lib/images/pexels-westernsydneyweddings-3156648 (1).jpg';

export default function JewelrySection() {
  const jewelryItems = [
    {
      id: 1,
      name: 'Traditional Bridal Set',
      price: 25000,
      original_price: 35000,
      image: jewelry1,
      badge: 'LIMITED EDITION'
    },
    {
      id: 2,
      name: 'Royal Kundan Necklace',
      price: 45000,
      original_price: null,
      image: jewelry2,
      badge: 'BESTSELLER'
    },
    {
      id: 3,
      name: 'Elegant Pearl Set',
      price: 18000,
      original_price: 22000,
      image: jewelry3,
      badge: 'NEW ARRIVAL'
    },
    {
      id: 4,
      name: 'Temple Jewelry Collection',
      price: 32000,
      original_price: null,
      image: jewelry4,
      badge: 'EXCLUSIVE'
    },
    {
      id: 5,
      name: 'Bridal Matha Patti',
      price: 15000,
      original_price: 18000,
      image: jewelry5,
      badge: 'TRENDING'
    },
    {
      id: 6,
      name: 'Antique Jhumka Set',
      price: 12000,
      original_price: null,
      image: jewelry1,
      badge: 'CLASSIC'
    },
    {
      id: 7,
      name: 'Diamond Choker Set',
      price: 55000,
      original_price: 65000,
      image: jewelry2,
      badge: 'LUXURY'
    },
    {
      id: 8,
      name: 'Bridal Nose Ring',
      price: 8000,
      original_price: null,
      image: jewelry3,
      badge: 'TRADITIONAL'
    }
  ];

  return (
    <section className="py-16 bg-[#FFFBEB]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-serif text-rose-900 mb-4">EXQUISITE JEWELRY COLLECTION</h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Adorn yourself with our handcrafted bridal jewelry, featuring traditional designs with modern elegance
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {jewelryItems.map((item) => (
            <div key={item.id} className="group relative bg-[#FFFBEB] rounded-lg overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300">
              <div className="relative overflow-hidden aspect-square">
                {item.badge && (
                  <span className="absolute top-2 left-2 bg-yellow-400 text-xs font-semibold px-2 py-1 rounded z-10">
                    {item.badge}
                  </span>
                )}
                <img
                  src={item.image}
                  alt={item.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
              </div>

              <div className="p-4">
                <h3 className="text-sm font-medium text-gray-800 mb-2 line-clamp-2 h-10">
                  {item.name}
                </h3>

                <div className="flex items-center space-x-2 mb-3">
                  <span className="text-lg font-semibold text-gray-900">
                    Rs. {item.price.toLocaleString('en-IN', { minimumFractionDigits: 2 })}
                  </span>
                  {item.original_price && (
                    <span className="text-sm text-gray-500 line-through">
                      Rs. {item.original_price.toLocaleString('en-IN', { minimumFractionDigits: 2 })}
                    </span>
                  )}
                </div>

                <button className="w-full border border-gray-300 text-gray-700 py-2 px-4 hover:bg-rose-900 hover:text-white hover:border-rose-900 transition-colors duration-300 text-sm font-medium">
                  ADD TO CART
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
