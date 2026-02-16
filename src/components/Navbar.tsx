import { ShoppingCart, Search, User, Heart } from 'lucide-react';

export default function Navbar() {
  return (
    <nav className="bg-white shadow-sm sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center space-x-8">
            <h1 className="text-2xl font-serif text-rose-900">
              HAI Bridals
            </h1>
          </div>

          <div className="hidden md:flex items-center space-x-8">
            <a href="#" className="text-gray-700 hover:text-rose-900 transition">
              BRIDAL CHOORA
            </a>
            <a href="#" className="text-gray-700 hover:text-rose-900 transition">
              CLUTCHES
            </a>
            <a href="#" className="text-gray-700 hover:text-rose-900 transition">
              Jewellery
            </a>
            <a href="#" className="text-gray-700 hover:text-rose-900 transition">
              KALEERAS
            </a>
            <a href="#" className="text-gray-700 hover:text-rose-900 transition">
              JUTTI
            </a>
          </div>

          <div className="flex items-center space-x-4">
            <button className="p-2 hover:bg-gray-100 rounded-full transition">
              <Search className="w-5 h-5 text-gray-700" />
            </button>
            <button className="p-2 hover:bg-gray-100 rounded-full transition">
              <Heart className="w-5 h-5 text-gray-700" />
            </button>
            <button className="p-2 hover:bg-gray-100 rounded-full transition">
              <User className="w-5 h-5 text-gray-700" />
            </button>
            <button className="p-2 hover:bg-gray-100 rounded-full transition relative">
              <ShoppingCart className="w-5 h-5 text-gray-700" />
              <span className="absolute top-0 right-0 bg-rose-900 text-white text-xs rounded-full w-4 h-4 flex items-center justify-center">
                0
              </span>
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
}
