import jewelry1 from '../lib/images/graphe-tween-K9zyG48nxIg-unsplash.jpg';
import jewelry2 from '../lib/images/ankitha-v-rao-AJIwIMN4XLw-unsplash.jpg';
import jewelry3 from '../lib/images/pexels-mysara-hassan-116278479-29038003.jpg';
import jewelry4 from '../lib/images/onkar-singh-xwdjxCVfhJw-unsplash.jpg';

export default function AllProductsGrid() {
  const products = [
    {
      id: 1,
      name: 'BRIDAL CHOORA',
      image_url: jewelry1,
      badge: null
    },
    {
      id: 2,
      name: 'CLUTCHES',
      image_url: jewelry2,
      badge: null
    },
    {
      id: 3,
      name: 'JEWELLERY',
      image_url: jewelry3,
      badge: null
    },
    {
      id: 4,
      name: 'KALEERAS',
      image_url: jewelry4,
      badge: null
    }
  ];

  return (
    <section className="py-16 bg-[#FFFBEB]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-serif text-rose-900 mb-4">Shop By Category</h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Discover our exquisite bridal collection featuring elegant designs crafted for your most precious moments
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {products.map((product) => (
            <div key={product.id} className="group relative bg-[#FFFBEB] rounded-t-[2rem] rounded-b-lg overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 cursor-pointer">
              <div className="relative overflow-hidden aspect-square">
                <img
                  src={product.image_url}
                  alt={product.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
              </div>

              <div className="p-4 text-center bg-white">
                <h3 className="text-lg font-semibold text-rose-900">
                  {product.name}
                </h3>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
